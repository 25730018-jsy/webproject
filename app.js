// 12톤 매핑 데이터
const toneMap = {
  "봄": ["봄 라이트", "봄 트루", "봄 브라이트"],
  "여름": ["여름 라이트", "여름 트루", "여름 소프트"],
  "가을": ["가을 소프트", "가을 트루", "가을 딥"],
  "겨울": ["겨울 브라이트", "겨울 트루", "겨울 딥"]
};

// 한글 톤 이름 ➔ data.json 영문 tone 매핑 표
const toneEnglishMap = {
  "봄 라이트": "Light Spring",
  "봄 트루": "Warm Spring",
  "봄 브라이트": "Bright Spring",
  "여름 라이트": "Light Summer",
  "여름 트루": "Cool Summer",
  "여름 소프트": "Soft Summer",
  "가을 소프트": "Soft Autumn",
  "가을 트루": "Warm Autumn",
  "가을 딥": "Dark Autumn",
  "겨울 브라이트": "Bright Winter",
  "겨울 트루": "Cool Winter",
  "겨울 딥": "Dark Winter"
};

// 영문 tone ➔ 한글 톤 이름 역매핑 (마이 파우치 검색용)
const toneKoreanMap = Object.fromEntries(
  Object.entries(toneEnglishMap).map(([ko, en]) => [en, ko])
);

// 원본 300개 데이터 배열 (절대 직접 수정하지 않음)
let allProducts = [];

// 찜 목록(마이 파우치) 저장 키 및 상태 Set
const STORAGE_KEY_POUCH = "palette_my_pouch_ids";
let likedIds = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY_POUCH) || "[]"));

// 탐색 상태 객체 (state)
const state = {
  tone: "ALL",          // "ALL" 또는 한글 12톤 ("봄 라이트" ~ "겨울 딥")
  keyword: "",          // 브랜드명 / 제품명 / 화장품 종류 검색어
  pouchKeyword: "",     // 마이 파우치 내 검색어
  filters: new Set(),   // 선택된 조건 필터 키 집합
  sort: "recommend"     // "recommend" | "sales" | "purchase" | "priceAsc" | "priceDesc"
};

// 필터 규칙표 (FILTER_RULES - 기본 4종 + 추가 9종 = 총 13종)
const FILTER_RULES = {
  under40k: (item) => Number(item.price) <= 40000,
  lipTint: (item) => /틴트|글로스|립/.test(item.lip || ""),
  eyePalette: (item) => /팔레트|섀도우/.test(item.shadow || ""),
  oliveBest: (item) => !item.isMockData || /롬앤|클리오|페리페라|웨이크메이크|투쿨포스쿨/.test(`${item.lip} ${item.blusher} ${item.shadow}`),
  under30k: (item) => Number(item.price) <= 30000,
  under50k: (item) => Number(item.price) <= 50000,
  brandRomand: (item) => `${item.title} ${item.lip} ${item.blusher} ${item.shadow}`.includes("롬앤"),
  brandClio: (item) => `${item.title} ${item.lip} ${item.blusher} ${item.shadow}`.includes("클리오"),
  brandPeripera: (item) => `${item.title} ${item.lip} ${item.blusher} ${item.shadow}`.includes("페리페라"),
  brandDasique: (item) => `${item.title} ${item.lip} ${item.blusher} ${item.shadow}`.includes("데이지크"),
  blusherPoint: (item) => /치크|블러셔/.test(item.blusher || ""),
  moodGlow: (item) => /글로우|촉촉|워터|쥬시|듀이/.test(`${item.title} ${item.lip}`),
  moodMute: (item) => /음영|무드|매트|벨벳|소프트/.test(`${item.title} ${item.lip} ${item.shadow}`)
};

// 정렬 규칙표 (SORTERS - 원본 배열을 바꾸지 않고 복사본만 정렬)
const SORTERS = {
  recommend: (a, b) => a._idx - b._idx,
  sales: (a, b) => b._salesScore - a._salesScore,
  purchase: (a, b) => b._purchaseCount - a._purchaseCount,
  priceAsc: (a, b) => Number(a.price) - Number(b.price),
  priceDesc: (a, b) => Number(b.price) - Number(a.price)
};

// 조건 적용 + 정렬 결과 반환 함수 (results)
function results() {
  const cleanKeyword = state.keyword.trim().toLowerCase();

  const filtered = allProducts.filter((item) => {
    if (state.tone !== "ALL") {
      const targetEnglishTone = toneEnglishMap[state.tone] || state.tone;
      if (item.tone !== targetEnglishTone) return false;
    }

    if (cleanKeyword) {
      const searchableText = `${item.title} ${item.lip} ${item.blusher} ${item.shadow}`.toLowerCase();
      if (!searchableText.includes(cleanKeyword)) return false;
    }

    for (const filterKey of state.filters) {
      const rule = FILTER_RULES[filterKey];
      if (rule && !rule(item)) return false;
    }

    return true;
  });

  const sorter = SORTERS[state.sort] || SORTERS.recommend;
  return [...filtered].sort(sorter);
}

// 찜하기(마이 파우치) 토글 함수
function toggleWish(itemId) {
  if (likedIds.has(itemId)) {
    likedIds.delete(itemId);
  } else {
    likedIds.add(itemId);
  }
  localStorage.setItem(STORAGE_KEY_POUCH, JSON.stringify([...likedIds]));
  renderList();
  renderPouch();
}

document.addEventListener("DOMContentLoaded", () => {
  initLogo();
  initSeasonGroup();
  initSubtoneGroup();
  initExploreControls();
  initPouchControls();
  initNav();

  // 300개 json 데이터 로드
  fetch('./data.json')
    .then(response => {
      if (!response.ok) throw new Error("HTTP 오류: " + response.status);
      return response.json();
    })
    .then(data => {
      allProducts = data.map((item, idx) => ({
        ...item,
        _id: item.id !== undefined ? String(item.id) : `item_${idx}`,
        _idx: idx,
        _salesScore: ((idx * 37 + 19) % 100) + (item.isMockData ? 0 : 25),
        _purchaseCount: ((idx * 53 + 11) % 500) + 120
      }));
      renderList();
      renderPouch();
    })
    .catch(error => {
      console.error("데이터 로딩 에러:", error);
      renderList();
      renderPouch();
    });
});

// 브랜드 로고 클릭 (홈으로 이동)
function initLogo() {
  const logoBtn = document.getElementById("logoBtn");
  if (logoBtn) {
    logoBtn.onclick = () => switchTab("home");
  }
}

// 계절(봄/여름/가을/겨울) 클릭
function initSeasonGroup() {
  const seasonGroup = document.getElementById("seasonGroup");
  if (!seasonGroup) return;

  seasonGroup.addEventListener("click", (e) => {
    const btn = e.target.closest(".season-btn");
    if (!btn) return;

    seasonGroup.querySelectorAll(".season-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const season = btn.getAttribute("data-season") || btn.innerText.trim();
    renderSubtones(season);
  });
}

// 세부 톤 클릭 ➔ 즉시 [조합 목록] 탭으로 자동 이동
function initSubtoneGroup() {
  const subtoneGroup = document.getElementById("subtoneGroup");
  if (!subtoneGroup) return;

  subtoneGroup.addEventListener("click", (e) => {
    const btn = e.target.closest(".subtone-btn");
    if (!btn) return;

    subtoneGroup.querySelectorAll(".subtone-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    state.tone = btn.innerText.trim();
    const toneSelect = document.getElementById("toneSelect");
    if (toneSelect) toneSelect.value = state.tone;

    switchTab("list");
  });
}

// 세부 톤 버튼 그려주기
function renderSubtones(season) {
  const subtoneWrapper = document.getElementById("subtoneWrapper");
  const subtoneGroup = document.getElementById("subtoneGroup");
  if (!subtoneGroup) return;

  if (subtoneWrapper) subtoneWrapper.classList.remove("hidden");

  const tones = toneMap[season] || toneMap["봄"];

  subtoneGroup.innerHTML = tones
    .map((tone) => `<button type="button" class="subtone-btn ${state.tone === tone ? "active" : ""}">${tone}</button>`)
    .join("");
}

// 조합 목록 탭 검색·필터·더보기(+)·정렬·초기화 이벤트 바인딩
function initExploreControls() {
  const toneSelect = document.getElementById("toneSelect");
  const searchInput = document.getElementById("searchInput");
  const filterWrap = document.getElementById("filterChips");
  const moreFilterBtn = document.getElementById("moreFilterBtn");
  const extraFilterChips = document.getElementById("extraFilterChips");
  const sortSelect = document.getElementById("sortSelect");
  const resetFilterBtn = document.getElementById("resetFilterBtn");

  if (toneSelect) {
    toneSelect.addEventListener("change", (e) => {
      state.tone = e.target.value;
      renderList();
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      state.keyword = e.target.value;
      renderList();
    });
  }

  if (filterWrap) {
    filterWrap.addEventListener("click", (e) => {
      const chip = e.target.closest(".filter-chip");
      if (!chip) return;

      const key = chip.getAttribute("data-filter");
      if (state.filters.has(key)) {
        state.filters.delete(key);
        chip.classList.remove("active");
      } else {
        state.filters.add(key);
        chip.classList.add("active");
      }
      renderList();
    });
  }

  if (moreFilterBtn && extraFilterChips) {
    moreFilterBtn.addEventListener("click", () => {
      const isHidden = extraFilterChips.classList.toggle("hidden");
      moreFilterBtn.innerText = isHidden ? "+" : "−";
      moreFilterBtn.classList.toggle("open", !isHidden);
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      state.sort = e.target.value;
      renderList();
    });
  }

  if (resetFilterBtn) {
    resetFilterBtn.addEventListener("click", resetAllFilters);
  }
}

// 마이 파우치 탭 검색 이벤트 바인딩
function initPouchControls() {
  const pouchSearchInput = document.getElementById("pouchSearchInput");
  const pouchSearchClearBtn = document.getElementById("pouchSearchClearBtn");

  if (pouchSearchInput) {
    pouchSearchInput.addEventListener("input", (e) => {
      state.pouchKeyword = e.target.value;
      renderPouch();
    });
  }

  if (pouchSearchClearBtn) {
    pouchSearchClearBtn.addEventListener("click", () => {
      state.pouchKeyword = "";
      if (pouchSearchInput) pouchSearchInput.value = "";
      renderPouch();
    });
  }
}

// 필터 전체 초기화 (↻)
function resetAllFilters() {
  state.tone = "ALL";
  state.keyword = "";
  state.filters.clear();
  state.sort = "recommend";

  const toneSelect = document.getElementById("toneSelect");
  const searchInput = document.getElementById("searchInput");
  const sortSelect = document.getElementById("sortSelect");

  if (toneSelect) toneSelect.value = "ALL";
  if (searchInput) searchInput.value = "";
  if (sortSelect) sortSelect.value = "recommend";

  document.querySelectorAll(".filter-chip").forEach((c) => c.classList.remove("active"));
  renderList();
}

// 공통 카드 HTML 생성기 (우측 상단 하트 버튼 포함)
function createProductCardHTML(item) {
  const isLiked = likedIds.has(item._id);
  const koTone = toneKoreanMap[item.tone] || item.tone;

  return `
    <div class="card" style="padding: 15px; border: 1px solid #e0e0e0; border-radius: 8px; background: #fff;">
      <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <div class="card-title" style="font-weight: bold; font-size: 15px; color: #1a1a1a; line-height: 1.35;">${item.title}</div>
        <div class="card-top-right">
          <span style="font-size: 11px; padding: 2px 6px; border-radius: 4px; background: #f2f2f2; color: #555; font-weight: 600;">${koTone}</span>
          <button
            type="button"
            class="wish-btn ${isLiked ? "liked" : ""}"
            onclick="toggleWish('${item._id}')"
            aria-label="마이 파우치에 저장"
            title="${isLiked ? "찜 해제" : "마이 파우치에 저장"}"
          >${isLiked ? "♥" : "♡"}</button>
        </div>
      </div>
      <div class="card-items" style="margin-bottom: 10px; display: flex; gap: 5px; flex-wrap: wrap;">
        <span class="item-badge" style="background: #f5f5f5; padding: 4px 8px; border-radius: 4px; font-size: 12px; color: #444;">립: ${item.lip}</span>
        <span class="item-badge" style="background: #f5f5f5; padding: 4px 8px; border-radius: 4px; font-size: 12px; color: #444;">블러셔: ${item.blusher}</span>
        <span class="item-badge" style="background: #f5f5f5; padding: 4px 8px; border-radius: 4px; font-size: 12px; color: #444;">섀도우: ${item.shadow}</span>
      </div>
      <div style="display: flex; justify-content: space-between; align-items: center;">
        <span style="font-size: 11px; color: #888;">누적 구매 ${item._purchaseCount}건</span>
        <span class="card-price" style="font-weight: 800; color: #e91e63; font-size: 15px;">${Number(item.price).toLocaleString()}원</span>
      </div>
    </div>
  `;
}

// 조합 목록 렌더링 (renderList)
function renderList() {
  const countEl = document.getElementById("resultCountText");
  const cardListEl = document.getElementById("cardList");

  const list = results();

  let activeConditionCount = state.filters.size;
  if (state.tone !== "ALL") activeConditionCount += 1;
  if (state.keyword.trim() !== "") activeConditionCount += 1;

  if (countEl) {
    countEl.innerText = activeConditionCount > 0
      ? `총 ${list.length}개 조합 · 조건 ${activeConditionCount}개 적용`
      : `총 ${list.length}개 조합`;
  }

  if (!cardListEl) return;

  if (allProducts.length === 0) {
    cardListEl.innerHTML = `<div class="card" style="padding: 15px;"><p style="font-size: 13px; color: #666;">데이터를 불러오지 못했습니다. VS Code 우측 하단의 <b>Go Live</b> 버튼으로 실행해 주세요!</p></div>`;
    return;
  }

  if (list.length === 0) {
    cardListEl.innerHTML = `
      <div class="empty-box">
        <p>선택한 조건에 맞는 메이크업 조합이 없습니다.</p>
        <button type="button" class="empty-reset-btn" onclick="resetAllFilters()">조건 전체 해제하기</button>
      </div>
    `;
    return;
  }

  cardListEl.innerHTML = list.map(createProductCardHTML).join("");
}

// 마이 파우치(찜 목록) 렌더링 (renderPouch)
function renderPouch() {
  const countEl = document.getElementById("pouchCountText");
  const pouchListEl = document.getElementById("pouchCardList");
  if (!pouchListEl) return;

  const savedItems = allProducts.filter((item) => likedIds.has(item._id));
  const cleanPouchKeyword = state.pouchKeyword.trim().toLowerCase();

  const filteredSaved = cleanPouchKeyword
    ? savedItems.filter((item) => {
        const koTone = toneKoreanMap[item.tone] || "";
        const searchable = `${item.title} ${item.tone} ${koTone} ${item.lip} ${item.blusher} ${item.shadow}`.toLowerCase();
        return searchable.includes(cleanPouchKeyword);
      })
    : savedItems;

  if (countEl) {
    countEl.innerText = cleanPouchKeyword
      ? `검색 결과 ${filteredSaved.length}개 (전체 찜 ${savedItems.length}개)`
      : `총 ${savedItems.length}개 저장됨`;
  }

  if (savedItems.length === 0) {
    pouchListEl.innerHTML = `
      <div class="empty-box">
        <p>아직 마이 파우치에 저장된 조합이 없습니다.<br>조합 목록에서 <b>♡ 하트</b>를 눌러 나만의 파우치를 채워보세요!</p>
        <button type="button" class="empty-reset-btn" onclick="switchTab('list')">조합 둘러보기</button>
      </div>
    `;
    return;
  }

  if (filteredSaved.length === 0) {
    pouchListEl.innerHTML = `
      <div class="empty-box">
        <p>'${state.pouchKeyword}'에 해당하는 찜한 조합이 없습니다.</p>
        <button type="button" class="empty-reset-btn" onclick="document.getElementById('pouchSearchClearBtn').click()">검색어 초기화</button>
      </div>
    `;
    return;
  }

  pouchListEl.innerHTML = filteredSaved.map(createProductCardHTML).join("");
}

// 하단 네비게이션 클릭
function initNav() {
  const navs = [
    { id: "bNavHome", tab: "home" },
    { id: "bNavList", tab: "list" },
    { id: "bNavPouch", tab: "pouch" }
  ];

  navs.forEach(({ id, tab }) => {
    const el = document.getElementById(id);
    if (el) el.onclick = () => switchTab(tab);
  });
}

// 탭 전환 처리
function switchTab(tab) {
  const updateActive = (id, targetTab) => {
    const el = document.getElementById(id);
    if (el) el.classList.toggle("active", tab === targetTab);
  };

  updateActive("bNavHome", "home");
  updateActive("bNavList", "list");
  updateActive("bNavPouch", "pouch");

  const pcSection = document.getElementById("personalColorSection");
  const resultSection = document.getElementById("resultSection");
  const pouchSection = document.getElementById("pouchSection");

  if (tab === "home") {
    if (pcSection) pcSection.classList.remove("hidden");
    if (resultSection) resultSection.classList.add("hidden");
    if (pouchSection) pouchSection.classList.add("hidden");
  } else if (tab === "list") {
    if (pcSection) pcSection.classList.add("hidden");
    if (resultSection) resultSection.classList.remove("hidden");
    if (pouchSection) pouchSection.classList.add("hidden");
    renderList();
    window.scrollTo(0, 0);
  } else {
    if (pcSection) pcSection.classList.add("hidden");
    if (resultSection) resultSection.classList.add("hidden");
    if (pouchSection) pouchSection.classList.remove("hidden");
    renderPouch();
    window.scrollTo(0, 0);
  }
}