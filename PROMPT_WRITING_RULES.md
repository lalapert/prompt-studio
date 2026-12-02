# 프롬프트 작성 규칙

Prompt Studio의 **반실사 (NijiSIS)**와 **시네마틱 반실사**를 기준으로 정리했다. 카메라 문장은 니지저니에서도 사용할 수 있다. 프롬프트 앞의 `NijiSIS`와 LoRA 설정은 이 프로젝트의 Krea 2 워크플로 기준이다. [Prompt Studio](https://lalapert.github.io/prompt-studio/)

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

아래는 이번 개편에 참고한 공개 사례다. 팬아트 사례는 일반 등급의 공개 게시물에서 확인했으며, 반응 수치는 해당 게시물에 표시된 표본이다. 포즈는 인물과 장면에 맞게 새로 구성했다.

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
