#!/usr/bin/env python3
"""웹툰 말풍선·캡션·화수 헤더 코드 합성기 (v101, 2026-12-11).

v101부터 만화 연재의 그림에는 글자를 한 자도 굽지 않는다. 이미지 생성(Krea 2)은 사람·배경·
표정·짧은 효과음만 그리고, 이 스크립트가 대사·캡션·UI 창·화수 헤더를 그림 위에 코드로 올린다.

무엇을 그리는가
  - 일반 대사(`speech`): 진짜 타원 + 두꺼운 검정 테두리(그림자 없음) + 뾰족 꼬리.
  - 이어지는 대사(`chain`): 두 타원을 겹쳐 이어 붙인 연결 말풍선(overlapping ovals) 하나.
  - 생각 말풍선(`thought`): 타원 + 점점 작아지는 구슬 꼬리(`o O`). 뾰족 꼬리는 쓰지 않는다.
  - 외침 말풍선(`burst`): 뾰족한 폭발형(starburst) 테두리 + 뾰족 꼬리.
  - 캡션 박스(`caption`): 흰 사각 박스 + 얇은 검정 테두리, 왼쪽 정렬.
  - UI 창(`ui`): 좌상단 흰 창 + 얇은 검정 테두리(게임 창 문법).
  - 상단 헤더: 그림 위로 캔버스를 늘려 화수·표지 제목을 띠에 그린다(그림 안에 넣지 않는다).

글자 규칙
  - 한글이 메인: 크고 굵게(폰트가 Regular뿐이라 획을 덧그려 굵게 만든다).
  - 영어 번역은 바로 아래, 조금 작고 깔끔하게, 짙은 회색.
  - 대사 길이에 맞춰 말풍선이 자동으로 커진다(텍스트를 재서 타원 반지름을 정한다).

입력 (둘 중 하나)
  1) `--overlay card.json` — `scripts/export-comic-overlay.mjs`가 카드에서 뽑은 합성 JSON.
  2) `--pairs pairs.json` — 예전 자막 파이프라인과 같은 `[{"panel":1,"en":..,"ko":..}, ...]` 형식.
     말풍선 자리를 모르므로 위→아래 순서로 upper/lower를 번갈아 잡는다(하위 호환).

사용 예
  python3 scripts/compose_webtoon_bubbles.py art.png -o out.png --overlay CM-MV-02-07.json
  python3 scripts/compose_webtoon_bubbles.py art.png -o out.png --overlay card.json --no-header
  python3 scripts/compose_webtoon_bubbles.py art.png -o out.png --pairs pairs.json
  python3 scripts/compose_webtoon_bubbles.py art.png --report report.json --debug debug.png

필요한 패키지: Pillow 만(Pillow 10+). numpy·opencv는 쓰지 않는다.
"""

from __future__ import annotations

import argparse
import json
import math
import os
import sys
from dataclasses import dataclass, field

from PIL import Image, ImageChops, ImageDraw, ImageFont

# ── 색·비율 기본값 ────────────────────────────────────────────────────────
INK = (17, 17, 20)          # 테두리·한글 본문
EN_INK = (74, 74, 82)       # 영어 번역(짙은 회색)
PAPER = (255, 255, 255)     # 말풍선·헤더 바탕
RULE = (17, 17, 20)

STROKE_RATIO = 0.0062       # 말풍선 테두리 두께 / 이미지 폭 (1080 → 약 6.7px)
KO_SIZE_RATIO = 0.036       # 한글 글자 크기 / 패널 폭 (패널 1080 → 45px)
EN_SIZE_RATIO = 0.64        # 영어 크기 / 한글 크기
PAD_RATIO = 0.72            # 말풍선 안쪽 여백 / 한글 크기
TEXT_W_RATIO = 0.80         # 말풍선 안 텍스트 최대 폭 / 말풍선 타원 폭
ELLIPSE_FIT = 1.45          # 타원 반지름 / 텍스트 반폭 (모서리가 타원 안에 들어가는 계수)
BURST_FIT = 1.95            # 폭발형 반지름 계수(안쪽 원이 텍스트보다 커야 한다)
PANEL_MARGIN_RATIO = 0.035  # 패널 가장자리 여백 / 패널 폭
MIN_FONT = 14

FONT_CANDIDATES = [
    "/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.otf",
    "/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc",
    "/usr/share/fonts/truetype/noto/NotoSansCJK-Regular.ttc",
    "/usr/share/fonts/truetype/nanum/NanumGothic.ttf",
    "/usr/share/fonts/opentype/noto/NotoSansCJKkr-Regular.otf",
    "/System/Library/Fonts/AppleSDGothicNeo.ttc",
    "C:/Windows/Fonts/malgun.ttf",
]

BUBBLE_KINDS = {"speech", "thought", "burst"}
BOX_KINDS = BUBBLE_KINDS | {"caption", "ui"}


# ── 데이터 ────────────────────────────────────────────────────────────────
@dataclass
class Box:
    panel: int
    kind: str
    anchor: str = "upper left"
    tail: str = "down"
    chain: str = "none"
    en: str = ""
    ko: str = ""

    @classmethod
    def from_dict(cls, raw: dict) -> "Box":
        kind = str(raw.get("kind") or "speech")
        if kind not in BOX_KINDS:
            raise ValueError(f"알 수 없는 말풍선 종류: {kind}")
        return cls(
            panel=int(raw.get("panel") or 1),
            kind=kind,
            anchor=str(raw.get("anchor") or "upper left"),
            tail=str(raw.get("tail") or "down"),
            chain=str(raw.get("chain") or "none"),
            en=str(raw.get("en") or ""),
            ko=str(raw.get("ko") or ""),
        )


@dataclass
class Overlay:
    boxes: list[Box] = field(default_factory=list)
    panel_count: int = 1
    header: dict | None = None
    image: tuple[int, int] | None = None

    @classmethod
    def from_dict(cls, raw: dict) -> "Overlay":
        size = raw.get("image") or {}
        panel_count = int(raw.get("panelCount") or 1)
        boxes = [Box.from_dict(item) for item in raw.get("boxes") or []]
        if boxes:
            panel_count = max(panel_count, max(box.panel for box in boxes))
        width = int(size.get("width") or 0) or None
        height = int(size.get("height") or 0) or None
        return cls(
            boxes=boxes,
            panel_count=max(1, min(4, panel_count)),
            header=raw.get("header") or None,
            image=(width, height) if width and height else None,
        )


def pairs_overlay(pairs: list[dict], panel_count: int = 1) -> Overlay:
    """`--pairs` 호환 모드 — 위→아래 순서로 upper/lower를 번갈아 잡는다."""
    boxes = []
    for index, pair in enumerate(pairs):
        panel = int(pair.get("panel") or 1)
        anchor = "upper right" if index % 2 == 0 else "lower left"
        boxes.append(Box(panel=panel, kind="speech", anchor=anchor, tail="down" if index % 2 == 0 else "up",
                         chain="none", en=str(pair.get("en") or ""), ko=str(pair.get("ko") or "")))
    return Overlay(boxes=boxes, panel_count=panel_count)


# ── 폰트·텍스트 ───────────────────────────────────────────────────────────
class Fonts:
    def __init__(self) -> None:
        path = next((item for item in FONT_CANDIDATES if os.path.exists(item)), None)
        if not path:
            raise SystemExit("한글 폰트를 찾지 못했습니다. FONT_CANDIDATES에 경로를 추가하세요.")
        self.path = path
        self._cache: dict[int, ImageFont.FreeTypeFont] = {}

    def get(self, size: int) -> ImageFont.FreeTypeFont:
        size = max(MIN_FONT, int(round(size)))
        if size not in self._cache:
            self._cache[size] = ImageFont.truetype(self.path, size)
        return self._cache[size]


_MEASURE = ImageDraw.Draw(Image.new("L", (4, 4)))


def text_width(text: str, font: ImageFont.FreeTypeFont) -> float:
    return _MEASURE.textlength(text, font=font) if text else 0.0


def line_height(font: ImageFont.FreeTypeFont) -> int:
    ascent, descent = font.getmetrics()
    return ascent + descent


def wrap_text(text: str, font: ImageFont.FreeTypeFont, max_width: float) -> list[str]:
    """공백 우선, 한 덩어리가 길면 글자 단위로 접는다(한글 대응)."""
    lines: list[str] = []
    for paragraph in str(text).split("\n"):
        if not paragraph:
            lines.append("")
            continue
        words = paragraph.split(" ")
        current = ""
        for word in words:
            candidate = f"{current} {word}".strip() if current else word
            if text_width(candidate, font) <= max_width or not current:
                if text_width(candidate, font) > max_width and not current:
                    # 한 단어가 통째로 폭을 넘는다 — 글자 단위로 쪼갠다.
                    chunk = ""
                    for char in word:
                        if text_width(chunk + char, font) > max_width and chunk:
                            lines.append(chunk)
                            chunk = char
                        else:
                            chunk += char
                    current = chunk
                else:
                    current = candidate
            else:
                lines.append(current)
                current = word
        if current:
            lines.append(current)
    return lines or [""]


@dataclass
class TextBlock:
    ko_lines: list[str]
    en_lines: list[str]
    ko_size: int
    en_size: int
    width: float
    height: float
    ko_line_h: int
    en_line_h: int
    gap: int

    @property
    def has_ko(self) -> bool:
        return bool(self.ko_lines)

    @property
    def has_en(self) -> bool:
        return bool(self.en_lines)


def layout_text(ko: str, en: str, base_size: float, max_width: float, fonts: Fonts) -> TextBlock:
    """한글 메인 + 영어 번역 블록. 폭에 맞춰 접고 실제 크기를 잰다."""
    ko_size = max(MIN_FONT, int(round(base_size)))
    en_size = max(MIN_FONT, int(round(ko_size * EN_SIZE_RATIO)))
    ko_font = fonts.get(ko_size)
    en_font = fonts.get(en_size)
    ko_lines = wrap_text(ko, ko_font, max_width) if ko else []
    en_lines = wrap_text(en, en_font, max_width) if en else []
    ko_line_h = line_height(ko_font)
    en_line_h = line_height(en_font)
    gap = int(round(ko_size * 0.30)) if ko_lines and en_lines else 0
    width = max([text_width(line, ko_font) for line in ko_lines]
                + [text_width(line, en_font) for line in en_lines] + [0])
    height = len(ko_lines) * ko_line_h + gap + len(en_lines) * en_line_h
    return TextBlock(ko_lines, en_lines, ko_size, en_size, width, height, ko_line_h, en_line_h, gap)


def draw_text_block(draw: ImageDraw.ImageDraw, block: TextBlock, left: float, top: float,
                    fonts: Fonts, align: str = "center", width: float = 0) -> None:
    ko_font = fonts.get(block.ko_size)
    en_font = fonts.get(block.en_size)
    bold = max(1, int(round(block.ko_size * 0.028)))
    y = top
    for line in block.ko_lines:
        x = left + (width - text_width(line, ko_font)) / 2 if align == "center" else left
        draw.text((x, y), line, font=ko_font, fill=INK, stroke_width=bold, stroke_fill=INK)
        y += block.ko_line_h
    y += block.gap
    for line in block.en_lines:
        x = left + (width - text_width(line, en_font)) / 2 if align == "center" else left
        draw.text((x, y), line, font=en_font, fill=EN_INK)
        y += block.en_line_h


# ── 패널·앵커 ─────────────────────────────────────────────────────────────
def panel_rect(index: int, count: int, size: tuple[int, int]) -> tuple[float, float, float, float]:
    width, height = size
    top = round(index * height / count)
    bottom = round((index + 1) * height / count)
    return 0.0, float(top), float(width), float(bottom - top)


def anchor_center(anchor: str, rect: tuple[float, float, float, float], half_w: float, half_h: float,
                  margin: float) -> tuple[float, float]:
    x, y, w, h = rect
    anchor = anchor.lower()
    if "left" in anchor:
        cx = x + margin + half_w
    elif "right" in anchor:
        cx = x + w - margin - half_w
    else:
        cx = x + w / 2
    if anchor.startswith("upper"):
        cy = y + margin + half_h
    elif anchor.startswith("lower"):
        cy = y + h - margin - half_h
    else:
        cy = y + h / 2
    return cx, cy


def clamp_center(cx: float, cy: float, rect: tuple[float, float, float, float], half_w: float,
                 half_h: float, margin: float) -> tuple[float, float]:
    x, y, w, h = rect
    left, right = x + margin + half_w, x + w - margin - half_w
    top, bottom = y + margin + half_h, y + h - margin - half_h
    cx = (left + right) / 2 if left > right else min(max(cx, left), right)
    cy = (top + bottom) / 2 if top > bottom else min(max(cy, top), bottom)
    return cx, cy


def tail_vector(tail: str) -> tuple[float, float]:
    tail = tail.lower()
    dx = -1.0 if "left" in tail else 1.0 if "right" in tail else 0.0
    dy = -1.0 if tail.startswith("up") else 1.0 if tail.startswith("down") else 0.0
    if dx == dy == 0:
        dy = 1.0
    norm = math.hypot(dx, dy)
    return dx / norm, dy / norm


# ── 도형 ─────────────────────────────────────────────────────────────────
def ellipse_points(cx: float, cy: float, a: float, b: float, steps: int = 96) -> list[tuple[float, float]]:
    return [(cx + a * math.cos(2 * math.pi * i / steps), cy + b * math.sin(2 * math.pi * i / steps))
            for i in range(steps)]


def starburst_points(cx: float, cy: float, a: float, b: float, spikes: int = 14,
                     inner: float = 0.76, twist: float = 0.0) -> list[tuple[float, float]]:
    points = []
    total = spikes * 2
    for i in range(total):
        angle = 2 * math.pi * i / total + twist
        radius = 1.0 if i % 2 == 0 else inner
        points.append((cx + a * radius * math.cos(angle), cy + b * radius * math.sin(angle)))
    return points


def offset_polygon(points: list[tuple[float, float]], cx: float, cy: float, scale: float) -> list[tuple[float, float]]:
    return [(cx + (x - cx) * scale, cy + (y - cy) * scale) for x, y in points]


def spray_tail(cx: float, cy: float, a: float, b: float, direction: tuple[float, float],
               length: float) -> list[tuple[float, float]]:
    """뾰족 꼬리 — 타원 경계에서 화자 쪽으로 뻗는 삼각형. 밑변은 타원 안쪽에 둔다."""
    dx, dy = direction
    denom = math.hypot(dx / a, dy / b) or 1.0
    edge_x, edge_y = cx + dx / denom, cy + dy / denom
    tip = (edge_x + dx * length, edge_y + dy * length)
    px, py = -dy, dx
    half = min(a, b) * 0.26
    base_x, base_y = cx + (edge_x - cx) * 0.55, cy + (edge_y - cy) * 0.55
    return [(base_x + px * half, base_y + py * half), tip, (base_x - px * half, base_y - py * half)]


def bead_tail(cx: float, cy: float, a: float, b: float, direction: tuple[float, float],
              radius: float) -> list[tuple[float, float, float]]:
    """생각 말풍선 구슬 꼬리 — 타원 경계 바로 밖에서 점점 작아지는 원 3개(동글동글)."""
    dx, dy = direction
    denom = math.hypot(dx / a, dy / b) or 1.0
    edge_x, edge_y = cx + dx / denom, cy + dy / denom
    small = min(a, b)
    beads = []
    distance = small * 0.08
    for scale in (0.20, 0.13, 0.075):
        r = small * scale
        distance += r * 1.05
        beads.append((edge_x + dx * distance, edge_y + dy * distance, r))
        distance += r * 1.05
    return beads


# ── 합성기 ───────────────────────────────────────────────────────────────
# ── 합성기 ───────────────────────────────────────────────────────────────
class Composer:
    """그림 위에 말풍선·캡션·UI 창을 그린다.

    배치(prepare)와 그리기(draw)를 나눈다. 연결 말풍선은 두 타원의 중심을 먼저 정하고
    합집합 윤곽 하나로 그려야 해서, 두 상자의 기하를 한 번에 계산해야 한다.
    """

    def __init__(self, image: Image.Image, fonts: Fonts, panel_count: int = 1, header_h: int = 0) -> None:
        self.art = image.convert("RGB")
        self.size = self.art.size
        self.fonts = fonts
        self.stroke = max(3, int(round(self.size[0] * STROKE_RATIO)))
        self.panel_count = max(1, panel_count)
        self.header_h = header_h
        self.geometry: dict[int, dict] = {}

    # ── 준비: 글자 재기 + 타원 크기·중심 정하기 ──────────────────────────
    def prepare(self, boxes: list[Box]) -> None:
        """한 칸에 2~4개 말풍선이 와도 겹치지 않게 위에서 아래로 쌓는다.

        글자가 길면 타원이 커져 칸을 넘치므로, 넘칠 때마다 글자 크기를 5.5%씩 줄여
        칸 안에 다 들어가는 배치를 찾는다(대본이 긴 대사를 허용하므로 필수).
        """
        by_panel: dict[int, list[Box]] = {}
        for box in boxes:
            by_panel.setdefault(box.panel, []).append(box)

        for panel, items in by_panel.items():
            rect = self.panel_rect(panel)
            geo: dict[int, dict] = {}
            for attempt in range(9):
                scale = 1 - 0.055 * attempt
                geo = {id(box): self._measure(box, rect, scale) for box in items}
                bubbles = [box for box in items if box.kind in BUBBLE_KINDS]
                chained = self._chain_pairs(bubbles, geo)
                if self._place(items, geo, rect, chained):
                    break
            self.geometry.update(geo)

    def _measure(self, box: Box, rect, scale: float) -> dict:
        x, y, w, h = rect
        base = self._base_size(w) * scale
        margin = w * PANEL_MARGIN_RATIO
        if box.kind in {"caption", "ui"}:
            return self._measure_panel_box(box, rect, base, margin)
        text_max = w * (0.34 if box.kind == "burst" else 0.40)
        block = layout_text(box.ko, box.en, base, text_max, self.fonts)
        fit = BURST_FIT if box.kind == "burst" else ELLIPSE_FIT
        pad = block.ko_size * 0.16
        a = max((block.width / 2) * fit + pad, block.ko_size * 1.25)
        b = max((block.height / 2) * fit + pad, block.ko_size * 0.95)
        return {"kind": box.kind, "block": block, "a": a, "b": b, "rect": rect, "margin": margin,
                "anchor": box.anchor, "tail": box.tail}

    def _measure_panel_box(self, box: Box, rect, base: float, margin: float) -> dict:
        x, y, w, h = rect
        max_w = w * (0.52 if box.kind == "ui" else 0.74)
        scale = 0.86 if box.kind == "ui" else 1.0
        block = layout_text(box.ko, box.en, base * scale, max_w - base * 0.9, self.fonts)
        pad_x = block.ko_size * 0.62
        pad_y = block.ko_size * 0.45
        width = min(max_w, block.width + pad_x * 2)
        height = block.height + pad_y * 2
        return {"kind": box.kind, "block": block, "rect": rect, "margin": margin,
                "anchor": box.anchor, "tail": box.tail, "a": width / 2, "b": height / 2,
                "panel_box": True, "pad_y": pad_y, "width": width, "height": height}

    def _chain_pairs(self, bubbles: list[Box], geo: dict[int, dict]) -> set[int]:
        """연결 말풍선 두 개의 중심을 이어 붙인다. 겹친 개체는 따로 배치하지 않는다."""
        chained: set[int] = set()
        for head, tail in zip(bubbles, bubbles[1:]):
            if head.chain not in {"start", "middle"} or tail.chain not in {"middle", "end"}:
                continue
            g1, g2 = geo[id(head)], geo[id(tail)]
            g1["cx"], g1["cy"] = anchor_center(g1["anchor"], g1["rect"], g1["a"], g1["b"], g1["margin"])
            g2["cy"] = g1["cy"] + (g1["b"] + g2["b"]) * 0.88
            g2["cx"] = g1["cx"] + (g1["a"] + g2["a"]) * 0.06 * (1 if "right" in g2["anchor"] else -1)
            g1["chain_partner"] = g2
            g2["chain_drawn"] = True
            chained.add(id(tail))
        return chained

    def _place(self, items: list[Box], geo: dict[int, dict], rect, chained: set[int]) -> bool:
        """앵커에서 시작해, 앞 상자와 겹치면 아래(또는 위)로 밀어 쌓는다. 칸을 넘치면 False."""
        x, y, w, h = rect
        placed: list[tuple[float, float, float, float]] = []  # cx, cy, a, b
        for box in items:
            g = geo[id(box)]
            if id(box) in chained:
                continue
            if g.get("panel_box"):
                if "left" in g["anchor"]:
                    left = x + g["margin"]
                elif "right" in g["anchor"]:
                    left = x + w - g["margin"] - g["width"]
                else:
                    left = x + (w - g["width"]) / 2
                if g["anchor"].startswith("lower"):
                    top = y + h - g["margin"] - g["height"]
                elif g["anchor"].startswith("upper"):
                    top = y + g["margin"]
                else:
                    top = y + (h - g["height"]) / 2
                for _ in range(6):
                    hit = next(((pcx, pcy, pa, pb) for pcx, pcy, pa, pb in placed
                                if abs(left + g["width"] / 2 - pcx) < g["width"] / 2 + pa - 4
                                and abs(top + g["height"] / 2 - pcy) < g["height"] / 2 + pb - 4), None)
                    if not hit:
                        break
                    top = hit[1] + hit[3] - g["height"] / 2 + g["height"] * 0.08
                g["left"], g["top"] = left, top
                placed.append((left + g["width"] / 2, top + g["height"] / 2, g["width"] / 2, g["height"] / 2))
                continue
            cx, cy = anchor_center(g["anchor"], rect, g["a"], g["b"], g["margin"])
            partner = g.get("chain_partner")
            for _ in range(8):
                pair = [(cx, cy, g["a"], g["b"])]
                if partner:
                    pair.append((partner["cx"], partner["cy"], partner["a"], partner["b"]))
                hit = None
                for pcx, pcy, pa, pb in placed:
                    for bx, by, ba, bb in pair:
                        if abs(bx - pcx) < (ba + pa) * 0.94 and abs(by - pcy) < (bb + pb) * 0.94:
                            hit = (pcx, pcy, pa, pb)
                            break
                    if hit:
                        break
                if not hit:
                    break
                step = hit[3] + g["b"] + g["block"].ko_size * 0.35
                if g["anchor"].startswith("lower"):
                    cy = hit[1] - step
                else:
                    cy = hit[1] + step
            g["cx"], g["cy"] = cx, cy
            if partner:
                # 연결 말풍선의 둘째 타원은 첫 타원의 최종 위치를 따라간다(겹침 폭 12%).
                dy = (g["b"] + partner["b"]) * 0.88
                side = 1 if "right" in partner["anchor"] else -1
                partner["cx"] = cx + (g["a"] + partner["a"]) * 0.05 * side
                partner["cy"] = cy + dy
            top_edge = y + g["margin"]
            bottom_edge = y + h - g["margin"]
            span_bottom = cy + g["b"]
            span_top = cy - g["b"]
            if partner:
                span_bottom = max(span_bottom, partner["cy"] + partner["b"])
                span_top = min(span_top, partner["cy"] - partner["b"])
            if span_top < top_edge - 2 or span_bottom > bottom_edge + 2:
                return False
            g["cx"], g["cy"] = cx, cy
            # 말풍선이 칸 아래쪽에 내려앉았으면 꼬리를 위로, 위쪽이면 아래로 돌린다(꼬리가 잘리지 않게).
            if str(g["tail"]).startswith("down") and cy + g["b"] > y + h * 0.64:
                g["tail"] = str(g["tail"]).replace("down", "up")
            elif str(g["tail"]).startswith("up") and cy - g["b"] < y + h * 0.36:
                g["tail"] = str(g["tail"]).replace("up", "down")
            placed.append((cx, cy, g["a"], g["b"]))
            if partner:
                placed.append((partner["cx"], partner["cy"], partner["a"], partner["b"]))
        return True

    def _base_size(self, panel_w: float) -> float:
        base = panel_w * KO_SIZE_RATIO
        # 1440×1800 원본은 화면에서 줄여 보므로 살짝 키운다.
        if panel_w / 1080 > 1.2:
            base *= 1.08
        return base

    def _prepare_panel_box(self, box: Box, rect, base: float, margin: float) -> None:
        x, y, w, h = rect
        max_w = w * (0.52 if box.kind == "ui" else 0.74)
        scale = 0.86 if box.kind == "ui" else 1.0
        block = layout_text(box.ko, box.en, base * scale, max_w - base * 0.9, self.fonts)
        pad_x = block.ko_size * 0.62
        pad_y = block.ko_size * 0.45
        width = min(max_w, block.width + pad_x * 2)
        height = block.height + pad_y * 2
        if "left" in box.anchor:
            left = x + margin
        elif "right" in box.anchor:
            left = x + w - margin - width
        else:
            left = x + (w - width) / 2
        if box.anchor.startswith("lower"):
            top = y + h - margin - height
        elif box.anchor.startswith("upper"):
            top = y + margin
        else:
            top = y + (h - height) / 2
        top = min(max(top, y + margin * 0.4), y + h - margin * 0.4 - height)
        self.geometry[id(box)] = {"block": block, "rect": [left, top, width, height],
                                  "pad_y": pad_y, "panel_rect": rect}

    def panel_rect(self, panel_no: int) -> tuple[float, float, float, float]:
        return panel_rect(max(0, panel_no - 1), self.panel_count, self.size)

    # ── 그리기 ───────────────────────────────────────────────────────────
    def draw(self, page: Image.Image, box: Box) -> dict:
        geo = self.geometry[id(box)]
        offset = (0, self.header_h)

        def shift(value):
            return (value[0] + offset[0], value[1] + offset[1])

        if box.kind in {"caption", "ui"}:
            left, top = geo["left"] + offset[0], geo["top"] + offset[1]
            width, height = geo["width"], geo["height"]
            draw = ImageDraw.Draw(page)
            radius = geo["block"].ko_size * (0.34 if box.kind == "ui" else 0.18)
            draw.rounded_rectangle([left, top, left + width, top + height], radius=radius,
                                   fill=PAPER, outline=INK, width=max(2, self.stroke // 2))
            draw_text_block(draw, geo["block"], left + (width - geo["block"].width) / 2,
                            top + geo["pad_y"], self.fonts, "center", geo["block"].width)
            return {"kind": box.kind, "panel": box.panel, "rect": [left, top, width, height],
                    "text": geo["block"].ko_lines + geo["block"].en_lines}

        block, a, b = geo["block"], geo["a"], geo["b"]
        cx, cy = shift((geo["cx"], geo["cy"]))
        direction = tail_vector(geo.get("tail") or "down")
        if box.kind == "burst":
            body = starburst_points(cx, cy, a, b, spikes=13, inner=0.76)
            tail = spray_tail(cx, cy, a, b, direction, max(a, b) * 0.55)
            self.paint(page, cx, cy, a, b, polys=[body], tails=[tail])
        elif box.kind == "thought":
            beads = bead_tail(cx, cy, a, b, direction, max(a, b))
            self.paint(page, cx, cy, a, b, ellipses=[(cx, cy, a, b)], beads=beads)
        else:
            if box.chain == "end" and geo.get("chain_drawn"):
                # 앞 타원이 이미 두 개를 합친 윤곽을 그렸다 — 여기서는 글자만 올린다.
                pass
            else:
                ellipses = [(cx, cy, a, b)]
                partner = geo.get("chain_partner")
                if partner:
                    pcx, pcy = shift((partner["cx"], partner["cy"]))
                    ellipses.append((pcx, pcy, partner["a"], partner["b"]))
                    pdir = tail_vector(partner.get("tail") or "down")
                    # 꼬리가 앞 타원 쪽으로 향하면 반대쪽(화자 쪽)으로 뒤집는다 — 겹친 타원에 묻히지 않게.
                    toward = (cx - pcx, cy - pcy)
                    norm = math.hypot(*toward) or 1.0
                    if (pdir[0] * toward[0] + pdir[1] * toward[1]) / norm > 0.2:
                        pdir = (-pdir[0], -pdir[1])
                    tail = spray_tail(pcx, pcy, partner["a"], partner["b"], pdir, max(partner["a"], partner["b"]) * 0.42)
                else:
                    tail = spray_tail(cx, cy, a, b, direction, max(a, b) * 0.42)
                self.paint(page, cx, cy, a, b, ellipses=ellipses, tails=[tail])
        if not (box.kind == "speech" and geo.get("chain_text_skip")):
            draw_text_block(ImageDraw.Draw(page), block, cx - block.width / 2, cy - block.height / 2,
                            self.fonts, "center", block.width)
        return {"kind": box.kind, "panel": box.panel, "center": [cx, cy, a, b], "tail": geo.get("tail"),
                "chain": box.chain, "text": block.ko_lines + block.en_lines}

    # 도형 페인트 — 바깥(테두리)과 안쪽(흰 바탕)을 마스크로 나눠 한 번에 칠한다.
    def paint(self, page, cx, cy, a, b, ellipses=None, polys=None, tails=None, beads=None) -> None:
        size = page.size
        outer = Image.new("L", size, 0)
        inner = Image.new("L", size, 0)
        od, ind = ImageDraw.Draw(outer), ImageDraw.Draw(inner)
        stroke = self.stroke
        for ex, ey, ea, eb in ellipses or []:
            od.ellipse([ex - ea, ey - eb, ex + ea, ey + eb], fill=255)
            ind.ellipse([ex - ea + stroke, ey - eb + stroke, ex + ea - stroke, ey + eb - stroke], fill=255)
        for points in polys or []:
            od.polygon(points, fill=255)
            ind.polygon(offset_polygon(points, cx, cy, 1 - stroke / max(stroke * 4.0, a * 0.55)), fill=255)
        for tail in tails or []:
            od.polygon(tail, fill=255)
            ind.polygon(offset_polygon(tail, cx, cy, 0.82), fill=255)
        for bx, by, r in beads or []:
            od.ellipse([bx - r, by - r, bx + r, by + r], fill=255)
            ind.ellipse([bx - r + stroke, by - r + stroke, bx + r - stroke, by + r - stroke], fill=255)
        outline = ImageChops.subtract(outer, inner)
        paint = Image.new("RGBA", size, (0, 0, 0, 0))
        paint.paste(Image.new("RGBA", size, PAPER + (255,)), (0, 0), inner)
        paint.paste(Image.new("RGBA", size, INK + (255,)), (0, 0), outline)
        page.alpha_composite(paint)


def compose(art: Image.Image, overlay: Overlay, fonts: Fonts, header: bool = True,
            header_override: dict | None = None) -> tuple[Image.Image, list[dict]]:
    width, height = art.size
    head = overlay.header if header else None
    if header_override:
        head = {**(head or {}), **header_override}
    header_h = header_height(width, head) if head else 0
    page = Image.new("RGBA", (width, height + header_h), PAPER + (255,))
    if head:
        draw_header(page, head, width, header_h, fonts)
    page.paste(art.convert("RGBA"), (0, header_h))

    composer = Composer(art, fonts, panel_count=overlay.panel_count, header_h=header_h)
    composer.prepare(overlay.boxes)
    boxes: list[dict] = []
    for box in overlay.boxes:
        award = composer.draw(page, box)
        award["en"] = box.en
        award["ko"] = box.ko
        boxes.append(award)
    return page.convert("RGB"), boxes

# ── 헤더 ─────────────────────────────────────────────────────────────────
def header_height(width: int, head: dict | None) -> int:
    if not head:
        return 0
    kind = head.get("kind") or "episode"
    ratio = {"cover": 0.175, "preview": 0.135}.get(kind, 0.085)
    return int(round(width * ratio))


def draw_header(page: Image.Image, head: dict, width: int, height: int, fonts: Fonts) -> None:
    """상단 헤더 띠 — 화수·표지 제목을 그림 밖(위)에 그린다."""
    draw = ImageDraw.Draw(page)
    draw.rectangle([0, 0, width, height], fill=PAPER)
    margin = int(width * 0.045)
    kind = head.get("kind") or "episode"
    label_ko = head.get("labelKo") or ""
    label_en = head.get("labelEn") or ""
    title_ko = head.get("titleKo") or ""
    title_en = head.get("titleEn") or ""
    sub_ko = head.get("subtitleKo") or ""
    sub_en = head.get("subtitleEn") or ""

    def bold(size: int) -> int:
        return max(1, int(round(size * 0.03)))

    if kind == "cover":
        size = int(width * 0.046)
        font = fonts.get(size)
        draw.text((margin, height * 0.24), title_ko, font=font, fill=INK,
                  stroke_width=bold(size), stroke_fill=INK, anchor="lm")
        en_font = fonts.get(int(width * 0.024))
        draw.text((margin, height * 0.24 + size * 1.30), title_en.upper(), font=en_font, fill=EN_INK, anchor="lm")
        if sub_ko:
            sub_font = fonts.get(int(width * 0.028))
            y = height * 0.24 + size * 1.30 + int(width * 0.024) * 1.35
            draw.text((margin, y), sub_ko, font=sub_font, fill=INK, anchor="lm")
            if sub_en:
                draw.text((margin + text_width(sub_ko, sub_font) + width * 0.018, y + width * 0.003),
                          sub_en, font=fonts.get(int(width * 0.020)), fill=EN_INK, anchor="lm")
        draw_badge(draw, head, width, height, margin, fonts, big=True)
    elif kind == "preview":
        label_font = fonts.get(int(width * 0.020))
        label = "  ".join(part for part in (label_ko, label_en) if part)
        draw.text((margin, height * 0.30), label, font=label_font, fill=EN_INK, anchor="lm")
        title_size = int(width * 0.030)
        title_font = fonts.get(title_size)
        draw.text((margin, height * 0.62), title_ko, font=title_font, fill=INK,
                  stroke_width=bold(title_size), stroke_fill=INK, anchor="lm")
        if title_en:
            draw.text((margin, height * 0.62 + title_size * 1.25), title_en, font=fonts.get(int(width * 0.018)),
                      fill=EN_INK, anchor="lm")
    else:
        size = int(width * 0.026)
        font = fonts.get(size)
        draw.text((margin, height / 2), label_ko, font=font, fill=INK,
                  stroke_width=bold(size), stroke_fill=INK, anchor="lm")
        used = text_width(label_ko, font)
        if label_en:
            en_font = fonts.get(int(width * 0.017))
            draw.text((margin + used + width * 0.014, height / 2 + size * 0.10), label_en,
                      font=en_font, fill=EN_INK, anchor="lm")
        if title_ko:
            title_size = int(width * 0.020)
            title_font = fonts.get(title_size)
            while text_width(title_ko, title_font) > width * 0.42 and title_size > MIN_FONT:
                title_size -= 1
                title_font = fonts.get(title_size)
            draw.text((width - margin, height / 2), title_ko, font=title_font, fill=EN_INK, anchor="rm")
    draw.line([0, height - 3, width, height - 3], fill=RULE, width=max(2, int(width * 0.0028)))
    draw.line([0, height - 9, width, height - 9], fill=(198, 198, 203), width=1)


def draw_badge(draw: ImageDraw.ImageDraw, head: dict, width: int, height: int, margin: int,
               fonts: Fonts, big: bool = False) -> None:
    label_ko = head.get("labelKo") or ""
    label_en = head.get("labelEn") or ""
    if not label_ko and not label_en:
        return
    size = int(width * (0.028 if big else 0.020))
    font = fonts.get(size)
    en_font = fonts.get(int(size * 0.68))
    text_w = max(text_width(label_ko, font), text_width(label_en, en_font))
    pad_x, pad_y = size * 0.75, size * 0.45
    box_w = text_w + pad_x * 2
    box_h = line_height(font) + (line_height(en_font) if label_en else 0) + pad_y * 2
    left = width - margin - box_w
    top = height * 0.16 if big else (height - box_h) / 2
    draw.rounded_rectangle([left, top, left + box_w, top + box_h], radius=size * 0.24, fill=INK)
    draw.text((left + box_w / 2, top + pad_y * 0.55), label_ko, font=font, fill=PAPER, anchor="ma")
    if label_en:
        draw.text((left + box_w / 2, top + pad_y * 0.55 + line_height(font) * 0.92), label_en,
                  font=en_font, fill=(226, 226, 230), anchor="ma")


# ── CLI ──────────────────────────────────────────────────────────────────
def main(argv: list[str]) -> int:
    parser = argparse.ArgumentParser(description="웹툰 말풍선·캡션·화수 헤더 코드 합성기")
    parser.add_argument("image", help="합성할 그림 PNG/JPG (글자 없는 원본)")
    parser.add_argument("-o", "--out", help="출력 PNG 경로")
    parser.add_argument("--overlay", help="카드 합성 JSON 경로")
    parser.add_argument("--pairs", help="[{'panel','en','ko'}, ...] JSON 경로(하위 호환)")
    parser.add_argument("--panels", type=int, default=1, help="--pairs 모드의 칸 수")
    parser.add_argument("--no-header", action="store_true", help="상단 화수 헤더를 그리지 않는다")
    parser.add_argument("--header-label", help="헤더 화수 표기 덮어쓰기(예: 3화)")
    parser.add_argument("--header-label-en", help="헤더 영문 표기 덮어쓰기(예: EPISODE 3)")
    parser.add_argument("--header-title", help="헤더 제목 덮어쓰기")
    parser.add_argument("--report", help="합성 좌표 보고서 JSON 경로")
    parser.add_argument("--debug", help="상자 경계를 표시한 디버그 PNG 경로")
    args = parser.parse_args(argv)

    if args.overlay:
        overlay = Overlay.from_dict(json.load(open(args.overlay, encoding="utf-8")))
    elif args.pairs:
        overlay = pairs_overlay(json.load(open(args.pairs, encoding="utf-8")), args.panels)
    else:
        parser.error("--overlay 또는 --pairs 가 필요합니다.")

    art = Image.open(args.image)
    if overlay.image and tuple(overlay.image) != art.size:
        overlay.image = art.size
    fonts = Fonts()
    override = {}
    if args.header_label:
        override["labelKo"] = args.header_label
    if args.header_label_en:
        override["labelEn"] = args.header_label_en
    if args.header_title:
        override["titleKo"] = args.header_title
    page, boxes = compose(art, overlay, fonts, header=not args.no_header, header_override=override or None)

    if args.out:
        page.save(args.out)
    if args.report:
        json.dump({"image": args.image, "out": args.out, "size": page.size, "boxes": boxes},
                  open(args.report, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
    if args.debug:
        debug = page.copy()
        draw = ImageDraw.Draw(debug)
        for box in boxes:
            if "rect" in box:
                x, y, w, h = box["rect"]
                draw.rectangle([x, y, x + w, y + h], outline=(220, 40, 60), width=3)
            elif "center" in box:
                cx, cy, a, b = box["center"]
                draw.ellipse([cx - a, cy - b, cx + a, cy + b], outline=(220, 40, 60), width=3)
        debug.save(args.debug)
    print(json.dumps({"ok": True, "out": args.out, "size": page.size, "boxes": len(boxes),
                      "kinds": sorted({box.get("kind") for box in boxes})}, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
