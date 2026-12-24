/* 信用卡優惠資料。每月更新時只改這個檔案。
   r: 回饋率陣列。CUBE = [Level1, Level2, Level3]；台新 = [未設自動扣繳, 已設自動扣繳]
   m: 指定通路（店名關鍵字）；c: 整個類型都算；any: 不限通路；x: 排除類型；xm: 排除店名
   pay: 可用付款方式（未寫則用卡片預設）；hol: 限假日；cat: 名單店家的預設類型 */
/* 走「小額支付平台」的連鎖手搖、早餐與小吃：台新好饗刷、假日刷與兩張卡的一般消費都不回饋（CUBE 樂饗購照算） */
const SMALL_PAY = ["水巷茶弄", "50嵐", "麻古", "清心福全", "可不可", "迷客夏", "CoCo都可", "茶湯會", "鮮茶道", "大苑子", "得正", "五桐號", "龜記", "珍煮丹", "老賴茶棧", "萬波", "烏弄", "再睡5分鐘", "COMEBUY", "日出茶太", "茶之魔手", "八曜和茶", "鶴茶樓", "先喝道", "一沐日", "大茗", "UG TEA", "黑沃", "%Arabica", "Arabica", "八方雲集", "六扇門"];
window.CARD_DATA = {
  updated: "2026-12-24",
  checkedBy: "Claude（讀取兩家銀行官網）",
  sources: [
    { card: "cube", label: "國泰世華 CUBE 卡權益方案（指定通路）", url: "https://www.cathay-cube.com.tw/cathaybk/personal/product/credit-card/cards/cube-list" },
    { card: "cube", label: "國泰世華 CUBE 卡介紹（權益分級）", url: "https://www.cathay-cube.com.tw/cathaybk/personal/product/credit-card/cards/cube" },
    { card: "ts", label: "台新 Richart 卡（含玫瑰卡切換刷）活動頁", url: "https://mkp.taishinbank.com.tw/s/2025/RichartCard_2025/index.html" },
    { card: "ts", label: "台新 Richart卡（含玫瑰卡切換刷）7+1大刷／Chill刷 公告", url: "https://www.taishinbank.com.tw/TSB/personal/credit/intro/overview/future/ab46dfa7-5d88-11f1-b50f-0050568c09e3" },
    { card: "ts", label: "台新 切換刷 Chill刷 公告（全家Richart卡版）", url: "https://www.taishinbank.com.tw/TSB/personal/credit/intro/overview/future/76b4a49c-a133-11f1-b50f-0050568c09e3" },
    { card: "ts", label: "台新 Richart卡領券加碼（LINE Pay 1.5%）", url: "https://www.taishinbank.com.tw/TSB/personal/credit/intro/overview/future/77509a62-84c5-11f0-b432-0050568c09e3" },
    { card: "ts", label: "台新 權益不回饋項目", url: "https://www.taishinbank.com.tw/TSB/personal/credit/intro/rights/notice/restricteditems/" }
  ],
  upcoming: [
    "2027/1/1 台新 Chill刷 2.0（到 3/31）：新增可不可、一沐日、大茗、路易莎、壽司郎、藏壽司、起家雞、橋村炸雞等 10%，寵物店、HAY、瑪黑家居、眠豆腐、UR LIVING 5%",
    "2027/1/1 台新 Chill刷移除：饗饗、NAGOMI、CAFE ACME、Apple 直營、Studio A、GoPro、淘寶、PUMA、Onitsuka Tiger、HOKA、Salomon（用到 12/31）",
    "2027/1/1 台新 LINE Pay 領券加碼由 1.5% 降為 0.7%（合計 3.0%，每月上限 300 點，到 3/31）；一月券 2026/12/31 10:00 開領，二、三月要各領一次",
    "2027/1/1 台新 保險新戶（2026 年刷台新卡繳保費不超過 1,000 元）首筆保費領券再加 6%，上限 500 點，到 3/31；2026/12/29 10:00 開領",
    "台新 保費分期 12 期 0 利率：2026/12/23 10:00 起可登錄，適用 2027/1/1–6/30 的保費；與一次付清 1.3% 只能擇一，兩個都登錄時以分期優先",
    "2026/12/31 CUBE 慶生月（10–12 月壽星）、JCB冬日遊、童樂匯（2026 版）、樂饗購週四 5% 加碼到期",
    "2027/1/1 CUBE 新權益：集精選移除 7-11、全聯、萬家福、IKEA、TAIL；玩數位移除淘寶；趣旅行移除 Airbnb、Booking.com、iRent、和運、格上，改列國內飯店集團",
    "2027/1/1 CUBE 樂饗購 美食家活動改為 Lv2、Lv3 專屬（單月餐廳滿 1 萬送 5% 券，累積 3 次再享指定餐廳回饋 1,000 點）",
    "2027/1/1 CUBE 童樂匯新增愛心捐款 1%，親子飯店與私校學費名單更新",
    "2027/3/1 CUBE 每月指定消費上限由「信用額度＋50 萬」降為「信用額度＋20 萬」"
  ],
  changelog: [
    { date: "2026-12-24", items: [
      "兩家銀行官網重新查核：CUBE 目前與 2027 新權益、台新 Chill刷 2.0 名單都沒有變動；Chill刷 2027 年確定延到 3/31",
      "更正：台新「好饗刷」不含連鎖速食與走小額支付的連鎖手搖（麥當勞、摩斯、50嵐、麻古、八方雲集等），這些店改推薦 CUBE 樂饗購；一般消費與假日刷也同步改為不回饋",
      "更正：台新「天天刷」現行名單沒有嘟嘟房，已移除；三商美邦保費不回饋",
      "新增：台新 Chill刷到 12/31 也適用茶之魔手、八曜和茶；LINE GO 用 LINE Pay 付也有天天刷 3.3%；好饗刷補上永樂酒店、了了礁溪等 4 家飯店",
      "新增「繳費稅金」類型：水電瓦斯、電信費、稅金、學費、儲值等兩張卡都沒有回饋，會直接寫出來",
      "操作：店名欄加上清除鍵，空白時列出最近查過的店，點一下就能再查（只存在這台裝置）",
      "操作：按鍵盤的「完成」會收起鍵盤並捲到結論",
      "查詢：修正「spa」被當成停車、「apple」被當成 Apple 媒體服務、全聯等店誤提示假日刷；補上小七、旭集、計程車、眼鏡行等常見說法"
    ] },
    { date: "2026-12-23", items: [
      "台新公布 Chill刷 2.0（2027/1/1–3/31），已加入新名單；現行名單用到 12/31",
      "台新 LINE Pay 領券加碼 2027/1/1 起改為 0.7%（合計 3.0%，每月上限 300 點）",
      "CUBE 童樂匯 2027：五感體驗課補上 TutorABC Junior；其餘回饋率、期間、指定通路查核無變動",
      "查詢：到期日改為逐店判斷，下期名單沒有這家或回饋率改變會直接寫出來",
      "查詢：一個月內回饋會變高或變低時，提示可以等或趁現在",
      "更正 12/17 的誤刪：源點＝EVOASIS、華城電能＝EVALUE、Autopass＝車麻吉，CUBE 集精選補回這些名稱",
      "查詢：家樂福改以新名「萬家福」計算（CUBE 集精選 2%、台新 天天刷 3.3%）",
      "查詢：修正台灣中油、漢神、熊貓、五十嵐等店名漏算回饋",
      "查詢：只打「燒肉」「健身」等通稱時，不再套用特定店家的 10%／5%",
      "查詢：可用俗名（小7、遠百、三井、網飛等）、地名（日本、韓國等）與「保費」查詢；台灣的 LOFT、三麗鷗不再誤判為海外"
    ] },
    { date: "2026-12-17", items: [
      "CUBE JCB冬日遊：「日本實體消費 3.5%」更正為限日本指定店家（愛電王、BicCamera、DiverCity、Suica 等），並新增日本機場免稅店 4%、日本 IP 專賣店／人氣愛店／餐廳預約平台 5%、Hotels.com／Expedia 專屬網頁 5%，日系美食 8% 補上「山崎」",
      "CUBE 集精選（2026 下半年與 2027 上半年）：充電站移除源點、華城電能；停車移除 Autopass；2026 版全聯限實體門市、不含大全聯",
      "CUBE 童樂匯 2026：補上親子飯店 5%、嬰幼童品牌官網 10%、指定私校學費 1%",
      "CUBE 童樂匯 2027：補上親子飯店 5%、指定私校學費 1%、愛心捐款 1%",
      "CUBE 樂饗購：補充 2026 美食家 10% 券與 2027 大美食家說明",
      "台新 Pay著刷：加註 LINE Pay 領券再加 1.5%（至 2026/12/31，每月上限 500 點）",
      "台新：YouTube、Spotify、Apple 媒體服務、Google Play 依官網列為不回饋項目",
      "台新 玩旅刷：加註海外 Uber 也適用",
      "資料來源新增台新 Richart卡（含玫瑰卡）7+1大刷公告與領券加碼公告"
    ] },
    { date: "2026-12-15", items: ["初版建立：CUBE 2026 下半年＋2027 上半年權益、台新切換刷 7+1 方案（含 Chill刷 10% 名單）"] }
  ],
  cards: [
    {
      id: "cube", name: "國泰 CUBE 卡", short: "CUBE", unit: "小樹點", rateBy: "level", round: "round",
      general: 0.3, generalX: ["cvs", "fastfood", "bill"], generalXm: ["全聯", "大全聯", ...SMALL_PAY],
      pay: ["card", "intl"],
      switchHow: "CUBE App › 權益方案切換。每日限換 1 次，當天 0 點起的消費都算新方案。",
      levelNote: ["Level 1：持有正卡", "Level 2：用 CUBE App 繳卡費或本行帳戶自動扣繳", "Level 3：國泰世華財富管理貴賓"],
      payNote: "指定通路只認實體卡、Apple Pay／Google Pay／Samsung Pay／Garmin Pay；LINE Pay、街口、全支付等綁卡只有 0.3%（全支付方案除外）。",
      fixed: { name: "固定回饋", from: "2026-08-03", to: "2027-06-30", general: 1.2, overseas: 2.5,
        note: "一般消費 1.2%、海外實體 2.5%。切過去後到期前不能再換其他方案。" },
      plans: [
        { id: "digi", name: "玩數位", from: "2026-01-01", to: "2026-12-31", rules: [
          { label: "AI 工具", r: [2, 3, 3.3], cat: "digital", m: ["ChatGPT", "OpenAI", "Canva", "Claude", "Cursor", "Duolingo", "Gamma", "Gemini", "Notion", "Perplexity", "Speak"] },
          { label: "數位／串流", r: [2, 3, 3.3], cat: "digital", m: ["Apple 媒體服務", "Google Play", "Disney+", "Netflix", "Spotify", "YouTube Premium", "Max", "HBO Max"] },
          { label: "網購平台", r: [2, 3, 3.3], cat: "online", m: ["蝦皮", "momo", "PChome", "小樹購", "酷澎", "Coupang", "淘寶", "天貓"] }
        ] },
        { id: "digi27", name: "玩數位", from: "2027-01-01", to: "2027-06-30", rules: [
          { label: "AI 工具", r: [2, 3, 3.3], cat: "digital", m: ["ChatGPT", "OpenAI", "Canva", "Claude", "Cursor", "Duolingo", "Gamma", "Gemini", "Notion", "Perplexity", "Speak"] },
          { label: "數位／串流", r: [2, 3, 3.3], cat: "digital", m: ["Apple 媒體服務", "Google Play", "Disney+", "Netflix", "Spotify", "YouTube Premium", "HBO Max"] },
          { label: "網購平台", r: [2, 3, 3.3], cat: "online", m: ["蝦皮", "momo", "PChome", "小樹購", "酷澎", "Coupang"] }
        ] },
        { id: "food", name: "樂饗購", from: "2026-01-01", to: "2026-12-31",
          tip: "樂饗購餐飲加碼：週四外出用餐單筆滿 NT$2,000，先在 CUBE App 領券再加 5%（至 2026/12/31）；美食家單月餐廳滿 NT$20,000 可領指定餐廳 10% 券（累積期已於 11/30 結束）。",
          rules: [
          { label: "國內餐飲（含小額支付餐廳，不含餐券）", r: [2, 3, 3.3], c: ["food", "drink", "fastfood"], cat: "fastfood", m: ["麥當勞"] },
          { label: "外送平台", r: [2, 3, 3.3], cat: "delivery", m: ["Uber Eats", "foodpanda"] },
          { label: "國內指定百貨（不含店中櫃）", r: [2, 3, 3.3], cat: "dept", m: ["遠東SOGO", "SOGO", "Garden City", "新光三越", "遠東百貨", "台北101", "BELLAVITA", "微風", "統一時代", "誠品生活", "ATT 4 FUN", "京站", "美麗華", "NOKE", "大葉高島屋", "LaLaport", "宏匯廣場", "台茂", "大江", "遠東巨城", "Big City", "中友百貨", "廣三SOGO", "南紡購物中心", "耐斯廣場", "夢時代", "漢神百貨", "漢神巨蛋", "新月廣場", "CITYLINK", "秀泰生活", "環球購物中心", "太平洋百貨", "華泰名品城", "SKM Park", "MITSUI OUTLET"] },
          { label: "國內藥妝", r: [2, 3, 3.3], cat: "drug", m: ["康是美", "屈臣氏"] }
        ] },
        { id: "food27", name: "樂饗購", from: "2027-01-01", to: "2027-06-30",
          tip: "Lv2／Lv3 美食家：單月國內餐廳滿 NT$10,000 可領 5% 餐廳券；累積達成 3 次後，指定 20 家餐廳單筆滿 NT$5,000 再回饋 1,000 點（2027 全年）。",
          rules: [
          { label: "國內餐飲（含小額支付餐廳，不含餐券）", r: [2, 3, 3.3], c: ["food", "drink", "fastfood"], cat: "fastfood", m: ["麥當勞"] },
          { label: "外送平台", r: [2, 3, 3.3], cat: "delivery", m: ["Uber Eats", "foodpanda"] },
          { label: "國內指定百貨（不含店中櫃）", r: [2, 3, 3.3], cat: "dept", m: ["遠東SOGO", "SOGO", "Garden City", "新光三越", "遠東百貨", "台北101", "BELLAVITA", "微風", "統一時代", "誠品生活", "ATT 4 FUN", "京站", "美麗華", "NOKE", "大葉高島屋", "LaLaport", "宏匯廣場", "台茂", "大江", "遠東巨城", "Big City", "中友百貨", "廣三SOGO", "南紡購物中心", "耐斯廣場", "夢時代", "漢神百貨", "漢神巨蛋", "新月廣場", "CITYLINK", "秀泰生活", "環球購物中心", "太平洋百貨", "華泰名品城", "SKM Park", "MITSUI OUTLET"] },
          { label: "國內藥妝", r: [2, 3, 3.3], cat: "drug", m: ["康是美", "屈臣氏"] }
        ] },
        { id: "trip", name: "趣旅行", from: "2026-01-01", to: "2026-12-31", rules: [
          { label: "海外實體消費", r: [2, 3, 3.3], c: ["overseas"] },
          { label: "日本指定樂園", r: [2, 3, 3.3], cat: "travel", m: ["東京迪士尼", "哈利波特影城", "環球影城", "USJ"] },
          { label: "國內外交通", r: [2, 3, 3.3], cat: "transport", m: ["Suica", "PASMO", "ICOCA", "Uber", "Grab", "台灣高鐵", "高鐵", "yoxi", "台灣大車隊", "iRent", "和運租車", "格上租車"] },
          { label: "指定航空（官網／臨櫃／App）", r: [2, 3, 3.3], cat: "travel", m: ["中華航空", "華航", "長榮航空", "星宇航空", "台灣虎航", "國泰航空", "樂桃", "阿聯酋", "酷航", "捷星", "日本航空", "全日空", "ANA", "亞洲航空", "聯合航空", "新加坡航空", "越捷", "大韓航空", "達美航空", "土耳其航空", "卡達航空", "法國航空"] },
          { label: "指定飯店", r: [2, 3, 3.3], cat: "travel", m: ["星野", "迪士尼飯店", "東橫INN"] },
          { label: "旅遊／訂房平台", r: [2, 3, 3.3], cat: "travel", m: ["KKday", "Klook", "Agoda", "Airbnb", "Booking.com", "Trip.com", "ezTravel", "易遊網"] },
          { label: "指定旅行社（直營）", r: [2, 3, 3.3], cat: "travel", m: ["雄獅", "可樂旅遊", "東南旅遊", "五福旅遊", "燦星", "山富", "長汎", "鳳凰旅行社", "易飛網", "Ezfly", "理想旅遊", "永利旅行社", "三賀旅行社"] }
        ] },
        { id: "trip27", name: "趣旅行", from: "2027-01-01", to: "2027-06-30", rules: [
          { label: "海外實體消費", r: [2, 3, 3.3], c: ["overseas"] },
          { label: "日本指定樂園", r: [2, 3, 3.3], cat: "travel", m: ["東京迪士尼", "哈利波特影城", "環球影城", "USJ"] },
          { label: "國內外交通", r: [2, 3, 3.3], cat: "transport", m: ["Suica", "PASMO", "ICOCA", "Uber", "Grab", "台灣高鐵", "高鐵", "yoxi", "台灣大車隊"] },
          { label: "指定航空（官網／臨櫃／App）", r: [2, 3, 3.3], cat: "travel", m: ["中華航空", "華航", "長榮航空", "星宇航空", "台灣虎航", "國泰航空", "樂桃", "阿聯酋", "酷航", "捷星", "日本航空", "全日空", "ANA", "亞洲航空", "聯合航空", "新加坡航空", "越捷", "大韓航空", "達美航空", "土耳其航空", "卡達航空", "法國航空"] },
          { label: "國內飯店集團（臨櫃／官網）", r: [2, 3, 3.3], cat: "travel", m: ["國泰飯店", "萬豪", "晶華", "洲際", "寒舍", "雲朗", "煙波", "長榮酒店", "老爺酒店", "虹夕諾雅"] },
          { label: "海外飯店", r: [2, 3, 3.3], cat: "travel", m: ["星野", "迪士尼飯店", "東橫INN"] },
          { label: "旅遊／訂房平台", r: [2, 3, 3.3], cat: "travel", m: ["KKday", "Klook", "Agoda", "Trip.com", "ezTravel", "易遊網"] },
          { label: "指定旅行社（直營）", r: [2, 3, 3.3], cat: "travel", m: ["雄獅", "可樂旅遊", "東南旅遊", "五福旅遊", "山富", "鳳凰旅行社", "易飛網", "Ezfly", "永利旅行社", "三賀旅行社"] }
        ] },
        { id: "pick", name: "集精選", from: "2026-01-01", to: "2026-12-31", rules: [
          { label: "充電站", r: [2, 2, 2], cat: "fuel", m: ["U-POWER", "EVOASIS", "源點", "EVALUE", "華城電能", "TAIL", "iCharging"] },
          { label: "停車", r: [2, 2, 2], cat: "fuel", m: ["車麻吉", "Autopass", "uTagGo"] },
          { label: "量販超市", r: [2, 2, 2], cat: "market", m: ["萬家福", "樂家康", "LOPIA", "全聯"], xm: ["大全聯"], note: "全聯限實體門市，不含大全聯" },
          { label: "台灣中油直營站", r: [2, 2, 2], cat: "fuel", m: ["台灣中油", "中油"] },
          { label: "超商實體門市", r: [2, 2, 2], cat: "cvs", m: ["7-ELEVEN", "7-11", "統一超商", "全家"] },
          { label: "IKEA", r: [2, 2, 2], cat: "home", m: ["IKEA"] }
        ] },
        { id: "pick27", name: "集精選", from: "2027-01-01", to: "2027-06-30", rules: [
          { label: "充電站", r: [2, 2, 2], cat: "fuel", m: ["U-POWER", "EVOASIS", "源點", "EVALUE", "華城電能", "iCharging"] },
          { label: "停車", r: [2, 2, 2], cat: "fuel", m: ["車麻吉", "Autopass", "uTagGo"] },
          { label: "超市", r: [2, 2, 2], cat: "market", m: ["LOPIA"] },
          { label: "台灣中油直營站", r: [2, 2, 2], cat: "fuel", m: ["台灣中油", "中油"] },
          { label: "全家實體門市", r: [2, 2, 2], cat: "cvs", m: ["全家"] }
        ] },
        { id: "fpg", name: "台塑家", from: "2026-06-01", to: "2027-06-30", rules: [
          { label: "台塑加油站", r: [2, 2, 2], cat: "fuel", m: ["台塑石油", "台亞", "福懋", "速邁樂"] },
          { label: "健康生活", r: [2, 2, 2], cat: "other", m: ["台塑生醫", "長庚生技", "台塑蔬菜", "台塑購物網"] },
          { label: "超商實體門市", r: [2, 2, 2], cat: "cvs", m: ["7-ELEVEN", "7-11", "統一超商", "全家", "萊爾富"] }
        ] },
        { id: "pxpay", name: "全支付", from: "2026-04-22", to: "2027-06-30", pay: ["pxpay"],
          note: "要用全支付（2027 起含 PX Pay）綁 CUBE 付款，店家需收全支付。",
          rules: [
          { label: "全聯／大全聯", r: [2, 2, 2], cat: "market", m: ["全聯", "大全聯"] },
          { label: "全支付國內通路", r: [2, 2, 2], any: true, x: ["insurance", "overseas", "bill"] }
        ] },
        { id: "bday", name: "慶生月", from: "2026-10-01", to: "2026-12-31", req: "bday",
          note: "限生日當月的壽星（10–12 月生日）。",
          rules: [
          { label: "口碑名店", r: [10, 10, 10], cat: "food", m: ["大腕燒肉", "茶六", "老井極上燒肉", "屋馬", "鼎王", "無老鍋", "老四川", "詹記"] },
          { label: "中西式佳餚、火鍋", r: [10, 10, 10], cat: "food", m: ["青沐", "所 SUO", "嵩 sung", "JAI 宅", "新東南海鮮", "龍都酒樓", "吉品海鮮", "老新台菜", "輕井澤", "湯棧"] },
          { label: "主廚料理", r: [10, 10, 10], cat: "food", m: ["Hābu", "Habu", "空盤", "KOMBOI", "野驢小餐館", "肉料理福"] },
          { label: "人氣餐廳／甜點咖啡", r: [10, 10, 10], cat: "food", m: ["壽司郎", "UNCLE SHAWN", "UNCLE RAY", "蜀叔麻辣鍋", "Pastaio", "小方舟串燒", "毛丼", "毛房", "毛蔬", "法國的秘密甜點", "法朋", "Miss V Bakery", "興波咖啡"] },
          { label: "日本樂園／遊戲", r: [10, 10, 10], cat: "fun", m: ["東京迪士尼", "環球影城", "USJ", "PlayStation", "Nintendo", "動畫瘋"] },
          { label: "KTV", r: [10, 10, 10], cat: "fun", m: ["錢櫃", "好樂迪", "星聚點", "享溫馨"] },
          { label: "FunNow", r: [5, 5, 5], cat: "fun", m: ["FunNow"] },
          { label: "Klook", r: [3.5, 3.5, 3.5], cat: "travel", m: ["Klook"] },
          { label: "新光三越、Uber Eats", r: [3.5, 3.5, 3.5], cat: "dept", m: ["新光三越", "Uber Eats"] }
        ] },
        { id: "bday27", name: "慶生月", from: "2027-01-01", to: "2027-03-31", req: "bday",
          note: "限生日當月的壽星（1–3 月生日）。",
          rules: [
          { label: "口碑名店", r: [10, 10, 10], cat: "food", m: ["牛花燒肉", "茶六", "老井極上燒肉", "屋馬", "鼎王", "無老鍋", "老四川", "蔣老爹", "詹記"] },
          { label: "主廚料理", r: [10, 10, 10], cat: "food", m: ["玖尹", "君尹", "海上", "NO CODE", "立秋", "如嬌", "如嫣", "如嫦"] },
          { label: "特色經典好店", r: [10, 10, 10], cat: "food", m: ["三元花園", "新東南海鮮", "龍都酒樓", "吉品海鮮", "老新台菜", "厝秘", "易鼎活蝦", "輕井澤", "湯棧"] },
          { label: "人氣餐廳／甜點", r: [10, 10, 10], cat: "food", m: ["壽司郎", "UNCLE SHAWN", "Pastaio", "青沐", "吃肉肉", "小方舟串燒", "毛丼", "毛房", "毛蔬", "艾波索"] },
          { label: "日本樂園／遊戲", r: [10, 10, 10], cat: "fun", m: ["東京迪士尼", "環球影城", "USJ", "PlayStation", "Nintendo", "動畫瘋"] },
          { label: "KTV", r: [10, 10, 10], cat: "fun", m: ["錢櫃", "好樂迪", "星聚點", "享溫馨"] },
          { label: "FunNow", r: [5, 5, 5], cat: "fun", m: ["FunNow"] },
          { label: "Klook", r: [3.5, 3.5, 3.5], cat: "travel", m: ["Klook"] },
          { label: "新光三越、Uber Eats", r: [3.5, 3.5, 3.5], cat: "dept", m: ["新光三越", "Uber Eats"] }
        ] },
        { id: "jcb", name: "JCB冬日遊", from: "2026-12-01", to: "2026-12-31", req: "jcb", pay: ["card", "intl"],
          note: "限 CUBE JCB 卡（實體卡或 Apple Pay）。百貨、商場內門市多不適用。",
          rules: [
          { label: "日本必逛／遊日必備 3.5%", r: [3.5, 3.5, 3.5], cat: "overseas", m: ["愛電王", "EDION", "大丸百貨福岡天神", "DiverCity", "BicCamera", "Suica", "PASMO", "ICOCA", "GO Taxi"], note: "限日本當地、面對面交易（MITSUI OUTLET PARK 日本商場也算）；不是日本所有消費都加碼" },
          { label: "日本四大機場指定免稅店 4%", r: [4, 4, 4], cat: "overseas", m: ["Fa-So-La", "JAPAN DUTY FREE", "JAL DUTYFREE", "KIX DUTY FREE", "TRK ARRIVAL", "關西旅日記", "New Chitose Airport Duty Free", "FUKUOKA AIRPORT DUTYFREE"], note: "成田、關西、新千歲、福岡機場指定免稅店" },
          { label: "日本 IP 專賣店／人氣愛店／餐廳預約 5%", r: [5, 5, 5], cat: "overseas", m: ["日本寶可夢中心", "日本三麗鷗", "日本SANRIO", "KIDDY LAND", "Alpen", "日本ABC-MART", "日本Loft", "日本3COINS", "Tabelog", "TableCheck", "OMAKASE"], note: "限日本當地門市（UNIQLO 日本實體門市也算 5%）；台灣門市不算，查詢時店名前加「日本」" },
          { label: "日系美食 8%", r: [8, 8, 8], cat: "food", m: ["橘色涮涮屋", "Extension 1", "雞湯桑", "朝炭", "初魚", "作 天麩羅", "濟安鮨", "侍燒肉", "梵燒肉", "元一天婦羅", "鳥苑", "燒鳥すみか", "山崎", "成蔵"] },
          { label: "日系美食 5%", r: [5, 5, 5], cat: "food", m: ["爭鮮", "錢都", "客美多", "SUKIYA", "すき家", "必勝客"] },
          { label: "日系美食 3.5%", r: [3.5, 3.5, 3.5], cat: "fastfood", m: ["摩斯", "MOS", "壽司郎"] },
          { label: "日系購物 8%", r: [8, 8, 8], cat: "home", m: ["台隆手創館", "HANDS"] },
          { label: "日系購物 5%", r: [5, 5, 5], cat: "market", m: ["明曜百貨", "唐吉訶德", "DON DON DONKI", "Xpark", "UNITED ARROWS"] },
          { label: "日系購物 3.5%", r: [3.5, 3.5, 3.5], cat: "dept", m: ["遠東SOGO", "SOGO", "日藥本舖"] },
          { label: "日系購物 3%", r: [3, 3, 3], cat: "fashion", m: ["UNIQLO", "GU", "MITSUI OUTLET", "LaLaport"] },
          { label: "日系飯店 5%", r: [5, 5, 5], cat: "travel", m: ["JR東日本大飯店", "寒沐", "索拉利亞", "大倉久和", "加賀屋"] },
          { label: "旅遊 5%（專屬網頁）", r: [5, 5, 5], cat: "travel", m: ["Hotels.com", "Expedia"], note: "Hotels.com、Expedia 限專屬網頁訂房；Klook 指定日本商品也是 5%" },
          { label: "旅遊 3.5%", r: [3.5, 3.5, 3.5], cat: "travel", m: ["國泰航空", "台灣虎航", "Agoda", "KKday", "ezTravel", "易遊網", "可樂旅遊", "東南旅遊", "Club Med"] },
          { label: "旅遊 3%", r: [3, 3, 3], cat: "travel", m: ["Trip.com", "Klook"] }
        ] },
        { id: "kids", name: "童樂匯", from: "2026-07-01", to: "2026-12-31", req: "kids",
          note: "需先解鎖（本人與未成年子女都有國泰帳戶）。",
          rules: [
          { label: "親子餐廳 5%", r: [5, 5, 5], cat: "food", m: ["壽司郎", "雞湯大叔", "陶板屋", "YAYOI", "彌生軒", "大戶屋", "大樹先生的家", "Money Jump", "小島3.5度"], note: "陶板屋限用王品瘋Pay 結帳；彌生軒限街邊店" },
          { label: "親子育樂 5%", r: [5, 5, 5], cat: "fun", m: ["Klook", "東京迪士尼", "環球影城", "麗寶樂園", "六福村", "九族文化村", "劍湖山", "義大遊樂世界", "小叮噹", "Xpark", "巧虎夢想樂園"] },
          { label: "母嬰用品 5%", r: [5, 5, 5], cat: "other", m: ["卡多摩", "媽咪愛", "樂兒屋", "寶齡", "安琪兒", "宜兒樂", "麗兒采家", "Taobaby", "俏媽咪", "媽媽好"] },
          { label: "親子飯店 5%", r: [5, 5, 5], cat: "travel", m: ["台北喜來登", "蘭城晶英", "台南晶英", "礁溪寒沐", "笠復威斯汀", "煙波大飯店新竹湖濱館", "麗寶福容", "雲品溫泉", "和逸飯店", "義大皇家", "高雄萬豪", "墾丁凱撒", "遠雄悅來", "瑞穗天合", "六福莊", "礁溪鳳凰", "名人堂花園"], note: "限飯店官網訂房；館內餐廳、婚宴不算" },
          { label: "嬰幼童品牌官網 10%", r: [10, 10, 10], cat: "online", m: ["10mois", "Mamas&Papas", "古北町", "Little Wonders", "Seahorse Originals"], note: "限台灣官網" },
          { label: "五感體驗課 10%", r: [10, 10, 10], cat: "other", m: ["雲門舞集舞蹈教室", "Yamaha音樂教室", "TutorABC Junior", "Etalking Kids", "iSKI", "汐游寶寶"] },
          { label: "指定私校學費 1%", r: [1, 1, 1], cat: "other", m: ["台北美國學校", "台北歐洲學校", "道明外僑學校", "馬禮遜", "康乃薾", "立人國際", "康橋國際學校", "華盛頓", "復興實驗", "維多利亞雙語", "高雄美國學校"], note: "限 i繳費平台繳學費" },
          { label: "保費 1%", r: [1, 1, 1], c: ["insurance"] }
        ] },
        { id: "kids27", name: "童樂匯", from: "2027-01-01", to: "2027-06-30", req: "kids",
          note: "需先解鎖（本人與未成年子女都有國泰帳戶）。",
          rules: [
          { label: "親子友善餐廳 5%", r: [5, 5, 5], cat: "food", m: ["壽司郎", "錢都", "薩莉亞", "涮乃葉", "YAYOI", "彌生軒", "大戶屋", "小小樹食", "TAMED FOX"] },
          { label: "親子育樂 5%", r: [5, 5, 5], cat: "fun", m: ["Klook", "東京迪士尼", "環球影城", "Xpark", "巧虎夢想樂園", "麗寶樂園", "六福村", "九族文化村", "小叮噹", "劍湖山", "義大遊樂世界", "樂幼屋", "小人國", "遠雄海洋公園", "科學教育館"] },
          { label: "育兒選物 5%", r: [5, 5, 5], cat: "other", m: ["卡多摩", "媽咪愛", "樂兒屋", "寶齡", "安琪兒", "宜兒樂", "麗兒采家", "Taobaby", "俏媽咪", "媽媽好", "Noodle & Boo", "MARURU", "Konny", "博客來"] },
          { label: "親子飯店 5%", r: [5, 5, 5], cat: "travel", m: ["笠復威斯汀", "蘭城晶英", "礁溪寒沐", "和逸飯店", "麗寶福容", "義大皇家", "墾丁凱撒", "遠雄悅來", "瑞穗天合", "六福莊", "名人堂花園", "晶泉丰旅", "力麗溫德姆", "承億酒店"], note: "限飯店臨櫃／官網訂房；館內餐廳、婚宴不算" },
          { label: "五感體驗課 10%", r: [10, 10, 10], cat: "other", m: ["Yamaha音樂教室", "iSKI", "汐游寶寶", "TutorABC Junior", "51Talk"] },
          { label: "指定私校學費 1%", r: [1, 1, 1], cat: "other", m: ["台北美國學校", "台北歐洲學校", "康橋國際學校", "復興實驗", "薇閣", "再興學校", "高雄美國學校", "馬禮遜", "道明外僑學校", "康乃薾", "立人國際", "華盛頓", "奎山"], note: "限 i繳費平台繳學費" },
          { label: "愛心捐款 1%", r: [1, 1, 1], cat: "other", m: ["伊甸基金會", "紅鼻子醫生", "家扶基金會", "喜憨兒基金會", "國泰世華銀行基金會"], note: "限捐款，不含義賣、購物網" },
          { label: "保費 1%", r: [1, 1, 1], c: ["insurance"] }
        ] }
      ]
    },
    {
      id: "ts", name: "台新玫瑰卡（Richart 切換刷）", title: "台新玫瑰卡", short: "台新", unit: "台新Point", rateBy: "autopay", round: "floor",
      general: 0.3, generalX: ["cvs", "fastfood", "bill"], generalXm: ["全聯", "大全聯", "YouTube", "Spotify", "Apple 媒體服務", "Google Play", "Google One", "三商美邦", ...SMALL_PAY],
      pay: ["card", "intl", "tspay"],
      switchHow: "Richart Life App › 信用卡 › 轉換權益。每日限換 1 次、23:59 前；當天 0 點起的消費都算新方案。",
      levelNote: ["未設定：所有方案 1.3%", "已用台新帳戶（含 Richart）自動扣繳台新卡費：3.3%～10%", "要在結帳日 3 個工作天前設定，次期帳單結帳後生效"],
      payNote: "加碼認實體卡（含線上輸入卡號）、台新Pay、Apple Pay、Google 錢包、Samsung Pay。LINE Pay 只限 Chill刷、Pay著刷、假日刷；街口、全支付、台灣Pay 等不加碼。",
      plans: [
        { id: "chill", name: "Chill刷", from: "2026-07-08", to: "2026-12-31", pay: ["card", "intl", "tspay", "linepay"],
          note: "限獨立店或官網；百貨、商場、飯店、外送平台裡的分店不加碼。",
          rules: [
          { label: "瘋聚會 10%", r: [1.3, 10], cat: "food", m: ["詹記", "萬客什鍋", "海底撈", "屋馬", "茶六", "新村站著吃", "燒肉政宗", "碳佐麻里", "雞湯大叔", "gonna", "BRUN", "不然", "CAFE ACME", "The Antipodean", "貳樓", "Second Floor", "樂子", "the Diner", "Fake Sober", "Draft Land", "臺虎精釀", "台虎精釀", "啜飲室", "ABV", "Bar TCRC", "Bar Home", "Phowa", "MOONROCK", "台灣代駕", "Motodomo"] },
          { label: "日常續命 10%", r: [1.3, 10], cat: "drink", m: ["50嵐", "得正", "五桐號", "龜記", "UG TEA", "叮哥茶飲", "CAFE!N", "硬咖啡", "%Arabica", "Arabica", "COMPOSE COFFEE"] },
          { label: "日常續命 10%", r: [1.3, 10], cat: "drink", m: ["茶之魔手", "八曜和茶"], note: "這兩家已從活動頁名單下架，但台新注意事項寫明仍可回饋" },
          { label: "約會犒賞 5%", r: [1.3, 5], cat: "food", m: ["饗饗", "INPARADISE", "NAGOMI"] },
          { label: "應援追星 5%", r: [1.3, 5], cat: "fun", m: ["WEVERSE", "K-MONSTAR", "微樂客", "五大唱片", "仙女樹", "FANME", "NOL"] },
          { label: "熬夜追更 5%", r: [1.3, 5], cat: "digital", m: ["巴哈姆特", "BOOK WALKER", "Animate", "樂天KOBO", "Kobo", "Readmoo", "讀墨", "Netflix", "Disney+", "愛爾達"] },
          { label: "數位外掛 5%", r: [1.3, 5], cat: "online", m: ["Pinkoi"] },
          { label: "數位外掛 3.3%", r: [1.3, 3.3], cat: "online", m: ["Apple Store", "Apple 官網", "Studio A", "Straight A", "DJI", "Insta360", "GoPro", "蝦皮", "淘寶", "酷澎", "Uber Eats"] },
          { label: "營養補給 5%", r: [1.3, 5], cat: "online", m: ["好好生醫", "POPCARE", "營養師輕食", "VITABOX", "MYPROTEIN", "UrMart", "優馬選品"] },
          { label: "體態養成 5%", r: [1.3, 5], cat: "fitness", m: ["Anytime Fitness", "健身工廠", "World Gym", "Hypercore", "超核心", "KX PILATES", "虎鐵健身", "17FIT"] },
          { label: "運動品牌 5%", r: [1.3, 5], cat: "fashion", m: ["Adidas", "愛迪達", "New Balance", "PUMA", "Onitsuka Tiger", "Nike", "HOKA", "Salomon", "lululemon"] }
        ] },
        { id: "chill27", name: "Chill刷", from: "2027-01-01", to: "2027-03-31", pay: ["card", "intl", "tspay", "linepay"],
          note: "限獨立店或官網；百貨、商場、飯店、外送平台裡的分店不加碼。",
          rules: [
          { label: "歡樂微醺 10%", r: [1.3, 10], cat: "food", m: ["詹記", "萬客什鍋", "海底撈", "屋馬", "茶六", "新村站著吃", "燒肉政宗", "碳佐麻里", "雞湯大叔", "gonna", "BRUN", "不然", "The Antipodean", "貳樓", "Second Floor", "樂子", "the Diner", "Fake Sober", "Draft Land", "臺虎精釀", "台虎精釀", "啜飲室", "ABV", "Bar TCRC", "Bar Home", "Phowa", "MOONROCK", "台灣代駕", "Motodomo"] },
          { label: "日常續命 10%", r: [1.3, 10], cat: "drink", m: ["50嵐", "得正", "五桐號", "龜記", "UG TEA", "叮哥茶飲", "可不可", "一沐日", "大茗", "青山青茶", "季緣", "路易莎", "Louisa", "CAFE!N", "硬咖啡", "%Arabica", "Arabica", "COMPOSE COFFEE", "万茶川", "萬茶川", "平安京茶事", "Aki Matcha", "Orii Matcha", "Naka Matcha"] },
          { label: "放肆開吃 10%", r: [1.3, 10], cat: "food", m: ["壽司郎", "藏壽司", "起家雞", "bb.q CHICKEN", "橋村炸雞", "The Slice Shop"] },
          { label: "應援追星 5%", r: [1.3, 5], cat: "fun", m: ["WEVERSE", "K-MONSTAR", "微樂客", "五大唱片", "仙女樹", "FANME", "NOL"] },
          { label: "熬夜追更 5%", r: [1.3, 5], cat: "digital", m: ["巴哈姆特", "BOOK WALKER", "Animate", "樂天KOBO", "Kobo", "Readmoo", "讀墨", "Netflix", "Disney+", "愛爾達"] },
          { label: "毛孩當家 5%", r: [1.3, 5], cat: "other", m: ["寵物公園", "魚中魚", "東森寵物", "汪喵星球", "怪獸部落", "寵物好事", "寵物樂園"] },
          { label: "數位外掛 3.3%", r: [1.3, 3.3], cat: "online", m: ["DJI", "Insta360", "蝦皮", "酷澎", "Uber Eats"] },
          { label: "營養補給 5%", r: [1.3, 5], cat: "online", m: ["好好生醫", "POPCARE", "營養師輕食", "VITABOX", "MYPROTEIN", "UrMart", "優馬選品"] },
          { label: "體態養成 5%", r: [1.3, 5], cat: "fitness", m: ["Anytime Fitness", "健身工廠", "World Gym", "Hypercore", "超核心", "KX PILATES", "虎鐵健身", "17FIT"] },
          { label: "時尚品味 5%（服飾）", r: [1.3, 5], cat: "fashion", m: ["Adidas", "愛迪達", "New Balance", "Nike", "lululemon"] },
          { label: "時尚品味 5%（選物）", r: [1.3, 5], cat: "online", m: ["Pinkoi"] },
          { label: "時尚品味 5%（家居）", r: [1.3, 5], cat: "home", m: ["HAY", "瑪黑家居", "眠豆腐", "UR LIVING"] }
        ] },
        { id: "pay", name: "Pay著刷", from: "2026-01-01", to: "2027-12-31",
          note: "台新Pay 帳單要出現 TS＊、T- 或「台新電子支付」才算；超商用台新Pay 單筆上限 3,000 元。LINE Pay 領券加碼：先在 Richart Life App 領券、綁台新官方 LINE 個人化服務且已設自動扣繳，LINE Pay 再加 1.5%（合計 3.8%，每月上限 500 點，至 2026/12/31）；2027/1/1–3/31 改為再加 0.7%（合計 3.0%，每月上限 300 點，每月要重新領券）。",
          rules: [
          { label: "台新Pay／台新Pay+ 綁定", r: [1.3, 3.8], any: true, pay: ["tspay"], x: ["insurance", "bill"], xm: ["全聯", "大全聯", "YouTube", "Spotify", "Apple 媒體服務", "Google Play", "Google One"] },
          { label: "LINE Pay／全盈+Pay 綁定", r: [1.3, 2.3], any: true, pay: ["linepay"], x: ["insurance", "overseas", "bill"], xm: ["全聯", "大全聯", "YouTube", "Spotify", "Apple 媒體服務", "Google Play", "Google One"] }
        ] },
        { id: "daily", name: "天天刷", from: "2026-01-01", to: "2027-12-31", rules: [
          { label: "兩大超商（限台新Pay）", r: [1.3, 3.3], cat: "cvs", pay: ["tspay"], m: ["全家", "7-11", "7-ELEVEN", "統一超商"] },
          { label: "日常採買", r: [1.3, 3.3], cat: "market", m: ["萬家福", "樂家康", "大買家", "唐吉訶德", "DON DON DONKI", "LOPIA", "智生活"] },
          { label: "通勤交通", r: [1.3, 3.3], cat: "transport", m: ["臺鐵", "台鐵", "高鐵", "台灣大車隊", "Yoxi", "Uber", "Bolt"] },
          { label: "通勤交通（LINE GO）", r: [1.3, 3.3], cat: "transport", pay: ["card", "intl", "linepay"], m: ["LINE GO", "LINEGO"] },
          { label: "加油充電停車", r: [1.3, 3.3], cat: "fuel", m: ["中油", "全國加油", "全國特急電", "EVOASIS", "源點", "EVALUE", "華城電能", "USPACE", "Autopass", "車麻吉"] },
          { label: "藥妝藥局", r: [1.3, 3.3], cat: "drug", m: ["寶雅", "康是美", "屈臣氏", "杏一", "大樹藥局", "丁丁藥局", "佑全", "健康人生"] }
        ] },
        { id: "big", name: "大筆刷", from: "2026-01-01", to: "2027-12-31",
          note: "百貨內的店中櫃（如 Apple 直營店）、誠品書店不算。",
          rules: [
          { label: "指定百貨", r: [1.3, 3.3], cat: "dept", m: ["新光三越", "遠東百貨", "遠東SOGO", "SOGO", "漢神巨蛋", "漢神百貨", "漢神洲際", "微風", "台北101", "遠東巨城", "廣三SOGO", "南紡購物中心", "誠品生活", "京站", "三創", "夢時代", "統一時代", "中友百貨", "LaLaport"] },
          { label: "指定 Outlet", r: [1.3, 3.3], cat: "dept", m: ["MITSUI OUTLET", "華泰名品城", "SKM Park"] },
          { label: "居家裝修", r: [1.3, 3.3], cat: "home", m: ["IKEA", "特力屋", "HOLA", "宜得利", "瑪黑家居"] },
          { label: "時尚品味", r: [1.3, 3.3], cat: "fashion", m: ["UNIQLO", "GU", "ZARA", "NET", "lululemon"] }
        ] },
        { id: "feast", name: "好饗刷", from: "2026-01-01", to: "2027-12-31",
          note: "全臺餐廳（收單類別為餐廳）都算；百貨、飯店、商場裡的餐廳，酒吧，以及走小額支付的連鎖速食／手搖不算。",
          rules: [
          { label: "全臺餐飲（不含餐券）", r: [1.3, 3.3], c: ["food", "drink"], cat: "food", m: ["王品"], xm: SMALL_PAY },
          { label: "外送平台", r: [1.3, 3.3], cat: "delivery", m: ["Uber Eats", "foodpanda"] },
          { label: "購票娛樂", r: [1.3, 3.3], cat: "fun", m: ["拓元", "tixCraft", "KKTIX", "年代售票", "寬宏", "OPENTIX", "FunNow"] },
          { label: "指定 KTV", r: [1.3, 3.3], cat: "fun", m: ["錢櫃", "好樂迪", "ONCOR", "sing!go", "享溫馨"] },
          { label: "指定飯店（不含票券）", r: [1.3, 3.3], cat: "travel", m: ["晶華", "晶泉丰旅", "晶英", "捷絲旅", "君品", "雲品", "翰品", "兆品", "品文旅", "雲朗", "萬豪", "W HOTEL", "喜來登", "萬麗", "萬怡", "福朋", "然一", "艾美", "賦樂", "宿之", "雅樂軒", "威斯汀", "萬楓", "MOXY", "煙波", "老爺", "福華", "華安大飯店", "漢來", "君悅", "洲際", "寒沐", "寶桑町屋", "蘇卡利", "了了礁溪", "永樂酒店"] }
        ] },
        { id: "fun", name: "數趣刷", from: "2026-01-01", to: "2027-12-31", rules: [
          { label: "網購平台", r: [1.3, 3.3], cat: "online", m: ["蝦皮", "momo", "酷澎", "Coupang", "PChome", "淘寶", "Amazon", "東森", "博客來", "Richart Mart", "PayEasy", "iHerb", "SHEIN", "Farfetch", "Olive Young"] },
          { label: "線上課程", r: [1.3, 3.3], cat: "digital", m: ["知識衛星", "Amazing Talker", "AmazingTalker", "Tutor ABC", "TutorABC", "Hahow", "PressPlay"] },
          { label: "遊戲影音", r: [1.3, 3.3], cat: "digital", m: ["MyCard", "遊戲橘子", "Steam", "PlayStation", "Nintendo", "Netflix", "Disney+"] },
          { label: "AI 服務", r: [1.3, 3.3], cat: "digital", m: ["ChatGPT", "OpenAI", "Notion", "Canva", "Perplexity", "Claude"] }
        ] },
        { id: "travel", name: "玩旅刷", from: "2026-01-01", to: "2027-12-31", rules: [
          { label: "海外消費（實體及線上）", r: [1.3, 3.3], c: ["overseas"] },
          { label: "海外交通／網路", r: [1.3, 3.3], cat: "travel", m: ["Grab", "Suica", "ICOCA", "PASMO", "WOWPASS", "AIRSIM"], note: "海外搭 Uber 也算（國內 Uber 請切天天刷）" },
          { label: "航空公司（官網／臨櫃）", r: [1.3, 3.3], cat: "travel", m: ["中華航空", "華航", "長榮航空", "星宇航空", "台灣虎航", "國泰航空", "華信航空", "立榮航空", "樂桃", "阿聯酋", "亞洲航空", "酷航", "捷星", "新加坡航空", "日本航空", "越捷"] },
          { label: "訂房平台", r: [1.3, 3.3], cat: "travel", m: ["Klook", "KKday", "Agoda", "Booking.com", "Trip.com", "Airbnb", "Hotels.com", "Expedia"] },
          { label: "旅行社（直營）", r: [1.3, 3.3], cat: "travel", m: ["雄獅", "易遊網", "ezTravel", "東南旅遊", "可樂旅遊", "長汎", "五福旅遊", "喜鴻", "易飛旅遊", "燦星", "加利利", "鳳凰國際旅行社", "鳳凰旅行社", "山富", "行健旅遊"] }
        ] },
        { id: "holiday", name: "假日刷", from: "2026-01-01", to: "2027-12-31", pay: ["card", "intl", "tspay", "linepay"],
          note: "限國內例假日／國定假日（依人事行政總處公告，不含颱風假）；超商、繳稅費不算。保費限線上投保或手動刷卡，保險公司自動扣繳只有 1.3%。",
          rules: [
          { label: "假日不限通路", r: [1.3, 2], any: true, hol: true, x: ["cvs", "overseas", "fastfood", "bill"], xm: ["全聯", "大全聯", "YouTube", "Spotify", "Apple 媒體服務", "Google Play", "Google One", "三商美邦", ...SMALL_PAY] }
        ] },
        { id: "ins", name: "任一方案", from: "2026-01-01", to: "2027-12-31", noSwitch: true,
          note: "保費一次付清 1.3%，不用切換、不看自動扣繳。",
          rules: [
          { label: "保費一次付清", r: [1.3, 1.3], c: ["insurance"], xm: ["三商美邦"] }
        ] }
      ]
    }
  ]
};
