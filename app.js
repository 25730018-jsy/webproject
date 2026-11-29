// 12톤 매핑 데이터
const toneMap = {
  "봄": ["봄 라이트", "봄 트루", "봄 브라이트"],
  "여름": ["여름 라이트", "여름 트루", "여름 소프트"],
  "가을": ["가을 소프트", "가을 트루", "가을 딥"],
  "겨울": ["겨울 브라이트", "겨울 트루", "겨울 딥"]
};

// 12색 톤 가이드 상세 데이터
const TONE_GUIDE_DATA = [
  {
    seasonTitle: "봄 웜톤 (따뜻하고 밝거나 선명함)",
    dotClass: "paint-spring",
    tones: [
      {
        label: "봄 라이트",
        filterKey: "봄 라이트",
        desc: "밝고 부드러운 파스텔 계열이 어울리며 화사하고 산뜻한 이미지."
      },
      {
        label: "봄 트루(웜)",
        filterKey: "봄 트루",
        desc: "따뜻함이 가장 두드러지고 중간 밝기·맑은 색감이 잘 맞으며 생기 있는 이미지."
      },
      {
        label: "봄 브라이트",
        filterKey: "봄 브라이트",
        desc: "채도가 높고 선명한 색에서 생기가 돌며 경쾌하고 또렷한 이미지."
      }
    ]
  },
  {
    seasonTitle: "여름 쿨톤 (차갑고 부드럽거나 밝음)",
    dotClass: "paint-summer",
    tones: [
      {
        label: "여름 라이트",
        filterKey: "여름 라이트",
        desc: "연하고 맑은 파스텔 계열이 잘 맞으며 투명하고 여리여리한 이미지."
      },
      {
        label: "여름 트루(쿨)",
        filterKey: "여름 트루",
        desc: "차가운 성질이 중심이 되며 은은하고 깔끔한 쿨톤 색상이 어울리는 이미지."
      },
      {
        label: "여름 뮤트",
        filterKey: "여름 소프트",
        desc: "회색빛이 살짝 섞인 부드러운 톤 다운 컬러가 어울리며 차분하고 우아한 이미지."
      }
    ]
  },
  {
    seasonTitle: "가을 웜톤 (따뜻하고 깊거나 부드러움)",
    dotClass: "paint-autumn",
    tones: [
      {
        label: "가을 뮤트",
        filterKey: "가을 소프트",
        desc: "탁하고 부드러운 저채도 컬러가 잘 맞으며 내추럴하고 차분한 이미지."
      },
      {
        label: "가을 트루(웜)",
        filterKey: "가을 트루",
        desc: "깊고 풍부한 웜톤 색상이 어울리며 따뜻하고 안정감 있는 이미지."
      },
      {
        label: "가을 딥",
        filterKey: "가을 딥",
        desc: "어둡고 무게감 있는 컬러가 잘 맞으며 그윽하고 성숙한 이미지."
      }
    ]
  },
  {
    seasonTitle: "겨울 쿨톤 (차갑고 선명하거나 깊음)",
    dotClass: "paint-winter",
    tones: [
      {
        label: "겨울 브라이트",
        filterKey: "겨울 브라이트",
        desc: "선명하고 쨍한 고채도 색상이 어울리며 도시적이고 화려한 이미지."
      },
      {
        label: "겨울 트루(쿨)",
        filterKey: "겨울 트루",
        desc: "차갑고 대비감이 뚜렷한 색상이 잘 맞으며 세련되고 날카로운 이미지."
      },
      {
        label: "겨울 딥",
        filterKey: "겨울 딥",
        desc: "어둡고 묵직한 쿨톤 컬러가 어울리며 강렬하고 카리스마 있는 이미지."
      }
    ]
  }
];

// 12톤별 대표 팔레트 팬 컬러
const tonePanGradient = {
  "봄 라이트": "linear-gradient(135deg, #ffd1ba 0%, #ff9a8b 100%)",
  "봄 트루": "linear-gradient(135deg, #ff9a76 0%, #ff6a88 100%)",
  "봄 브라이트": "linear-gradient(135deg, #ff758f 0%, #ff3355 100%)",
  "여름 라이트": "linear-gradient(135deg, #e2d1f9 0%, #f4c2c2 100%)",
  "여름 트루": "linear-gradient(135deg, #d4a5c7 0%, #b565a7 100%)",
  "여름 소프트": "linear-gradient(135deg, #d8bfd8 0%, #9b89b3 100%)",
  "가을 소프트": "linear-gradient(135deg, #e6b89c 0%, #c88a6d 100%)",
  "가을 트루": "linear-gradient(135deg, #d97742 0%, #a84a28 100%)",
  "가을 딥": "linear-gradient(135deg, #9e472a 0%, #5c2616 100%)",
  "겨울 브라이트": "linear-gradient(135deg, #e63973 0%, #9b2242 100%)",
  "겨울 트루": "linear-gradient(135deg, #b5175c 0%, #6a0f3b 100%)",
  "겨울 딥": "linear-gradient(135deg, #721121 0%, #360714 100%)"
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

// 영문 tone ➔ 한글 톤 이름 역매핑
const toneKoreanMap = Object.fromEntries(
  Object.entries(toneEnglishMap).map(([ko, en]) => [en, ko])
);

// 계절(Spring/Summer/Autumn/Winter) × 카테고리(LIP/CHEEK/EYE) ➔ ./images/ 파일 자동 매핑
function getSwatchImagePath(enTone, category) {
  const toneStr = (enTone || "").toLowerCase();
  let seasonKey = "spring";
  if (toneStr.includes("summer") || toneStr.includes("여름")) seasonKey = "summer";
  else if (toneStr.includes("autumn") || toneStr.includes("가을")) seasonKey = "autumn";
  else if (toneStr.includes("winter") || toneStr.includes("겨울")) seasonKey = "winter";

  const catStr = (category || "LIP").toLowerCase();
  const catKey = catStr === "cheek" ? "cheek" : catStr === "eye" ? "eye" : "lip";

  return `./images/${seasonKey}_${catKey}.png`;
}

// 원본 300개 데이터 배열
let allProducts = [];

// 1) 세트 단위 찜 목록
const STORAGE_KEY_POUCH = "palette_my_pouch_ids";
let likedIds = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY_POUCH) || "[]"));

// 2) 단품(LIP / CHEEK / EYE) 개별 찜 목록
const STORAGE_KEY_SINGLE_ITEMS = "palette_my_single_items";
let likedSingleItems = new Map(JSON.parse(localStorage.getItem(STORAGE_KEY_SINGLE_ITEMS) || "[]"));

// 로그인 상태
const STORAGE_KEY_USER = "palette_demo_user";
const DEMO_USER_PROFILE = {
  nickname: "메이크업뉴비",
  email: "newbie.beauty@palette.kr",
  badge: "PALETTE ROOKIE",
  myTone: "봄 라이트"
};
let currentUser = JSON.parse(localStorage.getItem(STORAGE_KEY_USER) || "null");

// 탐색 & 검색 & 랭킹 상태 객체
const state = {
  tone: "ALL",
  keyword: "",
  quickKeyword: "",
  pouchKeyword: "",
  rankSeason: "ALL",
  filters: new Set(),
  sort: "recommend"
};

// 필터 규칙표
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

// 정렬 규칙표
const SORTERS = {
  recommend: (a, b) => a._idx - b._idx,
  sales: (a, b) => b._salesScore - a._salesScore,
  purchase: (a, b) => b._purchaseCount - a._purchaseCount,
  priceAsc: (a, b) => Number(a.price) - Number(b.price),
  priceDesc: (a, b) => Number(b.price) - Number(a.price)
};

// 리스트 탭 결과 반환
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

// 로그인 / 로그아웃
function loginDemoAccount() {
  currentUser = { ...DEMO_USER_PROFILE };
  localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(currentUser));
  renderPouchAuth();
}

function logoutDemoAccount() {
  currentUser = null;
  localStorage.removeItem(STORAGE_KEY_USER);
  renderPouchAuth();
}

function getTotalSavedCount() {
  return likedIds.size + likedSingleItems.size;
}

function renderPouchAuth() {
  const authBox = document.getElementById("pouchAuthBox");
  if (!authBox) return;

  if (!currentUser) {
    authBox.innerHTML = `
      <div class="auth-guest-row">
        <div class="auth-guest-info">
          <div class="auth-guest-avatar">👤</div>
          <div>
            <div class="auth-guest-title">로그인이 필요해요</div>
            <div class="auth-guest-desc">로그인하고 내 파우치 조합을 관리해 보세요</div>
          </div>
        </div>
        <button type="button" class="auth-login-btn" onclick="loginDemoAccount()">로그인하기</button>
      </div>
    `;
    return;
  }

  authBox.innerHTML = `
    <div class="auth-user-card">
      <div class="auth-user-top">
        <div class="auth-user-left">
          <div class="auth-user-avatar">👤</div>
          <div>
            <div class="auth-user-name-row">
              <span class="auth-user-nickname">${currentUser.nickname}</span>
              <span class="auth-level-badge">${currentUser.badge}</span>
            </div>
            <div class="auth-user-sub">${currentUser.email}</div>
          </div>
        </div>
        <button type="button" class="auth-logout-btn" onclick="logoutDemoAccount()">로그아웃</button>
      </div>
      <div class="auth-user-stats">
        <div class="auth-stat-item">
          <span class="auth-stat-label">관심 퍼스널컬러</span>
          <span class="auth-stat-val">${currentUser.myTone}</span>
        </div>
        <div class="auth-stat-item">
          <span class="auth-stat-label">저장한 파우치</span>
          <span class="auth-stat-val">세트 ${likedIds.size} · 단품 ${likedSingleItems.size}</span>
        </div>
      </div>
    </div>
  `;
}

function updatePouchBadge() {
  const badge = document.getElementById("pouchNavBadge");
  if (!badge) return;
  const totalCount = getTotalSavedCount();
  badge.innerText = totalCount;
  badge.classList.toggle("hidden", totalCount === 0);
}

// 세트 하트가 켜져 있는지 판별
function isSetFullyLiked(item) {
  if (!item) return false;
  if (likedIds.has(item._id)) return true;
  const lipKey = `LIP::${item.lip}`;
  const cheekKey = `CHEEK::${item.blusher}`;
  const eyeKey = `EYE::${item.shadow}`;
  return likedSingleItems.has(lipKey) && likedSingleItems.has(cheekKey) && likedSingleItems.has(eyeKey);
}

// 세트 전체 찜하기 토글
function toggleWish(itemId) {
  const targetItem = allProducts.find((p) => p._id === itemId);
  const currentlyLiked = targetItem ? isSetFullyLiked(targetItem) : likedIds.has(itemId);

  if (currentlyLiked) {
    likedIds.delete(itemId);
    if (targetItem) {
      likedSingleItems.delete(`LIP::${targetItem.lip}`);
      likedSingleItems.delete(`CHEEK::${targetItem.blusher}`);
      likedSingleItems.delete(`EYE::${targetItem.shadow}`);
    }
  } else {
    likedIds.add(itemId);
    if (targetItem) {
      likedSingleItems.set(`LIP::${targetItem.lip}`, {
        key: `LIP::${targetItem.lip}`,
        category: "LIP",
        name: targetItem.lip,
        tone: targetItem.tone,
        sourceTitle: targetItem.title
      });
      likedSingleItems.set(`CHEEK::${targetItem.blusher}`, {
        key: `CHEEK::${targetItem.blusher}`,
        category: "CHEEK",
        name: targetItem.blusher,
        tone: targetItem.tone,
        sourceTitle: targetItem.title
      });
      likedSingleItems.set(`EYE::${targetItem.shadow}`, {
        key: `EYE::${targetItem.shadow}`,
        category: "EYE",
        name: targetItem.shadow,
        tone: targetItem.tone,
        sourceTitle: targetItem.title
      });
    }
  }

  localStorage.setItem(STORAGE_KEY_POUCH, JSON.stringify([...likedIds]));
  localStorage.setItem(STORAGE_KEY_SINGLE_ITEMS, JSON.stringify([...likedSingleItems.entries()]));
  refreshAllViews();
}

// 개별 단품(LIP / CHEEK / EYE) 하트 토글
function toggleSingleItemWish(category, encodedName, encodedTone, encodedSourceTitle) {
  const name = decodeURIComponent(encodedName);
  const tone = decodeURIComponent(encodedTone);
  const sourceTitle = decodeURIComponent(encodedSourceTitle);
  const key = `${category}::${name}`;

  if (likedSingleItems.has(key)) {
    likedSingleItems.delete(key);
    allProducts.forEach((p) => {
      if (
        (category === "LIP" && p.lip === name) ||
        (category === "CHEEK" && p.blusher === name) ||
        (category === "EYE" && p.shadow === name)
      ) {
        likedIds.delete(p._id);
      }
    });
  } else {
    likedSingleItems.set(key, {
      key,
      category,
      name,
      tone,
      sourceTitle
    });
    allProducts.forEach((p) => {
      if (
        likedSingleItems.has(`LIP::${p.lip}`) &&
        likedSingleItems.has(`CHEEK::${p.blusher}`) &&
        likedSingleItems.has(`EYE::${p.shadow}`)
      ) {
        likedIds.add(p._id);
      }
    });
  }

  localStorage.setItem(STORAGE_KEY_POUCH, JSON.stringify([...likedIds]));
  localStorage.setItem(STORAGE_KEY_SINGLE_ITEMS, JSON.stringify([...likedSingleItems.entries()]));
  refreshAllViews();
}

function removeSingleItemByKey(encodedKey) {
  const key = decodeURIComponent(encodedKey);
  const removed = likedSingleItems.get(key);
  likedSingleItems.delete(key);

  if (removed) {
    allProducts.forEach((p) => {
      if (
        (removed.category === "LIP" && p.lip === removed.name) ||
        (removed.category === "CHEEK" && p.blusher === removed.name) ||
        (removed.category === "EYE" && p.shadow === removed.name)
      ) {
        likedIds.delete(p._id);
      }
    });
  }

  localStorage.setItem(STORAGE_KEY_POUCH, JSON.stringify([...likedIds]));
  localStorage.setItem(STORAGE_KEY_SINGLE_ITEMS, JSON.stringify([...likedSingleItems.entries()]));
  refreshAllViews();
}

function refreshAllViews() {
  updatePouchBadge();
  renderPouchAuth();
  renderTop4();
  renderQuickSearch();
  renderList();
  renderRank();
  renderPouch();
}

document.addEventListener("DOMContentLoaded", () => {
  initLogo();
  initSeasonGroup();
  initSubtoneGroup();
  renderToneGuide();
  initQuickSearchControls();
  initExploreControls();
  initRankControls();
  initPouchControls();
  initNav();
  updatePouchBadge();
  renderPouchAuth();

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
      refreshAllViews();
    })
    .catch(error => {
      console.error("데이터 로딩 에러:", error);
      refreshAllViews();
    });
});

function initLogo() {
  const logoBtn = document.getElementById("logoBtn");
  if (logoBtn) {
    logoBtn.onclick = () => switchTab("home");
  }
}

/* === 4계절 1등 TOP 4 전용 렌더링 === */
function renderTop4() {
  const top4ListEl = document.getElementById("top4CardList");
  if (!top4ListEl) return;

  if (allProducts.length === 0) {
    top4ListEl.innerHTML = `<div class="empty-box"><p>데이터를 불러오는 중입니다...</p></div>`;
    return;
  }

  const seasonConfigs = [
    { enKey: "Spring", badgeText: "🌸 봄 웜톤 1위 BEST", hotTag: "🔥 봄웜 압도적 1위" },
    { enKey: "Summer", badgeText: "💧 여름 쿨톤 1위 BEST", hotTag: "✨ 여름쿨 압도적 1위" },
    { enKey: "Autumn", badgeText: "🍂 가을 웜톤 1위 BEST", hotTag: "🍁 가을웜 압도적 1위" },
    { enKey: "Winter", badgeText: "❄️ 겨울 쿨톤 1위 BEST", hotTag: "💎 겨울쿨 압도적 1위" }
  ];

  top4ListEl.innerHTML = seasonConfigs
    .map((cfg) => {
      const seasonItems = allProducts
        .filter((item) => (item.tone || "").includes(cfg.enKey))
        .sort((a, b) => (b._purchaseCount + b._salesScore * 3) - (a._purchaseCount + a._salesScore * 3));

      const bestItem = seasonItems[0];
      if (!bestItem) return "";

      const isLiked = isSetFullyLiked(bestItem);
      const koTone = toneKoreanMap[bestItem.tone] || bestItem.tone;
      const pillClass = getTonePillClass(bestItem.tone);

      return `
        <div class="product-card rank-top-1">
          <div class="rank-crown-row">
            <span class="rank-medal-badge medal-1">👑 ${cfg.badgeText}</span>
            <span class="rank-hot-tag">${cfg.hotTag}</span>
          </div>
          <div class="card-header-row">
            <div class="card-title">${bestItem.title}</div>
            <div class="card-top-right">
              <span class="tone-pill ${pillClass}">${koTone}</span>
              <button
                type="button"
                class="wish-btn ${isLiked ? "liked" : ""}"
                onclick="toggleWish('${bestItem._id}')"
                aria-label="세트 전체 파우치에 저장"
                title="${isLiked ? "세트 찜 해제" : "세트 전체 저장"}"
              >${isLiked ? "♥" : "♡"}</button>
            </div>
          </div>
          <div class="card-items">
            ${createItemRowHTML("LIP", "cat-lip", bestItem.lip, bestItem)}
            ${createItemRowHTML("CHEEK", "cat-blusher", bestItem.blusher, bestItem)}
            ${createItemRowHTML("EYE", "cat-shadow", bestItem.shadow, bestItem)}
          </div>
          <div class="card-footer-row">
            <span class="purchase-text">누적 구매 ${bestItem._purchaseCount}건</span>
            <span class="card-price">${Number(bestItem.price).toLocaleString()}원</span>
          </div>
        </div>
      `;
    })
    .join("");
}

/* === 12색 톤 가이드 렌더링 및 톤 바로가기 === */
function renderToneGuide() {
  const container = document.getElementById("toneGuideContainer");
  if (!container) return;

  container.innerHTML = TONE_GUIDE_DATA.map((group) => {
    const toneItemsHTML = group.tones.map((t) => {
      const grad = tonePanGradient[t.filterKey] || "linear-gradient(135deg, #ff9a76, #ff6a88)";
      return `
        <div class="guide-tone-item">
          <div class="guide-tone-left">
            <span class="guide-pan-circle" style="background: ${grad};"></span>
            <div>
              <div class="guide-tone-name">${t.label}</div>
              <div class="guide-tone-desc">${t.desc}</div>
            </div>
          </div>
          <button type="button" class="guide-go-btn" onclick="goToToneFromGuide('${t.filterKey}')">조합 보기 →</button>
        </div>
      `;
    }).join("");

    return `
      <div class="guide-season-block">
        <div class="guide-season-header">
          <span class="guide-season-dot ${group.dotClass}"></span>
          <h3 class="guide-season-title">${group.seasonTitle}</h3>
        </div>
        <div class="guide-tone-list">
          ${toneItemsHTML}
        </div>
      </div>
    `;
  }).join("");
}

function goToToneFromGuide(toneFilterKey) {
  state.tone = toneFilterKey;
  const toneSelect = document.getElementById("toneSelect");
  if (toneSelect) toneSelect.value = toneFilterKey;
  switchTab("list");
}

function initSeasonGroup() {
  const seasonGroup = document.getElementById("seasonGroup");
  if (!seasonGroup) return;

  seasonGroup.addEventListener("click", (e) => {
    const btn = e.target.closest(".season-btn");
    if (!btn) return;

    seasonGroup.querySelectorAll(".season-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const season = btn.getAttribute("data-season");
    renderSubtones(season);
  });
}

function initSubtoneGroup() {
  const subtoneGroup = document.getElementById("subtoneGroup");
  if (!subtoneGroup) return;

  subtoneGroup.addEventListener("click", (e) => {
    const btn = e.target.closest(".subtone-pan-btn");
    if (!btn) return;

    subtoneGroup.querySelectorAll(".subtone-pan-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    state.tone = btn.getAttribute("data-tone");
    const toneSelect = document.getElementById("toneSelect");
    if (toneSelect) toneSelect.value = state.tone;

    setTimeout(() => {
      switchTab("list");
    }, 120);
  });
}

function renderSubtones(season) {
  const subtoneWrapper = document.getElementById("subtoneWrapper");
  const subtoneGroup = document.getElementById("subtoneGroup");
  if (!subtoneGroup) return;

  if (subtoneWrapper) subtoneWrapper.classList.remove("hidden");

  const tones = toneMap[season] || toneMap["봄"];

  subtoneGroup.innerHTML = tones
    .map((tone) => {
      const grad = tonePanGradient[tone] || "linear-gradient(135deg, #ff9a76, #ff6a88)";
      const enTone = (toneEnglishMap[tone] || "").split(" ")[0];
      const displayKo = tone === "여름 소프트" ? "여름 뮤트" : tone === "가을 소프트" ? "가을 뮤트" : tone;
      return `
        <button type="button" class="subtone-pan-btn ${state.tone === tone ? "active" : ""}" data-tone="${tone}">
          <span class="pan-color-disk" style="background: ${grad};"></span>
          <span class="pan-ko">${displayKo}</span>
          <span class="pan-en">${enTone.toUpperCase()}</span>
          <span class="pan-go-tag">선택</span>
        </button>
      `;
    })
    .join("");
}

/* === 검색 탭 이벤트 및 렌더링 === */
function initQuickSearchControls() {
  const quickInput = document.getElementById("quickSearchInput");
  const quickClear = document.getElementById("quickSearchClearBtn");
  const tagsWrap = document.getElementById("quickTagsWrap");

  if (quickInput) {
    quickInput.addEventListener("input", (e) => {
      state.quickKeyword = e.target.value;
      updateQuickTagActiveState();
      renderQuickSearch();
    });
  }

  if (quickClear) {
    quickClear.addEventListener("click", () => {
      state.quickKeyword = "";
      if (quickInput) quickInput.value = "";
      updateQuickTagActiveState();
      renderQuickSearch();
    });
  }

  if (tagsWrap) {
    tagsWrap.addEventListener("click", (e) => {
      const chip = e.target.closest(".quick-tag-chip");
      if (!chip) return;
      const q = chip.getAttribute("data-q") || "";
      state.quickKeyword = state.quickKeyword === q ? "" : q;
      if (quickInput) quickInput.value = state.quickKeyword;
      updateQuickTagActiveState();
      renderQuickSearch();
    });
  }
}

function updateQuickTagActiveState() {
  const tagsWrap = document.getElementById("quickTagsWrap");
  if (!tagsWrap) return;
  tagsWrap.querySelectorAll(".quick-tag-chip").forEach((chip) => {
    chip.classList.toggle("active", chip.getAttribute("data-q") === state.quickKeyword.trim());
  });
}

function renderQuickSearch() {
  const countEl = document.getElementById("quickSearchCountText");
  const listEl = document.getElementById("quickSearchCardList");
  if (!listEl) return;

  if (allProducts.length === 0) {
    listEl.innerHTML = `<div class="empty-box"><p>데이터를 불러오는 중입니다...</p></div>`;
    return;
  }

  const cleanQ = state.quickKeyword.trim().toLowerCase();
  const matched = cleanQ
    ? allProducts.filter((item) => {
        const koTone = toneKoreanMap[item.tone] || "";
        const searchable = `${item.title} ${item.tone} ${koTone} ${item.lip} ${item.blusher} ${item.shadow}`.toLowerCase();
        return searchable.includes(cleanQ);
      })
    : allProducts;

  if (countEl) {
    countEl.innerText = cleanQ
      ? `'${state.quickKeyword}' 검색 결과 ${matched.length}개`
      : `전체 ${matched.length}개 조합`;
  }

  if (matched.length === 0) {
    listEl.innerHTML = `
      <div class="empty-box">
        <p>'${state.quickKeyword}'에 일치하는 조합이 없습니다.</p>
        <button type="button" class="empty-reset-btn" onclick="document.getElementById('quickSearchClearBtn').click()">검색어 초기화</button>
      </div>
    `;
    return;
  }

  listEl.innerHTML = matched.map(createProductCardHTML).join("");
}

/* === 립 · 블러셔 · 섀도우 각 줄 (발색 썸네일 포함) === */
function createItemRowHTML(category, catClass, name, item) {
  const key = `${category}::${name}`;
  const isItemLiked = likedSingleItems.has(key);
  const encName = encodeURIComponent(name || "");
  const encTone = encodeURIComponent(item.tone || "");
  const encTitle = encodeURIComponent(item.title || "");
  const imgSrc = getSwatchImagePath(item.tone, category);

  return `
    <div class="item-row">
      <div class="item-left-group">
        <img
          src="${imgSrc}"
          alt="${category} 발색"
          class="item-thumb-img"
          loading="lazy"
        />
        <div class="item-text-col">
          <span class="item-cat ${catClass}">${category}</span>
          <span class="item-name">${name}</span>
        </div>
      </div>
      <button
        type="button"
        class="item-wish-btn ${isItemLiked ? "liked" : ""}"
        onclick="toggleSingleItemWish('${category}', '${encName}', '${encTone}', '${encTitle}')"
        aria-label="${name} 개별 찜하기"
        title="${isItemLiked ? "개별 찜 해제" : "이 제품만 파우치에 저장"}"
      >${isItemLiked ? "♥" : "♡"}</button>
    </div>
  `;
}

/* === 전체 인기 랭킹 탭 렌더링 === */
function initRankControls() {
  const rankTabs = document.getElementById("rankSeasonTabs");
  if (!rankTabs) return;

  rankTabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".rank-tab-btn");
    if (!btn) return;

    rankTabs.querySelectorAll(".rank-tab-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    state.rankSeason = btn.getAttribute("data-rank-season");
    renderRank();
  });
}

function renderRank() {
  const rankListEl = document.getElementById("rankCardList");
  if (!rankListEl) return;

  if (allProducts.length === 0) {
    rankListEl.innerHTML = `<div class="empty-box"><p>데이터를 불러오는 중입니다...</p></div>`;
    return;
  }

  const seasonEnMap = {
    "봄": "Spring",
    "여름": "Summer",
    "가을": "Autumn",
    "겨울": "Winter"
  };

  let filteredRank = [...allProducts];
  if (state.rankSeason !== "ALL") {
    const targetEn = seasonEnMap[state.rankSeason] || "Spring";
    filteredRank = filteredRank.filter((item) => (item.tone || "").includes(targetEn));
  }

  const topList = filteredRank
    .sort((a, b) => (b._purchaseCount + b._salesScore * 3) - (a._purchaseCount + a._salesScore * 3))
    .slice(0, 30);

  rankListEl.innerHTML = topList
    .map((item, idx) => {
      const rank = idx + 1;
      const isLiked = isSetFullyLiked(item);
      const koTone = toneKoreanMap[item.tone] || item.tone;
      const pillClass = getTonePillClass(item.tone);

      let cardRankClass = "";
      let medalClass = "medal-normal";
      let medalText = `${rank}위`;
      let hotTag = "인기 조합";

      if (rank === 1) {
        cardRankClass = "rank-top-1";
        medalClass = "medal-1";
        medalText = "👑 1위 · BEST";
        hotTag = "🔥 압도적 1위";
      } else if (rank === 2) {
        cardRankClass = "rank-top-2";
        medalClass = "medal-2";
        medalText = "👑 2위 · BEST";
        hotTag = "✨ 재구매 높음";
      } else if (rank === 3) {
        cardRankClass = "rank-top-3";
        medalClass = "medal-3";
        medalText = "👑 3위 · BEST";
        hotTag = "💖 추천 급상승";
      }

      return `
        <div class="product-card ${cardRankClass}">
          <div class="rank-crown-row">
            <span class="rank-medal-badge ${medalClass}">${medalText}</span>
            <span class="rank-hot-tag">${hotTag}</span>
          </div>
          <div class="card-header-row">
            <div class="card-title">${item.title}</div>
            <div class="card-top-right">
              <span class="tone-pill ${pillClass}">${koTone}</span>
              <button
                type="button"
                class="wish-btn ${isLiked ? "liked" : ""}"
                onclick="toggleWish('${item._id}')"
                aria-label="세트 전체 파우치에 저장"
                title="${isLiked ? "세트 찜 해제" : "세트 전체 저장"}"
              >${isLiked ? "♥" : "♡"}</button>
            </div>
          </div>
          <div class="card-items">
            ${createItemRowHTML("LIP", "cat-lip", item.lip, item)}
            ${createItemRowHTML("CHEEK", "cat-blusher", item.blusher, item)}
            ${createItemRowHTML("EYE", "cat-shadow", item.shadow, item)}
          </div>
          <div class="card-footer-row">
            <span class="purchase-text">누적 구매 ${item._purchaseCount}건</span>
            <span class="card-price">${Number(item.price).toLocaleString()}원</span>
          </div>
        </div>
      `;
    })
    .join("");
}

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

function getTonePillClass(enTone) {
  if (!enTone) return "tone-spring";
  if (enTone.includes("Spring")) return "tone-spring";
  if (enTone.includes("Summer")) return "tone-summer";
  if (enTone.includes("Autumn")) return "tone-autumn";
  return "tone-winter";
}

function createProductCardHTML(item) {
  const isLiked = isSetFullyLiked(item);
  const koTone = toneKoreanMap[item.tone] || item.tone;
  const pillClass = getTonePillClass(item.tone);

  return `
    <div class="product-card">
      <div class="card-header-row">
        <div class="card-title">${item.title}</div>
        <div class="card-top-right">
          <span class="tone-pill ${pillClass}">${koTone}</span>
          <button
            type="button"
            class="wish-btn ${isLiked ? "liked" : ""}"
            onclick="toggleWish('${item._id}')"
            aria-label="세트 전체 파우치에 저장"
            title="${isLiked ? "세트 찜 해제" : "세트 전체 저장"}"
          >${isLiked ? "♥" : "♡"}</button>
        </div>
      </div>
      <div class="card-items">
        ${createItemRowHTML("LIP", "cat-lip", item.lip, item)}
        ${createItemRowHTML("CHEEK", "cat-blusher", item.blusher, item)}
        ${createItemRowHTML("EYE", "cat-shadow", item.shadow, item)}
      </div>
      <div class="card-footer-row">
        <span class="purchase-text">누적 구매 ${item._purchaseCount}건</span>
        <span class="card-price">${Number(item.price).toLocaleString()}원</span>
      </div>
    </div>
  `;
}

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
    cardListEl.innerHTML = `<div class="empty-box"><p>데이터를 불러오는 중입니다...</p></div>`;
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

function renderPouch() {
  const countEl = document.getElementById("pouchCountText");
  const pouchListEl = document.getElementById("pouchCardList");
  if (!pouchListEl) return;

  const savedSets = allProducts.filter((item) => likedIds.has(item._id));
  const savedSingles = [...likedSingleItems.values()];
  const totalSaved = savedSets.length + savedSingles.length;

  const cleanPouchKeyword = state.pouchKeyword.trim().toLowerCase();

  const filteredSets = cleanPouchKeyword
    ? savedSets.filter((item) => {
        const koTone = toneKoreanMap[item.tone] || "";
        const searchable = `${item.title} ${item.tone} ${koTone} ${item.lip} ${item.blusher} ${item.shadow}`.toLowerCase();
        return searchable.includes(cleanPouchKeyword);
      })
    : savedSets;

  const filteredSingles = cleanPouchKeyword
    ? savedSingles.filter((s) => {
        const koTone = toneKoreanMap[s.tone] || "";
        const searchable = `${s.category} ${s.name} ${s.tone} ${koTone} ${s.sourceTitle}`.toLowerCase();
        return searchable.includes(cleanPouchKeyword);
      })
    : savedSingles;

  if (countEl) {
    countEl.innerText = cleanPouchKeyword
      ? `검색 결과 ${filteredSets.length + filteredSingles.length}개 (전체 ${totalSaved}개)`
      : `총 ${totalSaved}개 저장됨 (세트 ${savedSets.length} · 단품 ${savedSingles.length})`;
  }

  if (totalSaved === 0) {
    pouchListEl.innerHTML = `
      <div class="empty-box">
        <p>아직 마이 파우치에 저장된 화장품이 없습니다.<br>세트 상단 <b>♡</b> 또는 각 제품 옆 <b>♡</b>를 눌러 담아보세요!</p>
        <button type="button" class="empty-reset-btn" onclick="switchTab('list')">리스트 둘러보기</button>
      </div>
    `;
    return;
  }

  if (filteredSets.length + filteredSingles.length === 0) {
    pouchListEl.innerHTML = `
      <div class="empty-box">
        <p>'${state.pouchKeyword}'에 해당하는 찜한 화장품이 없습니다.</p>
        <button type="button" class="empty-reset-btn" onclick="document.getElementById('pouchSearchClearBtn').click()">검색어 초기화</button>
      </div>
    `;
    return;
  }

  let htmlParts = [];

  if (filteredSingles.length > 0) {
    htmlParts.push(`
      <div class="pouch-section-label">
        <span>개별 찜한 화장품</span>
        <span class="pouch-section-count">${filteredSingles.length}개</span>
      </div>
    `);

    const singleCardsHTML = filteredSingles
      .map((s) => {
        const catClass =
          s.category === "LIP" ? "cat-lip" : s.category === "CHEEK" ? "cat-blusher" : "cat-shadow";
        const koTone = toneKoreanMap[s.tone] || s.tone;
        const pillClass = getTonePillClass(s.tone);
        const encKey = encodeURIComponent(s.key);
        const imgSrc = getSwatchImagePath(s.tone, s.category);

        return `
          <div class="single-item-card">
            <img
              src="${imgSrc}"
              alt="${s.category} 발색"
              class="single-thumb-img"
              loading="lazy"
            />
            <div class="single-item-left">
              <div class="single-item-top">
                <span class="item-cat ${catClass}">${s.category}</span>
                ${koTone ? `<span class="tone-pill ${pillClass}">${koTone}</span>` : ""}
              </div>
              <div class="single-item-name">${s.name}</div>
              <div class="single-item-source">출처: ${s.sourceTitle}</div>
            </div>
            <button
              type="button"
              class="wish-btn liked"
              onclick="removeSingleItemByKey('${encKey}')"
              aria-label="${s.name} 찜 해제"
              title="마이 파우치에서 제거"
            >♥</button>
          </div>
        `;
      })
      .join("");

    htmlParts.push(singleCardsHTML);
  }

  if (filteredSets.length > 0) {
    htmlParts.push(`
      <div class="pouch-section-label">
        <span>찜한 세트 조합</span>
        <span class="pouch-section-count">${filteredSets.length}개</span>
      </div>
    `);
    htmlParts.push(filteredSets.map(createProductCardHTML).join(""));
  }

  pouchListEl.innerHTML = htmlParts.join("");
}

// 하단 5탭 네비게이션 클릭: 인기 랭킹 \ 검색 \ 팔레트 홈 \ 리스트 \ 마이 파우치
function initNav() {
  const navs = [
    { id: "bNavRank", tab: "rank" },
    { id: "bNavSearch", tab: "search" },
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
  const isHomeFamily = tab === "home" || tab === "guide" || tab === "top4";

  const updateActive = (id, targetTab) => {
    const el = document.getElementById(id);
    if (el) el.classList.toggle("active", tab === targetTab || (isHomeFamily && targetTab === "home"));
  };

  updateActive("bNavRank", "rank");
  updateActive("bNavSearch", "search");
  updateActive("bNavHome", "home");
  updateActive("bNavList", "list");
  updateActive("bNavPouch", "pouch");

  const pcSection = document.getElementById("personalColorSection");
  const top4Section = document.getElementById("top4Section");
  const guideSection = document.getElementById("guideSection");
  const searchTabSection = document.getElementById("searchTabSection");
  const resultSection = document.getElementById("resultSection");
  const rankSection = document.getElementById("rankSection");
  const pouchSection = document.getElementById("pouchSection");

  if (pcSection) pcSection.classList.toggle("hidden", tab !== "home");
  if (top4Section) top4Section.classList.toggle("hidden", tab !== "top4");
  if (guideSection) guideSection.classList.toggle("hidden", tab !== "guide");
  if (searchTabSection) searchTabSection.classList.toggle("hidden", tab !== "search");
  if (resultSection) resultSection.classList.toggle("hidden", tab !== "list");
  if (rankSection) rankSection.classList.toggle("hidden", tab !== "rank");
  if (pouchSection) pouchSection.classList.toggle("hidden", tab !== "pouch");

  if (tab === "top4") {
    renderTop4();
    window.scrollTo(0, 0);
  } else if (tab === "guide") {
    window.scrollTo(0, 0);
  } else if (tab === "search") {
    renderQuickSearch();
    window.scrollTo(0, 0);
    const quickInput = document.getElementById("quickSearchInput");
    if (quickInput) quickInput.focus();
  } else if (tab === "list") {
    renderList();
    window.scrollTo(0, 0);
  } else if (tab === "rank") {
    renderRank();
    window.scrollTo(0, 0);
  } else if (tab === "pouch") {
    renderPouchAuth();
    renderPouch();
    window.scrollTo(0, 0);
  }
}