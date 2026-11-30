/* ============================================================
 * 50 個有設計感的參考網站（做網頁簡報時的靈感來源）
 * 欄位：分類、名稱、網址、看點、可搭配的風格 id
 * ============================================================ */
const REF_CATS = ['講師的作品', '資料敘事', '品牌與創意', '設計靈感庫', '網頁簡報工具', '配色字體素材'];

const R = (cat, name, url, note, styles = []) => ({ cat, name, url, note, styles });

const REFS = [
  /* 講師的作品 */
  R('講師的作品', '安心小島｜職業安全與衛生', 'https://mattsue1003.github.io/ohs-caregiver-safety/', '3D 遊戲地圖當背景、闖關集章、白色圓角面板與粉紅重點卡。', ['island', 'hazard']),
  R('講師的作品', '心肌梗塞實證衛教', 'https://mattsue1003.github.io/heart-attack-evidence/', '報紙式黑白襯線、心電圖線條、黑白交錯的數據方格。', ['ecg', 'newspaper']),
  R('講師的作品', '愛迪樂 × 喜樂園', 'https://mattsue1003.github.io/xileyuan-dementia-exercise/', '放射光芒封面、黃白立體大字、紫藍漸層搭配人物照。', ['burst', 'violet']),
  R('講師的作品', 'AI 媒介翻轉失智據點', 'https://mattsue1003.github.io/ai-dementia-deck/', '打字機逐字敘事開場，極簡留白，讓故事自己說話。', ['typewriter']),

  /* 資料敘事 */
  R('資料敘事', 'The Pudding', 'https://pudding.cool/', '用互動圖表說故事的代表，捲動式敘事與俏皮插畫。', ['pudding']),
  R('資料敘事', 'The Pudding：lopi', 'https://pudding.cool/projects/lopi/', '單一主題的沉浸式互動專題，節奏與排版值得學。', ['pudding']),
  R('資料敘事', '報導者 The Reporter', 'https://www.twreporter.org/', '台灣深度報導，大圖滿版、長文排版與資訊圖表。', ['newspaper', 'kinfolk']),
  R('資料敘事', 'READr 讀+', 'https://www.readr.tw/', '台灣數據新聞，互動測驗與資料視覺化。', ['datanight', 'pudding']),
  R('資料敘事', 'FT Visual Stories', 'https://ig.ft.com/', '金融時報視覺專題，冷靜的配色與精準的圖表。', ['report', 'swiss']),
  R('資料敘事', 'Reuters Graphics', 'https://www.reuters.com/graphics/', '路透社圖像新聞，地圖與時間軸敘事。', ['report']),
  R('資料敘事', 'Bloomberg Graphics', 'https://www.bloomberg.com/graphics/', '大膽配色的財經數據視覺化。', ['datanight', 'acid']),
  R('資料敘事', 'Information is Beautiful', 'https://informationisbeautiful.net/', '資訊圖表經典，配色與資訊層次的教科書。', ['pudding', 'candy']),
  R('資料敘事', 'Our World in Data', 'https://ourworldindata.org/', '全球議題數據，乾淨可讀的圖表設計。', ['report', 'minimal']),
  R('資料敘事', 'Visual Capitalist', 'https://www.visualcapitalist.com/', '把複雜數據做成一張張好懂的資訊圖。', ['report', 'riso']),
  R('資料敘事', 'Storytelling with Data', 'https://www.storytellingwithdata.com/', '用數據說故事的方法論，簡報圖表必讀。', ['minimal', 'nordic']),

  /* 品牌與創意 */
  R('品牌與創意', 'Humaan', 'https://www.humaan.com/', '澳洲創意代理商，超大字、彩色幾何、俏皮動態。', ['humaan', 'memphis']),
  R('品牌與創意', 'Stripe', 'https://stripe.com/', '流動漸層與精緻排版，科技品牌標竿。', ['aurora', 'glass']),
  R('品牌與創意', 'Linear', 'https://linear.app/', '暗色極光、細膩光影的產品頁。', ['aurora', 'midnight']),
  R('品牌與創意', 'Apple 台灣', 'https://www.apple.com/tw/', '一頁一重點、大圖大字，發表會式節奏。', ['keynote']),
  R('品牌與創意', 'Locomotive', 'https://locomotive.ca/', '平滑捲動與大膽排版的設計工作室。', ['swiss', 'vogue']),
  R('品牌與創意', 'Active Theory', 'https://activetheory.net/', 'WebGL 沉浸式互動體驗。', ['neon', 'glass']),
  R('品牌與創意', 'Bruno Simon', 'https://bruno-simon.com/', '開車逛的 3D 作品集，遊戲化網頁的代表。', ['island', 'crayon']),
  R('品牌與創意', 'Poolsuite', 'https://poolsuite.net/', '復古作業系統風格，懷舊又好玩。', ['y2k', 'terminal']),
  R('品牌與創意', 'Vercel', 'https://vercel.com/', '黑白極簡、網格線與漸層光。', ['mono', 'keynote']),
  R('品牌與創意', 'Framer', 'https://www.framer.com/', '動態設計示範，捲動動畫豐富。', ['glass', 'aurora']),
  R('品牌與創意', 'Notion', 'https://www.notion.com/', '手繪插畫＋黑白介面，親切又專業。', ['minimal', 'notebook']),
  R('品牌與創意', 'Pentagram', 'https://www.pentagram.com/', '國際設計公司作品集，排版與字體的極致。', ['swiss', 'vogue']),

  /* 設計靈感庫 */
  R('設計靈感庫', 'Awwwards', 'https://www.awwwards.com/', '全球最佳網頁設計獎，每日精選。', []),
  R('設計靈感庫', 'SiteInspire', 'https://www.siteinspire.com/', '依風格、類型分類的網頁靈感庫。', []),
  R('設計靈感庫', 'Godly', 'https://godly.website/', '精選動態與質感網頁，可直接預覽動畫。', []),
  R('設計靈感庫', 'Land-book', 'https://land-book.com/', '大量著陸頁設計範例。', []),
  R('設計靈感庫', 'Lapa Ninja', 'https://www.lapa.ninja/', '著陸頁靈感與 UI 素材。', []),
  R('設計靈感庫', 'One Page Love', 'https://onepagelove.com/', '單頁網站精選，很接近網頁簡報的形式。', []),
  R('設計靈感庫', 'Minimal Gallery', 'https://minimal.gallery/', '極簡風格網頁收藏。', ['minimal', 'kinfolk']),
  R('設計靈感庫', 'Httpster', 'https://httpster.net/', '前衛、實驗性的網頁設計。', ['brutal', 'acid']),
  R('設計靈感庫', 'Brutalist Websites', 'https://brutalistwebsites.com/', '粗獷主義網頁合集。', ['brutal']),
  R('設計靈感庫', 'CSS Design Awards', 'https://www.cssdesignawards.com/', '網頁設計獎項與趨勢。', []),
  R('設計靈感庫', 'Dribbble', 'https://dribbble.com/', '設計師作品社群，搜尋「presentation」有大量簡報設計。', []),
  R('設計靈感庫', 'Behance', 'https://www.behance.net/', 'Adobe 作品平台，搜尋「slide deck」找簡報版面。', []),

  /* 網頁簡報工具 */
  R('網頁簡報工具', 'reveal.js', 'https://revealjs.com/', '最經典的 HTML 簡報框架，看它的範例動畫。', []),
  R('網頁簡報工具', 'Slidev', 'https://sli.dev/', '用 Markdown 寫簡報，主題畫廊很值得逛。', []),
  R('網頁簡報工具', 'Pitch', 'https://pitch.com/', '現代簡報工具，範本設計品質高。', ['nordic', 'aurora']),
  R('網頁簡報工具', 'Gamma', 'https://gamma.app/', 'AI 簡報工具，卡片式網頁簡報。', ['glass']),
  R('網頁簡報工具', 'Readymag', 'https://readymag.com/', '雜誌式網頁排版工具，編輯設計感強。', ['vogue', 'kinfolk']),

  /* 配色字體素材 */
  R('配色字體素材', 'Google Fonts', 'https://fonts.google.com/', '免費字體，本工具使用的思源黑／宋、霞鶩文楷、粉圓都在這。', []),
  R('配色字體素材', 'Coolors', 'https://coolors.co/', '快速產生與探索配色組合。', []),
  R('配色字體素材', 'Happy Hues', 'https://www.happyhues.co/', '每組配色直接示範在網頁上，好理解。', []),
  R('配色字體素材', 'Hero Patterns', 'https://heropatterns.com/', '免費 SVG 背景圖紋。', ['memphis', 'riso']),
  R('配色字體素材', 'Fonts In Use', 'https://fontsinuse.com/', '看真實作品如何使用字體。', []),
  R('配色字體素材', 'unDraw', 'https://undraw.co/', '可改顏色的免費插畫。', ['clinic', 'nordic']),
];
