#!/usr/bin/env python3
"""만화 말풍선 한글 번역 자막 합성 파이프라인.

영어 대사가 들어간 만화 컷(생성 이미지)에서 흰 말풍선과 그 안의 영어 글자
바운딩 박스를 자동 검출하고, 영어 글자 바로 아래 남은 흰 여백의 가운데에
괄호 한글 번역 `(번역문)`을 은은한 짙은 회색 고딕체로 합성한다.

확정 기준 샘플(카라 애니메 00108, 3360×5024 영어 원문 + 한글 자막 합성본):
  - 영어 원문은 훼손하지 않는다.
  - 번역문은 말풍선 안쪽, 영어 글자 바로 아래 흰 여백의 가로 정중앙.
  - 폰트: Noto Sans CJK KR Regular(시스템 한글 고딕), 짙은 회색(#686868).
  - 크기: 영어 글자 높이의 약 1.14배(샘플 3360×5024에서 글자 70px → 번역문 80px).
    말풍선 흰 여백이 좁으면 폭·높이·아래 여백에 맞춰 자동으로 줄이고,
    아무리 넓어도 영어 글자 높이의 1.45배를 넘지 않는다.

필요한 패키지: opencv-python(cv2) · numpy · Pillow.

사용 예:
  python3 scripts/compose_ko_subtitle.py in.png -o out.png \
      --subtitle "(저 함정은 3시에 작동해.)" --subtitle "(기다려 줘.)"

  # 영어/한글 쌍으로 넘기기 (파이프라인 연동용)
  python3 scripts/compose_ko_subtitle.py in.png -o out.png --pairs pairs.json
  # pairs.json: [{"en": "That trap activates at three.", "ko": "저 함정은 3시에 작동해."}, ...]
  # 괄호가 없는 번역문은 자동으로 `(번역문)`로 감싼다(--no-parens로 끔).

  # 두 줄 말풍선(v97): 번역문에 `\n`이 있으면 두 줄로 그린다.
  python3 scripts/compose_ko_subtitle.py in.png -o out.png \
      --subtitle "(금단의 마법 말이야.\n영혼에 씨앗을 심는 마법이 있대.)"
  # 줄 수만큼 높이·줄간격을 여백 계산에 넣고, 두 줄 전체를 가운데 정렬한다.
  # 폭·높이는 Pillow `multiline_textbbox`로 잰다(getbbox는 `\n`을 줄바꿈으로 세지 않는다).

  # 검출 결과만 확인
  python3 scripts/compose_ko_subtitle.py in.png --report report.json --debug debug.png

말풍선은 위→아래, 같은 높이면 왼→오른쪽 순서로 읽고, 넘긴 자막을 그 순서로
하나씩 짝지어 넣는다. 자막이 더 적으면 남는 말풍선은 비워 둔다.
"""

from __future__ import annotations

import argparse
import json
import os
import sys
from dataclasses import dataclass, field, asdict

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

# ── 기본값 ────────────────────────────────────────────────────────────────
FONT_CANDIDATES = [
    "/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.otf",
    "/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc",
    "/usr/share/fonts/truetype/noto/NotoSansCJK-Regular.ttc",
    "/usr/share/fonts/truetype/nanum/NanumGothic.ttf",
    "/usr/share/fonts/opentype/noto/NotoSansCJKkr-Regular.otf",
    "/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc",
    "C:/Windows/Fonts/malgun.ttf",
    "/System/Library/Fonts/AppleSDGothicNeo.ttc",
]
DEFAULT_COLOR = (104, 104, 104)   # #686868 — 샘플 번역문 회색
INK_DARK = 95                     # 영어 글자(검정) 판정 임계값 — 회색 번역문(104)과 구분
WHITE_LEVEL = 225                 # 말풍선 흰색 판정
SIZE_RATIO = 1.14                 # 번역문 크기 / 영어 글자 높이 중앙값 (샘플: 글자 70 → 80px)
MAX_SIZE_RATIO = 1.45             # 여백이 넓어도 영어 글자 높이의 이 배수를 넘지 않는다(상한)
MAX_WIDTH_RATIO = 0.90            # 말풍선 흰 여백 대비 번역문 최대 폭
MAX_GAP_RATIO = 0.80              # 영어 아래 흰 여백 대비 번역문 최대 높이
INK_GAP_RATIO = 0.42              # 영어 글자 아래 → 번역문 잉크 위 여백 (폰트 크기 대비)
BOTTOM_MARGIN_RATIO = 0.10        # 번역문 아래 ~ 말풍선 안쪽 아래 최소 여백 (폰트 크기 대비)
MIN_BOTTOM_MARGIN = 4             # 아래 안전 여백의 하한(px)
TEXT_HEIGHT_RATIO = 1.04          # 한글 줄의 잉크 높이 / 폰트 크기 (Noto Sans CJK 실측)
LINE_SPACING_RATIO = 0.16         # 줄과 줄 사이 간격 / 폰트 크기 (v97 2줄 자막)
STROKE_RATIO = 0.0                # 자막 윤곽선 두께 / 폰트 크기 (확정 자막은 윤곽선 없음)
MIN_FONT = 10


@dataclass
class Bubble:
    """검출된 말풍선 하나와 그 안의 영어 글자 블록."""
    bbox: tuple[int, int, int, int]          # x, y, w, h (말풍선 외곽)
    text_bbox: tuple[int, int, int, int] | None = None   # 영어 글자 x0,y0,x1,y1
    lines: int = 0
    line_advance: float = 0.0
    letter_height: float = 0.0
    gap_height: int = 0
    span_left: int = 0
    span_right: int = 0
    font_size: int = 0
    subtitle_lines: int = 0
    line_spacing: int = 0
    placed: bool = False
    text: str | None = None
    caption: str | None = None
    center_override: float | None = None

    @property
    def center_x(self) -> float:
        if self.center_override is not None:
            return self.center_override
        return (self.span_left + self.span_right) / 2.0


# ── 유틸 ─────────────────────────────────────────────────────────────────
def load_image(path: str) -> np.ndarray:
    img = cv2.imread(path, cv2.IMREAD_COLOR)
    if img is None:
        raise SystemExit(f"이미지를 읽지 못했습니다: {path}")
    return img


def find_font(explicit: str | None) -> str:
    if explicit:
        if not os.path.exists(explicit):
            raise SystemExit(f"폰트 파일이 없습니다: {explicit}")
        return explicit
    for path in FONT_CANDIDATES:
        if os.path.exists(path):
            return path
    raise SystemExit("시스템 한글 고딕 폰트를 찾지 못했습니다. --font 로 지정하세요.")


def _run_bounds(row_mask: np.ndarray, cx: int) -> tuple[int, int] | None:
    """row_mask(1차원 bool)에서 cx가 속한 연속 True 구간의 (left, right)."""
    if not row_mask[cx]:
        # cx가 비어 있으면 가장 가까운 흰 픽셀에서 다시 찾는다.
        idx = np.where(row_mask)[0]
        if len(idx) == 0:
            return None
        cx = int(idx[np.argmin(np.abs(idx - cx))])
    left = cx
    while left > 0 and row_mask[left - 1]:
        left -= 1
    right = cx
    while right < len(row_mask) - 1 and row_mask[right + 1]:
        right += 1
    return left, right


def _split_lines(profile: np.ndarray, top: int) -> list[tuple[int, int]]:
    """행별 잉크량 프로파일을 줄 단위 (top, bottom)로 나눈다.

    두 줄 사이에 디센더·어센더가 스치는 구간은 잉크량이 아주 적으므로,
    최대 잉크량의 10% 미만인 행을 줄 사이 여백으로 본다.
    """
    if len(profile) == 0 or profile.max() == 0:
        return []
    threshold = profile.max() * 0.10
    groups: list[list[int]] = []
    start = None
    for i, value in enumerate(profile):
        if value >= threshold:
            if start is None:
                start = i
            end = i
        elif start is not None:
            groups.append([start + top, end + top])
            start = None
    if start is not None:
        groups.append([start + top, end + top])
    return [(a, b) for a, b in groups]


# ── 말풍선 검출 ───────────────────────────────────────────────────────────
def detect_bubbles(gray: np.ndarray) -> list[dict]:
    """검은 테두리로 닫힌, 속이 흰 큰 영역(말풍선)을 찾는다."""
    h, w = gray.shape
    dark = (gray < 110).astype(np.uint8)
    contours, _ = cv2.findContours(dark, cv2.RETR_TREE, cv2.CHAIN_APPROX_SIMPLE)
    area_img = float(h * w)
    found: list[dict] = []

    for contour in contours:
        area = cv2.contourArea(contour)
        if area < area_img * 0.002:
            continue
        x, y, bw, bh = cv2.boundingRect(contour)
        if bw < w * 0.08 or bh < h * 0.02:
            continue
        mask = np.zeros((h, w), np.uint8)
        cv2.drawContours(mask, [contour], -1, 255, -1)
        shrink = max(3, int(round(min(bw, bh) * 0.02)))
        kernel = np.ones((shrink, shrink), np.uint8)
        inner = cv2.erode(mask, kernel)
        if inner.sum() == 0:
            continue
        white_ratio = float((gray[inner > 0] > WHITE_LEVEL).mean())
        fill = area / float(bw * bh)
        # 말풍선: 속이 거의 흰색이고, 타원형(채움률 0.5~0.95)
        if white_ratio < 0.72 or fill < 0.45 or fill > 0.97:
            continue
        found.append(dict(contour=contour, box=(x, y, bw, bh), area=area,
                          mask=mask, white=white_ratio, fill=fill))

    # 꼬리·테두리 이중 검출 정리: bbox가 거의 같은 후보는 큰 것 하나만 남긴다.
    found.sort(key=lambda d: -d["area"])
    kept: list[dict] = []
    for cand in found:
        x, y, bw, bh = cand["box"]
        dup = False
        for other in kept:
            ox, oy, ow, oh = other["box"]
            ix = max(0, min(x + bw, ox + ow) - max(x, ox))
            iy = max(0, min(y + bh, oy + oh) - max(y, oy))
            inter = ix * iy
            if inter / float(min(bw * bh, ow * oh)) > 0.75:
                dup = True
                break
        if not dup:
            kept.append(cand)

    kept.sort(key=lambda d: (d["box"][1], d["box"][0]))
    return kept


def detect_text(gray: np.ndarray, bubble: dict) -> Bubble | None:
    """말풍선 안쪽의 검정 영어 글자 bbox와 줄 수를 구한다."""
    h, w = gray.shape
    x, y, bw, bh = bubble["box"]
    mask = bubble["mask"]
    shrink = max(5, int(round(min(bw, bh) * 0.025)))
    inner = cv2.erode(mask, np.ones((shrink, shrink), np.uint8))
    ink = ((gray < INK_DARK) & (inner > 0)).astype(np.uint8)
    if ink.sum() < 30:
        return None

    # 꼬리·테두리에 붙은 어두운 그림을 걸러낸다: 주변이 흰 글자 덩어리만 남긴다.
    n, labels, stats, _ = cv2.connectedComponentsWithStats(ink, 8)
    keep = np.zeros_like(ink)
    letters: list[tuple[int, int, int, int]] = []
    for i in range(1, n):
        cx, cy, cw, ch, area = stats[i]
        if area < max(12, int(h * w * 0.00001)):
            continue
        pad = 3
        y0, y1 = max(0, cy - pad), min(h, cy + ch + pad)
        x0, x1 = max(0, cx - pad), min(w, cx + cw + pad)
        patch = gray[y0:y1, x0:x1]
        if float((patch > WHITE_LEVEL).mean()) < 0.45:
            continue
        keep[y0:y1, x0:x1] |= (labels[y0:y1, x0:x1] == i).astype(np.uint8)
        letters.append((int(cx), int(cy), int(cw), int(ch)))

    if not letters:
        return None

    # 글자 덩어리만 남은 마스크의 행별 잉크량을 부드럽게 해 줄 단위로 나눈다.
    rows = np.where(keep.any(axis=1))[0]
    cols = np.where(keep.any(axis=0))[0]
    if len(rows) == 0 or len(cols) == 0:
        return None
    top_all, bottom_all = int(rows.min()), int(rows.max())
    sub = keep[top_all:bottom_all + 1, :].astype(np.float32)
    profile = np.convolve(sub.sum(axis=1), np.ones(9) / 9.0, mode="same")
    threshold = max(1.0, profile.max() * 0.10)
    segments: list[list[int]] = []
    start = None
    for i, value in enumerate(profile):
        if value >= threshold and start is None:
            start = i
        elif value < threshold and start is not None:
            segments.append([start, i - 1])
            start = None
    if start is not None:
        segments.append([start, len(profile) - 1])
    if not segments:
        return None
    # 얇은 윗변·아랫변이 따로 끊긴 구간은 한 줄로 다시 붙인다.
    merged: list[list[int]] = [segments[0]]
    for seg in segments[1:]:
        prev = merged[-1]
        gap = seg[0] - prev[1]
        if gap < 0.3 * max(prev[1] - prev[0] + 1, seg[1] - seg[0] + 1):
            prev[1] = seg[1]
        else:
            merged.append(seg)

    # 한 말풍선에 여러 글자 덩어리가 있을 때(예: 숫자 + 대사) 세로로 이어진
    # 한 블록만 쓴다. 줄 간격이 과하게 벌어지면 거기서 끊는다.
    block = [merged[0]]
    for seg in merged[1:]:
        prev = block[-1]
        if seg[0] - prev[1] <= max(8, (prev[1] - prev[0] + 1) * 0.8):
            block.append(seg)
        else:
            break
    top, bottom = block[0][0], block[-1][1]
    row0, row1 = top_all + top, top_all + bottom
    # 글자 덩어리의 실제 픽셀로 bbox를 잡아 디센더·어센더를 빠뜨리지 않는다.
    band = max(4, (row1 - row0) * 0.2)
    members = [box for box in letters
               if row0 - band <= box[1] + box[3] / 2.0 <= row1 + band]
    if members:
        left = min(box[0] for box in members)
        right = max(box[0] + box[2] for box in members)
        top_px = min(box[1] for box in members)
        bottom_px = max(box[1] + box[3] for box in members)
        text_bbox = (int(left), int(top_px), int(right), int(bottom_px))
    else:
        sel = keep[row0:row1 + 1, :]
        sel_rows = np.where(sel.any(axis=1))[0]
        sel_cols = np.where(sel.any(axis=0))[0]
        text_bbox = (int(sel_cols.min()), int(row0 + sel_rows.min()),
                     int(sel_cols.max()), int(row0 + sel_rows.max()))

    # 줄 간격 = 다음 줄 윗변 - 이 줄 윗변의 중앙값. 한 줄이면 블록 높이.
    if len(block) > 1:
        advance = float(np.median(np.diff([seg[0] for seg in block])))
    else:
        advance = float(text_bbox[3] - text_bbox[1] + 1)

    return Bubble(bbox=bubble["box"], text_bbox=text_bbox, lines=len(block),
                  line_advance=advance,
                  letter_height=float(np.median([box[3] for box in letters])))


def measure_space(gray: np.ndarray, bubble: dict, tb: Bubble) -> Bubble:
    """영어 글자 아래 흰 여백의 높이와, 그 높이에서의 가로 흰 구간을 잰다."""
    x0, y0, x1, y1 = tb.text_bbox
    mask = bubble["mask"]
    cx = (x0 + x1) // 2
    half = max(8, int((x1 - x0) * 0.30))

    # 타원 몸통의 중심: 꼬리가 닿지 않는 위쪽 72%에서 가장 넓은 흰 행의 중심.
    bx, by, bw, bh = bubble["box"]
    best_w, body = 0, (x0, x1)
    for yy in range(by, min(gray.shape[0], by + int(bh * 0.72))):
        row = mask[yy] > 0
        bounds = _run_bounds(row, cx)
        if bounds is None:
            continue
        width = bounds[1] - bounds[0]
        if width > best_w:
            best_w, body = width, bounds
    body_center = (body[0] + body[1]) / 2.0

    # 세로: 글자 아래로 흰색이 이어지는 높이
    gap = 0
    for yy in range(y1 + 1, min(gray.shape[0], y1 + int(tb.line_advance * 3) + 1)):
        band = mask[yy, max(0, cx - half):min(gray.shape[1], cx + half + 1)]
        if band.size == 0 or band.mean() < 250:
            break
        gap += 1

    # 가로: 번역문이 들어갈 행(글자 아래 gap 시작점)의 흰 구간
    probe_y = min(gray.shape[0] - 1, y1 + max(2, gap // 4))
    bounds = _run_bounds(mask[probe_y] > 0, cx)
    if bounds is None:
        bounds = (x0, x1)
    # 꼬리가 붙은 행에서는 흰 구간이 길어지므로 타원 몸통 폭을 넘지 않게 자른다.
    if best_w:
        half_body = min(best_w / 2.0, (bounds[1] - bounds[0]) / 2.0)
    else:
        half_body = (bounds[1] - bounds[0]) / 2.0
        body_center = (bounds[0] + bounds[1]) / 2.0
    left = max(bounds[0], int(round(body_center - half_body)))
    right = min(bounds[1], int(round(body_center + half_body)))
    if right - left < 10:
        left, right = bounds
        body_center = (left + right) / 2.0
    tb.gap_height = gap
    tb.span_left, tb.span_right = left, right
    tb.center_override = body_center
    return tb


# ── 합성 ─────────────────────────────────────────────────────────────────
def bottom_margin(size: int) -> int:
    """번역문 아래에 남길 안전 여백(px)."""
    return max(MIN_BOTTOM_MARGIN, int(round(size * BOTTOM_MARGIN_RATIO)))


_MEASURE_IMAGE = Image.new("L", (4, 4), 255)
_MEASURE_DRAW = ImageDraw.Draw(_MEASURE_IMAGE)


def subtitle_spacing(size: float) -> int:
    """자막 두 줄 사이 간격(px)."""
    return max(0, int(round(size * LINE_SPACING_RATIO)))


def subtitle_stroke(size: float) -> int:
    """자막 윤곽선 두께(px). 기본 0이라 확정 자막(회색 고딕)의 모양은 그대로다."""
    return max(0, int(round(size * STROKE_RATIO)))


def subtitle_block(font: ImageFont.FreeTypeFont, text: str,
                   stroke: int = 0) -> tuple[tuple[int, int, int, int], int, int]:
    """자막 블록의 bbox·폭·높이.

    Pillow `getbbox()`는 `\n`을 줄바꿈으로 계산하지 않고 두 줄 폭을 합산하므로,
    줄 수·줄간격·윤곽선·가운데 정렬을 실제로 반영하는 `multiline_textbbox`로 잰다.
    한 줄이면 `getbbox`와 같은 값을 준다(회귀 없음).
    """
    box = _MEASURE_DRAW.multiline_textbbox(
        (0, 0), text, font=font, spacing=subtitle_spacing(font.size), align="center",
        stroke_width=stroke)
    return box, box[2] - box[0], box[3] - box[1]


def gap_capacity(bubble: Bubble, lines: int = 1) -> float:
    """영어 글자 아래 흰 여백이 허용하는 번역문 폰트 크기(px) 상한.

    잉크 위 여백(INK_GAP_RATIO) + 한글 잉크 높이(TEXT_HEIGHT_RATIO × 줄 수) +
    줄 사이 간격(LINE_SPACING_RATIO × (줄 수 − 1)) + 아래 안전 여백(BOTTOM_MARGIN_RATIO)을
    합친 만큼을 여백 높이로 나눈다. 2줄이면 둘째 줄 높이와 줄간격도 여백에서 빠진다.
    """
    if not bubble.text_bbox:
        return float(MIN_FONT)
    bottom = bubble.bbox[1] + bubble.bbox[3]
    room = bottom - bubble.text_bbox[3] - MIN_BOTTOM_MARGIN
    if room <= 0:
        return float(MIN_FONT)
    lines = max(1, int(lines))
    ink = TEXT_HEIGHT_RATIO * lines + LINE_SPACING_RATIO * (lines - 1)
    return room / (INK_GAP_RATIO + ink + BOTTOM_MARGIN_RATIO)


def fit_font(font_path: str, text: str, base: float, max_w: int, max_h: int,
             top_y: int | None = None, bottom_y: int | None = None) -> tuple[ImageFont.FreeTypeFont, int, int]:
    """폭·높이·아래 여백에 맞는 폰트 크기를 고른다(기준 크기에서 줄여 내려간다).

    폭·높이는 줄 단위로 계산한다 — 2줄 자막은 둘째 줄 높이까지 아래 여백에 넣고,
    가장 넓은 줄이 말풍선 흰 폭을 넘지 않을 때까지 줄인다.
    """
    size = max(MIN_FONT, int(round(base)))
    while size > MIN_FONT:
        font = ImageFont.truetype(font_path, size)
        _, tw, th = subtitle_block(font, text, subtitle_stroke(size))
        fits_bottom = (top_y is None or bottom_y is None
                       or top_y + max(2, int(round(size * INK_GAP_RATIO))) + th
                       <= bottom_y - bottom_margin(size))
        if tw <= max_w and th <= max_h and fits_bottom:
            return font, tw, th
        size -= 1
    font = ImageFont.truetype(font_path, MIN_FONT)
    _, tw, th = subtitle_block(font, text, subtitle_stroke(MIN_FONT))
    return font, tw, th


def compose(input_path: str, output_path: str, subtitles: list[str],
            font_path: str | None = None, color: tuple[int, int, int] = DEFAULT_COLOR,
            size_ratio: float = SIZE_RATIO, max_size_ratio: float = MAX_SIZE_RATIO,
            report_path: str | None = None,
            debug_path: str | None = None) -> list[Bubble]:
    img = load_image(input_path)
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    bubbles: list[Bubble] = []

    for cand in detect_bubbles(gray):
        tb = detect_text(gray, cand)
        if tb is None:
            continue
        # 꼬리까지 포함한 bbox는 가로 중심이 어긋나므로, 글자 폭이 말풍선 폭의
        # 25% 이상인 것만 진짜 말풍선으로 본다(얼굴·소품 오검출 방지).
        bx, by, bw, bh = tb.bbox
        if tb.text_bbox[2] - tb.text_bbox[0] < bw * 0.15:
            continue
        bubbles.append(measure_space(gray, cand, tb))

    bubbles.sort(key=lambda b: (b.bbox[1], b.bbox[0]))
    if not bubbles:
        print("말풍선과 영어 글자를 찾지 못했습니다.", file=sys.stderr)

    # 번역문 크기는 영어 글자 높이에 비례시킨다(해상도와 무관).
    heights = [b.letter_height for b in bubbles if b.letter_height > 0]
    if heights:
        base_size = float(np.median(heights)) * size_ratio
    else:
        advances = [b.line_advance for b in bubbles if b.line_advance > 0]
        page_advance = float(np.median(advances)) if advances else gray.shape[0] * 0.024
        base_size = page_advance * 0.42

    font_path = find_font(font_path)
    pil = Image.fromarray(cv2.cvtColor(img, cv2.COLOR_BGR2RGB))
    draw = ImageDraw.Draw(pil)

    for bubble, text in zip(bubbles, subtitles):
        if not text:
            continue
        x0, y0, x1, y1 = bubble.text_bbox
        max_w = int((bubble.span_right - bubble.span_left) * MAX_WIDTH_RATIO)
        max_h = int(bubble.gap_height * MAX_GAP_RATIO) if bubble.gap_height else int(bubble.line_advance * 0.9)
        lines = max(1, len(str(text).split("\n")))
        # 목표 크기: 페이지 기준 크기에서 ① 영어 글자 높이 상한 ② 말풍선 여백이
        # 허용하는 크기(줄 수 반영) ③ 가로 여백을 넘지 않는 크기(fit_font가 줄여 내려감) 중 가장 작은 값.
        target = base_size
        if bubble.letter_height > 0:
            target = min(target, bubble.letter_height * max_size_ratio)
        target = min(target, gap_capacity(bubble, lines))
        bubble_bottom = bubble.bbox[1] + bubble.bbox[3]
        font, tw, th = fit_font(font_path, text, target, max_w, max_h,
                                top_y=y1, bottom_y=bubble_bottom)
        stroke = subtitle_stroke(font.size)
        box, tw, th = subtitle_block(font, text, stroke)
        spacing = subtitle_spacing(font.size)
        ink_gap = max(2, int(round(font.size * INK_GAP_RATIO)))
        # 가운데 정렬: 가장 넓은 줄의 중심을 말풍선 중심에 맞춘다.
        draw_x = bubble.center_x - (box[0] + box[2]) / 2.0
        ink_top = y1 + ink_gap
        draw_y = ink_top - box[1]
        draw.multiline_text((draw_x, draw_y), text, font=font, fill=color, align="center",
                            spacing=spacing, stroke_width=stroke, stroke_fill=color)

        bubble.font_size = font.size
        bubble.subtitle_lines = lines
        bubble.line_spacing = spacing
        bubble.placed = True
        bubble.text = text
        bubble.caption = None

    pil.save(output_path)

    if debug_path:
        dbg = img.copy()
        for b in bubbles:
            bx, by, bw, bh = b.bbox
            cv2.rectangle(dbg, (bx, by), (bx + bw, by + bh), (0, 200, 0), 4)
            if b.text_bbox:
                tx0, ty0, tx1, ty1 = b.text_bbox
                cv2.rectangle(dbg, (tx0, ty0), (tx1, ty1), (0, 128, 255), 3)
            if b.placed:
                cv2.line(dbg, (int(b.center_x), b.bbox[1] + b.bbox[3]),
                         (int(b.center_x), b.bbox[1]), (255, 0, 255), 2)
        cv2.imwrite(debug_path, dbg)

    if report_path:
        payload = {
            "input": input_path,
            "output": output_path,
            "image_size": [int(gray.shape[1]), int(gray.shape[0])],
            "font": font_path,
            "size_ratio": size_ratio,
            "max_size_ratio": max_size_ratio,
            "page_base_size": round(base_size, 2),
            "color": list(color),
            "bubbles": [asdict(b) for b in bubbles],
        }
        with open(report_path, "w", encoding="utf-8") as fh:
            json.dump(payload, fh, ensure_ascii=False, indent=2)

    return bubbles


def parse_args(argv: list[str]) -> argparse.Namespace:
    p = argparse.ArgumentParser(description="만화 말풍선 한글 번역 자막 합성")
    p.add_argument("input", help="입력 이미지 경로")
    p.add_argument("-o", "--output", help="출력 이미지 경로 (기본: 입력_ko.png)")
    p.add_argument("--subtitle", action="append", default=[],
                   help="번역문(괄호 포함 권장). 여러 번 넘기면 위→아래 순서로 짝지어 넣는다")
    p.add_argument("--pairs", help="[{en, ko}, ...] 또는 [\"ko\", ...] JSON 파일")
    p.add_argument("--font", help="한글 고딕 폰트 경로")
    p.add_argument("--color", default="#686868", help="번역문 색 (기본 #686868)")
    p.add_argument("--size-ratio", type=float, default=SIZE_RATIO,
                   help=f"번역문 크기 / 영어 글자 높이 (기본 {SIZE_RATIO})")
    p.add_argument("--max-size-ratio", type=float, default=MAX_SIZE_RATIO,
                   help=f"여백이 넓어도 넘지 않는 상한 / 영어 글자 높이 (기본 {MAX_SIZE_RATIO})")
    p.add_argument("--no-parens", action="store_true",
                   help="자막을 괄호로 감싸지 않는다(기본은 `(번역문)` 형태로 감싼다)")
    p.add_argument("--report", help="검출·배치 결과 JSON 경로")
    p.add_argument("--debug", help="검출 박스를 그린 확인용 이미지 경로")
    return p.parse_args(argv)


def main(argv: list[str]) -> int:
    args = parse_args(argv)
    subtitles = list(args.subtitle)
    if args.pairs:
        with open(args.pairs, encoding="utf-8") as fh:
            data = json.load(fh)
        for item in data:
            ko = item.get("ko") if isinstance(item, dict) else item
            if ko:
                subtitles.append(ko)
    if not subtitles:
        raise SystemExit("번역문이 없습니다. --subtitle 또는 --pairs 를 주세요.")

    # 성민 님 확정 형식은 괄호 자막이다 — 번역문에 괄호가 없으면 감싼다.
    if not args.no_parens:
        subtitles = [text if text.startswith("(") else f"({text})" for text in subtitles]

    output = args.output or os.path.splitext(args.input)[0] + "_ko.png"
    color_hex = args.color.lstrip("#")
    color = tuple(int(color_hex[i:i + 2], 16) for i in (0, 2, 4))

    bubbles = compose(args.input, output, subtitles, font_path=args.font,
                      color=color, size_ratio=args.size_ratio,
                      max_size_ratio=args.max_size_ratio,
                      report_path=args.report, debug_path=args.debug)
    placed = [b for b in bubbles if b.placed]
    print(f"말풍선 {len(bubbles)}개 검출 · 자막 {len(placed)}개 합성 → {output}")
    for i, b in enumerate(bubbles):
        if not b.text_bbox:
            continue
        status = "합성" if b.placed else "자막 없음"
        lines = f" · {b.subtitle_lines}줄" if b.placed and b.subtitle_lines > 1 else ""
        print(f"  [{i + 1}] {status} · 글자 y{b.text_bbox[1]}~{b.text_bbox[3]} "
              f"· 여백 {b.gap_height}px · 폰트 {b.font_size}px{lines} "
              f"· 중심 x{b.center_x:.0f}")
    if len(subtitles) > len(bubbles):
        print(f"  주의: 자막 {len(subtitles)}개 중 {len(subtitles) - len(bubbles)}개는 "
              f"말풍선이 모자라 넣지 못했습니다.", file=sys.stderr)
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
