# 체크포인트 · LoRA 1:1 매칭 표 (v40)

실제 ComfyUI PNG 메타데이터, Anima(`Hoseki`) 워크플로, Krea 2 무검열터보 및 SERA LoRA 학습 세팅 기준으로 정리한 **체크포인트(UNET/CLIP/VAE) × LoRA 1:1 매칭 표**입니다.

## 1. 작업 유형별 베이스 모델 · LoRA 1:1 매칭

| 작업 유형 | 베이스 체크포인트 / UNET | CLIP / VAE | LoRA 체인 및 권장 강도 | 샘플러 · 해상도 · 비고 |
| :--- | :--- | :--- | :--- | :--- |
| **애니메 (`anime` · `카라2-애니메` = Krea 2 Anime-tuned, 2026-12-05 9장 테스트 확정)** | `카라2-애니메.safetensors` (= `krea2_anime_tuned_turbo_fp8_scaled.safetensors`, 단독 Turbo) · 하이브리드 시 `krea2_anime_tuned_raw` 0→2 steps + `turbo` 2→8 steps | CLIP: `qwen3vl_4b_fp8_scaled.safetensors`<br>VAE: `qwen_image_vae.safetensors` | 1. `실사(Krea2)전용_화질미감강화_마스터피스` (**0.5**)<br>2. `실사(Krea2)전용_감성색감_멜랑콜리` (**0.3**)<br>선명한 캐릭터 컷은 마스터피스 **0.5** 단독(멜랑콜리 OFF)<br>고대비·분위기 테스트는 마스터피스 **1.0** + 멜랑콜리 **0.5**(합산 1.5 · 2026-12-10 추가)<br>`ModelSamplingFlux` **fixed shift 1.15** (`base_shift = max_shift = 1.15`) | `steps: 8`, `cfg: 1.0`, `euler` / `simple` (8GB VRAM 권장값)<br>프롬프트는 `anime illustration of ...` 자연어 + `-tag` 제외 태그(capgen 포맷), 네거티브 없음<br>기존 Anima(호세키) 카드는 가끔 쓰는 보조 옵션으로 유지 |
| **반실사 · Krea2 무검열터보 (메인 / 애니→반실사 변환)** | `애니반실사(Krea2)_무검열터보_다시와.safetensors` | CLIP: `qwen3vl_4b_fp8_scaled.safetensors` (`type: krea2`)<br>VAE: `애니(Anima)전용_색감보정VAE.safetensors` | 1. `실사(Krea2)전용_화질미감강화_마스터피스.safetensors` (**1.30**)<br>2. `멜랑콜리` (**1.00**)<br>3. `니지시스` (**1.00**) | `steps: 8`, `cfg: 1.0`, `euler` / `simple`<br>플라스틱 광택 방지를 위해 `convertAnimeToSemireal()` 매트 피부 앵커 사용 |
| **반실사 · SERA (LoRA 사용, Turbo)** | `애니반실사(Krea2)_공식터보_NVFP4.safetensors` | CLIP: `qwen3vl_4b_fp8_scaled.safetensors` (`type: krea2`)<br>VAE: `애니(Anima)전용_색감보정VAE.safetensors` | 1. `SERA_krea2_v1_000001250.safetensors` (**0.60~0.70**)<br>2. `화질미감강화_마스터피스` (**0.70~0.90**, 또는 OFF) | `steps: 8`, `cfg: 1.0`, `euler` / `simple`<br>`2:3 (832×1248)` 또는 `9:16 (768×1344)` |
| **반실사 · SERA (LoRA 사용, Raw)** | `krea/Krea-2-Raw` (비증류 원본) | CLIP: `qwen3vl_4b_fp8_scaled.safetensors`<br>VAE: `애니(Anima)전용_색감보정VAE.safetensors` | 1. `SERA_krea2_v1_000001500.safetensors` (**0.80~0.90**)<br>2. 스타일 LoRA 선택 적용 (**0.60~0.80**) | `steps: 20~28`, `cfg: 3.5~4.5`, `euler` / `simple`<br>`2:3 (832×1248)` |
| **반실사 · Others (다른 인물, NijiSIS)** | `애니반실사(Krea2)_공식터보_NVFP4.safetensors` | CLIP: `qwen3vl_4b_fp8_scaled.safetensors`<br>VAE: `애니(Anima)전용_색감보정VAE.safetensors` | 1. `화질미감강화_마스터피스` (**1.2~1.5**)<br>2. `감성색감_멜랑콜리` (**0.8~1.0**)<br>*(SERA LoRA 반드시 OFF)* | `steps: 8`, `cfg: 1.0`, `euler` / `simple`<br>`2:3 (832×1248)` |
| **선화 · 모치즈키화풍 (AO / SION / MINTY / Others)** | `애니반실사(Krea2)_공식터보_NVFP4.safetensors` | CLIP: `qwen3vl_4b_fp8_scaled.safetensors`<br>VAE: `애니(Anima)전용_색감보정VAE.safetensors` | 1. `화질미감강화_마스터피스` (**1.5**)<br>2. `감성색감_멜랑콜리` (**1.0**)<br>3. `날카로운원색_모치즈키화풍` (**1.0**) | `steps: 8`, `cfg: 1.0`, `euler` / `simple`<br>`9:16 (Portrait)`, `1.0 MP`, `prompt_enhance: false` |
| **공통 업스케일러** | — | — | — | `애니용_4배업스케일_애니샤프.pth` |

## 2. SERA LoRA 체크포인트(스텝별) 1:1 매칭

학습 조건: `krea/Krea-2-Raw` 베이스, 54장(1024px), rank 32 / alpha 32, 총 1750 steps (`SERA_krea2_v1`).

| 체크포인트 스텝 | 캐릭터 고정력 | 화풍·구도 유연성 | Turbo(8스텝) 권장 강도 | 추천 용도 |
| :--- | :--- | :--- | :--- | :--- |
| **`1000` step** | 중상 | 매우 높음 | `0.65 ~ 0.75` | 다양한 앵글(측면·후면·하이앵글), 다른 화풍/스타일 LoRA 믹스용 |
| **`1250` step** | 높음 | 높음 | **`0.60 ~ 0.70` (1순위 추천)** | Turbo 환경 메인 실전용 — 뭉개짐 없이 얼굴 유지 + 포즈 변화 자유로움 |
| **`1500` step** | 매우 높음 | 보통 | `0.50 ~ 0.60` | Raw 모델 또는 단일 LoRA 정면/상반신 선명한 화보용 |
| **`1750` step** | 과적합 경계 | 낮음 (정면 굳음) | `0.45 ~ 0.55` (Turbo 비추천) | Raw 모델 단독 사용 시에만 권장. Turbo + 타 LoRA 중첩 시 눈 밑 번짐·피부 얼룩 발생 |

## 3. 세린 전용 화풍 LoRA 조합 수치 (Krea 2)

세린 전용 카탈로그의 `colorline` · `rofan`(irt_5433)은 아래 공통 베이스 위에서 2~3개 LoRA만 조합한다. (2026-12-05 사용자 결정으로 `ukii`/`44_UKIi` LoRA와 보너스 믹스는 쓰지 않고, `t4444`는 폐기했다.) 아무 조합에서나 `prompt_enhance: false`를 유지한다.

- **공통 베이스**: `애니반실사(Krea2)_공식터보_NVFP4.safetensors` (또는 `애니반실사(Krea2)_무검열터보_다시와.safetensors`)
- **CLIP / VAE**: `qwen3vl_4b_fp8_scaled.safetensors` · `애니(Anima)전용_색감보정VAE.safetensors`
- **샘플러**: `steps: 8`, `cfg: 1.0`, `euler / simple`, `Clip Skip: 2`
- **해상도**: `2:3 (832×1248)`, 와이드 컷만 `3:2 (1248×832)`

| 화풍 | LoRA 조합 (적용 순서) | 강도 | 프롬프트 규격 |
| :--- | :--- | :--- | :--- |
| **색연필선화 (`colorline`)** — 하윤·다인(성인) · 마키마·레제·시로코·제인 도(일반 전용 일상 20장) | 1. `Colorful_Line_Art_Krea2.safetensors`<br>2. `화질미감강화_마스터피스`<br>3. `감성색감_멜랑콜리` | **1.00**<br>**0.80 ~ 1.00**<br>**0.00 ~ 0.30** (`0.30` 권장 · 여백 극대화 시 OFF) | 트리거 워드 `Colorful Line Art`를 맨 앞에, `partially colored, color trace, clean white paper background`로 여백 유지. 네거티브 없음. 기성 캐릭터는 일반 모드에만 넣는다 |
| **로판웹툰체 (`rofan`)** — 이브·노엘 전용 | 1. `irt_5433 style Krea2 v1 EP8.safetensors` ([Civitai](https://civitai.com/models/2688386/irt5433-style-animakrea2))<br>2. `화질미감강화_마스터피스`<br>3. `감성색감_멜랑콜리` | **0.8 ~ 1.0** (단독 **0.9 ~ 1.0**)<br>**0.8 ~ 1.0**<br>**0.0 ~ 0.3** | 트리거 `@irt_5433, irt_5433 style` + `soft rofan manhwa illustration, delicate cel shading, luminous anime eyes`로 시작. `Shift 6.0`(또는 Krea2 Turbo 8 steps · CFG 1.0 · euler/simple). 네거티브 없음 |

- **실측 최적값 (2026-12-05, 40장 테스트)**:
  - **색연필선화**: 마스터피스 `0.8 ~ 1.0`, 멜랑콜리 `0.0 ~ 0.3`(`0.3` 권장, 여백을 최대로 살릴 때 OFF), 색연필 LoRA `1.0`.
  - **로판웹툰체(irt_5433)**: 마스터피스 `0.8 ~ 1.0`, 멜랑콜리 `0.0 ~ 0.3`, irt_5433 LoRA `0.8 ~ 1.0`(단독 `0.9 ~ 1.0`), `Shift 6.0`. 로판/웹툰 특유의 부드러운 셀 음영과 큰 눈이 살아나고, `1.0`을 넘기면 얼굴이 웹툰 표지처럼 납작해지므로 캐릭터 LoRA와 겹칠 때는 `0.9`부터 확인한다.
- **주의**: 두 화풍 모두 Turbo 기준이라 LoRA 합산 강도가 2.6을 넘으면 선이 뭉개지고 색이 탄다. 색연필선화에서 여백이 흐려지면 멜랑콜리를 먼저 끄고, 그래도 안 되면 마스터피스를 0.80까지 내린다.

### 3-1. 예쁜선화 3색 엄격 제한 (v39)

노아·베라·키라는 **검정 · 흰색 · 각자의 시그니처 컬러**만 쓴다. 본문 어디에도 다른 색상 단어(red · pink · gold · amber · rose · purple · yellow · orange · brown · blue · emerald …)를 남기지 않는다. 중간 회색 계열(`grey` · `charcoal`)과 `silver`는 흑·백의 명도 변주로 보고 허용한다.

| 캐릭터 | 허용 팔레트 | 시그니처 표기 | 금지 예 → 교체 |
| :--- | :--- | :--- | :--- |
| **노아 (NOA)** | 검정 · 흰색 · 코발트블루 | `cobalt-blue` | `golden sunset` → `soft sunset`, `pastel pink knit` → `white crew-neck knit`, `navy trousers` → `black trousers` |
| **베라 (VERA)** | 검정 · 흰색 · 에메랄드그린 | `emerald-green` | `delicate gold chain necklace` → `fine silver chain necklace`, `ivory satin` → `white satin`, `honey` · `pink` · `amber` 조명 → `soft` · `white` |
| **키라 (KIRA)** | 검정 · 흰색 · 크림슨레드 | `crimson-red` | `red latex` → `crimson-red latex`, `metallic gold heels` → `metallic silver heels`, 강조색이 `electric-yellow` · `hot-pink` 등이던 카드 → `crimson-red` |

- 대상은 세린 예쁜선화(노아 83 · 베라 78 · 키라 58), 일반 예쁜선화(노아 64 · 베라 53 · 키라 22), 성인 예쁜선화(노아 52 · 베라 52), 성인 카라선화의 키라 20장까지 전부다.
- `tests/studio.test.mjs`의 **「예쁜선화 노아·베라·키라는 검정·흰색·시그니처 3색만 쓴다」**가 482장을 전수 검사해 시그니처 밖 색상 단어 0건을 보장한다.

### 3-2. 애니메 · `카라2-애니메` LoRA 조합 (2026-12-05 사용자 확정 · 9장 테스트)

애니 화풍은 `카라2-애니메.safetensors`(`Krea 2 Anime-tuned` = `krea2_anime_tuned_turbo_fp8_scaled.safetensors`) 단독 Turbo 위에 Krea2 실사 계열 LoRA를 **낮은 강도로만** 얹는다. 2026-12-05 `카라2-애니메` 9장을 눈으로 비교해 아래 조합을 확정했다.

- **베이스 · 샘플러**: `카라2-애니메` 단독 Turbo · CLIP `qwen3vl_4b_fp8_scaled.safetensors` · VAE `qwen_image_vae.safetensors` · `ModelSamplingFlux` fixed shift `1.15` · `steps: 8` · `cfg: 1.0` · `euler / simple` · `prompt_enhance: false`
- **확정 조합**

| 순서 | LoRA | 강도 | 용도 · 메모 |
| :--- | :--- | :--- | :--- |
| **기본 (Best)** | 1. `실사(Krea2)전용_화질미감강화_마스터피스`<br>2. `실사(Krea2)전용_감성색감_멜랑콜리` | **0.5**<br>**0.3** | 차분한 색·깨끗한 선·정돈된 얼굴. 일상·화보·분위기 컷의 기본값 |
| **선명 (Sharp)** | `실사(Krea2)전용_화질미감강화_마스터피스` 단독 | **0.5** | 캐릭터 중심·얼굴이 또렷해야 하는 컷. 멜랑콜리는 OFF |
| **고대비·분위기 테스트 (2026-12-10 신규 LoRA 조합)** | 1. `화질미감강화_마스터피스`<br>2. `감성색감_멜랑콜리` | **1.0**<br>**0.5** | 강한 명암·깊은 색온도·무거운 여백. 원작 전투·밤·실내 분위기 컷에 쓰는 **테스트 옵션**이며 기본값은 아니다 |

- **주의**: 두 조합 모두 0.5/0.3처럼 낮게 건다. 1.0 근처로 올리면 애니 특유의 색이 눌리고 선이 뭉개진다. 멜랑콜리를 0.3 위로 올리면 전체가 흐려지므로 밝고 맑은 컷에는 끈다. 그래서 신규 LoRA 조합(`마스터피스 1.0 + 멜랑콜리 0.5`, 합산 1.5)은 **고대비·분위기 테스트 전용 옵션**이다 — 원작 전투 장면·밤·실내처럼 명암이 필요한 컷에서만 쓰고, 피부가 흐려지거나 선이 뭉개지면 바로 기본값(0.5+0.3)으로 돌린다. 같은 프롬프트를 두 세팅으로 한 장씩 뽑아 비교하는 용도다.
- **Anima 유지**: 기존 Anima(호세키) 카드 본문과 세팅은 지우지 않고 **가끔 쓰는 보조 옵션**으로 남긴다(사용자 요청). Anima 카드는 단부루 태그 문법이라 `카라2-애니메`에서 그대로 쓰면 색이 뭉치므로, 필요할 때는 Anima 모델로 따로 돌린다.
- **앱 반영**: `src/app.js`의 `STYLE_RECIPES.anime` 레시피 카드와 `index.html`의 애니메 배너가 같은 수치를 보여주고, `tests/studio.test.mjs`의 **「애니메는 카라2-애니메 확정 세팅을 보여준다」**가 문구를 검사한다.

## 4. 실사 AI 인플루언서 — `실사 무검열터포 리얼포토` (2026-12-05 사용자 확정)

인플루언서풍 실사 컷(일상 스냅·거울 셀카·OOTD·밤 플래시)을 뽑는 전용 조합이다. 앱에서는 일반 모드 화풍 **한국인 실사(인스타)**(`insta`)로 열리고, 일상 40장이 이 조합을 쓴다. 위 3장의 세린 전용 화풍(색연필선화·로판웹툰체)과 별개로, 실사 전용 모델·LoRA만 쓴다.

- **모델**: `krea2_turbo_1.0.safetensors` (`realistic photography - Krea 2 Turbo`, [Civitai](https://civitai.com/models/3014611/realistic-photography?modelVersionId=3421775))
- **베이스 · 샘플러**: `Krea 2 Turbo` · CLIP `qwen3vl_4b_fp8_scaled.safetensors` · `steps: 8`, `cfg: 1.0`, `euler` / `simple` · `prompt_enhance: false`
- **LoRA 체인**

| 순서 | LoRA | 강도 | 트리거 · 메모 |
| :--- | :--- | :--- | :--- |
| 1 (메인 스타일) | **`RawGirl [Krea2] v3.0`** ([Civitai](https://civitai.com/models/2762732/rawgirl-krea2)) | **0.70** | 트리거 없음. 가짜 보케 없는 폰카 딥포커스·밤 플래시·거울 셀카·OOTD·NSFW LoRA 호환 |
| 2 (대체 스타일) | `SEEDRAAI REAL - Natural Photography V2` | 0.80 ~ 1.10 | 트리거 없음. RawGirl 대신 쓸 때만 (같이 걸지 않음) |
| 3 (질감) | `Real Skin \| Pores, Freckles, Uneven Tone (SeedraAI)` | 0.50 ~ 0.70 | 트리거 `r3alsk1n`. 모공·피부 결 보강. 캐릭터 LoRA와 병용할 때는 `0.70` |
| 4 (폰카 질감, 선택) | `Casual Smartphone Realism` | 0.70 ~ 1.00 | 트리거 `casualphone_x7`. 셀카·일상 스냅에만 |
| 5 (인물) | 자체 학습 캐릭터 LoRA (`vnrhea` 등) | 0.70 ~ 0.80 | 캐릭터 고정용. RawGirl과 합산 `2.2` 넘기지 않음 |

- **타깃 바이브**: `yeonseo040.zip` · `eun.ha_04` 결 — 쿨톤 백옥 피부, 시스루뱅 흑발, 쇄골·옆구리 미니 타투, 밤 플래시 직광, 0.5배 하이앵글/거울 셀카, 일상 속 아슬아슬한 노출.
- **주의**: 8스텝 Turbo라 스타일 LoRA(RawGirl 또는 SEEDRAAI)와 캐릭터 LoRA를 둘 다 1.0 근처로 올리면 피부가 뭉개지고 얼굴이 굳는다. `fake bokeh`, `studio lighting`, `beauty retouch` 같은 문구는 넣지 않고, 렌즈·플래시·피부 질감을 자연어로 적는다. 거울 셀카는 거울에 비치는 범위를 프레임 안에서 정한다.

## 5. ComfyUI 로컬 경로 & 품질 체크

- **LoRA 설치 경로**: `C:\Users\qw264\AppData\Local\Comfy-Desktop\ComfyUI-Shared\models\loras`
- **SERA 학습 데이터셋(1024px)**: `C:\SERA_train\SERA_dataset_1024`
- **뭉개짐 · 플라스틱 광택 방지 원칙**:
  - Turbo(8스텝)에서 `SERA` LoRA와 `마스터피스`/`멜랑콜리`를 동시에 높게 걸지 말 것(총 LoRA 가중치 합이 과도하면 눈 밑 붉은 번짐·피부 플라스틱 광택·선 얼룩 발생).
  - `SERA` LoRA를 켠 상태에서는 프롬프트에서 `NijiSIS` 및 긴 외형 묘사(`glossy ivory skin`, `ruby eyes` 등)를 제거하고 짧게 입력할 것.
  - **현재 운용 (v31)**: `SERA_krea2_v1`은 학습이 잘못돼 쓰지 않는다. 앱의 세라 카드는 모두 LoRA 없이 쓰는 카드다(트리거 없음, NijiSIS·긴 외형 블록 유지). LoRA용 짧은 카드로 바꾸지 말 것. 다시 학습하면 그때 LoRA용 카드를 따로 만든다.
  - 애니 프롬프트를 Krea2 반실사로 변환할 때는 `luminous skin`, `translucent skin`, `glossy`, `Dazzling rim lighting` 태그를 제거하고 매트 피부 앵커(`natural soft matte skin ... no plastic sheen, no oily skin.`)를 적용할 것.
