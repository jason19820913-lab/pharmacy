// 金鶯診所 領藥順序看板 — 共用設定
// Apps Script 部署完成後，把網址貼在這裡（13 個院區網頁共用這一個檔）
var QUEUE_API = 'https://script.google.com/macros/s/AKfycbz7yxOmWnRtogjeWa8nxZuph2KgydufEZLfkHFO8ssooovLY7si2Yg_ydWqSvO3cZgtnQ/exec';

// 擇木良食 YouTube 播放清單（留空字串 '' 即隱藏影片區）
// Shorts 專屬清單：UUSHDGBSNaUVSrb8V4Zb3Mjsug（直式）
// 全部影片清單：  UUDGBSNaUVSrb8V4Zb3Mjsug（橫式）
var YT_PLAYLIST = 'UUSHDGBSNaUVSrb8V4Zb3Mjsug';
// 直式影片模式（Shorts 用 true；一般 16:9 影片用 false）
var YT_VERTICAL = true;

// 影片下方宣傳圖（圖片檔上傳到 repo 的 promo 資料夾後填入路徑；
// 多張每 10 秒自動輪播；空陣列 [] 即隱藏。建議橫式圖，寬高比約 4:3~16:9）
var PROMO_IMAGES = [];
// 範例：
// var PROMO_IMAGES = ['promo/sgf-banner.jpg', 'promo/clinic-news.png'];
