// 溯源水族網站設定
// 網站上你會想自己改的東西都在這個檔案。改完存檔、上傳到 GitHub，大約 1 分鐘後生效。
// 規則：文字前後要有英文雙引號 " "，每一項後面要有逗號。不想改的項目維持原樣就好。

window.SUYUAN_CONFIG = {

  // ===== 一、上線設定（照架設步驟填一次就好）=====

  // Firebase 設定：把 Firebase 給你的 firebaseConfig 大括號整段貼過來取代 null，例如：
  //   firebase: { apiKey: "AIza...", authDomain: "xxx.firebaseapp.com", projectId: "xxx", appId: "1:123:web:abc" },
  firebase: firebaseConfig = {
  apiKey: "AIzaSyCGsA5oOGTHQT6t4DCZ3crBcAtREzy8wuw",
  authDomain: "suyuan-fef0c.firebaseapp.com",
  projectId: "suyuan-fef0c",
  storageBucket: "suyuan-fef0c.firebasestorage.app",
  messagingSenderId: "360753661025",
  appId: "1:360753661025:web:567f28528706df59e31620",
  measurementId: "G-P9F1NLS5CP"
},

  // 魚單試算表「發布到網路」的 CSV 網址
  sheetCsv: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQcVR-eGq029NHQR2G8TyIgfPeN6tS1ff74rl1rYl4GZ8_DLRKDgerfLh5b-C8v4CPzE257xqtW5J4_/pub?gid=1427034734&single=true&output=csv",

  // LINE 官方帳號 ID（@ 開頭）
  lineId: "",

  messenger: "https://www.facebook.com/share/18iy4uJ8Ai/?mibextid=wwXIfr",

  // 可以進「店家後台」的 Google 帳號 Email，要跟 Firebase 規則裡寫的一樣
  admins: ["yvan10.aqua@gmail.com"],

  cloudinary: { cloudName: "us5nbwzt", uploadPreset: "zeg6vtkh" },

  // ===== 二、金額規則 =====

  shipFee: 200,         // 活體宅配運費（元）；填 0 就是全面免運
  freeShipping: 5000,   // 滿多少元宅配免運；填 0 代表沒有滿額免運
  vipAmount: 10000,      // 累積消費滿多少元升級 VIP


  // ===== 三、網站文字（空著 "" 就會用網站原本的文字）=====

  text: {
    heroKicker: "Gobies, Hillstream Loaches & More",            // 首頁大標上方的英文小字
    heroTitle:  "專做底棲魚的 網路水族工作室",              // 首頁大標；空一格的地方是手機上換行的位置
    heroText:   "只販售檢疫一個月以上的活體，確認健康穩定才出貨。還沒檢疫完成的魚可以先預訂。",
    shipText:   "每隻魚都經過一個月以上的檢疫、補充營養和馴餌才出貨，恕不接受催出貨。出貨前會用 LINE 確認天氣和到貨時間，活魚用宅配寄送，也可以約時間自取。",
    payText:    "下單後加入 LINE 官方帳號並傳訂單編號。我們確認魚況和出貨日後你再匯款，匯款備註請填訂單編號。",
    arriveText: "收到後先連袋放進缸裡過溫約 30 分鐘，再慢慢過水。在本店買的魚，之後的飼養問題都可以問我們；第一次養的品種，也歡迎先問飼養要點。",
    listNote:   "未特別標註的都是野生魚。魚單上沒有的常見魚種大多也有貨，歡迎私訊詢問預訂。",  // 完整魚單標題下的說明
    footText:   "專做底棲魚的網路水族工作室"                // 頁尾 logo 下的一句話
  },


  // ===== 四、社群連結（填完整網址，https:// 開頭；沒有就空著）=====

  links: {
    facebook:  "https://www.facebook.com/share/1F2W4WeuGr/?mibextid=wwXIfr",
    instagram: "https://www.instagram.com/suyuan.aqua",
    threads:   "https://www.threads.com/@suyuan.aqua"
  }

};
