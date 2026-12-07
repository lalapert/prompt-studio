// 업로드용 통합 탭 카탈로그 — X 업로드용 · 크랙 업로드용 · 포스타입 업로드용.
//
// 제목 규칙 (2026-12-07 세린 부장 확정): `[용도 · 화풍 · LoRA <강도>] 제목`
//  - 용도: 포스타입 · X · 크랙 (이번 수록분은 포스타입 12컷 + 맛보기 1컷)
//  - 화풍: 반실사 · 실사 · 카라선화 · 예쁜선화 · 색연필선화 · 로판웹툰체 · 애니메
//  - LoRA 강도: `CHECKPOINT_LORA_MATCHING.md` §1의 화풍별 첫 LoRA(화질·화풍 LoRA) 기본값만 쓴다.
//    근거 없는 수치를 지어내지 않는다 — 아래 `UPLOAD_LORA_STRENGTH` 표가 유일한 기준이다.
//
// 본문은 `products/postype-12cuts-for-gen.md`(포스타입 「12컷」 생성 시트)의 프롬프트를
// 한 글자도 바꾸지 않고 옮겼다. `description`은 같은 문서의 「포인트」·「팁」 원문이다.
// 전연령 카드다(잠금 문구·목선 가림 유지). 성인(17세급) 카드는 이 탭에 넣지 않는다.

// 화풍별 LoRA 기본 강도 (근거: CHECKPOINT_LORA_MATCHING.md §1 — 마스터피스/화풍 LoRA 기본값)
const UPLOAD_LORA_STRENGTH = {
  "반실사": "1.3",      // 화질미감강화_마스터피스 1.3~1.5 (반실사 Others)
  "실사": "0.7",        // RawGirl [Krea2] v3.0 0.70 (한국인 실사 · 인스타)
  "카라선화": "1.5",    // 화질미감강화_마스터피스 1.5 (선화)
  "예쁜선화": "0.9",    // 화질미감강화_마스터피스 0.9
  "색연필선화": "1.0",  // Colorful_Line_Art_Krea2 1.00
  "로판웹툰체": "0.9",  // irt_5433 style Krea2 v1 EP8 0.9 (단독)
  "애니메": "0.5"       // 카라2-애니메 + 마스터피스 0.5 단독
};

const UPLOAD_PROMPT_CATALOG = {
  "postype": [
    {
      "id": "UP-PS00",
      "title": "[포스타입 · 반실사 · LoRA 1.3] 00 · 맛보기 — 카페 창가 유리잔 (무료 구간)",
      "category": "반실사",
      "shot": "upper",
      "ratio": "2:3 (1024×1536)",
      "tags": [
        "업로드용",
        "포스타입",
        "반실사",
        "전연령",
        "맛보기"
      ],
      "body": "Semi-realistic fashion editorial illustration with fine skin texture and soft film grain. A three-quarter portrait from across a cafe table at eye height, the lens just above the brim of a glass. A woman in her late 20s with a loose dark-chocolate low bun and a few escaping strands at her temple, warm brown eyes, clear matte skin with a satin highlight along her cheekbone and no shine on her nose, a small silver stud in one ear, wearing an ivory linen shirt buttoned to the collar with the sleeves rolled to the elbow. She sits turned slightly toward the window with both hands wrapped around a tall glass of iced water with a lemon slice, condensation beading on the glass. Midday sun through the window throws rippling caustic light across her cheek and the tabletop, cool slate shadows on the far side of her face, warm bounce from a cream wall behind the camera, the white tiled cafe wall soft behind her. Tasteful non-explicit framing, every garment stays fully in place and opaque. Modest neckline with the chest fully covered, no visible cleavage.",
      "description": "잔을 `iced americano`로, 창가를 `brick-wall cafe`로 바꾸면 같은 빛으로 다른 컷이 나옵니다. 이 한 장이 마음에 든다면, 12컷은 같은 문법으로 장소와 빛만 바꾼 것입니다."
    },
    {
      "id": "UP-PS01",
      "title": "[포스타입 · 반실사 · LoRA 1.3] 01 · 카메라 가게 — 뷰파인더에 눈을 대고",
      "category": "반실사",
      "shot": "upper",
      "ratio": "2:3 (1024×1536)",
      "tags": [
        "업로드용",
        "포스타입",
        "반실사",
        "전연령"
      ],
      "body": "Semi-realistic fashion editorial illustration with fine skin texture and a light film grain. A waist-up view inside a secondhand camera shop, the lens level with her chest across a glass display case. A woman in her late 20s with a short dark-chestnut bob tucked behind one ear, side-swept bangs, warm hazel eyes, clear matte skin with a satin highlight and no shine on her nose, a slim build, wearing a cream fine-gauge cardigan buttoned to the neck over a white cotton high-neck top and high-waisted straight indigo jeans. She brings a small silver rangefinder camera up to her eye and frames the shopfront through it, her right index finger resting on the shutter and her left hand cradling the base plate, a worn leather strap looped twice around her wrist. Rows of old cameras sit on dark felt behind the glass and a drawer of lenses stands open at her elbow, her lashes low over the viewfinder. Soft window light bends through the shop glass and across the metal bodies. Tasteful non-explicit framing, every garment stays fully in place and opaque. Modest neckline with the chest fully covered, no visible cleavage.",
      "description": "카메라를 얼굴 앞에 두는 구도라 얼굴이 반쯤 가려집니다. 얼굴 흔들림이 큰 날에도 결과가 안정적이고, 손이 하는 일이 분명해서 손가락이 덜 무너집니다. `silver rangefinder`를 `film camera`로 바꾸면 더 빈티지해집니다."
    },
    {
      "id": "UP-PS02",
      "title": "[포스타입 · 반실사 · LoRA 1.3] 02 · 악기점 — 기타를 내리는",
      "category": "반실사",
      "shot": "upper",
      "ratio": "2:3 (1024×1536)",
      "tags": [
        "업로드용",
        "포스타입",
        "반실사",
        "전연령"
      ],
      "body": "Semi-realistic fashion editorial illustration with fine skin texture and a light film grain. A three-quarter view taken from the far side of a narrow music shop, the lens level with her collar and a step back among the floor stands. A woman in her early 30s with long loose auburn waves and side-swept bangs, dark brown eyes, light freckles across the bridge of her nose, clear skin with fine visible texture, a tall slender build, wearing a pale sage linen shirt buttoned to the collar and wide-leg cream trousers. She lifts a sunburst acoustic guitar down from a wall hook, her right hand closed around its neck below the headstock and her left palm cupped under the body, a frayed strap swinging loose from the tail pin. Electric guitars hang in a dark row along the wall behind her and a small practice amp sits squared on the counter, her chin dipped toward the strings while her eyes come up to the lens. Flat daylight through the shop window slides along the frets. Tasteful non-explicit framing, every garment stays fully in place and opaque. Modest neckline with the chest fully covered, no visible cleavage.",
      "description": "기타를 드는 동작은 팔과 손이 몸에서 떨어져 있어 AI가 특히 어려워하는 자세입니다. `right hand closed around its neck below the headstock`처럼 **관절 위치를 하나씩 지정**하면 손가락이 붙는 사고가 크게 줄어듭니다."
    },
    {
      "id": "UP-PS03",
      "title": "[포스타입 · 반실사 · LoRA 1.3] 03 · 세탁소 창가 — 손끝 턱에",
      "category": "반실사",
      "shot": "upper",
      "ratio": "2:3 (1024×1536)",
      "tags": [
        "업로드용",
        "포스타입",
        "반실사",
        "전연령"
      ],
      "body": "Semi-realistic fashion editorial illustration with fine skin texture and a light film grain. The camera stands close at eye height with the lens level, the lower rail of a laundry window crossing behind her shoulder, framing her from the top of her hair to just below her collarbone. A woman in her mid-20s with glossy black hair pulled into a low ponytail and a few loose strands at her temple, dark almond eyes, clear skin with a soft matte finish, wearing a camel double-breasted wool coat over a smooth fine-gauge cream turtleneck knit with no rib or cable pattern. She rests one shoulder lightly against the cold glass with the quiet street soft behind it, her right fingertips curled under her chin and her left hand tucked deep in her coat pocket, one loose strand fallen across her cheek. Her skin finish is matte with a satin highlight running along her cheekbone and no shine on her nose. A large diffused daylight panel fills the window behind the camera so only a faint shadow sits under her jaw, folded towels squared on the counter beyond her elbow, a faint warm haze where her breath meets the glass. Tasteful non-explicit framing, every garment stays fully in place and opaque. Modest neckline with the chest fully covered, no visible cleavage.",
      "description": "겨울 창가 확산광 컷입니다. `diffused daylight panel`과 `no shine left on her nose`(문장에서는 `no shine on her nose`)가 피부를 플라스틱처럼 만들지 않는 핵심 문구입니다. 배경을 `laundry window`에서 `cafe window`로 바꿔도 같은 빛이 유지됩니다."
    },
    {
      "id": "UP-PS04",
      "title": "[포스타입 · 반실사 · LoRA 1.3] 04 · 볼더링장 — 초크를 묻히는",
      "category": "반실사",
      "shot": "full",
      "ratio": "2:3 (1024×1536)",
      "tags": [
        "업로드용",
        "포스타입",
        "반실사",
        "전연령"
      ],
      "body": "Semi-realistic fashion editorial illustration with fine skin texture and a light film grain. A low view from the crash mat of a bouldering gym, the lens near knee height and tipped up so the wall climbs out of frame above her. A woman in her early 30s with copper-red hair twisted into a messy bun and loose strands at her neck, green eyes, clear skin with a light sheen after effort, an athletic build with strong shoulders, wearing a fitted charcoal long-sleeve athletic top and black climbing trousers. She stands with both climbing shoes set on the mat and chalks her hands over the bag at her waist, her right palm open above the chalk and her left hand loose at her side. Holds scattered up the grey wall in bright plastic, a brush and a water bottle set down on the mat by her heel, her neck arched back as she reads the line of the route. Even daylight from the skylights. Tasteful non-explicit framing, every garment stays fully in place and opaque. Modest neckline with the chest fully covered, no visible cleavage.",
      "description": "낮은 앵글로 다리와 벽의 원근을 살린 전신 컷. `both climbing shoes set on the mat`처럼 **양발의 접지점**을 적어야 발이 떠다니지 않습니다. 손에 초크를 묻히는 동작이라 손가락 디테일도 자연스럽게 나옵니다."
    },
    {
      "id": "UP-PS05",
      "title": "[포스타입 · 반실사 · LoRA 1.3] 05 · 정오 모퉁이 — 손바닥으로 햇빛 가리며",
      "category": "반실사",
      "shot": "upper",
      "ratio": "2:3 (1024×1536)",
      "tags": [
        "업로드용",
        "포스타입",
        "반실사",
        "전연령"
      ],
      "body": "Semi-realistic fashion editorial illustration with fine skin texture and a light film grain. The lens holds her at eye height from a few paces back on the corner of a quiet street, the awning line of a corner shop cutting across the frame behind her shoulder at the same height, framing her from the top of her hair to her waist as she steps off the kerb. A woman in her late 20s with shoulder-length ash-brown hair and wind-lifted bangs, grey-blue eyes, clear matte skin, a slim build, wearing a charcoal wool blazer open over a white cotton shirt tucked into straight blue jeans. She raises her right palm flat above her brow to shade her eyes from the hard noon sun, her left hand curled around the strap of a leather tote at her hip, her head tipped back a little and her mouth open in a bright laugh. Noon sun from high on the camera left throws the shadow of her hand down across her brow and a clean edge along her jaw, the road behind her blown out white with heat. Tasteful non-explicit framing, every garment stays fully in place and opaque. Modest neckline with the chest fully covered, no visible cleavage.",
      "description": "'정오 직사광 + 손 그림자'는 요즘 사진 연출에서 가장 반응이 좋은 조합입니다. `the shadow of her hand down across her brow`처럼 **그림자가 어디에 떨어지는지**까지 적으면 빛이 훨씬 또렷해집니다."
    },
    {
      "id": "UP-PS06",
      "title": "[포스타입 · 반실사 · LoRA 1.3] 06 · 엘리베이터 거울 셀카 — 폰이 얼굴 절반",
      "category": "반실사",
      "shot": "upper",
      "ratio": "2:3 (1024×1536)",
      "tags": [
        "업로드용",
        "포스타입",
        "반실사",
        "전연령"
      ],
      "body": "Semi-realistic fashion editorial illustration with fine skin texture and a light film grain. The snapshot is taken with her own phone, its rear camera held at chest height in her right hand with the lens facing an elevator mirror, the phone's black edge covering the left half of her face, her reflection squared to the brushed-steel wall and holding her from the top of her hair down to her waist. A woman in her mid-20s with long dark-brown hair falling past her shoulders, amber eyes, clear skin with a natural finish, wearing a black smooth fine-gauge turtleneck knit with no rib or cable pattern over straight dark trousers, a black quilted crossbody bag at her side. The floor indicator glows above her shoulder and the handrail runs behind her hip, her weight settled on one hip, her left hand tucking a strand of hair behind her ear. The ceiling strip light pulls a cool vertical highlight down the mirror edge and leaves a soft shadow under her jaw, the closed doors mirrored in a thin line at the frame's edge. Tasteful non-explicit framing, every garment stays fully in place and opaque. Modest neckline with the chest fully covered, no visible cleavage.",
      "description": "거울 셀카 문법을 그대로 옮긴 컷. `the phone's black edge covering the left half of her face`가 핵심입니다. 얼굴을 가리는 소품이 하나 있으면 '폰으로 찍은 것 같은' 느낌이 살고, 얼굴 흔들림도 줄어듭니다."
    },
    {
      "id": "UP-PS07",
      "title": "[포스타입 · 반실사 · LoRA 1.3] 07 · 파리 오스만 거리 — 블랙 코트 & 베레모",
      "category": "반실사",
      "shot": "full",
      "ratio": "2:3 (1024×1536)",
      "tags": [
        "업로드용",
        "포스타입",
        "반실사",
        "전연령"
      ],
      "body": "Semi-realistic fashion editorial illustration with fine skin texture and a light film grain. From a few paces across the sidewalk, the camera sits below her eye line and angles gently upward, with the underside of a bistro awning catching warm light behind her raised hand, leaving space for the beret and the pavement beneath both boots. A woman in her early 30s with sandy-blonde beach waves to the collarbone, soft curtain bangs, blue-grey eyes, light laugh lines, clear skin with a fresh outdoor finish, a slim model build, wearing a belted double-breasted black wool coat over a fitted turtleneck, sheer black tights and pointed ankle boots, a black beret on her head. She pauses with one hand steadying the beret against the wind on a quiet Haussmann boulevard, cool blue dusk crossed by amber light from the bistro awning. Tasteful non-explicit framing, every garment stays fully in place and opaque. Modest neckline with the chest fully covered, no visible cleavage.",
      "description": "여행 화보 느낌의 전신 컷. `cool blue dusk crossed by amber light`처럼 **차가운 색과 따뜻한 색을 한 문장에** 넣으면 저녁 거리의 입체감이 살아납니다. 도시만 바꿔도(교토 골목, 부다페스트 광장) 같은 문법이 통합니다."
    },
    {
      "id": "UP-PS08",
      "title": "[포스타입 · 반실사 · LoRA 1.3] 08 · 재즈 라운지 — 캔들라이트 새틴 랩 드레스",
      "category": "반실사",
      "shot": "upper",
      "ratio": "2:3 (1024×1536)",
      "tags": [
        "업로드용",
        "포스타입",
        "반실사",
        "전연령"
      ],
      "body": "Three-quarter body moody semi-realistic fashion illustration with fine skin texture and a light film grain. A level lens at the subject's eye height across the scene, warm candlelight as the main source. A woman in her early 30s with a sleek chin-length black bob, sharp dark-brown eyes, clear skin with a satin finish, a slim curvy figure, a small gold stud in one ear, wearing a deep emerald silk wrap dress with a high neckline and long slender sleeves, delicate layered rings on her fingers. She is seated in a velvet booth at an intimate dimly lit jazz lounge, a hand resting around a low glass on the table, brass lamps glowing softly behind her and drawing a warm rim along her cheek and shoulder. Tasteful non-explicit framing, every garment stays fully in place and opaque. Modest neckline with the chest fully covered, no visible cleavage.",
      "description": "어두운 실내에서 얼굴이 죽지 않게 하는 컷. `brass lamps glowing softly behind`가 뒤에서 빛을 만들어 윤곽을 살립니다. 드레스 색만 바꿔도(버건디, 미드나이트 블루) 분위기가 크게 달라집니다."
    },
    {
      "id": "UP-PS09",
      "title": "[포스타입 · 실사 · LoRA 0.7] 09 · 루프탑 아침 — 하드 라이트 전신",
      "category": "실사",
      "shot": "full",
      "ratio": "2:3 (1024×1536)",
      "tags": [
        "업로드용",
        "포스타입",
        "실사",
        "전연령"
      ],
      "body": "Photorealistic editorial photograph, shot on a full-frame camera with a 35mm lens at f/4, natural skin texture with visible pores and fine baby hairs, no plastic smoothing, no beauty retouching. A full-body vertical frame on a bare concrete rooftop just after sunrise. A woman in her late 20s with dark hair pulled into a low bun, warm brown skin, dark eyes, an easy upright posture, wearing an oversized white cotton shirt tucked into tailored beige trousers and flat leather sandals. She stands at the parapet with one hand resting flat on the concrete edge and the other holding a paper coffee cup, her weight on her back foot, looking off past the camera. Hard low sun from camera right cuts long shadows across the concrete and puts a crisp rim along her jaw and shoulder, the city skyline soft and hazy behind her, a thin metal railing crossing the lower frame. Photographic color grading, natural contrast, slight film grain. Tasteful non-explicit framing, every garment stays fully in place and opaque. Modest neckline with the chest fully covered, no visible cleavage.",
      "description": "실사 파트의 기본형. `35mm at f/4`와 `visible pores`가 그림체로 흐르는 것을 막습니다. 해가 낮은 아침이라 그림자가 길게 깔려 인물이 배경에서 분리됩니다."
    },
    {
      "id": "UP-PS10",
      "title": "[포스타입 · 실사 · LoRA 0.7] 10 · 스튜디오 — 뷰티 클로즈업",
      "category": "실사",
      "shot": "closeup",
      "ratio": "2:3 (1024×1536)",
      "tags": [
        "업로드용",
        "포스타입",
        "실사",
        "전연령"
      ],
      "body": "Photorealistic beauty editorial photograph, shot on a full-frame camera with an 85mm lens at f/2, natural skin texture with visible pores, fine hairs and soft imperfections, no plastic smoothing, no heavy retouching. A tight head-and-shoulders portrait against a seamless warm-grey studio backdrop. A woman in her early 30s with freckled fair skin, copper hair slicked back into a low knot, hazel eyes, a small silver hoop at one ear, wearing a simple ivory ribbed top that covers the chest fully. She faces the camera with her chin slightly lowered and her lips relaxed, one hand lifted to rest two fingers against her temple. A large softbox from camera left gives creamy wrap light with a soft falloff on the shadow side, a thin white fill card bouncing under her chin, catchlights shaped like the softbox in both eyes, matte skin with a subtle sheen on the cheekbone. Neutral photographic color, clean contrast. Tasteful non-explicit framing, every garment stays fully in place and opaque. Modest neckline with the chest fully covered, no visible cleavage.",
      "description": "실사에서 가장 어려운 건 피부입니다. `visible pores`, `fine hairs`, `soft imperfections` 세 단어가 밀랍 피부를 막습니다. 소프트박스의 모양(`catchlights shaped like the softbox`)까지 적으면 눈이 진짜 사진처럼 보입니다."
    },
    {
      "id": "UP-PS11",
      "title": "[포스타입 · 실사 · LoRA 0.7] 11 · 비 내리는 골목 — 투명 우산",
      "category": "실사",
      "shot": "upper",
      "ratio": "2:3 (1024×1536)",
      "tags": [
        "업로드용",
        "포스타입",
        "실사",
        "전연령"
      ],
      "body": "Photorealistic editorial photograph, shot on a full-frame camera with a 50mm lens at f/1.8, natural skin texture, slight motion blur in the background, fine film grain, no plastic smoothing. A waist-up frame in a narrow city alley at night in the rain. A woman in her late 20s with dark hair damp at the temples, brown eyes, wearing a black raincoat buttoned to the collar over a grey knit, holding a clear plastic umbrella with her right hand, its ribs catching the light, a canvas tote on her left shoulder. She looks past the camera down the alley, a few strands of wet hair across her cheek. Shop signs and street lamps behind her dissolve into warm and cyan bokeh, raindrops streak the foreground, wet asphalt mirrors the neon in long vertical smears, a thin highlight runs down the edge of the umbrella and along her jaw. Color grading with deep shadows and saturated highlights. Tasteful non-explicit framing, every garment stays fully in place and opaque. Modest neckline with the chest fully covered, no visible cleavage.",
      "description": "젖은 바닥의 반사가 이 컷의 절반입니다. `wet asphalt mirrors the neon in long vertical smears`처럼 **반사가 어떤 모양으로 늘어나는지** 적으면 밤 거리의 깊이가 생깁니다. 우산살(`its ribs catching the light`)도 좋은 디테일입니다."
    },
    {
      "id": "UP-PS12",
      "title": "[포스타입 · 실사 · LoRA 0.7] 12 · 호텔 바 — 텅스텐 조명",
      "category": "실사",
      "shot": "upper",
      "ratio": "2:3 (1024×1536)",
      "tags": [
        "업로드용",
        "포스타입",
        "실사",
        "전연령"
      ],
      "body": "Photorealistic editorial photograph, shot on a full-frame camera with a 35mm lens at f/2, natural skin texture with visible pores, fine film grain, warm tungsten color balance, no plastic smoothing. A half-body frame across a dark wood hotel bar in the evening. A woman in her early 30s with deep-brown skin, short natural curls, gold hoop earrings, a calm direct gaze, wearing a black satin shirt buttoned to the collar with the sleeves rolled to the elbow. She sits side-on to the bar with her elbow on the counter and a short glass of sparkling water in her hand, her shoulder turned toward the camera. Small brass pendant lights above the bar throw warm pools of light across her face and the satin, the bottles behind her falling into soft shadow, a mirror edge catching a thin highlight along the counter, deep shadows in the room with warm highlights on skin. Tasteful non-explicit framing, every garment stays fully in place and opaque. Modest neckline with the chest fully covered, no visible cleavage.",
      "description": "텅스텐(따뜻한 전구색) 조명은 실사에서 피부를 가장 예쁘게 만듭니다. `warm pools of light across her face`처럼 **빛이 떨어지는 덩어리**를 적으면 호텔 바 특유의 고요한 분위기가 나옵니다."
    }
  ]
};

const UPLOAD_CHARACTERS = {
  postype: {
    title: "포스타입 업로드용",
    summary: "프롬프트북 「12컷」 생성 시트 — 유료 구간 12컷 + 무료 맛보기 1컷 · 반실사 9 · 실사 4"
  }
};
