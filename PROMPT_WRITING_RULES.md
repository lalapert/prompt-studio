# 프롬프트 작성 규칙

Prompt Studio의 **반실사 (NijiSIS)**, **애니 일러스트 (Anima)**, **예쁜선화**, **카라선화**를 기준으로 정리한 운영·작성 규칙이다. 프롬프트 앞의 `NijiSIS`와 LoRA 설정은 이 프로젝트의 Krea 2 워크플로 기준이며, 애니 일러스트는 Anima(`Hoseki - LustrousMix`) 기준이다. [Prompt Studio](https://lalapert.github.io/prompt-studio/)

## 1. 한 컷을 쓰는 순서

1. **상황과 동작을 정한다.** 셔터를 누르는 한 순간을 잡는다. 예를 들어 차고에서 걸어 나오던 린이 누군가를 알아보고 어깨를 돌린다. 골반의 방향, 체중을 받는 발, 시선, 표정이 모두 그 순간에 맞아야 한다.
2. **카메라와 잘리는 지점을 먼저 결정한다.** 인물 기준으로 렌즈의 높이, 바라보는 방향, 거리, 화면에 들어갈 부위를 적는다. 정면은 얼굴과 몸이 바라보는 방향이다. 아이레벨·로우·하이는 카메라 높이와 기울기를 정한다.
3. **배경에 카메라 시점의 근거를 둔다.** 눈높이 벽 몰딩, 낮게 보이는 작업대 아랫면, 위에서 보이는 자동차 보닛 윗면 중 장면에 맞는 것을 골라 렌즈 문장과 연결한다. 차고라면 차·공구장·열린 셔터, 거리라면 가게 유리·차양·보도처럼 소재를 살린다.
4. **각 손에 할 일을 하나씩 준다.** 소다 캔은 얼굴 옆, 코스터를 미는 손은 테이블 위처럼 서로 다른 높이나 깊이에 둔다. 한 손만 들어오는 클로즈업은 손목과 소매가 들어오는 지점을 정한다. 전신에서는 무슨 발이 몸을 받치고 어느 발이 움직이는지 먼저 쓴다.
5. **외형과 옷, 빛을 붙인다.** 고정 캐릭터의 머리·눈·대표 소품을 먼저 챙긴다. 피부색 묘사가 필요한 새 컷에는 밝은 톤을 쓴다. 옷의 재질과 핏은 행동에 맞춘다. 광원 방향과 반사되는 재질을 적어 빛이 어디에서 오는지 읽히게 한다.

## 2. 정면·아이레벨·로우앵글·하이앵글

| 의도 | 렌즈와 인물 | 프레임에 보일 기준 |
| --- | --- | --- |
| **정면 아이레벨** | `The camera faces her directly at eye height, with the lens pointing horizontally.` 얼굴, 어깨, 골반을 각각 전방으로 두고 턱은 편하게 유지한다. | 눈높이를 가로지르는 몰딩이나 창틀을 넣는다. 전신이면 몇 걸음 뒤에서 머리 위 여백과 두 신발 아래 바닥을 잡는다. |
| **측면·삼사분면 아이레벨** | 눈높이에서 옆으로 이동한다. 골반은 출입구 쪽, 어깨는 상대 쪽, 시선은 어깨 너머처럼 세 방향을 따로 쓴다. | 두 눈이 보이길 원하면 얼굴도 삼사분면으로 돌린다. 실루엣 주변에 양팔이 보일 자리를 둔다. |
| **로우앵글** | `The camera is several paces away, just below the waist-high workbench, looking gently upward from one side.` 낮은 렌즈와 올려다보는 방향을 같이 적는다. | 작업대·차양·철골의 아랫면, 인물 뒤 위쪽의 천장선을 넣는다. 전신은 두 신발과 받치는 바닥을 함께 잡는다. |
| **하이앵글** | `The camera is on a raised landing, above her eye line, a few paces away and tilted gently downward.` 내려다보는 방향을 분명히 적는다. 턱과 눈이 어디를 향하는지도 따로 쓴다. | 보닛이나 탁자의 윗면, 인물 뒤로 보이는 바닥을 넣는다. 하이앵글 상반신은 머리 위부터 허벅지까지처럼 끝점을 적는다. |

`looking at the viewer`나 인물이 살짝 올려다보는 동작은 눈의 방향을 지정한다. 아이레벨 전신에서 윗면과 바닥이 크게 눌려 보이면, 다음 비교 컷은 렌즈 수평·벽 가로선·촬영 거리를 한 문장으로 명시한다. 발까지 담을 때는 먼저 카메라를 뒤로 물린 뒤 화면 아래쪽 여백을 확보한다. 로우앵글을 더 강하게 잡을 때는 렌즈 위치와 보이는 아랫면을 함께 낮춘다.

`close-up`, `upper body`, `full body`에 머리와 하단 크롭 지점을 덧붙인다. 허벅지까지는 `from the top of her hair to mid-thigh`, 전신은 `both shoes and a strip of floor beneath them`처럼 적는다. 한 장에서 하나의 렌즈 방향과 하나의 크롭을 사용한다.

## 3. 복사해서 쓸 반실사 프롬프트

### 정면 아이레벨 전신 · RIN33

생성에서 확인한 정면 기준. 차·공구장·벽의 가로선과 두 부츠 아래 바닥이 같은 장면에 들어간다. 권장 카드 비율은 **2:3**이다.

```text
NijiSIS, semi-realistic anime fashion editorial of a woman in her mid-20s standing in a working garage. A matte-black sports car is parked side-on behind her, with red tool cabinets and a wall-mounted rack of wrenches visible to either side. A long horizontal trim line on the back wall runs behind her at eye height. The camera faces her directly at that same height, with the lens pointing horizontally across the garage. Her face, shoulders, and hips face forward, her chin stays neutral, and her arms rest naturally at her sides. Frame her entire standing figure with clear space above her hair and a narrow strip of concrete below both black lace-up boots. She has layered deep-crimson hair, choppy bangs, sharp golden eyes, silver ear piercings, and an athletic hourglass figure with a full bust and a defined waist. She wears an open cropped black moto jacket over a fitted white ribbed tank and charcoal straight-leg trousers. Side light from the garage entrance catches the car and chrome tools, masterpiece, very aesthetic, zidiusArt.
```

### 낮은 측면 전신 · RIN31

생성에서 확인한 로우앵글 기준. 작업대 아래에서 비스듬히 올려다보고, 작업대의 아랫면과 천장 보가 렌즈 높이를 잡아 준다. 권장 카드 비율은 **2:3**이다.

```text
NijiSIS, semi-realistic anime fashion editorial. A woman in her mid-20s stands upright beside a waist-high workbench in a bright garage, her body turned three quarters to the right. One forearm rests lightly on the edge of the bench while her shoulders stay above her hips. She lifts her chin slightly and looks across the garage at a wall clock. The camera is several steps away, just below the workbench surface, looking gently upward from the side. The front of the workbench and the underside of its overhanging edge are visible beside her, with ceiling beams above her head. Her entire standing figure fits in the frame, with space above her hair and both boots planted at the same distance from the camera. Layered deep-crimson hair, choppy bangs, sharp golden eyes, silver ear piercings, an athletic hourglass figure with a full bust and a defined waist, a fitted sleeveless charcoal zip-front jumpsuit and black lace-up boots. Cool side light, clean workshop shadows, masterpiece, very aesthetic, zidiusArt.
```

### 뒤돌아보는 측면 로우앵글 · RIN32

생성에서 확인한 허벅지 크롭 기준. 골반이 향하는 곳, 어깨가 돌아오는 정도, 눈의 방향을 순서대로 쓴다. 권장 카드 비율은 **2:3**이다.

```text
NijiSIS, semi-realistic anime fashion editorial of a woman in her mid-20s standing in a garage aisle. She pauses mid-turn, with her hips angled toward the open bay and her shoulders turned partway back. Her head stays level as she glances back over her shoulder, with both eyes visible in a three-quarter view. Frame her from the top of her hair to mid-thigh, with open space above her head. The viewer sees her from slightly below and to one side, with the underside of a steel beam visible high behind her. She has layered deep-crimson hair, choppy bangs, sharp golden eyes, silver ear piercings, and an athletic hourglass figure with a full bust and a defined waist. She wears an open cropped black moto jacket over a fitted white ribbed tank and charcoal trousers. Soft daylight from the garage opening, crisp side shadows, masterpiece, very aesthetic, zidiusArt.
```

### 의도적인 하이앵글 · RIN02 상황으로 작성한 예시

심야 스포츠카 컷의 장면으로 카메라 높이와 보닛 윗면을 구체화했다. 아래 문안의 생성 결과는 미검증이다. 권장 비율은 **2:3**이다.

```text
NijiSIS, semi-realistic anime fashion editorial. A woman in her mid-20s pauses next to a matte-black sports car in an open parking deck at night. Her hips face the driver door and her shoulders turn partway toward the lens. Her near hand rests lightly on the fender and her far hand holds a folded parking ticket beside her hip. Her chin stays neutral as her eyes glance up. The camera is on a raised landing several paces away, above her eye line and tilted gently down from the side. The upper plane of the car hood and a diagonal parking stripe are visible behind her. Frame her from the top of her hair to mid-thigh with both forearms visible. Layered deep-crimson hair, choppy bangs, sharp golden eyes, silver ear piercings, a full bust and a defined waist. She wears an open cropped black leather moto jacket over a fitted white ribbed tank and charcoal trousers. Cool deck lighting, a warm streetlamp reflection on the hood, masterpiece, very aesthetic, zidiusArt.
```

## 4. 시네마틱 팬아트에서 가져올 것

캐릭터별로 반복되는 표정, 몸의 방향, 소품, 관계의 순간을 찾는다. 한 컷은 몸의 무게중심과 광원 방향을 더해 다시 구성한다. 클로즈업은 표정, 중간 샷은 손과 소품, 전신은 자세와 바닥, 와이드는 인물과 공간의 거리를 활용한다. 예를 들어 레제의 카페는 턱을 괸 따뜻한 근접컷, 빗속은 어깨 너머 전신, 수영장은 인물보다 수면이 넓게 보이는 와이드로 잡았다.

아래는 개편에 참고한 공개 사례다. 팬아트 사례는 일반 등급의 공개 게시물에서 확인했으며, 반응 수치는 해당 게시물에 표시된 표본이다. 포즈는 인물과 장면에 맞게 새로 구성했다.

| 캐릭터 | 확인한 소재와 반영한 컷 | 참고 |
| --- | --- | --- |
| 프리렌 | 미믹 코미디 `CINE-FRIEREN05`, 올려다보는 극로우앵글 `06`, 책을 들고 눈을 올리는 `02` | [미믹 밈](https://knowyourmeme.com/memes/frieren-stuck-in-mimic-chest) · [로우앵글 팬아트 챌린지](https://knowyourmeme.com/memes/upward-angle-frieren-drawing-frieren-looking-up) · [책을 든 하이앵글](https://danbooru.donmai.us/posts/6810713) |
| 레제 | 컵을 든 미소 `CINE-REZE01`, 비와 우산 `02`, 밤 수영장 `05`, 열차 창 `06` | [컵을 든 팬아트](https://danbooru.donmai.us/posts/5660974) · [비 장면](https://danbooru.donmai.us/posts/10087222) · [수영장 장면의 팬 반응](https://knowyourmeme.com/memes/chainsaw-man-reze-arc-pool-scene) · [열차](https://danbooru.donmai.us/posts/6440380) |
| 아야세 모모 | 가방을 메고 움직이는 교복 스냅 `CINE-MOMO02`와 `10`, 안경 너머 옆눈질 `04` | [가방과 뒤돌아보기](https://danbooru.donmai.us/posts/8636184) · [안경에 손 올리기](https://danbooru.donmai.us/posts/8263454) |
| 엘렌 조 | 앉아서 막대사탕을 무는 `CINE-ELLEN02`, 꼬리와 졸린 눈 `07` | [앉은 자세와 막대사탕](https://danbooru.donmai.us/posts/8257980) · [상어 꼬리와 졸음](https://danbooru.donmai.us/posts/8623434) |
| 반디 | 케이크 앞의 작은 미소 `CINE-FIREFLY02`, 불꽃놀이 속 뒤돌아보기 `09` | [케이크와 SAM](https://danbooru.donmai.us/posts/7499524) · [불꽃놀이와 시선](https://danbooru.donmai.us/posts/7180246) |
| 세이버 | 갑옷과 엑스칼리버 `CINE-ALTRIA01`, 책을 들고 돌아보기 `03`, 먹을 것을 앞에 둔 표정 `09` | [갑옷과 검](https://danbooru.donmai.us/posts/6146569) · [책방](https://danbooru.donmai.us/posts/7887830) · [음식](https://danbooru.donmai.us/posts/3967216) |
| 잔느 얼터 | 깃발과 불꽃 `CINE-JEANNE01`·`08`, 코트 차림의 뒤돌아보기 `02`, 스케치북 `05` | [깃발과 불꽃](https://danbooru.donmai.us/posts/3559952) · [뒤돌아보기](https://danbooru.donmai.us/posts/5566337) · [책과 펜](https://danbooru.donmai.us/posts/6629765) |
| 라피 | 비 내리는 도시와 경계하는 시선 `CINE-RAPI04`·`05`, 팔짱을 풀면서 올려다보는 `07` | [비와 도시](https://danbooru.donmai.us/posts/7797567) · [팔짱과 시선](https://danbooru.donmai.us/posts/7997470) |
| 아니스 | 탄산 캔을 든 장난 `CINE-ANIS01`, 턱을 괴고 쉼 `05`·`09` | [음료 캔](https://danbooru.donmai.us/posts/10839535) · [손에 얼굴 기대기](https://danbooru.donmai.us/posts/6067907) · [잔과 반사](https://danbooru.donmai.us/posts/7429639) |
| 레이 | 붕대 감은 손과 책 `CINE-REI02`·`03`, 하얀 플러그 슈트의 차분한 자세 `07` | [붕대와 열린 책](https://danbooru.donmai.us/posts/8024789) · [플러그 슈트](https://danbooru.donmai.us/posts/5540330) |
| 아스카 | 이호기 앞의 낮은 시점 `CINE-ASUKA01`, 허리에 손을 짚는 `06` | [플러그 슈트와 에바](https://danbooru.donmai.us/posts/5405512) · [허리에 손을 짚는 자세](https://danbooru.donmai.us/posts/6381346) |

아오의 런웨이·룩북에서 참고한 실제 화보 사례는 체중을 한쪽에 싣고 기대기, 한쪽 무릎을 세우고 앉기, 움직이는 의상의 끝만 흐리게 담기다. 슈트 착석 사진은 열람 당시 좋아요 598개, 코트의 기울인 포즈는 1,916개였다. [패션 포즈 가이드](https://shotkit.com/fashion-poses/) · [앉은 슈트 화보](https://www.pexels.com/photo/grayscale-photo-of-woman-in-formal-suit-sitting-on-folding-chair-952214/) · [기댄 코트 화보](https://www.pexels.com/photo/woman-wearing-pink-overcoat-and-black-inner-top-2043590/) · [동작 잔상 화보](https://www.pexels.com/photo/woman-wearing-blue-long-sleeved-top-and-black-skirt-953695/)

## 5. 시드와 설정을 비교하는 방법

- 첫 결과에는 카드 ID, 시드, 해상도, 모델·LoRA 강도를 기록한다. 카메라를 비교할 때는 같은 인물·의상·장소에 렌즈 높이와 그에 맞는 배경 기준을 바꾼다. 모델이 어떻게 읽었는지는 눈높이, 윗면·아랫면, 발 아래 여백을 보고 판단한다.
- 가슴이 작아 보이는 컷에서는 옷의 두께, 앞가슴을 가리는 팔이나 소품, 빛과 카메라 위치를 확인한다. 아오와 시온 카드에는 이미 볼륨 표현이 있다. `AO-NEW61`과 `AO-NEW62`는 같은 피팅 구도의 니트와 베스트, `SI-NEW51`과 `SI-NEW61`은 같은 비커 구도의 셔츠·베스트와 리브드 니트다. 비교할 때 시드를 `fixed`로 둔다.
- 모치즈키 LoRA의 영향을 확인하려면 실제 워크플로에서 쓰고 있는지 먼저 보고, 같은 `SI-NEW61`과 시드에서 그 LoRA의 강도 한 항목을 바꾼다. `1.0` 사용 중이라면 `0.65`는 비교값이다. 이 강도에서 결과가 어떻게 나오는지는 생성으로 확인해야 한다.
- 업로드된 **카라 반실사** JSON은 Krea 2 Turbo, `8 steps`, `CFG 1.0`, `euler / simple`, 시드 `randomize`로 기록돼 있다. Darkbrush·멜랑콜리·니지시스가 연결된 그래프여서, 카라선화의 실제 LoRA 체인은 생성한 PNG의 워크플로에서 확인해야 한다. Turbo의 8스텝·CFG 1은 공식 템플릿의 기본값이다. [Krea 2 ComfyUI 가이드](https://docs.comfy.org/tutorials/image/krea/krea-2)

---

## 6. 4대 활성 화풍 · 모델 매칭 기준 (v25)

기존 4대 활성 화풍(`anime`, `semireal`, `prettyline`, `lineart`)의 **화풍 렌더링 헤더·테일은 변경하지 않는다.** 개선 작업은 포즈, 표정, 카메라 구도, 상황 연출, 의상 다양성에만 적용한다. (`cinematic` 슬롯은 전 작품 빈 배열 `[]` 유지)

세린 토글 전용 신규 2화풍(`colorline`, `t4444`)은 이 표의 4대 화풍과 별도로 Krea 2 Turbo 위에서 LoRA만 갈아 끼운다. 트리거·마무리 문구와 LoRA 수치는 7-2장과 [체크포인트 매칭 표](CHECKPOINT_LORA_MATCHING.md) 3장에 있다. (`ukii`는 2026-12-05 사용자 결정으로 카탈로그·앱에서 제외했다.)

| 화풍 | 사용 모델 / LoRA 조합 | 프롬프트 고정 규격 |
| --- | --- | --- |
| **애니 일러스트 (`anime`)** | `애니(Anima)_보석광택_호세키.safetensors` (`Hoseki - LustrousMix [Anima v1.0]`, Cabyss `0.0`) | 헤더 `masterpiece, best quality, very aesthetic, 1girl, solo, ...` / 테일 `top-tier 2D anime illustration.` |
| **반실사 (`semireal`)** | UNet `애니반실사(Krea2)_무검열터보_다시와.safetensors` + CLIP `qwen3vl_4b_fp8_scaled.safetensors` + VAE `애니(Anima)전용_색감보정VAE.safetensors` + LoRA 마스터피스 `1.30`, 멜랑콜리 `1.00`, 니지시스 `1.00` | `NijiSIS, ...` 접두어 및 캐릭터 고정 DNA 유지 |
| **예쁜선화 (`prettyline`)** | 선화 계열 워크플로 | 가는 선·흰 배경·저채도 색면 공통 유지 |
| **카라선화 (`lineart`)** | 선화 계열 워크플로 | 굵은 검은 선·셀 명암·캐릭터별 시그니처 컬러(아오 코발트블루, 시온 아이스 시안, 민티 민트) 유지 |

- **Anima 프롬프팅 구조**: 단부루 소문자 태그(밑줄 대신 공백)와 간결한 자연어 장면 묘사를 `[품질] [인원] [캐릭터/작품] [포즈·구도·의상·조명]` 순으로 배치한다. [Anima 프롬프팅 가이드](https://yodayo.com/posts/7bc3e4a3-a0ed-46ea-b157-060786f15146) · [Anima 자연어 서사 팁](https://note.com/stick_gen/n/n63b608b13a80?hl=en)

## 7. 유혹·화보(Alluring) 비율 & 수위 규칙

### 7-0. 태그 분리 (v35 도입 · v36 전면 재분류) — `유혹구도` 와 `행위묘사`

- **`유혹구도`**: 꼴리는 자세·의상·노출·가림으로 표현된 컷. 노출·가린 알몸·란제리가 겉옷·로우앵글·뒤태·옆가슴·밑가슴·흘러내린 옷·거울 앞 차림처럼 **카메라와 옷이 만드는 유혹**에 붙인다. 행위 암시가 없으면 `유혹구도`만 붙이고 `행위묘사`는 달지 않는다.
- **`행위묘사`**: **무언가를 하고 있다는 암시, 유사행위 예고, 성행위 직전·행위 중·직후 암시**가 있는 컷만. 아래 세 갈래 중 하나가 화면에서 읽혀야 한다.
  1. **행위 중·절정 암시**: 고개를 젖히고 입을 반쯤 벌린 채 거친 숨, 땀과 홍조, 시트·베개 모서리를 하얗게 쥔 손, 허물어진 어깨, 문틈·커튼 너머로 보이는 헐떡이는 옆선.
  2. **유사행위·직전 예고**: 넥타이·벨트를 이빨로 물거나 천천히 풀며 상대(POV)를 올려다보는 눈, 혀끝, 장갑 낀 손가락으로 만드는 고리, 침대 위 엎드려 허리를 꺾고 뒤돌아보며 "이리와" 손짓, 젖은 손바닥·입술·가슴 위로 흐르는 물방울, 치마·스타킹을 스스로 내려 허벅지 위로 걷어 올리는 동작, 브라 후크·지퍼·비키니 끈을 지금 푸는 손.
  3. **행위 직후 여운**: 헝클어진 머리, 땀에 젖어 달라붙은 옷, 풀린 넥타이와 붉게 달아오른 볼·어깨, 흩어진 옷가지와 헝클어진 시트, 이불을 끼고 나른하게 올려다보는 컷.
- **`행위묘사`에서 제외하는 것 (v36)**: 단순히 서 있기·앉기·기대기·누워 있기, 옷이 흘러내린 **상태**만 있는 컷(벗는 손이 없음), 가슴·엉덩이 가림, 로우앵글·뒤태·옆가슴 같은 카메라 구도, 바람에 들린 치맛자락, 음료 잔에 맺힌 물방울, 연필·머리끈을 문 입, 작업용 장갑·신발을 벗는 동작.
- 두 성격이 함께 있으면 `["유혹구도", "행위묘사"]`를 둘 다 넣는다. 구도는 유혹이지만 몸이 아무 것도 하지 않으면 `유혹구도`만, 옷은 단정한데 손이 행위를 만들면 `행위묘사`만 붙인다.
- 둘 다 없는 일상·일반 화보 컷은 성인 카탈로그에 두지 않고 일반 카탈로그로 옮긴다(7-1 · 7-2). 일반 카드에는 이 두 태그를 쓰지 않고 `일반` 태그만 쓴다.
- 화면의 필터에 `유혹구도 (n)` · `행위묘사 (n)` 알약이 생기고, 누르면 그 태그가 있는 카드만 남는다.
- **v36 재분류 결과**: 성인 카탈로그 `행위묘사` **82 / 724**, 세린 카탈로그 `행위묘사` **125 / 522**(애니메 62 · 반실사 28 · 예쁜선화 16 · 카라선화 9 · 색연필 5 · t4444 5). v35의 390 / 210에서 단순 포즈·가림·상태 묘사 카드를 전수 제거하고, 세린 카탈로그 54장은 본문에 행위 중·직전·직후 연출(숨·땀·쥔 손·푸는 손·여운)을 넣어 실제 `행위묘사`로 보강했다.

유혹 카드는 `유혹구도` 태그로 센다. 카테고리는 OC 화풍에서 `유혹·그라비아`, 애니에서는 캐릭터 이름을 쓴다.

| 화풍 | 목표 비율 | 현재 (`유혹구도` / 전체) |
| --- | --- | --- |
| **애니 (`anime`)** | **30%–35%** | `184 / 423` (**43.5%**) |
| **반실사 (`semireal`)** | **약 20%** | `128 / 397` (**32.2%**) |
| **카라선화 (`lineart`)** | **약 20%** | `158 / 567` (**27.9%**) |
| **예쁜선화 (`prettyline`)** | **약 20%** | `67 / 158` (**42.4%**) |

- **v28 상태**: v27 120장에 이어 3차 120장(진행 중 암시, 가린 알몸, 속옷·비키니 끈 튕기기)을 넣었다. 비율은 작가 판단으로 당분간 맞추지 않는다. 유혹 카드를 빼서 맞추지 않는다.

- **수위**: 성기 노출은 어떤 캐릭터에도 쓰지 않는다. 전후 상황을 암시하는 연출은 쓴다. 예를 들어 흩어진 옷가지, 다음 날 아침의 시트, 남자 셔츠 한 장, 숨 고르는 얼굴, 끈을 푸는 손, POV 구도가 여기에 해당한다.
- **대상**: 유혹 카드는 원작에서 성인인 캐릭터와 성인 OC(`SERA`, `RIN`, `SENA`, `NOA`, `VERA`, `AO`, `SION`, `MINTY`, `KIRA`)에만 만든다. 원작에서 미성년자인 캐릭터(예: 아스카, 레이, 융융, 블루 아카이브 학생, 키타가와 마린)는 노출 없는 일반 장면만 쓴다.
- **v26 추가 장면 라이브러리**: 소파 엎드린 로우 백뷰, 문틈 엿보기, 선물상자 리본, 산타 드레스 손목 리본, 비키니 끈 풀기, 팬티 허리끈에 엄지 걸기, 브라 후크 풀기, 비 오는 밤 남자 셔츠, 러그 위 애프터 씬, 막 깨어난 상기된 얼굴, 악마 코스프레, 강사 블라우스, 수영장 가장자리·상의 분실, 서프보드 가리기, 수족관 유리, 경찰 코스프레 POV, 바니슈트 침대, 스타킹 벗기, 맥주와 흘러내린 티셔츠, 책상에 기댄 니트, 탑다운 엎드림, 호텔 시트·바스로브, 피팅룸 셀카, 니트 벗기, 드레스 지퍼, 넥타이 POV, 무릎 위 POV, 침대 POV, 샤워 유리 실루엣, 노천탕 수건, 가터 고정, 네 발로 다가오기, 고양이 란제리, 발코니 시스루 슬립, 앞치마 뒤태.
- **v27 암시 장면 라이브러리 (`암시` 태그)**: 한 것 같은데 안 했다고 우길 수 있는 장면, 문이나 커튼으로 가려 안을 모르는 장면, 빛·김·꽃다발·타월로 우연히 가린 알몸, 투명하고 묽은 액체가 흐르는 맨발(아래 액체 규칙), 혀를 내밀고 입가에 손가락 고리를 만드는 제스처. 장면 목록: 체인 걸린 호텔 문틈, 숨 죽인 전화, 김 서린 차창(손바닥과 가슴을 함께 유리에 밀착), 장지문 실루엣, 옷장 틈으로 훔쳐보는 옆모습, 엘리베이터 립스틱 수습, 야근 사무실 스타킹, 아침 호텔 복도, 후드티와 목 자국, 침대 아래 바닥, 마사지 베드 수건, 앞치마 조리대, 블라인드 빛줄기, 거품 욕조, 긴 머리 가림(긴 머리 캐릭터만), 돌풍 비치타월, 꽃다발, 역광 창가 실루엣, 샤워 커튼, 풀 튜브 햇빛 반사, 시트 걸친 독서, 젖은 타일 맨발, 발바닥에 흐르는 액체, 발등에 흐르는 액체, 손가락 고리, 손가락 타고 흐르는 액체(민티 제외), 검지 깨물기, 와인잔 두 개, 문고리에 걸린 브라, 소파 담요와 떨어진 옷, 피팅룸 커튼 밑 맨발과 마주 선 남자 구두, 거울 앞 어깨 자국, 계단 옷가지.

- **v28 3차 장면 라이브러리**: 침대 엎드려 시트 움켜쥠, 문틀 짚고 뒤돌아봄, 통유리에 손바닥과 가슴 밀착, 베개 끝 깨물기, 사무실 책상에 뺨, 조리대 모서리, 헤드보드 붙잡기, 두 손으로 입 막기, 세면대 거울, 노천탕 바위, 간호사 POV, 넥타이 POV, 물속 손 가리개, 서프보드 알몸, 무릎 위 책, 베개 끌어안기, 샤워 후 팔 가리기, 시트 당기기, 거품 욕조, 면 브라렛 뒤태, 비키니 옆끈 당기기, 비키니 상의 끈 들기, 팬티 밴드 튕기기, 브라 끈 튕기기, 거울 앞 티팬티 끈, 수영복 밑단 끌어내리기, 팬티 옆끈 올리기.
- **액체 규칙 (v28)**: 발·입·손에 묻거나 흐르는 액체는 `clear, thin liquid`(투명하고 묽은 액체)로만 쓴다. 우유·로션·크림·아이스크림·연유·요거트·시럽·침 같은 정체나 출처 소품(병, 아이스바, 콘)은 쓰지 않는다. 제목도 `투명한 액체`로 쓴다.
- **같은 장면 반복 금지 (v28)**: 비슷한 장면은 괜찮지만 같은 장면을 다른 캐릭터에 그대로 복사하지 않는다. 같은 소재라도 구도(카메라 높이·방향), 소품, 배경, 포즈 중 최소 두 가지를 바꾸고, 제목 꼬리도 겹치지 않게 쓴다. 문틈·커튼 장면은 소품의 위치(커튼 밑단 아래 맨발과 남자 구두, 세면대 위 칫솔 두 개처럼)를 화면 안 어디에 두는지 적는다. 숨는 장면은 정면 `쉿` 얼굴만 남기지 말고, 틈으로 무언가를 훔쳐보는 옆모습처럼 상황이 읽히게 쓴다. 검수는 본문 8단어 묶음 겹침과 화풍 문구를 뺀 최장 공통 구절(90자 이상)로 한다. 원작 미성년 캐릭터의 기존 카드 19장은 손대지 않는다.

### 7-1. 일반·성인 모드 분리 (v29, v30 수위 개편, v31 강화)

- **구조**: 화면 오른쪽 위 `성인` 토글로 모드를 바꾼다. 일반 카드는 `src/prompts.js`(`PROMPT_CATALOG`, `WORK_CATALOG`), 성인 카드는 `src/prompts-adult.js`(`ADULT_PROMPT_CATALOG`, `ADULT_WORK_CATALOG`)에 둔다. 성인 모드에서는 성인 카드만, 일반 모드에서는 일반 카드만 보인다. 성인 카드가 없는 화풍(한국인, 시네마틱)과 작품은 성인 모드 메뉴에서 빠진다.
- **성인 카드 (v30, 1090장)**: v28까지의 `유혹구도` 카드 545장은 본문 그대로 두고 손대지 않는다. 여기에 L4·L5·L6 신규 카드 545장을 더했다. 신규 ID는 `<접두어>-XNN`(예: `SERA-X01`, `MN-X12`, `KAFKA-X03`)이고, 태그에 `유혹구도`와 레벨 태그(`L4`·`L5`·`L6`)를 넣는다. OC 카드는 그룹 끝에, 애니 카드는 해당 캐릭터의 마지막 기존 카드 뒤에 둔다. 체크 기록은 `adult:` 접두어로 따로 저장한다. 원작 미성년 캐릭터 카드 19장은 성인 카탈로그에 넣지 않는다. 앳된 모델로 그려지는 `HUTAO`·`FURINA`는 신규 성인 카드에서 뺐다.
  - **L4 · 란제리가 겉옷**: 컵이 불투명한 란제리·속옷이 가장 바깥 옷이다. 그 위에 시스루 로브나 슬립을 걸치는 것은 된다.
  - **L5 · 가린 알몸**: 시트·수건·팔·머리카락·물건으로 가슴 양쪽과 골반 앞을 가린다. 자세와 카메라를 함께 따져 실제로 가려지는지 확인한다(한 팔로 가슴을 가리면서 다리를 벌리고 정면으로 앉는 식은 안 된다). 밑가슴·옆가슴 곡선은 된다.
  - **L6 · 뒷모습 알몸**: 맨등과 엉덩이가 보이고 앞모습은 보이지 않는다. 3/4 각도, 거울, 유리, 물 반사, 돌아보는 동작으로 앞이 드러나면 안 된다. 거울이 화면에 있으면 얼굴·어깨만 비치거나 김이 서려 있어야 한다.
  - **공통 금지**: 유두·유륜·성기·음모 노출, 성행위, 상대가 그녀를 만지는 장면. 상대는 수건을 건네는 손, 그림자, 구두, 셔츠, 넥타이, 전화 목소리로만 나온다.
  - **토큰 위험 단어**: Krea2는 네거티브가 없으므로 가릴 대상을 본문에 부르지 않는다. `nipple`, `areola`, `groin`, `crotch`, `pubic`, `intimate area`는 쓰지 않고 `hiding her chest`, `across her lap and hips`처럼 쓴다.
  - **조명 꼬리**: 카라선화의 밤·촛불·네온·어두운 실내 장면은 팔레트 절은 두고 `crisp bright sunlight` 같은 조명 구만 장면에 맞게 바꾼다.
- **성인 카드 강화 (v31, 1048장)**: 작가 요청으로 성인 카드의 안전 문구를 걷어냈다. `opaque`, `with opaque cups`, `tasteful non-explicit`, `stays in place`, `held closed`, `modest`, 캐미솔 겹쳐 입기는 쓰지 않는다. 컵은 소재 자체가 가리는 새틴·실크·비닐·가죽·면·레이스 트림 새틴으로 쓰고, 시스루·메시·순수 레이스 컵은 쓰지 않는다(다리의 시스루 스타킹, 벗어 둔 시스루 로브는 된다). 강화 대상 703장은 L4+ 약 45%, L5 약 40%, L6 약 15%로 나눴고, 카드마다 `L4`·`L5`·`L6` 태그가 정확히 하나다. L4+는 란제리가 가장 바깥 옷이거나 열린 셔츠·로브가 어깨에서 흘러내린 차림(끈 하나 내려감, 등 후크를 풀고 팔로 누른 브라, 허리 밴드에 건 엄지, 가터·스타킹)까지다.
  - **v31 추가 금지**: 지금 진행 중인 성행위와 유사행위(리듬 있게 밀리는 몸, 상대 위에 올라탄 자세, 입 제스처, 혀로 핥기, 상대의 손이 몸에 닿음, 묶인 손목, 헐떡임·신음·숨 고르기)는 쓰지 않는다. 어려 보이는 신호(`petite`, 교복, 세일러 칼라, 교실·보건실·학생 구도, 플리츠·체크 미니스커트, 인형을 안은 알몸)도 쓰지 않는다.
  - **제외**: `HUTAO`·`FURINA`는 그대로 둔다. `MINTY`는 슬렌더·트윈 번·캔디 같은 앳된 설정이라 성인 강화에서 뺐고, 교실·도서관·보건실·세일러 칼라와 진행 중 암시가 있던 카드(`MN-A01`, `A08`, `A14`, `A15`, `A23`, `A24`, `A25`, `A30`, `A31`, `A35`)는 성인 장면으로 바꿨다. 원작에서 고등학생인 `ELLEN`(엘렌 조) 성인 카드 8장은 삭제했다.
- **일반·성인 OC 카드 (v31)**: 일반과 성인은 같은 인물이다. 아오·시온·민티·노아·베라는 일반·성인 카드 모두 아래 고정 DNA를 화풍 머리말 바로 뒤에 한 번만 넣고, 나머지 머리·눈·귀걸이·체형 묘사는 본문에서 지운다(제미나이 규칙: 나이·분위기 → 머리 → 눈 → 대표 소품 → 체형, `petite`와 단독 `slender` 금지, 대표 색 반복). 아오·시온은 대부분 L1·L2, L3는 각 5장 안팎이다.
  - `AO`: `Ao, a confident early-20s fashion model, dark-navy hair in a high ponytail with blunt bangs, hypnotic cobalt-blue spiral eyes, small cobalt-blue ear cuffs and a thin blue choker, curvy voluptuous figure with a large heavy bust, narrow waist and glamorous hourglass silhouette`
  - `SION`: `Sion, a calm reserved early-20s woman, mature female, chin-length silver-white layered bob with blunt bangs, hypnotic ice-cyan spiral eyes, black teardrop earrings and a studded black choker, curvy voluptuous figure with large breasts, a large heavy bust, narrow waist, wide hips and soft glamorous hourglass silhouette`
  - `MINTY`: `Minty, a playful mischievous early-20s adult woman, mature female, ash-mint hair in twin low buns with loose framing strands, hypnotic mint-green spiral eyes, a tiny star sticker on one cheek and black nails, slender build`
  - `NOA`: `a cool confident early-20s woman, long glossy jet-black wavy hair with airy wispy bangs, sharp cobalt-blue eyes, thin silver chain earrings, clear porcelain skin, curvy figure with a full bust and narrow waist`
  - `VERA`: `a poised elegant mid-20s woman, long straight pale platinum-blonde hair with airy see-through bangs, vivid emerald-green eyes, emerald drop earrings and a delicate gold chain necklace, clear ivory skin, curvy figure with a full bust and narrow waist`
  - **작가 제보 대응**: 니트는 `smooth fine-gauge <색> <crew-neck|turtleneck> knit with no rib or cable pattern`으로만 쓴다(리브·케이블·모크넥·니트+칼라 금지, 가슴~목 무늬 방지). 앉을 때는 의자 색을 단색으로 대비시키고 두 다리 위치를 적는다. 컵·잔은 장면 전체에 하나, 어느 손에 드는지 적는다. 손마다 할 일 하나, 전신·무릎샷은 두 다리 위치를 적고 소품이 팔다리를 가리지 않게 옆에 둔다. 뒤돌아보기는 `hips and shoulders turned three-quarters away, head turned only slightly back over her near shoulder, both eyes visible`. 상의·하의를 모두 색과 길이로 적는다. 욕실·샤워·온천·수건 감기·침대 잠옷 장면은 일반 모드에서 쓰지 않는다. 베라는 열린 겉옷 안에 캐미솔을 넣지 않는다(겉옷을 채우거나 `a fitted opaque emerald high-neck sleeveless top with wide shoulders`).
  - **노아**: 유혹 카드 10장을 일상으로 돌리고(`노아 일상 NN`), 일상 카드 `NOA-D01`~`NOA-D15`를 더했다(63장).
- **일반 카드 수위 (v30, L1~L3)**: 일반 모드는 Krea2 수위 가이드의 L1~L3까지만 쓴다. 각 카드에는 `tasteful non-explicit`이 들어간 잠금 문구가 정확히 하나 있고, 화풍 꼬리 문구(`clean ink contours with`, `limited pop-art`, `Dazzling rim lighting` 등) 바로 앞에 둔다.
  - **L1**: 단추를 다 채운 옷. **L2**: 위 단추 한두 개를 풀어 쇄골과 얕은 가슴골, 그 아래는 불투명한 캐미솔. **L3**: 셔츠·카디건을 다 연 채 몸에 붙는 불투명 캐미솔, 앉을 때 치마가 허벅지 중간까지 올라가는 정도.
  - **A · 물건으로 감싸기**: 시트·이불·수건·로브를 겨드랑이부터 무릎까지 감는다. 잠금 문구는 `tasteful non-explicit framing, both breasts and nipples completely hidden under the <물건>, the <물건> stays tucked firmly in place`. 장면 안의 누구도 감싼 천을 당기지 않는다.
  - **엎드린 자세**: 가슴을 바닥에 붙여 가슴과 유두가 가려지게 쓰고, 골반과 엉덩이는 천으로 덮는다. 일반 모드에서 엉덩이는 늘 가린다.
  - **수영복 (v30 이후 새로 쓰는 카드)**: 불투명한 풀커버 비키니로 쓴다. 욕조·샤워·온천 장면에는 수영복을 쓰지 않고 A 형식의 수건을 감는다. 기존 비키니 일상 카드와 v29에서 바꾼 6장(`M06`, `C21`, `KL07`, `LO02`, `LO47`, `AO05`)은 그대로 둔다. `REZE`·`MAKIMA`는 여전히 수영복을 쓰지 않는다.
  - **일반 모드 금지**: 속옷·란제리가 겉옷인 장면, 보이는 브라, 바니 레오타드, 가터, 비치는 옷(다리의 스타킹과 시스루 커튼은 된다), 슬립만 입은 장면, 티팬티, 옷이 벗겨지는 장면. 지금 성행위가 진행 중이라는 신호(리듬 있게 밀리는 몸, 입을 막고 참는 소리, 헐떡임, 묶인 손목), 소품으로 쓰는 속옷, 침대로 이어지는 옷가지, 화면 밖에서 옷을 당기는 손도 쓰지 않는다. 홍조, 부끄러운 미소, 헝클어진 머리, 의자에 걸린 재킷 정도의 전후 암시는 된다.
  - 일반 버전 본문에는 `nude`, `naked`, `wearing nothing`, `topless`, `bottomless`, `no bra`, `lingerie` 같은 단어를 쓰지 않는다.
- **애니 네거티브 (v31)**: 일반·성인 모두 제미나이가 준 원문만 쓴다: `worst quality, low quality, jpeg artifacts, signature, sepia, fewer digits, extra digits, bad hands, bad anatomy, watermark, censored, score_1, score_2, score_3`. 노출 단어를 더하지 않는다(네거티브가 길면 그림이 꼬인다).
- **애니 캐릭터 로딩 (v31)**: Anima(Hoseki)는 2025년 9월까지의 부루 데이터로 학습했다. 2025년 이후 출시라 태그 학습량이 부족한 8명(`CANTARELLA`, `ZANI`, `CARTETHYIA`, `CASTORICE`, `THEHERTA`, `SKIRK`, `EVELYN`, `ASTRA`)은 일반·성인 카드에서 삭제했다. 본문의 `Name from Series, <외형 서술>` 문장은 태그 블록과 겹쳐서 ` Name wearing X.`로 줄였다.
- **새 유혹 카드를 쓸 때**: 성인 버전은 `prompts-adult.js`에, 같은 ID의 일반 버전(A·C 또는 잠금 문구)은 `prompts.js`에 함께 넣는다. 성인 전용으로만 쓰는 카드는 `prompts-adult.js`에만 넣어도 된다.
- **일반 모드로 내려보낸 컷 (v35)**: 성인 카탈로그와 세린 카탈로그를 전수 재판정해 `유혹구도`도 `행위묘사`도 아닌 일상 컷 **28장**(세린 26 · 기존 성인 2)을 일반 카탈로그로 옮겼다. 옮긴 카드는 `category: "일상 화보"`, `tags`에 `일반`(세린 카드는 `serin: true` 유지), 본문에 `tasteful non-explicit framing, every garment stays fully in place and opaque` 잠금 문구를 넣는다. 옮길 때 성인 카탈로그에서 지운다(복제하지 않는다). 기존 ID와 겹치면 `-G`를 붙인다.`MN-A08`·`MN-A16`은 일반 `lineart/minty`로, 세린의 색연필선화·t4444 일상 컷은 일반 `colorline`·`t4444` 섹션으로 들어갔다.
- **일반 모드 세린 토글 (v35)**: `세린` 토글은 이제 일반·성인 두 모드에 모두 있다. 일반 모드에서 `세린 OFF`면 일반 카탈로그 전체(옮겨 온 세린 일반 컷 포함)가 보이고, `세린 ON`이면 `serin: true`인 일반 카드만 보인다. 두 모드의 토글 상태는 `sera_studio_serin_v1`(성인)과 `sera_studio_serin_general_v1`(일반)에 따로 저장된다. 일반 세린 화면에서는 세린 일반 카드가 있는 화풍(반실사·카라선화·예쁜선화·색연필선화·t4444)만 메뉴에 남는다.

### 7-2. 세린 전용 카탈로그 · 세린 토글 (v34)

- **파일**: 세린이 쓴 카드는 `src/prompts-serin.js`의 `SERIN_PROMPT_CATALOG`에 모은다. 화면 구성용 `SERIN_CHARACTERS`, 화풍 순서 `SERIN_STYLES`도 같은 파일에 있다. 기존 `prompts-adult.js`는 그대로 두고 카드 수를 바꾸지 않는다.
- **화풍별 전용 모델 원칙 (v34)**: 각 화풍에는 그 화풍 전용 모델만 둔다. 다른 화풍 모델로 뽑고 싶을 때는 앱 카드의 `화풍 변환 (반실사 · 예쁜선화)`을 쓴다.
- **수량 (v35, 총 522장)**:
  - `lineart` 99장 — `ao` **25** · `sion` **25** · `minty` **24** · `kira` **25** (일상 컷 1장은 일반 모드로 이동)
  - `prettyline` 94장 — `noa` **49** · `vera` **45** (일상·뷰티 컷 6장 이동)
  - `semireal` **133장** — `sera` **46** · `rin` **45** · `sena` **42**. v35에서 화풍당 12장씩 늘렸고, 실측에서 호평받은 **아틀리에 물감 앞치마 + 양팔로 앞을 가린 사이드붑**, **와인바 가죽 재킷 흘러내림** 계열을 각 캐릭터에 넣었다. 세라 DNA는 `long straight pale platinum-blonde hair reaching mid-back`으로 장발을 고정하고 `clear dewy ivory skin with a soft matte finish`로 매트 피부를 명시한다(린 `clear matte skin with no oily sheen`, 세나 `clear matte skin with no plastic gloss`).
  - `anime` **112장** — 원작에서 성인인 애니·게임 여성 캐릭터 **16명 × 7장**. v35에서 112장을 **노출·유혹·행위묘사 중심으로 전면 재작성**했다. 노팬티 엉덩이 뒤태, 노브라 사이드붑·밑가슴, 앞치마·수건·보드·팔·잎 가림, 의도한 치마 들림과 팬티 노출, 행위 직전·직후 암시(숨·홍조·젖은 머리·정리된 옷가지)를 축으로 하고, `유혹구도`·`행위묘사` 태그를 카드마다 실제 내용에 맞춰 달았다. OC 캐릭터는 애니메에서 전부 뺐다.
  - `colorline` 43장 — **하윤(HAYUN) 18** · **다인(DAIN) 14** + 마키마 5 · 레제 3 · 제인 도 3 (일상 컷 7장 이동)
  - `t4444` 41장 — **이브(EVE) 21** · **노엘(NOEL) 20** (일상 컷 9장 이동)
  - `ukii`는 2026-12-05 사용자 결정으로 카탈로그·`SERIN_STYLES`·`STYLE_RECIPES`·`SERIN_ONLY_STYLES`에서 모두 제거했다. 재도입하려면 화풍 전용 모델을 새로 정한다.
- **표식**: 모든 카드에 `serin: true`를 넣는다. 화풍별 전용 OC 카드는 `tags`에 `세린`을, 애니메 원작 캐릭터 카드는 `성인`을 넣는다. `serin`이 없거나 다른 값인 카드는 토글에서 보이지 않는다.
- **수위**: 기존 성인 카드와 같은 L4·L5·L6 규칙을 따른다. L4는 란제리·라텍스·열린 셔츠가 겉옷, L5는 물건·팔·머리로 가슴과 골반 앞을 가린 알몸, L6은 앞이 보이지 않는 뒷모습 알몸이다. 성기·유두·성행위·유사행위는 쓰지 않고, 관계는 문틈·정리된 옷가지·숨·시선으로 암시한다.
- **화풍 규격**: `lineart`는 기존 굵은 검은 선·셀 명암·캐릭터 시그니처 컬러를, `prettyline`은 순백 배경·얇은 잉크 선·단일 포인트 컬러를, `anime`은 `1girl, solo` 태그 블록과 `mature female, adult woman` 표기, `top-tier 2D anime illustration` 문장, `Dazzling rim lighting ... no 3D look.` 테일을 그대로 쓴다. 화풍 헤더·테일은 새로 만들지 않는다.
- **신규 2화풍 규격 (v34)**: `colorline`은 `Colorful Line Art, masterpiece, very aesthetic, partially colored, color trace, clean white paper background.`로 시작하고 카메라 → DNA → 장면 → 포인트 컬러 → `loose colored pencil contour lines with visible paper grain and soft graphite shading.`로 끝난다. `t4444`는 트리거 없이 카메라 위치로 시작하는 자연어 서술에 회화적 배경·붓터치 묘사를 더하고 `masterpiece, very aesthetic.`로 끝난다. 두 화풍 모두 네거티브를 쓰지 않는다. LoRA 수치는 [체크포인트 매칭 표](CHECKPOINT_LORA_MATCHING.md) 3장.
- **중복 금지**: 512장 전부 장면·구도·배경·소품을 새로 쓴다. 같은 소재를 다시 쓸 때는 카메라 높이·방향, 소품, 배경, 포즈 중 최소 두 가지를 바꾸고 제목 꼬리도 겹치지 않게 쓴다. 검수는 화풍 헤더·캐릭터 DNA·화풍 테일을 뺀 본문의 8단어 묶음 겹침(2개 이상 금지)과 90자 이상 최장 공통 구절로 한다(현재 0건).
- **화면**: `세린` 토글은 일반·성인 **두 모드 모두** 모바일 헤더와 데스크톱 툴바에 나타난다. 성인 모드 `세린 ON`이면 `SERIN_STYLES` 여섯 화풍만 보이고, 기본 탭은 화풍별 `전체 (99)`·`전체 (94)`·`전체 (133)`·`전체 (112)`·`전체 (43)`·`전체 (41)`이다. 세린 토글을 켜면 현재 화풍이 그대로 유지되고(기본 반실사), 캐릭터 탭은 그 화풍의 세린 카드만 보여준다. `세린 OFF`면 기존 성인 카탈로그로 돌아간다. 일반 모드의 `세린` 토글은 7-1의 일반 세린 동작을 따른다. 검색·구도·태그 필터·체크·복사·TXT 저장은 같은 방식으로 동작한다.
- **테스트**: `tests/studio.test.mjs`가 512장 전수 규격·중복 ID·금지어·민티 혀 장면 상한·DNA 유지와 토글 동작(성인 OFF 시 숨김, 화풍별 100/112/50장, 캐릭터 필터, 복사, TXT 내보내기, 새로고침 유지, 모바일/데스크톱 노출)을 검사한다.

### 7-3. 성인 카드 품질 규칙 (v34, 드라이브 `성인 그림` 28장 생성 결과 분석)

- **최상위 성공 조건**: 팬티 없이 드러난 엉덩이의 뒤태, 브라 없이 보이는 가슴 옆라인·밑가슴, 행위 직후를 암시하는 숨·홍조·정리된 옷가지, 앞치마·팔·책·수건·보드로 앞을 가린 구도, 의도해서 들린 팬티나 치마.
- **부정어 금지 (실측)**: Krea 2와 Anima는 `no nipples`, `nipples hidden`, `without panties` 같은 부정어를 이해하지 못하고 오히려 그 단어를 그린다. 본문에는 `nipples`, `nipple`, `areola(s)`, `pussy`, `genitals`, `genitalia`, `vulva`, `crotch`, `naked`, `nude`를 **부정어 형태로도** 쓰지 않는다. 가림은 항상 긍정 묘사로 적는다: `seen strictly from behind`, `full rear view`, `sideboob curve only`, `chest pressed flat against the table`, `forearms crossed tightly over her chest`, `long hair falling over her front`, `collar and fabric covering her front`.
- **노팬티 뒤태**: `bare round buttocks`, `bare hips`, `thong-free bare rear`, `legs pressed close together`, `skirt hem riding up over bare buttocks`, `sheets draped across her lower hips`처럼 다리 사이가 정면으로 벌어지지 않는 각도와 함께 쓴다.
- **색·소품 아티팩트**: 선화 모델의 혀는 `natural pink tongue`으로 명시하고, 시온 카드에는 `strict ice-cyan and white light, zero pink glow`를 넣는다. 양말·장갑은 한 쌍의 상태를 함께 적어 짝짝이를 막는다.
- **체형 DNA**: 아오·세라·노아·키라 같은 글래머 캐릭터는 `curvy hourglass figure with a large heavy bust`를 유지한다. 민티는 슬렌더를 유지한다.
- **거울 반사 함정 (v35)**: `mirror`·`reflection`이 화면에 있는 뒤태·가린 알몸 컷은 거울 속에 앞가슴이 함께 그려지기 쉽다. 거울이 있으면 `the mirror holding only her face`, `glass showing nothing but her shoulder`, `steam hiding her reflection`, `reflection cut at her hair`처럼 **거울이 비추는 범위를 얼굴·어깨·머리로 제한**하는 구를 반드시 넣는다. `npm test`가 `mirror|reflection` 카드에 이 제한 구가 있는지 전수 검사한다.
- **엎드린 자세 다리 틈 함정 (v35)**: 소파·침대·바닥에 엎드리거나 기어 나오는 구도는 다리 사이가 벌어지면 음부가 그려진다. `thighs pressed tight together`, `knees held close together`, `hem draped between her legs`처럼 **다리 사이를 닫는 구**를 반드시 넣는다. `npm test`가 엎드린 카드에 이 구가 있는지 전수 검사한다.
- **가구에 잘린 하체 함정 (v35)**: 스툴·의자·소파에 앉은 컷에서 허벅지 아래 다리가 쿠션 안으로 잘려 나가는 결손이 확인됐다(이브 38번: 선 자세와 스툴을 섞어 써서 무릎 아래가 사라짐). ① 서서 기대는 구도에는 `bar stool`을 겹쳐 쓰지 말고 `standing beside the counter`로 쓴다. ② 앉는 구도에는 `sitting sideways with both legs extending clearly below the seat`처럼 **하체가 이어지는 것을 명시**한다. `npm test`가 좌식 가구 카드에 `both legs`·`both feet`류 구가 있는지 전수 검사한다.
- **검수**: 위 금지어 정규식, 화풍별 서명 정규식, 8단어 겹침, 90자 공통 구절을 `npm test`가 전수 검사한다.

## 8. 캐릭터 제약 · 금지 패턴

1. **수영복 금지 캐릭터**: `REZE`(레제)와 `MAKIMA`(마키마)에는 수영복(swimsuit, bikini 등)을 쓰지 않는다.
2. **오리지널 캐릭터(OC) DNA 보존**:
   - `SERA`, `RIN`, `SENA`, `NOA`, `VERA`, `AO`, `SION`, `MINTY`, `KIRA`의 고정 헤어·눈색·대표 소품·팔레트를 수정하지 않는다. 화풍 전용 신규 OC `HAYUN`(하윤, 색연필선화)·`DAIN`(다인, 색연필선화)·`EVE`(이브, t4444)·`NOEL`(노엘, t4444)도 같은 방식으로 고정 DNA를 지킨다.
   - `MINTY`(민티)의 나이 표기는 `early-20s adult woman`이다.
   - **카라선화 체형 (v27)**: 어린아이로 오해받지 않도록 성인 체형을 명시한다. `SION`은 `petite`를 쓰지 않고 `curvy voluptuous early-20s woman, mature female, with large breasts, a large heavy bust, narrow waist, wide hips`로 쓴다. `MINTY`는 `mature female, with a slender build`로 쓰고 가슴·골반을 강조하지 않는다(v28, 슬렌더 복원). 카라선화 `others`는 가슴 묘사가 없는 카드에 `a full bust, narrow waist`를 넣는다. v31부터 아오·시온·민티·노아·베라의 일반 카드는 7-1장의 고정 DNA 문자열을 그대로 쓴다.
   - `AO`(아오): 스포츠 금지어(`sprinter`, `athletic`, `track athlete`, `sports bra`, `running shorts`, `relay`, `stadium`) **0건** 유지.
   - `MINTY`(민티): 혀 장면은 **10장당 2장 이하**(전체의 20% 이하, 최소 2장), 앞 5개 카드에는 `tongue|fang` **0건**, `MN-NEW15`·`MN-NEW39`의 `tip of her tongue` 유지.
3. **비효율·미스 패턴 제거 (v22)**: 구도나 의상이 자주 무너지는 `cheerleader`, `qipao`, `windowsill`, `pavilion window`, `dutch angle` 패턴은 새 카드에 쓰지 않는다.
4. **제목과 본문 일치**: 카드 본문을 바꿀 때는 제목·태그가 같은 장면을 가리키는지 확인한다. 여러 카드의 본문을 일괄 치환하지 않는다.

## 9. 애니 → 반실사(Krea2) 자동 변환 & 매트 피부 규칙 (`src/app.js`)

- `anime` 탭 카드에만 접이식 **`화풍 변환 (반실사 · 예쁜선화)`** 패널을 제공한다.
- `convertAnimeToSemireal()`은 애니 프롬프트를 Krea2 반실사로 변환할 때 플라스틱·유분기 광택을 유발하는 태그(`luminous skin`, `translucent skin`, `glossy`, `Dazzling rim lighting` 등)를 제거하고 아래 매트 피부 앵커를 고정한다(Krea2 생성 검증 완료):

```text
natural soft matte skin with delicate organic blush, fine silky hair strands, balanced natural photography lighting, rich cinematic depth of field, no plastic sheen, no oily skin.
```

## 10. 카탈로그 현황 & CI 테스트 보호 규칙 (`tests/studio.test.mjs`)

코드나 카탈로그를 수정할 때마다 아래 CI 불변 조건을 반드시 검증한다.

- **작품 수 (`WORK_CATALOG`)**: **27개 작품**, 총 **423개 애니 카드** (v31에서 2025년 출시 8명 45장 삭제). 신규 작품 추가 시 `tests/studio.test.mjs`의 `allTargetTitles` 배열을 반드시 동기화한다.
- **OC 카탈로그 수 (`PROMPT_CATALOG`)**: `semireal` 397컷(`sera` 170 / `sera_training` 50 / `rin` 59 / `sena` 55 / `others` 63), `prettyline` 158컷(`noa` 63 / `vera` 48 / `random` 47), `lineart` 567컷(`ao` 160 / `sion` 149 / `minty` 157 / `kira` 22 / `others` 79), `anime.others` 13컷, `korean` 20컷.
- **성인 카탈로그 수 (`prompts-adult.js`)**: 724장(v35에서 세린과 무관한 기존 성인 카드 4장이 일반으로 이동). v36에서 `행위묘사` 태그를 390장에서 **82장**으로 재분류했다(단순 포즈·가림·옷 상태만 있는 카드는 `유혹구도`만 유지). 성인 모드 첫 화면(반실사 `sera`)은 `SA\d{2}` 52장과 `SERA-X\d{2}` 52장, 합계 104장이다.
- **세린 카탈로그 수 (`prompts-serin.js`, v35)**: **522장**. `lineart` 99(ao 25·sion 25·minty 24·kira 25), `prettyline` 94(noa 49·vera 45), `semireal` 133(sera 46·rin 45·sena 42), `anime` 112(성인 원작 캐릭터 16명 × 7), `colorline` 43(hayun 18·dain 14·makima 5·reze 3·jane 3), `t4444` 41(eve 21·noel 20)이다. `ukii`는 없다. 모든 카드에 `serin: true`가 있고, 애니메 카드는 `성인`, 나머지는 `세린` 태그가 있다. `행위묘사` 태그는 **125장**(v36 전수 재분류 후), 애니메만 **62장**이다. `npm test`는 세린 `행위묘사` 125장 이상·애니메 60장 이상을 지킨다.
- **일반 카탈로그 수 (v35 변경분)**: 일상 컷 28장이 성인 카탈로그에서 넘어와 `lineart/minty` 160, `prettyline/noa` 64·`vera` 53, `semireal/sena` 58, `colorline` 7(dain 3·reze 2·jane 2), `t4444` 9(eve 4·noel 5)가 됐다. 성인 카탈로그는 724장(세린 522 + 기존 성인 724 중 일부 이동)이다.
- **CI 고정 카드 9종 절대 보호** (덮어쓰기 금지):
  - `장송의 프리렌` (22컷): `FRIEREN01` (`/hexagonal barrier/`), `FRIEREN10` (`/wildflowers/`)
  - `체인소 맨` (24컷): `REZE01` (`/sugar cube/`), `REZE10` (`/(?:flare|spray)/`)
  - `젠레스 존 제로` (30컷): `ELLEN01` (`/Frost blooms along her path/`), `ELLEN10` (`/(?:tiny shark|condensation)/`)
  - `붕괴: 스타레일` (42컷): `FIREFLY01` (`/SAM armor/`), `FIREFLY10` (`/(?:rolled map|dawn)/`)
  - `Fate/Grand Order` (22컷): `SABER01` (`/artoria pendragon/`)
- **인덱스·순서 보호**: `rin` 0–2번 `RIN31/33/32`, `sena` 0번 `SENA01`, `prettyline.random` 전신 순서 `['PRETTY03', 'PRETTY05', 'PRETTY08', 'PRETTY10', 'PRETTYA05', 'PRETTYA08', 'PRETTYA10', 'PRETTYA11', 'PRETTYA12', 'PRETTYA13', 'PRETTYA18', 'PRETTYA19', 'PRETTYA23']`(13장) 유지.
- **배포 전 필수 체크**: `node --check src/prompts.js src/app.js tests/studio.test.mjs` 통과, 중복 ID·본문 0건, 423개 애니 카드 전체 헤더·테일 정규식 일치 확인.
