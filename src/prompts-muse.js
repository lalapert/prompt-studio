// 뮤즈 전용 공간 카탈로그 — 반실사 SERA/RIN/SENA 각 150장(1·2차) + 예쁜선화 NOA 150장(3차) + VERA 100장(19금) + 티징 50장(4차 배치).
// 기존 카탈로그와 분리된 네임스페이스(MUSE_PROMPT_CATALOG)로 관리한다.
// ID 규칙: MU-<MODEL>-001~100 (19금), MU-<MODEL>-T001~050 (티징, TEASE 태그). 태그에는 L4/L5/L6 중 하나를 정확히 하나씩 단다.
// 예쁜선화는 3색 엄격 제한(검정·흰색·시그니처 1색만; VERA는 에메랄드그린). LoRA 0.9 = CHECKPOINT §3 실측 범위(마스터피스 0.8~1.0, 멜랑콜리 0.0~0.3 권장).
const MUSE_PROMPT_CATALOG = {
  "semireal": {
    "sera": [
      {
        "id": "MU-SERA-001",
        "title": "뮤즈 세라 01 · 거울 앞 자기만족 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a dim hotel bedroom,\n\nshe stands before the tall mirror wearing nothing, one hand sliding down her own stomach while the other cups her breast, her hips rocking slowly against her own touch,\n\nsultry half-lidded gaze and soft parted lips, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-002",
        "title": "뮤즈 세라 02 · 샤워 자위 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a sunlit bedroom,\n\nshe stands under the running shower wearing nothing, water streaming down her bare body, one hand braced on the wet tiles while the other moves between her thighs, her head tilted back under the spray,\n\nflushed cheeks, half-closed eyes and a soft gasp, cool moonlight through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-003",
        "title": "뮤즈 세라 03 · 침대 위 자위 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a poolside lounger,\n\nshe lies on her back on the rumpled bed wearing nothing, knees drawn up and falling open, one hand teasing her own breast while the other moves in a slow steady rhythm between her legs,\n\na lazy sunlit smile with half-lidded eyes, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-004",
        "title": "뮤즈 세라 04 · 소파 위 자위 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a bright fashion studio,\n\nshe reclines on the leather sofa wearing nothing, one leg hooked over the armrest, her fingers moving in slow circles while her other hand grips the cushion,\n\neyes squeezed shut, mouth open in a silent moan, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-005",
        "title": "뮤즈 세라 05 · 욕조 자위 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a quiet office after hours,\n\nshe sinks into the warm bath wearing nothing, steam rising around her bare shoulders, one hand sliding under the water while her head rests back on the rim,\n\nteasing smile, tongue touching her lower lip, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-006",
        "title": "뮤즈 세라 06 · 창가 자위 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a steamy bathroom,\n\nshe kneels on the window seat wearing nothing, the city lights behind her, one hand pressed to the cold glass while the other moves between her thighs,\n\noverwhelmed expression, head thrown back, mouth open, candle glow on the bedside table, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-007",
        "title": "뮤즈 세라 07 · 의자 자위 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a kitchen counter at night,\n\nshe sits astride the wooden chair wearing nothing, facing its back, her hands gripping the top rail as her hips roll in slow circles,\n\ncool annoyed blush with half-lidded eyes, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-008",
        "title": "뮤즈 세라 08 · 바닥 자위 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a rooftop under the night sky,\n\nshe lies on the thick rug wearing nothing, one arm thrown over her eyes, her free hand moving steadily while her hips lift off the floor,\n\ndazed pleasure, unfocused ruby eyes and parted lips, cool moonlight through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-009",
        "title": "뮤즈 세라 09 · 침대 엎드린 자위 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a library corner,\n\nshe lies face down on the bed wearing nothing, a pillow clutched to her chest, her hips grinding slowly against the mattress edge,\n\nsultry half-lidded gaze and soft parted lips, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-010",
        "title": "뮤즈 세라 10 · 드레싱룸 자위 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a dressing room mirror,\n\nshe sits before the vanity mirror wearing nothing but sheer stockings, one leg propped on the stool, her fingers moving while she watches herself in the glass,\n\nflushed cheeks, half-closed eyes and a soft gasp, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-011",
        "title": "뮤즈 세라 11 · 수건 자위 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a beach house bedroom,\n\nshe sits on the bed wrapped only in a loose towel that has slipped open, one hand holding the towel to her chest while the other moves beneath it,\n\na lazy sunlit smile with half-lidded eyes, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-012",
        "title": "뮤즈 세라 12 · 베개 자위 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a car backseat at night,\n\nshe lies on her stomach hugging a pillow wearing nothing, her hips pressing and rocking against the pillow in a slow rhythm,\n\neyes squeezed shut, mouth open in a silent moan, candle glow on the bedside table, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-013",
        "title": "뮤즈 세라 13 · 욕실 거울 자위 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a dim hotel bedroom,\n\nshe leans against the bathroom sink wearing nothing, steam fogging the mirror, one hand gripping the counter while the other moves between her legs,\n\nteasing smile, tongue touching her lower lip, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-014",
        "title": "뮤즈 세라 14 · 침대 옆 자위 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a sunlit bedroom,\n\nshe kneels beside the bed wearing nothing, elbows on the mattress, one hand moving between her thighs while her forehead rests on her folded arms,\n\noverwhelmed expression, head thrown back, mouth open, cool moonlight through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-015",
        "title": "뮤즈 세라 15 · 소파 등받이 자위 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a poolside lounger,\n\nshe kneels on the sofa wearing nothing, facing the backrest, her hands gripping it while her hips rock against the cushion edge,\n\ncool annoyed blush with half-lidded eyes, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-016",
        "title": "뮤즈 세라 16 · 창문 자위 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a bright fashion studio,\n\nshe stands at the open window wearing nothing, the night air on her bare skin, one hand on the frame while the other moves slowly,\n\ndazed pleasure, unfocused ruby eyes and parted lips, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-017",
        "title": "뮤즈 세라 17 · 책상 자위 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a quiet office after hours,\n\nshe sits on the edge of the desk wearing nothing, legs dangling, one hand braced behind her while the other moves in a steady rhythm,\n\nsultry half-lidded gaze and soft parted lips, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-018",
        "title": "뮤즈 세라 18 · 거울 셀카 자위 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a steamy bathroom,\n\nshe holds her phone up to the mirror wearing nothing, one hand framing the shot while the other slides down her stomach,\n\nflushed cheeks, half-closed eyes and a soft gasp, candle glow on the bedside table, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-019",
        "title": "뮤즈 세라 19 · 침대 정상위 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "정상위",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a kitchen counter at night,\n\nshe lies on her back on the bed wearing nothing while a man in a dark shirt kneels between her legs, his hands holding her hips as he pushes into her in a slow deep rhythm, her legs wrapped around his waist,\n\na lazy sunlit smile with half-lidded eyes, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-020",
        "title": "뮤즈 세라 20 · 호텔 정상위 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "정상위",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a rooftop under the night sky,\n\nshe lies on the hotel bed wearing nothing while a man leans over her, one arm braced beside her head, his hips moving against hers as she arches her back and clutches his shoulders,\n\neyes squeezed shut, mouth open in a silent moan, cool moonlight through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-021",
        "title": "뮤즈 세라 21 · 소파 정상위 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "정상위",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a library corner,\n\nshe lies back on the sofa wearing nothing while a man kneels between her thighs, his hands pinning her wrists to the cushions as he thrusts into her,\n\nteasing smile, tongue touching her lower lip, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-022",
        "title": "뮤즈 세라 22 · 바닥 정상위 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "정상위",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a dressing room mirror,\n\nshe lies on the rug wearing nothing while a man lies over her, their bodies pressed together, his hips rolling against hers as her fingers dig into his back,\n\noverwhelmed expression, head thrown back, mouth open, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-023",
        "title": "뮤즈 세라 23 · 욕조 정상위 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "정상위",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a beach house bedroom,\n\nshe lies back in the wide bath wearing nothing, water lapping at her bare skin, while a man kneels between her legs and pushes into her under the water,\n\ncool annoyed blush with half-lidded eyes, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-024",
        "title": "뮤즈 세라 24 · 침대 다리 올린 정상위 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "정상위",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a car backseat at night,\n\nshe lies on her back with her legs hooked over a man's shoulders wearing nothing, his hands gripping her ankles as he drives into her,\n\ndazed pleasure, unfocused ruby eyes and parted lips, candle glow on the bedside table, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-025",
        "title": "뮤즈 세라 25 · 책상 정상위 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "정상위",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a dim hotel bedroom,\n\nshe lies back on the desk wearing nothing, a man standing between her legs, his hands holding her thighs apart as he thrusts into her,\n\nsultry half-lidded gaze and soft parted lips, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-026",
        "title": "뮤즈 세라 26 · 카펫 정상위 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "정상위",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a sunlit bedroom,\n\nshe lies on the thick carpet wearing nothing while a man settles between her legs, his weight pressing her into the floor as their hips meet,\n\nflushed cheeks, half-closed eyes and a soft gasp, cool moonlight through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-027",
        "title": "뮤즈 세라 27 · 침대 이불 정상위 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "정상위",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a poolside lounger,\n\nshe lies half-buried in the tangled sheets wearing nothing while a man moves over her, one hand tangled in her hair, his hips working in a steady rhythm,\n\na lazy sunlit smile with half-lidded eyes, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-028",
        "title": "뮤즈 세라 28 · 창가 정상위 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "정상위",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a bright fashion studio,\n\nshe lies on the window seat wearing nothing while a man kneels over her, the night sky behind them, his hands framing her face as he pushes into her,\n\neyes squeezed shut, mouth open in a silent moan, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-029",
        "title": "뮤즈 세라 29 · 침대 느린 정상위 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "정상위",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a quiet office after hours,\n\nshe lies on her back wearing nothing, a man moving over her in slow deep strokes, her hands sliding down his back as she lifts her hips to meet him,\n\nteasing smile, tongue touching her lower lip, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-030",
        "title": "뮤즈 세라 30 · 소파 팔걸이 정상위 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "정상위",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a steamy bathroom,\n\nshe lies across the sofa arm wearing nothing while a man stands between her legs, his hands on her waist as he thrusts into her,\n\noverwhelmed expression, head thrown back, mouth open, candle glow on the bedside table, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-031",
        "title": "뮤즈 세라 31 · 기승위 침대 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "기승위",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a kitchen counter at night,\n\nshe rides on top of a man lying on the bed wearing nothing, her hands braced on his chest, her hips rolling in slow circles as she takes him deep,\n\ncool annoyed blush with half-lidded eyes, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-032",
        "title": "뮤즈 세라 32 · 기승위 소파 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "기승위",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a rooftop under the night sky,\n\nshe straddles a man seated on the sofa wearing nothing, her knees on either side of his hips, her hands gripping the backrest as she bounces gently,\n\ndazed pleasure, unfocused ruby eyes and parted lips, cool moonlight through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-033",
        "title": "뮤즈 세라 33 · 기승위 의자 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "기승위",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a library corner,\n\nshe rides a man seated on the wooden chair wearing nothing, her arms around his neck, her hips grinding against him,\n\nsultry half-lidded gaze and soft parted lips, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-034",
        "title": "뮤즈 세라 34 · 기승위 역방향 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "기승위",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a dressing room mirror,\n\nshe rides a man lying on the bed facing away from him wearing nothing, her hands on his shins, her hips moving in a slow steady rhythm,\n\nflushed cheeks, half-closed eyes and a soft gasp, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-035",
        "title": "뮤즈 세라 35 · 기승위 욕조 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "기승위",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a beach house bedroom,\n\nshe straddles a man reclining in the bath wearing nothing, water splashing around them, her hands on his shoulders as she rides him,\n\na lazy sunlit smile with half-lidded eyes, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-036",
        "title": "뮤즈 세라 36 · 기승위 바닥 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "기승위",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a car backseat at night,\n\nshe rides a man lying on the rug wearing nothing, her hair falling forward over her shoulders, her hips rolling as she leans down to kiss him,\n\neyes squeezed shut, mouth open in a silent moan, candle glow on the bedside table, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-037",
        "title": "뮤즈 세라 37 · 기승위 침대 머리 젖힘 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "기승위",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a dim hotel bedroom,\n\nshe rides a man on the bed wearing nothing, her head thrown back, her hands tangled in her own hair as her hips move in a fast rhythm,\n\nteasing smile, tongue touching her lower lip, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-038",
        "title": "뮤즈 세라 38 · 기승위 소파 팔걸이 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "기승위",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a sunlit bedroom,\n\nshe straddles a man on the sofa wearing nothing, one hand on the armrest for balance, her hips grinding slowly against him,\n\noverwhelmed expression, head thrown back, mouth open, cool moonlight through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-039",
        "title": "뮤즈 세라 39 · 기승위 창가 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "기승위",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a poolside lounger,\n\nshe rides a man seated on the window seat wearing nothing, the city lights behind her, her hands pressed to the glass as she moves,\n\ncool annoyed blush with half-lidded eyes, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-040",
        "title": "뮤즈 세라 40 · 기승위 느린 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "기승위",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a bright fashion studio,\n\nshe rides a man lying on the bed wearing nothing, moving in slow deep circles, her hands sliding down her own stomach,\n\ndazed pleasure, unfocused ruby eyes and parted lips, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-041",
        "title": "뮤즈 세라 41 · 후배위 침대 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "후배위",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a quiet office after hours,\n\nshe kneels on all fours on the bed wearing nothing, a man kneeling behind her, his hands gripping her hips as he thrusts into her from behind,\n\nsultry half-lidded gaze and soft parted lips, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-042",
        "title": "뮤즈 세라 42 · 후배위 소파 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "후배위",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a steamy bathroom,\n\nshe kneels on the sofa wearing nothing, elbows on the backrest, a man standing behind her, his hands on her waist as he drives into her,\n\nflushed cheeks, half-closed eyes and a soft gasp, candle glow on the bedside table, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-043",
        "title": "뮤즈 세라 43 · 후배위 책상 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "후배위",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a kitchen counter at night,\n\nshe bends over the desk wearing nothing, her hands flat on its surface, a man behind her holding her hips as he pushes into her,\n\na lazy sunlit smile with half-lidded eyes, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-044",
        "title": "뮤즈 세라 44 · 후배위 벽 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "후배위",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a rooftop under the night sky,\n\nshe stands bent over against the wall wearing nothing, her palms flat on the plaster, a man behind her with one hand on her hip as he thrusts into her,\n\neyes squeezed shut, mouth open in a silent moan, cool moonlight through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-045",
        "title": "뮤즈 세라 45 · 후배위 욕실 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "후배위",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a library corner,\n\nshe kneels on the bathroom tiles wearing nothing, hands braced on the tub edge, a man kneeling behind her as he moves in a steady rhythm,\n\nteasing smile, tongue touching her lower lip, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-046",
        "title": "뮤즈 세라 46 · 후배위 침대 머리 숙임 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "후배위",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a dressing room mirror,\n\nshe kneels on the bed wearing nothing, her upper body pressed flat to the mattress, a man behind her gripping her hips as he drives deep,\n\noverwhelmed expression, head thrown back, mouth open, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-047",
        "title": "뮤즈 세라 47 · 후배위 거울 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "후배위",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a beach house bedroom,\n\nshe kneels before the tall mirror wearing nothing, a man behind her, their reflections caught in the glass as he thrusts into her from behind,\n\ncool annoyed blush with half-lidded eyes, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-048",
        "title": "뮤즈 세라 48 · 후배위 소파 등받이 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "후배위",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a car backseat at night,\n\nshe leans over the sofa back wearing nothing, a man standing behind her, his hands holding her waist as he pushes into her,\n\ndazed pleasure, unfocused ruby eyes and parted lips, candle glow on the bedside table, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-049",
        "title": "뮤즈 세라 49 · 후배위 바닥 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "후배위",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a dim hotel bedroom,\n\nshe kneels on the rug wearing nothing, a man kneeling behind her, one hand on her lower back as he moves against her,\n\nsultry half-lidded gaze and soft parted lips, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-050",
        "title": "뮤즈 세라 50 · 후배위 창가 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "후배위",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a sunlit bedroom,\n\nshe bends over the window sill wearing nothing, a man behind her, the night city behind them as he thrusts into her,\n\nflushed cheeks, half-closed eyes and a soft gasp, cool moonlight through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-051",
        "title": "뮤즈 세라 51 · 서서 벽 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "서서 하는 상황",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a poolside lounger,\n\nshe stands pinned against the wall wearing nothing, one leg hooked around a man's waist, his hands holding her thighs as he thrusts into her,\n\na lazy sunlit smile with half-lidded eyes, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-052",
        "title": "뮤즈 세라 52 · 서서 안아올림 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "서서 하는 상황",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a bright fashion studio,\n\nshe is lifted off the floor in a man's arms wearing nothing, her legs wrapped around his waist, his hands under her thighs as he moves against her,\n\neyes squeezed shut, mouth open in a silent moan, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-053",
        "title": "뮤즈 세라 53 · 서서 뒤에서 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "서서 하는 상황",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a quiet office after hours,\n\nshe stands facing the wall wearing nothing, a man pressed behind her, one hand flat on the wall beside her head as he pushes into her from behind,\n\nteasing smile, tongue touching her lower lip, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-054",
        "title": "뮤즈 세라 54 · 서서 거울 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "서서 하는 상황",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a steamy bathroom,\n\nshe stands before the mirror wearing nothing, a man behind her with his hands on her hips, their reflections meeting as he thrusts into her,\n\noverwhelmed expression, head thrown back, mouth open, candle glow on the bedside table, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-055",
        "title": "뮤즈 세라 55 · 서서 샤워 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "서서 하는 상황",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a kitchen counter at night,\n\nshe stands under the shower wearing nothing, a man pressed against her back, water running down their bodies as he moves behind her,\n\ncool annoyed blush with half-lidded eyes, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-056",
        "title": "뮤즈 세라 56 · 서서 문 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "서서 하는 상황",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a rooftop under the night sky,\n\nshe stands with her back to the door wearing nothing, a man pinning her there, his hands on her wrists above her head as he pushes into her,\n\ndazed pleasure, unfocused ruby eyes and parted lips, cool moonlight through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-057",
        "title": "뮤즈 세라 57 · 서서 침대 모서리 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "서서 하는 상황",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a library corner,\n\nshe stands at the bed's edge wearing nothing, bent forward with her hands on the mattress, a man behind her holding her hips,\n\nsultry half-lidded gaze and soft parted lips, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-058",
        "title": "뮤즈 세라 58 · 서서 주방 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "서서 하는 상황",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a dressing room mirror,\n\nshe stands at the kitchen counter wearing nothing, a man behind her, her hands gripping the counter edge as he thrusts into her from behind,\n\nflushed cheeks, half-closed eyes and a soft gasp, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-059",
        "title": "뮤즈 세라 59 · 서서 발코니 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "서서 하는 상황",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a beach house bedroom,\n\nshe stands on the balcony wearing nothing, the night air on her bare skin, a man behind her with his arms around her waist as he moves against her,\n\na lazy sunlit smile with half-lidded eyes, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-060",
        "title": "뮤즈 세라 60 · 서서 엘리베이터 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "서서 하는 상황",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a car backseat at night,\n\nshe stands in the elevator wearing nothing, a man pressing her against the mirrored wall, his hands on her hips as he pushes into her,\n\neyes squeezed shut, mouth open in a silent moan, candle glow on the bedside table, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-061",
        "title": "뮤즈 세라 61 · 스푼 자세 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "스푼·오랄",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a dim hotel bedroom,\n\nshe lies on her side on the bed wearing nothing, a man spooned behind her, his arm draped over her waist as he pushes into her in slow strokes,\n\nteasing smile, tongue touching her lower lip, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-062",
        "title": "뮤즈 세라 62 · 옆으로 누운 자세 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "스푼·오랄",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a sunlit bedroom,\n\nshe lies on her side wearing nothing, one leg lifted over a man's hip, his hand holding her thigh as he moves against her,\n\noverwhelmed expression, head thrown back, mouth open, cool moonlight through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-063",
        "title": "뮤즈 세라 63 · 무릎 꿇은 오랄 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "스푼·오랄",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "오랄암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a poolside lounger,\n\nshe kneels before a seated man wearing nothing, her hands on his thighs, her mouth taking him in slow deep movements while she looks up at him,\n\ncool annoyed blush with half-lidded eyes, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-064",
        "title": "뮤즈 세라 64 · 침대 오랄 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "스푼·오랄",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "오랄암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a bright fashion studio,\n\nshe kneels on the bed wearing nothing, a man lying back before her, her head moving over him in a steady rhythm, one hand gripping the base,\n\ndazed pleasure, unfocused ruby eyes and parted lips, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-065",
        "title": "뮤즈 세라 65 · 서서 오랄 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "스푼·오랄",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "오랄암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a quiet office after hours,\n\nshe kneels on the floor wearing nothing, a man standing before her, her hands on his hips as she takes him into her mouth,\n\nsultry half-lidded gaze and soft parted lips, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-066",
        "title": "뮤즈 세라 66 · 옆 누운 오랄 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "스푼·오랄",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "오랄암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a steamy bathroom,\n\nshe lies on her side on the bed wearing nothing, a man kneeling beside her, her mouth working over him while her free hand strokes his thigh,\n\nflushed cheeks, half-closed eyes and a soft gasp, candle glow on the bedside table, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-067",
        "title": "뮤즈 세라 67 · 소파 스푼 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "스푼·오랄",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a kitchen counter at night,\n\nshe lies curled on the sofa wearing nothing, a man behind her, his hand sliding over her hip as he pushes into her from behind,\n\na lazy sunlit smile with half-lidded eyes, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-068",
        "title": "뮤즈 세라 68 · 침대 옆 자세 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "스푼·오랄",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a rooftop under the night sky,\n\nshe lies on her side with her back to a man wearing nothing, his chest pressed to her back, his hips moving in slow deep strokes,\n\neyes squeezed shut, mouth open in a silent moan, cool moonlight through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-069",
        "title": "뮤즈 세라 69 · 무릎 꿇고 뒤에서 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "스푼·오랄",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a library corner,\n\nshe kneels on the bed wearing nothing, a man behind her, his hand in her hair as he guides her head down over him,\n\nteasing smile, tongue touching her lower lip, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-070",
        "title": "뮤즈 세라 70 · 욕조 옆 자세 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "스푼·오랄",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a dressing room mirror,\n\nshe lies on her side in the wide bath wearing nothing, a man behind her in the water, his arm around her waist as he moves against her,\n\noverwhelmed expression, head thrown back, mouth open, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-071",
        "title": "뮤즈 세라 71 · 남자 둘 침대 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "단체·두 명",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a beach house bedroom,\n\nshe lies on the bed wearing nothing between two men, one kissing her neck while the other moves between her legs, her hands gripping the sheets,\n\ncool annoyed blush with half-lidded eyes, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-072",
        "title": "뮤즈 세라 72 · 남자 둘 소파 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "단체·두 명",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a car backseat at night,\n\nshe kneels on the sofa wearing nothing between two men, one behind her thrusting into her while the other stands before her, her mouth taking him in,\n\ndazed pleasure, unfocused ruby eyes and parted lips, candle glow on the bedside table, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-073",
        "title": "뮤즈 세라 73 · 남자 둘 샤워 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "단체·두 명",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a dim hotel bedroom,\n\nshe stands under the shower wearing nothing between two men, water running down their bodies, one behind her and one kissing her chest,\n\nsultry half-lidded gaze and soft parted lips, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-074",
        "title": "뮤즈 세라 74 · 남자 둘 침대 동시 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "단체·두 명",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a sunlit bedroom,\n\nshe lies on her back wearing nothing while one man pushes into her and another kneels beside her head, her hand wrapping around him as she takes him into her mouth,\n\nflushed cheeks, half-closed eyes and a soft gasp, cool moonlight through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-075",
        "title": "뮤즈 세라 75 · 남자 둘 거울 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "단체·두 명",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a poolside lounger,\n\nshe stands before the mirror wearing nothing between two men, one behind her holding her hips while the other kisses her throat,\n\na lazy sunlit smile with half-lidded eyes, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-076",
        "title": "뮤즈 세라 76 · 남자 둘 책상 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "단체·두 명",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a bright fashion studio,\n\nshe bends over the desk wearing nothing while one man thrusts into her from behind and another stands before her, her hands gripping the desk edge,\n\neyes squeezed shut, mouth open in a silent moan, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-077",
        "title": "뮤즈 세라 77 · 남자 둘 욕조 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "단체·두 명",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a quiet office after hours,\n\nshe reclines in the bath wearing nothing between two men, one kissing her shoulder while the other's hands slide over her body under the water,\n\nteasing smile, tongue touching her lower lip, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-078",
        "title": "뮤즈 세라 78 · 남자 둘 침대 기승위 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "단체·두 명",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a steamy bathroom,\n\nshe rides one man lying on the bed wearing nothing while another kneels behind her, his hands on her waist as he pushes into her from behind,\n\noverwhelmed expression, head thrown back, mouth open, candle glow on the bedside table, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-079",
        "title": "뮤즈 세라 79 · 남자 둘 서서 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "단체·두 명",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a kitchen counter at night,\n\nshe stands between two men wearing nothing, one pressed to her front and one to her back, their hands roaming over her bare skin,\n\ncool annoyed blush with half-lidded eyes, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-080",
        "title": "뮤즈 세라 80 · 남자 둘 바닥 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "단체·두 명",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a rooftop under the night sky,\n\nshe lies on the rug wearing nothing between two men, one moving over her while the other kneels beside her, her hand stroking him,\n\ndazed pleasure, unfocused ruby eyes and parted lips, cool moonlight through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-081",
        "title": "뮤즈 세라 81 · 남자 둘 창가 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "단체·두 명",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a library corner,\n\nshe stands at the window wearing nothing between two men, one behind her thrusting into her while the other holds her face and kisses her,\n\nsultry half-lidded gaze and soft parted lips, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-082",
        "title": "뮤즈 세라 82 · 남자 둘 의자 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "단체·두 명",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a dressing room mirror,\n\nshe sits on a man's lap on the chair wearing nothing, riding him slowly, while another man kneels before her, his mouth on her breast,\n\nflushed cheeks, half-closed eyes and a soft gasp, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-083",
        "title": "뮤즈 세라 83 · 남자 셋 침대 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "단체·세 명 이상",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a beach house bedroom,\n\nshe lies on the bed wearing nothing surrounded by three men, one moving between her legs, one kissing her chest, one guiding her hand to him,\n\na lazy sunlit smile with half-lidded eyes, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-084",
        "title": "뮤즈 세라 84 · 남자 셋 소파 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "단체·세 명 이상",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a car backseat at night,\n\nshe kneels on the sofa wearing nothing among three men, one behind her, one before her mouth, one holding her hand to his chest,\n\neyes squeezed shut, mouth open in a silent moan, candle glow on the bedside table, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-085",
        "title": "뮤즈 세라 85 · 남자 셋 호텔 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "단체·세 명 이상",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a dim hotel bedroom,\n\nshe stands in the hotel room wearing nothing surrounded by three men in dark shirts, hands on her bare body from every side, her head thrown back,\n\nteasing smile, tongue touching her lower lip, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-086",
        "title": "뮤즈 세라 86 · 남자 셋 욕실 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "단체·세 명 이상",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a sunlit bedroom,\n\nshe kneels on the bathroom tiles wearing nothing among three men, water and steam around them, one behind her while the others crowd close,\n\noverwhelmed expression, head thrown back, mouth open, cool moonlight through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-087",
        "title": "뮤즈 세라 87 · 남자 셋 침대 동시 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "단체·세 명 이상",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a poolside lounger,\n\nshe lies on her back wearing nothing while three men take turns, one between her legs, one at her mouth, one caressing her breast,\n\ncool annoyed blush with half-lidded eyes, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-088",
        "title": "뮤즈 세라 88 · 남자 셋 서서 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "단체·세 명 이상",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a bright fashion studio,\n\nshe stands against the wall wearing nothing surrounded by three men, one thrusting into her from behind while another kisses her throat,\n\ndazed pleasure, unfocused ruby eyes and parted lips, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-089",
        "title": "뮤즈 세라 89 · 남자 셋 파티 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "단체·세 명 이상",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a quiet office after hours,\n\nshe lies on the bed in a dim room wearing nothing, three men around her, hands and mouths on her bare skin, her body arching between them,\n\nsultry half-lidded gaze and soft parted lips, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-090",
        "title": "뮤즈 세라 90 · 남자 셋 거울 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "단체·세 명 이상",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a steamy bathroom,\n\nshe kneels before the tall mirror wearing nothing, three men around her, their reflections filling the glass as they move against her,\n\nflushed cheeks, half-closed eyes and a soft gasp, candle glow on the bedside table, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-091",
        "title": "뮤즈 세라 91 · 란제리 유혹 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "유혹·란제리",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a kitchen counter at night,\n\nshe leans against the doorframe in a black lace bra and matching briefs, one strap slipped off her shoulder, her fingers toying with the clasp as she looks back at the camera,\n\na lazy sunlit smile with half-lidded eyes, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-092",
        "title": "뮤즈 세라 92 · 젖은 셔츠 유혹 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "유혹·란제리",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a rooftop under the night sky,\n\nshe stands in the rain wearing a soaked white shirt hanging open over a black satin bra, water dripping down her collarbone, one hand wringing the shirt hem,\n\neyes squeezed shut, mouth open in a silent moan, cool moonlight through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-093",
        "title": "뮤즈 세라 93 · 침대 란제리 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "유혹·란제리",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a library corner,\n\nshe lies on the bed in a sheer black babydoll, the hem ridden up her thighs, one hand sliding down her stomach as she arches her back,\n\nteasing smile, tongue touching her lower lip, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-094",
        "title": "뮤즈 세라 94 · 욕실 수건 유혹 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "유혹·란제리",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a dressing room mirror,\n\nshe stands in the bathroom wrapped in a towel that has slipped low on her hips, steam around her bare shoulders, one hand holding the towel in place,\n\noverwhelmed expression, head thrown back, mouth open, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-095",
        "title": "뮤즈 세라 95 · 거울 란제리 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "유혹·란제리",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a beach house bedroom,\n\nshe stands before the mirror in a red lace bodysuit, one leg propped on the stool, her hands smoothing the lace over her hips,\n\ncool annoyed blush with half-lidded eyes, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-096",
        "title": "뮤즈 세라 96 · 소파 비키니 유혹 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "유혹·란제리",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a car backseat at night,\n\nshe reclines on the poolside lounger in a glossy black strappy bikini, one string untied and draped down her arm, water droplets on her waist,\n\ndazed pleasure, unfocused ruby eyes and parted lips, candle glow on the bedside table, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-097",
        "title": "뮤즈 세라 97 · 침실 슬립 유혹 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "유혹·란제리",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a dim hotel bedroom,\n\nshe sits on the edge of the bed in a thin silk slip dress, the strap fallen off one shoulder, her legs crossed as she leans toward the camera,\n\nsultry half-lidded gaze and soft parted lips, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-098",
        "title": "뮤즈 세라 98 · 주방 앞치마 유혹 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "유혹·란제리",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a sunlit bedroom,\n\nshe stands in the kitchen wearing only an apron over bare skin, the ties loose at her back, one hand holding a coffee cup as she looks over her shoulder,\n\nflushed cheeks, half-closed eyes and a soft gasp, cool moonlight through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-099",
        "title": "뮤즈 세라 99 · 드레스 흘러내림 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "유혹·란제리",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a poolside lounger,\n\nshe stands in the hallway in a silk evening dress slipping off one shoulder, the fabric pooling at her waist, her hand holding the bodice to her chest,\n\na lazy sunlit smile with half-lidded eyes, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-100",
        "title": "뮤즈 세라 100 · 침대 시트 유혹 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "유혹·란제리",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a bright fashion studio,\n\nshe lies on the bed wrapped only in the white sheet, the fabric slipping from one shoulder, her bare leg stretched out across the mattress,\n\neyes squeezed shut, mouth open in a silent moan, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T001",
        "title": "뮤즈 세라 T01 · 타월로 가린 채 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a sunlit bedroom,\n\nshe stands in the bathroom wrapped in a white towel that has slipped low on her hips, steam around her bare shoulders, one hand holding the towel in place as she looks over her shoulder,\n\nflushed cheeks, half-closed eyes and a soft smile, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T002",
        "title": "뮤즈 세라 T02 · 욕실 타월 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a candlelit suite,\n\nshe steps out of the shower wrapped in a towel, water droplets on her collarbone, the towel clinging to her damp skin as she reaches for the mirror,\n\na lazy sunlit smile with half-lidded eyes, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T003",
        "title": "뮤즈 세라 T03 · 타월 흘러내림 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a bright fashion studio,\n\nshe sits on the edge of the bed wrapped in a towel, the knot loosening at her chest, one hand pressed to the fabric as she leans toward the camera,\n\nteasing smile, tongue touching her lower lip, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T004",
        "title": "뮤즈 세라 T04 · 수건 한 장 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a quiet office after hours,\n\nshe stands in the hallway holding a single towel across her front, her bare shoulders and legs showing, a teasing smile on her lips,\n\ncool annoyed blush with half-lidded eyes, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T005",
        "title": "뮤즈 세라 T05 · 타월과 거울 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a steamy bathroom,\n\nshe stands before the tall mirror wrapped in a towel, the fabric slipping from one shoulder, her reflection meeting her own gaze,\n\nbreathless smile, cheeks flushed pink, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T006",
        "title": "뮤즈 세라 T06 · 시트에 감긴 채 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a kitchen counter at night,\n\nshe lies on the bed wrapped only in a white sheet, the fabric slipping from one shoulder, her bare leg stretched out across the mattress,\n\nplayful wink, one finger pressed to her lips, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T007",
        "title": "뮤즈 세라 T07 · 시트 흘러내림 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a rooftop under the night sky,\n\nshe sits up in bed with the sheet pooled at her waist, one arm crossed over her chest, morning light on her bare shoulders,\n\nshy smile, eyes glancing sideways, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T008",
        "title": "뮤즈 세라 T08 · 침대 시트 유혹 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a library corner,\n\nshe reclines on the rumpled bed with the sheet draped low across her hips, one hand trailing over the fabric as she arches her back,\n\nsultry half-lidded gaze and soft parted lips, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T009",
        "title": "뮤즈 세라 T09 · 시트와 베개 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a dressing room mirror,\n\nshe lies among the pillows with a thin sheet barely covering her, her hair spread across the pillow as she looks up at the camera,\n\nflushed cheeks, half-closed eyes and a soft smile, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T010",
        "title": "뮤즈 세라 T10 · 이불 속 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a beach house bedroom,\n\nshe peeks out from under the duvet with only her bare shoulders and collarbone showing, a sleepy smile on her face,\n\na lazy sunlit smile with half-lidded eyes, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T011",
        "title": "뮤즈 세라 T11 · 젖은 셔츠 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a penthouse living room,\n\nshe stands in the rain wearing a soaked white shirt hanging open over a black satin bra, water dripping down her collarbone, one hand wringing the shirt hem,\n\nteasing smile, tongue touching her lower lip, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T012",
        "title": "뮤즈 세라 T12 · 젖은 셔츠 실내 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a sauna room,\n\nshe stands in the kitchen in a wet white shirt clinging to her skin, a black bra showing through the damp fabric, one hand pushing her wet hair back,\n\ncool annoyed blush with half-lidded eyes, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T013",
        "title": "뮤즈 세라 T13 · 셔츠 단추 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a garden terrace at dusk,\n\nshe stands by the window in an oversized white shirt with the top buttons undone, the fabric slipping off one shoulder as she looks back,\n\nbreathless smile, cheeks flushed pink, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T014",
        "title": "뮤즈 세라 T14 · 흰 셔츠와 속옷 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a photography studio,\n\nshe sits on the desk in a loose white shirt and black briefs, her long legs crossed, one hand toying with the shirt hem,\n\nplayful wink, one finger pressed to her lips, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T015",
        "title": "뮤즈 세라 T15 · 슬립 드레스 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a warm living room,\n\nshe sits on the edge of the bed in a thin silk slip dress, the strap fallen off one shoulder, her legs crossed as she leans toward the camera,\n\nshy smile, eyes glancing sideways, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T016",
        "title": "뮤즈 세라 T16 · 실크 슬립 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a dim hotel bedroom,\n\nshe stands in the doorway in a champagne silk slip, the fabric catching the lamplight, one hand holding the hem as it brushes her thighs,\n\nsultry half-lidded gaze and soft parted lips, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T017",
        "title": "뮤즈 세라 T17 · 슬립과 가운 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a sunlit bedroom,\n\nshe stands in the bedroom in a silk slip with a sheer robe slipping off her shoulders, her hands holding the robe closed at her waist,\n\nflushed cheeks, half-closed eyes and a soft smile, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T018",
        "title": "뮤즈 세라 T18 · 새틴 슬립 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a candlelit suite,\n\nshe reclines on the sofa in a dark red satin slip, the hem ridden up her thighs, one hand sliding down her stomach,\n\na lazy sunlit smile with half-lidded eyes, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T019",
        "title": "뮤즈 세라 T19 · 란제리 유혹 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a bright fashion studio,\n\nshe leans against the doorframe in a black lace bra and matching briefs, one strap slipped off her shoulder, her fingers toying with the clasp as she looks back at the camera,\n\nteasing smile, tongue touching her lower lip, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T020",
        "title": "뮤즈 세라 T20 · 침대 란제리 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a quiet office after hours,\n\nshe lies on the bed in a sheer black babydoll, the hem ridden up her thighs, one hand sliding down her stomach as she arches her back,\n\ncool annoyed blush with half-lidded eyes, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T021",
        "title": "뮤즈 세라 T21 · 거울 란제리 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a steamy bathroom,\n\nshe stands before the mirror in a red lace bodysuit, one leg propped on the stool, her hands smoothing the lace over her hips,\n\nbreathless smile, cheeks flushed pink, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T022",
        "title": "뮤즈 세라 T22 · 검은 레이스 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a kitchen counter at night,\n\nshe sits on the armchair in a black lace set, one knee drawn up, her fingers tracing the lace edge as she meets the camera with a teasing gaze,\n\nplayful wink, one finger pressed to her lips, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T023",
        "title": "뮤즈 세라 T23 · 흰 레이스 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a rooftop under the night sky,\n\nshe stands by the window in a white lace bra and briefs, sunlight through the curtains striping her skin, one hand on the window frame,\n\nshy smile, eyes glancing sideways, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T024",
        "title": "뮤즈 세라 T24 · 레드 란제리 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a library corner,\n\nshe kneels on the bed in a deep red lace set, her hair falling over one shoulder, both hands braced on the mattress as she leans forward,\n\nsultry half-lidded gaze and soft parted lips, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T025",
        "title": "뮤즈 세라 T25 · 비키니 유혹 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a dressing room mirror,\n\nshe reclines on the poolside lounger in a glossy black strappy bikini, one string untied and draped down her arm, water droplets on her waist,\n\nflushed cheeks, half-closed eyes and a soft smile, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T026",
        "title": "뮤즈 세라 T26 · 해변 비키니 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a beach house bedroom,\n\nshe stands on the beach in a red bikini top and white shirt hanging open, sand on her bare legs, the sea breeze moving her hair,\n\na lazy sunlit smile with half-lidded eyes, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T027",
        "title": "뮤즈 세라 T27 · 수영장 비키니 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a penthouse living room,\n\nshe sits at the pool edge in a blue bikini, her legs in the water, droplets running down her shoulders as she pushes her wet hair back,\n\nteasing smile, tongue touching her lower lip, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T028",
        "title": "뮤즈 세라 T28 · 비키니와 타월 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a sauna room,\n\nshe stands by the pool wrapped in a towel over her bikini, the towel slipping from one shoulder, a playful smile on her face,\n\ncool annoyed blush with half-lidded eyes, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T029",
        "title": "뮤즈 세라 T29 · 가운 흘러내림 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a garden terrace at dusk,\n\nshe stands in the bedroom in a silk robe slipping off one shoulder, the sash loose at her waist, one hand holding the robe closed,\n\nbreathless smile, cheeks flushed pink, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T030",
        "title": "뮤즈 세라 T30 · 목욕 가운 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a photography studio,\n\nshe steps out of the bathroom in a fluffy white bathrobe, the belt tied loosely, steam curling around her bare legs,\n\nplayful wink, one finger pressed to her lips, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T031",
        "title": "뮤즈 세라 T31 · 새틴 가운 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a warm living room,\n\nshe sits on the vanity stool in a dark satin robe, the fabric parted at her knee, one hand holding a hairbrush,\n\nshy smile, eyes glancing sideways, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T032",
        "title": "뮤즈 세라 T32 · 가운과 거울 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a dim hotel bedroom,\n\nshe stands before the mirror in a sheer robe over a lace set, the robe sliding down her arms as she watches her reflection,\n\nsultry half-lidded gaze and soft parted lips, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T033",
        "title": "뮤즈 세라 T33 · 앞치마만 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a sunlit bedroom,\n\nshe stands in the kitchen wearing only an apron over bare skin, the ties loose at her back, one hand holding a coffee cup as she looks over her shoulder,\n\nflushed cheeks, half-closed eyes and a soft smile, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T034",
        "title": "뮤즈 세라 T34 · 에이프런 유혹 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a candlelit suite,\n\nshe leans on the kitchen counter in a white apron, the back ties undone, her bare shoulder showing as she glances back with a smile,\n\na lazy sunlit smile with half-lidded eyes, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T035",
        "title": "뮤즈 세라 T35 · 거품 목욕 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a bright fashion studio,\n\nshe sits in the bath covered in foam, bubbles clinging to her shoulders, one hand trailing through the water as she leans back,\n\nteasing smile, tongue touching her lower lip, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T036",
        "title": "뮤즈 세라 T36 · 거품과 어깨 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a quiet office after hours,\n\nshe sinks into the bubble bath with only her bare shoulders and collarbone above the foam, her hair pinned up, eyes closed in a soft smile,\n\ncool annoyed blush with half-lidded eyes, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T037",
        "title": "뮤즈 세라 T37 · 욕조 거품 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a steamy bathroom,\n\nshe reclines in the wide bath with foam piled around her, one arm draped over the rim, water droplets on her bare shoulder,\n\nbreathless smile, cheeks flushed pink, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T038",
        "title": "뮤즈 세라 T38 · 긴 머리로 가림 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a kitchen counter at night,\n\nshe stands in the studio with her long hair draped forward over her chest, her bare shoulders showing, one hand brushing the hair aside,\n\nplayful wink, one finger pressed to her lips, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T039",
        "title": "뮤즈 세라 T39 · 손으로 가림 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a rooftop under the night sky,\n\nshe sits on the bed with her forearms crossed over her chest, her bare shoulders and legs showing, a shy smile on her flushed face,\n\nshy smile, eyes glancing sideways, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T040",
        "title": "뮤즈 세라 T40 · 팔로 가린 채 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a library corner,\n\nshe stands in the doorway with one arm across her chest, her bare skin glowing in the lamplight, her other hand on the doorframe,\n\nsultry half-lidded gaze and soft parted lips, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T041",
        "title": "뮤즈 세라 T41 · 머리카락 커튼 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a dressing room mirror,\n\nshe kneels on the bed with her hair falling like a curtain over her shoulders, her bare back to the camera, looking over her shoulder,\n\nflushed cheeks, half-closed eyes and a soft smile, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T042",
        "title": "뮤즈 세라 T42 · 시스루 블라우스 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a beach house bedroom,\n\nshe stands in the studio in a sheer white blouse over a black bra, the fabric catching the light, one hand adjusting the collar,\n\na lazy sunlit smile with half-lidded eyes, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T043",
        "title": "뮤즈 세라 T43 · 시스루 가운 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a penthouse living room,\n\nshe stands by the window in a sheer robe, the morning light glowing through the fabric, her silhouette soft behind the sheer layer,\n\nteasing smile, tongue touching her lower lip, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T044",
        "title": "뮤즈 세라 T44 · 얇은 니트 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a sauna room,\n\nshe sits on the sofa in an oversized thin knit sweater slipping off one shoulder, her bare legs tucked beneath her, a sleepy smile on her face,\n\ncool annoyed blush with half-lidded eyes, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T045",
        "title": "뮤즈 세라 T45 · 오버사이즈 스웨터 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a garden terrace at dusk,\n\nshe stands in the kitchen in an oversized grey sweater that falls to mid-thigh, one shoulder bare, a coffee cup in both hands,\n\nbreathless smile, cheeks flushed pink, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T046",
        "title": "뮤즈 세라 T46 · 니트와 속옷 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a photography studio,\n\nshe lies on the bed in a loose knit sweater and black briefs, the sweater ridden up her waist, one hand in her hair,\n\nplayful wink, one finger pressed to her lips, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T047",
        "title": "뮤즈 세라 T47 · 커튼 사이 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a warm living room,\n\nshe peeks through the sheer curtains in a lace bra, the fabric glowing around her, one hand parting the curtain,\n\nshy smile, eyes glancing sideways, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T048",
        "title": "뮤즈 세라 T48 · 책으로 가림 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a dim hotel bedroom,\n\nshe sits in the library chair holding an open book across her lap, her bare shoulders showing above a silk slip, a quiet smile on her face,\n\nsultry half-lidded gaze and soft parted lips, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T049",
        "title": "뮤즈 세라 T49 · 드레스 흘러내림 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a sunlit bedroom,\n\nshe stands in the hallway in a silk evening dress slipping off one shoulder, the fabric pooling at her waist, her hand holding the bodice to her chest,\n\nflushed cheeks, half-closed eyes and a soft smile, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SERA-T050",
        "title": "뮤즈 세라 T50 · 발코니 란제리 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SERA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a candlelit suite,\n\nshe stands on the balcony at dusk in a sheer black lace set, the night breeze moving the fabric, one hand on the railing as she looks over her shoulder,\n\na lazy sunlit smile with half-lidded eyes, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      }
    ],
    "rin": [
      {
        "id": "MU-RIN-001",
        "title": "뮤즈 린 01 · 소파 위 자위 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a candlelit suite,\n\nshe reclines on the leather sofa wearing nothing, one leg hooked over the armrest, her fingers moving in slow circles while her other hand grips the cushion,\n\na lazy sunlit smile with half-lidded eyes, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-002",
        "title": "뮤즈 린 02 · 욕조 자위 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a bright fashion studio,\n\nshe sinks into the warm bath wearing nothing, steam rising around her bare shoulders, one hand sliding under the water while her head rests back on the rim,\n\neyes squeezed shut, mouth open in a silent moan, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-003",
        "title": "뮤즈 린 03 · 창가 자위 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a quiet office after hours,\n\nshe kneels on the window seat wearing nothing, the city lights behind her, one hand pressed to the cold glass while the other moves between her thighs,\n\nteasing smile, tongue touching her lower lip, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-004",
        "title": "뮤즈 린 04 · 의자 자위 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a steamy bathroom,\n\nshe sits astride the wooden chair wearing nothing, facing its back, her hands gripping the top rail as her hips roll in slow circles,\n\noverwhelmed expression, head thrown back, mouth open, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-005",
        "title": "뮤즈 린 05 · 바닥 자위 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a kitchen counter at night,\n\nshe lies on the thick rug wearing nothing, one arm thrown over her eyes, her free hand moving steadily while her hips lift off the floor,\n\ncool annoyed blush with half-lidded eyes, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-006",
        "title": "뮤즈 린 06 · 침대 엎드린 자위 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a rooftop under the night sky,\n\nshe lies face down on the bed wearing nothing, a pillow clutched to her chest, her hips grinding slowly against the mattress edge,\n\ndazed pleasure, unfocused eyes and parted lips, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-007",
        "title": "뮤즈 린 07 · 드레싱룸 자위 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a library corner,\n\nshe sits before the vanity mirror wearing nothing but sheer stockings, one leg propped on the stool, her fingers moving while she watches herself in the glass,\n\nbreathless smile, cheeks flushed pink, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-008",
        "title": "뮤즈 린 08 · 수건 자위 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a dressing room mirror,\n\nshe sits on the bed wrapped only in a loose towel that has slipped open, one hand holding the towel to her chest while the other moves beneath it,\n\narched back, eyes closed, lips parted in a moan, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-009",
        "title": "뮤즈 린 09 · 베개 자위 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a beach house bedroom,\n\nshe lies on her stomach hugging a pillow wearing nothing, her hips pressing and rocking against the pillow in a slow rhythm,\n\nsultry half-lidded gaze and soft parted lips, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-010",
        "title": "뮤즈 린 10 · 욕실 거울 자위 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a penthouse living room,\n\nshe leans against the bathroom sink wearing nothing, steam fogging the mirror, one hand gripping the counter while the other moves between her legs,\n\nflushed cheeks, half-closed eyes and a soft gasp, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-011",
        "title": "뮤즈 린 11 · 침대 옆 자위 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a sauna room,\n\nshe kneels beside the bed wearing nothing, elbows on the mattress, one hand moving between her thighs while her forehead rests on her folded arms,\n\na lazy sunlit smile with half-lidded eyes, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-012",
        "title": "뮤즈 린 12 · 소파 등받이 자위 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a garden terrace at dusk,\n\nshe kneels on the sofa wearing nothing, facing the backrest, her hands gripping it while her hips rock against the cushion edge,\n\neyes squeezed shut, mouth open in a silent moan, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-013",
        "title": "뮤즈 린 13 · 창문 자위 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a photography studio,\n\nshe stands at the open window wearing nothing, the night air on her bare skin, one hand on the frame while the other moves slowly,\n\nteasing smile, tongue touching her lower lip, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-014",
        "title": "뮤즈 린 14 · 책상 자위 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a warm living room,\n\nshe sits on the edge of the desk wearing nothing, legs dangling, one hand braced behind her while the other moves in a steady rhythm,\n\noverwhelmed expression, head thrown back, mouth open, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-015",
        "title": "뮤즈 린 15 · 바닥 정상위 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "정상위",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a dim hotel bedroom,\n\nshe lies on the rug wearing nothing while a man lies over her, their bodies pressed together, his hips rolling against hers as her fingers dig into his back,\n\ncool annoyed blush with half-lidded eyes, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-016",
        "title": "뮤즈 린 16 · 욕조 정상위 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "정상위",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a sunlit bedroom,\n\nshe lies back in the wide bath wearing nothing, water lapping at her bare skin, while a man kneels between her legs and pushes into her under the water,\n\ndazed pleasure, unfocused eyes and parted lips, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-017",
        "title": "뮤즈 린 17 · 침대 다리 올린 정상위 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "정상위",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a candlelit suite,\n\nshe lies on her back with her legs hooked over a man's shoulders wearing nothing, his hands gripping her ankles as he drives into her,\n\nbreathless smile, cheeks flushed pink, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-018",
        "title": "뮤즈 린 18 · 책상 정상위 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "정상위",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a bright fashion studio,\n\nshe lies back on the desk wearing nothing, a man standing between her legs, his hands holding her thighs apart as he thrusts into her,\n\narched back, eyes closed, lips parted in a moan, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-019",
        "title": "뮤즈 린 19 · 카펫 정상위 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "정상위",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a quiet office after hours,\n\nshe lies on the thick carpet wearing nothing while a man settles between her legs, his weight pressing her into the floor as their hips meet,\n\nsultry half-lidded gaze and soft parted lips, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-020",
        "title": "뮤즈 린 20 · 침대 이불 정상위 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "정상위",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a steamy bathroom,\n\nshe lies half-buried in the tangled sheets wearing nothing while a man moves over her, one hand tangled in her hair, his hips working in a steady rhythm,\n\nflushed cheeks, half-closed eyes and a soft gasp, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-021",
        "title": "뮤즈 린 21 · 창가 정상위 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "정상위",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a kitchen counter at night,\n\nshe lies on the window seat wearing nothing while a man kneels over her, the night sky behind them, his hands framing her face as he pushes into her,\n\na lazy sunlit smile with half-lidded eyes, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-022",
        "title": "뮤즈 린 22 · 침대 느린 정상위 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "정상위",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a rooftop under the night sky,\n\nshe lies on her back wearing nothing, a man moving over her in slow deep strokes, her hands sliding down his back as she lifts her hips to meet him,\n\neyes squeezed shut, mouth open in a silent moan, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-023",
        "title": "뮤즈 린 23 · 소파 팔걸이 정상위 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "정상위",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a library corner,\n\nshe lies across the sofa arm wearing nothing while a man stands between her legs, his hands on her waist as he thrusts into her,\n\nteasing smile, tongue touching her lower lip, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-024",
        "title": "뮤즈 린 24 · 펜트하우스 정상위 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "정상위",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a dressing room mirror,\n\nshe lies on the penthouse bed wearing nothing while a man moves over her, the city lights glowing behind the glass wall as she arches beneath him,\n\noverwhelmed expression, head thrown back, mouth open, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-025",
        "title": "뮤즈 린 25 · 테라스 정상위 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "정상위",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a beach house bedroom,\n\nshe lies on the terrace daybed wearing nothing while a man kneels between her legs, warm dusk air on her bare skin as he pushes into her,\n\ncool annoyed blush with half-lidded eyes, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-026",
        "title": "뮤즈 린 26 · 침대 정상위 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "정상위",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a penthouse living room,\n\nshe lies on her back on the bed wearing nothing while a man in a dark shirt kneels between her legs, his hands holding her hips as he pushes into her in a slow deep rhythm, her legs wrapped around his waist,\n\ndazed pleasure, unfocused eyes and parted lips, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-027",
        "title": "뮤즈 린 27 · 호텔 정상위 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "정상위",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a sauna room,\n\nshe lies on the hotel bed wearing nothing while a man leans over her, one arm braced beside her head, his hips moving against hers as she arches her back and clutches his shoulders,\n\nbreathless smile, cheeks flushed pink, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-028",
        "title": "뮤즈 린 28 · 소파 정상위 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "정상위",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a garden terrace at dusk,\n\nshe lies back on the sofa wearing nothing while a man kneels between her thighs, his hands pinning her wrists to the cushions as he thrusts into her,\n\narched back, eyes closed, lips parted in a moan, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-029",
        "title": "뮤즈 린 29 · 기승위 역방향 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "기승위",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a photography studio,\n\nshe rides a man lying on the bed facing away from him wearing nothing, her hands on his shins, her hips moving in a slow steady rhythm,\n\nsultry half-lidded gaze and soft parted lips, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-030",
        "title": "뮤즈 린 30 · 기승위 욕조 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "기승위",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a warm living room,\n\nshe straddles a man reclining in the bath wearing nothing, water splashing around them, her hands on his shoulders as she rides him,\n\nflushed cheeks, half-closed eyes and a soft gasp, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-031",
        "title": "뮤즈 린 31 · 기승위 바닥 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "기승위",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a dim hotel bedroom,\n\nshe rides a man lying on the rug wearing nothing, her hair falling forward over her shoulders, her hips rolling as she leans down to kiss him,\n\na lazy sunlit smile with half-lidded eyes, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-032",
        "title": "뮤즈 린 32 · 기승위 침대 머리 젖힘 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "기승위",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a sunlit bedroom,\n\nshe rides a man on the bed wearing nothing, her head thrown back, her hands tangled in her own hair as her hips move in a fast rhythm,\n\neyes squeezed shut, mouth open in a silent moan, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-033",
        "title": "뮤즈 린 33 · 기승위 소파 팔걸이 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "기승위",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a candlelit suite,\n\nshe straddles a man on the sofa wearing nothing, one hand on the armrest for balance, her hips grinding slowly against him,\n\nteasing smile, tongue touching her lower lip, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-034",
        "title": "뮤즈 린 34 · 기승위 창가 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "기승위",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a bright fashion studio,\n\nshe rides a man seated on the window seat wearing nothing, the city lights behind her, her hands pressed to the glass as she moves,\n\noverwhelmed expression, head thrown back, mouth open, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-035",
        "title": "뮤즈 린 35 · 기승위 느린 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "기승위",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a quiet office after hours,\n\nshe rides a man lying on the bed wearing nothing, moving in slow deep circles, her hands sliding down her own stomach,\n\ncool annoyed blush with half-lidded eyes, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-036",
        "title": "뮤즈 린 36 · 기승위 카운터 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "기승위",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a steamy bathroom,\n\nshe rides a man seated on the kitchen counter wearing nothing, her hands on his shoulders, her hips rolling as the counter shakes beneath them,\n\ndazed pleasure, unfocused eyes and parted lips, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-037",
        "title": "뮤즈 린 37 · 기승위 의자 뒤 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "기승위",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a kitchen counter at night,\n\nshe rides a man seated in the armchair wearing nothing, her back to his chest, his hands on her waist guiding her hips,\n\nbreathless smile, cheeks flushed pink, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-038",
        "title": "뮤즈 린 38 · 기승위 침대 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "기승위",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a rooftop under the night sky,\n\nshe rides on top of a man lying on the bed wearing nothing, her hands braced on his chest, her hips rolling in slow circles as she takes him deep,\n\narched back, eyes closed, lips parted in a moan, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-039",
        "title": "뮤즈 린 39 · 기승위 소파 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "기승위",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a library corner,\n\nshe straddles a man seated on the sofa wearing nothing, her knees on either side of his hips, her hands gripping the backrest as she bounces gently,\n\nsultry half-lidded gaze and soft parted lips, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-040",
        "title": "뮤즈 린 40 · 기승위 의자 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "기승위",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a dressing room mirror,\n\nshe rides a man seated on the wooden chair wearing nothing, her arms around his neck, her hips grinding against him,\n\nflushed cheeks, half-closed eyes and a soft gasp, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-041",
        "title": "뮤즈 린 41 · 후배위 벽 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "후배위",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a beach house bedroom,\n\nshe stands bent over against the wall wearing nothing, her palms flat on the plaster, a man behind her with one hand on her hip as he thrusts into her,\n\na lazy sunlit smile with half-lidded eyes, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-042",
        "title": "뮤즈 린 42 · 후배위 욕실 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "후배위",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a penthouse living room,\n\nshe kneels on the bathroom tiles wearing nothing, hands braced on the tub edge, a man kneeling behind her as he moves in a steady rhythm,\n\neyes squeezed shut, mouth open in a silent moan, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-043",
        "title": "뮤즈 린 43 · 후배위 침대 머리 숙임 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "후배위",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a sauna room,\n\nshe kneels on the bed wearing nothing, her upper body pressed flat to the mattress, a man behind her gripping her hips as he drives deep,\n\nteasing smile, tongue touching her lower lip, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-044",
        "title": "뮤즈 린 44 · 후배위 거울 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "후배위",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a garden terrace at dusk,\n\nshe kneels before the tall mirror wearing nothing, a man behind her, their reflections caught in the glass as he thrusts into her from behind,\n\noverwhelmed expression, head thrown back, mouth open, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-045",
        "title": "뮤즈 린 45 · 후배위 소파 등받이 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "후배위",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a photography studio,\n\nshe leans over the sofa back wearing nothing, a man standing behind her, his hands holding her waist as he pushes into her,\n\ncool annoyed blush with half-lidded eyes, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-046",
        "title": "뮤즈 린 46 · 후배위 바닥 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "후배위",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a warm living room,\n\nshe kneels on the rug wearing nothing, a man kneeling behind her, one hand on her lower back as he moves against her,\n\ndazed pleasure, unfocused eyes and parted lips, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-047",
        "title": "뮤즈 린 47 · 후배위 창가 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "후배위",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a dim hotel bedroom,\n\nshe bends over the window sill wearing nothing, a man behind her, the night city behind them as he thrusts into her,\n\nbreathless smile, cheeks flushed pink, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-048",
        "title": "뮤즈 린 48 · 후배위 카운터 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "후배위",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a sunlit bedroom,\n\nshe bends over the kitchen counter wearing nothing, a man behind her, her hands gripping the counter edge as he thrusts into her,\n\narched back, eyes closed, lips parted in a moan, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-049",
        "title": "뮤즈 린 49 · 후배위 침대 모서리 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "후배위",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a candlelit suite,\n\nshe kneels at the edge of the bed wearing nothing, her upper body hanging over the side, a man standing behind her holding her hips,\n\nsultry half-lidded gaze and soft parted lips, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-050",
        "title": "뮤즈 린 50 · 후배위 침대 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "후배위",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a bright fashion studio,\n\nshe kneels on all fours on the bed wearing nothing, a man kneeling behind her, his hands gripping her hips as he thrusts into her from behind,\n\nflushed cheeks, half-closed eyes and a soft gasp, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-051",
        "title": "뮤즈 린 51 · 후배위 소파 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "후배위",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a quiet office after hours,\n\nshe kneels on the sofa wearing nothing, elbows on the backrest, a man standing behind her, his hands on her waist as he drives into her,\n\na lazy sunlit smile with half-lidded eyes, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-052",
        "title": "뮤즈 린 52 · 후배위 책상 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "후배위",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a steamy bathroom,\n\nshe bends over the desk wearing nothing, her hands flat on its surface, a man behind her holding her hips as he pushes into her,\n\neyes squeezed shut, mouth open in a silent moan, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-053",
        "title": "뮤즈 린 53 · 서서 거울 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "서서 하는 상황",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a kitchen counter at night,\n\nshe stands before the mirror wearing nothing, a man behind her with his hands on her hips, their reflections meeting as he thrusts into her,\n\nteasing smile, tongue touching her lower lip, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-054",
        "title": "뮤즈 린 54 · 서서 샤워 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "서서 하는 상황",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a rooftop under the night sky,\n\nshe stands under the shower wearing nothing, a man pressed against her back, water running down their bodies as he moves behind her,\n\noverwhelmed expression, head thrown back, mouth open, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-055",
        "title": "뮤즈 린 55 · 서서 문 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "서서 하는 상황",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a library corner,\n\nshe stands with her back to the door wearing nothing, a man pinning her there, his hands on her wrists above her head as he pushes into her,\n\ncool annoyed blush with half-lidded eyes, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-056",
        "title": "뮤즈 린 56 · 서서 침대 모서리 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "서서 하는 상황",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a dressing room mirror,\n\nshe stands at the bed's edge wearing nothing, bent forward with her hands on the mattress, a man behind her holding her hips,\n\ndazed pleasure, unfocused eyes and parted lips, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-057",
        "title": "뮤즈 린 57 · 서서 주방 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "서서 하는 상황",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a beach house bedroom,\n\nshe stands at the kitchen counter wearing nothing, a man behind her, her hands gripping the counter edge as he thrusts into her from behind,\n\nbreathless smile, cheeks flushed pink, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-058",
        "title": "뮤즈 린 58 · 서서 발코니 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "서서 하는 상황",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a penthouse living room,\n\nshe stands on the balcony wearing nothing, the night air on her bare skin, a man behind her with his arms around her waist as he moves against her,\n\narched back, eyes closed, lips parted in a moan, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-059",
        "title": "뮤즈 린 59 · 서서 엘리베이터 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "서서 하는 상황",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a sauna room,\n\nshe stands in the elevator wearing nothing, a man pressing her against the mirrored wall, his hands on her hips as he pushes into her,\n\nsultry half-lidded gaze and soft parted lips, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-060",
        "title": "뮤즈 린 60 · 서서 복도 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "서서 하는 상황",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a garden terrace at dusk,\n\nshe stands in the dim hallway wearing nothing, a man pressing her against the wall, one hand over her mouth as he pushes into her,\n\nflushed cheeks, half-closed eyes and a soft gasp, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-061",
        "title": "뮤즈 린 61 · 침대 옆 자세 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "스푼·옆 자세",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a photography studio,\n\nshe lies on her side with her back to a man wearing nothing, his chest pressed to her back, his hips moving in slow deep strokes,\n\na lazy sunlit smile with half-lidded eyes, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-062",
        "title": "뮤즈 린 62 · 욕조 옆 자세 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "스푼·옆 자세",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a warm living room,\n\nshe lies on her side in the wide bath wearing nothing, a man behind her in the water, his arm around her waist as he moves against her,\n\neyes squeezed shut, mouth open in a silent moan, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-063",
        "title": "뮤즈 린 63 · 침대 다리 걸친 옆 자세 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "스푼·옆 자세",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a dim hotel bedroom,\n\nshe lies on her side wearing nothing, her top leg draped over a man's waist, his hand on her ankle as he moves against her,\n\nteasing smile, tongue touching her lower lip, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-064",
        "title": "뮤즈 린 64 · 스푼 자세 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "스푼·옆 자세",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a sunlit bedroom,\n\nshe lies on her side on the bed wearing nothing, a man spooned behind her, his arm draped over her waist as he pushes into her in slow strokes,\n\noverwhelmed expression, head thrown back, mouth open, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-065",
        "title": "뮤즈 린 65 · 옆으로 누운 자세 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "스푼·옆 자세",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a candlelit suite,\n\nshe lies on her side wearing nothing, one leg lifted over a man's hip, his hand holding her thigh as he moves against her,\n\ncool annoyed blush with half-lidded eyes, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-066",
        "title": "뮤즈 린 66 · 소파 스푼 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "스푼·옆 자세",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a bright fashion studio,\n\nshe lies curled on the sofa wearing nothing, a man behind her, his hand sliding over her hip as he pushes into her from behind,\n\ndazed pleasure, unfocused eyes and parted lips, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-067",
        "title": "뮤즈 린 67 · 옆 누운 오랄 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "오랄",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "오랄암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a quiet office after hours,\n\nshe lies on her side on the bed wearing nothing, a man kneeling beside her, her mouth working over him while her free hand strokes his thigh,\n\nbreathless smile, cheeks flushed pink, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-068",
        "title": "뮤즈 린 68 · 무릎 꿇고 뒤에서 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "오랄",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "오랄암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a steamy bathroom,\n\nshe kneels on the bed wearing nothing, a man behind her, his hand in her hair as he guides her head down over him,\n\narched back, eyes closed, lips parted in a moan, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-069",
        "title": "뮤즈 린 69 · 소파 오랄 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "오랄",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "오랄암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a kitchen counter at night,\n\nshe kneels between a seated man's legs on the sofa wearing nothing, her hands on his knees, her mouth moving over him in a slow rhythm,\n\nsultry half-lidded gaze and soft parted lips, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-070",
        "title": "뮤즈 린 70 · 무릎 꿇은 오랄 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "오랄",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "오랄암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a rooftop under the night sky,\n\nshe kneels before a seated man wearing nothing, her hands on his thighs, her mouth taking him in slow deep movements while she looks up at him,\n\nflushed cheeks, half-closed eyes and a soft gasp, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-071",
        "title": "뮤즈 린 71 · 침대 오랄 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "오랄",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "오랄암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a library corner,\n\nshe kneels on the bed wearing nothing, a man lying back before her, her head moving over him in a steady rhythm, one hand gripping the base,\n\na lazy sunlit smile with half-lidded eyes, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-072",
        "title": "뮤즈 린 72 · 서서 오랄 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "오랄",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "오랄암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a dressing room mirror,\n\nshe kneels on the floor wearing nothing, a man standing before her, her hands on his hips as she takes him into her mouth,\n\neyes squeezed shut, mouth open in a silent moan, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-073",
        "title": "뮤즈 린 73 · 남자 둘 침대 동시 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "단체·두 명",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a beach house bedroom,\n\nshe lies on her back wearing nothing while one man pushes into her and another kneels beside her head, her hand wrapping around him as she takes him into her mouth,\n\nteasing smile, tongue touching her lower lip, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-074",
        "title": "뮤즈 린 74 · 남자 둘 거울 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "단체·두 명",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a penthouse living room,\n\nshe stands before the mirror wearing nothing between two men, one behind her holding her hips while the other kisses her throat,\n\noverwhelmed expression, head thrown back, mouth open, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-075",
        "title": "뮤즈 린 75 · 남자 둘 책상 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "단체·두 명",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a sauna room,\n\nshe bends over the desk wearing nothing while one man thrusts into her from behind and another stands before her, her hands gripping the desk edge,\n\ncool annoyed blush with half-lidded eyes, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-076",
        "title": "뮤즈 린 76 · 남자 둘 욕조 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "단체·두 명",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a garden terrace at dusk,\n\nshe reclines in the bath wearing nothing between two men, one kissing her shoulder while the other's hands slide over her body under the water,\n\ndazed pleasure, unfocused eyes and parted lips, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-077",
        "title": "뮤즈 린 77 · 남자 둘 침대 기승위 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "단체·두 명",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a photography studio,\n\nshe rides one man lying on the bed wearing nothing while another kneels behind her, his hands on her waist as he pushes into her from behind,\n\nbreathless smile, cheeks flushed pink, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-078",
        "title": "뮤즈 린 78 · 남자 둘 서서 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "단체·두 명",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a warm living room,\n\nshe stands between two men wearing nothing, one pressed to her front and one to her back, their hands roaming over her bare skin,\n\narched back, eyes closed, lips parted in a moan, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-079",
        "title": "뮤즈 린 79 · 남자 둘 바닥 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "단체·두 명",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a dim hotel bedroom,\n\nshe lies on the rug wearing nothing between two men, one moving over her while the other kneels beside her, her hand stroking him,\n\nsultry half-lidded gaze and soft parted lips, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-080",
        "title": "뮤즈 린 80 · 남자 둘 창가 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "단체·두 명",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a sunlit bedroom,\n\nshe stands at the window wearing nothing between two men, one behind her thrusting into her while the other holds her face and kisses her,\n\nflushed cheeks, half-closed eyes and a soft gasp, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-081",
        "title": "뮤즈 린 81 · 남자 둘 의자 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "단체·두 명",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a candlelit suite,\n\nshe sits on a man's lap on the chair wearing nothing, riding him slowly, while another man kneels before her, his mouth on her breast,\n\na lazy sunlit smile with half-lidded eyes, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-082",
        "title": "뮤즈 린 82 · 남자 둘 침대 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "단체·두 명",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a bright fashion studio,\n\nshe lies on the bed wearing nothing between two men, one kissing her neck while the other moves between her legs, her hands gripping the sheets,\n\neyes squeezed shut, mouth open in a silent moan, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-083",
        "title": "뮤즈 린 83 · 남자 셋 욕실 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "단체·세 명 이상",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a quiet office after hours,\n\nshe kneels on the bathroom tiles wearing nothing among three men, water and steam around them, one behind her while the others crowd close,\n\nteasing smile, tongue touching her lower lip, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-084",
        "title": "뮤즈 린 84 · 남자 셋 침대 동시 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "단체·세 명 이상",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a steamy bathroom,\n\nshe lies on her back wearing nothing while three men take turns, one between her legs, one at her mouth, one caressing her breast,\n\noverwhelmed expression, head thrown back, mouth open, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-085",
        "title": "뮤즈 린 85 · 남자 셋 서서 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "단체·세 명 이상",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a kitchen counter at night,\n\nshe stands against the wall wearing nothing surrounded by three men, one thrusting into her from behind while another kisses her throat,\n\ncool annoyed blush with half-lidded eyes, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-086",
        "title": "뮤즈 린 86 · 남자 셋 파티 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "단체·세 명 이상",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a rooftop under the night sky,\n\nshe lies on the bed in a dim room wearing nothing, three men around her, hands and mouths on her bare skin, her body arching between them,\n\ndazed pleasure, unfocused eyes and parted lips, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-087",
        "title": "뮤즈 린 87 · 남자 셋 거울 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "단체·세 명 이상",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a library corner,\n\nshe kneels before the tall mirror wearing nothing, three men around her, their reflections filling the glass as they move against her,\n\nbreathless smile, cheeks flushed pink, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-088",
        "title": "뮤즈 린 88 · 남자 셋 침대 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "단체·세 명 이상",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a dressing room mirror,\n\nshe lies on the bed wearing nothing surrounded by three men, one moving between her legs, one kissing her chest, one guiding her hand to him,\n\narched back, eyes closed, lips parted in a moan, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-089",
        "title": "뮤즈 린 89 · 남자 셋 소파 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "단체·세 명 이상",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a beach house bedroom,\n\nshe kneels on the sofa wearing nothing among three men, one behind her, one before her mouth, one holding her hand to his chest,\n\nsultry half-lidded gaze and soft parted lips, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-090",
        "title": "뮤즈 린 90 · 남자 셋 호텔 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "단체·세 명 이상",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a penthouse living room,\n\nshe stands in the hotel room wearing nothing surrounded by three men in dark shirts, hands on her bare body from every side, her head thrown back,\n\nflushed cheeks, half-closed eyes and a soft gasp, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-091",
        "title": "뮤즈 린 91 · 욕실 수건 유혹 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "유혹·란제리",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a sauna room,\n\nshe stands in the bathroom wrapped in a towel that has slipped low on her hips, steam around her bare shoulders, one hand holding the towel in place,\n\na lazy sunlit smile with half-lidded eyes, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-092",
        "title": "뮤즈 린 92 · 거울 란제리 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "유혹·란제리",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a garden terrace at dusk,\n\nshe stands before the mirror in a red lace bodysuit, one leg propped on the stool, her hands smoothing the lace over her hips,\n\neyes squeezed shut, mouth open in a silent moan, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-093",
        "title": "뮤즈 린 93 · 소파 비키니 유혹 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "유혹·란제리",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a photography studio,\n\nshe reclines on the poolside lounger in a glossy black strappy bikini, one string untied and draped down her arm, water droplets on her waist,\n\nteasing smile, tongue touching her lower lip, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-094",
        "title": "뮤즈 린 94 · 침실 슬립 유혹 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "유혹·란제리",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a warm living room,\n\nshe sits on the edge of the bed in a thin silk slip dress, the strap fallen off one shoulder, her legs crossed as she leans toward the camera,\n\noverwhelmed expression, head thrown back, mouth open, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-095",
        "title": "뮤즈 린 95 · 주방 앞치마 유혹 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "유혹·란제리",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a dim hotel bedroom,\n\nshe stands in the kitchen wearing only an apron over bare skin, the ties loose at her back, one hand holding a coffee cup as she looks over her shoulder,\n\ncool annoyed blush with half-lidded eyes, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-096",
        "title": "뮤즈 린 96 · 드레스 흘러내림 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "유혹·란제리",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a sunlit bedroom,\n\nshe stands in the hallway in a silk evening dress slipping off one shoulder, the fabric pooling at her waist, her hand holding the bodice to her chest,\n\ndazed pleasure, unfocused eyes and parted lips, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-097",
        "title": "뮤즈 린 97 · 침대 시트 유혹 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "유혹·란제리",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a candlelit suite,\n\nshe lies on the bed wrapped only in the white sheet, the fabric slipping from one shoulder, her bare leg stretched out across the mattress,\n\nbreathless smile, cheeks flushed pink, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-098",
        "title": "뮤즈 린 98 · 욕조 거품 유혹 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "유혹·란제리",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a bright fashion studio,\n\nshe sits in the bath covered in foam wearing nothing beneath it, bubbles clinging to her shoulders, one hand trailing through the water,\n\narched back, eyes closed, lips parted in a moan, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-099",
        "title": "뮤즈 린 99 · 발코니 란제리 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "유혹·란제리",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a quiet office after hours,\n\nshe stands on the balcony at dusk in a sheer black lace set, the night breeze moving the fabric, one hand on the railing as she looks over her shoulder,\n\nsultry half-lidded gaze and soft parted lips, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-100",
        "title": "뮤즈 린 100 · 란제리 유혹 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "유혹·란제리",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a steamy bathroom,\n\nshe leans against the doorframe in a black lace bra and matching briefs, one strap slipped off her shoulder, her fingers toying with the clasp as she looks back at the camera,\n\nflushed cheeks, half-closed eyes and a soft gasp, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T001",
        "title": "뮤즈 린 T01 · 타월로 가린 채 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a quiet office after hours,\n\nshe stands in the bathroom wrapped in a white towel that has slipped low on her hips, steam around her bare shoulders, one hand holding the towel in place as she looks over her shoulder,\n\ncool annoyed blush with half-lidded eyes, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T002",
        "title": "뮤즈 린 T02 · 욕실 타월 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a steamy bathroom,\n\nshe steps out of the shower wrapped in a towel, water droplets on her collarbone, the towel clinging to her damp skin as she reaches for the mirror,\n\nbreathless smile, cheeks flushed pink, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T003",
        "title": "뮤즈 린 T03 · 타월 흘러내림 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a kitchen counter at night,\n\nshe sits on the edge of the bed wrapped in a towel, the knot loosening at her chest, one hand pressed to the fabric as she leans toward the camera,\n\nplayful wink, one finger pressed to her lips, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T004",
        "title": "뮤즈 린 T04 · 수건 한 장 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a rooftop under the night sky,\n\nshe stands in the hallway holding a single towel across her front, her bare shoulders and legs showing, a teasing smile on her lips,\n\nshy smile, eyes glancing sideways, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T005",
        "title": "뮤즈 린 T05 · 타월과 거울 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a library corner,\n\nshe stands before the tall mirror wrapped in a towel, the fabric slipping from one shoulder, her reflection meeting her own gaze,\n\nsultry half-lidded gaze and soft parted lips, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T006",
        "title": "뮤즈 린 T06 · 시트에 감긴 채 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a dressing room mirror,\n\nshe lies on the bed wrapped only in a white sheet, the fabric slipping from one shoulder, her bare leg stretched out across the mattress,\n\nflushed cheeks, half-closed eyes and a soft smile, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T007",
        "title": "뮤즈 린 T07 · 시트 흘러내림 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a beach house bedroom,\n\nshe sits up in bed with the sheet pooled at her waist, one arm crossed over her chest, morning light on her bare shoulders,\n\na lazy sunlit smile with half-lidded eyes, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T008",
        "title": "뮤즈 린 T08 · 침대 시트 유혹 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a penthouse living room,\n\nshe reclines on the rumpled bed with the sheet draped low across her hips, one hand trailing over the fabric as she arches her back,\n\nteasing smile, tongue touching her lower lip, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T009",
        "title": "뮤즈 린 T09 · 시트와 베개 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a sauna room,\n\nshe lies among the pillows with a thin sheet barely covering her, her hair spread across the pillow as she looks up at the camera,\n\ncool annoyed blush with half-lidded eyes, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T010",
        "title": "뮤즈 린 T10 · 이불 속 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a garden terrace at dusk,\n\nshe peeks out from under the duvet with only her bare shoulders and collarbone showing, a sleepy smile on her face,\n\nbreathless smile, cheeks flushed pink, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T011",
        "title": "뮤즈 린 T11 · 젖은 셔츠 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a photography studio,\n\nshe stands in the rain wearing a soaked white shirt hanging open over a black satin bra, water dripping down her collarbone, one hand wringing the shirt hem,\n\nplayful wink, one finger pressed to her lips, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T012",
        "title": "뮤즈 린 T12 · 젖은 셔츠 실내 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a warm living room,\n\nshe stands in the kitchen in a wet white shirt clinging to her skin, a black bra showing through the damp fabric, one hand pushing her wet hair back,\n\nshy smile, eyes glancing sideways, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T013",
        "title": "뮤즈 린 T13 · 셔츠 단추 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a dim hotel bedroom,\n\nshe stands by the window in an oversized white shirt with the top buttons undone, the fabric slipping off one shoulder as she looks back,\n\nsultry half-lidded gaze and soft parted lips, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T014",
        "title": "뮤즈 린 T14 · 흰 셔츠와 속옷 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a sunlit bedroom,\n\nshe sits on the desk in a loose white shirt and black briefs, her long legs crossed, one hand toying with the shirt hem,\n\nflushed cheeks, half-closed eyes and a soft smile, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T015",
        "title": "뮤즈 린 T15 · 슬립 드레스 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a candlelit suite,\n\nshe sits on the edge of the bed in a thin silk slip dress, the strap fallen off one shoulder, her legs crossed as she leans toward the camera,\n\na lazy sunlit smile with half-lidded eyes, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T016",
        "title": "뮤즈 린 T16 · 실크 슬립 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a bright fashion studio,\n\nshe stands in the doorway in a champagne silk slip, the fabric catching the lamplight, one hand holding the hem as it brushes her thighs,\n\nteasing smile, tongue touching her lower lip, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T017",
        "title": "뮤즈 린 T17 · 슬립과 가운 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a quiet office after hours,\n\nshe stands in the bedroom in a silk slip with a sheer robe slipping off her shoulders, her hands holding the robe closed at her waist,\n\ncool annoyed blush with half-lidded eyes, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T018",
        "title": "뮤즈 린 T18 · 새틴 슬립 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a steamy bathroom,\n\nshe reclines on the sofa in a dark red satin slip, the hem ridden up her thighs, one hand sliding down her stomach,\n\nbreathless smile, cheeks flushed pink, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T019",
        "title": "뮤즈 린 T19 · 란제리 유혹 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a kitchen counter at night,\n\nshe leans against the doorframe in a black lace bra and matching briefs, one strap slipped off her shoulder, her fingers toying with the clasp as she looks back at the camera,\n\nplayful wink, one finger pressed to her lips, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T020",
        "title": "뮤즈 린 T20 · 침대 란제리 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a rooftop under the night sky,\n\nshe lies on the bed in a sheer black babydoll, the hem ridden up her thighs, one hand sliding down her stomach as she arches her back,\n\nshy smile, eyes glancing sideways, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T021",
        "title": "뮤즈 린 T21 · 거울 란제리 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a library corner,\n\nshe stands before the mirror in a red lace bodysuit, one leg propped on the stool, her hands smoothing the lace over her hips,\n\nsultry half-lidded gaze and soft parted lips, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T022",
        "title": "뮤즈 린 T22 · 검은 레이스 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a dressing room mirror,\n\nshe sits on the armchair in a black lace set, one knee drawn up, her fingers tracing the lace edge as she meets the camera with a teasing gaze,\n\nflushed cheeks, half-closed eyes and a soft smile, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T023",
        "title": "뮤즈 린 T23 · 흰 레이스 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a beach house bedroom,\n\nshe stands by the window in a white lace bra and briefs, sunlight through the curtains striping her skin, one hand on the window frame,\n\na lazy sunlit smile with half-lidded eyes, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T024",
        "title": "뮤즈 린 T24 · 레드 란제리 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a penthouse living room,\n\nshe kneels on the bed in a deep red lace set, her hair falling over one shoulder, both hands braced on the mattress as she leans forward,\n\nteasing smile, tongue touching her lower lip, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T025",
        "title": "뮤즈 린 T25 · 비키니 유혹 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a sauna room,\n\nshe reclines on the poolside lounger in a glossy black strappy bikini, one string untied and draped down her arm, water droplets on her waist,\n\ncool annoyed blush with half-lidded eyes, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T026",
        "title": "뮤즈 린 T26 · 해변 비키니 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a garden terrace at dusk,\n\nshe stands on the beach in a red bikini top and white shirt hanging open, sand on her bare legs, the sea breeze moving her hair,\n\nbreathless smile, cheeks flushed pink, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T027",
        "title": "뮤즈 린 T27 · 수영장 비키니 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a photography studio,\n\nshe sits at the pool edge in a blue bikini, her legs in the water, droplets running down her shoulders as she pushes her wet hair back,\n\nplayful wink, one finger pressed to her lips, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T028",
        "title": "뮤즈 린 T28 · 비키니와 타월 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a warm living room,\n\nshe stands by the pool wrapped in a towel over her bikini, the towel slipping from one shoulder, a playful smile on her face,\n\nshy smile, eyes glancing sideways, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T029",
        "title": "뮤즈 린 T29 · 가운 흘러내림 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a dim hotel bedroom,\n\nshe stands in the bedroom in a silk robe slipping off one shoulder, the sash loose at her waist, one hand holding the robe closed,\n\nsultry half-lidded gaze and soft parted lips, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T030",
        "title": "뮤즈 린 T30 · 목욕 가운 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a sunlit bedroom,\n\nshe steps out of the bathroom in a fluffy white bathrobe, the belt tied loosely, steam curling around her bare legs,\n\nflushed cheeks, half-closed eyes and a soft smile, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T031",
        "title": "뮤즈 린 T31 · 새틴 가운 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a candlelit suite,\n\nshe sits on the vanity stool in a dark satin robe, the fabric parted at her knee, one hand holding a hairbrush,\n\na lazy sunlit smile with half-lidded eyes, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T032",
        "title": "뮤즈 린 T32 · 가운과 거울 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a bright fashion studio,\n\nshe stands before the mirror in a sheer robe over a lace set, the robe sliding down her arms as she watches her reflection,\n\nteasing smile, tongue touching her lower lip, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T033",
        "title": "뮤즈 린 T33 · 앞치마만 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a quiet office after hours,\n\nshe stands in the kitchen wearing only an apron over bare skin, the ties loose at her back, one hand holding a coffee cup as she looks over her shoulder,\n\ncool annoyed blush with half-lidded eyes, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T034",
        "title": "뮤즈 린 T34 · 에이프런 유혹 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a steamy bathroom,\n\nshe leans on the kitchen counter in a white apron, the back ties undone, her bare shoulder showing as she glances back with a smile,\n\nbreathless smile, cheeks flushed pink, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T035",
        "title": "뮤즈 린 T35 · 거품 목욕 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a kitchen counter at night,\n\nshe sits in the bath covered in foam, bubbles clinging to her shoulders, one hand trailing through the water as she leans back,\n\nplayful wink, one finger pressed to her lips, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T036",
        "title": "뮤즈 린 T36 · 거품과 어깨 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a rooftop under the night sky,\n\nshe sinks into the bubble bath with only her bare shoulders and collarbone above the foam, her hair pinned up, eyes closed in a soft smile,\n\nshy smile, eyes glancing sideways, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T037",
        "title": "뮤즈 린 T37 · 욕조 거품 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a library corner,\n\nshe reclines in the wide bath with foam piled around her, one arm draped over the rim, water droplets on her bare shoulder,\n\nsultry half-lidded gaze and soft parted lips, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T038",
        "title": "뮤즈 린 T38 · 긴 머리로 가림 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a dressing room mirror,\n\nshe stands in the studio with her long hair draped forward over her chest, her bare shoulders showing, one hand brushing the hair aside,\n\nflushed cheeks, half-closed eyes and a soft smile, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T039",
        "title": "뮤즈 린 T39 · 손으로 가림 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a beach house bedroom,\n\nshe sits on the bed with her forearms crossed over her chest, her bare shoulders and legs showing, a shy smile on her flushed face,\n\na lazy sunlit smile with half-lidded eyes, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T040",
        "title": "뮤즈 린 T40 · 팔로 가린 채 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a penthouse living room,\n\nshe stands in the doorway with one arm across her chest, her bare skin glowing in the lamplight, her other hand on the doorframe,\n\nteasing smile, tongue touching her lower lip, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T041",
        "title": "뮤즈 린 T41 · 머리카락 커튼 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a sauna room,\n\nshe kneels on the bed with her hair falling like a curtain over her shoulders, her bare back to the camera, looking over her shoulder,\n\ncool annoyed blush with half-lidded eyes, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T042",
        "title": "뮤즈 린 T42 · 시스루 블라우스 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a garden terrace at dusk,\n\nshe stands in the studio in a sheer white blouse over a black bra, the fabric catching the light, one hand adjusting the collar,\n\nbreathless smile, cheeks flushed pink, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T043",
        "title": "뮤즈 린 T43 · 시스루 가운 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a photography studio,\n\nshe stands by the window in a sheer robe, the morning light glowing through the fabric, her silhouette soft behind the sheer layer,\n\nplayful wink, one finger pressed to her lips, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T044",
        "title": "뮤즈 린 T44 · 얇은 니트 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a warm living room,\n\nshe sits on the sofa in an oversized thin knit sweater slipping off one shoulder, her bare legs tucked beneath her, a sleepy smile on her face,\n\nshy smile, eyes glancing sideways, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T045",
        "title": "뮤즈 린 T45 · 오버사이즈 스웨터 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a dim hotel bedroom,\n\nshe stands in the kitchen in an oversized grey sweater that falls to mid-thigh, one shoulder bare, a coffee cup in both hands,\n\nsultry half-lidded gaze and soft parted lips, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T046",
        "title": "뮤즈 린 T46 · 니트와 속옷 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a sunlit bedroom,\n\nshe lies on the bed in a loose knit sweater and black briefs, the sweater ridden up her waist, one hand in her hair,\n\nflushed cheeks, half-closed eyes and a soft smile, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T047",
        "title": "뮤즈 린 T47 · 커튼 사이 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a candlelit suite,\n\nshe peeks through the sheer curtains in a lace bra, the fabric glowing around her, one hand parting the curtain,\n\na lazy sunlit smile with half-lidded eyes, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T048",
        "title": "뮤즈 린 T48 · 책으로 가림 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a bright fashion studio,\n\nshe sits in the library chair holding an open book across her lap, her bare shoulders showing above a silk slip, a quiet smile on her face,\n\nteasing smile, tongue touching her lower lip, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T049",
        "title": "뮤즈 린 T49 · 드레스 흘러내림 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a quiet office after hours,\n\nshe stands in the hallway in a silk evening dress slipping off one shoulder, the fabric pooling at her waist, her hand holding the bodice to her chest,\n\ncool annoyed blush with half-lidded eyes, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-RIN-T050",
        "title": "뮤즈 린 T50 · 발코니 란제리 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "RIN",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA mid-20s athletic adult woman with layered deep crimson hair, dense straight bangs, sharp golden eyes, delicate silver earrings, clear warm skin with a soft matte finish, athletic hourglass figure, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a steamy bathroom,\n\nshe stands on the balcony at dusk in a sheer black lace set, the night breeze moving the fabric, one hand on the railing as she looks over her shoulder,\n\nbreathless smile, cheeks flushed pink, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      }
    ],
    "sena": [
      {
        "id": "MU-SENA-001",
        "title": "뮤즈 세나 01 · 바닥 자위 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a steamy bathroom,\n\nshe lies on the thick rug wearing nothing, one arm thrown over her eyes, her free hand moving steadily while her hips lift off the floor,\n\noverwhelmed expression, head thrown back, mouth open, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-002",
        "title": "뮤즈 세나 02 · 침대 엎드린 자위 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a kitchen counter at night,\n\nshe lies face down on the bed wearing nothing, a pillow clutched to her chest, her hips grinding slowly against the mattress edge,\n\ncool annoyed blush with half-lidded eyes, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-003",
        "title": "뮤즈 세나 03 · 드레싱룸 자위 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a rooftop under the night sky,\n\nshe sits before the vanity mirror wearing nothing but sheer stockings, one leg propped on the stool, her fingers moving while she watches herself in the glass,\n\ndazed pleasure, unfocused eyes and parted lips, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-004",
        "title": "뮤즈 세나 04 · 수건 자위 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a library corner,\n\nshe sits on the bed wrapped only in a loose towel that has slipped open, one hand holding the towel to her chest while the other moves beneath it,\n\nbreathless smile, cheeks flushed pink, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-005",
        "title": "뮤즈 세나 05 · 베개 자위 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a dressing room mirror,\n\nshe lies on her stomach hugging a pillow wearing nothing, her hips pressing and rocking against the pillow in a slow rhythm,\n\narched back, eyes closed, lips parted in a moan, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-006",
        "title": "뮤즈 세나 06 · 욕실 거울 자위 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a beach house bedroom,\n\nshe leans against the bathroom sink wearing nothing, steam fogging the mirror, one hand gripping the counter while the other moves between her legs,\n\nsultry half-lidded gaze and soft parted lips, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-007",
        "title": "뮤즈 세나 07 · 침대 옆 자위 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a penthouse living room,\n\nshe kneels beside the bed wearing nothing, elbows on the mattress, one hand moving between her thighs while her forehead rests on her folded arms,\n\nflushed cheeks, half-closed eyes and a soft gasp, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-008",
        "title": "뮤즈 세나 08 · 소파 등받이 자위 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a sauna room,\n\nshe kneels on the sofa wearing nothing, facing the backrest, her hands gripping it while her hips rock against the cushion edge,\n\na lazy sunlit smile with half-lidded eyes, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-009",
        "title": "뮤즈 세나 09 · 창문 자위 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a garden terrace at dusk,\n\nshe stands at the open window wearing nothing, the night air on her bare skin, one hand on the frame while the other moves slowly,\n\neyes squeezed shut, mouth open in a silent moan, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-010",
        "title": "뮤즈 세나 10 · 책상 자위 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a photography studio,\n\nshe sits on the edge of the desk wearing nothing, legs dangling, one hand braced behind her while the other moves in a steady rhythm,\n\nteasing smile, tongue touching her lower lip, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-011",
        "title": "뮤즈 세나 11 · 차 안 자위 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a warm living room,\n\nshe sits in the back seat of the parked car wearing nothing, the windows fogged, one hand on the seat while the other moves between her thighs,\n\noverwhelmed expression, head thrown back, mouth open, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-012",
        "title": "뮤즈 세나 12 · 사우나 자위 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a dim hotel bedroom,\n\nshe sits on the wooden sauna bench wearing nothing, heat shimmering around her bare skin, one hand gripping the bench edge while the other moves slowly,\n\ncool annoyed blush with half-lidded eyes, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-013",
        "title": "뮤즈 세나 13 · 테라스 자위 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a sunlit bedroom,\n\nshe reclines on the terrace lounger wearing nothing, the dusk sky above her, one hand shading her eyes while the other moves between her legs,\n\ndazed pleasure, unfocused eyes and parted lips, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-014",
        "title": "뮤즈 세나 14 · 거울 앞 자기만족 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a candlelit suite,\n\nshe stands before the tall mirror wearing nothing, one hand sliding down her own stomach while the other cups her breast, her hips rocking slowly against her own touch,\n\nbreathless smile, cheeks flushed pink, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-015",
        "title": "뮤즈 세나 15 · 샤워 자위 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a bright fashion studio,\n\nshe stands under the running shower wearing nothing, water streaming down her bare body, one hand braced on the wet tiles while the other moves between her thighs, her head tilted back under the spray,\n\narched back, eyes closed, lips parted in a moan, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-016",
        "title": "뮤즈 세나 16 · 침대 위 자위 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a quiet office after hours,\n\nshe lies on her back on the rumpled bed wearing nothing, knees drawn up and falling open, one hand teasing her own breast while the other moves in a slow steady rhythm between her legs,\n\nsultry half-lidded gaze and soft parted lips, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-017",
        "title": "뮤즈 세나 17 · 소파 위 자위 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a steamy bathroom,\n\nshe reclines on the leather sofa wearing nothing, one leg hooked over the armrest, her fingers moving in slow circles while her other hand grips the cushion,\n\nflushed cheeks, half-closed eyes and a soft gasp, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-018",
        "title": "뮤즈 세나 18 · 욕조 자위 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a kitchen counter at night,\n\nshe sinks into the warm bath wearing nothing, steam rising around her bare shoulders, one hand sliding under the water while her head rests back on the rim,\n\na lazy sunlit smile with half-lidded eyes, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-019",
        "title": "뮤즈 세나 19 · 창가 자위 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a rooftop under the night sky,\n\nshe kneels on the window seat wearing nothing, the city lights behind her, one hand pressed to the cold glass while the other moves between her thighs,\n\neyes squeezed shut, mouth open in a silent moan, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-020",
        "title": "뮤즈 세나 20 · 의자 자위 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "혼자 하는 상황",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a library corner,\n\nshe sits astride the wooden chair wearing nothing, facing its back, her hands gripping the top rail as her hips roll in slow circles,\n\nteasing smile, tongue touching her lower lip, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-021",
        "title": "뮤즈 세나 21 · 카펫 정상위 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "정상위",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a dressing room mirror,\n\nshe lies on the thick carpet wearing nothing while a man settles between her legs, his weight pressing her into the floor as their hips meet,\n\noverwhelmed expression, head thrown back, mouth open, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-022",
        "title": "뮤즈 세나 22 · 침대 이불 정상위 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "정상위",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a beach house bedroom,\n\nshe lies half-buried in the tangled sheets wearing nothing while a man moves over her, one hand tangled in her hair, his hips working in a steady rhythm,\n\ncool annoyed blush with half-lidded eyes, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-023",
        "title": "뮤즈 세나 23 · 창가 정상위 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "정상위",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a penthouse living room,\n\nshe lies on the window seat wearing nothing while a man kneels over her, the night sky behind them, his hands framing her face as he pushes into her,\n\ndazed pleasure, unfocused eyes and parted lips, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-024",
        "title": "뮤즈 세나 24 · 침대 느린 정상위 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "정상위",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a sauna room,\n\nshe lies on her back wearing nothing, a man moving over her in slow deep strokes, her hands sliding down his back as she lifts her hips to meet him,\n\nbreathless smile, cheeks flushed pink, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-025",
        "title": "뮤즈 세나 25 · 소파 팔걸이 정상위 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "정상위",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a garden terrace at dusk,\n\nshe lies across the sofa arm wearing nothing while a man stands between her legs, his hands on her waist as he thrusts into her,\n\narched back, eyes closed, lips parted in a moan, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-026",
        "title": "뮤즈 세나 26 · 펜트하우스 정상위 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "정상위",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a photography studio,\n\nshe lies on the penthouse bed wearing nothing while a man moves over her, the city lights glowing behind the glass wall as she arches beneath him,\n\nsultry half-lidded gaze and soft parted lips, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-027",
        "title": "뮤즈 세나 27 · 테라스 정상위 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "정상위",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a warm living room,\n\nshe lies on the terrace daybed wearing nothing while a man kneels between her legs, warm dusk air on her bare skin as he pushes into her,\n\nflushed cheeks, half-closed eyes and a soft gasp, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-028",
        "title": "뮤즈 세나 28 · 침대 정상위 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "정상위",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a dim hotel bedroom,\n\nshe lies on her back on the bed wearing nothing while a man in a dark shirt kneels between her legs, his hands holding her hips as he pushes into her in a slow deep rhythm, her legs wrapped around his waist,\n\na lazy sunlit smile with half-lidded eyes, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-029",
        "title": "뮤즈 세나 29 · 호텔 정상위 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "정상위",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a sunlit bedroom,\n\nshe lies on the hotel bed wearing nothing while a man leans over her, one arm braced beside her head, his hips moving against hers as she arches her back and clutches his shoulders,\n\neyes squeezed shut, mouth open in a silent moan, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-030",
        "title": "뮤즈 세나 30 · 소파 정상위 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "정상위",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a candlelit suite,\n\nshe lies back on the sofa wearing nothing while a man kneels between her thighs, his hands pinning her wrists to the cushions as he thrusts into her,\n\nteasing smile, tongue touching her lower lip, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-031",
        "title": "뮤즈 세나 31 · 기승위 소파 팔걸이 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "기승위",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a bright fashion studio,\n\nshe straddles a man on the sofa wearing nothing, one hand on the armrest for balance, her hips grinding slowly against him,\n\noverwhelmed expression, head thrown back, mouth open, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-032",
        "title": "뮤즈 세나 32 · 기승위 창가 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "기승위",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a quiet office after hours,\n\nshe rides a man seated on the window seat wearing nothing, the city lights behind her, her hands pressed to the glass as she moves,\n\ncool annoyed blush with half-lidded eyes, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-033",
        "title": "뮤즈 세나 33 · 기승위 느린 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "기승위",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a steamy bathroom,\n\nshe rides a man lying on the bed wearing nothing, moving in slow deep circles, her hands sliding down her own stomach,\n\ndazed pleasure, unfocused eyes and parted lips, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-034",
        "title": "뮤즈 세나 34 · 기승위 카운터 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "기승위",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a kitchen counter at night,\n\nshe rides a man seated on the kitchen counter wearing nothing, her hands on his shoulders, her hips rolling as the counter shakes beneath them,\n\nbreathless smile, cheeks flushed pink, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-035",
        "title": "뮤즈 세나 35 · 기승위 의자 뒤 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "기승위",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a rooftop under the night sky,\n\nshe rides a man seated in the armchair wearing nothing, her back to his chest, his hands on her waist guiding her hips,\n\narched back, eyes closed, lips parted in a moan, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-036",
        "title": "뮤즈 세나 36 · 기승위 침대 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "기승위",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a library corner,\n\nshe rides on top of a man lying on the bed wearing nothing, her hands braced on his chest, her hips rolling in slow circles as she takes him deep,\n\nsultry half-lidded gaze and soft parted lips, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-037",
        "title": "뮤즈 세나 37 · 기승위 소파 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "기승위",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a dressing room mirror,\n\nshe straddles a man seated on the sofa wearing nothing, her knees on either side of his hips, her hands gripping the backrest as she bounces gently,\n\nflushed cheeks, half-closed eyes and a soft gasp, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-038",
        "title": "뮤즈 세나 38 · 기승위 의자 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "기승위",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a beach house bedroom,\n\nshe rides a man seated on the wooden chair wearing nothing, her arms around his neck, her hips grinding against him,\n\na lazy sunlit smile with half-lidded eyes, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-039",
        "title": "뮤즈 세나 39 · 기승위 역방향 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "기승위",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a penthouse living room,\n\nshe rides a man lying on the bed facing away from him wearing nothing, her hands on his shins, her hips moving in a slow steady rhythm,\n\neyes squeezed shut, mouth open in a silent moan, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-040",
        "title": "뮤즈 세나 40 · 기승위 욕조 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "기승위",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a sauna room,\n\nshe straddles a man reclining in the bath wearing nothing, water splashing around them, her hands on his shoulders as she rides him,\n\nteasing smile, tongue touching her lower lip, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-041",
        "title": "뮤즈 세나 41 · 후배위 소파 등받이 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "후배위",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a garden terrace at dusk,\n\nshe leans over the sofa back wearing nothing, a man standing behind her, his hands holding her waist as he pushes into her,\n\noverwhelmed expression, head thrown back, mouth open, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-042",
        "title": "뮤즈 세나 42 · 후배위 바닥 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "후배위",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a photography studio,\n\nshe kneels on the rug wearing nothing, a man kneeling behind her, one hand on her lower back as he moves against her,\n\ncool annoyed blush with half-lidded eyes, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-043",
        "title": "뮤즈 세나 43 · 후배위 창가 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "후배위",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a warm living room,\n\nshe bends over the window sill wearing nothing, a man behind her, the night city behind them as he thrusts into her,\n\ndazed pleasure, unfocused eyes and parted lips, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-044",
        "title": "뮤즈 세나 44 · 후배위 카운터 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "후배위",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a dim hotel bedroom,\n\nshe bends over the kitchen counter wearing nothing, a man behind her, her hands gripping the counter edge as he thrusts into her,\n\nbreathless smile, cheeks flushed pink, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-045",
        "title": "뮤즈 세나 45 · 후배위 침대 모서리 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "후배위",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a sunlit bedroom,\n\nshe kneels at the edge of the bed wearing nothing, her upper body hanging over the side, a man standing behind her holding her hips,\n\narched back, eyes closed, lips parted in a moan, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-046",
        "title": "뮤즈 세나 46 · 후배위 침대 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "후배위",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a candlelit suite,\n\nshe kneels on all fours on the bed wearing nothing, a man kneeling behind her, his hands gripping her hips as he thrusts into her from behind,\n\nsultry half-lidded gaze and soft parted lips, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-047",
        "title": "뮤즈 세나 47 · 후배위 소파 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "후배위",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a bright fashion studio,\n\nshe kneels on the sofa wearing nothing, elbows on the backrest, a man standing behind her, his hands on her waist as he drives into her,\n\nflushed cheeks, half-closed eyes and a soft gasp, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-048",
        "title": "뮤즈 세나 48 · 후배위 책상 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "후배위",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a quiet office after hours,\n\nshe bends over the desk wearing nothing, her hands flat on its surface, a man behind her holding her hips as he pushes into her,\n\na lazy sunlit smile with half-lidded eyes, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-049",
        "title": "뮤즈 세나 49 · 서서 주방 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "서서 하는 상황",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a steamy bathroom,\n\nshe stands at the kitchen counter wearing nothing, a man behind her, her hands gripping the counter edge as he thrusts into her from behind,\n\neyes squeezed shut, mouth open in a silent moan, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-050",
        "title": "뮤즈 세나 50 · 서서 발코니 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "서서 하는 상황",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a kitchen counter at night,\n\nshe stands on the balcony wearing nothing, the night air on her bare skin, a man behind her with his arms around her waist as he moves against her,\n\nteasing smile, tongue touching her lower lip, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-051",
        "title": "뮤즈 세나 51 · 서서 엘리베이터 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "서서 하는 상황",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a rooftop under the night sky,\n\nshe stands in the elevator wearing nothing, a man pressing her against the mirrored wall, his hands on her hips as he pushes into her,\n\noverwhelmed expression, head thrown back, mouth open, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-052",
        "title": "뮤즈 세나 52 · 서서 복도 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "서서 하는 상황",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a library corner,\n\nshe stands in the dim hallway wearing nothing, a man pressing her against the wall, one hand over her mouth as he pushes into her,\n\ncool annoyed blush with half-lidded eyes, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-053",
        "title": "뮤즈 세나 53 · 서서 계단 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "서서 하는 상황",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a dressing room mirror,\n\nshe stands on the stairs wearing nothing, bent over the railing, a man behind her holding her waist as he thrusts into her,\n\ndazed pleasure, unfocused eyes and parted lips, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-054",
        "title": "뮤즈 세나 54 · 서서 벽 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "서서 하는 상황",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a beach house bedroom,\n\nshe stands pinned against the wall wearing nothing, one leg hooked around a man's waist, his hands holding her thighs as he thrusts into her,\n\nbreathless smile, cheeks flushed pink, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-055",
        "title": "뮤즈 세나 55 · 서서 안아올림 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "서서 하는 상황",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a penthouse living room,\n\nshe is lifted off the floor in a man's arms wearing nothing, her legs wrapped around his waist, his hands under her thighs as he moves against her,\n\narched back, eyes closed, lips parted in a moan, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-056",
        "title": "뮤즈 세나 56 · 서서 뒤에서 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "서서 하는 상황",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a sauna room,\n\nshe stands facing the wall wearing nothing, a man pressed behind her, one hand flat on the wall beside her head as he pushes into her from behind,\n\nsultry half-lidded gaze and soft parted lips, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-057",
        "title": "뮤즈 세나 57 · 서서 거울 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "서서 하는 상황",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a garden terrace at dusk,\n\nshe stands before the mirror wearing nothing, a man behind her with his hands on her hips, their reflections meeting as he thrusts into her,\n\nflushed cheeks, half-closed eyes and a soft gasp, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-058",
        "title": "뮤즈 세나 58 · 서서 샤워 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "서서 하는 상황",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a photography studio,\n\nshe stands under the shower wearing nothing, a man pressed against her back, water running down their bodies as he moves behind her,\n\na lazy sunlit smile with half-lidded eyes, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-059",
        "title": "뮤즈 세나 59 · 서서 문 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "서서 하는 상황",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a warm living room,\n\nshe stands with her back to the door wearing nothing, a man pinning her there, his hands on her wrists above her head as he pushes into her,\n\neyes squeezed shut, mouth open in a silent moan, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-060",
        "title": "뮤즈 세나 60 · 서서 침대 모서리 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "서서 하는 상황",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a dim hotel bedroom,\n\nshe stands at the bed's edge wearing nothing, bent forward with her hands on the mattress, a man behind her holding her hips,\n\nteasing smile, tongue touching her lower lip, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-061",
        "title": "뮤즈 세나 61 · 옆으로 누운 자세 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "스푼·옆 자세",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a sunlit bedroom,\n\nshe lies on her side wearing nothing, one leg lifted over a man's hip, his hand holding her thigh as he moves against her,\n\noverwhelmed expression, head thrown back, mouth open, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-062",
        "title": "뮤즈 세나 62 · 소파 스푼 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "스푼·옆 자세",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a candlelit suite,\n\nshe lies curled on the sofa wearing nothing, a man behind her, his hand sliding over her hip as he pushes into her from behind,\n\ncool annoyed blush with half-lidded eyes, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-063",
        "title": "뮤즈 세나 63 · 침대 옆 자세 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "스푼·옆 자세",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a bright fashion studio,\n\nshe lies on her side with her back to a man wearing nothing, his chest pressed to her back, his hips moving in slow deep strokes,\n\ndazed pleasure, unfocused eyes and parted lips, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-064",
        "title": "뮤즈 세나 64 · 욕조 옆 자세 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "스푼·옆 자세",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a quiet office after hours,\n\nshe lies on her side in the wide bath wearing nothing, a man behind her in the water, his arm around her waist as he moves against her,\n\nbreathless smile, cheeks flushed pink, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-065",
        "title": "뮤즈 세나 65 · 침대 다리 걸친 옆 자세 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "스푼·옆 자세",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a steamy bathroom,\n\nshe lies on her side wearing nothing, her top leg draped over a man's waist, his hand on her ankle as he moves against her,\n\narched back, eyes closed, lips parted in a moan, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-066",
        "title": "뮤즈 세나 66 · 침대 오랄 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "오랄",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "오랄암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a kitchen counter at night,\n\nshe kneels on the bed wearing nothing, a man lying back before her, her head moving over him in a steady rhythm, one hand gripping the base,\n\nsultry half-lidded gaze and soft parted lips, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-067",
        "title": "뮤즈 세나 67 · 서서 오랄 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "오랄",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "오랄암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a rooftop under the night sky,\n\nshe kneels on the floor wearing nothing, a man standing before her, her hands on his hips as she takes him into her mouth,\n\nflushed cheeks, half-closed eyes and a soft gasp, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-068",
        "title": "뮤즈 세나 68 · 옆 누운 오랄 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "오랄",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "오랄암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a library corner,\n\nshe lies on her side on the bed wearing nothing, a man kneeling beside her, her mouth working over him while her free hand strokes his thigh,\n\na lazy sunlit smile with half-lidded eyes, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-069",
        "title": "뮤즈 세나 69 · 무릎 꿇고 뒤에서 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "오랄",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "오랄암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a dressing room mirror,\n\nshe kneels on the bed wearing nothing, a man behind her, his hand in her hair as he guides her head down over him,\n\neyes squeezed shut, mouth open in a silent moan, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-070",
        "title": "뮤즈 세나 70 · 소파 오랄 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "오랄",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "오랄암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a beach house bedroom,\n\nshe kneels between a seated man's legs on the sofa wearing nothing, her hands on his knees, her mouth moving over him in a slow rhythm,\n\nteasing smile, tongue touching her lower lip, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-071",
        "title": "뮤즈 세나 71 · 남자 둘 침대 기승위 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "단체·두 명",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a penthouse living room,\n\nshe rides one man lying on the bed wearing nothing while another kneels behind her, his hands on her waist as he pushes into her from behind,\n\noverwhelmed expression, head thrown back, mouth open, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-072",
        "title": "뮤즈 세나 72 · 남자 둘 서서 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "단체·두 명",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a sauna room,\n\nshe stands between two men wearing nothing, one pressed to her front and one to her back, their hands roaming over her bare skin,\n\ncool annoyed blush with half-lidded eyes, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-073",
        "title": "뮤즈 세나 73 · 남자 둘 바닥 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "단체·두 명",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a garden terrace at dusk,\n\nshe lies on the rug wearing nothing between two men, one moving over her while the other kneels beside her, her hand stroking him,\n\ndazed pleasure, unfocused eyes and parted lips, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-074",
        "title": "뮤즈 세나 74 · 남자 둘 창가 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "단체·두 명",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a photography studio,\n\nshe stands at the window wearing nothing between two men, one behind her thrusting into her while the other holds her face and kisses her,\n\nbreathless smile, cheeks flushed pink, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-075",
        "title": "뮤즈 세나 75 · 남자 둘 의자 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "단체·두 명",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a warm living room,\n\nshe sits on a man's lap on the chair wearing nothing, riding him slowly, while another man kneels before her, his mouth on her breast,\n\narched back, eyes closed, lips parted in a moan, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-076",
        "title": "뮤즈 세나 76 · 남자 둘 침대 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "단체·두 명",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a dim hotel bedroom,\n\nshe lies on the bed wearing nothing between two men, one kissing her neck while the other moves between her legs, her hands gripping the sheets,\n\nsultry half-lidded gaze and soft parted lips, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-077",
        "title": "뮤즈 세나 77 · 남자 둘 소파 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "단체·두 명",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a sunlit bedroom,\n\nshe kneels on the sofa wearing nothing between two men, one behind her thrusting into her while the other stands before her, her mouth taking him in,\n\nflushed cheeks, half-closed eyes and a soft gasp, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-078",
        "title": "뮤즈 세나 78 · 남자 둘 샤워 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "단체·두 명",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a candlelit suite,\n\nshe stands under the shower wearing nothing between two men, water running down their bodies, one behind her and one kissing her chest,\n\na lazy sunlit smile with half-lidded eyes, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-079",
        "title": "뮤즈 세나 79 · 남자 둘 침대 동시 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "단체·두 명",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a bright fashion studio,\n\nshe lies on her back wearing nothing while one man pushes into her and another kneels beside her head, her hand wrapping around him as she takes him into her mouth,\n\neyes squeezed shut, mouth open in a silent moan, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-080",
        "title": "뮤즈 세나 80 · 남자 둘 거울 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "단체·두 명",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a quiet office after hours,\n\nshe stands before the mirror wearing nothing between two men, one behind her holding her hips while the other kisses her throat,\n\nteasing smile, tongue touching her lower lip, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-081",
        "title": "뮤즈 세나 81 · 남자 둘 책상 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "단체·두 명",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a steamy bathroom,\n\nshe bends over the desk wearing nothing while one man thrusts into her from behind and another stands before her, her hands gripping the desk edge,\n\noverwhelmed expression, head thrown back, mouth open, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-082",
        "title": "뮤즈 세나 82 · 남자 둘 욕조 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "단체·두 명",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a kitchen counter at night,\n\nshe reclines in the bath wearing nothing between two men, one kissing her shoulder while the other's hands slide over her body under the water,\n\ncool annoyed blush with half-lidded eyes, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-083",
        "title": "뮤즈 세나 83 · 남자 셋 거울 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "단체·세 명 이상",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a rooftop under the night sky,\n\nshe kneels before the tall mirror wearing nothing, three men around her, their reflections filling the glass as they move against her,\n\ndazed pleasure, unfocused eyes and parted lips, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-084",
        "title": "뮤즈 세나 84 · 남자 셋 침대 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "단체·세 명 이상",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a library corner,\n\nshe lies on the bed wearing nothing surrounded by three men, one moving between her legs, one kissing her chest, one guiding her hand to him,\n\nbreathless smile, cheeks flushed pink, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-085",
        "title": "뮤즈 세나 85 · 남자 셋 소파 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "단체·세 명 이상",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a dressing room mirror,\n\nshe kneels on the sofa wearing nothing among three men, one behind her, one before her mouth, one holding her hand to his chest,\n\narched back, eyes closed, lips parted in a moan, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-086",
        "title": "뮤즈 세나 86 · 남자 셋 호텔 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "단체·세 명 이상",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a beach house bedroom,\n\nshe stands in the hotel room wearing nothing surrounded by three men in dark shirts, hands on her bare body from every side, her head thrown back,\n\nsultry half-lidded gaze and soft parted lips, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-087",
        "title": "뮤즈 세나 87 · 남자 셋 욕실 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "단체·세 명 이상",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a penthouse living room,\n\nshe kneels on the bathroom tiles wearing nothing among three men, water and steam around them, one behind her while the others crowd close,\n\nflushed cheeks, half-closed eyes and a soft gasp, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-088",
        "title": "뮤즈 세나 88 · 남자 셋 침대 동시 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "단체·세 명 이상",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a sauna room,\n\nshe lies on her back wearing nothing while three men take turns, one between her legs, one at her mouth, one caressing her breast,\n\na lazy sunlit smile with half-lidded eyes, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-089",
        "title": "뮤즈 세나 89 · 주방 앞치마 유혹 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "유혹·란제리",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a garden terrace at dusk,\n\nshe stands in the kitchen wearing only an apron over bare skin, the ties loose at her back, one hand holding a coffee cup as she looks over her shoulder,\n\neyes squeezed shut, mouth open in a silent moan, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-090",
        "title": "뮤즈 세나 90 · 드레스 흘러내림 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "유혹·란제리",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a photography studio,\n\nshe stands in the hallway in a silk evening dress slipping off one shoulder, the fabric pooling at her waist, her hand holding the bodice to her chest,\n\nteasing smile, tongue touching her lower lip, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-091",
        "title": "뮤즈 세나 91 · 침대 시트 유혹 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "유혹·란제리",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a warm living room,\n\nshe lies on the bed wrapped only in the white sheet, the fabric slipping from one shoulder, her bare leg stretched out across the mattress,\n\noverwhelmed expression, head thrown back, mouth open, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-092",
        "title": "뮤즈 세나 92 · 욕조 거품 유혹 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "유혹·란제리",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a dim hotel bedroom,\n\nshe sits in the bath covered in foam wearing nothing beneath it, bubbles clinging to her shoulders, one hand trailing through the water,\n\ncool annoyed blush with half-lidded eyes, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-093",
        "title": "뮤즈 세나 93 · 발코니 란제리 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "유혹·란제리",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a sunlit bedroom,\n\nshe stands on the balcony at dusk in a sheer black lace set, the night breeze moving the fabric, one hand on the railing as she looks over her shoulder,\n\ndazed pleasure, unfocused eyes and parted lips, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-094",
        "title": "뮤즈 세나 94 · 란제리 유혹 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "유혹·란제리",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a candlelit suite,\n\nshe leans against the doorframe in a black lace bra and matching briefs, one strap slipped off her shoulder, her fingers toying with the clasp as she looks back at the camera,\n\nbreathless smile, cheeks flushed pink, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-095",
        "title": "뮤즈 세나 95 · 젖은 셔츠 유혹 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "유혹·란제리",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a bright fashion studio,\n\nshe stands in the rain wearing a soaked white shirt hanging open over a black satin bra, water dripping down her collarbone, one hand wringing the shirt hem,\n\narched back, eyes closed, lips parted in a moan, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-096",
        "title": "뮤즈 세나 96 · 침대 란제리 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "유혹·란제리",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a quiet office after hours,\n\nshe lies on the bed in a sheer black babydoll, the hem ridden up her thighs, one hand sliding down her stomach as she arches her back,\n\nsultry half-lidded gaze and soft parted lips, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-097",
        "title": "뮤즈 세나 97 · 욕실 수건 유혹 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "유혹·란제리",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a steamy bathroom,\n\nshe stands in the bathroom wrapped in a towel that has slipped low on her hips, steam around her bare shoulders, one hand holding the towel in place,\n\nflushed cheeks, half-closed eyes and a soft gasp, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-098",
        "title": "뮤즈 세나 98 · 거울 란제리 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "유혹·란제리",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a kitchen counter at night,\n\nshe stands before the mirror in a red lace bodysuit, one leg propped on the stool, her hands smoothing the lace over her hips,\n\na lazy sunlit smile with half-lidded eyes, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-099",
        "title": "뮤즈 세나 99 · 소파 비키니 유혹 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "유혹·란제리",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a rooftop under the night sky,\n\nshe reclines on the poolside lounger in a glossy black strappy bikini, one string untied and draped down her arm, water droplets on her waist,\n\neyes squeezed shut, mouth open in a silent moan, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-100",
        "title": "뮤즈 세나 100 · 침실 슬립 유혹 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "유혹·란제리",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a library corner,\n\nshe sits on the edge of the bed in a thin silk slip dress, the strap fallen off one shoulder, her legs crossed as she leans toward the camera,\n\nteasing smile, tongue touching her lower lip, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T001",
        "title": "뮤즈 세나 T01 · 타월로 가린 채 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a rooftop under the night sky,\n\nshe stands in the bathroom wrapped in a white towel that has slipped low on her hips, steam around her bare shoulders, one hand holding the towel in place as she looks over her shoulder,\n\nshy smile, eyes glancing sideways, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T002",
        "title": "뮤즈 세나 T02 · 욕실 타월 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a library corner,\n\nshe steps out of the shower wrapped in a towel, water droplets on her collarbone, the towel clinging to her damp skin as she reaches for the mirror,\n\nsultry half-lidded gaze and soft parted lips, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T003",
        "title": "뮤즈 세나 T03 · 타월 흘러내림 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a dressing room mirror,\n\nshe sits on the edge of the bed wrapped in a towel, the knot loosening at her chest, one hand pressed to the fabric as she leans toward the camera,\n\nflushed cheeks, half-closed eyes and a soft smile, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T004",
        "title": "뮤즈 세나 T04 · 수건 한 장 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a beach house bedroom,\n\nshe stands in the hallway holding a single towel across her front, her bare shoulders and legs showing, a teasing smile on her lips,\n\na lazy sunlit smile with half-lidded eyes, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T005",
        "title": "뮤즈 세나 T05 · 타월과 거울 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a penthouse living room,\n\nshe stands before the tall mirror wrapped in a towel, the fabric slipping from one shoulder, her reflection meeting her own gaze,\n\nteasing smile, tongue touching her lower lip, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T006",
        "title": "뮤즈 세나 T06 · 시트에 감긴 채 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a sauna room,\n\nshe lies on the bed wrapped only in a white sheet, the fabric slipping from one shoulder, her bare leg stretched out across the mattress,\n\ncool annoyed blush with half-lidded eyes, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T007",
        "title": "뮤즈 세나 T07 · 시트 흘러내림 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a garden terrace at dusk,\n\nshe sits up in bed with the sheet pooled at her waist, one arm crossed over her chest, morning light on her bare shoulders,\n\nbreathless smile, cheeks flushed pink, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T008",
        "title": "뮤즈 세나 T08 · 침대 시트 유혹 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a photography studio,\n\nshe reclines on the rumpled bed with the sheet draped low across her hips, one hand trailing over the fabric as she arches her back,\n\nplayful wink, one finger pressed to her lips, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T009",
        "title": "뮤즈 세나 T09 · 시트와 베개 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a warm living room,\n\nshe lies among the pillows with a thin sheet barely covering her, her hair spread across the pillow as she looks up at the camera,\n\nshy smile, eyes glancing sideways, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T010",
        "title": "뮤즈 세나 T10 · 이불 속 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a dim hotel bedroom,\n\nshe peeks out from under the duvet with only her bare shoulders and collarbone showing, a sleepy smile on her face,\n\nsultry half-lidded gaze and soft parted lips, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T011",
        "title": "뮤즈 세나 T11 · 젖은 셔츠 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a sunlit bedroom,\n\nshe stands in the rain wearing a soaked white shirt hanging open over a black satin bra, water dripping down her collarbone, one hand wringing the shirt hem,\n\nflushed cheeks, half-closed eyes and a soft smile, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T012",
        "title": "뮤즈 세나 T12 · 젖은 셔츠 실내 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a candlelit suite,\n\nshe stands in the kitchen in a wet white shirt clinging to her skin, a black bra showing through the damp fabric, one hand pushing her wet hair back,\n\na lazy sunlit smile with half-lidded eyes, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T013",
        "title": "뮤즈 세나 T13 · 셔츠 단추 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a bright fashion studio,\n\nshe stands by the window in an oversized white shirt with the top buttons undone, the fabric slipping off one shoulder as she looks back,\n\nteasing smile, tongue touching her lower lip, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T014",
        "title": "뮤즈 세나 T14 · 흰 셔츠와 속옷 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a quiet office after hours,\n\nshe sits on the desk in a loose white shirt and black briefs, her long legs crossed, one hand toying with the shirt hem,\n\ncool annoyed blush with half-lidded eyes, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T015",
        "title": "뮤즈 세나 T15 · 슬립 드레스 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a steamy bathroom,\n\nshe sits on the edge of the bed in a thin silk slip dress, the strap fallen off one shoulder, her legs crossed as she leans toward the camera,\n\nbreathless smile, cheeks flushed pink, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T016",
        "title": "뮤즈 세나 T16 · 실크 슬립 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a kitchen counter at night,\n\nshe stands in the doorway in a champagne silk slip, the fabric catching the lamplight, one hand holding the hem as it brushes her thighs,\n\nplayful wink, one finger pressed to her lips, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T017",
        "title": "뮤즈 세나 T17 · 슬립과 가운 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a rooftop under the night sky,\n\nshe stands in the bedroom in a silk slip with a sheer robe slipping off her shoulders, her hands holding the robe closed at her waist,\n\nshy smile, eyes glancing sideways, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T018",
        "title": "뮤즈 세나 T18 · 새틴 슬립 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a library corner,\n\nshe reclines on the sofa in a dark red satin slip, the hem ridden up her thighs, one hand sliding down her stomach,\n\nsultry half-lidded gaze and soft parted lips, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T019",
        "title": "뮤즈 세나 T19 · 란제리 유혹 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a dressing room mirror,\n\nshe leans against the doorframe in a black lace bra and matching briefs, one strap slipped off her shoulder, her fingers toying with the clasp as she looks back at the camera,\n\nflushed cheeks, half-closed eyes and a soft smile, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T020",
        "title": "뮤즈 세나 T20 · 침대 란제리 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a beach house bedroom,\n\nshe lies on the bed in a sheer black babydoll, the hem ridden up her thighs, one hand sliding down her stomach as she arches her back,\n\na lazy sunlit smile with half-lidded eyes, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T021",
        "title": "뮤즈 세나 T21 · 거울 란제리 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a penthouse living room,\n\nshe stands before the mirror in a red lace bodysuit, one leg propped on the stool, her hands smoothing the lace over her hips,\n\nteasing smile, tongue touching her lower lip, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T022",
        "title": "뮤즈 세나 T22 · 검은 레이스 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a sauna room,\n\nshe sits on the armchair in a black lace set, one knee drawn up, her fingers tracing the lace edge as she meets the camera with a teasing gaze,\n\ncool annoyed blush with half-lidded eyes, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T023",
        "title": "뮤즈 세나 T23 · 흰 레이스 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a garden terrace at dusk,\n\nshe stands by the window in a white lace bra and briefs, sunlight through the curtains striping her skin, one hand on the window frame,\n\nbreathless smile, cheeks flushed pink, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T024",
        "title": "뮤즈 세나 T24 · 레드 란제리 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a photography studio,\n\nshe kneels on the bed in a deep red lace set, her hair falling over one shoulder, both hands braced on the mattress as she leans forward,\n\nplayful wink, one finger pressed to her lips, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T025",
        "title": "뮤즈 세나 T25 · 비키니 유혹 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a warm living room,\n\nshe reclines on the poolside lounger in a glossy black strappy bikini, one string untied and draped down her arm, water droplets on her waist,\n\nshy smile, eyes glancing sideways, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T026",
        "title": "뮤즈 세나 T26 · 해변 비키니 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a dim hotel bedroom,\n\nshe stands on the beach in a red bikini top and white shirt hanging open, sand on her bare legs, the sea breeze moving her hair,\n\nsultry half-lidded gaze and soft parted lips, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T027",
        "title": "뮤즈 세나 T27 · 수영장 비키니 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a sunlit bedroom,\n\nshe sits at the pool edge in a blue bikini, her legs in the water, droplets running down her shoulders as she pushes her wet hair back,\n\nflushed cheeks, half-closed eyes and a soft smile, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T028",
        "title": "뮤즈 세나 T28 · 비키니와 타월 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a candlelit suite,\n\nshe stands by the pool wrapped in a towel over her bikini, the towel slipping from one shoulder, a playful smile on her face,\n\na lazy sunlit smile with half-lidded eyes, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T029",
        "title": "뮤즈 세나 T29 · 가운 흘러내림 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a bright fashion studio,\n\nshe stands in the bedroom in a silk robe slipping off one shoulder, the sash loose at her waist, one hand holding the robe closed,\n\nteasing smile, tongue touching her lower lip, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T030",
        "title": "뮤즈 세나 T30 · 목욕 가운 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a quiet office after hours,\n\nshe steps out of the bathroom in a fluffy white bathrobe, the belt tied loosely, steam curling around her bare legs,\n\ncool annoyed blush with half-lidded eyes, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T031",
        "title": "뮤즈 세나 T31 · 새틴 가운 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a steamy bathroom,\n\nshe sits on the vanity stool in a dark satin robe, the fabric parted at her knee, one hand holding a hairbrush,\n\nbreathless smile, cheeks flushed pink, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T032",
        "title": "뮤즈 세나 T32 · 가운과 거울 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a kitchen counter at night,\n\nshe stands before the mirror in a sheer robe over a lace set, the robe sliding down her arms as she watches her reflection,\n\nplayful wink, one finger pressed to her lips, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T033",
        "title": "뮤즈 세나 T33 · 앞치마만 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a rooftop under the night sky,\n\nshe stands in the kitchen wearing only an apron over bare skin, the ties loose at her back, one hand holding a coffee cup as she looks over her shoulder,\n\nshy smile, eyes glancing sideways, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T034",
        "title": "뮤즈 세나 T34 · 에이프런 유혹 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a library corner,\n\nshe leans on the kitchen counter in a white apron, the back ties undone, her bare shoulder showing as she glances back with a smile,\n\nsultry half-lidded gaze and soft parted lips, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T035",
        "title": "뮤즈 세나 T35 · 거품 목욕 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a dressing room mirror,\n\nshe sits in the bath covered in foam, bubbles clinging to her shoulders, one hand trailing through the water as she leans back,\n\nflushed cheeks, half-closed eyes and a soft smile, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T036",
        "title": "뮤즈 세나 T36 · 거품과 어깨 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a beach house bedroom,\n\nshe sinks into the bubble bath with only her bare shoulders and collarbone above the foam, her hair pinned up, eyes closed in a soft smile,\n\na lazy sunlit smile with half-lidded eyes, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T037",
        "title": "뮤즈 세나 T37 · 욕조 거품 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a penthouse living room,\n\nshe reclines in the wide bath with foam piled around her, one arm draped over the rim, water droplets on her bare shoulder,\n\nteasing smile, tongue touching her lower lip, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T038",
        "title": "뮤즈 세나 T38 · 긴 머리로 가림 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a sauna room,\n\nshe stands in the studio with her long hair draped forward over her chest, her bare shoulders showing, one hand brushing the hair aside,\n\ncool annoyed blush with half-lidded eyes, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T039",
        "title": "뮤즈 세나 T39 · 손으로 가림 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a garden terrace at dusk,\n\nshe sits on the bed with her forearms crossed over her chest, her bare shoulders and legs showing, a shy smile on her flushed face,\n\nbreathless smile, cheeks flushed pink, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T040",
        "title": "뮤즈 세나 T40 · 팔로 가린 채 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a photography studio,\n\nshe stands in the doorway with one arm across her chest, her bare skin glowing in the lamplight, her other hand on the doorframe,\n\nplayful wink, one finger pressed to her lips, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T041",
        "title": "뮤즈 세나 T41 · 머리카락 커튼 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a warm living room,\n\nshe kneels on the bed with her hair falling like a curtain over her shoulders, her bare back to the camera, looking over her shoulder,\n\nshy smile, eyes glancing sideways, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T042",
        "title": "뮤즈 세나 T42 · 시스루 블라우스 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a dim hotel bedroom,\n\nshe stands in the studio in a sheer white blouse over a black bra, the fabric catching the light, one hand adjusting the collar,\n\nsultry half-lidded gaze and soft parted lips, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T043",
        "title": "뮤즈 세나 T43 · 시스루 가운 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the low ceiling line behind her carrying the lens height, a sunlit bedroom,\n\nshe stands by the window in a sheer robe, the morning light glowing through the fabric, her silhouette soft behind the sheer layer,\n\nflushed cheeks, half-closed eyes and a soft smile, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T044",
        "title": "뮤즈 세나 T44 · 얇은 니트 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the floorboards beneath her carrying the lens height, a candlelit suite,\n\nshe sits on the sofa in an oversized thin knit sweater slipping off one shoulder, her bare legs tucked beneath her, a sleepy smile on her face,\n\na lazy sunlit smile with half-lidded eyes, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T045",
        "title": "뮤즈 세나 T45 · 오버사이즈 스웨터 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height, a bright fashion studio,\n\nshe stands in the kitchen in an oversized grey sweater that falls to mid-thigh, one shoulder bare, a coffee cup in both hands,\n\nteasing smile, tongue touching her lower lip, dim amber lamplight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T046",
        "title": "뮤즈 세나 T46 · 니트와 속옷 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height, a quiet office after hours,\n\nshe lies on the bed in a loose knit sweater and black briefs, the sweater ridden up her waist, one hand in her hair,\n\ncool annoyed blush with half-lidded eyes, neon glow from the window, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T047",
        "title": "뮤즈 세나 T47 · 커튼 사이 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the window frame beside her carrying the lens height, a steamy bathroom,\n\nshe peeks through the sheer curtains in a lace bra, the fabric glowing around her, one hand parting the curtain,\n\nbreathless smile, cheeks flushed pink, soft light from the bedside lamp, crisp studio clarity, soft luminous rim light.\n\nHer bare feet rest on the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T048",
        "title": "뮤즈 세나 T48 · 책으로 가림 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the pillow and closes at her knees, the rumpled sheets beneath her carrying the lens height, a kitchen counter at night,\n\nshe sits in the library chair holding an open book across her lap, her bare shoulders showing above a silk slip, a quiet smile on her face,\n\nplayful wink, one finger pressed to her lips, warm lamplight, crisp studio clarity, soft luminous rim light.\n\nHer toes curl against the sheets. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T049",
        "title": "뮤즈 세나 T49 · 드레스 흘러내림 · LoRA 1.3",
        "shot": "full",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the far wall behind her carrying the lens height, a rooftop under the night sky,\n\nshe stands in the hallway in a silk evening dress slipping off one shoulder, the fabric pooling at her waist, her hand holding the bodice to her chest,\n\nshy smile, eyes glancing sideways, soft night light through the curtains, crisp studio clarity, soft luminous rim light.\n\nHer bare feet dangle above the floor. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "MU-SENA-T050",
        "title": "뮤즈 세나 T50 · 발코니 란제리 · LoRA 1.3",
        "shot": "upper",
        "ratio": "9:16",
        "category": "티징",
        "tags": [
          "SENA",
          "반실사",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "Semi-realistic anime fashion editorial.\n\nA 24-year-old adult woman with a chin-length layered peach-pink bob, slightly parted bangs with curled ends, turquoise almond-shaped eyes, warm peach blush, a small gold sunrise hairpin at her left temple, full bust, slim narrow waist, pale lemon-yellow manicure, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the bedside lamp at her shoulder carrying the lens height, a library corner,\n\nshe stands on the balcony at dusk in a sheer black lace set, the night breeze moving the fabric, one hand on the railing as she looks over her shoulder,\n\nsultry half-lidded gaze and soft parted lips, soft morning daylight, crisp studio clarity, soft luminous rim light.\n\nHer bare feet press into the mattress. Her proportions are 7.5 heads tall with a natural head size."
      }
    ]
  },
  "prettyline": {
    "noa": [
      {
        "id": "MU-NOA-001",
        "title": "뮤즈 노아 01 · 거울 앞 자기만족 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "혼자 하는 상황",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the white curtain edge behind her carrying the lens height,\n\nshe stands before the tall mirror wearing nothing, one hand sliding down her own stomach while the other cups her breast, her hips rocking slowly against her own touch,\n\neyes squeezed shut, mouth open in a silent moan, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-002",
        "title": "뮤즈 노아 02 · 샤워 자위 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "혼자 하는 상황",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height,\n\nshe stands beneath the shower head wearing nothing, clear water streaming down her bare body, one hand braced on the white tiles while the other moves between her thighs, her head tilted back under the spray,\n\nteasing smile, tongue touching her lower lip, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-003",
        "title": "뮤즈 노아 03 · 침대 위 자위 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "혼자 하는 상황",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the black chair back beside her carrying the lens height,\n\nshe lies on her back on the white bed wearing nothing, knees drawn up and falling open, one hand teasing her own breast while the other moves in a slow steady rhythm between her legs,\n\noverwhelmed expression, head thrown back, mouth open, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-004",
        "title": "뮤즈 노아 04 · 소파 위 자위 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "혼자 하는 상황",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the white pillow and closes at her knees, the white sheets beneath her carrying the lens height,\n\nshe reclines on the black leather sofa wearing nothing, one leg hooked over the armrest, her fingers moving in slow circles while her other hand grips the cushion,\n\ncool annoyed blush with half-lidded eyes, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-005",
        "title": "뮤즈 노아 05 · 욕조 자위 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "혼자 하는 상황",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the hand-drawn accent line behind her carrying the lens height,\n\nshe sinks into the white bath wearing nothing, clear water around her bare shoulders, one hand sliding under the water while her head rests back on the rim,\n\ndazed pleasure, unfocused eyes and parted lips, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-006",
        "title": "뮤즈 노아 06 · 창가 자위 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "혼자 하는 상황",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the mirror edge beside her carrying the lens height,\n\nshe kneels on the white window seat wearing nothing, one hand pressed to the glass while the other moves between her thighs,\n\nbreathless smile, cheeks flushed, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-007",
        "title": "뮤즈 노아 07 · 의자 자위 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "혼자 하는 상황",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the black chair back behind her carrying the lens height,\n\nshe sits astride the black wooden chair wearing nothing, facing its back, her hands gripping the top rail as her hips roll in slow circles,\n\narched back, eyes closed, lips parted in a moan, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-008",
        "title": "뮤즈 노아 08 · 바닥 자위 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "혼자 하는 상황",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the white floor beneath her carrying the lens height,\n\nshe lies on the white rug wearing nothing, one arm thrown over her eyes, her free hand moving steadily while her hips lift off the floor,\n\nsultry half-lidded gaze and soft parted lips, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-009",
        "title": "뮤즈 노아 09 · 침대 엎드린 자위 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "혼자 하는 상황",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the white curtain edge behind her carrying the lens height,\n\nshe lies face down on the white bed wearing nothing, a white pillow clutched to her chest, her hips grinding slowly against the mattress edge,\n\nflushed cheeks, half-closed eyes and a soft gasp, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-010",
        "title": "뮤즈 노아 10 · 드레싱룸 자위 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "혼자 하는 상황",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height,\n\nshe sits before the vanity mirror wearing nothing but black stockings, one leg propped on the stool, her fingers moving while she watches herself in the glass,\n\na lazy smile with half-lidded eyes, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-011",
        "title": "뮤즈 노아 11 · 수건 자위 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "혼자 하는 상황",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the black chair back beside her carrying the lens height,\n\nshe sits on the white bed wrapped only in a loose white towel that has slipped open, one hand holding the towel to her chest while the other moves beneath it,\n\neyes squeezed shut, mouth open in a silent moan, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-012",
        "title": "뮤즈 노아 12 · 베개 자위 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "혼자 하는 상황",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the white pillow and closes at her knees, the white sheets beneath her carrying the lens height,\n\nshe lies on her stomach hugging a white pillow wearing nothing, her hips pressing and rocking against the pillow in a slow rhythm,\n\nteasing smile, tongue touching her lower lip, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-013",
        "title": "뮤즈 노아 13 · 욕실 거울 자위 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "혼자 하는 상황",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the hand-drawn accent line behind her carrying the lens height,\n\nshe leans against the white bathroom sink wearing nothing, one hand gripping the counter while the other moves between her legs,\n\noverwhelmed expression, head thrown back, mouth open, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-014",
        "title": "뮤즈 노아 14 · 침대 옆 자위 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "혼자 하는 상황",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the mirror edge beside her carrying the lens height,\n\nshe kneels beside the white bed wearing nothing, elbows on the mattress, one hand moving between her thighs while her forehead rests on her folded arms,\n\ncool annoyed blush with half-lidded eyes, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-015",
        "title": "뮤즈 노아 15 · 소파 등받이 자위 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "혼자 하는 상황",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the black chair back behind her carrying the lens height,\n\nshe kneels on the black sofa wearing nothing, facing the backrest, her hands gripping it while her hips rock against the cushion edge,\n\ndazed pleasure, unfocused eyes and parted lips, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-016",
        "title": "뮤즈 노아 16 · 책상 자위 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "혼자 하는 상황",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the white floor beneath her carrying the lens height,\n\nshe sits on the edge of the white desk wearing nothing, legs dangling, one hand braced behind her while the other moves in a steady rhythm,\n\nbreathless smile, cheeks flushed, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-017",
        "title": "뮤즈 노아 17 · 침대 정상위 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "정상위",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the white curtain edge behind her carrying the lens height,\n\nshe lies on her back on the white bed wearing nothing while a man in a black shirt kneels between her legs, his hands holding her hips as he pushes into her in a slow deep rhythm, her legs wrapped around his waist,\n\narched back, eyes closed, lips parted in a moan, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-018",
        "title": "뮤즈 노아 18 · 호텔 정상위 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "정상위",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height,\n\nshe lies on the white bed wearing nothing while a man leans over her, one arm braced beside her head, his hips moving against hers as she arches her back and clutches his shoulders,\n\nsultry half-lidded gaze and soft parted lips, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-019",
        "title": "뮤즈 노아 19 · 소파 정상위 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "정상위",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the black chair back beside her carrying the lens height,\n\nshe lies back on the black sofa wearing nothing while a man kneels between her thighs, his hands pinning her wrists to the cushions as he thrusts into her,\n\nflushed cheeks, half-closed eyes and a soft gasp, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-020",
        "title": "뮤즈 노아 20 · 바닥 정상위 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "정상위",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the white pillow and closes at her knees, the white sheets beneath her carrying the lens height,\n\nshe lies on the white rug wearing nothing while a man lies over her, their bodies pressed together, his hips rolling against hers as her fingers dig into his back,\n\na lazy smile with half-lidded eyes, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-021",
        "title": "뮤즈 노아 21 · 욕조 정상위 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "정상위",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the hand-drawn accent line behind her carrying the lens height,\n\nshe lies back in the white bath wearing nothing, clear water lapping at her bare skin, while a man kneels between her legs and pushes into her under the water,\n\neyes squeezed shut, mouth open in a silent moan, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-022",
        "title": "뮤즈 노아 22 · 침대 다리 올린 정상위 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "정상위",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the mirror edge beside her carrying the lens height,\n\nshe lies on her back with her legs hooked over a man's shoulders wearing nothing, his hands gripping her ankles as he drives into her,\n\nteasing smile, tongue touching her lower lip, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-023",
        "title": "뮤즈 노아 23 · 책상 정상위 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "정상위",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the black chair back behind her carrying the lens height,\n\nshe lies back on the white desk wearing nothing, a man standing between her legs, his hands holding her thighs as he thrusts into her,\n\noverwhelmed expression, head thrown back, mouth open, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-024",
        "title": "뮤즈 노아 24 · 카펫 정상위 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "정상위",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the white floor beneath her carrying the lens height,\n\nshe lies on the white carpet wearing nothing while a man settles between her legs, his weight pressing her into the floor as their hips meet,\n\ncool annoyed blush with half-lidded eyes, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-025",
        "title": "뮤즈 노아 25 · 침대 이불 정상위 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "정상위",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the white curtain edge behind her carrying the lens height,\n\nshe lies half-buried in the tangled white sheets wearing nothing while a man moves over her, one hand tangled in her hair, his hips working in a steady rhythm,\n\ndazed pleasure, unfocused eyes and parted lips, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-026",
        "title": "뮤즈 노아 26 · 창가 정상위 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "정상위",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height,\n\nshe lies on the white window seat wearing nothing while a man kneels over her, his hands framing her face as he pushes into her,\n\nbreathless smile, cheeks flushed, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-027",
        "title": "뮤즈 노아 27 · 침대 느린 정상위 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "정상위",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the black chair back beside her carrying the lens height,\n\nshe lies on her back wearing nothing, a man moving over her in slow deep strokes, her hands sliding down his back as she lifts her hips to meet him,\n\narched back, eyes closed, lips parted in a moan, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-028",
        "title": "뮤즈 노아 28 · 소파 팔걸이 정상위 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "정상위",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the white pillow and closes at her knees, the white sheets beneath her carrying the lens height,\n\nshe lies across the black sofa arm wearing nothing while a man stands between her legs, his hands on her waist as he thrusts into her,\n\nsultry half-lidded gaze and soft parted lips, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-029",
        "title": "뮤즈 노아 29 · 침대 다리 감은 정상위 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "정상위",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the hand-drawn accent line behind her carrying the lens height,\n\nshe lies on the white bed wearing nothing, her legs wrapped tight around a man's waist, his hands on her hips as he moves against her,\n\nflushed cheeks, half-closed eyes and a soft gasp, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-030",
        "title": "뮤즈 노아 30 · 의자 정상위 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "정상위",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the mirror edge beside her carrying the lens height,\n\nshe lies back on the black chair wearing nothing while a man kneels between her legs, his hands on her knees as he pushes into her,\n\na lazy smile with half-lidded eyes, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-031",
        "title": "뮤즈 노아 31 · 기승위 침대 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "기승위",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the black chair back behind her carrying the lens height,\n\nshe rides on top of a man lying on the white bed wearing nothing, her hands braced on his chest, her hips rolling in slow circles as she takes him deep,\n\neyes squeezed shut, mouth open in a silent moan, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-032",
        "title": "뮤즈 노아 32 · 기승위 소파 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "기승위",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the white floor beneath her carrying the lens height,\n\nshe straddles a man seated on the black sofa wearing nothing, her knees on either side of his hips, her hands gripping the backrest as she bounces gently,\n\nteasing smile, tongue touching her lower lip, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-033",
        "title": "뮤즈 노아 33 · 기승위 의자 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "기승위",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the white curtain edge behind her carrying the lens height,\n\nshe rides a man seated on the black wooden chair wearing nothing, her arms around his neck, her hips grinding against him,\n\noverwhelmed expression, head thrown back, mouth open, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-034",
        "title": "뮤즈 노아 34 · 기승위 역방향 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "기승위",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height,\n\nshe rides a man lying on the white bed facing away from him wearing nothing, her hands on his shins, her hips moving in a slow steady rhythm,\n\ncool annoyed blush with half-lidded eyes, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-035",
        "title": "뮤즈 노아 35 · 기승위 욕조 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "기승위",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the black chair back beside her carrying the lens height,\n\nshe straddles a man reclining in the white bath wearing nothing, clear water splashing around them, her hands on his shoulders as she rides him,\n\ndazed pleasure, unfocused eyes and parted lips, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-036",
        "title": "뮤즈 노아 36 · 기승위 바닥 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "기승위",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the white pillow and closes at her knees, the white sheets beneath her carrying the lens height,\n\nshe rides a man lying on the white rug wearing nothing, her hair falling forward over her shoulders, her hips rolling as she leans down to kiss him,\n\nbreathless smile, cheeks flushed, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-037",
        "title": "뮤즈 노아 37 · 기승위 침대 머리 젖힘 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "기승위",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the hand-drawn accent line behind her carrying the lens height,\n\nshe rides a man on the white bed wearing nothing, her head thrown back, her hands tangled in her own hair as her hips move in a fast rhythm,\n\narched back, eyes closed, lips parted in a moan, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-038",
        "title": "뮤즈 노아 38 · 기승위 소파 팔걸이 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "기승위",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the mirror edge beside her carrying the lens height,\n\nshe straddles a man on the black sofa wearing nothing, one hand on the armrest for balance, her hips grinding slowly against him,\n\nsultry half-lidded gaze and soft parted lips, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-039",
        "title": "뮤즈 노아 39 · 기승위 창가 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "기승위",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the black chair back behind her carrying the lens height,\n\nshe rides a man seated on the white window seat wearing nothing, her hands pressed to the glass as she moves,\n\nflushed cheeks, half-closed eyes and a soft gasp, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-040",
        "title": "뮤즈 노아 40 · 기승위 느린 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "기승위",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the white floor beneath her carrying the lens height,\n\nshe rides a man lying on the white bed wearing nothing, moving in slow deep circles, her hands sliding down her own stomach,\n\na lazy smile with half-lidded eyes, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-041",
        "title": "뮤즈 노아 41 · 기승위 카운터 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "기승위",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the white curtain edge behind her carrying the lens height,\n\nshe rides a man seated on the white kitchen counter wearing nothing, her hands on his shoulders, her hips rolling as the counter shakes beneath them,\n\neyes squeezed shut, mouth open in a silent moan, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-042",
        "title": "뮤즈 노아 42 · 기승위 의자 뒤 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "기승위",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height,\n\nshe rides a man seated in the black armchair wearing nothing, her back to his chest, his hands on her waist guiding her hips,\n\nteasing smile, tongue touching her lower lip, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-043",
        "title": "뮤즈 노아 43 · 후배위 침대 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "후배위",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the black chair back beside her carrying the lens height,\n\nshe kneels on all fours on the white bed wearing nothing, a man kneeling behind her, his hands gripping her hips as he thrusts into her from behind,\n\noverwhelmed expression, head thrown back, mouth open, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-044",
        "title": "뮤즈 노아 44 · 후배위 소파 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "후배위",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the white pillow and closes at her knees, the white sheets beneath her carrying the lens height,\n\nshe kneels on the black sofa wearing nothing, elbows on the backrest, a man standing behind her, his hands on her waist as he drives into her,\n\ncool annoyed blush with half-lidded eyes, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-045",
        "title": "뮤즈 노아 45 · 후배위 책상 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "후배위",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the hand-drawn accent line behind her carrying the lens height,\n\nshe bends over the white desk wearing nothing, her hands flat on its surface, a man behind her holding her hips as he pushes into her,\n\ndazed pleasure, unfocused eyes and parted lips, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-046",
        "title": "뮤즈 노아 46 · 후배위 벽 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "후배위",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the mirror edge beside her carrying the lens height,\n\nshe stands bent over against the white wall wearing nothing, her palms flat on the plaster, a man behind her with one hand on her hip as he thrusts into her,\n\nbreathless smile, cheeks flushed, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-047",
        "title": "뮤즈 노아 47 · 후배위 욕실 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "후배위",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the black chair back behind her carrying the lens height,\n\nshe kneels on the white bathroom tiles wearing nothing, hands braced on the tub edge, a man kneeling behind her as he moves in a steady rhythm,\n\narched back, eyes closed, lips parted in a moan, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-048",
        "title": "뮤즈 노아 48 · 후배위 침대 머리 숙임 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "후배위",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the white floor beneath her carrying the lens height,\n\nshe kneels on the white bed wearing nothing, her upper body pressed flat to the mattress, a man behind her gripping her hips as he drives deep,\n\nsultry half-lidded gaze and soft parted lips, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-049",
        "title": "뮤즈 노아 49 · 후배위 거울 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "후배위",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the white curtain edge behind her carrying the lens height,\n\nshe kneels before the tall mirror wearing nothing, a man behind her, their reflections caught in the glass as he thrusts into her from behind,\n\nflushed cheeks, half-closed eyes and a soft gasp, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-050",
        "title": "뮤즈 노아 50 · 후배위 소파 등받이 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "후배위",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height,\n\nshe leans over the black sofa back wearing nothing, a man standing behind her, his hands holding her waist as he pushes into her,\n\na lazy smile with half-lidded eyes, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-051",
        "title": "뮤즈 노아 51 · 후배위 바닥 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "후배위",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the black chair back beside her carrying the lens height,\n\nshe kneels on the white rug wearing nothing, a man kneeling behind her, one hand on her lower back as he moves against her,\n\neyes squeezed shut, mouth open in a silent moan, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-052",
        "title": "뮤즈 노아 52 · 후배위 창가 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "후배위",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the white pillow and closes at her knees, the white sheets beneath her carrying the lens height,\n\nshe bends over the white window sill wearing nothing, a man behind her as he thrusts into her,\n\nteasing smile, tongue touching her lower lip, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-053",
        "title": "뮤즈 노아 53 · 후배위 카운터 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "후배위",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the hand-drawn accent line behind her carrying the lens height,\n\nshe bends over the white kitchen counter wearing nothing, a man behind her, her hands gripping the counter edge as he thrusts into her,\n\noverwhelmed expression, head thrown back, mouth open, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-054",
        "title": "뮤즈 노아 54 · 후배위 침대 모서리 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "후배위",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the mirror edge beside her carrying the lens height,\n\nshe kneels at the edge of the white bed wearing nothing, her upper body hanging over the side, a man standing behind her holding her hips,\n\ncool annoyed blush with half-lidded eyes, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-055",
        "title": "뮤즈 노아 55 · 서서 벽 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "서서 하는 상황",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the black chair back behind her carrying the lens height,\n\nshe stands pinned against the white wall wearing nothing, one leg hooked around a man's waist, his hands holding her thighs as he thrusts into her,\n\ndazed pleasure, unfocused eyes and parted lips, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-056",
        "title": "뮤즈 노아 56 · 서서 안아올림 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "서서 하는 상황",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the white floor beneath her carrying the lens height,\n\nshe is lifted off the floor in a man's arms wearing nothing, her legs wrapped around his waist, his hands under her thighs as he moves against her,\n\nbreathless smile, cheeks flushed, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-057",
        "title": "뮤즈 노아 57 · 서서 뒤에서 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "서서 하는 상황",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the white curtain edge behind her carrying the lens height,\n\nshe stands facing the white wall wearing nothing, a man pressed behind her, one hand flat on the wall beside her head as he pushes into her from behind,\n\narched back, eyes closed, lips parted in a moan, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-058",
        "title": "뮤즈 노아 58 · 서서 거울 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "서서 하는 상황",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height,\n\nshe stands before the mirror wearing nothing, a man behind her with his hands on her hips, their reflections meeting as he thrusts into her,\n\nsultry half-lidded gaze and soft parted lips, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-059",
        "title": "뮤즈 노아 59 · 서서 샤워 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "서서 하는 상황",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the black chair back beside her carrying the lens height,\n\nshe stands under the shower wearing nothing, a man pressed against her back, clear water running down their bodies as he moves behind her,\n\nflushed cheeks, half-closed eyes and a soft gasp, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-060",
        "title": "뮤즈 노아 60 · 서서 문 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "서서 하는 상황",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the white pillow and closes at her knees, the white sheets beneath her carrying the lens height,\n\nshe stands with her back to the white door wearing nothing, a man pinning her there, his hands on her wrists above her head as he pushes into her,\n\na lazy smile with half-lidded eyes, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-061",
        "title": "뮤즈 노아 61 · 서서 침대 모서리 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "서서 하는 상황",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the hand-drawn accent line behind her carrying the lens height,\n\nshe stands at the white bed's edge wearing nothing, bent forward with her hands on the mattress, a man behind her holding her hips,\n\neyes squeezed shut, mouth open in a silent moan, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-062",
        "title": "뮤즈 노아 62 · 서서 주방 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "서서 하는 상황",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the mirror edge beside her carrying the lens height,\n\nshe stands at the white kitchen counter wearing nothing, a man behind her, her hands gripping the counter edge as he thrusts into her from behind,\n\nteasing smile, tongue touching her lower lip, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-063",
        "title": "뮤즈 노아 63 · 서서 발코니 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "서서 하는 상황",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the black chair back behind her carrying the lens height,\n\nshe stands on the white balcony wearing nothing, a man behind her with his arms around her waist as he moves against her,\n\noverwhelmed expression, head thrown back, mouth open, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-064",
        "title": "뮤즈 노아 64 · 서서 복도 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "서서 하는 상황",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the white floor beneath her carrying the lens height,\n\nshe stands in the white hallway wearing nothing, a man pressing her against the wall, one hand over her mouth as he pushes into her,\n\ncool annoyed blush with half-lidded eyes, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-065",
        "title": "뮤즈 노아 65 · 스푼 자세 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "스푼·옆 자세",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the white curtain edge behind her carrying the lens height,\n\nshe lies on her side on the white bed wearing nothing, a man spooned behind her, his arm draped over her waist as he pushes into her in slow strokes,\n\ndazed pleasure, unfocused eyes and parted lips, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-066",
        "title": "뮤즈 노아 66 · 옆으로 누운 자세 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "스푼·옆 자세",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height,\n\nshe lies on her side wearing nothing, one leg lifted over a man's hip, his hand holding her thigh as he moves against her,\n\nbreathless smile, cheeks flushed, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-067",
        "title": "뮤즈 노아 67 · 소파 스푼 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "스푼·옆 자세",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the black chair back beside her carrying the lens height,\n\nshe lies curled on the black sofa wearing nothing, a man behind her, his hand sliding over her hip as he pushes into her from behind,\n\narched back, eyes closed, lips parted in a moan, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-068",
        "title": "뮤즈 노아 68 · 침대 옆 자세 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "스푼·옆 자세",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the white pillow and closes at her knees, the white sheets beneath her carrying the lens height,\n\nshe lies on her side with her back to a man wearing nothing, his chest pressed to her back, his hips moving in slow deep strokes,\n\nsultry half-lidded gaze and soft parted lips, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-069",
        "title": "뮤즈 노아 69 · 욕조 옆 자세 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "스푼·옆 자세",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the hand-drawn accent line behind her carrying the lens height,\n\nshe lies on her side in the white bath wearing nothing, a man behind her in the clear water, his arm around her waist as he moves against her,\n\nflushed cheeks, half-closed eyes and a soft gasp, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-070",
        "title": "뮤즈 노아 70 · 침대 다리 걸친 옆 자세 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "스푼·옆 자세",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the mirror edge beside her carrying the lens height,\n\nshe lies on her side wearing nothing, her top leg draped over a man's waist, his hand on her ankle as he moves against her,\n\na lazy smile with half-lidded eyes, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-071",
        "title": "뮤즈 노아 71 · 무릎 꿇은 오랄 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "오랄",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "오랄암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the black chair back behind her carrying the lens height,\n\nshe kneels before a seated man wearing nothing, her hands on his thighs, her mouth taking him in slow deep movements while she looks up at him,\n\neyes squeezed shut, mouth open in a silent moan, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-072",
        "title": "뮤즈 노아 72 · 침대 오랄 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "오랄",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "오랄암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the white floor beneath her carrying the lens height,\n\nshe kneels on the white bed wearing nothing, a man lying back before her, her head moving over him in a steady rhythm, one hand gripping the base,\n\nteasing smile, tongue touching her lower lip, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-073",
        "title": "뮤즈 노아 73 · 서서 오랄 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "오랄",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "오랄암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the white curtain edge behind her carrying the lens height,\n\nshe kneels on the white floor wearing nothing, a man standing before her, her hands on his hips as she takes him into her mouth,\n\noverwhelmed expression, head thrown back, mouth open, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-074",
        "title": "뮤즈 노아 74 · 옆 누운 오랄 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "오랄",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "오랄암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height,\n\nshe lies on her side on the white bed wearing nothing, a man kneeling beside her, her mouth working over him while her free hand strokes his thigh,\n\ncool annoyed blush with half-lidded eyes, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-075",
        "title": "뮤즈 노아 75 · 무릎 꿇고 뒤에서 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "오랄",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "오랄암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the black chair back beside her carrying the lens height,\n\nshe kneels on the white bed wearing nothing, a man behind her, his hand in her hair as he guides her head down over him,\n\ndazed pleasure, unfocused eyes and parted lips, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-076",
        "title": "뮤즈 노아 76 · 소파 오랄 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "오랄",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "오랄암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the white pillow and closes at her knees, the white sheets beneath her carrying the lens height,\n\nshe kneels between a seated man's legs on the black sofa wearing nothing, her hands on his knees, her mouth moving over him in a slow rhythm,\n\nbreathless smile, cheeks flushed, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-077",
        "title": "뮤즈 노아 77 · 남자 둘 침대 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "단체·두 명",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the hand-drawn accent line behind her carrying the lens height,\n\nshe lies on the white bed wearing nothing between two men, one kissing her neck while the other moves between her legs, her hands gripping the white sheets,\n\narched back, eyes closed, lips parted in a moan, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-078",
        "title": "뮤즈 노아 78 · 남자 둘 소파 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "단체·두 명",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the mirror edge beside her carrying the lens height,\n\nshe kneels on the black sofa wearing nothing between two men, one behind her thrusting into her while the other stands before her, her mouth taking him in,\n\nsultry half-lidded gaze and soft parted lips, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-079",
        "title": "뮤즈 노아 79 · 남자 둘 샤워 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "단체·두 명",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the black chair back behind her carrying the lens height,\n\nshe stands under the shower wearing nothing between two men, clear water running down their bodies, one behind her and one kissing her chest,\n\nflushed cheeks, half-closed eyes and a soft gasp, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-080",
        "title": "뮤즈 노아 80 · 남자 둘 침대 동시 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "단체·두 명",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the white floor beneath her carrying the lens height,\n\nshe lies on her back wearing nothing while one man pushes into her and another kneels beside her head, her hand wrapping around him as she takes him into her mouth,\n\na lazy smile with half-lidded eyes, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-081",
        "title": "뮤즈 노아 81 · 남자 둘 거울 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "단체·두 명",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the white curtain edge behind her carrying the lens height,\n\nshe stands before the mirror wearing nothing between two men, one behind her holding her hips while the other kisses her throat,\n\neyes squeezed shut, mouth open in a silent moan, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-082",
        "title": "뮤즈 노아 82 · 남자 둘 책상 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "단체·두 명",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height,\n\nshe bends over the white desk wearing nothing while one man thrusts into her from behind and another stands before her, her hands gripping the desk edge,\n\nteasing smile, tongue touching her lower lip, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-083",
        "title": "뮤즈 노아 83 · 남자 둘 욕조 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "단체·두 명",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the black chair back beside her carrying the lens height,\n\nshe reclines in the white bath wearing nothing between two men, one kissing her shoulder while the other's hands slide over her body under the clear water,\n\noverwhelmed expression, head thrown back, mouth open, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-084",
        "title": "뮤즈 노아 84 · 남자 둘 침대 기승위 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "단체·두 명",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the white pillow and closes at her knees, the white sheets beneath her carrying the lens height,\n\nshe rides one man lying on the white bed wearing nothing while another kneels behind her, his hands on her waist as he pushes into her from behind,\n\ncool annoyed blush with half-lidded eyes, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-085",
        "title": "뮤즈 노아 85 · 남자 둘 서서 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "단체·두 명",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the hand-drawn accent line behind her carrying the lens height,\n\nshe stands between two men wearing nothing, one pressed to her front and one to her back, their hands roaming over her bare skin,\n\ndazed pleasure, unfocused eyes and parted lips, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-086",
        "title": "뮤즈 노아 86 · 남자 둘 바닥 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "단체·두 명",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the mirror edge beside her carrying the lens height,\n\nshe lies on the white rug wearing nothing between two men, one moving over her while the other kneels beside her, her hand stroking him,\n\nbreathless smile, cheeks flushed, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-087",
        "title": "뮤즈 노아 87 · 남자 셋 침대 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "단체·세 명 이상",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the black chair back behind her carrying the lens height,\n\nshe lies on the white bed wearing nothing surrounded by three men, one moving between her legs, one kissing her chest, one guiding her hand to him,\n\narched back, eyes closed, lips parted in a moan, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-088",
        "title": "뮤즈 노아 88 · 남자 셋 소파 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "단체·세 명 이상",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the white floor beneath her carrying the lens height,\n\nshe kneels on the black sofa wearing nothing among three men, one behind her, one before her mouth, one holding her hand to his chest,\n\nsultry half-lidded gaze and soft parted lips, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-089",
        "title": "뮤즈 노아 89 · 남자 셋 방 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "단체·세 명 이상",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the white curtain edge behind her carrying the lens height,\n\nshe stands in the white room wearing nothing surrounded by three men in black shirts, hands on her bare body from every side, her head thrown back,\n\nflushed cheeks, half-closed eyes and a soft gasp, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-090",
        "title": "뮤즈 노아 90 · 남자 셋 욕실 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "단체·세 명 이상",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height,\n\nshe kneels on the white bathroom tiles wearing nothing among three men, steam around them, one behind her while the others crowd close,\n\na lazy smile with half-lidded eyes, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-091",
        "title": "뮤즈 노아 91 · 남자 셋 침대 동시 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "단체·세 명 이상",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the black chair back beside her carrying the lens height,\n\nshe lies on her back wearing nothing while three men take turns, one between her legs, one at her mouth, one caressing her breast,\n\neyes squeezed shut, mouth open in a silent moan, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-092",
        "title": "뮤즈 노아 92 · 남자 셋 서서 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "단체·세 명 이상",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the white pillow and closes at her knees, the white sheets beneath her carrying the lens height,\n\nshe stands against the white wall wearing nothing surrounded by three men, one thrusting into her from behind while another kisses her throat,\n\nteasing smile, tongue touching her lower lip, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-093",
        "title": "뮤즈 노아 93 · 란제리 유혹 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "유혹·란제리",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the hand-drawn accent line behind her carrying the lens height,\n\nshe leans against the white doorframe in a black lace bra and matching briefs, one strap slipped off her shoulder, her fingers toying with the clasp as she looks back,\n\noverwhelmed expression, head thrown back, mouth open, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-094",
        "title": "뮤즈 노아 94 · 젖은 셔츠 유혹 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "유혹·란제리",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the mirror edge beside her carrying the lens height,\n\nshe stands in the white room wearing a soaked white shirt hanging open over a black satin bra, clear water dripping down her collarbone, one hand wringing the shirt hem,\n\ncool annoyed blush with half-lidded eyes, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-095",
        "title": "뮤즈 노아 95 · 침대 란제리 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "유혹·란제리",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the black chair back behind her carrying the lens height,\n\nshe lies on the white bed in a sheer black babydoll, the hem ridden up her thighs, one hand sliding down her stomach as she arches her back,\n\ndazed pleasure, unfocused eyes and parted lips, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-096",
        "title": "뮤즈 노아 96 · 욕실 수건 유혹 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "유혹·란제리",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the white floor beneath her carrying the lens height,\n\nshe stands in the white bathroom wrapped in a white towel that has slipped low on her hips, steam around her bare shoulders, one hand holding the towel in place,\n\nbreathless smile, cheeks flushed, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-097",
        "title": "뮤즈 노아 97 · 거울 란제리 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "유혹·란제리",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the white curtain edge behind her carrying the lens height,\n\nshe stands before the mirror in a black lace bodysuit, one leg propped on the stool, her hands smoothing the lace over her hips,\n\narched back, eyes closed, lips parted in a moan, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-098",
        "title": "뮤즈 노아 98 · 소파 비키니 유혹 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "유혹·란제리",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height,\n\nshe reclines on the black lounger in a glossy black strappy bikini, one string untied and draped down her arm, clear water droplets on her waist,\n\nsultry half-lidded gaze and soft parted lips, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-099",
        "title": "뮤즈 노아 99 · 침실 슬립 유혹 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "유혹·란제리",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the black chair back beside her carrying the lens height,\n\nshe sits on the edge of the white bed in a thin black silk slip dress, the strap fallen off one shoulder, her legs crossed as she leans toward the viewer,\n\nflushed cheeks, half-closed eyes and a soft gasp, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-100",
        "title": "뮤즈 노아 100 · 주방 앞치마 유혹 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "유혹·란제리",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the white pillow and closes at her knees, the white sheets beneath her carrying the lens height,\n\nshe stands in the white kitchen wearing only a white apron over bare skin, the ties loose at her back, one hand holding a white cup as she looks over her shoulder,\n\na lazy smile with half-lidded eyes, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T001",
        "title": "뮤즈 노아 T01 · 타월·거울 앞 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the hand-drawn accent line behind her carrying the lens height,\n\nshe stands before the tall mirror wearing a white towel wrapped around her body, the towel slipped low on her hips, one hand holding it in place, as she looks at her own reflection,\n\ndazed pleasure, unfocused eyes and parted lips, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T002",
        "title": "뮤즈 노아 T02 · 타월·침대 가장자리 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the mirror edge beside her carrying the lens height,\n\nshe sits on the edge of the white bed wearing a white towel wrapped around her body, the towel slipped low on her hips, one hand holding it in place, as she leans toward the viewer,\n\nbreathless smile, cheeks flushed, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T003",
        "title": "뮤즈 노아 T03 · 타월·소파 위 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the black chair back behind her carrying the lens height,\n\nshe reclines on the black sofa wearing a white towel wrapped around her body, the towel slipped low on her hips, one hand holding it in place, as she arches her back,\n\narched back, eyes closed, lips parted in a moan, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T004",
        "title": "뮤즈 노아 T04 · 타월·창가 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the white floor beneath her carrying the lens height,\n\nshe stands at the white window wearing a white towel wrapped around her body, the towel slipped low on her hips, one hand holding it in place, as she looks over her shoulder,\n\nsultry half-lidded gaze and soft parted lips, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T005",
        "title": "뮤즈 노아 T05 · 타월·바닥 무릎 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the white curtain edge behind her carrying the lens height,\n\nshe kneels on the white rug wearing a white towel wrapped around her body, the towel slipped low on her hips, one hand holding it in place, as she looks up with half-lidded eyes,\n\nflushed cheeks, half-closed eyes and a soft gasp, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T006",
        "title": "뮤즈 노아 T06 · 시트·거울 앞 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height,\n\nshe stands before the tall mirror wearing a white sheet wrapped around her body, the sheet slipping from one shoulder, one hand holding it to her chest, as she looks at her own reflection,\n\na lazy smile with half-lidded eyes, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T007",
        "title": "뮤즈 노아 T07 · 시트·침대 가장자리 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the black chair back beside her carrying the lens height,\n\nshe sits on the edge of the white bed wearing a white sheet wrapped around her body, the sheet slipping from one shoulder, one hand holding it to her chest, as she leans toward the viewer,\n\neyes squeezed shut, mouth open in a silent moan, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T008",
        "title": "뮤즈 노아 T08 · 시트·소파 위 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the white pillow and closes at her knees, the white sheets beneath her carrying the lens height,\n\nshe reclines on the black sofa wearing a white sheet wrapped around her body, the sheet slipping from one shoulder, one hand holding it to her chest, as she arches her back,\n\nteasing smile, tongue touching her lower lip, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T009",
        "title": "뮤즈 노아 T09 · 시트·창가 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the hand-drawn accent line behind her carrying the lens height,\n\nshe stands at the white window wearing a white sheet wrapped around her body, the sheet slipping from one shoulder, one hand holding it to her chest, as she looks over her shoulder,\n\noverwhelmed expression, head thrown back, mouth open, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T010",
        "title": "뮤즈 노아 T10 · 시트·바닥 무릎 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the mirror edge beside her carrying the lens height,\n\nshe kneels on the white rug wearing a white sheet wrapped around her body, the sheet slipping from one shoulder, one hand holding it to her chest, as she looks up with half-lidded eyes,\n\ncool annoyed blush with half-lidded eyes, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T011",
        "title": "뮤즈 노아 T11 · 젖은 셔츠·거울 앞 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the black chair back behind her carrying the lens height,\n\nshe stands before the tall mirror wearing a soaked white shirt hanging open over a black satin bra, clear water dripping down her collarbone, one hand wringing the shirt hem, as she looks at her own reflection,\n\ndazed pleasure, unfocused eyes and parted lips, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T012",
        "title": "뮤즈 노아 T12 · 젖은 셔츠·침대 가장자리 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the white floor beneath her carrying the lens height,\n\nshe sits on the edge of the white bed wearing a soaked white shirt hanging open over a black satin bra, clear water dripping down her collarbone, one hand wringing the shirt hem, as she leans toward the viewer,\n\nbreathless smile, cheeks flushed, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T013",
        "title": "뮤즈 노아 T13 · 젖은 셔츠·소파 위 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the white curtain edge behind her carrying the lens height,\n\nshe reclines on the black sofa wearing a soaked white shirt hanging open over a black satin bra, clear water dripping down her collarbone, one hand wringing the shirt hem, as she arches her back,\n\narched back, eyes closed, lips parted in a moan, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T014",
        "title": "뮤즈 노아 T14 · 젖은 셔츠·창가 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height,\n\nshe stands at the white window wearing a soaked white shirt hanging open over a black satin bra, clear water dripping down her collarbone, one hand wringing the shirt hem, as she looks over her shoulder,\n\nsultry half-lidded gaze and soft parted lips, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T015",
        "title": "뮤즈 노아 T15 · 젖은 셔츠·바닥 무릎 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the black chair back beside her carrying the lens height,\n\nshe kneels on the white rug wearing a soaked white shirt hanging open over a black satin bra, clear water dripping down her collarbone, one hand wringing the shirt hem, as she looks up with half-lidded eyes,\n\nflushed cheeks, half-closed eyes and a soft gasp, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T016",
        "title": "뮤즈 노아 T16 · 슬립·거울 앞 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the white pillow and closes at her knees, the white sheets beneath her carrying the lens height,\n\nshe stands before the tall mirror wearing a thin black silk slip dress, one strap fallen off her shoulder, the hem riding up her thighs, as she looks at her own reflection,\n\na lazy smile with half-lidded eyes, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T017",
        "title": "뮤즈 노아 T17 · 슬립·침대 가장자리 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the hand-drawn accent line behind her carrying the lens height,\n\nshe sits on the edge of the white bed wearing a thin black silk slip dress, one strap fallen off her shoulder, the hem riding up her thighs, as she leans toward the viewer,\n\neyes squeezed shut, mouth open in a silent moan, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T018",
        "title": "뮤즈 노아 T18 · 슬립·소파 위 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the mirror edge beside her carrying the lens height,\n\nshe reclines on the black sofa wearing a thin black silk slip dress, one strap fallen off her shoulder, the hem riding up her thighs, as she arches her back,\n\nteasing smile, tongue touching her lower lip, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T019",
        "title": "뮤즈 노아 T19 · 슬립·창가 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the black chair back behind her carrying the lens height,\n\nshe stands at the white window wearing a thin black silk slip dress, one strap fallen off her shoulder, the hem riding up her thighs, as she looks over her shoulder,\n\noverwhelmed expression, head thrown back, mouth open, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T020",
        "title": "뮤즈 노아 T20 · 슬립·바닥 무릎 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the white floor beneath her carrying the lens height,\n\nshe kneels on the white rug wearing a thin black silk slip dress, one strap fallen off her shoulder, the hem riding up her thighs, as she looks up with half-lidded eyes,\n\ncool annoyed blush with half-lidded eyes, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T021",
        "title": "뮤즈 노아 T21 · 란제리·거울 앞 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the white curtain edge behind her carrying the lens height,\n\nshe stands before the tall mirror wearing a black lace bra and matching briefs, one strap slipped off her shoulder, her fingers toying with the clasp, as she looks at her own reflection,\n\ndazed pleasure, unfocused eyes and parted lips, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T022",
        "title": "뮤즈 노아 T22 · 란제리·침대 가장자리 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height,\n\nshe sits on the edge of the white bed wearing a black lace bra and matching briefs, one strap slipped off her shoulder, her fingers toying with the clasp, as she leans toward the viewer,\n\nbreathless smile, cheeks flushed, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T023",
        "title": "뮤즈 노아 T23 · 란제리·소파 위 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the black chair back beside her carrying the lens height,\n\nshe reclines on the black sofa wearing a black lace bra and matching briefs, one strap slipped off her shoulder, her fingers toying with the clasp, as she arches her back,\n\narched back, eyes closed, lips parted in a moan, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T024",
        "title": "뮤즈 노아 T24 · 란제리·창가 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the white pillow and closes at her knees, the white sheets beneath her carrying the lens height,\n\nshe stands at the white window wearing a black lace bra and matching briefs, one strap slipped off her shoulder, her fingers toying with the clasp, as she looks over her shoulder,\n\nsultry half-lidded gaze and soft parted lips, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T025",
        "title": "뮤즈 노아 T25 · 란제리·바닥 무릎 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the hand-drawn accent line behind her carrying the lens height,\n\nshe kneels on the white rug wearing a black lace bra and matching briefs, one strap slipped off her shoulder, her fingers toying with the clasp, as she looks up with half-lidded eyes,\n\nflushed cheeks, half-closed eyes and a soft gasp, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T026",
        "title": "뮤즈 노아 T26 · 비키니·거울 앞 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the mirror edge beside her carrying the lens height,\n\nshe stands before the tall mirror wearing a glossy black strappy bikini, one string untied and draped down her arm, clear water droplets on her waist, as she looks at her own reflection,\n\na lazy smile with half-lidded eyes, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T027",
        "title": "뮤즈 노아 T27 · 비키니·침대 가장자리 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the black chair back behind her carrying the lens height,\n\nshe sits on the edge of the white bed wearing a glossy black strappy bikini, one string untied and draped down her arm, clear water droplets on her waist, as she leans toward the viewer,\n\neyes squeezed shut, mouth open in a silent moan, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T028",
        "title": "뮤즈 노아 T28 · 비키니·소파 위 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the white floor beneath her carrying the lens height,\n\nshe reclines on the black sofa wearing a glossy black strappy bikini, one string untied and draped down her arm, clear water droplets on her waist, as she arches her back,\n\nteasing smile, tongue touching her lower lip, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T029",
        "title": "뮤즈 노아 T29 · 비키니·창가 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the white curtain edge behind her carrying the lens height,\n\nshe stands at the white window wearing a glossy black strappy bikini, one string untied and draped down her arm, clear water droplets on her waist, as she looks over her shoulder,\n\noverwhelmed expression, head thrown back, mouth open, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T030",
        "title": "뮤즈 노아 T30 · 비키니·바닥 무릎 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height,\n\nshe kneels on the white rug wearing a glossy black strappy bikini, one string untied and draped down her arm, clear water droplets on her waist, as she looks up with half-lidded eyes,\n\ncool annoyed blush with half-lidded eyes, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T031",
        "title": "뮤즈 노아 T31 · 가운·거울 앞 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the black chair back beside her carrying the lens height,\n\nshe stands before the tall mirror wearing a white bathrobe hanging open over a black lace bra, the belt loose at her waist, one hand holding the robe shut, as she looks at her own reflection,\n\ndazed pleasure, unfocused eyes and parted lips, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T032",
        "title": "뮤즈 노아 T32 · 가운·침대 가장자리 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the white pillow and closes at her knees, the white sheets beneath her carrying the lens height,\n\nshe sits on the edge of the white bed wearing a white bathrobe hanging open over a black lace bra, the belt loose at her waist, one hand holding the robe shut, as she leans toward the viewer,\n\nbreathless smile, cheeks flushed, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T033",
        "title": "뮤즈 노아 T33 · 가운·소파 위 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the hand-drawn accent line behind her carrying the lens height,\n\nshe reclines on the black sofa wearing a white bathrobe hanging open over a black lace bra, the belt loose at her waist, one hand holding the robe shut, as she arches her back,\n\narched back, eyes closed, lips parted in a moan, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T034",
        "title": "뮤즈 노아 T34 · 가운·창가 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the mirror edge beside her carrying the lens height,\n\nshe stands at the white window wearing a white bathrobe hanging open over a black lace bra, the belt loose at her waist, one hand holding the robe shut, as she looks over her shoulder,\n\nsultry half-lidded gaze and soft parted lips, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T035",
        "title": "뮤즈 노아 T35 · 가운·바닥 무릎 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the black chair back behind her carrying the lens height,\n\nshe kneels on the white rug wearing a white bathrobe hanging open over a black lace bra, the belt loose at her waist, one hand holding the robe shut, as she looks up with half-lidded eyes,\n\nflushed cheeks, half-closed eyes and a soft gasp, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T036",
        "title": "뮤즈 노아 T36 · 앞치마·거울 앞 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the white floor beneath her carrying the lens height,\n\nshe stands before the tall mirror wearing a white apron worn over bare skin, the ties loose at her back, one hand holding a white cup, as she looks at her own reflection,\n\na lazy smile with half-lidded eyes, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T037",
        "title": "뮤즈 노아 T37 · 앞치마·침대 가장자리 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the white curtain edge behind her carrying the lens height,\n\nshe sits on the edge of the white bed wearing a white apron worn over bare skin, the ties loose at her back, one hand holding a white cup, as she leans toward the viewer,\n\neyes squeezed shut, mouth open in a silent moan, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T038",
        "title": "뮤즈 노아 T38 · 앞치마·소파 위 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height,\n\nshe reclines on the black sofa wearing a white apron worn over bare skin, the ties loose at her back, one hand holding a white cup, as she arches her back,\n\nteasing smile, tongue touching her lower lip, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T039",
        "title": "뮤즈 노아 T39 · 앞치마·창가 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the black chair back beside her carrying the lens height,\n\nshe stands at the white window wearing a white apron worn over bare skin, the ties loose at her back, one hand holding a white cup, as she looks over her shoulder,\n\noverwhelmed expression, head thrown back, mouth open, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T040",
        "title": "뮤즈 노아 T40 · 앞치마·바닥 무릎 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the white pillow and closes at her knees, the white sheets beneath her carrying the lens height,\n\nshe kneels on the white rug wearing a white apron worn over bare skin, the ties loose at her back, one hand holding a white cup, as she looks up with half-lidded eyes,\n\ncool annoyed blush with half-lidded eyes, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T041",
        "title": "뮤즈 노아 T41 · 거품 목욕·거울 앞 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the hand-drawn accent line behind her carrying the lens height,\n\nshe stands before the tall mirror wearing a white bath full of foam, bubbles clinging to her bare shoulders, one hand trailing through the foam, as she looks at her own reflection,\n\ndazed pleasure, unfocused eyes and parted lips, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T042",
        "title": "뮤즈 노아 T42 · 거품 목욕·침대 가장자리 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the mirror edge beside her carrying the lens height,\n\nshe sits on the edge of the white bed wearing a white bath full of foam, bubbles clinging to her bare shoulders, one hand trailing through the foam, as she leans toward the viewer,\n\nbreathless smile, cheeks flushed, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T043",
        "title": "뮤즈 노아 T43 · 거품 목욕·소파 위 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the black chair back behind her carrying the lens height,\n\nshe reclines on the black sofa wearing a white bath full of foam, bubbles clinging to her bare shoulders, one hand trailing through the foam, as she arches her back,\n\narched back, eyes closed, lips parted in a moan, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T044",
        "title": "뮤즈 노아 T44 · 거품 목욕·창가 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the white floor beneath her carrying the lens height,\n\nshe stands at the white window wearing a white bath full of foam, bubbles clinging to her bare shoulders, one hand trailing through the foam, as she looks over her shoulder,\n\nsultry half-lidded gaze and soft parted lips, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T045",
        "title": "뮤즈 노아 T45 · 거품 목욕·바닥 무릎 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the white curtain edge behind her carrying the lens height,\n\nshe kneels on the white rug wearing a white bath full of foam, bubbles clinging to her bare shoulders, one hand trailing through the foam, as she looks up with half-lidded eyes,\n\nflushed cheeks, half-closed eyes and a soft gasp, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T046",
        "title": "뮤즈 노아 T46 · 손으로 가리기·거울 앞 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height,\n\nshe stands before the tall mirror wearing her long jet-black hair and both hands covering her bare chest, her arms crossed tightly over her chest, as she looks at her own reflection,\n\na lazy smile with half-lidded eyes, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T047",
        "title": "뮤즈 노아 T47 · 손으로 가리기·침대 가장자리 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the black chair back beside her carrying the lens height,\n\nshe sits on the edge of the white bed wearing her long jet-black hair and both hands covering her bare chest, her arms crossed tightly over her chest, as she leans toward the viewer,\n\neyes squeezed shut, mouth open in a silent moan, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T048",
        "title": "뮤즈 노아 T48 · 손으로 가리기·소파 위 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the white pillow and closes at her knees, the white sheets beneath her carrying the lens height,\n\nshe reclines on the black sofa wearing her long jet-black hair and both hands covering her bare chest, her arms crossed tightly over her chest, as she arches her back,\n\nteasing smile, tongue touching her lower lip, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T049",
        "title": "뮤즈 노아 T49 · 손으로 가리기·창가 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the hand-drawn accent line behind her carrying the lens height,\n\nshe stands at the white window wearing her long jet-black hair and both hands covering her bare chest, her arms crossed tightly over her chest, as she looks over her shoulder,\n\noverwhelmed expression, head thrown back, mouth open, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      },
      {
        "id": "MU-NOA-T050",
        "title": "뮤즈 노아 T50 · 손으로 가리기·바닥 무릎 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "NOA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA cool confident adult woman in her early 20s with long glossy jet-black wavy hair, light bangs, sharp cobalt-blue eyes, a thin silver chain earring, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the mirror edge beside her carrying the lens height,\n\nshe kneels on the white rug wearing her long jet-black hair and both hands covering her bare chest, her arms crossed tightly over her chest, as she looks up with half-lidded eyes,\n\ncool annoyed blush with half-lidded eyes, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and cobalt-blue color palette."
      }
    ],
    "vera": [
      {
        "id": "MU-VERA-001",
        "title": "뮤즈 베라 01 · 거울 앞 자기만족 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "혼자 하는 상황",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the black chair back beside her carrying the lens height,\n\nshe stands before the tall mirror wearing nothing, one hand sliding down her own stomach while the other cups her breast, her hips rocking slowly against her own touch,\n\noverwhelmed expression, head thrown back, mouth open, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-002",
        "title": "뮤즈 베라 02 · 샤워 자위 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "혼자 하는 상황",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the white pillow and closes at her knees, the white sheets beneath her carrying the lens height,\n\nshe stands beneath the shower head wearing nothing, clear water streaming down her bare body, one hand braced on the white tiles while the other moves between her thighs, her head tilted back under the spray,\n\ncool annoyed blush with half-lidded eyes, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-003",
        "title": "뮤즈 베라 03 · 침대 위 자위 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "혼자 하는 상황",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the hand-drawn accent line behind her carrying the lens height,\n\nshe lies on her back on the white bed wearing nothing, knees drawn up and falling open, one hand teasing her own breast while the other moves in a slow steady rhythm between her legs,\n\ndazed pleasure, unfocused eyes and parted lips, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-004",
        "title": "뮤즈 베라 04 · 소파 위 자위 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "혼자 하는 상황",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the mirror edge beside her carrying the lens height,\n\nshe reclines on the black leather sofa wearing nothing, one leg hooked over the armrest, her fingers moving in slow circles while her other hand grips the cushion,\n\nbreathless smile, cheeks flushed, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-005",
        "title": "뮤즈 베라 05 · 욕조 자위 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "혼자 하는 상황",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the black chair back behind her carrying the lens height,\n\nshe sinks into the white bath wearing nothing, clear water around her bare shoulders, one hand sliding under the water while her head rests back on the rim,\n\narched back, eyes closed, lips parted in a moan, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-006",
        "title": "뮤즈 베라 06 · 창가 자위 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "혼자 하는 상황",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the white floor beneath her carrying the lens height,\n\nshe kneels on the white window seat wearing nothing, one hand pressed to the glass while the other moves between her thighs,\n\nsultry half-lidded gaze and soft parted lips, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-007",
        "title": "뮤즈 베라 07 · 의자 자위 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "혼자 하는 상황",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the white curtain edge behind her carrying the lens height,\n\nshe sits astride the black wooden chair wearing nothing, facing its back, her hands gripping the top rail as her hips roll in slow circles,\n\nflushed cheeks, half-closed eyes and a soft gasp, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-008",
        "title": "뮤즈 베라 08 · 바닥 자위 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "혼자 하는 상황",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height,\n\nshe lies on the white rug wearing nothing, one arm thrown over her eyes, her free hand moving steadily while her hips lift off the floor,\n\na lazy smile with half-lidded eyes, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-009",
        "title": "뮤즈 베라 09 · 침대 엎드린 자위 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "혼자 하는 상황",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the black chair back beside her carrying the lens height,\n\nshe lies face down on the white bed wearing nothing, a white pillow clutched to her chest, her hips grinding slowly against the mattress edge,\n\neyes squeezed shut, mouth open in a silent moan, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-010",
        "title": "뮤즈 베라 10 · 드레싱룸 자위 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "혼자 하는 상황",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the white pillow and closes at her knees, the white sheets beneath her carrying the lens height,\n\nshe sits before the vanity mirror wearing nothing but black stockings, one leg propped on the stool, her fingers moving while she watches herself in the glass,\n\nteasing smile, tongue touching her lower lip, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-011",
        "title": "뮤즈 베라 11 · 수건 자위 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "혼자 하는 상황",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the hand-drawn accent line behind her carrying the lens height,\n\nshe sits on the white bed wrapped only in a loose white towel that has slipped open, one hand holding the towel to her chest while the other moves beneath it,\n\noverwhelmed expression, head thrown back, mouth open, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-012",
        "title": "뮤즈 베라 12 · 베개 자위 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "혼자 하는 상황",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the mirror edge beside her carrying the lens height,\n\nshe lies on her stomach hugging a white pillow wearing nothing, her hips pressing and rocking against the pillow in a slow rhythm,\n\ncool annoyed blush with half-lidded eyes, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-013",
        "title": "뮤즈 베라 13 · 욕실 거울 자위 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "혼자 하는 상황",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the black chair back behind her carrying the lens height,\n\nshe leans against the white bathroom sink wearing nothing, one hand gripping the counter while the other moves between her legs,\n\ndazed pleasure, unfocused eyes and parted lips, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-014",
        "title": "뮤즈 베라 14 · 침대 옆 자위 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "혼자 하는 상황",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the white floor beneath her carrying the lens height,\n\nshe kneels beside the white bed wearing nothing, elbows on the mattress, one hand moving between her thighs while her forehead rests on her folded arms,\n\nbreathless smile, cheeks flushed, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-015",
        "title": "뮤즈 베라 15 · 소파 등받이 자위 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "혼자 하는 상황",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the white curtain edge behind her carrying the lens height,\n\nshe kneels on the black sofa wearing nothing, facing the backrest, her hands gripping it while her hips rock against the cushion edge,\n\narched back, eyes closed, lips parted in a moan, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-016",
        "title": "뮤즈 베라 16 · 책상 자위 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "혼자 하는 상황",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height,\n\nshe sits on the edge of the white desk wearing nothing, legs dangling, one hand braced behind her while the other moves in a steady rhythm,\n\nsultry half-lidded gaze and soft parted lips, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-017",
        "title": "뮤즈 베라 17 · 침대 무릎 자위 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "혼자 하는 상황",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the black chair back beside her carrying the lens height,\n\nshe kneels on the white bed wearing nothing, one hand on the headboard, her hips rocking slowly as her other hand moves between her thighs,\n\nflushed cheeks, half-closed eyes and a soft gasp, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-018",
        "title": "뮤즈 베라 18 · 거울 앞 의자 자위 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "혼자 하는 상황",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "유사성행위"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the white pillow and closes at her knees, the white sheets beneath her carrying the lens height,\n\nshe sits astride the black chair before the tall mirror wearing nothing, facing the glass, her hands gripping the chair back as her hips roll in slow circles,\n\na lazy smile with half-lidded eyes, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-019",
        "title": "뮤즈 베라 19 · 침대 정상위 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "정상위",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the hand-drawn accent line behind her carrying the lens height,\n\nshe lies on her back on the white bed wearing nothing while a man in a black shirt kneels between her legs, his hands holding her hips as he pushes into her in a slow deep rhythm, her legs wrapped around his waist,\n\neyes squeezed shut, mouth open in a silent moan, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-020",
        "title": "뮤즈 베라 20 · 호텔 정상위 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "정상위",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the mirror edge beside her carrying the lens height,\n\nshe lies on the white bed wearing nothing while a man leans over her, one arm braced beside her head, his hips moving against hers as she arches her back and clutches his shoulders,\n\nteasing smile, tongue touching her lower lip, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-021",
        "title": "뮤즈 베라 21 · 소파 정상위 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "정상위",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the black chair back behind her carrying the lens height,\n\nshe lies back on the black sofa wearing nothing while a man kneels between her thighs, his hands pinning her wrists to the cushions as he thrusts into her,\n\noverwhelmed expression, head thrown back, mouth open, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-022",
        "title": "뮤즈 베라 22 · 바닥 정상위 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "정상위",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the white floor beneath her carrying the lens height,\n\nshe lies on the white rug wearing nothing while a man lies over her, their bodies pressed together, his hips rolling against hers as her fingers dig into his back,\n\ncool annoyed blush with half-lidded eyes, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-023",
        "title": "뮤즈 베라 23 · 욕조 정상위 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "정상위",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the white curtain edge behind her carrying the lens height,\n\nshe lies back in the white bath wearing nothing, clear water lapping at her bare skin, while a man kneels between her legs and pushes into her under the water,\n\ndazed pleasure, unfocused eyes and parted lips, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-024",
        "title": "뮤즈 베라 24 · 침대 다리 올린 정상위 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "정상위",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height,\n\nshe lies on her back with her legs hooked over a man's shoulders wearing nothing, his hands gripping her ankles as he drives into her,\n\nbreathless smile, cheeks flushed, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-025",
        "title": "뮤즈 베라 25 · 책상 정상위 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "정상위",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the black chair back beside her carrying the lens height,\n\nshe lies back on the white desk wearing nothing, a man standing between her legs, his hands holding her thighs as he thrusts into her,\n\narched back, eyes closed, lips parted in a moan, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-026",
        "title": "뮤즈 베라 26 · 카펫 정상위 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "정상위",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the white pillow and closes at her knees, the white sheets beneath her carrying the lens height,\n\nshe lies on the white carpet wearing nothing while a man settles between her legs, his weight pressing her into the floor as their hips meet,\n\nsultry half-lidded gaze and soft parted lips, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-027",
        "title": "뮤즈 베라 27 · 침대 이불 정상위 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "정상위",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the hand-drawn accent line behind her carrying the lens height,\n\nshe lies half-buried in the tangled white sheets wearing nothing while a man moves over her, one hand tangled in her hair, his hips working in a steady rhythm,\n\nflushed cheeks, half-closed eyes and a soft gasp, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-028",
        "title": "뮤즈 베라 28 · 창가 정상위 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "정상위",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the mirror edge beside her carrying the lens height,\n\nshe lies on the white window seat wearing nothing while a man kneels over her, his hands framing her face as he pushes into her,\n\na lazy smile with half-lidded eyes, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-029",
        "title": "뮤즈 베라 29 · 침대 느린 정상위 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "정상위",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the black chair back behind her carrying the lens height,\n\nshe lies on her back wearing nothing, a man moving over her in slow deep strokes, her hands sliding down his back as she lifts her hips to meet him,\n\neyes squeezed shut, mouth open in a silent moan, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-030",
        "title": "뮤즈 베라 30 · 소파 팔걸이 정상위 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "정상위",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the white floor beneath her carrying the lens height,\n\nshe lies across the black sofa arm wearing nothing while a man stands between her legs, his hands on her waist as he thrusts into her,\n\nteasing smile, tongue touching her lower lip, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-031",
        "title": "뮤즈 베라 31 · 기승위 침대 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "기승위",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the white curtain edge behind her carrying the lens height,\n\nshe rides on top of a man lying on the white bed wearing nothing, her hands braced on his chest, her hips rolling in slow circles as she takes him deep,\n\noverwhelmed expression, head thrown back, mouth open, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-032",
        "title": "뮤즈 베라 32 · 기승위 소파 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "기승위",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height,\n\nshe straddles a man seated on the black sofa wearing nothing, her knees on either side of his hips, her hands gripping the backrest as she bounces gently,\n\ncool annoyed blush with half-lidded eyes, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-033",
        "title": "뮤즈 베라 33 · 기승위 의자 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "기승위",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the black chair back beside her carrying the lens height,\n\nshe rides a man seated on the black wooden chair wearing nothing, her arms around his neck, her hips grinding against him,\n\ndazed pleasure, unfocused eyes and parted lips, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-034",
        "title": "뮤즈 베라 34 · 기승위 역방향 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "기승위",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the white pillow and closes at her knees, the white sheets beneath her carrying the lens height,\n\nshe rides a man lying on the white bed facing away from him wearing nothing, her hands on his shins, her hips moving in a slow steady rhythm,\n\nbreathless smile, cheeks flushed, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-035",
        "title": "뮤즈 베라 35 · 기승위 욕조 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "기승위",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the hand-drawn accent line behind her carrying the lens height,\n\nshe straddles a man reclining in the white bath wearing nothing, clear water splashing around them, her hands on his shoulders as she rides him,\n\narched back, eyes closed, lips parted in a moan, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-036",
        "title": "뮤즈 베라 36 · 기승위 바닥 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "기승위",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the mirror edge beside her carrying the lens height,\n\nshe rides a man lying on the white rug wearing nothing, her hair falling forward over her shoulders, her hips rolling as she leans down to kiss him,\n\nsultry half-lidded gaze and soft parted lips, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-037",
        "title": "뮤즈 베라 37 · 기승위 침대 머리 젖힘 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "기승위",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the black chair back behind her carrying the lens height,\n\nshe rides a man on the white bed wearing nothing, her head thrown back, her hands tangled in her own hair as her hips move in a fast rhythm,\n\nflushed cheeks, half-closed eyes and a soft gasp, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-038",
        "title": "뮤즈 베라 38 · 기승위 소파 팔걸이 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "기승위",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the white floor beneath her carrying the lens height,\n\nshe straddles a man on the black sofa wearing nothing, one hand on the armrest for balance, her hips grinding slowly against him,\n\na lazy smile with half-lidded eyes, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-039",
        "title": "뮤즈 베라 39 · 기승위 창가 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "기승위",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the white curtain edge behind her carrying the lens height,\n\nshe rides a man seated on the white window seat wearing nothing, her hands pressed to the glass as she moves,\n\neyes squeezed shut, mouth open in a silent moan, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-040",
        "title": "뮤즈 베라 40 · 기승위 느린 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "기승위",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height,\n\nshe rides a man lying on the white bed wearing nothing, moving in slow deep circles, her hands sliding down her own stomach,\n\nteasing smile, tongue touching her lower lip, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-041",
        "title": "뮤즈 베라 41 · 기승위 카운터 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "기승위",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the black chair back beside her carrying the lens height,\n\nshe rides a man seated on the white kitchen counter wearing nothing, her hands on his shoulders, her hips rolling as the counter shakes beneath them,\n\noverwhelmed expression, head thrown back, mouth open, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-042",
        "title": "뮤즈 베라 42 · 기승위 의자 뒤 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "기승위",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the white pillow and closes at her knees, the white sheets beneath her carrying the lens height,\n\nshe rides a man seated in the black armchair wearing nothing, her back to his chest, his hands on her waist guiding her hips,\n\ncool annoyed blush with half-lidded eyes, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-043",
        "title": "뮤즈 베라 43 · 후배위 침대 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "후배위",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the hand-drawn accent line behind her carrying the lens height,\n\nshe kneels on all fours on the white bed wearing nothing, a man kneeling behind her, his hands gripping her hips as he thrusts into her from behind,\n\ndazed pleasure, unfocused eyes and parted lips, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-044",
        "title": "뮤즈 베라 44 · 후배위 소파 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "후배위",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the mirror edge beside her carrying the lens height,\n\nshe kneels on the black sofa wearing nothing, elbows on the backrest, a man standing behind her, his hands on her waist as he drives into her,\n\nbreathless smile, cheeks flushed, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-045",
        "title": "뮤즈 베라 45 · 후배위 책상 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "후배위",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the black chair back behind her carrying the lens height,\n\nshe bends over the white desk wearing nothing, her hands flat on its surface, a man behind her holding her hips as he pushes into her,\n\narched back, eyes closed, lips parted in a moan, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-046",
        "title": "뮤즈 베라 46 · 후배위 벽 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "후배위",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the white floor beneath her carrying the lens height,\n\nshe stands bent over against the white wall wearing nothing, her palms flat on the plaster, a man behind her with one hand on her hip as he thrusts into her,\n\nsultry half-lidded gaze and soft parted lips, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-047",
        "title": "뮤즈 베라 47 · 후배위 욕실 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "후배위",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the white curtain edge behind her carrying the lens height,\n\nshe kneels on the white bathroom tiles wearing nothing, hands braced on the tub edge, a man kneeling behind her as he moves in a steady rhythm,\n\nflushed cheeks, half-closed eyes and a soft gasp, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-048",
        "title": "뮤즈 베라 48 · 후배위 침대 머리 숙임 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "후배위",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height,\n\nshe kneels on the white bed wearing nothing, her upper body pressed flat to the mattress, a man behind her gripping her hips as he drives deep,\n\na lazy smile with half-lidded eyes, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-049",
        "title": "뮤즈 베라 49 · 후배위 거울 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "후배위",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the black chair back beside her carrying the lens height,\n\nshe kneels before the tall mirror wearing nothing, a man behind her, their reflections caught in the glass as he thrusts into her from behind,\n\neyes squeezed shut, mouth open in a silent moan, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-050",
        "title": "뮤즈 베라 50 · 후배위 소파 등받이 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "후배위",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the white pillow and closes at her knees, the white sheets beneath her carrying the lens height,\n\nshe leans over the black sofa back wearing nothing, a man standing behind her, his hands holding her waist as he pushes into her,\n\nteasing smile, tongue touching her lower lip, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-051",
        "title": "뮤즈 베라 51 · 후배위 바닥 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "후배위",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the hand-drawn accent line behind her carrying the lens height,\n\nshe kneels on the white rug wearing nothing, a man kneeling behind her, one hand on her lower back as he moves against her,\n\noverwhelmed expression, head thrown back, mouth open, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-052",
        "title": "뮤즈 베라 52 · 후배위 창가 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "후배위",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the mirror edge beside her carrying the lens height,\n\nshe bends over the white window sill wearing nothing, a man behind her as he thrusts into her,\n\ncool annoyed blush with half-lidded eyes, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-053",
        "title": "뮤즈 베라 53 · 후배위 카운터 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "후배위",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the black chair back behind her carrying the lens height,\n\nshe bends over the white kitchen counter wearing nothing, a man behind her, her hands gripping the counter edge as he thrusts into her,\n\ndazed pleasure, unfocused eyes and parted lips, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-054",
        "title": "뮤즈 베라 54 · 후배위 침대 모서리 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "후배위",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the white floor beneath her carrying the lens height,\n\nshe kneels at the edge of the white bed wearing nothing, her upper body hanging over the side, a man standing behind her holding her hips,\n\nbreathless smile, cheeks flushed, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-055",
        "title": "뮤즈 베라 55 · 서서 벽 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "서서 하는 상황",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the white curtain edge behind her carrying the lens height,\n\nshe stands pinned against the white wall wearing nothing, one leg hooked around a man's waist, his hands holding her thighs as he thrusts into her,\n\narched back, eyes closed, lips parted in a moan, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-056",
        "title": "뮤즈 베라 56 · 서서 안아올림 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "서서 하는 상황",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height,\n\nshe is lifted off the floor in a man's arms wearing nothing, her legs wrapped around his waist, his hands under her thighs as he moves against her,\n\nsultry half-lidded gaze and soft parted lips, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-057",
        "title": "뮤즈 베라 57 · 서서 뒤에서 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "서서 하는 상황",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the black chair back beside her carrying the lens height,\n\nshe stands facing the white wall wearing nothing, a man pressed behind her, one hand flat on the wall beside her head as he pushes into her from behind,\n\nflushed cheeks, half-closed eyes and a soft gasp, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-058",
        "title": "뮤즈 베라 58 · 서서 거울 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "서서 하는 상황",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the white pillow and closes at her knees, the white sheets beneath her carrying the lens height,\n\nshe stands before the mirror wearing nothing, a man behind her with his hands on her hips, their reflections meeting as he thrusts into her,\n\na lazy smile with half-lidded eyes, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-059",
        "title": "뮤즈 베라 59 · 서서 샤워 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "서서 하는 상황",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the hand-drawn accent line behind her carrying the lens height,\n\nshe stands under the shower wearing nothing, a man pressed against her back, clear water running down their bodies as he moves behind her,\n\neyes squeezed shut, mouth open in a silent moan, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-060",
        "title": "뮤즈 베라 60 · 서서 문 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "서서 하는 상황",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the mirror edge beside her carrying the lens height,\n\nshe stands with her back to the white door wearing nothing, a man pinning her there, his hands on her wrists above her head as he pushes into her,\n\nteasing smile, tongue touching her lower lip, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-061",
        "title": "뮤즈 베라 61 · 서서 침대 모서리 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "서서 하는 상황",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the black chair back behind her carrying the lens height,\n\nshe stands at the white bed's edge wearing nothing, bent forward with her hands on the mattress, a man behind her holding her hips,\n\noverwhelmed expression, head thrown back, mouth open, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-062",
        "title": "뮤즈 베라 62 · 서서 주방 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "서서 하는 상황",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the white floor beneath her carrying the lens height,\n\nshe stands at the white kitchen counter wearing nothing, a man behind her, her hands gripping the counter edge as he thrusts into her from behind,\n\ncool annoyed blush with half-lidded eyes, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-063",
        "title": "뮤즈 베라 63 · 서서 발코니 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "서서 하는 상황",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L6",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the white curtain edge behind her carrying the lens height,\n\nshe stands on the white balcony wearing nothing, a man behind her with his arms around her waist as he moves against her,\n\ndazed pleasure, unfocused eyes and parted lips, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-064",
        "title": "뮤즈 베라 64 · 서서 복도 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "서서 하는 상황",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height,\n\nshe stands in the white hallway wearing nothing, a man pressing her against the wall, one hand over her mouth as he pushes into her,\n\nbreathless smile, cheeks flushed, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-065",
        "title": "뮤즈 베라 65 · 스푼 자세 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "스푼·옆 자세",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the black chair back beside her carrying the lens height,\n\nshe lies on her side on the white bed wearing nothing, a man spooned behind her, his arm draped over her waist as he pushes into her in slow strokes,\n\narched back, eyes closed, lips parted in a moan, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-066",
        "title": "뮤즈 베라 66 · 옆으로 누운 자세 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "스푼·옆 자세",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the white pillow and closes at her knees, the white sheets beneath her carrying the lens height,\n\nshe lies on her side wearing nothing, one leg lifted over a man's hip, his hand holding her thigh as he moves against her,\n\nsultry half-lidded gaze and soft parted lips, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-067",
        "title": "뮤즈 베라 67 · 소파 스푼 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "스푼·옆 자세",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the hand-drawn accent line behind her carrying the lens height,\n\nshe lies curled on the black sofa wearing nothing, a man behind her, his hand sliding over her hip as he pushes into her from behind,\n\nflushed cheeks, half-closed eyes and a soft gasp, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-068",
        "title": "뮤즈 베라 68 · 침대 옆 자세 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "스푼·옆 자세",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the mirror edge beside her carrying the lens height,\n\nshe lies on her side with her back to a man wearing nothing, his chest pressed to her back, his hips moving in slow deep strokes,\n\na lazy smile with half-lidded eyes, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-069",
        "title": "뮤즈 베라 69 · 욕조 옆 자세 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "스푼·옆 자세",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the black chair back behind her carrying the lens height,\n\nshe lies on her side in the white bath wearing nothing, a man behind her in the clear water, his arm around her waist as he moves against her,\n\neyes squeezed shut, mouth open in a silent moan, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-070",
        "title": "뮤즈 베라 70 · 침대 다리 걸친 옆 자세 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "스푼·옆 자세",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the white floor beneath her carrying the lens height,\n\nshe lies on her side wearing nothing, her top leg draped over a man's waist, his hand on her ankle as he moves against her,\n\nteasing smile, tongue touching her lower lip, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-071",
        "title": "뮤즈 베라 71 · 무릎 꿇은 오랄 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "오랄",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "오랄암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the white curtain edge behind her carrying the lens height,\n\nshe kneels before a seated man wearing nothing, her hands on his thighs, her mouth taking him in slow deep movements while she looks up at him,\n\noverwhelmed expression, head thrown back, mouth open, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-072",
        "title": "뮤즈 베라 72 · 침대 오랄 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "오랄",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "오랄암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height,\n\nshe kneels on the white bed wearing nothing, a man lying back before her, her head moving over him in a steady rhythm, one hand gripping the base,\n\ncool annoyed blush with half-lidded eyes, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-073",
        "title": "뮤즈 베라 73 · 서서 오랄 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "오랄",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "오랄암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the black chair back beside her carrying the lens height,\n\nshe kneels on the white floor wearing nothing, a man standing before her, her hands on his hips as she takes him into her mouth,\n\ndazed pleasure, unfocused eyes and parted lips, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-074",
        "title": "뮤즈 베라 74 · 옆 누운 오랄 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "오랄",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "오랄암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the white pillow and closes at her knees, the white sheets beneath her carrying the lens height,\n\nshe lies on her side on the white bed wearing nothing, a man kneeling beside her, her mouth working over him while her free hand strokes his thigh,\n\nbreathless smile, cheeks flushed, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-075",
        "title": "뮤즈 베라 75 · 무릎 꿇고 뒤에서 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "오랄",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "오랄암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the hand-drawn accent line behind her carrying the lens height,\n\nshe kneels on the white bed wearing nothing, a man behind her, his hand in her hair as he guides her head down over him,\n\narched back, eyes closed, lips parted in a moan, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-076",
        "title": "뮤즈 베라 76 · 소파 오랄 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "오랄",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "오랄암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the mirror edge beside her carrying the lens height,\n\nshe kneels between a seated man's legs on the black sofa wearing nothing, her hands on his knees, her mouth moving over him in a slow rhythm,\n\nsultry half-lidded gaze and soft parted lips, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-077",
        "title": "뮤즈 베라 77 · 남자 둘 침대 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "단체·두 명",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the black chair back behind her carrying the lens height,\n\nshe lies on the white bed wearing nothing between two men, one kissing her neck while the other moves between her legs, her hands gripping the white sheets,\n\nflushed cheeks, half-closed eyes and a soft gasp, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-078",
        "title": "뮤즈 베라 78 · 남자 둘 소파 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "단체·두 명",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the white floor beneath her carrying the lens height,\n\nshe kneels on the black sofa wearing nothing between two men, one behind her thrusting into her while the other stands before her, her mouth taking him in,\n\na lazy smile with half-lidded eyes, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-079",
        "title": "뮤즈 베라 79 · 남자 둘 샤워 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "단체·두 명",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the white curtain edge behind her carrying the lens height,\n\nshe stands under the shower wearing nothing between two men, clear water running down their bodies, one behind her and one kissing her chest,\n\neyes squeezed shut, mouth open in a silent moan, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-080",
        "title": "뮤즈 베라 80 · 남자 둘 침대 동시 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "단체·두 명",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height,\n\nshe lies on her back wearing nothing while one man pushes into her and another kneels beside her head, her hand wrapping around him as she takes him into her mouth,\n\nteasing smile, tongue touching her lower lip, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-081",
        "title": "뮤즈 베라 81 · 남자 둘 거울 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "단체·두 명",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the black chair back beside her carrying the lens height,\n\nshe stands before the mirror wearing nothing between two men, one behind her holding her hips while the other kisses her throat,\n\noverwhelmed expression, head thrown back, mouth open, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-082",
        "title": "뮤즈 베라 82 · 남자 둘 책상 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "단체·두 명",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the white pillow and closes at her knees, the white sheets beneath her carrying the lens height,\n\nshe bends over the white desk wearing nothing while one man thrusts into her from behind and another stands before her, her hands gripping the desk edge,\n\ncool annoyed blush with half-lidded eyes, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-083",
        "title": "뮤즈 베라 83 · 남자 둘 욕조 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "단체·두 명",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the hand-drawn accent line behind her carrying the lens height,\n\nshe reclines in the white bath wearing nothing between two men, one kissing her shoulder while the other's hands slide over her body under the clear water,\n\ndazed pleasure, unfocused eyes and parted lips, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-084",
        "title": "뮤즈 베라 84 · 남자 둘 침대 기승위 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "단체·두 명",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the mirror edge beside her carrying the lens height,\n\nshe rides one man lying on the white bed wearing nothing while another kneels behind her, his hands on her waist as he pushes into her from behind,\n\nbreathless smile, cheeks flushed, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-085",
        "title": "뮤즈 베라 85 · 남자 둘 서서 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "단체·두 명",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the black chair back behind her carrying the lens height,\n\nshe stands between two men wearing nothing, one pressed to her front and one to her back, their hands roaming over her bare skin,\n\narched back, eyes closed, lips parted in a moan, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-086",
        "title": "뮤즈 베라 86 · 남자 둘 바닥 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "단체·두 명",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the white floor beneath her carrying the lens height,\n\nshe lies on the white rug wearing nothing between two men, one moving over her while the other kneels beside her, her hand stroking him,\n\nsultry half-lidded gaze and soft parted lips, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-087",
        "title": "뮤즈 베라 87 · 남자 셋 침대 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "단체·세 명 이상",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the white curtain edge behind her carrying the lens height,\n\nshe lies on the white bed wearing nothing surrounded by three men, one moving between her legs, one kissing her chest, one guiding her hand to him,\n\nflushed cheeks, half-closed eyes and a soft gasp, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-088",
        "title": "뮤즈 베라 88 · 남자 셋 소파 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "단체·세 명 이상",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height,\n\nshe kneels on the black sofa wearing nothing among three men, one behind her, one before her mouth, one holding her hand to his chest,\n\na lazy smile with half-lidded eyes, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-089",
        "title": "뮤즈 베라 89 · 남자 셋 방 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "단체·세 명 이상",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the black chair back beside her carrying the lens height,\n\nshe stands in the white room wearing nothing surrounded by three men in black shirts, hands on her bare body from every side, her head thrown back,\n\neyes squeezed shut, mouth open in a silent moan, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-090",
        "title": "뮤즈 베라 90 · 남자 셋 욕실 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "단체·세 명 이상",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the white pillow and closes at her knees, the white sheets beneath her carrying the lens height,\n\nshe kneels on the white bathroom tiles wearing nothing among three men, steam around them, one behind her while the others crowd close,\n\nteasing smile, tongue touching her lower lip, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-091",
        "title": "뮤즈 베라 91 · 남자 셋 침대 동시 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "단체·세 명 이상",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the hand-drawn accent line behind her carrying the lens height,\n\nshe lies on her back wearing nothing while three men take turns, one between her legs, one at her mouth, one caressing her breast,\n\noverwhelmed expression, head thrown back, mouth open, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-092",
        "title": "뮤즈 베라 92 · 남자 셋 서서 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "단체·세 명 이상",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L5",
          "관계암시"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the mirror edge beside her carrying the lens height,\n\nshe stands against the white wall wearing nothing surrounded by three men, one thrusting into her from behind while another kisses her throat,\n\ncool annoyed blush with half-lidded eyes, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-093",
        "title": "뮤즈 베라 93 · 란제리 유혹 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "유혹·란제리",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the black chair back behind her carrying the lens height,\n\nshe leans against the white doorframe in a black lace bra and matching briefs, one strap slipped off her shoulder, her fingers toying with the clasp as she looks back,\n\ndazed pleasure, unfocused eyes and parted lips, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-094",
        "title": "뮤즈 베라 94 · 젖은 셔츠 유혹 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "유혹·란제리",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the white floor beneath her carrying the lens height,\n\nshe stands in the white room wearing a soaked white shirt hanging open over a black satin bra, clear water dripping down her collarbone, one hand wringing the shirt hem,\n\nbreathless smile, cheeks flushed, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-095",
        "title": "뮤즈 베라 95 · 침대 란제리 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "유혹·란제리",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the white curtain edge behind her carrying the lens height,\n\nshe lies on the white bed in a sheer black babydoll, the hem ridden up her thighs, one hand sliding down her stomach as she arches her back,\n\narched back, eyes closed, lips parted in a moan, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-096",
        "title": "뮤즈 베라 96 · 욕실 수건 유혹 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "유혹·란제리",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height,\n\nshe stands in the white bathroom wrapped in a white towel that has slipped low on her hips, steam around her bare shoulders, one hand holding the towel in place,\n\nsultry half-lidded gaze and soft parted lips, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-097",
        "title": "뮤즈 베라 97 · 거울 란제리 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "유혹·란제리",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the black chair back beside her carrying the lens height,\n\nshe stands before the mirror in a black lace bodysuit, one leg propped on the stool, her hands smoothing the lace over her hips,\n\nflushed cheeks, half-closed eyes and a soft gasp, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-098",
        "title": "뮤즈 베라 98 · 소파 비키니 유혹 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "유혹·란제리",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the white pillow and closes at her knees, the white sheets beneath her carrying the lens height,\n\nshe reclines on the black lounger in a glossy black strappy bikini, one string untied and draped down her arm, clear water droplets on her waist,\n\na lazy smile with half-lidded eyes, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-099",
        "title": "뮤즈 베라 99 · 침실 슬립 유혹 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "유혹·란제리",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the hand-drawn accent line behind her carrying the lens height,\n\nshe sits on the edge of the white bed in a thin black silk slip dress, the strap fallen off one shoulder, her legs crossed as she leans toward the viewer,\n\neyes squeezed shut, mouth open in a silent moan, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-100",
        "title": "뮤즈 베라 100 · 주방 앞치마 유혹 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "유혹·란제리",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the mirror edge beside her carrying the lens height,\n\nshe stands in the white kitchen wearing only a white apron over bare skin, the ties loose at her back, one hand holding a white cup as she looks over her shoulder,\n\nteasing smile, tongue touching her lower lip, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T001",
        "title": "뮤즈 베라 T01 · 타월·거울 앞 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the white curtain edge behind her carrying the lens height,\n\nshe stands before the tall mirror wearing a white towel wrapped around her body, the towel slipped low on her hips, one hand holding it in place, as she looks at her own reflection,\n\nflushed cheeks, half-closed eyes and a soft gasp, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T002",
        "title": "뮤즈 베라 T02 · 타월·침대 가장자리 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height,\n\nshe sits on the edge of the white bed wearing a white towel wrapped around her body, the towel slipped low on her hips, one hand holding it in place, as she leans toward the viewer,\n\na lazy smile with half-lidded eyes, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T003",
        "title": "뮤즈 베라 T03 · 타월·소파 위 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the black chair back beside her carrying the lens height,\n\nshe reclines on the black sofa wearing a white towel wrapped around her body, the towel slipped low on her hips, one hand holding it in place, as she arches her back,\n\neyes squeezed shut, mouth open in a silent moan, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T004",
        "title": "뮤즈 베라 T04 · 타월·창가 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the white pillow and closes at her knees, the white sheets beneath her carrying the lens height,\n\nshe stands at the white window wearing a white towel wrapped around her body, the towel slipped low on her hips, one hand holding it in place, as she looks over her shoulder,\n\nteasing smile, tongue touching her lower lip, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T005",
        "title": "뮤즈 베라 T05 · 타월·바닥 무릎 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the hand-drawn accent line behind her carrying the lens height,\n\nshe kneels on the white rug wearing a white towel wrapped around her body, the towel slipped low on her hips, one hand holding it in place, as she looks up with half-lidded eyes,\n\noverwhelmed expression, head thrown back, mouth open, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T006",
        "title": "뮤즈 베라 T06 · 시트·거울 앞 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the mirror edge beside her carrying the lens height,\n\nshe stands before the tall mirror wearing a white sheet wrapped around her body, the sheet slipping from one shoulder, one hand holding it to her chest, as she looks at her own reflection,\n\ncool annoyed blush with half-lidded eyes, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T007",
        "title": "뮤즈 베라 T07 · 시트·침대 가장자리 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the black chair back behind her carrying the lens height,\n\nshe sits on the edge of the white bed wearing a white sheet wrapped around her body, the sheet slipping from one shoulder, one hand holding it to her chest, as she leans toward the viewer,\n\ndazed pleasure, unfocused eyes and parted lips, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T008",
        "title": "뮤즈 베라 T08 · 시트·소파 위 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the white floor beneath her carrying the lens height,\n\nshe reclines on the black sofa wearing a white sheet wrapped around her body, the sheet slipping from one shoulder, one hand holding it to her chest, as she arches her back,\n\nbreathless smile, cheeks flushed, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T009",
        "title": "뮤즈 베라 T09 · 시트·창가 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the white curtain edge behind her carrying the lens height,\n\nshe stands at the white window wearing a white sheet wrapped around her body, the sheet slipping from one shoulder, one hand holding it to her chest, as she looks over her shoulder,\n\narched back, eyes closed, lips parted in a moan, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T010",
        "title": "뮤즈 베라 T10 · 시트·바닥 무릎 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height,\n\nshe kneels on the white rug wearing a white sheet wrapped around her body, the sheet slipping from one shoulder, one hand holding it to her chest, as she looks up with half-lidded eyes,\n\nsultry half-lidded gaze and soft parted lips, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T011",
        "title": "뮤즈 베라 T11 · 젖은 셔츠·거울 앞 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the black chair back beside her carrying the lens height,\n\nshe stands before the tall mirror wearing a soaked white shirt hanging open over a black satin bra, clear water dripping down her collarbone, one hand wringing the shirt hem, as she looks at her own reflection,\n\nflushed cheeks, half-closed eyes and a soft gasp, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T012",
        "title": "뮤즈 베라 T12 · 젖은 셔츠·침대 가장자리 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the white pillow and closes at her knees, the white sheets beneath her carrying the lens height,\n\nshe sits on the edge of the white bed wearing a soaked white shirt hanging open over a black satin bra, clear water dripping down her collarbone, one hand wringing the shirt hem, as she leans toward the viewer,\n\na lazy smile with half-lidded eyes, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T013",
        "title": "뮤즈 베라 T13 · 젖은 셔츠·소파 위 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the hand-drawn accent line behind her carrying the lens height,\n\nshe reclines on the black sofa wearing a soaked white shirt hanging open over a black satin bra, clear water dripping down her collarbone, one hand wringing the shirt hem, as she arches her back,\n\neyes squeezed shut, mouth open in a silent moan, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T014",
        "title": "뮤즈 베라 T14 · 젖은 셔츠·창가 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the mirror edge beside her carrying the lens height,\n\nshe stands at the white window wearing a soaked white shirt hanging open over a black satin bra, clear water dripping down her collarbone, one hand wringing the shirt hem, as she looks over her shoulder,\n\nteasing smile, tongue touching her lower lip, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T015",
        "title": "뮤즈 베라 T15 · 젖은 셔츠·바닥 무릎 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the black chair back behind her carrying the lens height,\n\nshe kneels on the white rug wearing a soaked white shirt hanging open over a black satin bra, clear water dripping down her collarbone, one hand wringing the shirt hem, as she looks up with half-lidded eyes,\n\noverwhelmed expression, head thrown back, mouth open, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T016",
        "title": "뮤즈 베라 T16 · 슬립·거울 앞 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the white floor beneath her carrying the lens height,\n\nshe stands before the tall mirror wearing a thin black silk slip dress, one strap fallen off her shoulder, the hem riding up her thighs, as she looks at her own reflection,\n\ncool annoyed blush with half-lidded eyes, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T017",
        "title": "뮤즈 베라 T17 · 슬립·침대 가장자리 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the white curtain edge behind her carrying the lens height,\n\nshe sits on the edge of the white bed wearing a thin black silk slip dress, one strap fallen off her shoulder, the hem riding up her thighs, as she leans toward the viewer,\n\ndazed pleasure, unfocused eyes and parted lips, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T018",
        "title": "뮤즈 베라 T18 · 슬립·소파 위 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height,\n\nshe reclines on the black sofa wearing a thin black silk slip dress, one strap fallen off her shoulder, the hem riding up her thighs, as she arches her back,\n\nbreathless smile, cheeks flushed, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T019",
        "title": "뮤즈 베라 T19 · 슬립·창가 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the black chair back beside her carrying the lens height,\n\nshe stands at the white window wearing a thin black silk slip dress, one strap fallen off her shoulder, the hem riding up her thighs, as she looks over her shoulder,\n\narched back, eyes closed, lips parted in a moan, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T020",
        "title": "뮤즈 베라 T20 · 슬립·바닥 무릎 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the white pillow and closes at her knees, the white sheets beneath her carrying the lens height,\n\nshe kneels on the white rug wearing a thin black silk slip dress, one strap fallen off her shoulder, the hem riding up her thighs, as she looks up with half-lidded eyes,\n\nsultry half-lidded gaze and soft parted lips, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T021",
        "title": "뮤즈 베라 T21 · 란제리·거울 앞 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the hand-drawn accent line behind her carrying the lens height,\n\nshe stands before the tall mirror wearing a black lace bra and matching briefs, one strap slipped off her shoulder, her fingers toying with the clasp, as she looks at her own reflection,\n\nflushed cheeks, half-closed eyes and a soft gasp, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T022",
        "title": "뮤즈 베라 T22 · 란제리·침대 가장자리 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the mirror edge beside her carrying the lens height,\n\nshe sits on the edge of the white bed wearing a black lace bra and matching briefs, one strap slipped off her shoulder, her fingers toying with the clasp, as she leans toward the viewer,\n\na lazy smile with half-lidded eyes, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T023",
        "title": "뮤즈 베라 T23 · 란제리·소파 위 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the black chair back behind her carrying the lens height,\n\nshe reclines on the black sofa wearing a black lace bra and matching briefs, one strap slipped off her shoulder, her fingers toying with the clasp, as she arches her back,\n\neyes squeezed shut, mouth open in a silent moan, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T024",
        "title": "뮤즈 베라 T24 · 란제리·창가 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the white floor beneath her carrying the lens height,\n\nshe stands at the white window wearing a black lace bra and matching briefs, one strap slipped off her shoulder, her fingers toying with the clasp, as she looks over her shoulder,\n\nteasing smile, tongue touching her lower lip, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T025",
        "title": "뮤즈 베라 T25 · 란제리·바닥 무릎 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the white curtain edge behind her carrying the lens height,\n\nshe kneels on the white rug wearing a black lace bra and matching briefs, one strap slipped off her shoulder, her fingers toying with the clasp, as she looks up with half-lidded eyes,\n\noverwhelmed expression, head thrown back, mouth open, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T026",
        "title": "뮤즈 베라 T26 · 비키니·거울 앞 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height,\n\nshe stands before the tall mirror wearing a glossy black strappy bikini, one string untied and draped down her arm, clear water droplets on her waist, as she looks at her own reflection,\n\ncool annoyed blush with half-lidded eyes, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T027",
        "title": "뮤즈 베라 T27 · 비키니·침대 가장자리 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the black chair back beside her carrying the lens height,\n\nshe sits on the edge of the white bed wearing a glossy black strappy bikini, one string untied and draped down her arm, clear water droplets on her waist, as she leans toward the viewer,\n\ndazed pleasure, unfocused eyes and parted lips, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T028",
        "title": "뮤즈 베라 T28 · 비키니·소파 위 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the white pillow and closes at her knees, the white sheets beneath her carrying the lens height,\n\nshe reclines on the black sofa wearing a glossy black strappy bikini, one string untied and draped down her arm, clear water droplets on her waist, as she arches her back,\n\nbreathless smile, cheeks flushed, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T029",
        "title": "뮤즈 베라 T29 · 비키니·창가 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the hand-drawn accent line behind her carrying the lens height,\n\nshe stands at the white window wearing a glossy black strappy bikini, one string untied and draped down her arm, clear water droplets on her waist, as she looks over her shoulder,\n\narched back, eyes closed, lips parted in a moan, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T030",
        "title": "뮤즈 베라 T30 · 비키니·바닥 무릎 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the mirror edge beside her carrying the lens height,\n\nshe kneels on the white rug wearing a glossy black strappy bikini, one string untied and draped down her arm, clear water droplets on her waist, as she looks up with half-lidded eyes,\n\nsultry half-lidded gaze and soft parted lips, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T031",
        "title": "뮤즈 베라 T31 · 가운·거울 앞 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the black chair back behind her carrying the lens height,\n\nshe stands before the tall mirror wearing a white bathrobe hanging open over a black lace bra, the belt loose at her waist, one hand holding the robe shut, as she looks at her own reflection,\n\nflushed cheeks, half-closed eyes and a soft gasp, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T032",
        "title": "뮤즈 베라 T32 · 가운·침대 가장자리 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the white floor beneath her carrying the lens height,\n\nshe sits on the edge of the white bed wearing a white bathrobe hanging open over a black lace bra, the belt loose at her waist, one hand holding the robe shut, as she leans toward the viewer,\n\na lazy smile with half-lidded eyes, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T033",
        "title": "뮤즈 베라 T33 · 가운·소파 위 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the white curtain edge behind her carrying the lens height,\n\nshe reclines on the black sofa wearing a white bathrobe hanging open over a black lace bra, the belt loose at her waist, one hand holding the robe shut, as she arches her back,\n\neyes squeezed shut, mouth open in a silent moan, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T034",
        "title": "뮤즈 베라 T34 · 가운·창가 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height,\n\nshe stands at the white window wearing a white bathrobe hanging open over a black lace bra, the belt loose at her waist, one hand holding the robe shut, as she looks over her shoulder,\n\nteasing smile, tongue touching her lower lip, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T035",
        "title": "뮤즈 베라 T35 · 가운·바닥 무릎 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the black chair back beside her carrying the lens height,\n\nshe kneels on the white rug wearing a white bathrobe hanging open over a black lace bra, the belt loose at her waist, one hand holding the robe shut, as she looks up with half-lidded eyes,\n\noverwhelmed expression, head thrown back, mouth open, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T036",
        "title": "뮤즈 베라 T36 · 앞치마·거울 앞 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the white pillow and closes at her knees, the white sheets beneath her carrying the lens height,\n\nshe stands before the tall mirror wearing a white apron worn over bare skin, the ties loose at her back, one hand holding a white cup, as she looks at her own reflection,\n\ncool annoyed blush with half-lidded eyes, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T037",
        "title": "뮤즈 베라 T37 · 앞치마·침대 가장자리 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the hand-drawn accent line behind her carrying the lens height,\n\nshe sits on the edge of the white bed wearing a white apron worn over bare skin, the ties loose at her back, one hand holding a white cup, as she leans toward the viewer,\n\ndazed pleasure, unfocused eyes and parted lips, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T038",
        "title": "뮤즈 베라 T38 · 앞치마·소파 위 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the mirror edge beside her carrying the lens height,\n\nshe reclines on the black sofa wearing a white apron worn over bare skin, the ties loose at her back, one hand holding a white cup, as she arches her back,\n\nbreathless smile, cheeks flushed, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T039",
        "title": "뮤즈 베라 T39 · 앞치마·창가 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the black chair back behind her carrying the lens height,\n\nshe stands at the white window wearing a white apron worn over bare skin, the ties loose at her back, one hand holding a white cup, as she looks over her shoulder,\n\narched back, eyes closed, lips parted in a moan, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T040",
        "title": "뮤즈 베라 T40 · 앞치마·바닥 무릎 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the white floor beneath her carrying the lens height,\n\nshe kneels on the white rug wearing a white apron worn over bare skin, the ties loose at her back, one hand holding a white cup, as she looks up with half-lidded eyes,\n\nsultry half-lidded gaze and soft parted lips, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T041",
        "title": "뮤즈 베라 T41 · 거품 목욕·거울 앞 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the white curtain edge behind her carrying the lens height,\n\nshe stands before the tall mirror wearing a white bath full of foam, bubbles clinging to her bare shoulders, one hand trailing through the foam, as she looks at her own reflection,\n\nflushed cheeks, half-closed eyes and a soft gasp, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T042",
        "title": "뮤즈 베라 T42 · 거품 목욕·침대 가장자리 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height,\n\nshe sits on the edge of the white bed wearing a white bath full of foam, bubbles clinging to her bare shoulders, one hand trailing through the foam, as she leans toward the viewer,\n\na lazy smile with half-lidded eyes, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T043",
        "title": "뮤즈 베라 T43 · 거품 목욕·소파 위 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom one side, three-quarter angle at eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the black chair back beside her carrying the lens height,\n\nshe reclines on the black sofa wearing a white bath full of foam, bubbles clinging to her bare shoulders, one hand trailing through the foam, as she arches her back,\n\neyes squeezed shut, mouth open in a silent moan, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T044",
        "title": "뮤즈 베라 T44 · 거품 목욕·창가 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom directly above, top-down shot on a 35mm lens, the frame opens on her hair spread across the white pillow and closes at her knees, the white sheets beneath her carrying the lens height,\n\nshe stands at the white window wearing a white bath full of foam, bubbles clinging to her bare shoulders, one hand trailing through the foam, as she looks over her shoulder,\n\nteasing smile, tongue touching her lower lip, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T045",
        "title": "뮤즈 베라 T45 · 거품 목욕·바닥 무릎 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\na few paces away at eye level on a 28mm lens, the frame opens on the top of her hair and closes at her ankles, the hand-drawn accent line behind her carrying the lens height,\n\nshe kneels on the white rug wearing a white bath full of foam, bubbles clinging to her bare shoulders, one hand trailing through the foam, as she looks up with half-lidded eyes,\n\noverwhelmed expression, head thrown back, mouth open, soft daylight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T046",
        "title": "뮤즈 베라 T46 · 손으로 가리기·거울 앞 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nat eye level on a 50mm lens, the frame opens on the top of her hair and closes at her knees, the mirror edge beside her carrying the lens height,\n\nshe stands before the tall mirror wearing her long straight pale hair and both hands covering her bare chest, her arms crossed tightly over her chest, as she looks at her own reflection,\n\ncool annoyed blush with half-lidded eyes, soft light from the lamp, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T047",
        "title": "뮤즈 베라 T47 · 손으로 가리기·침대 가장자리 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom below, dramatic low-angle shot on a 35mm lens, the frame opens on her bare feet and closes at her shoulders, the black chair back behind her carrying the lens height,\n\nshe sits on the edge of the white bed wearing her long straight pale hair and both hands covering her bare chest, her arms crossed tightly over her chest, as she leans toward the viewer,\n\ndazed pleasure, unfocused eyes and parted lips, soft light through the white curtain, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet rest on the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T048",
        "title": "뮤즈 베라 T48 · 손으로 가리기·소파 위 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom above, high-angle shot on a 50mm lens, the frame opens on the top of her hair and closes at her hips, the white floor beneath her carrying the lens height,\n\nshe reclines on the black sofa wearing her long straight pale hair and both hands covering her bare chest, her arms crossed tightly over her chest, as she arches her back,\n\nbreathless smile, cheeks flushed, crisp studio light, black ink lineart, flat cel shading, pure white background.\n\nHer toes curl against the white sheets. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T049",
        "title": "뮤즈 베라 T49 · 손으로 가리기·창가 · LoRA 0.9",
        "shot": "full",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nfrom behind, rear three-quarter angle at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her calves, the white curtain edge behind her carrying the lens height,\n\nshe stands at the white window wearing her long straight pale hair and both hands covering her bare chest, her arms crossed tightly over her chest, as she looks over her shoulder,\n\narched back, eyes closed, lips parted in a moan, soft light from the window, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet dangle above the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      },
      {
        "id": "MU-VERA-T050",
        "title": "뮤즈 베라 T50 · 손으로 가리기·바닥 무릎 · LoRA 0.9",
        "shot": "upper",
        "ratio": "2:3",
        "category": "티징",
        "tags": [
          "VERA",
          "예쁜선화",
          "뮤즈",
          "L4",
          "TEASE",
          "유혹구도"
        ],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\nA neat elegant adult woman in her mid-20s with long straight pale hair, see-through bangs, vivid emerald-green eyes, emerald-green drop earrings and a thin silver chain necklace, clear porcelain skin, full bust, slim narrow waist, bare long legs,\n\nclose at eye level on an 85mm lens, the frame opens on the top of her hair and closes at her waist, the mirror edge beside her carrying the lens height,\n\nshe kneels on the white rug wearing her long straight pale hair and both hands covering her bare chest, her arms crossed tightly over her chest, as she looks up with half-lidded eyes,\n\nsultry half-lidded gaze and soft parted lips, soft lamplight, crisp black ink lineart, flat cel shading, pure white background.\n\nHer bare feet press into the white floor. Crisp black ink lineart, flat cel shading, pure white background, limited monochrome and emerald-green color palette."
      }
    ]
  }
};

// ── 뮤즈 전용 공간 (2026-12-11) ─────────────────────────────────────────────
// 성인 포함 토글 바로 옆에 있는 "뮤즈 공간" ON/OFF 토글.
// ON일 때만 MUSE_PROMPT_CATALOG 카드가 카탈로그에 함께 보이고, OFF면 숨겨진다.
// 성인 OFF일 때는 19금 카드가 숨겨지고 TEASE 태그 티징 카드만 남는다.
// 상태는 localStorage 키 sera_studio_muse_v1 에만 저장한다.
// 기존 제작실 키(sera_studio_workspace_v1)와 기존 사용자 데이터는 읽지도 건드리지도 않는다.
(function () {
  var KEY = "sera_studio_muse_v1";
  function museOn() {
    try { return JSON.parse(localStorage.getItem(KEY)) === true; } catch (e) { return false; }
  }
  window.museModeOn = function () { return museOn(); };
  window.setMuseMode = function (on) {
    if (on === museOn()) return;
    try { localStorage.setItem(KEY, JSON.stringify(!!on)); } catch (e) {}
    if (typeof window.renderAll === "function") window.renderAll();
    applyMuseUI();
    if (typeof window.showToast === "function") {
      window.showToast(on
        ? "뮤즈 공간을 켰습니다. 뮤즈 전용 카드가 함께 표시됩니다."
        : "뮤즈 공간을 껐습니다. 뮤즈 전용 카드가 숨겨집니다.");
    }
  };
  function applyMuseUI() {
    var on = museOn();
    var banner = document.getElementById("muse-banner");
    if (banner) banner.hidden = !on;
    for (var i = 0; i < document.querySelectorAll("[data-muse-toggle]").length; i++) {
      var button = document.querySelectorAll("[data-muse-toggle]")[i];
      button.setAttribute("aria-checked", String(on));
      var label = button.querySelector("[data-muse-label]");
      if (label) label.textContent = on ? "뮤즈 공간 ON" : "뮤즈 공간 OFF";
    }
  }
  function injectButtons() {
    var toggles = document.querySelectorAll("[data-adult-toggle]");
    if (!toggles.length) return false;
    for (var i = 0; i < toggles.length; i++) {
      var adultBtn = toggles[i];
      if (adultBtn.parentElement && adultBtn.parentElement.querySelector("[data-muse-toggle]")) continue;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("role", "switch");
      btn.setAttribute("aria-checked", String(museOn()));
      btn.setAttribute("data-muse-toggle", "");
      btn.setAttribute("onclick", "setMuseMode(!museModeOn())");
      btn.className = adultBtn.className;
      btn.innerHTML = '<span data-muse-label>' + (museOn() ? "뮤즈 공간 ON" : "뮤즈 공간 OFF") + "</span>";
      adultBtn.insertAdjacentElement("afterend", btn);
    }
    return true;
  }
  function install() {
    if (typeof window.getPrompts !== "function") return false;
    if (window.__museInstalled) { applyMuseUI(); return true; }
    window.__museInstalled = true;
    var origGetPrompts = window.getPrompts;
    function adultOn() {
      try { return typeof window.adultContentOn === "function" ? !!window.adultContentOn() : true; } catch (e) { return true; }
    }
    window.getPrompts = function (style, section) {
      var list = origGetPrompts(style, section);
      if (!museOn()) return list;
      var muse = (typeof MUSE_PROMPT_CATALOG !== "undefined")
        ? (MUSE_PROMPT_CATALOG[style] && MUSE_PROMPT_CATALOG[style][section] ? MUSE_PROMPT_CATALOG[style][section] : [])
        : [];
      if (!muse.length) return list;
      // 성인 OFF: 19금 카드(노출·관계 장면)는 숨기고 TEASE 태그 티징 카드만 남긴다.
      if (!adultOn()) {
        var tease = [];
        for (var i = 0; i < muse.length; i++) {
          if (muse[i].tags && muse[i].tags.indexOf("TEASE") !== -1) tease.push(muse[i]);
        }
        return tease.length ? list.concat(tease) : list;
      }
      return list.concat(muse);
    };
    injectButtons();
    applyMuseUI();
    return true;
  }
  var tries = 0;
  var timer = setInterval(function () {
    tries += 1;
    if (install() || tries > 50) clearInterval(timer);
  }, 200);
  if (typeof window.addEventListener === "function") window.addEventListener("storage", function (event) {
    if (event.key === KEY) {
      if (typeof window.renderAll === "function") window.renderAll();
      applyMuseUI();
    }
  });
})();

