// 12톤 매핑 데이터
const toneMap = {
  "봄": ["봄 라이트", "봄 트루", "봄 브라이트"],
  "여름": ["여름 라이트", "여름 트루", "여름 소프트"],
  "가을": ["가을 소프트", "가을 트루", "가을 딥"],
  "겨울": ["겨울 브라이트", "겨울 트루", "겨울 딥"]
};

const ALL_12_TONES = [
  "봄 라이트", "봄 트루", "봄 브라이트",
  "여름 라이트", "여름 트루", "여름 소프트",
  "가을 소프트", "가을 트루", "가을 딥",
  "겨울 브라이트", "겨울 트루", "겨울 딥"
];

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

// 12톤별 대표 물감 컬러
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

function getDisplayToneName(koTone) {
  if (koTone === "여름 소프트") return "여름 뮤트";
  if (koTone === "가을 소프트") return "가을 뮤트";
  return koTone;
}

// 제목 끝의 #숫자 제거
function cleanTitle(rawTitle) {
  if (!rawTitle) return "정보 없음";
  return String(rawTitle).replace(/\s*#\d+\s*$/, "").trim();
}

// 계절 × 카테고리 ➔ ./images/ 파일 자동 매핑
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

// 접두사 기반 안전 LocalStorage 읽기/쓰기
const STORAGE_PREFIX = "palette_";
const STORAGE_KEYS = {
  POUCH: "palette_my_pouch_ids",
  SINGLE_ITEMS: "palette_my_single_items",
  RECENT: "palette_recent_ids",
  COMPARE: "palette_compare_ids",
  LAST_FILTERS: "palette_last_filters",
  USER: "palette_demo_user",
  LOCAL_MEMOS: "palette_local_memos"
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    const parsed = JSON.parse(raw);
    if (Array.isArray(fallback) && !Array.isArray(parsed)) return fallback;
    if (fallback !== null && typeof fallback === "object" && !Array.isArray(fallback) && (typeof parsed !== "object" || parsed === null || Array.isArray(parsed))) {
      return fallback;
    }
    return parsed;
  } catch (err) {
    console.warn(`[Storage 복구] 손상된 키(${key})를 기본값으로 복구했습니다.`, err);
    try {
      localStorage.removeItem(key);
    } catch (_) {}
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (err) {
    console.warn(`[Storage 저장 실패] (${key})`, err);
    showToast("⚠️ 브라우저 저장 공간 제한으로 임시 반영되었습니다.");
    return false;
  }
}

// 심화 트랙: 구글 시트 Apps Script 웹 앱 URL 연결
const GOOGLE_SHEET_MEMO_URL = "https://script.google.com/macros/s/AKfycbzQUtFaYpfMfDx_syjQ7qUJdSG95OBVpQ8qSNAHFX0QtmZLKRBrVhLbrwcu2aU38XBu/exec";

let allProducts = [];
let currentDetailId = null;
let lastChangedFilterKey = null;

let likedIds = new Set(readStorage(STORAGE_KEYS.POUCH, []));
let likedSingleItems = new Map(readStorage(STORAGE_KEYS.SINGLE_ITEMS, []));
let recentIds = readStorage(STORAGE_KEYS.RECENT, []);
let compareIds = readStorage(STORAGE_KEYS.COMPARE, []);
let localMemosMap = readStorage(STORAGE_KEYS.LOCAL_MEMOS, {});

const DEMO_USER_PROFILE = {
  nickname: "메이크업뉴비",
  email: "newbie.beauty@palette.kr",
  badge: "PALETTE ROOKIE",
  myTone: ""
};
let currentUser = readStorage(STORAGE_KEYS.USER, null);
if (currentUser && (currentUser.myTone === "ALL" || currentUser.myTone === "전체 톤")) {
  currentUser.myTone = "";
  writeStorage(STORAGE_KEYS.USER, currentUser);
}

const savedFilters = readStorage(STORAGE_KEYS.LAST_FILTERS, {
  tone: "ALL",
  keyword: "",
  filters: [],
  sort: "recommend"
});

const state = {
  tone: savedFilters.tone || "ALL",
  keyword: savedFilters.keyword || "",
  pouchKeyword: "",
  rankSeason: "ALL",
  pouchTab: "items",
  filters: new Set(Array.isArray(savedFilters.filters) ? savedFilters.filters : []),
  sort: savedFilters.sort || "recommend"
};

function saveExploreState() {
  writeStorage(STORAGE_KEYS.LAST_FILTERS, {
    tone: state.tone,
    keyword: state.keyword,
    filters: [...state.filters],
    sort: state.sort
  });
}

const FILTER_LABELS = {
  under40k: "4만원 이하",
  lipTint: "틴트·글로스",
  eyePalette: "아이팔레트",
  oliveBest: "올영 베스트",
  musinsaBest: "무신사 뷰티",
  under30k: "3만원 이하",
  under50k: "5만원 이하",
  brandRomand: "롬앤",
  brandClio: "클리오",
  brandPeripera: "페리페라",
  brandDasique: "데이지크",
  blusherPoint: "블러셔·치크",
  moodGlow: "글로우·촉촉",
  moodMute: "음영·무드"
};

const FILTER_RULES = {
  under40k: (item) => Number(item.price) <= 40000,
  lipTint: (item) => /틴트|글로스|립/.test(item.lip || ""),
  eyePalette: (item) => /팔레트|섀도우/.test(item.shadow || ""),
  oliveBest: (item) => !item.isMockData || /롬앤|클리오|페리페라|웨이크메이크|투쿨포스쿨/.test(`${item.lip} ${item.blusher} ${item.shadow}`),
  musinsaBest: (item) => /롬앤|데이지크|페리페라|3CE|힌스|라카|어뮤즈|클리오/.test(`${item.title} ${item.lip} ${item.blusher} ${item.shadow}`),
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

const SORTERS = {
  recommend: (a, b) => a._idx - b._idx,
  sales: (a, b) => b._salesScore - a._salesScore,
  purchase: (a, b) => b._purchaseCount - a._purchaseCount,
  priceAsc: (a, b) => Number(a.price) - Number(b.price),
  priceDesc: (a, b) => Number(b.price) - Number(a.price)
};

function normalizeSearchText(str) {
  return String(str || "").replace(/\s+/g, "").toLowerCase();
}

let toastTimer = null;
function showToast(message) {
  const el = document.getElementById("toastBanner");
  if (!el) return;
  el.textContent = message;
  el.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.add("hidden");
  }, 2200);
}

function filterProductsWith({ tone, keyword, filtersSet }) {
  const cleanKeyword = normalizeSearchText(keyword);

  return allProducts.filter((item) => {
    if (tone !== "ALL") {
      const targetEnglishTone = toneEnglishMap[tone] || tone;
      if (item.tone !== targetEnglishTone) return false;
    }

    if (cleanKeyword) {
      const koTone = toneKoreanMap[item.tone] || "";
      const searchableText = normalizeSearchText(
        `${cleanTitle(item.title)} ${item.tone} ${koTone} ${item.lip} ${item.blusher} ${item.shadow}`
      );
      if (!searchableText.includes(cleanKeyword)) return false;
    }

    for (const filterKey of filtersSet) {
      const rule = FILTER_RULES[filterKey];
      if (rule && !rule(item)) return false;
    }

    return true;
  });
}

function results() {
  const filtered = filterProductsWith({
    tone: state.tone,
    keyword: state.keyword,
    filtersSet: state.filters
  });

  const sorter = SORTERS[state.sort] || SORTERS.recommend;
  return [...filtered].sort(sorter);
}

function loginDemoAccount() {
  currentUser = {
    ...DEMO_USER_PROFILE,
    myTone: state.tone && state.tone !== "ALL" ? state.tone : ""
  };
  writeStorage(STORAGE_KEYS.USER, currentUser);
  renderPouchAuth();
  showToast("로그인되었습니다! 나만의 퍼스널 컬러를 확인해 보세요.");
}

function logoutDemoAccount() {
  currentUser = null;
  localStorage.removeItem(STORAGE_KEYS.USER);
  renderPouchAuth();
  showToast("로그아웃되었습니다.");
}

function changeUserMyTone(selectedTone) {
  if (!currentUser) return;
  currentUser.myTone = selectedTone;
  writeStorage(STORAGE_KEYS.USER, currentUser);
  renderPouchAuth();
  if (selectedTone) {
    showToast(`내 퍼스널 컬러가 '${getDisplayToneName(selectedTone)}'(으)로 등록되었습니다!`);
  }
}

function syncUserToneFromSelection(selectedTone) {
  if (!selectedTone || selectedTone === "ALL") return;
  if (currentUser) {
    currentUser.myTone = selectedTone;
    writeStorage(STORAGE_KEYS.USER, currentUser);
    renderPouchAuth();
  }
}

function getBadgeDisplayCount() {
  return likedSingleItems.size > 0 ? likedSingleItems.size : likedIds.size;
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
            <div class="auth-guest-desc">로그인하고 퍼스널 컬러를 등록하세요!</div>
          </div>
        </div>
        <button type="button" class="auth-login-btn" onclick="loginDemoAccount()">로그인하기</button>
      </div>
    `;
    return;
  }

  const toneOptionsHTML = ALL_12_TONES.map((t) => {
    const label = getDisplayToneName(t);
    return `<option value="${t}" ${currentUser.myTone === t ? "selected" : ""}>${label}</option>`;
  }).join("");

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
          <span class="auth-stat-label">내 퍼스널컬러</span>
          <select class="auth-tone-select" onchange="changeUserMyTone(this.value)" aria-label="내 퍼스널컬러 선택하기">
            <option value="" ${!currentUser.myTone ? "selected" : ""}>선택하기 ▾</option>
            ${toneOptionsHTML}
          </select>
        </div>
        <div class="auth-stat-item">
          <span class="auth-stat-label">파우치 보관</span>
          <span class="auth-stat-val">화장품 ${likedSingleItems.size} · 세트 ${likedIds.size}</span>
        </div>
      </div>
    </div>
  `;
}

function updatePouchBadge() {
  const badge = document.getElementById("pouchNavBadge");
  if (!badge) return;
  const count = getBadgeDisplayCount();
  badge.innerText = count;
  badge.classList.toggle("hidden", count === 0);
}

function isSetFullyLiked(item) {
  if (!item) return false;
  return likedIds.has(item._id);
}

function toggleWish(itemId, event) {
  if (event) event.stopPropagation();
  const targetItem = allProducts.find((p) => p._id === itemId);
  const currentlyLiked = likedIds.has(itemId);

  if (currentlyLiked) {
    likedIds.delete(itemId);
    if (targetItem) {
      likedSingleItems.delete(`LIP::${targetItem.lip}`);
      likedSingleItems.delete(`CHEEK::${targetItem.blusher}`);
      likedSingleItems.delete(`EYE::${targetItem.shadow}`);
    }
    showToast("마이 파우치에서 세트를 해제했습니다.");
  } else {
    likedIds.add(itemId);
    if (targetItem) {
      const cleanedTitle = cleanTitle(targetItem.title);
      likedSingleItems.set(`LIP::${targetItem.lip}`, {
        key: `LIP::${targetItem.lip}`,
        category: "LIP",
        name: targetItem.lip,
        tone: targetItem.tone,
        sourceTitle: cleanedTitle
      });
      likedSingleItems.set(`CHEEK::${targetItem.blusher}`, {
        key: `CHEEK::${targetItem.blusher}`,
        category: "CHEEK",
        name: targetItem.blusher,
        tone: targetItem.tone,
        sourceTitle: cleanedTitle
      });
      likedSingleItems.set(`EYE::${targetItem.shadow}`, {
        key: `EYE::${targetItem.shadow}`,
        category: "EYE",
        name: targetItem.shadow,
        tone: targetItem.tone,
        sourceTitle: cleanedTitle
      });
    }
    showToast("♥ 마이 파우치에 세트와 화장품 3종을 저장했습니다!");
  }

  writeStorage(STORAGE_KEYS.POUCH, [...likedIds]);
  writeStorage(STORAGE_KEYS.SINGLE_ITEMS, [...likedSingleItems.entries()]);
  refreshAllViews();
}

function toggleSingleItemWish(category, encodedName, encodedTone, encodedSourceTitle, event) {
  if (event) event.stopPropagation();
  const name = decodeURIComponent(encodedName);
  const tone = decodeURIComponent(encodedTone);
  const sourceTitle = cleanTitle(decodeURIComponent(encodedSourceTitle));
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
    showToast(`${category} 화장품 찜을 해제했습니다.`);
  } else {
    likedSingleItems.set(key, {
      key,
      category,
      name,
      tone,
      sourceTitle
    });
    showToast(`♥ ${category} 화장품을 파우치에 담았습니다!`);
  }

  writeStorage(STORAGE_KEYS.POUCH, [...likedIds]);
  writeStorage(STORAGE_KEYS.SINGLE_ITEMS, [...likedSingleItems.entries()]);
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

  writeStorage(STORAGE_KEYS.POUCH, [...likedIds]);
  writeStorage(STORAGE_KEYS.SINGLE_ITEMS, [...likedSingleItems.entries()]);
  refreshAllViews();
  showToast("파우치에서 화장품을 제거했습니다.");
}

function recordRecentCombination(itemId) {
  if (!itemId) return;
  recentIds = [itemId, ...recentIds.filter((id) => id !== itemId)].slice(0, 10);
  writeStorage(STORAGE_KEYS.RECENT, recentIds);
  updatePouchSubtabCounts();
}

function toggleCompare(itemId, event) {
  if (event) event.stopPropagation();
  const exists = compareIds.includes(itemId);

  if (exists) {
    compareIds = compareIds.filter((id) => id !== itemId);
    showToast("비교함에서 조합을 뺐습니다.");
  } else {
    if (compareIds.length >= 3) {
      showToast("⚠️ 비교함은 최대 3개 조합까지 담을 수 있습니다.");
      return;
    }
    compareIds = [...compareIds, itemId];
    showToast(`⚖️ 비교함에 담았습니다 (${compareIds.length}/3)`);
  }

  writeStorage(STORAGE_KEYS.COMPARE, compareIds);
  refreshAllViews();
}

function clearCompareList() {
  compareIds = [];
  writeStorage(STORAGE_KEYS.COMPARE, compareIds);
  refreshAllViews();
  showToast("비교함을 비웠습니다.");
}

// 파우치 탭별 개별 초기화 모달 열기/닫기/실행 (로그인 상태는 그대로 유지)
function openTabResetModal() {
  const backdrop = document.getElementById("tabResetModalBackdrop");
  const titleEl = document.getElementById("tabResetModalTitle");
  const descEl = document.getElementById("tabResetModalDesc");
  if (!backdrop) return;

  const tabMeta = {
    items: {
      title: "💄 화장품 찜 목록을 비울까요?",
      desc: "저장된 개별 화장품 목록만 삭제되며, 다른 탭 기록과 로그인 상태는 유지됩니다."
    },
    sets: {
      title: "🎁 세트 찜 목록을 비울까요?",
      desc: "저장된 3종 세트 조합 목록만 삭제되며, 다른 탭 기록과 로그인 상태는 유지됩니다."
    },
    recent: {
      title: "🕒 최근 본 조합 기록을 비울까요?",
      desc: "최근 확인한 조합 이력만 삭제되며, 찜한 목록과 로그인 상태는 유지됩니다."
    },
    compare: {
      title: "⚖️ 비교함 목록을 비울까요?",
      desc: "비교함에 담긴 조합 목록만 비워지며, 찜한 목록과 로그인 상태는 유지됩니다."
    }
  };

  const currentMeta = tabMeta[state.pouchTab] || tabMeta.items;
  if (titleEl) titleEl.textContent = currentMeta.title;
  if (descEl) descEl.textContent = currentMeta.desc;
  backdrop.classList.remove("hidden");
}

function closeTabResetModal() {
  const backdrop = document.getElementById("tabResetModalBackdrop");
  if (backdrop) backdrop.classList.add("hidden");
}

function confirmResetCurrentPouchTab() {
  if (state.pouchTab === "items") {
    likedSingleItems = new Map();
    writeStorage(STORAGE_KEYS.SINGLE_ITEMS, []);
    showToast("화장품 찜 목록을 비웠습니다.");
  } else if (state.pouchTab === "sets") {
    likedIds = new Set();
    writeStorage(STORAGE_KEYS.POUCH, []);
    showToast("세트 찜 목록을 비웠습니다.");
  } else if (state.pouchTab === "recent") {
    recentIds = [];
    writeStorage(STORAGE_KEYS.RECENT, []);
    showToast("최근 본 조합 기록을 비웠습니다.");
  } else if (state.pouchTab === "compare") {
    compareIds = [];
    writeStorage(STORAGE_KEYS.COMPARE, []);
    showToast("비교함을 비웠습니다.");
  }

  closeTabResetModal();
  refreshAllViews();
}

function refreshAllViews() {
  updatePouchBadge();
  updatePouchSubtabCounts();
  renderPouchAuth();
  renderHomeTop4Preview();
  renderTop4();
  renderList();
  renderRank();
  renderPouch();
  if (currentDetailId !== null) {
    renderDetailModal(currentDetailId, false);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initLogo();
  initSeasonGroup();
  initSubtoneGroup();
  renderToneGuide();
  initExploreControls();
  initRankControls();
  initPouchControls();
  initNav();
  restoreExploreControlsUI();
  updatePouchBadge();
  renderPouchAuth();

  fetch("./data/data.json")
    .then((response) => {
      if (!response.ok) throw new Error("HTTP 오류: " + response.status);
      return response.json();
    })
    .then((data) => {
      allProducts = data.map((item, idx) => ({
        ...item,
        title: cleanTitle(item.title),
        _id: item.id !== undefined ? String(item.id) : `item_${idx}`,
        _idx: idx,
        _salesScore: ((idx * 37 + 19) % 100) + (item.isMockData ? 0 : 25),
        _purchaseCount: ((idx * 53 + 11) % 500) + 120
      }));
      refreshAllViews();

      const params = new URLSearchParams(window.location.search);
      const queryId = params.get("id");
      if (queryId !== null) {
        openDetailModal(queryId);
      }
    })
    .catch((error) => {
      console.error("데이터 로딩 에러:", error);
      const cardListEl = document.getElementById("cardList");
      if (cardListEl) {
        cardListEl.innerHTML = `<div class="empty-box">데이터를 불러오는데 실패했습니다. (${error.message})</div>`;
      }
    });
});

function restoreExploreControlsUI() {
  const toneSelect = document.getElementById("toneSelect");
  const searchInput = document.getElementById("searchInput");
  const sortSelect = document.getElementById("sortSelect");

  if (toneSelect) toneSelect.value = state.tone;
  if (searchInput) searchInput.value = state.keyword;
  if (sortSelect) sortSelect.value = state.sort;

  document.querySelectorAll(".filter-chip").forEach((chip) => {
    const key = chip.getAttribute("data-filter");
    chip.classList.toggle("active", state.filters.has(key));
  });
}

function initLogo() {
  const logoBtn = document.getElementById("logoBtn");
  if (!logoBtn) return;

  logoBtn.addEventListener("click", () => {
    switchTab("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// 홈 화면 상단 '4계절 1등 TOP 4' 풀와이드 카드 안에 봄·여름·가을·겨울 1위 미리보기 렌더링
function renderHomeTop4Preview() {
  const previewEl = document.getElementById("homeTop4Preview");
  if (!previewEl || allProducts.length === 0) return;

  const seasonConfigs = [
    { enKey: "Spring", tagClass: "spring", label: "🌸 봄 1위" },
    { enKey: "Summer", tagClass: "summer", label: "💧 여름 1위" },
    { enKey: "Autumn", tagClass: "autumn", label: "🍂 가을 1위" },
    { enKey: "Winter", tagClass: "winter", label: "❄️ 겨울 1위" }
  ];

  previewEl.innerHTML = seasonConfigs
    .map((cfg) => {
      const seasonItems = allProducts
        .filter((item) => (item.tone || "").includes(cfg.enKey))
        .sort((a, b) => (b._purchaseCount + b._salesScore * 3) - (a._purchaseCount + a._salesScore * 3));

      const bestItem = seasonItems[0];
      const koTone = bestItem ? getDisplayToneName(toneKoreanMap[bestItem.tone] || bestItem.tone) : "";
      const imgSrc = getSwatchImagePath(bestItem ? bestItem.tone : cfg.enKey, "LIP");

      return `
        <div class="mini-season-box">
          <span class="mini-season-tag ${cfg.tagClass}">${cfg.label}</span>
          <img src="${imgSrc}" alt="${cfg.label} 대표 발색" class="mini-season-img" />
          <span class="mini-season-tone">${koTone}</span>
        </div>
      `;
    })
    .join("");
}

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
      const isCompared = compareIds.includes(bestItem._id);
      const koTone = toneKoreanMap[bestItem.tone] || bestItem.tone;
      const pillClass = getTonePillClass(bestItem.tone);
      const displayTitle = cleanTitle(bestItem.title);

      return `
        <div class="product-card rank-top-1 clickable-card" data-id="${bestItem._id}" onclick="openDetailModal('${bestItem._id}')">
          <div class="rank-crown-row">
            <span class="rank-medal-badge medal-1">👑 ${cfg.badgeText}</span>
            <span class="rank-hot-tag">${cfg.hotTag}</span>
          </div>
          <div class="card-header-row">
            <div class="card-title">${displayTitle}</div>
            <div class="card-top-right">
              <span class="tone-pill ${pillClass}">${koTone}</span>
              <button
                type="button"
                class="wish-btn ${isLiked ? "liked" : ""}"
                onclick="toggleWish('${bestItem._id}', event)"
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
            <div class="card-footer-left">
              <span class="purchase-text">누적 구매 ${bestItem._purchaseCount}건</span>
              <button
                type="button"
                class="compare-mini-btn ${isCompared ? "active" : ""}"
                onclick="toggleCompare('${bestItem._id}', event)"
              >${isCompared ? "✓ 비교중" : "+ 비교"}</button>
            </div>
            <span class="card-price">${Number(bestItem.price).toLocaleString()}원</span>
          </div>
        </div>
      `;
    })
    .join("");
}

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
  saveExploreState();
  syncUserToneFromSelection(toneFilterKey);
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
    saveExploreState();
    syncUserToneFromSelection(state.tone);
    const toneSelect = document.getElementById("toneSelect");
    if (toneSelect) toneSelect.value = state.tone;

    setTimeout(() => {
      switchTab("list");
    }, 120);
  });
}

// STEP 2 세부 톤 선택: 물감 방울(paint-blob) 모양으로 렌더링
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
      const displayKo = getDisplayToneName(tone);
      return `
        <button type="button" class="subtone-pan-btn ${state.tone === tone ? "active" : ""}" data-tone="${tone}">
          <span class="pan-paint-blob" style="background: ${grad};"></span>
          <span class="pan-ko">${displayKo}</span>
          <span class="pan-en">${enTone.toUpperCase()}</span>
          <span class="pan-go-tag">선택</span>
        </button>
      `;
    })
    .join("");
}

function createItemRowHTML(category, catClass, name, item) {
  const safeName = name || "정보 없음";
  const key = `${category}::${safeName}`;
  const isItemLiked = likedSingleItems.has(key);
  const encName = encodeURIComponent(safeName);
  const encTone = encodeURIComponent(item.tone || "");
  const encTitle = encodeURIComponent(cleanTitle(item.title || ""));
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
          <span class="item-name">${safeName}</span>
        </div>
      </div>
      <button
        type="button"
        class="item-wish-btn ${isItemLiked ? "liked" : ""}"
        onclick="toggleSingleItemWish('${category}', '${encName}', '${encTone}', '${encTitle}', event)"
        aria-label="${safeName} 개별 찜하기"
        title="${isItemLiked ? "개별 찜 해제" : "이 제품만 파우치에 저장"}"
      >${isItemLiked ? "♥" : "♡"}</button>
    </div>
  `;
}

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
      const isCompared = compareIds.includes(item._id);
      const koTone = toneKoreanMap[item.tone] || item.tone;
      const pillClass = getTonePillClass(item.tone);
      const displayTitle = cleanTitle(item.title);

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
        <div class="product-card ${cardRankClass} clickable-card" data-id="${item._id}" onclick="openDetailModal('${item._id}')">
          <div class="rank-crown-row">
            <span class="rank-medal-badge ${medalClass}">${medalText}</span>
            <span class="rank-hot-tag">${hotTag}</span>
          </div>
          <div class="card-header-row">
            <div class="card-title">${displayTitle}</div>
            <div class="card-top-right">
              <span class="tone-pill ${pillClass}">${koTone}</span>
              <button
                type="button"
                class="wish-btn ${isLiked ? "liked" : ""}"
                onclick="toggleWish('${item._id}', event)"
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
            <div class="card-footer-left">
              <span class="purchase-text">누적 구매 ${item._purchaseCount}건</span>
              <button
                type="button"
                class="compare-mini-btn ${isCompared ? "active" : ""}"
                onclick="toggleCompare('${item._id}', event)"
              >${isCompared ? "✓ 비교중" : "+ 비교"}</button>
            </div>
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
      saveExploreState();
      renderList();
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      state.keyword = e.target.value;
      saveExploreState();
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
        lastChangedFilterKey = key;
      }
      saveExploreState();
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
      saveExploreState();
      renderList();
    });
  }

  if (resetFilterBtn) {
    resetFilterBtn.addEventListener("click", () => resetAllFilters(false));
  }
}

function initPouchControls() {
  const pouchSearchInput = document.getElementById("pouchSearchInput");
  const pouchSearchClearBtn = document.getElementById("pouchSearchClearBtn");
  const pouchSubTabs = document.getElementById("pouchSubTabs");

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

  if (pouchSubTabs) {
    pouchSubTabs.addEventListener("click", (e) => {
      const btn = e.target.closest(".pouch-subtab-btn");
      if (!btn) return;
      state.pouchTab = btn.getAttribute("data-pouch-tab");
      pouchSubTabs.querySelectorAll(".pouch-subtab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderPouch();
    });
  }
}

function switchPouchSubTab(tabName) {
  state.pouchTab = tabName;
  const pouchSubTabs = document.getElementById("pouchSubTabs");
  if (pouchSubTabs) {
    pouchSubTabs.querySelectorAll(".pouch-subtab-btn").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-pouch-tab") === tabName);
    });
  }
  renderPouch();
}

function resetAllFilters(silent = false) {
  state.tone = "ALL";
  state.keyword = "";
  state.filters.clear();
  state.sort = "recommend";
  lastChangedFilterKey = null;
  saveExploreState();

  const toneSelect = document.getElementById("toneSelect");
  const searchInput = document.getElementById("searchInput");
  const sortSelect = document.getElementById("sortSelect");

  if (toneSelect) toneSelect.value = "ALL";
  if (searchInput) searchInput.value = "";
  if (sortSelect) sortSelect.value = "recommend";

  document.querySelectorAll(".filter-chip").forEach((c) => c.classList.remove("active"));
  renderList();
  if (!silent) showToast("검색·필터 조건을 초기화했습니다.");
}

function relaxSingleCondition(type, key) {
  if (type === "filter" && key) {
    state.filters.delete(key);
    const chip = document.querySelector(`.filter-chip[data-filter="${key}"]`);
    if (chip) chip.classList.remove("active");
  } else if (type === "keyword") {
    state.keyword = "";
    const searchInput = document.getElementById("searchInput");
    if (searchInput) searchInput.value = "";
  } else if (type === "tone") {
    state.tone = "ALL";
    const toneSelect = document.getElementById("toneSelect");
    if (toneSelect) toneSelect.value = "ALL";
  }
  saveExploreState();
  renderList();
}

function getZeroResultSuggestionHTML() {
  const candidateKeys = lastChangedFilterKey && state.filters.has(lastChangedFilterKey)
    ? [lastChangedFilterKey, ...[...state.filters].filter((k) => k !== lastChangedFilterKey)]
    : [...state.filters];

  for (const key of candidateKeys) {
    const nextFilters = new Set(state.filters);
    nextFilters.delete(key);
    const recoveredCount = filterProductsWith({
      tone: state.tone,
      keyword: state.keyword,
      filtersSet: nextFilters
    }).length;

    if (recoveredCount > 0) {
      const label = FILTER_LABELS[key] || key;
      return `
        <p class="relax-hint">'<b>${label}</b>' 조건을 해제하면 <b>${recoveredCount}개</b> 조합을 볼 수 있습니다.</p>
        <div class="empty-btn-row">
          <button type="button" class="empty-relax-btn" onclick="relaxSingleCondition('filter', '${key}')">'${label}' 해제하기 (${recoveredCount}개)</button>
          <button type="button" class="empty-reset-btn" onclick="resetAllFilters()">전체 초기화</button>
        </div>
      `;
    }
  }

  if (state.keyword.trim() !== "") {
    const recoveredCount = filterProductsWith({
      tone: state.tone,
      keyword: "",
      filtersSet: state.filters
    }).length;
    if (recoveredCount > 0) {
      return `
        <p class="relax-hint">검색어 '<b>${state.keyword}</b>'를 비우면 <b>${recoveredCount}개</b> 조합을 볼 수 있습니다.</p>
        <div class="empty-btn-row">
          <button type="button" class="empty-relax-btn" onclick="relaxSingleCondition('keyword')">검색어만 지우기 (${recoveredCount}개)</button>
          <button type="button" class="empty-reset-btn" onclick="resetAllFilters()">전체 초기화</button>
        </div>
      `;
    }
  }

  if (state.tone !== "ALL") {
    const recoveredCount = filterProductsWith({
      tone: "ALL",
      keyword: state.keyword,
      filtersSet: state.filters
    }).length;
    if (recoveredCount > 0) {
      return `
        <p class="relax-hint">톤 선택을 '<b>전체 톤</b>'으로 넓히면 <b>${recoveredCount}개</b> 조합을 볼 수 있습니다.</p>
        <div class="empty-btn-row">
          <button type="button" class="empty-relax-btn" onclick="relaxSingleCondition('tone')">전체 톤으로 보기 (${recoveredCount}개)</button>
          <button type="button" class="empty-reset-btn" onclick="resetAllFilters()">전체 초기화</button>
        </div>
      `;
    }
  }

  return `<button type="button" class="empty-reset-btn" onclick="resetAllFilters()">조건 전체 해제하기</button>`;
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
  const isCompared = compareIds.includes(item._id);
  const koTone = toneKoreanMap[item.tone] || item.tone || "정보 없음";
  const pillClass = getTonePillClass(item.tone);
  const displayTitle = cleanTitle(item.title);

  return `
    <div class="product-card clickable-card" data-id="${item._id}" onclick="openDetailModal('${item._id}')">
      <div class="card-header-row">
        <div class="card-title">${displayTitle}</div>
        <div class="card-top-right">
          <span class="tone-pill ${pillClass}">${koTone}</span>
          <button
            type="button"
            class="wish-btn ${isLiked ? "liked" : ""}"
            onclick="toggleWish('${item._id}', event)"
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
        <div class="card-footer-left">
          <span class="purchase-text">누적 구매 ${item._purchaseCount}건</span>
          <button
            type="button"
            class="compare-mini-btn ${isCompared ? "active" : ""}"
            onclick="toggleCompare('${item._id}', event)"
          >${isCompared ? "✓ 비교중" : "+ 비교"}</button>
        </div>
        <span class="card-price">${Number(item.price || 0).toLocaleString()}원</span>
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
        ${getZeroResultSuggestionHTML()}
      </div>
    `;
    return;
  }

  cardListEl.innerHTML = list.map(createProductCardHTML).join("");
}

function openDetailModal(itemId) {
  currentDetailId = String(itemId);
  const item = allProducts.find((p) => p._id === currentDetailId);
  if (item) {
    recordRecentCombination(item._id);
  }
  renderDetailModal(currentDetailId, true);
}

function closeDetailModal() {
  currentDetailId = null;
  const backdrop = document.getElementById("detailModalBackdrop");
  if (backdrop) backdrop.classList.add("hidden");
  renderPouch();
}

function shareCombination(itemId) {
  const item = allProducts.find((p) => p._id === String(itemId));
  if (!item) return;

  const displayTitle = cleanTitle(item.title);
  const shareUrl = `${window.location.origin}${window.location.pathname}?id=${encodeURIComponent(item._id)}`;
  const shareSummary = `[Palette] ${displayTitle} (${toneKoreanMap[item.tone] || item.tone})\nLIP: ${item.lip}\nCHEEK: ${item.blusher}\nEYE: ${item.shadow}\n링크: ${shareUrl}`;

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(shareSummary)
      .then(() => showToast("📋 조합 정보와 링크가 클립보드에 복사되었습니다!"))
      .catch(() => showToast("링크 복사: " + shareUrl));
  } else {
    showToast("링크 복사: " + shareUrl);
  }
}

function renderDetailModal(itemId, shouldFetchMemos = true) {
  const backdrop = document.getElementById("detailModalBackdrop");
  const contentEl = document.getElementById("detailModalContent");
  if (!backdrop || !contentEl) return;

  backdrop.classList.remove("hidden");

  const item = allProducts.find((p) => p._id === String(itemId));
  if (!item) {
    contentEl.innerHTML = `
      <div class="detail-top-bar">
        <span class="header-badge">NOT FOUND</span>
        <button type="button" class="pro-modal-close" onclick="closeDetailModal()" aria-label="닫기">✕</button>
      </div>
      <div class="empty-box" style="margin-top: 10px;">
        <p><b>조합 정보를 찾을 수 없습니다.</b><br>요청하신 ID(<code>${String(itemId)}</code>)에 해당하는 데이터가 없습니다.</p>
        <button type="button" class="empty-reset-btn" onclick="closeDetailModal(); switchTab('list');">목록으로 돌아가기</button>
      </div>
    `;
    return;
  }

  const safeVal = (val) => (val !== null && val !== undefined && String(val).trim() !== "" ? String(val) : "정보 없음");
  const displayTitle = cleanTitle(item.title);
  const koTone = toneKoreanMap[item.tone] || safeVal(item.tone);
  const pillClass = getTonePillClass(item.tone);
  const isLiked = isSetFullyLiked(item);
  const isCompared = compareIds.includes(item._id);

  let toneDesc = "해당 퍼스널 컬러의 채도와 명도 균형에 맞춘 3종 풀메이크업 조합입니다.";
  for (const g of TONE_GUIDE_DATA) {
    const found = g.tones.find((t) => t.filterKey === koTone);
    if (found) {
      toneDesc = found.desc;
      break;
    }
  }

  const similarItems = allProducts
    .filter((p) => p.tone === item.tone && p._id !== item._id)
    .slice(0, 2);

  const similarHTML = similarItems.length > 0
    ? similarItems.map((sim) => `
        <button type="button" class="detail-similar-btn" onclick="openDetailModal('${sim._id}')">
          <span class="sim-title">${cleanTitle(sim.title)}</span>
          <span class="sim-price">${Number(sim.price).toLocaleString()}원 →</span>
        </button>
      `).join("")
    : `<p class="muted-small">같은 톤의 다른 조합이 없습니다.</p>`;

  contentEl.innerHTML = `
    <div class="detail-top-bar">
      <div class="detail-badges">
        <span class="tone-pill ${pillClass}">${koTone}</span>
        <span class="detail-source-tag">${item.isMockData ? "실습용 더미 포함" : "실제 큐레이션"}</span>
      </div>
      <button type="button" class="pro-modal-close" onclick="closeDetailModal()" aria-label="닫기">✕</button>
    </div>

    <h3 class="detail-title">${displayTitle}</h3>
    <p class="detail-tone-desc">${toneDesc}</p>

    <div class="detail-swatch-grid">
      <div class="detail-swatch-box">
        <img src="${getSwatchImagePath(item.tone, "LIP")}" alt="LIP 발색" class="detail-swatch-img" />
        <span class="item-cat cat-lip">LIP</span>
        <span class="detail-prod-name">${safeVal(item.lip)}</span>
      </div>
      <div class="detail-swatch-box">
        <img src="${getSwatchImagePath(item.tone, "CHEEK")}" alt="CHEEK 발색" class="detail-swatch-img" />
        <span class="item-cat cat-blusher">CHEEK</span>
        <span class="detail-prod-name">${safeVal(item.blusher)}</span>
      </div>
      <div class="detail-swatch-box">
        <img src="${getSwatchImagePath(item.tone, "EYE")}" alt="EYE 발색" class="detail-swatch-img" />
        <span class="item-cat cat-shadow">EYE</span>
        <span class="detail-prod-name">${safeVal(item.shadow)}</span>
      </div>
    </div>

    <div class="detail-meta-box">
      <div class="detail-meta-row">
        <span>세트 예상 총액</span>
        <strong class="card-price">${Number(item.price || 0).toLocaleString()}원</strong>
      </div>
      <div class="detail-meta-row">
        <span>누적 구매 / 인기 지수</span>
        <span>${item._purchaseCount}건 · ${item._salesScore}점 (통계)</span>
      </div>
      <div class="detail-meta-row">
        <span>추천 무드/태그</span>
        <span>${safeVal(item.mood || koTone + " 데일리")}</span>
      </div>
    </div>

    <div class="detail-action-row">
      <button type="button" class="detail-act-btn ${isLiked ? "liked" : ""}" onclick="toggleWish('${item._id}')">
        ${isLiked ? "♥ 파우치 저장됨" : "♡ 파우치에 저장"}
      </button>
      <button type="button" class="detail-act-btn ${isCompared ? "active" : ""}" onclick="toggleCompare('${item._id}')">
        ${isCompared ? "✓ 비교함 담김" : "⚖️ 비교함 담기"}
      </button>
      <button type="button" class="detail-act-btn" onclick="shareCombination('${item._id}')">
        🔗 공유하기
      </button>
    </div>

    <div class="detail-section-block">
      <div class="detail-sec-head">✨ 같은 ${koTone} 추천 조합</div>
      <div class="detail-similar-list">${similarHTML}</div>
    </div>

    <div class="detail-section-block">
      <div class="detail-sec-head">
        <span>💬 조합 한줄평</span>
        <span class="memo-source-badge" id="memoSourceBadge">
          ${GOOGLE_SHEET_MEMO_URL ? "방문자 한줄평 · 구글 시트" : "브라우저 임시 저장 [대체]"}
        </span>
      </div>
      <form class="memo-form" onsubmit="submitCombinationMemo(event, '${item._id}')">
        <select id="memoRatingInput" class="memo-rating-select" aria-label="별점">
          <option value="5">★★★★★ (5)</option>
          <option value="4">★★★★☆ (4)</option>
          <option value="3">★★★☆☆ (3)</option>
          <option value="2">★★☆☆☆ (2)</option>
          <option value="1">★☆☆☆☆ (1)</option>
        </select>
        <input
          type="text"
          id="memoTextInput"
          class="memo-text-input"
          maxlength="60"
          placeholder="발색·지속력 한줄평을 남겨보세요 (60자 이내)"
          required
        />
        <button type="submit" id="memoSubmitBtn" class="memo-submit-btn">등록</button>
      </form>
      <div class="memo-list" id="detailMemoList"></div>
    </div>
  `;

  if (shouldFetchMemos) {
    loadCombinationMemos(item._id);
  } else {
    renderMemoListUI(localMemosMap[item._id] || []);
  }
}

function loadCombinationMemos(itemId) {
  const listEl = document.getElementById("detailMemoList");
  const badgeEl = document.getElementById("memoSourceBadge");
  if (!listEl) return;

  const fallbackMemos = localMemosMap[itemId] || [];

  if (!GOOGLE_SHEET_MEMO_URL) {
    if (badgeEl) badgeEl.textContent = "미연결 · 브라우저 임시 저장 [대체]";
    renderMemoListUI(fallbackMemos);
    return;
  }

  if (!navigator.onLine) {
    if (badgeEl) badgeEl.textContent = "방문자 한줄평 · 구글 시트 [오프라인 대체]";
    listEl.innerHTML = `
      <div class="memo-item" style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
        <span class="muted-small">한줄평을 불러오지 못했습니다. (오프라인 상태)</span>
        <button type="button" class="guide-go-btn" onclick="loadCombinationMemos('${itemId}')">다시 시도</button>
      </div>
    `;
    return;
  }

  if (badgeEl) badgeEl.textContent = "방문자 한줄평 · 구글 시트";
  listEl.innerHTML = `<p class="muted-small">한줄평을 불러오는 중...</p>`;

  fetch(`${GOOGLE_SHEET_MEMO_URL}?placeId=${encodeURIComponent(itemId)}`)
    .then((r) => {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    })
    .then((data) => {
      const remoteItems = Array.isArray(data.items) ? data.items : [];
      if (badgeEl) badgeEl.textContent = "방문자 한줄평 · 구글 시트 [실시간]";
      renderMemoListUI(remoteItems);
    })
    .catch((err) => {
      console.warn("[심화 DB 대체 전환] 한줄평 조회 실패, 기본 상세 및 로컬 데이터 유지", err);
      if (badgeEl) badgeEl.textContent = "방문자 한줄평 · 구글 시트 [연결 실패]";
      listEl.innerHTML = `
        <div class="memo-item" style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <span class="muted-small">한줄평을 불러오지 못했습니다.</span>
          <button type="button" class="guide-go-btn" onclick="loadCombinationMemos('${itemId}')">다시 시도</button>
        </div>
      `;
    });
}

function renderMemoListUI(memos) {
  const listEl = document.getElementById("detailMemoList");
  if (!listEl) return;

  if (!memos || memos.length === 0) {
    listEl.innerHTML = `<p class="muted-small">아직 등록된 한줄평이 없습니다. 첫 후기를 남겨보세요!</p>`;
    return;
  }

  listEl.innerHTML = memos
    .slice(0, 10)
    .map((m) => {
      const stars = "★".repeat(Math.min(5, Math.max(1, Number(m.rating) || 5)));
      const nick = m.nickname || "익명";
      const dateStr = m.createdAt ? String(m.createdAt).slice(0, 10) : "오늘";
      return `
        <div class="memo-item">
          <div class="memo-item-top">
            <span class="memo-stars">${stars}</span>
            <span class="memo-meta">${nick} · ${dateStr}</span>
          </div>
          <div class="memo-body">${m.text}</div>
        </div>
      `;
    })
    .join("");
}

function submitCombinationMemo(event, itemId) {
  event.preventDefault();
  const textInput = document.getElementById("memoTextInput");
  const ratingInput = document.getElementById("memoRatingInput");
  const submitBtn = document.getElementById("memoSubmitBtn");
  if (!textInput || !ratingInput) return;

  const text = textInput.value.trim();
  const rating = Number(ratingInput.value) || 5;
  if (!text || text.length > 60) {
    showToast("1~60자 이내로 한줄평을 입력해 주세요.");
    return;
  }

  const newMemo = {
    placeId: itemId,
    rating,
    text,
    nickname: currentUser ? currentUser.nickname : "익명뷰티",
    createdAt: new Date().toISOString().slice(0, 10)
  };

  const prevList = localMemosMap[itemId] || [];
  localMemosMap[itemId] = [newMemo, ...prevList];
  writeStorage(STORAGE_KEYS.LOCAL_MEMOS, localMemosMap);

  if (GOOGLE_SHEET_MEMO_URL && navigator.onLine) {
    if (submitBtn) submitBtn.disabled = true;
    fetch(GOOGLE_SHEET_MEMO_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ type: "memo", ...newMemo })
    })
      .then((r) => r.json())
      .then((res) => {
        if (!res.ok) throw new Error(res.error || "등록 실패");
        showToast("구글 시트에 한줄평이 등록되었습니다!");
        textInput.value = "";
        loadCombinationMemos(itemId);
      })
      .catch(() => {
        showToast("등록하지 못했습니다. 잠시 후 다시 시도해 주세요.");
      })
      .finally(() => {
        if (submitBtn) submitBtn.disabled = false;
      });
  } else if (!navigator.onLine) {
    showToast("오프라인 상태에서는 한줄평을 등록할 수 없습니다.");
  } else {
    textInput.value = "";
    renderMemoListUI(localMemosMap[itemId]);
    showToast("한줄평이 등록되었습니다!");
  }
}

function updatePouchSubtabCounts() {
  const itemsBtn = document.getElementById("pouchTabItems");
  const setsBtn = document.getElementById("pouchTabSets");
  const recentBtn = document.getElementById("pouchTabRecent");
  const compareBtn = document.getElementById("pouchTabCompare");

  if (itemsBtn) itemsBtn.textContent = `💄 화장품 (${likedSingleItems.size})`;
  if (setsBtn) setsBtn.textContent = `🎁 세트 (${likedIds.size})`;
  if (recentBtn) recentBtn.textContent = `🕒 최근 본 (${recentIds.length})`;
  if (compareBtn) compareBtn.textContent = `⚖️ 비교 (${compareIds.length}/3)`;
}

function renderPouch() {
  const countEl = document.getElementById("pouchCountText");
  const pouchListEl = document.getElementById("pouchCardList");
  const searchRow = document.getElementById("pouchSearchRow");
  if (!pouchListEl) return;

  updatePouchSubtabCounts();

  // 1. 최근 본 조합 탭
  if (state.pouchTab === "recent") {
    if (searchRow) searchRow.classList.add("hidden");
    const recentItems = recentIds
      .map((id) => allProducts.find((p) => p._id === id))
      .filter(Boolean);

    if (countEl) countEl.innerText = `최근 확인한 조합 ${recentItems.length}개 (최대 10개)`;

    if (recentItems.length === 0) {
      pouchListEl.innerHTML = `
        <div class="empty-box">
          <p>아직 상세보기로 확인한 조합이 없습니다.<br>카드를 눌러 3종 발색과 상세 정보를 확인해 보세요!</p>
          <button type="button" class="empty-reset-btn" onclick="switchTab('list')">팔레트 둘러보기</button>
        </div>
      `;
      return;
    }

    pouchListEl.innerHTML = recentItems.map(createProductCardHTML).join("");
    return;
  }

  // 2. 비교함 탭
  if (state.pouchTab === "compare") {
    if (searchRow) searchRow.classList.add("hidden");
    const compareItems = compareIds
      .map((id) => allProducts.find((p) => p._id === id))
      .filter(Boolean);

    if (countEl) countEl.innerText = `비교함에 담긴 조합 ${compareItems.length} / 3개`;

    if (compareItems.length === 0) {
      pouchListEl.innerHTML = `
        <div class="empty-box">
          <p>비교함에 담긴 조합이 없습니다.<br>각 카드 하단의 <b>+ 비교</b> 버튼을 눌러 2~3개 조합을 비교해 보세요!</p>
          <button type="button" class="empty-reset-btn" onclick="switchTab('list')">조합 담으러 가기</button>
        </div>
      `;
      return;
    }

    const colsHTML = compareItems
      .map((item) => {
        const koTone = toneKoreanMap[item.tone] || item.tone;
        return `
          <div class="compare-col-card">
            <div class="compare-col-top">
              <span class="tone-pill ${getTonePillClass(item.tone)}">${koTone}</span>
              <button type="button" class="compare-remove-btn" onclick="toggleCompare('${item._id}')" title="비교에서 제거">✕</button>
            </div>
            <div class="compare-col-title" onclick="openDetailModal('${item._id}')">${cleanTitle(item.title)}</div>
            <div class="compare-spec-row">
              <span class="item-cat cat-lip">LIP</span>
              <span>${item.lip}</span>
            </div>
            <div class="compare-spec-row">
              <span class="item-cat cat-blusher">CHEEK</span>
              <span>${item.blusher}</span>
            </div>
            <div class="compare-spec-row">
              <span class="item-cat cat-shadow">EYE</span>
              <span>${item.shadow}</span>
            </div>
            <div class="compare-col-footer">
              <span class="purchase-text">구매 ${item._purchaseCount}건</span>
              <strong class="card-price">${Number(item.price).toLocaleString()}원</strong>
            </div>
          </div>
        `;
      })
      .join("");

    pouchListEl.innerHTML = `
      ${compareItems.length === 1 ? `<div class="data-notice-bar"><span>💡 조합을 1개 더 담으면 나란히 가격과 구성을 비교할 수 있어요!</span></div>` : ""}
      <div class="compare-grid">${colsHTML}</div>
    `;
    return;
  }

  // 3. 세트 조합 탭 (찜한 세트 조합만 노출)
  if (state.pouchTab === "sets") {
    if (searchRow) searchRow.classList.remove("hidden");
    const savedSets = allProducts.filter((item) => likedIds.has(item._id));
    const cleanPouchKeyword = normalizeSearchText(state.pouchKeyword);

    const filteredSets = cleanPouchKeyword
      ? savedSets.filter((item) => {
          const koTone = toneKoreanMap[item.tone] || "";
          const searchable = normalizeSearchText(
            `${cleanTitle(item.title)} ${item.tone} ${koTone} ${item.lip} ${item.blusher} ${item.shadow}`
          );
          return searchable.includes(cleanPouchKeyword);
        })
      : savedSets;

    if (countEl) {
      countEl.innerText = cleanPouchKeyword
        ? `검색 결과 ${filteredSets.length}개 (전체 ${savedSets.length}개)`
        : `찜한 세트 조합 ${savedSets.length}개`;
    }

    if (savedSets.length === 0) {
      pouchListEl.innerHTML = `
        <div class="empty-box">
          <p>아직 찜한 세트 조합이 없습니다.<br>세트 카드 우측 상단 <b>♡</b>를 눌러 3종 풀세트를 담아보세요!</p>
          <button type="button" class="empty-reset-btn" onclick="switchTab('list')">팔레트 둘러보기</button>
        </div>
      `;
      return;
    }

    if (filteredSets.length === 0) {
      pouchListEl.innerHTML = `
        <div class="empty-box">
          <p>'${state.pouchKeyword}'에 해당하는 찜한 세트가 없습니다.</p>
          <button type="button" class="empty-reset-btn" onclick="document.getElementById('pouchSearchClearBtn').click()">검색어 초기화</button>
        </div>
      `;
      return;
    }

    pouchListEl.innerHTML = filteredSets.map(createProductCardHTML).join("");
    return;
  }

  // 4. 기본 탭 ('items'): 찜한 개별 화장품만 노출
  if (searchRow) searchRow.classList.remove("hidden");

  const savedSingles = [...likedSingleItems.values()];
  const cleanPouchKeyword = normalizeSearchText(state.pouchKeyword);

  const filteredSingles = cleanPouchKeyword
    ? savedSingles.filter((s) => {
        const koTone = toneKoreanMap[s.tone] || "";
        const searchable = normalizeSearchText(
          `${s.category} ${s.name} ${s.tone} ${koTone} ${cleanTitle(s.sourceTitle)}`
        );
        return searchable.includes(cleanPouchKeyword);
      })
    : savedSingles;

  if (countEl) {
    countEl.innerText = cleanPouchKeyword
      ? `검색 결과 ${filteredSingles.length}개 (전체 ${savedSingles.length}개)`
      : `총 ${savedSingles.length}개 화장품 저장됨`;
  }

  if (savedSingles.length === 0) {
    pouchListEl.innerHTML = `
      <div class="empty-box">
        <p>아직 마이 파우치에 저장된 화장품이 없습니다.<br>각 제품 옆 <b>♡</b> 또는 세트 상단 <b>♡</b>를 눌러 담아보세요!</p>
        <button type="button" class="empty-reset-btn" onclick="switchTab('list')">팔레트 둘러보기</button>
      </div>
    `;
    return;
  }

  if (filteredSingles.length === 0) {
    pouchListEl.innerHTML = `
      <div class="empty-box">
        <p>'${state.pouchKeyword}'에 해당하는 찜한 화장품이 없습니다.</p>
        <button type="button" class="empty-reset-btn" onclick="document.getElementById('pouchSearchClearBtn').click()">검색어 초기화</button>
      </div>
    `;
    return;
  }

  pouchListEl.innerHTML = filteredSingles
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
            <div class="single-item-source">출처: ${cleanTitle(s.sourceTitle)}</div>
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
}

function initNav() {
  const navs = [
    { id: "bNavHome", tab: "home" },
    { id: "bNavRank", tab: "rank" },
    { id: "bNavList", tab: "list" },
    { id: "bNavPouch", tab: "pouch" }
  ];

  navs.forEach(({ id, tab }) => {
    const el = document.getElementById(id);
    if (el) el.onclick = () => switchTab(tab);
  });
}

function switchTab(tab) {
  const isHomeFamily = tab === "home" || tab === "guide" || tab === "top4";

  const updateActive = (id, targetTab) => {
    const el = document.getElementById(id);
    if (el) el.classList.toggle("active", tab === targetTab || (isHomeFamily && targetTab === "home"));
  };

  updateActive("bNavHome", "home");
  updateActive("bNavRank", "rank");
  updateActive("bNavList", "list");
  updateActive("bNavPouch", "pouch");

  const pcSection = document.getElementById("personalColorSection");
  const top4Section = document.getElementById("top4Section");
  const guideSection = document.getElementById("guideSection");
  const resultSection = document.getElementById("resultSection");
  const rankSection = document.getElementById("rankSection");
  const pouchSection = document.getElementById("pouchSection");

  if (pcSection) pcSection.classList.toggle("hidden", tab !== "home");
  if (top4Section) top4Section.classList.toggle("hidden", tab !== "top4");
  if (guideSection) guideSection.classList.toggle("hidden", tab !== "guide");
  if (resultSection) resultSection.classList.toggle("hidden", tab !== "list");
  if (rankSection) rankSection.classList.toggle("hidden", tab !== "rank");
  if (pouchSection) pouchSection.classList.toggle("hidden", tab !== "pouch");

  if (tab === "home") {
    renderHomeTop4Preview();
    window.scrollTo(0, 0);
  } else if (tab === "top4") {
    renderTop4();
    window.scrollTo(0, 0);
  } else if (tab === "guide") {
    window.scrollTo(0, 0);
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
