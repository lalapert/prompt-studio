# 체크포인트 · LoRA 1:1 매칭 표 (v25)

실제 ComfyUI PNG 메타데이터, Anima(`Hoseki`) 워크플로, Krea 2 무검열터보 및 SERA LoRA 학습 세팅 기준으로 정리한 **체크포인트(UNET/CLIP/VAE) × LoRA 1:1 매칭 표**입니다.

## 1. 작업 유형별 베이스 모델 · LoRA 1:1 매칭

| 작업 유형 | 베이스 체크포인트 / UNET | CLIP / VAE | LoRA 체인 및 권장 강도 | 샘플러 · 해상도 · 비고 |
| :--- | :--- | :--- | :--- | :--- |
| **애니 일러스트 (`anime` · Anima)** | `애니(Anima)_보석광택_호세키.safetensors`<br>(`Hoseki - LustrousMix [Anima v1.0]`) | VAE: `애니(Anima)전용_색감보정VAE.safetensors` | 별도 스타일 LoRA 불필요 (`Cabyss: 0.0`) | `masterpiece, best quality, very aesthetic, 1girl, solo, ... top-tier 2D anime illustration.` |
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

## 3. 신규 3화풍 LoRA 조합 수치 (Krea 2)

세린 전용 카탈로그의 `colorline` · `ukii` · `t4444`는 아래 공통 베이스 위에서 2~3개 LoRA만 조합한다. 아무 조합에서나 `prompt_enhance: false`를 유지한다.

- **공통 베이스**: `애니반실사(Krea2)_공식터보_NVFP4.safetensors` (또는 `애니반실사(Krea2)_무검열터보_다시와.safetensors`)
- **CLIP / VAE**: `qwen3vl_4b_fp8_scaled.safetensors` · `애니(Anima)전용_색감보정VAE.safetensors`
- **샘플러**: `steps: 8`, `cfg: 1.0`, `euler / simple`, `Clip Skip: 2`
- **해상도**: `2:3 (832×1248)`, 와이드 컷만 `3:2 (1248×832)`

| 화풍 | LoRA 조합 (적용 순서) | 강도 | 프롬프트 규격 |
| :--- | :--- | :--- | :--- |
| **색연필선화 (`colorline`)** | 1. `Colorful_Line_Art_Krea2.safetensors`<br>2. `화질미감강화_마스터피스`<br>3. `감성색감_멜랑콜리` | **0.85 ~ 1.00**<br>**0.80 ~ 1.00**<br>**0.00 ~ 0.40** (여백 강조 시 OFF) | 트리거 워드 `Colorful Line Art`를 맨 앞에, `partially colored, color trace, clean white paper background`로 여백 유지. 네거티브 없음 |
| **UKIi 작가체 (`ukii`)** | 1. `44-ukii-krea-2-base-epoch-10.safetensors`<br>2. `화질미감강화_마스터피스`<br>3. `감성색감_멜랑콜리` | **0.75 ~ 0.90**<br>**0.90 ~ 1.10**<br>**0.50 ~ 0.70** | 트리거 없음. 카메라 위치부터 쓰는 자연어 서술, `masterpiece, very aesthetic.`로 마무리. 네거티브 없음 |
| **t4444 작가체 (`t4444`)** | 1. `t4444-krea-2-base-epoch-10.safetensors`<br>2. `화질미감강화_마스터피스`<br>3. `감성색감_멜랑콜리` | **0.75 ~ 0.90**<br>**0.90 ~ 1.10**<br>**0.50 ~ 0.70** | 트리거 없음. 카메라 퍼스트 + 회화적 배경/무드 묘사, `masterpiece, very aesthetic.`로 마무리. 네거티브 없음 |
| **보너스 믹스 (UKIi + t4444)** | 1. `44-ukii-krea-2-base-epoch-10.safetensors`<br>2. `t4444-krea-2-base-epoch-10.safetensors`<br>3. `화질미감강화_마스터피스` | **0.55**<br>**0.55**<br>**0.90** | 두 작가체의 선·색을 반반 섞는 시험용. `감성색감_멜랑콜리`는 0.5부터 올려 비교 |

- **주의**: 세 화풍 모두 8스텝 Turbo 기준이라 LoRA 합산 강도가 2.6을 넘으면 선이 뭉개지고 색이 탄다. 색연필선화에서 여백이 흐려지면 멜랑콜리를 먼저 끄고, 그래도 안 되면 마스터피스를 0.80까지 내린다.

## 4. ComfyUI 로컬 경로 & 품질 체크

- **LoRA 설치 경로**: `C:\Users\qw264\AppData\Local\Comfy-Desktop\ComfyUI-Shared\models\loras`
- **SERA 학습 데이터셋(1024px)**: `C:\SERA_train\SERA_dataset_1024`
- **뭉개짐 · 플라스틱 광택 방지 원칙**:
  - Turbo(8스텝)에서 `SERA` LoRA와 `마스터피스`/`멜랑콜리`를 동시에 높게 걸지 말 것(총 LoRA 가중치 합이 과도하면 눈 밑 붉은 번짐·피부 플라스틱 광택·선 얼룩 발생).
  - `SERA` LoRA를 켠 상태에서는 프롬프트에서 `NijiSIS` 및 긴 외형 묘사(`glossy ivory skin`, `ruby eyes` 등)를 제거하고 짧게 입력할 것.
  - **현재 운용 (v31)**: `SERA_krea2_v1`은 학습이 잘못돼 쓰지 않는다. 앱의 세라 카드는 모두 LoRA 없이 쓰는 카드다(트리거 없음, NijiSIS·긴 외형 블록 유지). LoRA용 짧은 카드로 바꾸지 말 것. 다시 학습하면 그때 LoRA용 카드를 따로 만든다.
  - 애니 프롬프트를 Krea2 반실사로 변환할 때는 `luminous skin`, `translucent skin`, `glossy`, `Dazzling rim lighting` 태그를 제거하고 매트 피부 앵커(`natural soft matte skin ... no plastic sheen, no oily skin.`)를 적용할 것.
