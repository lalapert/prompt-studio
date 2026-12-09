// 「포맷 템플릿」 카탈로그 (v85, 2026-12-10).
//
// 세린 부장(@karina) 전달로 성민 님 지시를 받아, X 레퍼런스 두 계정을 화수 님 기준
// (게시물 1개가 아니라 계정 전체 패턴 + 우리 쪽 활용 요소)으로 분석한 결과를 화면으로 옮겼다.
//  ① @CrazystarXu — 「캐릭터 의상 분해도(Outfit Breakdown)」: 중앙 전신 + 좌측 착장 분해 +
//     우측 상단 표정 2컷 + 우측 하단 소품 + 손그림 화살표·라벨. 본문은 7단계(얼굴·헤어 /
//     피부·체형 / 의상 / 포즈·표정 / 배경·소품 / 구도·광 / 화풍·가드) + 영문 한 줄 태그 요약.
//  ② @VoxcatAI — 「화풍 공식(Style and tone)」: `A × B × C × D` 4단 화풍 벡터 → 압축 아이디어
//     한 줄 → 캐릭터 슬롯 → 재질·팔레트·구도·브랜드 코드 문단 → 비율·점유율.
//     같은 계정이 「은밀 관찰(몰래 찍기) 앵글」 Skill 전문도 공개했다 — 촬영 위치 라이브러리,
//     발견 당한 순간, 불완전 구도 허용 목록, 초점거리 표, 조명·장소·화질 목록.
//
// 이 파일의 본문은 레퍼런스 문장을 그대로 옮긴 것이 아니라, 두 계정에서 확인한 **구조**를
// 우리 화풍·캐릭터에 바로 쓰도록 새로 쓴 것이다(원문 복제 0). 카드 1장 = 복사 가능한 프롬프트 1개.
//
// 안전 가드(성민 님 확정 기준): 모든 카드는 **명확한 성인**만 쓰고, 원작 미성년·학생 캐릭터의
// 성적 대상화 연출을 하지 않는다. 의상 분해도에는 교복·학생 설정과 속옷 평면 배치를 넣지 않고,
// 은밀 관찰 앵글은 공공·반공공 장소·완전 착장으로 한정하며 사적 공간·신체 부위 프레이밍을 금지한다.
// 문단 규격은 v84와 같다 — 본문은 빈 줄(`\n\n`)로 나눈 문단이고 마크다운 기호를 쓰지 않는다.
//
// 성민 님 전용 제작실(PROMPT_WRITING_RULES.md §21)과는 완전히 별개다. 이 파일은 카탈로그
// 데이터만 담고, 제작실의 localStorage(`sera_studio_workspace_v1`)를 읽거나 쓰지 않는다.

// 슬롯 정의 — 화면에서 입력한 값이 본문의 대괄호 자리(`[CHARACTER]` 등)를 바꾼다.
// 비워 두면 대괄호가 그대로 남아 어디를 채워야 하는지 보인다.
const FORMAT_SLOTS = {
  CHARACTER: {
    key: "CHARACTER",
    label: "캐릭터",
    hint: "예: Kafka (Honkai: Star Rail) — a woman in her early thirties with violet hair",
    tone: "rose"
  },
  OUTFIT: {
    key: "OUTFIT",
    label: "의상 · 소품",
    hint: "예: camel wool coat, cream knit, charcoal wide slacks, black loafers, tan leather tote",
    tone: "amber"
  },
  STYLE_VECTOR: {
    key: "STYLE_VECTOR",
    label: "화풍 벡터 (A × B × C × D)",
    hint: "예: ink-brush action illustration × minimal opera colour × one-stroke figure × large negative space",
    tone: "violet"
  },
  LOCATION: {
    key: "LOCATION",
    label: "장소",
    hint: "예: in a bookstore aisle on a quiet weekday afternoon (공공·반공공 장소만)",
    tone: "sky"
  }
};

// 의상 분해도 7단계 이름 — 화면 칩으로 보여 주고, `구조만 복사`의 뼈대로도 쓴다.
const OUTFIT_STAGES = [
  "얼굴·헤어",
  "피부·체형",
  "의상 설계",
  "포즈·표정",
  "배경·소품",
  "구도·광",
  "화풍·가드"
];

// 화풍 공식 5단계 이름.
const STYLE_STAGES = [
  "화풍 벡터 (4단)",
  "압축 아이디어 한 줄",
  "캐릭터 슬롯 + 정체성 보존",
  "재질·팔레트·구도",
  "브랜드 코드·비율"
];

// 은밀 관찰 앵글 5단계 이름.
const CANDID_STAGES = [
  "촬영 위치",
  "초점거리·전경 가림",
  "피사체 행동",
  "발견 당한 순간",
  "구도·광·화질"
];

const FORMAT_GROUPS = [
  {
    id: "outfit",
    name: "캐릭터 의상 분해도 (Outfit Breakdown)",
    short: "의상 분해도",
    accent: "amber",
    source: "@CrazystarXu 공개 게시물(2026-12-06 · 조회 5.0만 · 북마크 529)의 7단계 구조를 우리 기준으로 재작성",
    note:
      "중앙 전신 1컷 + 좌측 착장 분해 + 우측 상단 표정 2컷 + 우측 하단 소품, 손그림 화살표·라벨. " +
      "본문은 복사하면 7문단으로 그대로 들어가고, `구조만 복사`는 빈칸 채우기용 뼈대를 줍니다. " +
      "성인 캐릭터 전용이며 교복·학생 설정과 속옷 평면 배치는 넣지 않습니다.",
    slots: ["CHARACTER", "OUTFIT"],
    stages: OUTFIT_STAGES,
    cards: [
      {
        id: "FMT-OB-01",
        title: "종이 배경 · 의상 분해도",
        subtitle: "3:4 세로 · 미회색 종이 위에 오린 사진처럼 붙인 설정집",
        tags: ["3:4", "종이 배경", "실사", "7단계"],
        ratio: "3:4",
        skeleton: [
          "1 얼굴·헤어 — [CHARACTER] 고정 외형(얼굴형·눈·헤어)을 중앙과 우측 패널에 똑같이",
          "2 피부·체형 — 모공·결이 보이는 피부, 한쪽 다리에 체중, 양발 바닥",
          "3 의상 설계 — [OUTFIT] 전체 착장 + 좌측에 겉옷→상의→하의→양말→신발 순서로 평면 배치",
          "4 포즈·표정 — 중앙 정면 전신(한 손으로 머리 정리), 우측 상단 웃는 컷 + 생각하는 컷",
          "5 배경·소품 — 미회색 종이 1장, 우측 하단에 가방·책·작은 소품 정물",
          "6 구도·광 — 3:4 세로 3열, 머리끝·신발끝 살리기, 정면 약간 측광, 얇은 그림자",
          "7 화풍·가드 — 옷에서 뽑은 4색, 짧은 영문 라벨, 얼굴·의상 고정, 글자 뭉침 금지"
        ].join("\n"),
        body: [
          "Photorealistic character outfit breakdown board printed on warm greige textured paper, 3:4 vertical editorial collage. One full-body cutout stands in the centre, a column of separated garments runs down the left side, two expression panels sit at the upper right, and a still life of personal items is gathered at the lower right, all joined by a few thin hand-drawn black arrows.",
          "[CHARACTER], a clearly adult woman in her late twenties or older, fully clothed. Keep her defining features — face shape, eye colour, hair length and parting, and any signature mark — identical in the central photograph and in every secondary panel. Her hair is styled exactly as described, with visible strand separation and a natural hairline.",
          "Natural skin with visible pores, fine texture, and a soft flush on the cheeks, never airbrushed. Shoulders are relaxed, her weight rests on one leg, and both feet are planted flat, so the hem and the cuffs sit at slightly different heights.",
          "[OUTFIT]. The look is complete and fully worn: outer layer, top, bottom, footwear, and one bag. The left column shows each garment pressed flat and shot from directly above in the order it is worn, from shoulder to shoes, including the pair of socks or tights and the shoes side by side. Garments and accessories only; no undergarments appear anywhere on the board. Every flat-lay piece keeps its real proportion, seam, button, and fabric weave.",
          "The central pose is a calm front-facing standing shot, one hand lifting her hair away from the ear and the other resting at her side, chin level, eyes to the lens. The upper right holds two matching panels of the same woman: a shoulder crop with a small open smile, and a waist-up panel with her head turned slightly and one palm turned upward.",
          "The background is a single sheet of warm greige paper with fine fibre texture. At the lower right her everyday items are arranged as a clean cutout still life: the bag with its clasp and strap, a folded book, a small tin, and one personal charm. Each object keeps its own outline and a very soft contact shadow.",
          "Three-column collage inside a 3:4 frame. The central figure runs the full height with the top of her head and the soles of both shoes inside the frame, and the secondary panels are about two thirds that scale. A single soft frontal key with a slight side bias keeps fabric folds, knit ribbing, and leather sheen readable, while cutout edges stay crisp and shadows stay thin so every piece looks pasted onto the same sheet.",
          "The palette is pulled from the outfit: two neutrals, one main colour, and a single small accent. Labels are short English words in clean hand-lettered sans, one or two words per item, placed beside the arrows and kept small, with no long text blocks and no crowded lettering. Keep the board flat and the pieces separate. Avoid swapped faces between panels, drifting garment shapes, cropped feet, overlapping flat-lay items, warped hands, mismatched shadow directions, and garbled text."
        ].join("\n\n")
      },
      {
        id: "FMT-OB-02",
        title: "화이트 스튜디오 · 의상 분해도",
        subtitle: "2:3 세로 · 하이키 흰 배경, 룩북 카탈로그 느낌",
        tags: ["2:3", "화이트 스튜디오", "실사", "7단계"],
        ratio: "2:3",
        skeleton: [
          "1 얼굴·헤어 — [CHARACTER] 고정 외형을 중앙과 얼굴 패널 두 장에 그대로",
          "2 피부·체형 — 실제 피부 결, 곧은 자세, 한쪽 무릎 힘을 뺀 스탠딩",
          "3 의상 설계 — [OUTFIT] 전체 착장 + 좌측에 옷걸이 레일에 걸린 낱개 의상",
          "4 포즈·표정 — 중앙 정면 전신, 우측 상단 웃는 컷 + 조용한 정면 컷",
          "5 배경·소품 — 흰 사이클로라마, 우측 하단 가방·신발 정렬",
          "6 구도·광 — 2:3 세로 2열, 옷걸이 레일이 좌측 경계, 부드러운 정면광",
          "7 화풍·가드 — 흰 배경 색번짐 금지, 한 단어 영문 라벨만, 얼굴 고정"
        ].join("\n"),
        body: [
          "Photorealistic outfit breakdown sheet on a seamless high-key white studio background, 2:3 vertical. A single full-body figure is centred with clean margin above her hair and below her shoes, a rail of separated garments hangs at the left edge, two face panels are stacked at the upper right, and her shoes and bag sit at the lower right.",
          "[CHARACTER], a clearly adult woman in her late twenties or older, fully clothed, with the same face, hair length, and hair colour in the central shot and both face panels. Strand separation and a natural hairline stay visible against the white background.",
          "Skin keeps its real texture and a faint natural flush, with soft studio light wrapping the cheek and collarbone. Her posture is upright and easy, one knee softened, both feet flat, shoulders level.",
          "[OUTFIT]. The outfit is worn in full — outer layer, top, bottom, footwear, and one bag. On the left, the same pieces hang or lie pressed and separated from shoulder to shoes, facing the camera at true scale, with the socks or tights folded and the shoes paired. Garments and accessories only; no undergarments appear on the sheet.",
          "The main pose is a straightforward front-facing stand with arms relaxed and eyes to the lens. The upper-right panels show a laughing three-quarter crop and a quiet closed-mouth portrait with her chin slightly lowered, matched to the main face.",
          "A white cyclorama with a faint floor curve fills the background, and her bag and shoes are lined up at the lower right with individual soft shadows. Nothing else enters the frame.",
          "A vertical two-column composition with the garment rail acting as the left border and the face panels tucked into the upper-right corner. Broad soft key from the front, a subtle gradient falloff behind her, and a crisp edge on every cutout keep the sheet catalogue-clean.",
          "Colour is limited to the outfit plus one small accent, with no warm cast on the white. Labels are minimal one-word English tags in thin sans, close to the arrows, never over her face or the garment centres. Avoid grey studio murk, faces that change between panels, garment pieces that merge, bent hangers, and long blocks of text."
        ].join("\n\n")
      },
      {
        id: "FMT-OB-03",
        title: "야외 콘크리트 · 의상 분해도",
        subtitle: "3:4 세로 · 회색 벽 앞, 낮 자연광 스트리트 룩북",
        tags: ["3:4", "야외", "실사", "7단계"],
        ratio: "3:4",
        skeleton: [
          "1 얼굴·헤어 — [CHARACTER] 고정 외형, 야외 바람에 흩어진 잔머리",
          "2 피부·체형 — 낮빛 아래 자연스러운 혈색, 후면 다리에 체중",
          "3 의상 설계 — [OUTFIT] 전체 착장 + 좌측에 콘크리트 벽에 붙인 낱개 의상",
          "4 포즈·표정 — 중앙 허리 살짝 튼 정면, 우측 상단 어깨 너머 미소 + 웃음",
          "5 배경·소품 — 민 콘크리트 벽, 우측 하단 모자·열쇠·캔버스백",
          "6 구도·광 — 3:4 세로 3열, 오전 측광, 벽에 세로 그라데이션",
          "7 화풍·가드 — 행인·간판 금지, 짧은 영문 라벨, 신발 끝까지 프레임"
        ].join("\n"),
        body: [
          "Photorealistic street-lookbook outfit breakdown pinned against a bare pale concrete wall in daylight, 3:4 vertical. The full-body cutout sits in the centre, the separated garments are taped down the left side, two expression panels sit at the upper right, and her bag, cap, and keys rest at the lower right.",
          "[CHARACTER], a clearly adult woman in her late twenties or older, fully clothed, on public pavement in front of the wall. Her face, hair length, and hair colour stay identical in the centre and the two upper-right panels, with loose strands moving slightly in the air.",
          "Skin shows real texture and a light outdoor flush, and the daylight keeps small shadows under the jaw and the collarbone. Her stance is casual, weight on the back leg, both shoes on the ground, one hand in a pocket.",
          "[OUTFIT]. She wears the whole look — outer layer, top, bottom, footwear, and one bag — and the left column repeats each piece flattened against the concrete in wearing order, from jacket to shoes, with the socks or tights folded and the shoes side by side. Garments and accessories only; no undergarments appear in the flat lay.",
          "The centre is a front-facing stand with a small turn at the waist and a direct look at the lens. The upper-right panels give a half-smile over the shoulder and a candid mid-blink laugh, both on the same face.",
          "The wall behind her is plain pale concrete with fine pores, hairline cracks, and no graffiti. At the lower right her cap, keys, and canvas bag are laid out with their own thin shadows, and a strip of pavement runs under her shoes.",
          "Three columns inside 3:4, with the figure reaching from the top of her hair to the soles of both shoes and a narrow band of ground left below. Daylight comes from the side at mid-morning, so fabric creases and knit loops read clearly while the wall keeps a soft vertical gradient.",
          "Palette comes from the outfit plus the concrete grey, with one accent colour repeated in the small items. Labels are short hand-lettered English words beside the arrows only. Avoid a busy street behind her, other pedestrians, faces that change between panels, cropped shoes, floating taped garments, and unreadable or oversized lettering."
        ].join("\n\n")
      },
      {
        id: "FMT-OB-04",
        title: "애니 화풍 · 의상 분해도",
        subtitle: "3:4 세로 · 셀 채색 애니 설정화로 같은 7단계",
        tags: ["3:4", "애니", "설정화", "7단계"],
        ratio: "3:4",
        skeleton: [
          "1 얼굴·헤어 — [CHARACTER] 고정 외형, 애니 실루엣과 머리카락 덩어리",
          "2 피부·체형 — 셀 채색 피부 2톤, 곧은 자세, 양발 바닥",
          "3 의상 설계 — [OUTFIT] 전체 착장 + 좌측에 평면 의상 일러스트",
          "4 포즈·표정 — 중앙 정면 전신, 우측 상단 활짝 웃는 얼굴 + 생각하는 얼굴",
          "5 배경·소품 — 오프화이트 종이, 우측 하단 가방·노트·참",
          "6 구도·광 — 3:4 세로 3열, 2톤 셀 명암, 얇은 림 하이라이트",
          "7 화풍·가드 — 사진 질감 혼입 금지, 손가락 수 고정, 글자 최소"
        ].join("\n"),
        body: [
          "Anime illustration of a character outfit breakdown sheet, 3:4 vertical, clean cel shading with crisp lineart. The full-body figure stands in the centre on a warm off-white sheet, separated garments are drawn down the left side, two expression heads sit at the upper right, and small props are placed at the lower right, linked by hand-drawn arrows.",
          "[CHARACTER], a clearly adult woman in her late twenties or older, fully clothed, drawn with the same face, hair shape, and eye colour in the central figure and both expression heads. Hair keeps a clear silhouette and defined strand clumps.",
          "Flat cel skin with one soft blush shape and a single shadow tone, clean collarbone line, upright relaxed posture with weight on one leg and both feet drawn on the ground.",
          "[OUTFIT]. The full look is drawn worn — outer layer, top, bottom, footwear, and one bag — and the left column repeats each piece as a flat garment drawing in wearing order, from jacket to shoes, with the socks or tights folded and the shoes paired. Garments and accessories only; no undergarments are drawn on the sheet.",
          "The centre pose is a calm front-facing stand with one hand at the hair and the other at her side. The upper-right heads show a bright open smile and a thoughtful turn with one finger to the chin, both matching the central face.",
          "The background is a plain warm off-white sheet with faint paper grain, and her bag, notebook, and a small charm sit at the lower right as clean cutout drawings with thin contact shadows.",
          "Three-column layout in a 3:4 frame, the figure from the top of the hair to the soles of both shoes, secondary panels at about two thirds scale. Even two-tone cel shading with a thin rim highlight, no gradients that break the flat look.",
          "Limited palette taken from the outfit plus one accent, consistent line weight, and short English labels in a light hand-lettered style beside the arrows. Avoid mixing illustration and photo textures, faces that change between panels, merged garment shapes, extra fingers, and dense text."
        ].join("\n\n")
      }
    ]
  },
  {
    id: "style",
    name: "화풍 공식 (Style and tone)",
    short: "화풍 공식",
    accent: "violet",
    source: "@VoxcatAI 공개 프롬프트(2026-11-14 · 12-01 · 12-07 · 12-08)의 4단 화풍 벡터 + 고정 문단 구조를 우리 문장으로 재작성",
    note:
      "`A × B × C × D` 4단 화풍 벡터 한 줄이 제목이 되고, 그 아래에 압축 아이디어 한 줄 → 캐릭터 슬롯 → " +
      "재질·팔레트·구도·브랜드 코드 문단이 고정 순서로 붙습니다. 화풍 벡터만 갈아 끼우면 같은 캐릭터가 " +
      "다른 시리즈로 보이므로, 한 계정 안에서 반복 노출을 만들 때 씁니다.",
    slots: ["CHARACTER", "STYLE_VECTOR"],
    stages: STYLE_STAGES,
    cards: [
      {
        id: "FMT-ST-01",
        title: "화풍 공식 빌더",
        subtitle: "4단 벡터 + 6문단 고정 골격 · 벡터만 바꿔 시리즈 만들기",
        tags: ["빌더", "4단 벡터", "시리즈"],
        ratio: "9:16 / 2:3",
        skeleton: [
          "1 Style and tone: [A] × [B] × [C] × [D] — 네 개의 화풍 단어를 ×로 잇는다",
          "2 압축 아이디어 한 줄 — 이 화풍이 무엇을 줄이고 무엇으로 정체성을 남기는가",
          "3 [CHARACTER] + 정체성 보존 — 실루엣·헤어·대표색·상징만 남긴다",
          "4 형태·비율 → 선·명암 매체 → 자동 팔레트(주색1 + 강조1 + 중성) → 구도·여백",
          "5 브랜드 코드 — 화면에 숨는 작은 표식 1~2개(눈에 띄지 않게)",
          "6 비율·피사체 점유율 → 마무리 문장에서 화풍 벡터를 한 번 더 반복"
        ].join("\n"),
        body: [
          "Style and tone: [STYLE_VECTOR].",
          "Core idea: reduce the character to one dominant gesture and one identifying colour cue, and let empty space carry the composition instead of detail.",
          "[CHARACTER], a clearly adult character: preserve only the elements that make the character recognisable — silhouette, hair shape, eye colour, signature garment line, and one symbol or prop — and translate them into the style vector above.",
          "Build the figure from a few large shapes rather than a complete anatomical drawing, with clean edges and deliberate gaps. The medium is flat colour with a single texture accent, thin contour lines only where they carry structure, and shading reduced to one shadow tone.",
          "Derive the palette from the character automatically: one dominant colour from hair or signature garment, one neutral from paper or skin, and one small high-saturation accent reserved for the eyes, a hair ornament, or the key prop. Keep total coverage of the accent under five percent of the frame.",
          "Compose a single subject slightly off centre with generous negative space around it, and place one large geometric or atmospheric shape behind the figure so the silhouette reads at thumbnail size.",
          "Hide a small brand mark rather than signing loudly: one minimal geometric motif repeated inside the contour or the background lines, at low contrast, plus an optional tiny handwritten word in the bottom corner. The mark should be discovered, not advertised.",
          "Vertical framing with the subject occupying roughly forty to sixty percent of the frame, finished with the same four style words as a closing sentence so the series stays consistent across posts."
        ].join("\n\n")
      },
      {
        id: "FMT-ST-02",
        title: "먹선 활극 · Ink-Brush Action",
        subtitle: "동양 수묵 × 극소 색면 × 한 획 구성 × 큰 여백",
        tags: ["수묵", "액션", "4단 벡터", "9:16"],
        ratio: "9:16",
        body: [
          "Style and tone: East-Asian ink action illustration × minimal opera colour × one-stroke figure construction × generous negative space.",
          "Core idea: compress a single combat instant into a handful of brush strokes — heavy black sweeps carry the body's weight, one long crimson arc carries speed, and empty paper carries the space.",
          "[CHARACTER], a clearly adult character: keep only the silhouette, hair mass, weapon or signature prop, and one identity colour, and translate them into ink action language.",
          "Build the body from three or four broad dry-brush strokes with feathered edges: a thick shoulder mass, a sweeping torso line, a hard diagonal for the planted leg, and a single sharp accent for the striking limb. Leave the joints unresolved where the eye can complete them, and let the brush texture do the anatomy.",
          "Use one dominant ink black, one paper white, one long crimson arc for the motion path, and one small mineral-green or stone-blue note to keep the character's identity. No gradients and no rendered volume; the density of the ink alone suggests depth.",
          "Place the figure low and off centre so the crimson arc can travel up and out of the frame, and keep the upper third almost empty except for a few dry specks that follow the direction of the strike.",
          "Add a single small seal-like square in a corner in the character's accent colour as a quiet brand mark, and a barely visible brush-written word beneath it.",
          "9:16 vertical, figure at about thirty-five to fifty percent of the frame, motion path crossing at least one edge. Finish with the same four style words so a series stays recognisable. Avoid soft digital airbrush, full-body detail rendering, lens blur, and crowded backgrounds."
        ].join("\n\n")
      },
      {
        id: "FMT-ST-03",
        title: "종이 인형극 · Paper Puppet Folk",
        subtitle: "민속 인형 × 달콤한 기묘함 × 동심원 눈 × 파스텔 에어브러시",
        tags: ["민속", "인형", "4단 벡터", "2:3"],
        ratio: "2:3",
        body: [
          "Style and tone: folk paper-cut puppet illustration × sweet-eerie doll aesthetic × ringed-eye symbolism × soft pastel airbrush volume.",
          "Core idea: turn the character into a small hand-made puppet — paper-cut blocks make the outline, concentric colour rings make the eye, and a soft airbrush gradient makes the volume.",
          "[CHARACTER], a clearly adult character: keep the hairstyle, garment silhouette, and one identifying ornament, and rebuild them as painted paper pieces with visible cut edges.",
          "The face is a smooth matte mask with a shortened nose and mouth and oversized eyes built from two or three concentric rings of colour. Limbs are segmented at the joints like a jointed doll, with a small round pin visible at each shoulder and hip.",
          "Palette is taken from the character: the main colour fills the garment block, a second colour sinks into the shadows and the drifting haze, and one vivid accent is saved for the outer eye ring and a single prop detail. Background is a much lighter tint of the main colour, never pure white.",
          "Compose the puppet slightly turned, one arm lifted toward a prop, the gaze resting on the hand rather than the viewer, so the large eyes and the small gesture pull in opposite directions.",
          "Fold one paper-fold motif into the hair ornament or the garment trim as a quiet brand mark, and keep it the same shape across the series.",
          "2:3 vertical poster framing with the puppet occupying about half the height, generous margin above. Finish with the same four style vectors. Avoid glossy CG rendering, sharp photographic light, mismatched paper edges, and busy patterned backgrounds."
        ].join("\n\n")
      },
      {
        id: "FMT-ST-04",
        title: "단색 리본 · Monochrome Ribbon",
        subtitle: "단색 플랫 벡터 × 리본 헤어 × 미니멀 인물 × 드리미 에디토리얼",
        tags: ["플랫 벡터", "미니멀", "4단 벡터", "9:16"],
        ratio: "9:16",
        body: [
          "Style and tone: monochrome flat vector × flowing ribbon hair × minimal portrait × dreamy editorial.",
          "Core idea: press the character into one colour system, turn the hair into a single flowing ribbon shape, and leave the face almost blank with only the minimum features.",
          "[CHARACTER], a clearly adult character: keep the hair silhouette, one accessory, and one facial cue, and render them as flat vector shapes in a single colour family.",
          "Hair becomes a broad ribbon mass with fine parallel line gradients inside it, spilling past the frame edge. The face is a flat pale shape with two simple eye marks and a single line for the mouth, with no shading.",
          "One background colour fills the whole frame, tonal steps of the same hue separate hair from garment, and a single lapis-blue dot is the only contrasting note, used once in the accessory.",
          "Tilt the head strongly, almost inverted, so the composition reads as a floating poster rather than a portrait, and keep the lower third nearly empty.",
          "Place a tiny ear ornament or a minimal geometric mark in the same colour as the background line work as the series signature.",
          "9:16 vertical, subject filling the upper two thirds. Finish with the same four style words. Avoid gradients with multiple hues, rendered shading, detailed facial features, and photographic texture."
        ].join("\n\n")
      }
    ]
  },
  {
    id: "candid",
    name: "은밀 관찰 앵글 (Candid / Observer)",
    short: "은밀 관찰 앵글",
    accent: "sky",
    source: "@VoxcatAI 공개 Skill 아티클(2026-09-09 · 조회 272만 · 북마크 4,656)의 촬영 위치·구도 목록을 안전 가드와 함께 재작성",
    note:
      "카메라가 장애물 뒤에서 몰래 잡은 듯한 비완벽 구도가 핵심입니다. 성인·완전 착장·공공장소 한정이고, " +
      "사적 공간·신체 부위 프레이밍·실제 인물 사생활 침해는 다루지 않습니다(전부 가상 연출). " +
      "장소 칸에는 공공·반공공 장소만 적어 주세요.",
    slots: ["CHARACTER", "LOCATION"],
    stages: CANDID_STAGES,
    cards: [
      {
        id: "FMT-CA-01",
        title: "문틀 너머 · 장애물 관찰",
        subtitle: "전경 20~35% 차폐 · 35~50mm · 살짝 기운 구도",
        tags: ["장애물", "35~50mm", "실사"],
        ratio: "3:4 / 2:3",
        body: [
          "Photorealistic candid photograph, staged fiction, of a clearly adult woman in her late twenties or older, fully clothed, in a public place.",
          "[CHARACTER] is [LOCATION], absorbed in what she is doing, unaware of the camera. The camera waits just outside a doorway or behind a pillar, so a dark edge of the frame — doorframe, wall corner, or shelf side — covers about a fifth to a third of the image without touching her face.",
          "She is not posing: she is checking her phone, adjusting her sleeve, or reading a label, mid-motion, weight on one hip, one hand busy and one hand idle.",
          "Lens around 35 to 50 mm at roughly eye height but slightly off-axis, so the frame sits a little crooked, the subject is pushed off centre, and one side keeps more empty space than the other.",
          "Lighting is whatever the place actually gives: cool overhead fluorescents, warm shelf lamps, or daylight from a shopfront, falling on her from one side with natural falloff and no studio key.",
          "Real skin texture, natural hair strands, honest fabric folds, believable hands, mild sensor noise, and a shallow but imperfect depth of field, as if shot quickly on a phone or a small mirrorless camera.",
          "In about a quarter of the versions she has just noticed the camera — a sidelong glance, a pause, a slightly narrowed eye — but her expression stays restrained, never a theatrical shock.",
          "Keep the framing imperfect but readable, and never isolate her body into a body-part crop: the face and the whole upper figure must stay identifiable. Avoid private interiors, changing areas, stairwells shot from below, and any framing that turns a public street into surveillance."
        ].join("\n\n")
      },
      {
        id: "FMT-CA-02",
        title: "원거리 망원 압축",
        subtitle: "70~200mm 압축 · 배경 뭉개짐 · 거리감 있는 관찰",
        tags: ["망원", "70~200mm", "실사"],
        ratio: "2:3 / 16:9",
        body: [
          "Photorealistic candid telephoto photograph, staged fiction, of a clearly adult woman in her late twenties or older, fully clothed, in a public space.",
          "[CHARACTER] stands in [LOCATION], far enough from the camera that the perspective compresses and the background stacks up behind her in soft layers.",
          "She is between actions — waiting, glancing at a window, lifting a cup — with her body angled away from the lens and her attention somewhere else in the frame.",
          "A 135 to 200 mm equivalent lens from across the space compresses the distance, throws the foreground and background into a gentle blur, and leaves her face crisp and identifiable while the surroundings turn into colour masses.",
          "Composition is a little late and a little off: she sits near one third of the frame, the horizon is not perfectly level, and part of a sign, railing, or passer-by cuts into an edge.",
          "Ambient light only, with the exposure driven by the place rather than by a setup, so highlights on a window or a lamp can blow out slightly.",
          "Mild compression artefacts, slight motion blur at the edges, natural grain, and imperfect focus on the frame border complete the snapshot feel.",
          "Occasionally she turns her head toward the lens mid-frame, caught but not performing, with a calm questioning look rather than a pose.",
          "The subject stays fully clothed and identifiable; the surroundings stay public. Avoid tight body-part crops, low angles from behind, zoomed detail of clothing openings, and anything that reads as surveillance of a private moment."
        ].join("\n\n")
      },
      {
        id: "FMT-CA-03",
        title: "유리 반사 · 간접 시선",
        subtitle: "상점 유리 반사 · 이중 윤곽 · 도시의 겹침",
        tags: ["반사", "85mm", "실사"],
        ratio: "3:4",
        body: [
          "Photorealistic candid photograph, staged fiction, of a clearly adult woman in her late twenties or older, fully clothed, in a public place.",
          "Seen through the glass of [LOCATION], [CHARACTER] arrives doubled: a sharp reflection over a soft view of the interior behind it.",
          "She is mid-gesture — touching her collar, checking a reflection, setting down a cup — and the glass adds a second, slightly offset outline around her shoulder and hair.",
          "The camera is on the public pavement, about 85 mm, held casually at chest height, with reflections of the street layered across the lower corner and a bright highlight streak crossing one edge of the frame.",
          "Composition keeps her at one side, lets the window frame cut through the picture, and leaves a large area of reflected city to balance her.",
          "Light is mixed: warm interior lamps inside the glass against cooler daylight outside, both reflected at slightly different intensities, with the glass glare allowed to bloom.",
          "Real skin and fabric seen through glass keep their texture, with faint ghosting, a little haze, and natural noise rather than a clean render.",
          "In some versions her eyes meet the reflection and the lens at once, so the viewer cannot tell whether she has noticed.",
          "The reflection must never reveal private interiors, a changing room, or another person's face. Keep her fully clothed and the frame public, and avoid reflections used to expose the body or to imply hidden observation of a private space."
        ].join("\n\n")
      }
    ]
  }
];

// 화면·테스트가 같이 쓰는 파생 값 — 카드마다 그룹·단계 이름을 붙여 둔다.
const FORMAT_CARDS = FORMAT_GROUPS.flatMap(group =>
  group.cards.map(card => ({ ...card, group: group.id, groupName: group.name, stages: group.stages }))
);

// 슬롯 치환 — 입력값이 비면 대괄호를 그대로 남겨 채울 자리를 보여 준다.
function buildFormatPrompt(body, values = {}) {
  let text = String(body ?? "");
  for (const slot of Object.keys(FORMAT_SLOTS)) {
    const raw = values?.[slot];
    const value = typeof raw === "string" ? raw.trim() : "";
    if (!value) continue;
    text = text.split(`[${slot}]`).join(value);
  }
  return text;
}

// 카드가 실제로 쓰는 슬롯만 골라 준다(입력 줄을 카드마다 다르게 보여 주기 위함).
function formatCardSlots(card) {
  const used = new Set();
  for (const slot of Object.keys(FORMAT_SLOTS)) {
    if (String(card.body ?? "").includes(`[${slot}]`)) used.add(slot);
  }
  return Object.keys(FORMAT_SLOTS).filter(slot => used.has(slot));
}

function formatCardById(id) {
  return FORMAT_CARDS.find(card => card.id === id) ?? null;
}

function formatCardsByGroup(groupId) {
  return FORMAT_CARDS.filter(card => card.group === groupId);
}
