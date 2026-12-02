const PRECHECKED_IDS = ["L01", "L02", "L03", "L04", "L05", "L10", "L11", "L12", "M02", "M04", "M05", "M06", "C01", "C03", "C04", "C05", "C06", "C09", "C10", "C13", "C15", "C17", "C20", "C22", "C26", "C27", "C28", "C29", "C32", "C35", "C40", "C47"];
const SERA_DNA_SHORT_REGEX = /an early 20s cool chic adult woman with (?:medium-long straight pale platinum-blonde hair reaching just below her chest to mid-back|shoulder-length to collarbone-length straight pale platinum-blonde hair)[^,]*,\s*airy(?: see-through)? bangs,\s*sharp(?: slender)? jawline,\s*(?:clear |glistening )?dewy(?: glossy| glowing| luminous| pale| sun-[^,]*)* ivory skin,\s*(?:luminous |piercing )?ruby-red fox-like eyes/i;

const SECTIONS = {
  semireal: {
    sera: { title: "SERA (반실사 MAIN OC)", summary: "백금발 · 루비 적안 · 은색 십자가 목걸이" },
    sera_training: {
      title: "SERA 재학습",
      summary: "생성 프롬프트와 학습 캡션 초안",
      tip: "기존 SERA 기준 이미지를 ComfyUI 워크플로에 연결해 생성합니다. 학습 캡션은 최종 이미지의 실제 구도·의상·배경에 맞춰 확인하세요."
    },
    rin: {
      title: "RIN (린)",
      summary: "크림슨 레이어드 컷 · 금안 · 모토 재킷",
      tip: "RIN31은 전신 로우앵글, RIN32는 측면 로우앵글, RIN33은 정면 아이레벨 전신의 생성 확인 컷입니다. 기존 NijiSIS 세팅에서 비교할 때 이 카드부터 사용하세요."
    },
    others: { title: "Others (반실사)", summary: "다른 인물 · SERA LoRA OFF" }
  },
  lineart: {
    ao: { title: "아오 (AO)", summary: "네이비 포니테일 · 차분하게 챙겨주는 육상부" },
    sion: { title: "시온 (SION)", summary: "실버화이트 단발 · 무뚝뚝하고 가끔 새어 나오는 표정" },
    minty: { title: "민티 (MINTY)", summary: "애쉬민트 트윈 로우번 · 장난을 먼저 거는 타입" },
    others: { title: "Others (선화)", summary: "원색 팝아트 포인트 · 다른 인물" },
    kira: { title: "KIRA (기존 선화)", summary: "흑발과 실버 이너컬러 · 적안" }
  },
  cinematic: {
    others: { title: "Others", summary: "빛과 재질에 입체감을 주는 애니 반실사" }
  },
  anime: {
    others: { title: "Others", summary: "가는 색선과 또렷한 색면의 애니 일러스트" }
  }
};

const SHOT_LABELS = {
  closeup: "클로즈업",
  upper: "상반신·무릎",
  full: "전신",
  wide: "와이드",
  mobile: "모바일 배경화면"
};

const STORAGE_KEYS = {
  navigation: "sera_studio_nav_v3",
  models: "sera_studio_models_v1",
  prompts: "sera_studio_custom_prompts_v3",
  checked: "sera_studio_checked_v2"
};

const STYLE_RECIPES = {
  semireal: {
    label: "반실사 (NijiSIS)",
    title: "Krea 2 반실사 (NijiSIS) 권장 세팅",
    items: [
      { k: "베이스 모델", v: "순정 Krea 2 Turbo 또는 다시와.safetensors" },
      { k: "LoRA 1 (바깥)", v: "화질미감강화_마스터피스 (1.3 ~ 1.5)" },
      { k: "LoRA 2 (안쪽)", v: "감성색감_멜랑콜리 (1.0)" },
      { k: "LoRA 3 (안쪽)", v: "스트릿팝애니_니지시스 (1.0)" },
      { k: "샘플러 / 스텝", v: "Steps 8 · CFG 1.0 · euler / simple" },
      { k: "업스케일", v: "4배 애니샤프 → 0.50" }
    ],
    tip: "RIN, Others, 커스텀 OC는 SERA LoRA를 끈 상태에서 사용합니다."
  },
  lineart: {
    label: "선화 (모치즈키화풍)",
    title: "Krea 2 선화 (모치즈키화풍) 실전 검증 세팅",
    items: [
      { k: "UNET / VAE", v: "공식터보_NVFP4 + 애니전용_색감보정VAE" },
      { k: "LoRA 1 (바깥)", v: "화질미감강화_마스터피스 (1.50)" },
      { k: "LoRA 2 (안쪽)", v: "감성색감_멜랑콜리 (1.00)" },
      { k: "LoRA 3 (안쪽)", v: "날카로운원색_모치즈키화풍 (1.00)" },
      { k: "샘플러 / 스텝", v: "Steps 8 · CFG 1.0 · euler / simple" },
      { k: "해상도 / 업스케일", v: "9:16 (1.0 MP) · 4배 애니샤프" }
    ],
    tip: "아오·시온·민티는 캐릭터별 외형과 포인트 컬러를 사용합니다."
  },
  cinematic: {
    label: "시네마틱 반실사",
    title: "Krea 2 Turbo · ComfyUI 시작값",
    items: [
      { k: "확산 모델", v: "애니반실사(Krea2)_공식터보_NVFP4.safetensors" },
      { k: "CLIP · krea2", v: "qwen3vl_4b_fp8_scaled.safetensors" },
      { k: "VAE", v: "애니(Anima)전용_색감보정VAE.safetensors" },
      { k: "스타일 LoRA · 적용 순서", v: "화질미감강화_마스터피스 1.2–1.5 → 감성색감_멜랑콜리 0.8–1.0" },
      { k: "스텝 / CFG / 샘플러", v: "8 steps · CFG 1.0 · euler / simple" },
      { k: "기본 해상도 / 업스케일", v: "832×1248 · 4배 애니샤프 (선택)" }
    ],
    tip: "스타일 LoRA는 1.2와 0.8부터 시작하세요. SERA LoRA를 끄고 캐릭터·작품명·장면 뒤에 복사한 화풍 문구를 붙이세요."
  },
  anime: {
    label: "애니 일러스트",
    title: "Nova · 원옵세션 (Anima) · ComfyUI 시작값",
    items: [
      { k: "기본 확산 모델", v: "애니(Anima)_일반_노바.safetensors" },
      { k: "비교용 확산 모델", v: "애니(Anima)_무검열_원옵세션.safetensors" },
      { k: "CLIP · stable_diffusion", v: "qwen_3_06b_base.safetensors" },
      { k: "VAE", v: "애니(Anima)전용_색감보정VAE.safetensors" },
      { k: "스타일 LoRA", v: "기본 OFF" },
      { k: "스텝 / CFG / 샘플러", v: "30 steps · CFG 4 · er_sde / simple" },
      { k: "기본 해상도 / 업스케일", v: "832×1248 · 4배 애니샤프 (선택)" }
    ],
    tip: "캐릭터·작품명·장면 뒤에 복사한 화풍 문구를 붙이세요. Nova와 원옵세션은 같은 문구와 시드로 확산 모델만 교체해 비교할 수 있습니다.",
    negative: "worst quality, low quality, score_1, score_2, score_3, blurry, jpeg artifacts, sepia"
  }
};

const state = {
  style: "semireal",
  section: "sera",
  lastSections: {},
  filter: "all",
  search: "",
  customModels: [],
  customPrompts: [],
  checked: {}
};

function readStored(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
}

function writeStored(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    showToast("브라우저에 저장하지 못했습니다.");
    return false;
  }
}

function readModels() {
  const models = readStored(STORAGE_KEYS.models);
  return Array.isArray(models) ? models : [];
}

function readPrompts() {
  const prompts = readStored(STORAGE_KEYS.prompts);
  if (!Array.isArray(prompts)) return [];
  return prompts.map(prompt => {
    if (prompt.target !== "main") return prompt;
    return { ...prompt, target: prompt.style === "lineart" ? "kira" : "sera" };
  });
}

function readChecks() {
  const checked = readStored(STORAGE_KEYS.checked);
  if (checked && typeof checked === "object" && !Array.isArray(checked)) return checked;
  return Object.fromEntries(PRECHECKED_IDS.map(id => [`sera_semireal_${id}`, true]));
}

function loadState() {
  state.customModels = readModels();
  state.customPrompts = readPrompts();
  state.checked = readChecks();

  const saved = readStored(STORAGE_KEYS.navigation);
  if (!saved || !Object.hasOwn(SECTIONS, saved.style)) return;
  const isBuiltIn = Object.hasOwn(SECTIONS[saved.style], saved.section);
  const isCustom = saved.style === "semireal" && state.customModels.some(model => model.id === saved.section);
  if (isBuiltIn || isCustom) {
    state.style = saved.style;
    state.section = saved.section;
    state.lastSections[saved.style] = saved.section;
  }
}

function selectStyle(style) {
  if (style === state.style) return;
  selectSection(style, state.lastSections[style] ?? Object.keys(SECTIONS[style])[0]);
}

function selectSection(style, section) {
  state.style = style;
  state.section = section;
  state.lastSections[style] = section;
  state.filter = "all";
  writeStored(STORAGE_KEYS.navigation, { style, section });
  renderAll();
  if (window.innerWidth < 1024) toggleMobileSidebar(false);
}

function toggleMobileSidebar(force) {
  const sb = document.getElementById("sidebar");
  const bd = document.getElementById("sidebar-backdrop");
  const open = typeof force === "boolean" ? force : sb.classList.contains("-translate-x-full");
  if (open) {
    sb.classList.remove("-translate-x-full");
    bd.classList.remove("hidden");
  } else {
    sb.classList.add("-translate-x-full");
    bd.classList.add("hidden");
  }
}

function getPrompts(style, section) {
  const target = Object.hasOwn(SECTIONS[style], section) ? section : "sera";
  const userAdded = state.customPrompts.filter(prompt => prompt.style === style && prompt.target === target);
  return [...userAdded, ...PROMPT_CATALOG[style][target]];
}

function getCurrentPrompts() {
  return getPrompts(state.style, state.section);
}

function buildFullPrompt(item) {
  let body = item.body;
  if (state.style === "semireal" && state.section !== "sera" && state.section !== "others") {
    const cm = state.customModels.find(m => m.id === state.section);
    if (cm && cm.dna) {
      body = SERA_DNA_SHORT_REGEX.test(body)
        ? body.replace(SERA_DNA_SHORT_REGEX, cm.dna)
        : `${cm.dna}, ` + body;
    }
  }
  if (state.style === "semireal" && !body.startsWith("NijiSIS")) {
    return `NijiSIS, masterpiece, very aesthetic, zidiusArt, ${body}`;
  }
  return body;
}

function renderPicker(id, items, selected, onSelect) {
  const picker = document.getElementById(id);
  const focusedValue = picker.contains(document.activeElement) ? document.activeElement.value : undefined;
  const buttons = items.map(([value, label]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.value = value;
    button.textContent = label;
    button.setAttribute("aria-pressed", String(value === selected));
    button.className = "min-h-9 max-w-full break-words rounded-xl border border-white/10 bg-surface-950 px-3 py-1.5 text-left text-xs font-semibold text-slate-300 transition hover:bg-surface-800 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-400 aria-pressed:border-indigo-500/60 aria-pressed:bg-indigo-600/25 aria-pressed:text-white";
    button.addEventListener("click", () => onSelect(value));
    return button;
  });
  picker.replaceChildren(...buttons);
  buttons.find(button => button.value === focusedValue)?.focus();
}

function renderNavigation() {
  const { style, section } = state;
  const styles = Object.entries(STYLE_RECIPES).map(([id, recipe]) => [id, recipe.label]);
  const actors = Object.entries(SECTIONS[style]).map(([id, actor]) => [id, actor.title]);
  if (style === "semireal") {
    actors.push(...state.customModels.map(model => [model.id, model.name]));
  }
  renderPicker("style-picker", styles, style, selectStyle);
  renderPicker("actor-picker", actors, section, actor => selectSection(style, actor));
}

function renderHeaderAndRecipe() {
  const isSemi = state.style === "semireal";
  const badge = document.getElementById("active-style-badge");
  badge.textContent = STYLE_RECIPES[state.style].label;
  badge.className = isSemi
    ? "rounded-md bg-rose-500/15 border border-rose-500/30 px-2 py-0.5 text-[11px] font-bold text-rose-300"
    : "rounded-md bg-indigo-500/15 border border-indigo-500/30 px-2 py-0.5 text-[11px] font-bold text-indigo-300";

  const section = SECTIONS[state.style][state.section];
  const model = state.customModels.find(item => item.id === state.section);
  const title = section?.title ?? `${model?.name ?? "커스텀"} (커스텀 OC)`;
  const desc = section?.summary ?? model?.summary ?? "";

  document.getElementById("active-section-title").textContent = title;
  document.getElementById("active-section-desc").textContent = desc;
  document.getElementById("mobile-active-label").textContent = `${STYLE_RECIPES[state.style].label} · ${title}`;

  const r = STYLE_RECIPES[state.style];
  const enhanceBadge = document.getElementById("recipe-enhance-badge");
  enhanceBadge.hidden = state.style === "anime";
  enhanceBadge.textContent = state.style === "cinematic" ? "prompt_enhance: false" : "prompt_enhance: false 필수";
  const dotColor = isSemi ? "bg-rose-500" : "bg-indigo-500";
  document.getElementById("recipe-title").innerHTML = `<span class="h-2 w-2 rounded-full ${dotColor}"></span> ${r.title}`;
  document.getElementById("recipe-grid").innerHTML = r.items.map(it => `
    <div class="rounded-xl bg-surface-850 border border-white/5 px-3 py-2">
      <div class="text-[10px] text-slate-400">${it.k}</div>
      <div class="text-xs font-medium text-slate-100 mt-0.5 break-all">${it.v}</div>
    </div>
  `).join("");
  document.getElementById("recipe-tip").textContent = state.section === "sera"
    ? "기존 카드의 생성 설정입니다. SERA LoRA 재학습 및 비교 설정은 저장소 가이드를 참고하세요."
    : section?.tip ?? r.tip;
  document.getElementById("recipe-negative").hidden = !r.negative;
  document.getElementById("recipe-negative-text").textContent = r.negative ?? "";
}

function renderFilters() {
  const list = getCurrentPrompts();
  const cats = [...new Set(list.map(i => i.category))];
  const shots = new Set(list.map(item => item.shot));
  const pills = [
    { id: "all", label: `전체 (${list.length})` },
    ...Object.entries(SHOT_LABELS).filter(([id]) => shots.has(id)).map(([id, label]) => ({ id, label })),
    ...cats.map(c => ({ id: "cat:" + c, label: c }))
  ];
  const activeCls = state.style === "semireal" ? "bg-rose-600 text-white border-rose-500" : "bg-indigo-600 text-white border-indigo-500";
  document.getElementById("filter-pills").innerHTML = pills.map(p => `
    <button onclick="setFilter('${escapeHtml(p.id)}')"
      class="rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${state.filter === p.id ? activeCls : 'border-white/10 bg-surface-900 text-slate-300 hover:bg-surface-800 hover:text-white'}">
      ${escapeHtml(p.label)}
    </button>
  `).join("");
}

function setFilter(f) { state.filter = f; renderFilters(); renderPrompts(); }
function handleSearch(val) {
  state.search = val.trim().toLowerCase();
  document.getElementById("clear-search-btn").classList.toggle("hidden", !state.search);
  renderPrompts();
}
function clearSearch() { document.getElementById("search-input").value = ""; handleSearch(""); }

function getFilteredPrompts() {
  const list = getCurrentPrompts();
  const onlyUnchecked = document.getElementById("only-unchecked").checked;
  return list.filter(item => {
    if (Object.hasOwn(SHOT_LABELS, state.filter) && item.shot !== state.filter) return false;
    if (state.filter.startsWith("cat:") && item.category !== state.filter.slice(4)) return false;

    const key = `${state.section}_${state.style}_${item.id}`;
    if (onlyUnchecked && state.checked[key]) return false;

    if (state.search) {
      const hay = `${item.id} ${item.title} ${item.category} ${(item.tags||[]).join(" ")} ${buildFullPrompt(item)} ${item.caption ?? ""}`.toLowerCase();
      if (!hay.includes(state.search)) return false;
    }
    return true;
  });
}

function updateProgress() {
  const list = getCurrentPrompts();
  let total = 0, closeup = 0, upper = 0, full = 0;
  const goal = list.length || 1;
  list.forEach(item => {
    const key = `${state.section}_${state.style}_${item.id}`;
    if (state.checked[key]) {
      total++;
      if (item.shot === "closeup") closeup++;
      else if (item.shot === "upper") upper++;
      else if (item.shot === "full") full++;
    }
  });
  const pct = Math.min(100, Math.round((total / goal) * 100));
  document.getElementById("collected-count").textContent = total;
  document.getElementById("collected-goal").textContent = ` / ${list.length}개`;
  document.getElementById("collected-pct").textContent = pct + "%";
  document.getElementById("progress-bar").style.width = pct + "%";
  document.getElementById("stat-closeup").textContent = closeup;
  document.getElementById("stat-upper").textContent = upper;
  document.getElementById("stat-full").textContent = full;
}

function toggleCheck(promptId) {
  const checked = readChecks();
  const key = `${state.section}_${state.style}_${promptId}`;
  if (checked[key]) delete checked[key];
  else checked[key] = true;
  if (writeStored(STORAGE_KEYS.checked, checked)) state.checked = checked;
  updateProgress();
  renderPrompts();
}

function resetProgress() {
  const checked = readChecks();
  const prefix = `${state.section}_${state.style}_`;
  Object.keys(checked).forEach(key => { if (key.startsWith(prefix)) delete checked[key]; });
  if (!writeStored(STORAGE_KEYS.checked, checked)) return;
  state.checked = checked;
  updateProgress();
  renderPrompts();
  showToast("현재 탭의 체크를 초기화했습니다.");
}

function deleteCustomPrompt(id) {
  const prompts = readPrompts().filter(prompt => prompt.id !== id);
  if (!writeStored(STORAGE_KEYS.prompts, prompts)) return;
  state.customPrompts = prompts;
  state.filter = "all";
  renderAll();
  showToast("추가했던 프롬프트를 삭제했습니다.");
}

function renderPrompts() {
  const list = getFilteredPrompts();
  document.getElementById("result-count").textContent = `${list.length}개 표시`;
  const grid = document.getElementById("prompt-grid");

  if (list.length === 0) {
    grid.innerHTML = `<div class="xl:col-span-2 rounded-2xl border border-white/10 bg-surface-900 p-10 text-center text-sm text-slate-400">조건에 맞는 프롬프트가 없습니다.</div>`;
    return;
  }

  grid.innerHTML = list.map(item => {
    const key = `${state.section}_${state.style}_${item.id}`;
    const isChecked = !!state.checked[key];
    const fullPrompt = buildFullPrompt(item);
    const shotLabel = SHOT_LABELS[item.shot];

    return `
      <article class="rounded-2xl border transition-all flex flex-col justify-between p-4 ${isChecked ? 'border-emerald-500/40 bg-emerald-950/15' : 'border-white/10 bg-surface-900/90 hover:border-white/20'}">
        <div>
          <div class="flex items-start justify-between gap-2 mb-2.5">
            <label class="flex items-start gap-2.5 cursor-pointer select-none flex-1">
              <input type="checkbox" ${isChecked ? "checked" : ""} onchange="toggleCheck('${item.id}')"
                class="mt-0.5 h-4 w-4 rounded border-white/20 bg-surface-800 text-emerald-500 cursor-pointer" />
              <div>
                <div class="flex flex-wrap items-center gap-1.5 mb-1">
                  <span class="font-mono text-[11px] font-bold text-slate-400">${escapeHtml(item.id)}</span>
                  ${item.isCustom ? `<span class="rounded bg-fuchsia-500/20 px-1.5 py-0.5 text-[10px] font-bold text-fuchsia-300">직접 추가</span>` : ""}
                  ${shotLabel ? `<span class="rounded-md bg-surface-800 px-1.5 py-0.5 text-[10px] text-slate-300">${shotLabel}</span>` : ""}
                  <span class="rounded-md bg-surface-800 px-1.5 py-0.5 text-[10px] text-slate-400">${escapeHtml(item.ratio)}</span>
                </div>
                <h4 class="text-sm font-bold ${isChecked ? 'text-emerald-200 line-through decoration-emerald-500/50' : 'text-white'} leading-snug">
                  ${escapeHtml(item.title)}
                </h4>
              </div>
            </label>
            <div class="flex items-center gap-1.5 shrink-0">
              ${item.isCustom ? `<button onclick="deleteCustomPrompt('${item.id}')" class="rounded-xl bg-white/5 hover:bg-red-600/80 text-slate-400 hover:text-white px-2.5 py-1.5 text-xs">삭제</button>` : ""}
              <button onclick="copyPrompt('${item.id}')" class="rounded-xl bg-white/10 hover:bg-rose-600 text-white px-3 py-1.5 text-xs font-semibold transition">${item.caption ? "프롬프트 복사" : "복사"}</button>
            </div>
          </div>
          ${item.description ? `<p class="mb-2 text-xs leading-relaxed text-slate-400">${escapeHtml(item.description)}</p>` : ""}
          <div class="prompt-box rounded-xl border border-white/5 bg-surface-950 p-3 max-h-36 overflow-y-auto">
            <p class="font-mono text-[11px] leading-relaxed text-slate-300 select-all">${escapeHtml(fullPrompt)}</p>
          </div>
          ${item.caption ? `
            <div class="mt-2 rounded-xl border border-white/5 bg-surface-950 p-3">
              <div class="mb-1 flex items-center justify-between gap-2">
                <span class="text-xs font-semibold text-slate-300">학습 캡션 초안</span>
                <button onclick="copyPrompt('${item.id}', true)" class="rounded-xl bg-white/10 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-rose-600">캡션 복사</button>
              </div>
              <p class="font-mono text-[11px] leading-relaxed text-slate-300 select-all">${escapeHtml(item.caption)}</p>
            </div>
          ` : ""}
        </div>
        <div class="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
          <div class="flex flex-wrap gap-1">${(item.tags||[]).map(t => `<span class="rounded bg-surface-850 px-1.5 py-0.5 text-[10px]">#${escapeHtml(t)}</span>`).join("")}</div>
          <span class="text-[10px] text-slate-500">${escapeHtml(item.category)}</span>
        </div>
      </article>
    `;
  }).join("");
}

function copyPrompt(promptId, caption = false) {
  const item = getCurrentPrompts().find(p => p.id === promptId);
  if (!item) return;
  const text = caption ? item.caption : buildFullPrompt(item);
  copyText(text, `[${item.id}] 복사되었습니다!`);
}

function copyNegativePrompt() {
  const { negative } = STYLE_RECIPES[state.style];
  if (negative) copyText(negative, "네거티브 프롬프트를 복사했습니다.");
}

function copyText(text, successMessage) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text)
      .then(() => showToast(successMessage))
      .catch(() => showToast("클립보드에 복사하지 못했습니다."));
  } else {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    showToast(successMessage);
  }
}

function exportPrompts() {
  const list = getFilteredPrompts();
  const { label, negative } = STYLE_RECIPES[state.style];
  const lines = [`# ${label} - ${state.section} (${list.length}개)`, ""];
  if (negative) lines.push("## 네거티브 프롬프트", negative, "");
  for (const item of list) {
    lines.push(`### [${item.id}] ${item.title} (${item.ratio})`, buildFullPrompt(item));
    if (item.caption) lines.push("", "학습 캡션 초안", item.caption);
    lines.push("");
  }
  const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = `${state.style}_${state.section}_prompts.txt`;
  document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
  showToast(`${list.length}개 프롬프트를 TXT로 저장했습니다.`);
}

function updatePromptTargets(style, preferred = undefined) {
  const select = document.getElementById("np-target");
  const previous = preferred ?? select.value;
  const sections = SECTIONS[style];
  select.replaceChildren(...Object.entries(sections).map(
    ([id, section]) => new Option(section.title, id)
  ));
  if (Object.hasOwn(sections, previous)) select.value = previous;
}

function openAddPromptModal() {
  document.getElementById("np-style").value = state.style;
  updatePromptTargets(state.style, state.section);
  const m = document.getElementById("add-prompt-modal");
  m.classList.remove("hidden"); m.classList.add("flex");
}
function closeAddPromptModal() {
  const m = document.getElementById("add-prompt-modal");
  m.classList.add("hidden"); m.classList.remove("flex");
  document.getElementById("add-prompt-form").reset();
}
function submitNewPrompt(e) {
  e.preventDefault();
  const style = document.getElementById("np-style").value;
  const target = document.getElementById("np-target").value;
  const title = document.getElementById("np-title").value.trim();
  const shot = document.getElementById("np-shot").value;
  const ratio = document.getElementById("np-ratio").value.trim() || "9:16 (Portrait)";
  const body = document.getElementById("np-body").value.trim();
  const tags = document.getElementById("np-tags").value.split(",").map(s => s.trim()).filter(Boolean);
  if (!title || !body || !Object.hasOwn(SECTIONS[style], target)) return;
  const id = "MY-" + crypto.randomUUID();
  const prompt = { id, style, target, title, category: "직접 추가", shot, ratio, tags, body, isCustom: true };
  const prompts = [prompt, ...readPrompts()];
  if (!writeStored(STORAGE_KEYS.prompts, prompts)) return;
  state.customPrompts = prompts;
  closeAddPromptModal();
  clearSearch();
  selectSection(style, target);
  showToast("새 프롬프트가 저장되었습니다!");
}

function openAddModelModal() { const m = document.getElementById("add-model-modal"); m.classList.remove("hidden"); m.classList.add("flex"); }
function closeAddModelModal() { const m = document.getElementById("add-model-modal"); m.classList.add("hidden"); m.classList.remove("flex"); document.getElementById("add-model-form").reset(); }
function submitNewModel(e) {
  e.preventDefault();
  const name = document.getElementById("new-model-name").value.trim();
  const summary = document.getElementById("new-model-summary").value.trim();
  const dna = document.getElementById("new-model-dna").value.trim();
  if (!name || !dna) return;
  const id = "custom_" + crypto.randomUUID();
  const models = [...readModels(), { id, name, summary, dna }];
  if (!writeStored(STORAGE_KEYS.models, models)) return;
  state.customModels = models;
  closeAddModelModal();
  selectSection("semireal", id);
  showToast(`새 자캐 '${name}' 등록 완료!`);
}

function openAuditModal() {
  document.getElementById("excluded-list").innerHTML = EXCLUDED_LOG.map(ex => `
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1 rounded-lg border border-white/5 bg-surface-950 px-3 py-2">
      <span class="font-semibold text-slate-200">${escapeHtml(ex.id)}. ${escapeHtml(ex.title)}</span>
      <span class="text-amber-300/90 text-[11px]">${escapeHtml(ex.reason)}</span>
    </div>
  `).join("");
  const m = document.getElementById("audit-modal"); m.classList.remove("hidden"); m.classList.add("flex");
}
function closeAuditModal() { const m = document.getElementById("audit-modal"); m.classList.add("hidden"); m.classList.remove("flex"); }

let toastTimer = null;
function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.remove("opacity-0", "translate-y-2"); t.classList.add("opacity-100", "translate-y-0");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.classList.add("opacity-0", "translate-y-2"); t.classList.remove("opacity-100", "translate-y-0"); }, 2200);
}

function escapeHtml(str) {
  return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function renderAll() {
  renderNavigation();
  renderHeaderAndRecipe();
  renderFilters();
  updateProgress();
  renderPrompts();
}

loadState();
renderAll();

window.addEventListener("storage", event => {
  if (event.key === STORAGE_KEYS.checked) {
    state.checked = readChecks();
    updateProgress();
    renderPrompts();
  } else if (event.key === STORAGE_KEYS.prompts || event.key === STORAGE_KEYS.models) {
    state.customPrompts = readPrompts();
    state.customModels = readModels();
    renderAll();
  }
});
