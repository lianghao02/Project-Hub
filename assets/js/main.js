/**
 * LiangHao Project Hub - Q 版 2D 遊戲風格作品展示引擎
 * 支援即時搜尋過濾、分類切換、精選標記與流暢互動
 */

// 封面模式：使用各專案的情境插畫，未提供圖片時保留圖示備援。
const USE_ARTWORK = true;

const categories = {
  web: {
    icon: "fa-globe",
    color: "#047857",
    title: "網頁關卡・點開就能用",
    description: "免安裝，打開網頁就能使用，資料留在你的裝置。"
  },
  native: {
    icon: "fa-computer",
    color: "#6D28D9",
    title: "桌面基地・Windows 本機工具",
    description: "Windows 原生桌面工具，執行快速，檔案不離開電腦。"
  },
  ai: {
    icon: "fa-robot",
    color: "#1D4ED8",
    title: "智慧實驗室・AI 輔助工具",
    description: "影像、影音與學習流程的 AI 輔助自動化，以離線優先設計。"
  }
};

/**
 * 本機 file:/// 協定直接雙擊開啟時的內建相容資料（避免瀏覽器本機 CORS 限制導致計數為 0）
 * 在 GitHub Pages 或本機 Web Server 環境下會自動優先 fetch("data/projects.json")
 */
const FALLBACK_PROJECTS = [
    {
      "name": "基地台定位雷達",
      "category": "web",
      "description": "在地圖上快速定位基地台，依時間順序畫出移動軌跡，並支援現地導航。免安裝即開，資料在本機處理。",
      "tags": [
        "HTML5",
        "Leaflet.js",
        "即時定位導航",
        "時序軌跡"
      ],
      "url": "https://lianghao02.github.io/Cell-Tower-Map-Locator/",
      "image": "images/banner_Cell-Tower-Map-Locator.webp",
      "alt": "基地台定位雷達封面",
      "icon": "fa-compass",
      "iconColor": "#0ea5e9",
      "badge": "免安裝網頁",
      "badgeClass": "badge-web",
      "version": "v3.3.1",
      "action": "開啟雷達",
      "featured": true,
      "versionLabel": "線上"
    },
    {
      "name": "車行軌跡手帳",
      "category": "web",
      "description": "本機離線分析車牌辨識報表：24H 跨夜柱狀圖拖曳、同廊道流向粗細軌跡、重複伴隨車組偵測與一鍵匯出 Excel。",
      "tags": [
        "HTML5",
        "Leaflet.js",
        "SheetJS",
        "100% 離線"
      ],
      "url": "https://lianghao02.github.io/LPR-Track-Analyzer/",
      "image": "images/banner_LPR-Track-Analyzer.webp",
      "alt": "車行軌跡手帳封面",
      "icon": "fa-route",
      "iconColor": "#2b4c6f",
      "badge": "免安裝網頁",
      "badgeClass": "badge-web",
      "version": "v1.0.0",
      "action": "開啟手帳",
      "featured": true,
      "versionLabel": "線上"
    },
    {
      "name": "照片清冊工坊",
      "category": "web",
      "description": "把現場照片整理成標準 docx 照片清冊。純前端運作、不含巨集，另有 Tauri 桌面版。",
      "tags": [
        "純前端 SPA",
        "docx.js",
        "Tauri 桌面版",
        "零巨集"
      ],
      "url": "https://lianghao02.github.io/Photo-Report-Generator/",
      "image": "images/banner_Photo-Report-Generator.webp",
      "alt": "照片清冊工坊封面",
      "icon": "fa-scroll",
      "iconColor": "#14b8a6",
      "badge": "免安裝網頁",
      "badgeClass": "badge-web",
      "version": "v2.6.0",
      "action": "開啟工坊",
      "featured": true
    },
    {
      "name": "金融資料轉檔機",
      "category": "web",
      "description": "轉換金融資料並保留前導零不被吞掉。資料只在本機處理，沒有外流風險。",
      "tags": [
        "JavaScript",
        "SheetJS",
        "前導零保護",
        "本機處理"
      ],
      "url": "https://lianghao02.github.io/Financial-Data-Parser/",
      "image": "images/banner_Financial-Data-Parser.webp",
      "alt": "金融資料轉檔機封面",
      "icon": "fa-calculator",
      "iconColor": "#d97706",
      "badge": "免安裝網頁",
      "badgeClass": "badge-web",
      "version": "v1.8.2",
      "action": "開始轉檔",
      "featured": false
    },
    {
      "name": "家庭行事曆",
      "category": "web",
      "description": "卡片式行事曆，配色淡雅，支援離線使用與 Google Apps Script 雲端同步。",
      "tags": [
        "ES2020 JS",
        "離線可用",
        "卡片式介面",
        "GAS 雲端同步"
      ],
      "url": "https://calendar-family-lianghao02.web.app/",
      "image": "images/banner_Calendar-Card-App.webp",
      "alt": "家庭行事曆封面",
      "icon": "fa-calendar-check",
      "iconColor": "#10b981",
      "badge": "免安裝網頁",
      "badgeClass": "badge-web",
      "version": "v1.3.3",
      "action": "開啟行事曆",
      "featured": false
    },
    {
      "name": "武俠打字傳",
      "category": "web",
      "description": "專為臺灣學童設計的國風打字闖關遊戲：六章 30 關、刀槍劍三流派、五行屬性，收錄教育部小字典 4,311 字。",
      "tags": [
        "HTML5 Canvas",
        "六章 30 關",
        "刀槍劍三流派",
        "注音免選字"
      ],
      "url": "https://lianghao02.github.io/16_Wuxia-Typing-Legend/",
      "image": "images/banner_Wuxia-Typing-Legend.webp",
      "alt": "武俠打字傳封面",
      "icon": "fa-feather-pointed",
      "iconColor": "#b45309",
      "badge": "免安裝網頁",
      "badgeClass": "badge-web",
      "version": "v2.2.4",
      "action": "開始闖關",
      "guideUrl": "wuxia_typing.html",
      "guideLabel": "玩法與開發歷程",
      "featured": true,
      "versionLabel": "線上"
    },
    {
      "name": "小股神新聞交易室",
      "category": "web",
      "description": "親子與國小中高年級的存錢、消費與投資模擬遊戲。看新聞判讀行情，支援 5／10 天雙模式與離線 PWA 遊玩。",
      "tags": [
        "TypeScript",
        "Vite PWA",
        "親子理財",
        "離線可玩"
      ],
      "url": "https://lianghao02.github.io/kid-stock-monopoly/",
      "image": "images/banner_kid-stock-monopoly.webp",
      "alt": "小股神新聞交易室封面",
      "icon": "fa-chart-line",
      "iconColor": "#d97706",
      "badge": "免安裝網頁",
      "badgeClass": "badge-web",
      "version": "v0.1.0",
      "action": "開始交易",
      "featured": true,
      "versionLabel": "線上"
    },
    {
      "name": "固定支出管家",
      "category": "web",
      "description": "管理每月固定支出，明細一目了然。原生網頁搭配 Firebase 雙向同步。",
      "tags": [
        "原生 Web",
        "Firebase 同步",
        "月支出明細",
        "訂閱管理"
      ],
      "url": "https://subscription-ledger-f77fd.web.app",
      "image": "images/banner_Subscription-Manager.webp",
      "alt": "固定支出管家封面",
      "icon": "fa-coins",
      "iconColor": "#f59e0b",
      "badge": "免安裝網頁",
      "badgeClass": "badge-web",
      "version": "v1.2.3",
      "action": "查看帳本",
      "featured": false
    },
    {
      "name": "精油調配工坊",
      "category": "web",
      "description": "精油配方調製與成本利潤雙模式試算，手機採雙欄工作區，可透過 Google Sheets 家庭共用。",
      "tags": [
        "GAS Web App",
        "Google Sheets",
        "配方試算",
        "手機雙欄"
      ],
      "url": "https://lianghao02.github.io/AromaCraft-Studio/",
      "image": "images/banner_AromaCraft-Studio.webp",
      "alt": "精油調配工坊封面",
      "icon": "fa-spa",
      "iconColor": "#84cc16",
      "badge": "免安裝網頁",
      "badgeClass": "badge-web",
      "version": "v1.8.4",
      "action": "開始調配",
      "featured": false,
      "versionLabel": "線上"
    },
    {
      "name": "每日冰飲配比手帳",
      "category": "web",
      "description": "手機專用無加糖冰飲離線速查工具：依預計泡量一屏比較奶咖、奶茶、鴛鴦與純牛奶，支援熱萃急冷與 900 ml 搖搖杯防溢校核。",
      "tags": [
        "離線 PWA",
        "防溢校核",
        "熱萃急冷",
        "手機手帳"
      ],
      "url": "https://lianghao02.github.io/Daily-Drink-Calculator/",
      "image": "images/banner_Daily-Drink-Calculator.webp",
      "alt": "每日冰飲配比手帳封面",
      "icon": "fa-mug-hot",
      "iconColor": "#8c4a27",
      "badge": "免安裝網頁",
      "badgeClass": "badge-web",
      "version": "v1.0.2",
      "action": "開啟手帳",
      "featured": false,
      "versionLabel": "線上"
    },
    {
      "name": "本機便箋手帳",
      "category": "web",
      "description": "100% 本機離線 Google Keep 風格圖文便箋：支援剪貼簿貼圖、縮圖網格與雙層旋轉燈箱、待辦清單、垃圾桶復原、ZIP 備份與單張轉傳 Telegram。",
      "tags": [
        "離線 PWA",
        "圖文燈箱",
        "待辦清單",
        "ZIP 備份"
      ],
      "url": "https://lianghao02.github.io/Local-Keep-Notes/",
      "image": "images/banner_Local-Keep-Notes.webp",
      "alt": "本機便箋手帳封面",
      "icon": "fa-note-sticky",
      "iconColor": "#b45309",
      "badge": "免安裝網頁",
      "badgeClass": "badge-web",
      "version": "v1.0.0",
      "action": "開啟手帳",
      "featured": true,
      "versionLabel": "線上"
    },
    {
      "name": "手機轉檔與錄影截圖",
      "category": "native",
      "description": "Windows 原生 C# .NET 8 影像鑑識工具，支援 iPhone 4K 60fps 與 HEIC 高速並行轉檔，細節銳化清楚。",
      "tags": [
        "C# 12 (.NET 8)",
        "WPF",
        "4K 銳化",
        "多核並行"
      ],
      "url": "https://github.com/lianghao02/Police-Image-Toolkit",
      "image": "images/banner_Police-Image-Toolkit.webp",
      "alt": "手機轉檔與錄影截圖封面",
      "icon": "fa-eye",
      "iconColor": "#6366f1",
      "badge": "Windows 桌面",
      "badgeClass": "badge-native",
      "version": "v11.7.0",
      "action": "開啟工具",
      "featured": true
    },
    {
      "name": "PDF 轉檔與合併工具",
      "category": "native",
      "description": "掌握各式文件尺寸與排版，以 WinRT 縮圖與 STA 隔離完成轉檔，快速把文件合成 PDF。",
      "tags": [
        "C# 12 (.NET 8)",
        "WinRT 縮圖",
        "STA 隔離",
        "文件轉 PDF"
      ],
      "url": "https://github.com/lianghao02/PaperSwitch",
      "image": "images/banner_PaperSwitch.webp",
      "alt": "PDF 轉檔與合併工具封面",
      "icon": "fa-book-bookmark",
      "iconColor": "#ef4444",
      "badge": "Windows 桌面",
      "badgeClass": "badge-native",
      "version": "v4.8.1",
      "action": "開始轉檔",
      "featured": true,
      "versionLabel": "下載"
    },
    {
      "name": "桌面分區收納格",
      "category": "native",
      "description": "在桌面規劃分區面板，圖示自動歸位、智慧吸附，多組版面一鍵切換，免安裝可隨身攜帶。",
      "tags": [
        "C# (.NET 8)",
        "WPF",
        "智慧吸附",
        "免安裝"
      ],
      "url": "https://github.com/lianghao02/DesktopFramesPlus",
      "image": "images/banner_DesktopFramesPlus.webp",
      "alt": "桌面分區收納格封面",
      "icon": "fa-cubes-stacked",
      "iconColor": "#3b82f6",
      "badge": "Windows 桌面",
      "badgeClass": "badge-native",
      "version": "v2.11.2",
      "action": "整理桌面",
      "featured": true
    },
    {
      "name": "相簿整理收納盒",
      "category": "native",
      "description": "把 Google 相簿匯出的檔案按拍攝年月整理。純本機無損複製，並提供清冊審查對帳與時間回溯。",
      "tags": [
        "Python 3.13",
        "PySide6",
        "本機無損複製",
        "年月歸檔"
      ],
      "url": "https://github.com/lianghao02/14_Google-Photos-Takeout-Organizer",
      "image": "images/banner_Google-Photos-Takeout-Organizer.webp",
      "alt": "相簿整理收納盒封面",
      "icon": "fa-cloud-arrow-down",
      "iconColor": "#38bdf8",
      "badge": "Windows 桌面",
      "badgeClass": "badge-native",
      "version": "v1.4.0",
      "action": "整理相簿",
      "featured": true,
      "guideUrl": "colab.html",
      "guideLabel": "🎮 雲端工具箱"
    },
    {
      "name": "影片快篩偵測站",
      "category": "ai",
      "description": "Python 影片快速篩選工具，整合 YOLO 目標偵測與 PyAV 影音解碼，快速找出關鍵畫面。",
      "tags": [
        "Python 3.13",
        "PyAV",
        "YOLO",
        "快速篩選"
      ],
      "url": "https://github.com/lianghao02/AG-MONITOR-Smart-Video-Screening",
      "image": "images/banner_AG-Monitor-Forensics.webp",
      "alt": "影片快篩偵測站封面",
      "icon": "fa-crosshairs",
      "iconColor": "#0f766e",
      "badge": "AI 智慧",
      "badgeClass": "badge-ai",
      "version": "v4.0.2",
      "action": "開始快篩",
      "featured": true
    },
    {
      "name": "研習自動化機器人",
      "category": "ai",
      "description": "研習課程自動化：人機協作作答、ddddocr 驗證碼辨識與剪貼簿智慧解析，減少重複操作。",
      "tags": [
        "Python 3.13",
        "Selenium",
        "PySide6",
        "ddddocr"
      ],
      "url": "https://github.com/lianghao02/auto-learning-bot",
      "image": "images/banner_auto-learning-bot.webp",
      "alt": "研習自動化機器人封面",
      "icon": "fa-gears",
      "iconColor": "#8b5cf6",
      "badge": "AI 智慧",
      "badgeClass": "badge-ai",
      "version": "V2.3.0",
      "action": "啟動機器人",
      "featured": false
    },
    {
      "name": "影音人臉打碼工具",
      "category": "ai",
      "description": "對影音自動遮蔽人臉並標記語音區段：YuNet AI 追蹤、關鍵影格平滑補間、純聲學 VAD，100% 離線運轉。",
      "tags": [
        "PySide6",
        "YuNet 追蹤",
        "VAD 語音標記",
        "100% 離線"
      ],
      "url": "https://github.com/lianghao02/ClipMask-AI",
      "image": "images/banner_ClipMask-AI.webp",
      "alt": "影音人臉打碼工具封面",
      "icon": "fa-mask-face",
      "iconColor": "#5f8768",
      "badge": "AI 智慧",
      "badgeClass": "badge-ai",
      "version": "v1.3.0",
      "action": "開始打碼",
      "featured": false
    }
  ];

let allProjects = [];
let currentCategory = "all";
let searchQuery = "";

const SVG_NS = "http://www.w3.org/2000/svg";

// 離線內聯 SVG 圖示表（對應 data/projects.json 與介面所用之 fa-* 名稱）
const ICON_PATHS = {
  "fa-globe": '<circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3a14.5 14.5 0 0 0 0 18M12 3a14.5 14.5 0 0 1 0 18"/>',
  "fa-computer": '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  "fa-robot": '<rect x="4" y="8" width="16" height="11" rx="2"/><path d="M12 4v4M9 13h.01M15 13h.01M9 16h6"/>',
  "fa-compass": '<circle cx="12" cy="12" r="9"/><polygon points="16.2 7.8 14.1 14.1 7.8 16.2 9.9 9.9 16.2 7.8"/>',
  "fa-route": '<circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="5" r="2.5"/><path d="M8.5 19H14a3 3 0 0 0 0-6h-4a3 3 0 0 1 0-6h5.5"/>',
  "fa-scroll": '<path d="M8 4h11a2 2 0 0 1 2 2v2h-3V6"/><path d="M18 6v11a3 3 0 0 1-3 3H6a2 2 0 0 1-2-2v-2h11v2"/><path d="M8 4a2 2 0 0 0-2 2v10M10 9h5M10 13h4"/>',
  "fa-calculator": '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>',
  "fa-calendar-check": '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M9 15l2 2 4-4"/>',
  "fa-feather-pointed": '<path d="M20.2 3.8a5.5 5.5 0 0 0-7.8 0L4 12.2V20h7.8l8.4-8.4a5.5 5.5 0 0 0 0-7.8Z"/><path d="M16 8 3 21M17.5 15H9"/>',
  "fa-chart-line": '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 6-6"/>',
  "fa-coins": '<ellipse cx="9.5" cy="7" rx="5.5" ry="2.5"/><path d="M4 7v5c0 1.4 2.5 2.5 5.5 2.5S15 13.4 15 12V7"/><path d="M4 12v5c0 1.4 2.5 2.5 5.5 2.5s5.5-1.1 5.5-2.5v-5"/><path d="M15 9.8c2.8.3 5 1.3 5 2.5v4.7c0 1.2-2.2 2.2-5 2.5"/>',
  "fa-spa": '<path d="M12 3c2.5 3.5 4 6.5 4 9.5a4 4 0 0 1-8 0C8 9.5 9.5 6.5 12 3Z"/><path d="M5 12c2.5.5 4.8 2 6.2 4.5-3.2.5-5.8-.7-7.2-3.5 0 0 .5-.8 1-1Z"/><path d="M19 12c-2.5.5-4.8 2-6.2 4.5 3.2.5 5.8-.7 7.2-3.5 0 0-.5-.8-1-1Z"/>',
  "fa-mug-hot": '<path d="M4 10h12v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-6Z"/><path d="M16 11h2a2.5 2.5 0 0 1 0 5h-2M7 6c0-1 .8-1.5.8-2.5M11 6c0-1 .8-1.5.8-2.5"/>',
  "fa-note-sticky": '<path d="M5 3h14a2 2 0 0 1 2 2v9l-7 7H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M14 21v-5a2 2 0 0 1 2-2h5"/>',
  "fa-eye": '<path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12Z"/><circle cx="12" cy="12" r="2.8"/>',
  "fa-book-bookmark": '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v18H6.5A2.5 2.5 0 0 1 4 18.5v-13Z"/><path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H19"/><path d="M12 3v7l2-1.5L16 10V3"/>',
  "fa-cubes-stacked": '<path d="M12 3 7 5.8v5.4L12 14l5-2.8V5.8L12 3Z"/><path d="M7 11.2 2 14v5.2L7 22l5-2.8"/><path d="M17 11.2 22 14v5.2L17 22l-5-2.8"/>',
  "fa-cloud-arrow-down": '<path d="M18 16.5a4 4 0 0 0 .5-7.9A5.5 5.5 0 0 0 7.7 7.4 4.5 4.5 0 0 0 6 16.2"/><path d="M12 12v8m-3-3 3 3 3-3"/>',
  "fa-crosshairs": '<circle cx="12" cy="12" r="7"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/><circle cx="12" cy="12" r="1.5"/>',
  "fa-gears": '<circle cx="9.5" cy="12" r="3"/><path d="M9.5 6.5V5m0 14v-1.5M4 12h1.5m9 0H16M5.6 8.1l1.1 1.1m5.6 5.6 1.1 1.1m0-7.8-1.1 1.1m-5.6 5.6-1.1 1.1"/><circle cx="17.5" cy="16.5" r="2"/><path d="M17.5 13v-1m0 9v-1M14 16.5h-1m9 0h-1"/>',
  "fa-mask-face": '<rect x="5" y="7" width="14" height="10" rx="4"/><path d="M5 10H3.5a2 2 0 0 0 0 4H5M19 10h1.5a2 2 0 0 1 0 4H19M9 11h6M9.5 14h5"/>',
  "fa-star": '<polygon points="12 2.5 14.9 8.4 21.4 9.3 16.7 13.9 17.8 20.4 12 17.3 6.2 20.4 7.3 13.9 2.6 9.3 9.1 8.4 12 2.5" fill="currentColor" stroke="none"/>',
  "fa-book-open": '<path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H10a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4.5A2.5 2.5 0 0 0 2 19.5v-14Z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H14a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h5.5a2.5 2.5 0 0 1 2.5 2.5v-14Z"/>',
  "fa-arrow-right": '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  "fa-folder-open": '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v2H7.5a2 2 0 0 0-1.9 1.4L3 19V7Z"/><path d="M5.6 12.4A2 2 0 0 1 7.5 11H21l-2.2 6.6A2 2 0 0 1 16.9 19H3l2.6-6.6Z"/>'
};

function createSvgIcon(iconName, extraClass = "") {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("class", extraClass ? `icon ${extraClass}` : "icon");
  svg.innerHTML = ICON_PATHS[iconName] || ICON_PATHS["fa-compass"];
  return svg;
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function applyFallbackTile(banner, project, category) {
  if (banner.classList.contains("is-tile")) return;
  const ink = project.iconColor || category?.color || "#334155";
  banner.style.setProperty("--tile-bg", `color-mix(in srgb, ${ink} 20%, #FFFFFF)`);
  banner.style.setProperty("--tile-ink", ink);
  banner.classList.add("is-tile");
  const emblem = element("span", "tile-emblem");
  emblem.setAttribute("aria-hidden", "true");
  emblem.append(createSvgIcon(project.icon));
  banner.append(emblem);
}

function createCard(project) {
  const card = element("article", `card${project.featured ? " is-featured" : ""}`);

  // Banner 容器
  const banner = element("div", "card-banner");

  // 精選作品星標徽章
  if (project.featured) {
    const featuredBadge = element("span", "featured-badge");
    featuredBadge.append(createSvgIcon("fa-star"), " 精選");
    banner.append(featuredBadge);
  }

  // 專案封面：各專案獨立情境插畫，載入失敗或離線時無縫降級為內建備援 tile。
  const category = categories[project.category];
  if (USE_ARTWORK && project.image) {
    const image = document.createElement("img");
    image.src = project.image;
    image.alt = project.alt || project.name;
    image.loading = "lazy";
    image.decoding = "async";
    image.width = 1200;
    image.height = 400;
    image.addEventListener("error", () => {
      image.remove();
      applyFallbackTile(banner, project, category);
    }, { once: true });
    banner.append(image);
  } else {
    applyFallbackTile(banner, project, category);
  }

  // 卡片主體
  const body = element("div", "card-body");

  // Meta 資訊（分類膠囊 + 可選版本/狀態標記）
  const meta = element("div", "card-meta");
  const badgeSubtle = element("span", `badge-subtle badge-${project.category}`, project.badge);
  meta.append(badgeSubtle);

  if (project.version && typeof project.version === "string" && project.version.trim()) {
    const label = project.versionLabel ? `${project.versionLabel} ` : "";
    const versionTag = element("span", "version-tag", `${label}${project.version.trim()}`);
    meta.append(versionTag);
  }

  // 專案標題（含合規主連結，透過 ::after 延伸覆蓋整張卡片）
  const title = element("h3", "card-title");
  const primaryLink = element("a", "card-title-link");
  primaryLink.href = project.url;
  primaryLink.target = "_blank";
  primaryLink.rel = "noopener noreferrer";
  primaryLink.setAttribute("aria-label", `${project.name}：${project.action}`);

  const icon = createSvgIcon(project.icon, "card-title-icon");
  icon.style.color = project.iconColor || categories[project.category]?.color || "#526f94";
  primaryLink.append(icon, document.createTextNode(project.name));
  title.append(primaryLink);

  // 專案描述
  const desc = element("p", "card-desc", project.description);

  // 技術標籤庫（獨立原生按鈕，支援點擊即時過濾與鍵盤操作）
  const tags = element("div", "tags");
  if (Array.isArray(project.tags)) {
    const activeQuery = searchQuery.trim().toLowerCase();
    project.tags.forEach((tag) => {
      const isTagActive = activeQuery && activeQuery === tag.toLowerCase();
      const tagEl = element("button", `tag${isTagActive ? " is-active" : ""}`, tag);
      tagEl.type = "button";
      tagEl.setAttribute("aria-pressed", isTagActive ? "true" : "false");
      tagEl.title = isTagActive ? `取消「${tag}」篩選` : `點擊篩選「${tag}」相關工具`;
      tagEl.addEventListener("click", () => {
        const searchInput = document.getElementById("project-search");
        if (searchQuery.trim().toLowerCase() === tag.toLowerCase()) {
          searchQuery = "";
        } else {
          searchQuery = tag;
        }
        if (searchInput) searchInput.value = searchQuery;
        applyFilter();
      });
      tags.append(tagEl);
    });
  }

  // 卡片底部（行動指引 + 可選說明頁連結 + 視覺行動膠囊）
  const footer = element("div", "card-footer");
  const footerLeft = element("div", "card-footer-left");
  const actionHint = element("span", "action-hint", project.url.includes("github.io") ? "免安裝" : "開源專案");
  footerLeft.append(actionHint);
  if (project.guideUrl && typeof project.guideUrl === "string" && project.guideUrl.trim()) {
    const guideLink = element("a", "guide-btn");
    guideLink.href = project.guideUrl;
    guideLink.append(createSvgIcon("fa-book-open"), ` ${project.guideLabel || "專案說明"}`);
    footerLeft.append(guideLink);
  }
  const actionBtn = element("span", "action-btn", `${project.action} `);
  actionBtn.setAttribute("aria-hidden", "true");
  actionBtn.append(createSvgIcon("fa-arrow-right"));
  footer.append(footerLeft, actionBtn);

  body.append(meta, title, desc, tags, footer);
  card.append(banner, body);
  return card;
}

function updateCategoryCounts() {
  const counts = { all: allProjects.length, web: 0, native: 0, ai: 0 };
  allProjects.forEach((p) => {
    if (counts[p.category] !== undefined) counts[p.category]++;
  });

  document.getElementById("count-all").textContent = String(counts.all);
  document.getElementById("count-web").textContent = String(counts.web);
  document.getElementById("count-native").textContent = String(counts.native);
  document.getElementById("count-ai").textContent = String(counts.ai);
  document.getElementById("total-projects-stat").textContent = `${counts.all}+`;
  document.getElementById("project-count").textContent = String(counts.all);
}

function renderEmptyState(query) {
  const container = document.getElementById("projects");
  const empty = element("div", "empty-state");
  const icon = element("div", "empty-icon");
  icon.append(createSvgIcon("fa-folder-open"));

  const title = element("h3", "empty-title", "未找到符合的專案作品");
  const desc = element(
    "p",
    "empty-desc",
    query ? `沒有找到包含「${query}」的作品，請嘗試其他關鍵字或切換分類。` : "目前此分類下暫無公開作品。"
  );

  const resetBtn = element("button", "reset-btn", "清除搜尋條件");
  resetBtn.type = "button";
  resetBtn.addEventListener("click", () => {
    const input = document.getElementById("project-search");
    if (input) input.value = "";
    searchQuery = "";
    currentCategory = "all";
    updateActiveTab();
    applyFilter();
  });

  empty.append(icon, title, desc, resetBtn);
  container.replaceChildren(empty);
}

function applyFilter() {
  const container = document.getElementById("projects");
  const query = searchQuery.trim().toLowerCase();

  // 雙重過濾：類別 + 關鍵字（比對名稱、描述、tags）
  const filtered = allProjects.filter((project) => {
    const matchesCategory = currentCategory === "all" || project.category === currentCategory;
    if (!matchesCategory) return false;

    if (!query) return true;
    const inName = project.name.toLowerCase().includes(query);
    const inDesc = project.description.toLowerCase().includes(query);
    const inTags = Array.isArray(project.tags) && project.tags.some((t) => t.toLowerCase().includes(query));
    return inName || inDesc || inTags;
  });

  if (!filtered.length) {
    renderEmptyState(query);
    return;
  }

  const fragment = document.createDocumentFragment();

  if (currentCategory === "all" && !query) {
    // 預設全覽模式：依類別分組展示
    Object.entries(categories).forEach(([key, category]) => {
      const items = filtered.filter((p) => p.category === key);
      if (!items.length) return;

      const section = document.createElement("section");
      section.className = "category-section";
      section.id = `section-${key}`;

      const header = element("div", "section-header");
      const info = element("div", "section-info");
      const title = element("h2", "section-title");
      const icon = createSvgIcon(category.icon);
      icon.style.color = category.color;
      title.append(icon, ` ${category.title}`);
      info.append(title, element("p", "section-desc", category.description));

      const countBadge = element("span", "section-count-badge", `${items.length} 個作品`);
      header.append(info, countBadge);

      const grid = element("div", "grid");
      items.forEach((p) => grid.append(createCard(p)));

      section.append(header, grid);
      fragment.append(section);
    });
  } else {
    // 搜尋或特定類別篩選模式：平鋪流暢展示
    const section = document.createElement("section");
    section.className = "category-section";

    const header = element("div", "section-header");
    const info = element("div", "section-info");
    const title = element("h2", "section-title");

    let headerTitle = "篩選結果";
    if (currentCategory !== "all" && categories[currentCategory]) {
      headerTitle = categories[currentCategory].title;
    }
    title.textContent = headerTitle;

    const descText = query ? `搜尋「${query}」共找到 ${filtered.length} 個符合的作品` : categories[currentCategory]?.description || "";
    info.append(title, element("p", "section-desc", descText));

    const countBadge = element("span", "section-count-badge", `${filtered.length} 個作品`);
    header.append(info, countBadge);

    const grid = element("div", "grid");
    filtered.forEach((p) => grid.append(createCard(p)));

    section.append(header, grid);
    fragment.append(section);
  }

  container.replaceChildren(fragment);
}

function updateActiveTab() {
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    const isTarget = btn.dataset.category === currentCategory;
    btn.classList.toggle("active", isTarget);
    btn.setAttribute("aria-selected", isTarget ? "true" : "false");
  });
}

function setupControls() {
  // 分類標籤切換
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentCategory = btn.dataset.category || "all";
      updateActiveTab();
      applyFilter();
    });
  });

  // 搜尋框輸入
  const searchInput = document.getElementById("project-search");
  const clearBtn = document.getElementById("search-clear");

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      applyFilter();
    });

    // 支援快捷鍵 '/' 或 'Ctrl+K' 快速聚焦搜尋，'Escape' 一鍵重置
    window.addEventListener("keydown", (e) => {
      if ((e.key === "/" && document.activeElement !== searchInput) || (e.ctrlKey && e.key.toLowerCase() === "k")) {
        e.preventDefault();
        searchInput.focus();
      } else if (e.key === "Escape" && (searchQuery || currentCategory !== "all")) {
        searchInput.value = "";
        searchQuery = "";
        currentCategory = "all";
        updateActiveTab();
        applyFilter();
        searchInput.blur();
      }
    });
  }

  if (clearBtn && searchInput) {
    clearBtn.addEventListener("click", () => {
      searchInput.value = "";
      searchQuery = "";
      applyFilter();
      searchInput.focus();
    });
  }

  // 暴露給外部（如 Footer 連結）呼叫
  window.filterByCategory = (categoryKey) => {
    currentCategory = categoryKey;
    updateActiveTab();
    applyFilter();
    const projectsEl = document.getElementById("projects");
    if (projectsEl) projectsEl.scrollIntoView({ behavior: "smooth" });
  };
}

async function initialize() {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  setupControls();

  let loadedProjects = null;

  // 若不是本機 file:// 協定，優先透過 fetch 取得最新動態 json
  if (window.location.protocol !== "file:") {
    try {
      const response = await fetch("data/projects.json");
      if (response.ok) {
        loadedProjects = await response.json();
      }
    } catch (error) {
      console.warn("Fetch failed, falling back to embedded data", error);
    }
  }

  // 若在 file:// 下（被瀏覽器安全限制）或 fetch 失敗，使用內建備援資料
  allProjects = loadedProjects && loadedProjects.length ? loadedProjects : FALLBACK_PROJECTS;
  updateCategoryCounts();
  applyFilter();
}

initialize();

