#!/usr/bin/env python3
"""
export.py — 把 mockup 的 HTML 輸出成 PNG 圖片。

支援 Windows 和 Mac（Linux 也可以），只用 Python 內建功能，不需要安裝套件。
會自動找電腦上的 Chrome 或 Edge，用「無畫面模式」開啟頁面並截圖。

用法：
  Windows:  python  export.py mockups/案例.html --view both --theme both
  Mac:      python3 export.py mockups/案例.html --view both --theme both

常用選項：
  --view   before | after | both | single   （預設 both；單張圖用 single）
  --theme  light | dark | both               （預設 light）
  --no-notes                                 輸出不含編號標記的版本
  --with-and-without-notes                   兩種版本都輸出
  --out    輸出資料夾                         （預設：HTML 旁邊的 out/）
  --size   畫布大小，例如 1185x900            （預設 1185x900）
  --scale  解析度倍數                         （預設 2，輸出 2370x1800）
  --browser  指定瀏覽器的完整路徑（自動找不到時使用）

也可以設定環境變數 MOCKUP_BROWSER 指定瀏覽器路徑。
"""

import argparse
import os
import shutil
import struct
import subprocess
import sys
import tempfile
from pathlib import Path

# 中文訊息一律用 UTF-8 輸出，Windows／Mac 的終端機和 Claude 都能正確讀取
for stream in (sys.stdout, sys.stderr):
    try:
        stream.reconfigure(encoding="utf-8", errors="replace")
    except Exception:
        pass


# ---------- 找瀏覽器 ----------

def candidate_browsers():
    """依作業系統列出 Chrome / Edge 可能的安裝位置（依優先順序）。"""
    paths = []
    if sys.platform.startswith("win"):
        roots = [
            os.environ.get("PROGRAMFILES", r"C:\Program Files"),
            os.environ.get("PROGRAMFILES(X86)", r"C:\Program Files (x86)"),
            os.environ.get("LOCALAPPDATA", ""),
        ]
        for root in roots:
            if not root:
                continue
            paths.append(Path(root) / "Google/Chrome/Application/chrome.exe")
            paths.append(Path(root) / "Microsoft/Edge/Application/msedge.exe")
    elif sys.platform == "darwin":
        apps = [
            "Google Chrome.app/Contents/MacOS/Google Chrome",
            "Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
            "Chromium.app/Contents/MacOS/Chromium",
            "Brave Browser.app/Contents/MacOS/Brave Browser",
        ]
        for base in (Path("/Applications"), Path.home() / "Applications"):
            for app in apps:
                paths.append(base / app)
    # 最後再找 PATH 裡的指令（Linux 或特殊安裝）
    for name in ("google-chrome", "google-chrome-stable", "chrome", "msedge",
                 "microsoft-edge", "chromium", "chromium-browser"):
        found = shutil.which(name)
        if found:
            paths.append(Path(found))
    return paths


def find_browser(explicit=None):
    choice = explicit or os.environ.get("MOCKUP_BROWSER")
    if choice:
        p = Path(choice).expanduser()
        if p.exists():
            return p
        sys.exit(f"找不到指定的瀏覽器：{p}")
    for p in candidate_browsers():
        if p.exists():
            return p
    sys.exit(
        "找不到 Chrome 或 Edge。\n"
        "請安裝 Google Chrome 或 Microsoft Edge 其中一個，\n"
        "或用 --browser 指定瀏覽器的完整路徑。"
    )


# ---------- 截圖 ----------

def png_size(path):
    """讀 PNG 檔頭取得寬高，用來確認輸出正確。"""
    with open(path, "rb") as f:
        head = f.read(24)
    if head[:8] != b"\x89PNG\r\n\x1a\n":
        return None
    return struct.unpack(">II", head[16:24])


def screenshot(browser, url, out_path, width, height, scale, budget_ms):
    if out_path.exists():
        out_path.unlink()
    # 用暫時的設定檔資料夾，避免和正在使用的瀏覽器互相干擾
    profile = tempfile.mkdtemp(prefix="mockup-browser-")
    cmd = [
        str(browser),
        "--headless=new",
        "--disable-gpu",
        "--hide-scrollbars",
        "--no-first-run",
        "--no-default-browser-check",
        "--allow-file-access-from-files",
        f"--user-data-dir={profile}",
        f"--force-device-scale-factor={scale}",
        f"--window-size={width},{height}",
        f"--virtual-time-budget={budget_ms}",
        f"--screenshot={out_path}",
        url,
    ]
    try:
        subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=90)
    except subprocess.TimeoutExpired:
        return "瀏覽器超過 90 秒沒有回應"
    finally:
        shutil.rmtree(profile, ignore_errors=True)

    if not out_path.exists():
        return "瀏覽器沒有產生圖片"
    size = png_size(out_path)
    expected = (round(width * scale), round(height * scale))
    if size != expected:
        return f"圖片尺寸是 {size}，預期是 {expected}"
    return None


# ---------- 主程式 ----------

def main():
    ap = argparse.ArgumentParser(description="把 mockup HTML 輸出成 PNG 圖片")
    ap.add_argument("html", help="案例的 HTML 檔案")
    ap.add_argument("--view", default="both", choices=["before", "after", "both", "single"])
    ap.add_argument("--theme", default="light", choices=["light", "dark", "both"])
    notes = ap.add_mutually_exclusive_group()
    notes.add_argument("--no-notes", action="store_true", help="不含編號標記")
    notes.add_argument("--with-and-without-notes", action="store_true", help="有標記、沒標記兩種都輸出")
    ap.add_argument("--out", help="輸出資料夾（預設：HTML 旁邊的 out/）")
    ap.add_argument("--name", help="輸出檔名開頭（預設：HTML 檔名）")
    ap.add_argument("--size", default="1185x900", help="畫布大小，例如 1185x900")
    ap.add_argument("--scale", type=float, default=2, help="解析度倍數（預設 2）")
    ap.add_argument("--wait", type=int, default=6000, help="等待頁面載入的時間（毫秒，預設 6000）")
    ap.add_argument("--browser", help="瀏覽器的完整路徑")
    args = ap.parse_args()

    html = Path(args.html).expanduser().resolve()
    if not html.is_file():
        sys.exit(f"找不到檔案：{html}")

    try:
        width, height = (int(v) for v in args.size.lower().split("x"))
    except ValueError:
        sys.exit("--size 的格式要像 1185x900")

    out_dir = Path(args.out).expanduser().resolve() if args.out else html.parent / "out"
    out_dir.mkdir(parents=True, exist_ok=True)
    base = args.name or html.stem

    views = {"both": ["before", "after"], "single": [None]}.get(args.view, [args.view])
    themes = ["light", "dark"] if args.theme == "both" else [args.theme]
    if args.with_and_without_notes:
        note_modes = [True, False]
    else:
        note_modes = [not args.no_notes]

    browser = find_browser(args.browser)
    print(f"使用瀏覽器：{browser}")

    failed = 0
    for view in views:
        for theme in themes:
            for with_notes in note_modes:
                query = [f"t={theme}"]
                parts = [base]
                if view:
                    query.insert(0, f"v={view}")
                    parts.append(view)
                parts.append(theme)
                if not with_notes:
                    query.append("notes=0")
                    parts.append("clean")
                out_path = out_dir / ("-".join(parts) + ".png")
                url = html.as_uri() + "?" + "&".join(query)

                err = screenshot(browser, url, out_path, width, height, args.scale, args.wait)
                if err:
                    failed += 1
                    print(f"  ✗ {out_path.name}：{err}")
                else:
                    print(f"  ✓ {out_path}")

    if failed:
        sys.exit(f"有 {failed} 張圖輸出失敗。")
    print(f"完成，圖片在：{out_dir}")


if __name__ == "__main__":
    main()
