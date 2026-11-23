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

// 영문 tone ➔ 한글 톤 이름 역매핑 표
const englishToneToKorean = Object.fromEntries(
  Object.entries(toneEnglishMap).map(([ko, en]) => [en, ko])
);

// 원본 300개 데이터 배열
let allProducts = [];

// 1. 탐색 상태 객체 (state)
const state = {
  tone: "ALL",
  keyword: "",
  filters: new Set(),
  sort: "recommend"
};

// 2. 필터 규칙표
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

// 3. 정렬 규칙표
const SORTERS = {
  recommend: (a, b) => a._idx - b._idx,
  sales: (a, b) => b._salesScore - a._salesScore,
  purchase: (a, b) => b._purchaseCount - a._purchaseCount,
  priceAsc: (a, b) => Number(a.price) - Number(b.price),
  priceDesc: (a, b) => Number(b.price) - Number(a.price)
};

// 4. 조건 적용 + 정렬 결과 반환 함수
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

document.addEventListener("DOMContentLoaded", () => {
  initLogo();
  initSeasonGroup();
  initSubtoneGroup();
  initTrendingControls();
  initExploreControls();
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
        _idx: idx,
        _salesScore: ((idx * 37 + 19) % 100) + (item.isMockData ? 0 : 25),
        _purchaseCount: ((idx * 53 + 11) % 500) + 120
      }));
      renderTrendingTop3();
      renderList();
    })
    .catch(error => {
      console.error("데이터 로딩 에러:", error);
      renderTrendingTop3();
      renderList();
    });
});

// 브랜드 로고 클릭
function initLogo() {
  const logoBtn = document.getElementById("logoBtn");
  if (logoBtn) {
    logoBtn.onclick = () => switchTab("home");
  }
}

// 요즘 뜨는 꿀조합 TOP 3 렌더링
function renderTrendingTop3() {
  const trendingListEl = document.getElementById("trendingList");
  if (!trendingListEl) return;

  if (allProducts.length === 0) {
    trendingListEl.innerHTML = `<p style="font-size: 12px; color: #888; text-align: center; padding: 12px 0;">인기 조합을 불러오는 중입니다...</p>`;
    return;
  }

  // 구매순 상위 3개 추출
  const top3 = [...allProducts]
    .sort((a, b) => b._purchaseCount - a._purchaseCount)
    .slice(0, 3);

  trendingListEl.innerHTML = top3.map((item, index) => {
    const rank = index + 1;
    const koreanTone = englishToneToKorean[item.tone] || item.tone;
    return `
      <div class="trending-card" data-tone="${koreanTone}" data-title="${item.title}">
        <span class="rank-badge rank-${rank}">${rank}</span>
        <div class="trending-info">
          <div class="trending-top-row">
            <span class="trending-title">${item.title}</span>
            <span class="trending-tone-tag">${koreanTone}</span>
          </div>
          <div class="trending-items-text">${item.lip} · ${item.blusher}</div>
          <div class="trending-bottom-row">
            <span class="trending-sales">누적 구매 ${item._purchaseCount}건</span>
            <span class="trending-price">${Number(item.price).toLocaleString()}원</span>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

// 요즘 뜨는 꿀조합 TOP 3 클릭 이벤트
function initTrendingControls() {
  const trendingMoreBtn = document.getElementById("trendingMoreBtn");
  const trendingListEl = document.getElementById("trendingList");

  if (trendingMoreBtn) {
    trendingMoreBtn.addEventListener("click", () => {
      resetAllFilters();
      state.sort = "purchase";
      const sortSelect = document.getElementById("sortSelect");
      if (sortSelect) sortSelect.value = "purchase";
      switchTab("list");
    });
  }

  if (trendingListEl) {
    trendingListEl.addEventListener("click", (e) => {
      const card = e.target.closest(".trending-card");
      if (!card) return;

      const selectedTone = card.getAttribute("data-tone") || "ALL";
      state.tone = selectedTone;
      state.keyword = "";
      state.filters.clear();
      state.sort = "purchase";

      const toneSelect = document.getElementById("toneSelect");
      const searchInput = document.getElementById("searchInput");
      const sortSelect = document.getElementById("sortSelect");

      if (toneSelect) toneSelect.value = selectedTone;
      if (searchInput) searchInput.value = "";
      if (sortSelect) sortSelect.value = "purchase";
      document.querySelectorAll(".filter-chip").forEach((c) => c.classList.remove("active"));

      switchTab("list");
    });
  }
}

// 계절 클릭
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

// 세부 톤 클릭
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

// 세부 톤 버튼 렌더링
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

// 조합 목록 탭 컨트롤 바인딩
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

// 필터 전체 초기화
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

// 결과 건수 및 카드 목록 렌더링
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

  cardListEl.innerHTML = list.map(item => `
    <div class="card" style="margin-bottom: 12px; padding: 15px; border: 1px solid #ede4f0; border-radius: 12px; background: rgba(255, 255, 255, 0.9);">
      <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
        <div class="card-title" style="font-weight: bold; font-size: 15px; color: #1a1a1a; margin-bottom: 0;">${item.title}</div>
        <span style="font-size: 11px; padding: 2px 7px; border-radius: 6px; background: #f4edf9; color: #7d5a8c; flex-shrink: 0; font-weight: 700;">${item.tone}</span>
      </div>
      <div class="card-items" style="margin-bottom: 10px; display: flex; gap: 5px; flex-wrap: wrap;">
        <span class="item-badge" style="background: #faf6fc; padding: 4px 8px; border-radius: 6px; font-size: 12px; color: #4a3f50;">립: ${item.lip}</span>
        <span class="item-badge" style="background: #faf6fc; padding: 4px 8px; border-radius: 6px; font-size: 12px; color: #4a3f50;">블러셔: ${item.blusher}</span>
        <span class="item-badge" style="background: #faf6fc; padding: 4px 8px; border-radius: 6px; font-size: 12px; color: #4a3f50;">섀도우: ${item.shadow}</span>
      </div>
      <div style="display: flex; justify-content: space-between; align-items: center;">
        <span style="font-size: 11px; color: #888;">누적 구매 ${item._purchaseCount}건</span>
        <span class="card-price" style="font-weight: 800; color: #d65a84; font-size: 15px;">${Number(item.price).toLocaleString()}원</span>
      </div>
    </div>
  `).join("");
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

  const homeSection = document.getElementById("homeSection");
  const resultSection = document.getElementById("resultSection");
  const placeholderSection = document.getElementById("placeholderSection");

  if (tab === "home") {
    if (homeSection) homeSection.classList.remove("hidden");
    if (resultSection) resultSection.classList.add("hidden");
    if (placeholderSection) placeholderSection.classList.add("hidden");
  } else if (tab === "list") {
    if (homeSection) homeSection.classList.add("hidden");
    if (resultSection) resultSection.classList.remove("hidden");
    if (placeholderSection) placeholderSection.classList.add("hidden");
    renderList();
    window.scrollTo(0, 0);
  } else {
    if (homeSection) homeSection.classList.add("hidden");
    if (resultSection) resultSection.classList.add("hidden");
    if (placeholderSection) placeholderSection.classList.remove("hidden");
  }
}
