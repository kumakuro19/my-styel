// ================================
// 保存キー（localStorage用）
// ================================
const STORAGE_KEY = "savedLinks";

// ================================
// URLを「表示用に短くする」
// ================================
function shortLabel(url) {
  try {
    const u = new URL(url);

    // パスが長い場合は省略
    const path =
      u.pathname.length > 20
        ? u.pathname.slice(0, 20) + "…"
        : u.pathname;

    return u.host + path;
  } catch {
    // URLとして解釈できなかった場合の保険
    return url.length > 30 ? url.slice(0, 30) + "…" : url;
  }
}

// ================================
// DOM取得
// ================================
const form = document.getElementById("linkForm");
const input = document.getElementById("urlInput");
const list = document.getElementById("linkList");

// ================================
// URL整形
// ================================
function normalizeUrl(raw) {
  const s = raw.trim();
  if (!s) return "";
  if (/^https?:\/\//i.test(s)) return s;
  return "https://" + s;
}

// ================================
// 保存データ取得
// ================================
function loadLinks() {
  const json = localStorage.getItem(STORAGE_KEY);
  if (!json) return [];
  try {
    return JSON.parse(json);
  } catch {
    return [];
  }
}

// ================================
// 保存データ書き込み
// ================================
function saveLinks(links) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(links));
}

// ================================
// 画面描画
// ================================
function renderLinks(links) {
  list.innerHTML = ""; // 一旦クリア
  links.forEach((url) => {
    const li = document.createElement("li");
    li.className = "list-item";

    const a = document.createElement("a");
    a.href = url;                 // 実際に開く先（フルURL）
    a.textContent = shortLabel(url); // 表示だけ短く
    a.target = "_blank";
    a.rel = "noopener noreferrer";

    li.appendChild(a);
    list.appendChild(li);
  });
}

// ================================
// 初期表示（ページ読込時）
// ================================
let links = loadLinks();
renderLinks(links);

// ================================
// フォーム送信
// ================================
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const url = normalizeUrl(input.value);
  if (!url) return;

  links.push(url);
  saveLinks(links);
  renderLinks(links);

  input.value = "";
  input.focus();
});

