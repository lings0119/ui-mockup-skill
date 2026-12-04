/* =========================================================
   mockup.js — 共用小工具
   放在 <body> 最後面載入，再接案例自己的 <script>。

   網址參數：
     v=before | after     切換 Before／After（預設 before）
     t=light  | dark      切換主題（預設 light）
     notes=0              隱藏編號標記

   可用的工具：
     MK.view / MK.theme        目前的版本、主題
     MK.bar(寬度, 類別)         產生一條灰色色塊，例如 MK.bar(120, "strong")
     MK.len(i, 最短, 最長)      依序號產生固定的長度（每次輸出都一樣）
     MK.times(n, i => "...")   重複產生 n 個元件
     MK.icon(名稱, 大小)        線條圖示，例如 MK.icon("search", 20)；MK.iconNames 列出所有名稱
     MK.note(編號, 目標, 選項)   在目標元件旁邊放編號標記
     MK.outline(目標, 選項)     在目標元件外面畫虛線框
   ========================================================= */
(function () {
  const p = new URLSearchParams(location.search);
  const root = document.documentElement;

  const MK = (window.MK = {
    view: p.get("v") === "after" ? "after" : "before",
    theme: p.get("t") === "dark" ? "dark" : "light",
    notes: p.get("notes") !== "0",
  });

  root.classList.add(MK.theme);
  if (!MK.notes) root.classList.add("hide-notes");
  root.dataset.view = MK.view;

  // 空的 .stage-tag（或舊版的 .tag）自動填入 Before / After
  document.querySelectorAll(".stage-tag:empty, .tag:empty").forEach(el => {
    el.textContent = MK.view === "after" ? "After" : "Before";
  });

  MK.len = (i, min, max) => min + ((i * 37 + 11) % (max - min + 1));
  MK.bar = (w, cls = "") => `<span class="bar ${cls}" style="width:${w}px"></span>`;
  MK.times = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");

  // ---------- 線條圖示 ----------
  // MK.icon("search")、MK.icon("plane-takeoff", 36)；顏色跟著文字色（CSS 的 color）
  const ICONS = {
    "home": '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',
    "search": '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    "menu": '<path d="M4 6.5h16M4 12h16M4 17.5h16"/>',
    "grid": '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
    "list": '<rect x="4" y="3.5" width="16" height="17" rx="2"/><path d="M11 8.5h5.5M11 12h5.5M11 15.5h5.5"/><circle cx="7.8" cy="8.5" r=".6"/><circle cx="7.8" cy="12" r=".6"/><circle cx="7.8" cy="15.5" r=".6"/>',
    "file": '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>',
    "folder": '<path d="M3.5 7a2 2 0 0 1 2-2h4l2 2.5h7a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/>',
    "calendar": '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    "chart": '<path d="M4 4v16h16"/><path d="M8.5 16v-5M12.5 16V8M16.5 16v-3"/>',
    "bell": '<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
    "mail": '<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/>',
    "chat": '<path d="M4 5h16v11H9l-5 4z"/>',
    "user": '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',
    "user-settings": '<circle cx="10" cy="7" r="3.5"/><path d="M3 20c0-3.6 3-6 7-6 1.2 0 2.3.2 3.2.6"/><circle cx="18" cy="17.5" r="2.2"/><path d="M18 13.8v1.5M18 19.7v1.5M14.3 17.5h1.5M20.2 17.5h1.5"/>',
    "settings": '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
    "filter": '<path d="M4 6h16M7 12h10M10 18h4"/>',
    "plus": '<path d="M12 5v14M5 12h14"/>',
    "close": '<path d="M6 6l12 12M18 6L6 18"/>',
    "check": '<path d="M5 12.5l4.5 4.5L19 7"/>',
    "chevron-right": '<path d="M9 5l7 7-7 7"/>',
    "chevron-left": '<path d="M15 5l-7 7 7 7"/>',
    "chevron-down": '<path d="M5 9l7 7 7-7"/>',
    "plane-takeoff": '<path d="M3 21h18"/><path d="M4 13.5l2.5 3.5 13-5.5c1.3-.6.9-2.4-.5-2.2L14 10 8.5 5 7 5.6 10 10.5l-4 1.2-1.5-1.5z"/>',
    "plane-landing": '<path d="M3 21h18"/><path d="M4 9.5l1.5 5 13 3.3c1.4.3 2-1.5.8-2.2L15 13 12.5 6 11 5.5l.6 5.6-4.3-1L6.5 7.7z"/>',
    "luggage": '<rect x="5" y="8" width="13" height="10" rx="2"/><path d="M9 8V5.5h5V8"/><path d="M21 4v14"/><circle cx="8" cy="20.5" r="1.3"/><circle cx="16" cy="20.5" r="1.3"/>',
  };
  MK.icon = (name, size = 24) => {
    if (!ICONS[name]) console.warn("沒有這個圖示：", name, "可用的有：", Object.keys(ICONS).join(", "));
    return `<svg class="ico" viewBox="0 0 24 24" style="width:${size}px;height:${size}px">${ICONS[name] || ""}</svg>`;
  };
  MK.iconNames = Object.keys(ICONS);

  // ---------- 編號標記 ----------
  // 目標可以是 CSS 選擇器（例如 "#filter"）或元素本身。
  // 選項：corner = "tl"（左上，預設）| "tr"（右上）| "bl" | "br"
  //      dx, dy = 再微調的位移（px）
  const queue = [];
  MK.note = (num, target, opt = {}) => queue.push({ type: "note", num, target, opt });
  MK.outline = (target, opt = {}) => queue.push({ type: "outline", target, opt });

  function resolve(t) { return typeof t === "string" ? document.querySelector(t) : t; }

  function placeAll() {
    for (const item of queue) {
      const el = resolve(item.target);
      if (!el) { console.warn("找不到標記目標：", item.target); continue; }
      const host = el.closest(".window, .phone") || document.body;
      const h = host.getBoundingClientRect();
      const r = el.getBoundingClientRect();
      const o = item.opt;

      if (item.type === "note") {
        const n = document.createElement("span");
        n.className = "note";
        n.textContent = item.num;
        const corner = o.corner || "tl";
        const x = (corner.includes("r") ? r.right - 14 : r.left - 10) - h.left + (o.dx || 0);
        const y = (corner.includes("b") ? r.bottom - 14 : r.top - 10) - h.top + (o.dy || 0);
        n.style.left = x + "px";
        n.style.top = y + "px";
        host.appendChild(n);
      } else {
        const pad = o.pad ?? 6;
        const b = document.createElement("span");
        b.className = "outline-note";
        b.style.left = (r.left - h.left - pad) + "px";
        b.style.top = (r.top - h.top - pad) + "px";
        b.style.width = (r.width + pad * 2) + "px";
        b.style.height = (r.height + pad * 2) + "px";
        host.appendChild(b);
      }
    }
    root.dataset.ready = "1";
  }

  // 等字型載入、畫面排好後再放標記，位置才會準
  window.addEventListener("load", () => {
    document.fonts.ready.then(() => requestAnimationFrame(placeAll));
  });
})();
