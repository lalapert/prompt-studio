#!/usr/bin/env python3
"""한글 자막 합성 검증 — 1줄·2줄·2말풍선이 말풍선 흰 여백을 벗어나지 않는지 확인한다.

`compose_ko_subtitle.py`가 만드는 자막을 실제 이미지에 합성한 뒤, 원본과의 픽셀
차이(=자막 잉크)를 재서 다음을 단언한다.

  1. 자막 잉크가 말풍선 안쪽(테두리 안전 여백 포함)에만 있다 — 밖으로 넘침 0
  2. 자막 아래 여백이 최소 안전 여백(폰트 10%, 최소 4px) 이상이다 — 아래 이탈 0
  3. 자막 윗변과 영어 글자 아랫변이 겹치지 않는다 — 겹침 0
  4. 자막 잉크의 가로 중심이 말풍선 중심에서 3px 안에 있다 — 가운데 정렬
  5. 자막 잉크의 세로 덩어리 수가 번역문 줄 수와 같다 — 2줄이 2줄로 그려짐

사용 예:
  python3 scripts/verify-ko-subtitle-multiline.py --out work/subtitle-check
  # 통과하면 exit 0, 실패하면 어떤 단언이 깨졌는지 출력하고 exit 1.
"""

from __future__ import annotations

import argparse
import importlib.util
import json
import os
import sys

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
SUB_EN_FONT = [
    "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
    "/usr/share/fonts/truetype/freefont/FreeSansBold.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    "/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.otf",
]
CANVAS = (900, 1200)
PAGE_BG = (205, 196, 186)   # 만화 페이지 바탕(회백색) — 말풍선 테두리가 글자로 오검출되지 않게
BUBBLE_BORDER = 3
TOL_CENTER = 3.0


def load_composer(path: str):
    spec = importlib.util.spec_from_file_location("compose_ko_subtitle", path)
    module = importlib.util.module_from_spec(spec)
    # dataclass가 __module__로 자기 자신을 찾으므로 실행 전에 등록한다.
    sys.modules[spec.name] = module
    spec.loader.exec_module(module)
    return module


def en_font(size: int) -> ImageFont.FreeTypeFont:
    for path in SUB_EN_FONT:
        if os.path.exists(path):
            return ImageFont.truetype(path, size)
    raise SystemExit("영어 글자용 폰트를 찾지 못했습니다: " + ", ".join(SUB_EN_FONT))


def draw_bubble(image: Image.Image, box, en_lines, en_size=40, pad_ratio=0.20):
    """말풍선(테두리 + 흰 속) 하나와 그 안의 영어 글자를 굽는다."""
    draw = ImageDraw.Draw(image)
    x, y, w, h = box
    draw.ellipse([x, y, x + w, y + h], fill="white", outline="black", width=BUBBLE_BORDER)
    font = en_font(en_size)
    spacing = max(4, int(round(en_size * 0.35)))
    box_en = draw.multiline_textbbox((0, 0), "\n".join(en_lines), font=font,
                                     spacing=spacing, align="center")
    tw = box_en[2] - box_en[0]
    draw.multiline_text((x + (w - tw) / 2 - box_en[0], y + int(h * pad_ratio) - box_en[1]),
                        "\n".join(en_lines), font=font, fill="black",
                        spacing=spacing, align="center")
    return font


def compose_case(module, name: str, bubbles, subtitles, out_dir: str):
    """말풍선 배치를 그린 원본과, 자막을 합성한 결과를 저장한다."""
    image = Image.new("RGB", CANVAS, PAGE_BG)
    for entry in bubbles:
        box, en_lines = entry[0], entry[1]
        pad_ratio = entry[2] if len(entry) > 2 else 0.20
        draw_bubble(image, box, en_lines, pad_ratio=pad_ratio)
    src = os.path.join(out_dir, f"{name}-src.png")
    dst = os.path.join(out_dir, f"{name}-ko.png")
    image.save(src)
    placed = module.compose(src, dst, subtitles, report_path=os.path.join(out_dir, f"{name}-report.json"))
    return src, dst, placed


def ink_mask(src_path: str, dst_path: str) -> np.ndarray:
    src = cv2.imread(src_path, cv2.IMREAD_COLOR).astype(np.int16)
    dst = cv2.imread(dst_path, cv2.IMREAD_COLOR).astype(np.int16)
    diff = np.abs(src - dst).max(axis=2)
    return (diff > 8).astype(np.uint8)


def row_segments(mask: np.ndarray, min_ink: int = 3) -> int:
    rows = np.where(mask.sum(axis=1) >= min_ink)[0]
    if len(rows) == 0:
        return 0
    segments, start, prev = 0, rows[0], rows[0]
    for row in rows[1:]:
        if row - prev > 2:
            segments += 1
            start = row
        prev = row
    return segments + 1


def check_case(module, name: str, src_path: str, placed, expected_lines, problems: list[str]):
    """자막 잉크가 말풍선 안에 있는지 픽셀로 확인한다."""
    gray = cv2.cvtColor(cv2.imread(src_path, cv2.IMREAD_COLOR), cv2.COLOR_BGR2GRAY)
    bubbles = module.detect_bubbles(gray)
    detected = []
    for cand in bubbles:
        tb = module.detect_text(gray, cand)
        if tb is None:
            continue
        if tb.text_bbox[2] - tb.text_bbox[0] < tb.bbox[2] * 0.15:
            continue
        detected.append(module.measure_space(gray, cand, tb))
    detected.sort(key=lambda b: (b.bbox[1], b.bbox[0]))

    mask = ink_mask(src_path, os.path.join(os.path.dirname(src_path), name + "-ko.png"))
    if not detected:
        problems.append(f"{name}: 말풍선을 찾지 못했습니다")
        return []

    rows = []
    for idx, (bubble, used) in enumerate(zip(detected, placed)):
        x, y, w, h = bubble.bbox
        sub = np.zeros_like(mask)
        sub[y:y + h, x:x + w] = mask[y:y + h, x:x + w]
        ys, xs = np.where(sub > 0)
        lines = expected_lines[idx] if idx < len(expected_lines) else 1
        if len(ys) == 0:
            problems.append(f"{name}[{idx + 1}]: 자막 잉크가 없습니다")
            continue

        # 1. 말풍선 안쪽만 — 테두리에서 4px 안쪽 사각형까지 허용(타원 내부는 더 넓다)
        inner = (xs >= x + 4) & (xs <= x + w - 4) & (ys >= y + 4) & (ys <= y + h - 4)
        if not inner.all():
            problems.append(f"{name}[{idx + 1}]: 자막이 말풍선 밖으로 {int((~inner).sum())}px 넘쳤습니다")

        # 2. 아래 안전 여백 — 폰트 10%, 최소 4px
        margin = max(4, int(round(used.font_size * 0.10))) if used.font_size else 4
        bottom_gap = (y + h) - int(ys.max())
        if bottom_gap < margin:
            problems.append(f"{name}[{idx + 1}]: 아래 여백 {bottom_gap}px < 안전 여백 {margin}px")

        # 3. 영어 글자와 겹침 0
        if bubble.text_bbox:
            if int(ys.min()) <= bubble.text_bbox[3]:
                problems.append(f"{name}[{idx + 1}]: 영어 아랫변 {bubble.text_bbox[3]}px 아래에서 자막이 시작해야 하는데 {int(ys.min())}px")

        # 4. 가운데 정렬
        ink_center = (int(xs.min()) + int(xs.max())) / 2.0
        if abs(ink_center - bubble.center_x) > TOL_CENTER:
            problems.append(f"{name}[{idx + 1}]: 자막 중심 {ink_center:.1f} vs 말풍선 중심 {bubble.center_x:.1f}")

        # 5. 줄 수
        drawn = row_segments(sub)
        if drawn != lines:
            problems.append(f"{name}[{idx + 1}]: 번역문 {lines}줄인데 {drawn}줄로 그려졌습니다")

        rows.append({
            "bubble": f"{x},{y} {w}x{h}",
            "subtitle": (used.text or "").replace("\n", " / "),
            "font_px": used.font_size,
            "expected_lines": lines,
            "drawn_lines": drawn,
            "gap_px": bubble.gap_height,
            "bottom_gap_px": bottom_gap,
            "margin_px": margin,
            "ink_bbox": [int(xs.min()), int(ys.min()), int(xs.max()), int(ys.max())],
            "bubble_bbox": [x, y, x + w, y + h],
            "center_delta_px": round(ink_center - bubble.center_x, 2),
        })
    if len(placed) > len(detected):
        problems.append(f"{name}: 자막 {len(placed)}개 중 말풍선 {len(detected)}개만 잡혔습니다")
    return rows


def main(argv: list[str]) -> int:
    parser = argparse.ArgumentParser(description="한글 자막 1줄·2줄·2말풍선 여백 검증")
    parser.add_argument("--script", default=os.path.join(HERE, "compose_ko_subtitle.py"))
    parser.add_argument("--out", default="work/subtitle-check")
    args = parser.parse_args(argv)
    os.makedirs(args.out, exist_ok=True)
    module = load_composer(args.script)

    one_bubble_line = (140, 120, 620, 300)
    two_bubbles_top = (120, 120, 660, 300)
    two_bubbles_bottom = (120, 520, 660, 300)


    cases = [
        # 1줄 자막 × 1말풍선 (기존 확인본과 같은 조건)
        dict(name="a-1line",
             bubbles=[(one_bubble_line, ["That trap activates at three."])],
             subtitles=["(저 함정은 3시에 작동해.)"], lines=[1]),
        # 2줄 자막 × 1말풍선 (영어 2줄)
        dict(name="b-2line",
             bubbles=[(one_bubble_line, ["Forbidden magic... they say", "it plants a seed in a soul."])],
             subtitles=["(금단의 마법 말이야.\n영혼에 씨앗을 심는 마법이 있대.)"], lines=[2]),
        # 2말풍선 × 각 1줄 (v97 04-02 같은 컷)
        dict(name="c-2bubble",
             bubbles=[(two_bubbles_top, ["She enrolled."]),
                      (two_bubbles_bottom, ["She never came to class."])],
             subtitles=["(입학은 했는데,)", "(수업에 나온 적이 없어요.)"], lines=[1, 1]),
        # 2말풍선 × 위 2줄 · 아래 1줄 (v97 02-07 같은 컷)
        dict(name="d-2bubble-2line",
             bubbles=[(two_bubbles_top, ["Hey, Celiana."]),
                      (two_bubbles_bottom, ["Forbidden magic... they say", "it plants a seed in a soul."])],
             subtitles=["(셀리아나, 잠깐.)", "(금단의 마법 말이야.\n영혼에 씨앗을 심는 마법이 있대.)"],
             lines=[1, 2]),
        # 여백이 좁은 말풍선의 2줄 자막 — 축소로도 넘치지 않아야 한다
        # (영어를 아래로 내리고 말풍선을 줄여 영어 아래 여백을 40~60px로 만든 경우)
        dict(name="e-tight-2line",
             bubbles=[((150, 880, 600, 210), ["Forbidden magic... they say",
                                              "it plants a seed in a soul."], 0.34)],
             subtitles=["(금단의 마법 말이야.\n영혼에 씨앗을 심는 마법이 있대.)"], lines=[2]),
    ]

    problems: list[str] = []
    table = []
    for case in cases:
        src, dst, placed = compose_case(module, case["name"], case["bubbles"],
                                        case["subtitles"], args.out)
        rows = check_case(module, case["name"], src, placed, case["lines"], problems)
        table.append({"case": case["name"], "bubbles": rows})
        print(f"[{case['name']}] {len(rows)}말풍선")
        for row in rows:
            print(f"  · 자막 {row['expected_lines']}줄 → {row['drawn_lines']}줄 · "
                  f"폰트 {row['font_px']}px · 여백 {row['gap_px']}px · "
                  f"아래 여백 {row['bottom_gap_px']}px(최소 {row['margin_px']}) · "
                  f"중심 오차 {row['center_delta_px']}px · 잉크 {row['ink_bbox']} ⊂ {row['bubble_bbox']}")

    with open(os.path.join(args.out, "report.json"), "w", encoding="utf-8") as fh:
        json.dump({"cases": table, "problems": problems}, fh, ensure_ascii=False, indent=2)

    if problems:
        print("\n실패:", file=sys.stderr)
        for problem in problems:
            print("  -", problem, file=sys.stderr)
        return 1
    print(f"\nPASS — {len(cases)}케이스 · 여백 이탈·잘림·겹침 0 (결과: {args.out})")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
