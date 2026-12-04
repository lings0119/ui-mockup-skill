---
name: ui-mockup
description: 把真實產品的介面截圖，重畫成去識別化、風格統一的簡化介面圖（單張或 Before／After 一組，淺色／深色主題），給設計作品集或案例分享使用。當使用者提供 UI 截圖並想做「去識別化」「作品集用的介面圖」「Before After 對照圖」「簡化版 mockup」「skeleton 風格介面圖」時使用。Use when a designer wants to redraw real UI screenshots as anonymized, simplified, consistently styled mockup images (single or before/after, light/dark) for a portfolio or case study.
---

# UI Mockup：把截圖重畫成去識別化的介面圖

## 這個 skill 做什麼

- **輸入**：一張或多張介面截圖，加上「這張圖要說明哪個設計改動」
- **輸出**：PNG 圖片（預設 2370×1800），單張或 Before／After 一組，可選淺色／深色
- 做法是用 HTML／CSS **重新畫一份**，不是在截圖上塗改
- 輸出的是圖片，使用者放到 Figma、Notion、Framer、簡報或任何網站都可以

## 資料夾內容

```
ui-mockup/
├─ SKILL.md                 ← 本檔：流程
├─ README.md                ← 給使用者看的安裝與使用說明
├─ kit/
│  ├─ mockup.css            ← 共用零件（視窗外框、色塊、標籤、按鈕、卡片、表格、側欄、表單、手機框、對話框、編號標記）
│  ├─ mockup.js             ← 共用小工具（切換 Before／After 與主題、產生色塊、放置編號標記）
│  ├─ theme.example.css     ← 配色範本（淺色＋深色），使用者複製後改成自己的
│  ├─ components.html       ← 零件總覽（桌面）：每個零件的寫法都在這裡查
│  ├─ components-phone.html ← 零件總覽（手機）
│  └─ examples/             ← 版型範例，開新圖時從這裡挑一個最接近的來改
│     └─ sidebar-cards.html ← 說明橫幅＋搜尋列＋左側篩選側欄＋右側卡片格狀
├─ scripts/
│  └─ export.py             ← 把 HTML 輸出成 PNG（Windows／Mac，自動找 Chrome 或 Edge）
└─ references/
   ├─ deidentify.md         ← 去識別化規則（什麼要拿掉、什麼可以留）
   └─ before-after.md       ← Before／After 的公平比較原則
```

**這個 skill 資料夾本身保持通用，不要把任何使用者的截圖、案例內容、名字或配色寫進來。**
每個案例的工作檔一律放在使用者目前的專案資料夾（見步驟 0）。

## 與使用者合作的方式

- 使用者多半是設計師，不一定熟悉程式碼：用白話說明，不要丟一堆技術細節
- **一次只問一件事、只給一個明確的下一步**
- 內容與視覺方向由使用者決定；你負責提案和執行
- 去識別化的最終責任在使用者，**每次輸出前都要請使用者確認**

---

## 流程

### 步驟 0：準備工作資料夾（第一次使用時）

在使用者目前的工作目錄建立 `mockups/` 資料夾（若已存在就沿用）：

```
mockups/
├─ kit/               ← 從 skill 的 kit/ 複製 mockup.css、mockup.js（不要改這兩個檔）
├─ theme.css          ← 從 kit/theme.example.css 複製，使用者可改成自己的配色
├─ <案例名稱>.html     ← 每個案例一個檔案，同時包含 Before 和 After
└─ out/               ← 輸出的 PNG
```

- 若 `mockups/kit/` 不存在，從 skill 的 `kit/` 複製 `mockup.css` 和 `mockup.js` 過去。這樣案例資料夾可以獨立運作，換電腦或 skill 搬位置都不會壞
- 若 `mockups/theme.css` 不存在，從 `kit/theme.example.css` 複製一份，並告訴使用者：「配色可以之後再改，先用預設的」
- 案例 HTML 的引用方式（順序不能換）：
  ```html
  <head>
    <link rel="stylesheet" href="theme.css" />
    <link rel="stylesheet" href="kit/mockup.css" />
  </head>
  <body>
    <!-- 視窗外的標籤列：.stage-tag 留空會自動填 Before／After；單張圖就拿掉 .stage-tag -->
    <div class="stage-head"><span class="stage-tag"></span><span class="stage-name">視窗標題</span></div>
    <div class="window">
      <div class="chrome"><div class="dots"><i></i><i></i><i></i></div></div>
      …畫面內容…
    </div>
    <script src="kit/mockup.js"></script>
    <script>/* 這個案例自己的程式 */</script>
  </body>
  ```

### 步驟 1：讀截圖

仔細看使用者給的每一張截圖，整理出：

- 版面結構（例如：上方導覽＋左側欄＋卡片格狀、表格頁、表單、手機畫面）
- 主要區塊和它們的相對位置、大小比例
- 畫面上有哪些狀態、標籤、數字
- 哪些東西可能洩漏身分（品牌色、Logo、人名、產品名、內部模組名、真實資料）

用 3～5 行白話跟使用者確認你「看到了什麼」，避免理解錯誤。

### 步驟 2：問重點

只問真正需要的，一次一題。依序確認：

1. **這張圖要說明哪個設計改動？**（例如：「把錯誤訊息從頁面底部移到對應的欄位旁邊」）
2. **要做單張，還是 Before／After 一組？** 如果是一組，After 有沒有截圖？沒有的話，After 依據什麼畫（設計稿、文字描述）？
3. **主題**：淺色、深色，還是兩種都要？
4. **視窗標題**要寫什麼？（建議用通用名稱，例如「Dashboard」「Settings」，不要用真實產品名）

如果使用者已經在訊息裡講清楚，就不要重問。

### 步驟 3：決定留什麼（先給使用者看清單）

依照 `references/deidentify.md`，把畫面元素分成三類，列給使用者確認：

| 類別 | 處理方式 | 例子 |
|---|---|---|
| **保留文字** | 說明設計決策一定要看到的字 | 狀態標籤、篩選條件、頁面主標題 |
| **改成色塊** | 其他所有文字 | 檔名、說明文字、人名、日期、按鈕文字 |
| **拿掉或換掉** | 會洩漏身分的元素 | 品牌主色→主題色、Logo→灰色方塊、產品專有名詞→通用詞 |

同時標出**改動處**（之後會用 ①②③ 編號標記），讓使用者確認標記位置。

**使用者確認清單後才開始畫。**

### 步驟 4：重畫

1. 從 `kit/examples/` 挑最接近的版型，複製到 `mockups/<案例名稱>.html` 再修改（記得把範例開頭的三個路徑改成 `theme.css`、`kit/mockup.css`、`kit/mockup.js`）。沒有接近的範例時，參考 `kit/components.html` 從零件組起
2. 只使用 `kit/mockup.css` 的零件和 `theme.css` 的顏色變數，**不要在案例檔裡寫死顏色**。零件的寫法查 `kit/components.html`、`kit/components-phone.html`；`kit/mockup.js` 開頭有小工具的說明
   - 圖示用 `MK.icon("名稱")`，不要自己另畫；缺少的圖示才在案例裡補
   - 有直線格線的表格用 `class="table lined center"`，列高用 `--row-h`、表頭高度用 `--head-h` 調整
3. 同一個 HTML 用網址參數切換：
   - `v=before` / `v=after`：切換 Before／After
   - `t=light` / `t=dark`：切換主題
   - `notes=0`：隱藏編號標記
4. 畫法原則：
   - 次要文字一律用灰色色塊（skeleton bar），色塊長度要有變化，看起來才像真的內容
   - 色塊長度用 `MK.len()` 產生，不要用真正的亂數，確保每次輸出都一樣
   - 版面比例盡量貼近原截圖，但可以省略和設計決策無關的細節
   - 編號標記（①②③）用 `MK.note()` 放在改動處的左上角，需要框出範圍時用 `MK.outline()`
5. Before／After 必須遵守 `references/before-after.md`：
   - 兩張用**同一套零件和畫法**
   - **Before 要畫得誠實**，不可故意畫醜，只呈現原本真正存在的問題
   - **只能照截圖或使用者提供的設計畫**，不可自行新增功能或更改流程

### 步驟 5：自我檢查

輸出前先自己截一張圖來看（用步驟 6 的指令輸出到 `out/` 後讀取圖片），逐項檢查：

- [ ] 沒有原產品的品牌色、Logo、人名、產品專有名詞、內部模組名、真實資料
- [ ] 保留的文字都是步驟 3 使用者確認過的
- [ ] Before 和 After 用同一套畫法，Before 沒有被刻意畫醜
- [ ] 沒有出現截圖裡沒有的功能或流程
- [ ] 文字沒有被裁切、重疊，字型正確載入（不是系統預設字型）
- [ ] 編號標記位置正確，`notes=0` 時確實隱藏
- [ ] 淺色、深色兩個主題都正常（如果兩種都要）

有問題就修正後再檢查一次。

### 步驟 6：輸出

用 `scripts/export.py` 輸出 PNG：

```bash
# Windows
python "<skill 資料夾>/scripts/export.py" mockups/<案例>.html --view both --theme both

# Mac
python3 "<skill 資料夾>/scripts/export.py" mockups/<案例>.html --view both --theme both
```

Windows 上 `python` 不能用時改試 `py`；Mac 一律用 `python3`。

| 選項 | 說明 |
|---|---|
| `--view before / after / both / single` | 預設 `both`；單張圖（沒有 Before／After）用 `single` |
| `--theme light / dark / both` | 預設 `light` |
| `--no-notes` | 只輸出不含編號標記的版本 |
| `--with-and-without-notes` | 有標記、沒標記兩種都輸出 |
| `--out 資料夾` | 預設是 HTML 旁邊的 `out/` |
| `--size 1185x900`、`--scale 2` | 畫布大小與解析度，預設輸出 2370×1800 |
| `--browser 路徑` | 自動找不到瀏覽器時手動指定 |

- 檔名規則：`<案例>-<before|after>-<light|dark>.png`，不含標記的版本結尾加 `-clean`
- 腳本會自動找 Chrome 或 Edge，並檢查每張圖的尺寸；有失敗會顯示 ✗ 和原因
- 字型（英文 Geist、中文 Noto Sans TC）從 Google Fonts 載入，**輸出時需要網路**

輸出後：

1. 把圖片拿給使用者看，附上檔案位置
2. 提醒使用者：「去識別化的最終確認在你，請再看一次有沒有該拿掉的東西」
3. 問使用者要不要調整；調整就回到步驟 4

---

## 換主題（給使用者的說明）

所有顏色和字型都是 `mockups/theme.css` 裡的變數。想換成自己的配色，只要改這個檔案，所有案例會一起變。不需要動 skill 資料夾裡的任何檔案。
