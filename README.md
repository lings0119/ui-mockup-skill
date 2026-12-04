# UI Mockup Skill

一個給 [Claude Code](https://claude.com/claude-code) 用的 skill：把真實產品的介面截圖，重畫成**簡化、去識別化、風格統一**的介面圖，適合放在設計作品集或案例分享。

- 次要文字變成灰色色塊，只留下說明設計需要的字
- 可以做單張，也可以做 Before／After 對照
- 淺色、深色兩種主題，配色可以換成自己的
- 輸出 PNG 圖片，放進 Figma、Notion、Framer、簡報或網站都可以
- Windows 和 Mac 都能用

## 快速安裝

1. 按這個頁面上方的 **Code → Download ZIP**，下載後解壓縮
2. 把裡面的 `ui-mockup` 資料夾複製到：
   - **Windows**：`C:\Users\你的帳號\.claude\skills\`
   - **Mac**：`/Users/你的帳號/.claude/skills/`
3. 重新開啟 Claude Code

需要 Python 3 和 Chrome 或 Edge。詳細的安裝方式、使用步驟和常見問題，請看 **[ui-mockup/README.md](ui-mockup/README.md)**。

## 使用方式

把截圖拖進 Claude Code 的對話框，直接說：

> 幫我把這兩張截圖做成作品集用的 Before／After 對照圖，要去識別化。

Claude 會一步一步問你需要的資訊，確認要保留哪些文字後才開始畫。

## 注意

去識別化的最終責任在使用者。每次輸出後，請自己再檢查一次有沒有該拿掉的資訊。

## 授權

[CC BY-NC 4.0](LICENSE)：可以自由使用、分享和修改，但要標註原作者（lings0119），而且不能用於商業目的。
