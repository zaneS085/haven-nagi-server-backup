
'use strict';
/* ================================================================
   語言
   ================================================================ */
const I18N = {
  zh: {
    title: '驕傲頭像框', download: '下載', steps: ['版型', '旗幟與標語', '風格', '照片', '完成'],
    next: '下一步', back: '上一步', finish: '完成',
    p0h: '選一個版型', p0l: '點一下版型，接著就能替每一格挑旗幟。',
    p1h: '旗幟與標語', p1l: '點任一格更換旗幟或標語，也可以直接點圓環上的格子。',
    p2h: '風格', p2l: '每組配色都調好了彩度、用色與文字顏色。',
    p3h: '照片', p3l: '放上你的照片，拖曳即可調整位置。',
    p4h: '完成', p4l: '下載你的頭像，或只下載頭像框。', careS: '換上或分享之前', care1: '頭像和桌布會被很多人看到，用上驕傲旗，可能等於對外出櫃；也可能被截圖轉傳。', care2: '先想想誰會看到：家人群組、學校或工作帳號、鎖定畫面會被旁人看見的手機。', care3: '你可以只存在自己手機裡，或只在信任的人面前使用。換不換、什麼時候換，都由你決定。', 
    suggest: '推薦搭配', shuffle: '隨機搭配', width: '粗細', joins: '接縫', details: '細節', type: '字體',
    gaps: '色塊之間留白縫', rim: '照片外圍描邊',
    shape: '形狀', shCircle: '圓形', shRounded: '圓角方形', shSquare: '方形',
    wS: '細', wM: '中', wL: '粗', jStraight: '平直', jSlant: '斜切', jArrow: '箭頭',
    choosePhoto: '選擇照片', replace: '更換', remove: '移除', center: '置中', zoomIn: '放大', zoomOut: '縮小',
    dragNote: '在預覽中拖曳照片調整位置。', privacy: '照片只在這個頁面上處理，不會上傳。',
    exPng: '下載頭像 PNG', exHi: '高解析 PNG', exFrame: '只要框（透明 PNG）', exSvg: '只要框（SVG）', share: '複製設定連結',
    foot: '旗幟版權屬各設計者所有。', about: '關於與授權', stanceT: '我們的立場', stance: '本站反對一切反跨性別、反任何酷兒的言行與政策。非二元性別者是非二元性別者，跨性別女性是女性，跨性別男性是男性，所有的性別認同、性傾向、浪漫傾向、關係結構都值得尊重。我們不接受任何人或團體否定跨性別者的存在、醫療、證件與使用公共空間的權利。這裡的內容與工具歡迎每個人使用，但不歡迎被拿來傷害跨性別社群。', made: '製作：Lœctor　資料整理／校稿：æmity',
    pattern: '排列方式', pAuto: '自動', pConc: '同心', pStraight: '直條', pFlag: '旗面', pGrad: '漸層',
    search: '搜尋旗幟', all: '全部', clear: '清除此格', prevSlot: '上一格', nextSlot: '下一格', done: '完成',
    addText: '加上標語', showText: '顯示文字', textPh: '或自己輸入標語', slotOf: (i, n) => `第 ${i} 格，共 ${n} 格`,
    empty: '尚未選擇', noText: '無標語', textOnly: '文字', h1: '驕傲頭像框產生器', hFact: n => `${n} 面驕傲旗 · 照片不上傳`, skip: '跳到設定', qgHome: '酷兒理論導覽', qgShort: '酷兒理論導覽 ↗', qgTiny: '導覽 ↗', source: '原始碼', textLbl: '標語文字',
    addFlag: '上傳或自訂旗幟', customTag: '自訂', edit: '編輯', cbBack: '返回旗幟列表', cbUpload: '上傳旗幟圖片', cbUpload2: '換一張圖片', cbUseImg: '旗面用原圖',
    cbStripes: '色條（由上到下）', cbAdd: '加一條色條', cbName: '旗幟名稱', cbDefault: '我的旗', cbUse: '使用這面旗', cbSave: '儲存並使用', cbDel: '刪除這面旗', cbRead: '已讀出 {n} 條色條', cbBad: '讀不到這張圖片',
    slots: n => `${n} 格`, copied: '設定連結已複製', applied: '已套用', resultTitle: '你的頭像', resultWall: '你的桌布', save: '儲存圖片', close: '關閉', failed: '匯出失敗，請再試一次',
    noPhotoYet: '還沒放照片，先輸出只有框的版本', emptyTitle: '還有格子沒選旗', emptyBody: '還有 {n} 格沒選旗，直接下載的話這些格子會是灰色。', emptyFill: '自動填滿', emptyGo: '仍要下載', pos: { top: '上方', right: '右側', bottom: '下方', left: '左側', ring: '整圈', base: '底圈', bTop: '上方斜帶', bBottom: '下方斜帶', tTop: '上方文字', tBottom: '下方文字', n: i => `第 ${i} 格` },
    aboutBody: ['旗幟色碼依各旗幟介紹頁與開源配色資料交叉比對；無性戀／無浪漫光譜、關係結構與其他微標籤的旗幟主要依 Vexyl Flags（逐面註明設計者與出處）與 hyfetch 的資料；Bellusromantic 旗依 LGBTQIA+ Wiki 收錄的版本取色。不少微標籤有好幾個版本，這裡各收一到兩個較常見的。', '自訂旗幟只存在你的瀏覽器裡；分享連結只會帶色條，不會帶圖片。', '進步驕傲旗由 Daniel Quasar 設計（2018），採 CC BY-NC-SA 4.0 授權，限非商業使用；雙性人共融版由 Valentino Vecchietti 設計（2021）。身心障礙驕傲旗由 Ann Magill 設計，已釋出為公眾領域。', '台灣同志遊行歷屆主題取自主辦單位公布的年度主題。', '本頁不蒐集任何資料，照片只在頁面中處理。'],
  },
  en: {
    title: 'Pride Frame', download: 'Download', steps: ['Layout', 'Flags & slogans', 'Style', 'Photo', 'Done'],
    next: 'Next', back: 'Back', finish: 'Finish',
    p0h: 'Pick a layout', p0l: 'Tap a layout, then choose a flag for each slot.',
    p1h: 'Flags & slogans', p1l: 'Tap a slot to change its flag or slogan — or tap the ring itself.',
    p2h: 'Style', p2l: 'Each look sets saturation, colour use and text colour for you.',
    p3h: 'Photo', p3l: 'Add your photo and drag it into place.',
    p4h: 'Done', p4l: 'Download your avatar, or just the frame.', careS: 'Before you use or share it', care1: 'Avatars and wallpapers are seen by many people. A pride flag may out you, and images can be screenshotted and passed on.', care2: 'Think about who will see it: family chats, school or work accounts, a lock screen others can see.', care3: 'You can keep it on your phone, or only use it around people you trust. Whether and when is up to you.', 
    suggest: 'Suggested set', shuffle: 'Shuffle', width: 'Width', joins: 'Joins', details: 'Details', type: 'Type',
    gaps: 'White gaps between parts', rim: 'Outline around photo',
    shape: 'Shape', shCircle: 'Circle', shRounded: 'Rounded', shSquare: 'Square',
    wS: 'Thin', wM: 'Medium', wL: 'Bold', jStraight: 'Straight', jSlant: 'Slant', jArrow: 'Arrow',
    choosePhoto: 'Choose a photo', replace: 'Replace', remove: 'Remove', center: 'Center', zoomIn: 'Zoom in', zoomOut: 'Zoom out',
    dragNote: 'Drag the photo in the preview to reposition.', privacy: 'Your photo stays on this page and is never uploaded.',
    exPng: 'Download avatar PNG', exHi: 'High-res PNG', exFrame: 'Frame only (transparent PNG)', exSvg: 'Frame only (SVG)', share: 'Copy settings link',
    foot: 'Flag designs belong to their creators.', about: 'About & licences', stanceT: 'Where we stand', stance: 'This site opposes all speech, actions and policies against trans people or any queer people. Non-binary people are non-binary, trans women are women, trans men are men, and every gender identity, sexual orientation, romantic orientation and relationship structure deserves respect. We do not accept any person or group denying trans people\'s existence, healthcare, documents or access to public space. Everyone is welcome to use what is here; no one is welcome to use it to harm trans communities.', made: 'Made by Lœctor · Research and proofreading: æmity',
    pattern: 'Pattern', pAuto: 'Auto', pConc: 'Rings', pStraight: 'Stripes', pFlag: 'Flag', pGrad: 'Gradient',
    search: 'Search flags', all: 'All', clear: 'Clear slot', prevSlot: 'Previous', nextSlot: 'Next slot', done: 'Done',
    addText: 'Add a slogan', showText: 'Show text', textPh: 'Or type your own', slotOf: (i, n) => `Slot ${i} of ${n}`,
    empty: 'Not chosen', noText: 'No slogan', textOnly: 'Text', h1: 'Pride avatar frame maker', hFact: n => `${n} Pride flags · photo stays on your device`, skip: 'Skip to settings', qgHome: 'Queer theory guide (in Chinese)', qgShort: 'Queer guide ↗', qgTiny: 'Guide ↗', source: 'Source code', textLbl: 'Slogan text',
    addFlag: 'Upload or make a flag', customTag: 'Custom', edit: 'Edit', cbBack: 'Back to flags', cbUpload: 'Upload a flag image', cbUpload2: 'Use another image', cbUseImg: 'Use the image for Flag pattern',
    cbStripes: 'Stripes (top to bottom)', cbAdd: 'Add a stripe', cbName: 'Flag name', cbDefault: 'My flag', cbUse: 'Use this flag', cbSave: 'Save and use', cbDel: 'Delete this flag', cbRead: 'Found {n} stripes', cbBad: "Couldn't read that image",
    slots: n => `${n} slot${n > 1 ? 's' : ''}`, copied: 'Settings link copied', applied: 'Applied', resultTitle: 'Your avatar', resultWall: 'Your wallpaper', save: 'Save image', close: 'Close', failed: 'Export failed — please try again',
    noPhotoYet: 'No photo yet — exporting the frame only', emptyTitle: 'Some slots have no flag', emptyBody: '{n} slot(s) have no flag yet and will come out grey.', emptyFill: 'Fill them for me', emptyGo: 'Download anyway', pos: { top: 'Top', right: 'Right', bottom: 'Bottom', left: 'Left', ring: 'Whole ring', base: 'Base ring', bTop: 'Upper band', bBottom: 'Lower band', tTop: 'Top text', tBottom: 'Bottom text', n: i => `Slot ${i}` },
    aboutBody: ['Flag colours were cross-checked against flag guides and open colour datasets. Ace/aro-spectrum, relationship and other micro-label flags mostly follow Vexyl Flags (which records each designer and source) and hyfetch; the bellusromantic flag is sampled from the version on the LGBTQIA+ Wiki. Many micro-labels have several versions; one or two common ones are included here.', 'Custom flags stay in your browser; a settings link carries their stripes but not the image.', 'The Progress Pride flag is by Daniel Quasar (2018), licensed CC BY-NC-SA 4.0 for non-commercial use; the intersex-inclusive version is by Valentino Vecchietti (2021). The Disability Pride flag by Ann Magill is in the public domain.', 'Taiwan Pride themes are the annual themes announced by the organisers.', 'This page collects no data; your photo is processed only within the page.'],
  },
};

const TC2SC_PHRASES = [
  ['驕傲頭像框產生器', '骄傲头像框生成器'], ['頭像框', '头像框'], ['產生器', '生成器'],
  ['桌布', '壁纸'], ['螢幕', '屏幕'], ['偵測', '检测'], ['置中', '居中'],
  ['高解析', '高清'], ['自訂', '自定义'], ['滑鼠', '鼠标'], ['拖曳', '拖拽'],
  ['預設', '默认'], ['儲存', '保存'], ['載入', '加载'], ['點一下', '点一下'],
  ['點任一格', '点任一格'], ['選一個', '选一个'], ['寬高對調', '宽高互换'],
  ['套用為', '应用为'], ['卸下目前', '卸下当前'], ['使用目前', '使用当前'],
  ['換一張', '换一张'], ['粗黑', '粗体'], ['色碼', '色值'], ['接著', '接着'],
  ['這個裝置', '当前设备'], ['一鍵套用到', '一键应用到'], ['即時同步', '实时同步'],
  ['頁尾', '页脚'], ['複製', '复制'], ['匯出', '导出'], ['連結', '链接'],
  ['鎖定畫面', '锁屏界面'], ['對外出櫃', '公开出柜'], ['截圖轉傳', '截图转发'],
];
const TC2SC_CHARS = {
  '並':'并','來':'来','侶':'侣','係':'系','個':'个','們':'们','側':'侧','偵':'侦','傳':'传','傷':'伤',
  '傾':'倾','儲':'储','兒':'儿','內':'内','兩':'两','別':'别','刪':'删','動':'动','匯':'汇','厭':'厌',
  '參':'参','單':'单','圍':'围','圓':'圆','圖':'图','團':'团','場':'场','塊':'块','墮':'堕','學':'学',
  '實':'实','寬':'宽','寶':'宝','尋':'寻','對':'对','導':'导','屆':'届','層':'层','屬':'属','帳':'帐',
  '帶':'带','幟':'帜','幾':'几','張':'张','彙':'汇','後':'后','從':'从','徵':'征','愛':'爱','慾':'欲',
  '戀':'恋','採':'采','換':'换','擇':'择','敗':'败','數':'数','於':'于','時':'时','曳':'拽','構':'构',
  '標':'标','樣':'样','機':'机','橫':'横','櫃':'柜','權':'权','歡':'欢','歷':'历','為':'为','無':'无',
  '狀':'状','獨':'独','現':'现','環':'环','產':'产','畫':'画','異':'异','當':'当','疊':'叠','療':'疗',
  '發':'发','眾':'众','碼':'码','礙':'碍','種':'种','稱':'称','節':'节','範':'范','籤':'签','紙':'纸',
  '細':'细','紹':'绍','終':'终','組':'组','結':'结','經':'经','綜':'综','綠':'绿','網':'网','線':'线',
  '編':'编','縫':'缝','縮':'缩','織':'织','聯':'联','聲':'声','聽':'听','腦':'脑','與':'与','舉':'举',
  '舊':'旧','蒐':'搜','薦':'荐','處':'处','虛':'虚','號':'号','螢':'萤','裝':'装','裡':'里','製':'制',
  '複':'复','見':'见','親':'亲','覽':'览','訂':'订','計':'计','設':'设','註':'注','試':'试','話':'话',
  '認':'认','語':'语','誰':'谁','調':'调','談':'谈','請':'请','論':'论','證':'证','譜':'谱','護':'护',
  '讀':'读','變':'变','讓':'让','費':'费','資':'资','質':'质','躍':'跃','較':'较','載':'载','輯':'辑',
  '輸':'输','轉':'转','辦':'办','這':'这','連':'连','進':'进','遊':'游','運':'运','過':'过','選':'选',
  '邁':'迈','還':'还','邊':'边','郵':'邮','醫':'医','釋':'释','錄':'录','錯':'错','鍵':'键','鎖':'锁',
  '門':'门','閉':'闭','開':'开','間':'间','關':'关','陰':'阴','陽':'阳','階':'阶','隨':'随','雙':'双',
  '離':'离','電':'电','霧':'雾','頁':'页','順':'顺','預':'预','領':'领','頭':'头','題':'题','顏':'颜',
  '類':'类','顧':'顾','顯':'显','風':'风','驕':'骄','驟':'骤','體':'体','麵':'面','麼':'么','點':'点',
  '齒':'齿','瀏':'浏','灣':'湾','測':'测','溫':'温','滿':'满','漸':'渐','剛':'刚','會':'会','業':'业',
  '決':'决','沒':'没','條':'条','寫':'写','劃':'划','區':'区','壓':'压','應':'应','廣':'广','總':'总',
  '據':'据','檢':'检','檔':'档','歸':'归','氣':'气','淺':'浅','準':'准','滾':'滚','確':'确','視':'视',
  '記':'记','許':'许','評':'评','詞':'词','詳':'详','說':'说','豐':'丰','負':'负','貼':'贴','贊':'赞',
  '輕':'轻','輪':'轮','達':'达','適':'适','遞':'递','遠':'远','鄰':'邻','鏡':'镜','長':'长','閱':'阅',
  '隱':'隐','雜':'杂','雲':'云','靜':'静','響':'响','頂':'顶','項':'项','須':'须','飾':'饰','餘':'余',
  '驗':'验','黃':'黄','齊':'齐','龍':'龙',
};
function toSC(s) {
  if (typeof s !== 'string') return s;
  let out = s;
  for (let i = 0; i < TC2SC_PHRASES.length; i++) out = out.split(TC2SC_PHRASES[i][0]).join(TC2SC_PHRASES[i][1]);
  let res = '';
  for (let i = 0; i < out.length; i++) { const ch = out[i]; res += TC2SC_CHARS[ch] || ch; }
  return res;
}
function convertObjToSC(val) {
  if (typeof val === 'string') return toSC(val);
  if (typeof val === 'function') return (...args) => toSC(val(...args));
  if (Array.isArray(val)) return val.map(convertObjToSC);
  if (val && typeof val === 'object') {
    const o = {};
    Object.keys(val).forEach(k => { o[k] = convertObjToSC(val[k]); });
    return o;
  }
  return val;
}
function buildSCLangPack() {
  I18N.sc = convertObjToSC(I18N.zh);
  Object.assign(I18N.sc, {
    title: '骄傲头像框', h1: '骄傲头像框生成器', center: '居中',
    replacePhoto: '更换照片', removePhoto: '移除照片',
    photoSrcHaven: '当前 Haven 头像', photoSrcLocal: '本地照片',
    privacyHaven: '预览与裁剪在本地完成；仅在点击「应用/设为头像」时上传同步至 Haven。',
    photoHintHaven: '在左侧预览中直接拖拽照片可调整位置，滚轮可缩放；仅在点击「应用/设为头像」时上传同步至 Haven。',
  });
}
function detectDefaultLang(hint) {
  const list = hint ? [hint] : (navigator.languages || [navigator.language || 'en']);
  for (const l of list) {
    if (/zh[-_](tw|hk|mo|hant)/i.test(l)) return 'zh';
    if (/^zh/i.test(l)) return 'sc';
  }
  return 'en';
}
let LANG = (() => { try { const s = localStorage.getItem('prideFrame.lang'); if (s === 'sc' || s === 'zh' || s === 'en') return s; } catch (e) { } return detectDefaultLang(); })();
const isZH = () => LANG !== 'en';
const Lzh = (zh, en) => (LANG === 'en' ? en : (LANG === 'sc' ? toSC(zh) : zh));
const t = k => (I18N[LANG] || I18N.zh)[k];
const L2 = o => (LANG === 'en' ? o.en : (LANG === 'sc' ? toSC(o.zh) : o.zh));

/* ================================================================
   基本工具
   ================================================================ */
const C = 540, R = 530;
let UID = 0;
const f2 = n => Math.round(n * 100) / 100;
const rad = d => d * Math.PI / 180, deg = r => r * 180 / Math.PI;
let SHP = 2;   // 超橢圓指數：2＝圓形，越大越接近方形
const SHAPES = { circle: 2, rounded: 5, square: 26 };
const shK = (c, s, n) => n === 2 ? 1 : Math.pow(Math.pow(Math.abs(c), n) + Math.pow(Math.abs(s), n), -1 / n);
const P = (r, a) => { const t = rad(a), c = Math.cos(t), s = Math.sin(t), k = shK(c, s, SHP); return [C + r * c * k, C + r * s * k]; };
// 沿形狀取樣的折線（a0→a1）
function shPts(r, a0, a1, n) { const N = n || Math.max(8, Math.ceil(Math.abs(a1 - a0) / 1.5)), out = []; for (let i = 0; i <= N; i++) out.push(P(r, a0 + (a1 - a0) * i / N)); return out; }
const ptsD = (pts, close) => 'M' + pts.map(p => f2(p[0]) + ',' + f2(p[1])).join(' L') + (close ? ' Z' : '');
function shapeD(r, n) { const keep = SHP; if (n != null) SHP = n; const d = SHP === 2 ? `M${f2(C + r)},${C} A${r},${r} 0 1 1 ${f2(C - r)},${C} A${r},${r} 0 1 1 ${f2(C + r)},${C} Z` : ptsD(shPts(r, 0, 360, 240).slice(0, -1), true); SHP = keep; return d; }
const clipShape = r => SHP === 2 ? `<circle cx="${C}" cy="${C}" r="${r}"/>` : `<path d="${shapeD(r)}"/>`;
function polyLen(pts) { let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return L; }
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const $ = s => document.querySelector(s);
const clone = o => JSON.parse(JSON.stringify(o));
const isCJK = s => /[㐀-鿿豈-﫿]/.test(s);

function hexToRgb(h) { h = h.replace('#', ''); if (h.length === 3) h = h.split('').map(c => c + c).join(''); const n = parseInt(h, 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
const s2l = c => { c /= 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
const l2s = v => { v = Math.max(0, Math.min(1, v)); return v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055; };
function toLab(hex) {
  const [r, g, b] = hexToRgb(hex).map(s2l);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s, 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s];
}
function fromLab([L, a, b]) {
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b, m_ = L - 0.1055613458 * a - 0.0638541728 * b, s_ = L - 0.0894841775 * a - 1.2914855480 * b;
  const l = l_ ** 3, m = m_ ** 3, s = s_ ** 3;
  return '#' + [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s].map(v => Math.round(l2s(v) * 255).toString(16).padStart(2, '0')).join('').toUpperCase();
}
const lum = hex => { const [r, g, b] = hexToRgb(hex).map(s2l); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const mixLab = (h1, h2, k) => { const a = toLab(h1), b = toLab(h2); return fromLab(a.map((v, i) => v + (b[i] - v) * k)); };
let TONE = { sat: 1, comp: 0, target: .72, lift: 0, warm: 0, dark: 0 };
const toneCache = new Map();
function tone(hex) {
  if (!hex || hex === 'none') return hex;
  const key = hex + JSON.stringify(TONE);
  if (toneCache.has(key)) return toneCache.get(key);
  let [L, a, b] = toLab(hex); const ch = Math.hypot(a, b);
  if (ch > 0.03) { a *= TONE.sat; b *= TONE.sat; L = L + (TONE.target - L) * TONE.comp; L = L + (1 - L) * TONE.lift; a += TONE.warm * .25; b += TONE.warm; }
  else if (L < 0.4) L = L + (0.36 - L) * TONE.dark;
  const out = fromLab([L, a, b]); toneCache.set(key, out); return out;
}
const isWhite = h => lum(h) > 0.9 && Math.hypot(...toLab(h).slice(1)) < 0.03;
const same = (a, b) => a && b && a.toLowerCase() === b.toLowerCase();
const mctx = document.createElement('canvas').getContext('2d');
function textWidth(txt, fs, weight, family, sp) { mctx.font = `${weight} ${fs}px ${family}`; return mctx.measureText(txt).width + sp * fs * Math.max(0, [...txt].length - 1); }

/* ================================================================
   旗幟資料（色碼由上到下）
   ================================================================ */
const GROUPS = [['core', '彩虹與綜合', 'Rainbow & combined'], ['pond', '小池風格', 'Pond Originals'], ['gender', '性別認同', 'Gender'], ['sex', '性徵', 'Sex characteristics'], ['orient', '性傾向與浪漫傾向', 'Orientation'], ['ace', '無性戀光譜', 'Ace spectrum'], ['aro', '無浪漫光譜', 'Aro spectrum'], ['relation', '關係結構', 'Relationships'], ['community', '社群', 'Community'], ['rights', '聲援與人權', 'Solidarity'], ['other', '其他', 'Other'], ['mine', '自訂旗幟', 'Your flags'], ['mix', '色帶組合', 'Colour sets']];
const GORDER = Object.fromEntries(GROUPS.map((g, i) => [g[0], i]));
const inG = (f, g) => Array.isArray(f.g) ? f.g.includes(g) : f.g === g;
const FLAGS = [
  { id: 'rainbow', g: 'core', zh: '彩虹旗', en: 'Rainbow', c: ['#E40303', '#FF8C00', '#FFED00', '#008026', '#004CFF', '#732982'] },
  { id: 'progress-intersex', g: 'core', zh: '間性人共融進步旗', en: 'Intersex-Inclusive Progress', c: ['#E22016', '#F28917', '#EFE524', '#78B82A', '#2C58A4', '#6D2380'], decor: 'progress-intersex' },
  { id: 'progress', g: 'core', zh: '進步驕傲旗', en: 'Progress Pride', c: ['#E40303', '#FF8C00', '#FFED00', '#008026', '#004DFF', '#750787'], decor: 'progress' },
  { id: 'philly', g: 'core', zh: '費城彩虹旗', en: 'Philadelphia', c: ['#000000', '#784F17', '#E40303', '#FF8C00', '#FFED00', '#008026', '#004CFF', '#732982'] },
  { id: 'baker8', g: 'core', zh: '1978 八色彩虹旗', en: '1978 Rainbow', c: ['#FF69B4', '#FF0000', '#FF8E00', '#FFFF00', '#008E00', '#00C0C0', '#400098', '#8E008E'] },
  { id: 'baker9', g: 'core', zh: '2017 九色彩虹旗', en: '2017 Rainbow', c: ['#CD66FF', '#FF6599', '#FF0000', '#FF8E00', '#FFFF00', '#008E00', '#00C0C0', '#400098', '#8E008E'] },
  { id: 'pastel', g: 'core', zh: '粉彩彩虹', en: 'Pastel Rainbow', c: ['#F59679', '#F9CE7B', '#FCF37C', '#9FFD7C', '#7BA1FB', '#AC7CFA'] },
  { id: 'queer', g: 'core', zh: '酷兒', en: 'Queer', c: ['#000000', '#9AD9EA', '#00A3E8', '#B5E51D', '#FFFFFF', '#FFC90E', '#FC6667', '#FEAEC9', '#000000'] },
  { id: 'questioning', g: ['core', 'gender', 'orient', 'relation', 'other'], zh: '探索中', en: 'Questioning', c: ['#EC732E', '#F4EB24', '#55B047', '#4B63AD'], decor: 'question', prefer: 'flag' },
  { id: 'pond-moss', g: 'pond', zh: '青苔小池', en: 'Pond Moss', c: ['#164530', '#2E7D54', '#67C28E', '#CBE9D6', '#F4F8F4'] },
  { id: 'pond-cocoa', g: 'pond', zh: '奶霜可可', en: 'Cream Cocoa', c: ['#4A2E21', '#8A5A44', '#C49A7C', '#EAD9CC', '#FBF6F1'] },
  { id: 'pond-mint', g: 'pond', zh: '薄荷紙張', en: 'Mint Paper', c: ['#1B5E4A', '#4AA88C', '#93D9C1', '#D6F3E7', '#F4FBF8'] },
  { id: 'pond-night', g: 'pond', zh: '夜色可可', en: 'Night Cocoa', c: ['#1B1816', '#332C27', '#67C28E', '#C49A7C', '#F2E9DF'] },
  { id: 'pond-duo', g: 'pond', zh: '蛙蛙與可可', en: 'Nagi & Cocoa', c: ['#2E7D54', '#79CA9A', '#FAF5EE', '#C49A7C', '#5B3A29'] },
  { id: 'trans', g: 'gender', zh: '跨性別', en: 'Transgender', c: ['#5BCEFA', '#F5A9B8', '#FFFFFF', '#F5A9B8', '#5BCEFA'] },
  { id: 'nonbinary', g: 'gender', zh: '非二元', en: 'Non-binary', c: ['#FCF434', '#FFFFFF', '#9C59D1', '#2C2C2C'] },
  { id: 'intersex', g: 'sex', zh: '間性人（又稱雙性人）', en: 'Intersex', c: ['#FFD800'], decor: 'circle' },
  { id: 'genderqueer', g: 'gender', zh: '性別酷兒', en: 'Genderqueer', c: ['#B57EDC', '#FFFFFF', '#4A8123'] },
  { id: 'genderfluid', g: 'gender', zh: '性別流動', en: 'Genderfluid', c: ['#FF76A4', '#FFFFFF', '#C011D7', '#000000', '#2F3CBE'] },
  { id: 'genderflux', g: 'gender', zh: '性別波動', en: 'Genderflux', c: ['#F47594', '#F2A2B9', '#CECECE', '#7CE0F6', '#3DCCF8', '#FFF48E'] },
  { id: 'agender', g: 'gender', zh: '無性別', en: 'Agender', c: ['#000000', '#BCC4C7', '#FFFFFF', '#B7F684', '#FFFFFF', '#BCC4C7', '#000000'] },
  { id: 'bigender', g: 'gender', zh: '雙性別', en: 'Bigender', c: ['#C479A2', '#EDA5CD', '#D6C7E8', '#FFFFFF', '#D6C7E8', '#9AC7E8', '#6D82D1'] },
  { id: 'pangender', g: 'gender', zh: '泛性別', en: 'Pangender', c: ['#FFF798', '#FEDDCD', '#FFEBFB', '#FFFFFF', '#FFEBFB', '#FEDDCD', '#FFF798'] },
  { id: 'demigender', g: 'gender', zh: '半性別', en: 'Demigender', c: ['#7F7F7F', '#C4C4C4', '#FBFF75', '#FFFFFF', '#FBFF75', '#C4C4C4', '#7F7F7F'] },
  { id: 'demiboy', g: 'gender', zh: '半男性', en: 'Demiboy', c: ['#7F7F7F', '#C4C4C4', '#9DD7EA', '#FFFFFF', '#9DD7EA', '#C4C4C4', '#7F7F7F'] },
  { id: 'demigirl', g: 'gender', zh: '半女性', en: 'Demigirl', c: ['#7F7F7F', '#C4C4C4', '#FDADC8', '#FFFFFF', '#FDADC8', '#C4C4C4', '#7F7F7F'] },
  { id: 'transfem', g: 'gender', zh: '跨女性', en: 'Transfeminine', c: ['#74DFFF', '#FFE1ED', '#FFB5D6', '#FE8CBF', '#FFB5D6', '#FFE1ED', '#74DFFF'] },
  { id: 'transmasc', g: 'gender', zh: '跨男性', en: 'Transmasculine', c: ['#FF8BBF', '#CDF5FF', '#9AEDFF', '#76E0FF', '#9AEDFF', '#CDF5FF', '#FF8BBF'] },
  { id: 'neutrois', g: 'gender', zh: '中性', en: 'Neutrois', c: ['#FFFFFF', '#2F9D1D', '#000000'] },
  { id: 'maverique', g: 'gender', zh: '獨性', en: 'Maverique', c: ['#FFF433', '#FFFFFF', '#F49621'] },
  { id: 'gnc', g: 'gender', zh: '性別不從眾', en: 'Gender Nonconforming', c: ['#50284D', '#96467B', '#5C96F7', '#FFE6F7', '#5C96F7', '#96467B', '#50284D'], w: [4, 1, 1, 1, 1, 1, 4] },
  { id: 'xenogender', g: 'gender', zh: '異種性別', en: 'Xenogender', c: ['#FF6691', '#FF9897', '#FFB783', '#FBFEA7', '#84BBFF', '#9D84FF', '#A316FE'] },
  { id: 'genderfae', g: 'gender', zh: '仙子性別', en: 'Genderfae', c: ['#97C3A5', '#C3DEAE', '#F9FACD', '#FFFFFF', '#FCA2C4', '#DB8AE4', '#A97EDD'] },
  { id: 'genderfaun', g: 'gender', zh: '牧神性別', en: 'Genderfaun', c: ['#FDC689', '#FFF09B', '#FAF9CD', '#FFFFFF', '#8EDED9', '#8CACDE', '#9782EC'] },
  { id: 'gendervoid', g: 'gender', zh: '虛空性別', en: 'Gendervoid', c: ['#08114A', '#4A484B', '#000000', '#4A484B', '#08114A'] },
  { id: 'graygender', g: 'gender', zh: '灰性別', en: 'Graygender', c: ['#BFBEBE', '#FFFFFF', '#082384', '#FFFFFF', '#515151'], w: [4, 1, 4, 1, 4] },
  { id: 'trigender', g: 'gender', zh: '三性別', en: 'Trigender', c: ['#FF95C5', '#9581FF', '#67D966', '#9581FF', '#FF95C5'] },
  { id: 'polygender', g: 'gender', zh: '多性別', en: 'Polygender', c: ['#000000', '#939393', '#ED94C5', '#F5ED81', '#64BBE6'] },
  { id: 'multigender', g: 'gender', zh: '複數性別', en: 'Multigender', c: ['#3F47CC', '#00A3E8', '#FB7F27', '#00A3E8', '#3F47CC'] },
  { id: 'androgyne', g: 'gender', zh: '兩性兼具', en: 'Androgyne', c: ['#FE007F', '#9832FF', '#00B8E7'] },
  { id: 'boyflux', g: 'gender', zh: '男性波動', en: 'Boyflux', c: ['#D6E9F9', '#6FABF5', '#02366F', '#9FEDAA', '#02366F', '#6FABF5', '#D6E9F9'] },
  { id: 'girlflux', g: 'gender', zh: '女性波動', en: 'Girlflux', c: ['#F9E6D6', '#F3526C', '#C00310', '#E9C587', '#C00310', '#F3526C', '#F9E6D6'] },
  { id: 'aporagender', g: 'gender', zh: '離性別', en: 'Aporagender', c: ['#F37CCA', '#E1BDF0', '#FFF982', '#E1BDF0', '#7BBBDD'] },
  { id: 'transneutral', g: 'gender', zh: '跨中性', en: 'Transneutral', c: ['#74DFFF', '#FFFDB3', '#FFFC75', '#FFF200', '#FFFC75', '#FFFDB3', '#FE8CBF'] },
  { id: 'lesbian', g: 'orient', zh: '女同志', en: 'Lesbian', c: ['#D52D00', '#FF9A56', '#FFFFFF', '#D362A4', '#A30262'] },
  { id: 'lesbian7', g: 'orient', zh: '女同志（七色）', en: 'Lesbian (7-stripe)', c: ['#D52D00', '#EF7627', '#FF9A56', '#FFFFFF', '#D162A4', '#B55690', '#A30262'] },
  { id: 'gay', g: 'orient', zh: '男同志', en: 'Gay men', c: ['#078D70', '#26CEAA', '#98E8C1', '#FFFFFF', '#7BADE2', '#5049CC', '#3D1A78'] },
  { id: 'bi', g: 'orient', zh: '雙性戀', en: 'Bisexual', c: ['#D60270', '#9B4F96', '#0038A8'], w: [2, 1, 2] },
  { id: 'pan', g: 'orient', zh: '泛性戀', en: 'Pansexual', c: ['#FF218C', '#FFD800', '#21B1FF'] },
  { id: 'polysexual', g: 'orient', zh: '多性戀', en: 'Polysexual', c: ['#F714BA', '#01D66A', '#1594F6'] },
  { id: 'multisexual', g: 'orient', zh: '多性戀光譜', en: 'Multisexual', c: ['#724EC8', '#FFFFFF', '#A0EFFE', '#FF3D9A'] },
  { id: 'omni', g: 'orient', zh: '全性戀', en: 'Omnisexual', c: ['#FE9ACE', '#FF53BF', '#200044', '#6760FE', '#8EA6FF'] },
  { id: 'abrosexual', g: 'orient', zh: '流性戀', en: 'Abrosexual', c: ['#46D294', '#A3E9CA', '#FFFFFF', '#F78BB3', '#EE1766'] },
  { id: 'biromantic', g: 'orient', zh: '雙浪漫', en: 'Biromantic', c: ['#E55AA2', '#A48CBA', '#597DC6'], w: [2, 1, 2], decor: 'romheart', heart: ['#D70170', '#734F95', '#0038A7'] },
  { id: 'panromantic', g: 'orient', zh: '泛浪漫', en: 'Panromantic', c: ['#FF90C6', '#FFEC80', '#90D8FF'], decor: 'romheart', heart: ['#FF218C', '#FFD800', '#21B1FF'] },
  { id: 'polyromantic', g: 'orient', zh: '多浪漫', en: 'Polyromantic', c: ['#F983DB', '#78E8AE', '#82C3FB'], decor: 'romheart', heart: ['#F714BA', '#01D66A', '#1594F6'] },
  { id: 'homoromantic', g: 'orient', zh: '同浪漫', en: 'Homoromantic', c: ['#F28181', '#FFC680', '#FFF680', '#80C093', '#80A6FF', '#BA83C3'] },
  { id: 'lesromantic', g: 'orient', zh: '女同浪漫', en: 'Lesromantic', c: ['#EB9580', '#FECDAB', '#FFFFFF', '#E8B1D1', '#D27FAF'], decor: 'romheart', heart: ['#D52D00', '#FD9856', '#FFFFFF', '#D162A3', '#A30161'] },
  { id: 'gayromantic', g: 'orient', zh: '男同浪漫', en: 'Gay homoromantic', c: ['#A8D7CD', '#B3EEE1', '#DBF7E9', '#FFFFFF', '#D1E2F5', '#C2BFED', '#BBAFD0'], decor: 'romheart', heart: ['#078D70', '#26CEAA', '#98E8C1', '#FFFFFF', '#7BADE2', '#5049CC', '#3D1A78'] },
  { id: 'omniromantic', g: 'orient', zh: '全浪漫', en: 'Omniromantic', c: ['#FFC8E4', '#FFA1DB', '#887399', '#ABA7FF', '#C0CEFF'], decor: 'romheart', heart: ['#FE9ACE', '#FF53BF', '#200044', '#6760FE', '#8EA6FF'] },
  { id: 'multiromantic', g: 'orient', zh: '多浪漫光譜', en: 'Multiromantic', c: ['#9C77E9', '#DCDCDC', '#C0F0FC', '#FFA4EA'], decor: 'romheart', heart: ['#724EC8', '#FFFFFF', '#A0EFFE', '#FF3D9A'] },
  { id: 'abroromantic', g: 'orient', zh: '流浪漫', en: 'Abroromantic', c: ['#BAE5C9', '#DAF2E4', '#FBFBFB', '#F3CADB', '#ECA2B7'] },
  { id: 'sapphic', g: 'orient', zh: '莎芙（Sapphic）', en: 'Sapphic', c: ['#FD8BA8', '#FBF2FF', '#FD8BA8'], decor: 'emblem', emblem: 'violet' },
  { id: 'achillean', g: 'orient', zh: '阿基里斯（Achillean）', en: 'Achillean', c: ['#9AC6E9', '#FAFDEA', '#9AC6E9'], decor: 'emblem', emblem: 'carnation' },
  { id: 'androsexual', g: 'orient', zh: '慕男性', en: 'Androsexual', c: ['#00CCFF', '#603524', '#B899DF'] },
  { id: 'gynesexual', g: 'orient', zh: '慕女性', en: 'Gynesexual', c: ['#F5A9B8', '#8F3F2B', '#5B943A'] },
  { id: 'autosexual', g: 'orient', zh: '自性戀', en: 'Autosexual', c: ['#99D9EA', '#7F7F7F'] },
  { id: 'ace', g: 'ace', zh: '無性戀', en: 'Asexual', c: ['#000000', '#A3A3A3', '#FFFFFF', '#800080'] },
  { id: 'ace-spectrum', g: 'ace', zh: '無性戀光譜旗', en: 'Ace spectrum', c: ['#151847', '#7657AE', '#DA92B4', '#FFECED'] },
  { id: 'apothisexual', g: 'ace', zh: '厭性戀（Sex-repulsed）', en: 'Sex-repulsed / Apothisexual', c: ['#660066', '#FFFFFF', '#000000', '#FFFFFF', '#9C2423'], decor: 'xmark', prefer: 'flag' },
  { id: 'graysexual', g: 'ace', zh: '灰性戀', en: 'Graysexual', c: ['#740194', '#AEB1AA', '#FFFFFF', '#AEB1AA', '#740194'] },
  { id: 'demisexual', g: 'ace', zh: '半性戀', en: 'Demisexual', c: ['#FFFFFF', '#6E0070', '#D2D2D2'], w: [2, 1, 2], decor: 'hoist', decorColor: '#000000' },
  { id: 'aceflux', g: 'ace', zh: '無性波動（Aceflux）', en: 'Aceflux', c: ['#C82067', '#EC6D87', '#F9D1E1', '#91479B', '#800080'] },
  { id: 'acespike', g: 'ace', zh: '無性突發（Acespike）', en: 'Acespike', c: ['#000000', '#FFFFFF', '#000000'], w: [1, 2, 1], decor: 'spike', decorColor: '#800080', prefer: 'flag' },
  { id: 'aegosexual', g: 'ace', zh: '無我性戀（Aego）', en: 'Aegosexual', c: ['#000000', '#A3A3A3', '#FFFFFF', '#800080'], decor: 'aego', prefer: 'flag' },
  { id: 'cupiosexual', g: 'ace', zh: '渴性戀（Cupio）', en: 'Cupiosexual', c: ['#A0A0A0', '#C8BFE6', '#FFFFFF', '#FFB3DA'] },
  { id: 'fraysexual', g: 'ace', zh: '褪性戀（Fray）', en: 'Fraysexual', c: ['#3D69B3', '#9AE6DC', '#FFFFFF', '#636363'] },
  { id: 'akoisexual', g: 'ace', zh: '單向性戀（Litho / Akoi）', en: 'Lithosexual / Akoisexual', c: ['#F9485E', '#FEA06A', '#FEF44C', '#FFFFFF', '#000000'] },
  { id: 'alloace', g: 'ace', zh: '有浪漫的無性戀（Alloace）', en: 'Alloace', c: ['#C40000', '#F96C6C', '#FFFFFF', '#800080'] },
  { id: 'reciprosexual', g: 'ace', zh: '互性戀（Recipro）', en: 'Reciprosexual', c: ['#E84771', '#EFB2DB', '#CCB1FE', '#FFFFFF', '#000000'] },
  { id: 'aroace', g: ['ace', 'aro'], zh: '無性無浪漫（Aroace）', en: 'Aroace', c: ['#E28C00', '#ECCD00', '#FFFFFF', '#62AEDC', '#203856'] },
  { id: 'aroace-spectrum', g: ['ace', 'aro'], zh: '無性無浪漫光譜旗', en: 'Aroace spectrum', c: ['#79C49B', '#EAFDFB', '#635A9F', '#11263E'] },
  { id: 'aspec', g: ['ace', 'aro'], zh: 'A-spec 光譜旗', en: 'A-spec', c: ['#000000', '#3DA542', '#800080', '#999999'], decor: 'aspec', prefer: 'flag' },
  { id: 'aroaceflux', g: ['ace', 'aro'], zh: '無性無浪漫波動', en: 'Aroaceflux', c: ['#F8575D', '#FE7C85', '#FFCDE5', '#6B8FD5', '#3B3F94'] },
  { id: 'aro', g: 'aro', zh: '無浪漫傾向', en: 'Aromantic', c: ['#3DA542', '#A7D379', '#FFFFFF', '#A9A9A9', '#000000'] },
  { id: 'aro-spectrum', g: 'aro', zh: '無浪漫光譜旗', en: 'Aro spectrum', c: ['#3F9F52', '#97CF7C', '#F2FCCF', '#186264', '#052127'] },
  { id: 'grayromantic', g: 'aro', zh: '灰浪漫', en: 'Grayromantic', c: ['#339933', '#B3B3B3', '#FFFFFF', '#B3B3B3', '#339933'] },
  { id: 'demiromantic', g: 'aro', zh: '半浪漫', en: 'Demiromantic', c: ['#FFFFFF', '#338B37', '#D2D2D2'], w: [2, 1, 2], decor: 'hoist', decorColor: '#000000' },
  { id: 'aroflux', g: 'aro', zh: '無浪漫波動（Aroflux）', en: 'Aroflux', c: ['#D5205C', '#EB736F', '#EFE6B0', '#A9D275', '#3CA648'] },
  { id: 'apothiromantic', g: 'aro', zh: '厭浪漫（Romance-repulsed）', en: 'Romance-repulsed / Apothiromantic', c: ['#008000', '#FFFFFF', '#000000', '#FFFFFF', '#9C2423'], decor: 'xmark', prefer: 'flag' },
  { id: 'arospike', g: 'aro', zh: '無浪漫突發（Arospike）', en: 'Arospike', c: ['#000000', '#FFFFFF', '#000000'], w: [1, 2, 1], decor: 'spike', decorColor: '#3DA542', prefer: 'flag' },
  { id: 'aegoromantic', g: 'aro', zh: '無我浪漫（Aego）', en: 'Aegoromantic', c: ['#000000', '#959595', '#FFFFFF', '#087D16'], decor: 'aego', prefer: 'flag' },
  { id: 'cupioromantic', g: 'aro', zh: '渴浪漫（Cupio）', en: 'Cupioromantic', c: ['#FCA9A3', '#FDC5C0', '#FFFFFF', '#C8BFE6', '#A0A0A0'] },
  { id: 'frayromantic', g: 'aro', zh: '褪浪漫（Fray）', en: 'Frayromantic', c: ['#636363', '#BABABA', '#FFFFFF', '#94E7D2', '#226C90'] },
  { id: 'lithromantic', g: 'aro', zh: '單向浪漫（Litho / Akoi）', en: 'Lithromantic / Akoiromantic', c: ['#E94A53', '#F79F5F', '#F9F746', '#FFFFFF', '#2A2A2A'] },
  { id: 'quoiromantic', g: 'aro', zh: '疑浪漫（Quoi）', en: 'Quoiromantic', c: ['#000000', '#FFFFFF', '#97DE30', '#4DCFE4'] },
  { id: 'alloaro', g: 'aro', zh: '有性的無浪漫（Alloaro）', en: 'Alloaro', c: ['#3DA542', '#A8D379', '#FFFFFF', '#FAE34B', '#E8BA00'] },
  { id: 'recipromantic', g: 'aro', zh: '互向浪漫（Recipro）', en: 'Recipromantic', c: ['#E84771', '#EFB2DB', '#ADF6B1', '#FFFFFF', '#000000'] },
  { id: 'bellusromantic', g: 'aro', zh: '喜浪漫舉動（Bellus）', en: 'Bellusromantic', c: ['#9E5AAF', '#D38DE3', '#E8B5F7', '#F9E0FE', '#FFFFFF', '#FED8F1', '#FCC3E4', '#F7A9D9', '#E685C2'] },
  { id: 'polyam', g: 'relation', zh: '多重伴侶', en: 'Polyamory (2022)', c: ['#009FE3', '#E50051', '#340C46'], decor: 'polyam' },
  { id: 'polyam-pi', g: 'relation', zh: '多重伴侶（π 舊版）', en: 'Polyamory (π, 1995)', c: ['#0000FF', '#FF0000', '#000000'], decor: 'pi' },
  { id: 'open', g: 'relation', zh: '開放式關係', en: 'Open relationship', c: ['#71EF71', '#C3C3C3', '#FFBC51'], decor: 'openheart', decorColor: '#FF2067' },
  { id: 'open-2015', g: 'relation', zh: '開放式關係（2015 原版配色）', en: 'Open relationship (2015 colours)', c: ['#B5E51D', '#C3C3C3', '#FFA346'], decor: 'openheart', decorColor: '#DB0F0F' },
  { id: 'qpr', g: 'relation', zh: '酷兒柏拉圖（QPR）', en: 'Queerplatonic', c: ['#FFF87D', '#FFAEDE', '#FFFFFF', '#7F7F7F', '#0F0F0F'] },
  { id: 'qpr-heart', g: 'relation', zh: '酷兒柏拉圖（愛心版）', en: 'Queerplatonic (heart)', c: ['#FF93C9', '#2A2A2A', '#7F7F7F', '#FFFFFF', '#7F7F7F', '#2A2A2A', '#FF93C9'], decor: 'heart', decorColor: '#FFF200' },
  { id: 'polyfidelity', g: 'relation', zh: '封閉式多重伴侶', en: 'Polyfidelity', c: ['#E3E359', '#C79461', '#9630DA'] },
  { id: 'aroamory', g: ['relation', 'aro'], zh: '無浪漫的多重關係（Aroamory）', en: 'Aroamory', c: ['#ED1B24', '#3DA542', '#A8D379', '#FFFFFF', '#A9A9A9', '#000000'] },
  { id: 'singleish', g: 'relation', zh: '類單身（Singleish）', en: 'Singleish', c: ['#70397D', '#A5FFFF', '#7D7A8D', '#A5FFFF', '#70397D'] },
  { id: 'group-rel', g: 'relation', zh: '群體關係', en: 'Group relationship', c: ['#ADAEFF', '#C7BFE6', '#FEAEC9', '#9AD9EA', '#EFE3AF', '#FFFFA5'] },
  { id: 'ally', g: 'community', zh: '異性戀盟友', en: 'Straight Ally', c: ['#000000', '#FFFFFF', '#000000', '#FFFFFF', '#000000', '#FFFFFF'], decor: 'ally' },
  { id: 'disability', g: 'community', zh: '身心障礙驕傲', en: 'Disability Pride', c: ['#CF7280', '#EEDE77', '#E8E8E8', '#7BC2E0', '#3BB07D'], decor: 'disability', bg: '#595959' },
  { id: 'bear', g: 'community', zh: '熊族', en: 'Bear', c: ['#623804', '#D56300', '#FEDD63', '#FEE6B8', '#FFFFFF', '#555555', '#000000'] },
  { id: 'leather', g: 'community', zh: '皮革驕傲旗', en: 'Leather Pride', c: ['#000000', '#2A2A7F', '#000000', '#2A2A7F', '#FFFFFF', '#2A2A7F', '#000000', '#2A2A7F', '#000000'], decor: 'cantonheart', decorColor: '#E4002B' },
  { id: 'butch', g: 'community', zh: 'T（Butch）', en: 'Butch', c: ['#D62C00', '#F07528', '#FF9B57', '#FFFCEE', '#FFCD88', '#FFAD09', '#A16F00'] },
  { id: 'femme', g: 'community', zh: 'P（Femme）', en: 'Femme', c: ['#8D25AC', '#A359BB', '#C384D7', '#FFFFFF', '#E7BFE8', '#CF72C2', '#A12B96'] },
  { id: 'femboy', g: 'community', zh: 'Femboy', en: 'Femboy', c: ['#D460A7', '#E4ADCD', '#FFFFFF', '#57CEF8', '#FFFFFF', '#E4ADCD', '#D460A7'] },
  { id: 'tomboy', g: 'community', zh: 'Tomboy', en: 'Tomboy', c: ['#2F3FB9', '#613A03', '#FEFEFE', '#F1A9B7', '#FEFEFE', '#613A03', '#2F3FB9'] },
  { id: 'unlabeled', g: 'other', zh: '不設標籤', en: 'Unlabeled', c: ['#DCFDE0', '#FDFEF6', '#D8F0FA', '#FEE0BC'] },
  { id: 'za', g: ['core', 'rights'], zh: '南非驕傲旗', en: 'South Africa Pride', c: ['#E40303', '#FF8C00', '#FFED00', '#008026', '#004DFF', '#750787'], decor: 'za' },
  { id: 'suffrage', g: 'rights', zh: '女權三色（紫白綠）', en: "Women's rights colours", c: ['#6B2D8F', '#FFFFFF', '#2E8B4A'] },
  { id: 'gbv-purple', g: 'rights', zh: '終止性別暴力（紫）', en: 'End GBV purple', c: ['#7A2E8E'] },
  { id: 'orange-world', g: 'rights', zh: '橘色世界（終止對女性暴力）', en: 'Orange the World', c: ['#F58220'] },
  { id: 'green-scarf', g: 'rights', zh: '綠色頭巾（墮胎權）', en: 'Green scarf', c: ['#1E9E4F'] },
  { id: 'poc', g: 'mix', zh: '黑棕（有色人種）', en: 'Black & Brown', c: ['#000000', '#784F17', '#000000'] },
  { id: 'chevron', g: 'mix', zh: '進步旗箭頭五色', en: 'Progress chevron', c: ['#FFFFFF', '#F5A9B8', '#5BCEFA', '#784F17', '#000000'] },
  { id: 'pi12', g: 'mix', zh: '進步旗十二色', en: 'Progress, all 12', c: ['#FDD817', '#FFFFFF', '#F4AEC8', '#7BCCE5', '#945516', '#000000', '#E22016', '#F28917', '#EFE524', '#78B82A', '#2C58A4', '#6D2380'] },
];
const EMBLEMS = {
  // 莎芙旗的紫羅蘭（Commons，公眾領域）；阿基里斯旗的綠康乃馨（Kautr、Intervex，CC0）
  violet: { vb: "656.2 330.6 288.9 298.5", w: .1806, h: .3109, body: "<path fill=\"#c76bc5\" d=\"m 856.40048,629.09862 c -8.11414,-0.78461 -15.88646,-3.62855 -22.96048,-8.40148 -3.85315,-2.59977 -11.24781,-9.99328 -13.70003,-13.69788 -8.77043,-13.2497 -14.36986,-38.28647 -16.52269,-73.87821 l -0.28067,-4.64 2.6904,-2.62515 c 4.91987,-4.80058 9.60934,-8.20455 15.59008,-11.31645 l 3.45709,-1.79879 3.42291,0.92506 c 14.3136,3.86838 31.37606,9.76 42.5983,14.70906 13.26282,5.84892 23.04605,12.13859 27.77411,17.85596 2.24906,2.71965 5.436,9.18957 7.25588,14.73031 5.34598,16.27625 5.18227,32.91977 -0.44586,45.33238 -2.3577,5.19978 -6.88826,10.57808 -11.53933,13.69863 -4.5728,3.06803 -14.31222,6.8136 -21.14614,8.13232 -6.22685,1.2016 -10.92131,1.48403 -16.19357,0.97424 z\"/><path fill=\"#c76bc5\" d=\"m 702.72,515.5049 c -12.31085,-0.58644 -22.75331,-2.51332 -27.688,-5.10909 -8.1273,-4.2752 -14.6592,-13.99347 -17.22019,-25.62039 -1.26077,-5.72396 -1.60547,-9.23904 -1.58237,-16.13542 0.0341,-10.18157 1.57306,-20.23046 4.45952,-29.12 3.39718,-10.4625 12.15005,-19.02643 22.51104,-22.02515 4.16003,-1.20403 7.38573,-1.60829 12.64,-1.5841 17.67536,0.0814 35.74637,8.58528 54.4,25.59962 8.84307,8.06595 19.11626,19.8896 25.52752,29.38022 2.06442,3.056 2.1687,3.30317 2.49341,5.90848 0.75667,6.07165 -0.91303,14.0553 -4.5176,21.60093 -2.07408,4.34179 -3.77802,6.87526 -5.30122,7.88214 -7.37881,4.87757 -24.22518,8.18548 -47.00211,9.22919 -7.69779,0.35273 -11.20493,0.35152 -18.72,-0.006 z\"/><path fill=\"#c76bc5\" d=\"m 877.75213,515.518 c -25.2745,-1.20887 -44.6409,-5.76784 -48.34173,-11.37997 -5.38429,-8.16496 -8.62432,-19.72208 -7.66778,-27.35069 0.37988,-3.02963 0.84567,-3.86445 6.06333,-10.86739 12.57111,-16.87245 27.64288,-31.01344 42.34723,-39.73197 17.6122,-10.44266 36.65549,-13.21552 50.44909,-7.34579 8.44058,3.59177 15.68336,11.55654 18.68922,20.55216 4.43533,13.27369 5.78646,31.68736 3.23414,44.07651 -1.40265,6.80874 -4.24499,13.45373 -7.7775,18.18266 -3.26848,4.37548 -7.61309,7.97248 -11.57306,9.58156 -2.40393,0.9768 -7.23891,2.20039 -11.17507,2.82807 -8.38326,1.33683 -23.38816,1.97424 -34.24787,1.45485 z\"/><circle fill=\"#f996c9\" cx=\"800.14044\" cy=\"495.73035\" r=\"21.451553\"/><path fill=\"#fff71e\" d=\"m 797.95018,508.46795 c -6.64791,-1.14 -11.64989,-8.09648 -10.45792,-14.54435 1.61609,-8.74228 10.57779,-13.32986 18.46134,-9.45056 4.77613,2.35024 7.6991,7.98595 6.85626,13.21942 -1.15088,7.14634 -7.82026,11.98262 -14.85968,10.77549 z\"/><path fill=\"#c76bc5\" d=\"m 795.84,466.87341 c -1.848,-0.1225 -3.97674,-0.32858 -4.73053,-0.45795 -3.19197,-0.54794 -11.66163,-7.24999 -21.02947,-16.64064 -18.05168,-18.09565 -30.84189,-37.9978 -35.20355,-54.77824 -2.04967,-7.88567 -2.4672,-16.12493 -1.14106,-22.51658 2.31991,-11.18134 9.07683,-20.4431 20.52669,-28.136 10.34666,-6.95168 21.45642,-11.15968 34.37792,-13.02115 4.93021,-0.71027 16.48826,-0.68928 22.08,0.0401 17.06378,2.22573 34.05059,10.16403 44.45741,20.77597 5.89453,6.01069 9.86566,13.55885 11.28822,21.45616 0.69248,3.84438 0.67907,11.1911 -0.0278,15.20496 -1.68429,9.56403 -5.63283,19.57898 -11.74653,29.7935 -9.89734,16.53607 -28.15856,36.60464 -41.33552,45.42666 -3.21881,2.15501 -4.12524,2.45805 -8.08195,2.70182 -1.58061,0.0974 -3.59382,0.22141 -4.47382,0.27562 -0.88,0.0542 -3.112,-0.003 -4.96,-0.12419 z\"/>" },
  carnation: { vb: "0 0 3200 1926.4", full: true, body: "<path d=\"m 86.427343,50.733357 c -0.290461,1.389628 0.781508,1.672247 1.754719,2.245218 0.530254,0.312175 0.945519,0.944148 1.590214,1.017737 0.633673,0.07233 0.987139,-0.394264 1.480544,-0.689989 0.324952,-0.194719 0.705945,-0.254653 1.041645,-0.426451 0.767525,-0.392838 1.182954,-1.081894 1.206588,-1.927175 -0.644201,0.353137 -1.209988,0.85729 -1.919223,1.083923 -1.866802,0.596659 -3.602548,-0.405395 -5.154487,-1.303263 z\" fill=\"#acdd4d\" fill-opacity=\"1\" stroke=\"none\" stroke-width=\"0.054835\" transform=\"matrix(42.689104 0 0 42.689104 -2249 -1069.1268)\"/><path d=\"m 100.95861,47.991609 c -0.27752,0.550653 -0.62605,1.091161 -1.152578,1.434812 -0.647656,0.422723 -1.510648,0.557836 -2.247192,0.755461 -1.364403,0.366078 -2.625443,0.91207 -3.356832,2.196579 -0.243631,0.427822 -0.349463,0.889588 -0.42678,1.370819 1.959418,-1.057657 4.372759,0.29748 6.126217,-1.49173 0.264035,-0.269349 0.478105,-0.578728 0.636415,-0.921008 0.22471,-0.485783 0.35719,-1.009238 0.44575,-1.535379 0.10205,-0.606201 0.19401,-1.220571 -0.025,-1.809554\" fill=\"#659533\" fill-opacity=\"1\" stroke=\"none\" stroke-width=\"0.054835\" transform=\"matrix(42.689104 0 0 42.689104 -2249 -1069.1268)\"/><path d=\"m 79.682643,47.662599 c -1.255337,2.582343 0.244454,5.100255 3.015923,5.57392 1.284783,0.219559 2.416741,-0.346228 3.619107,0.348256 -0.142297,-1.378167 -0.902035,-2.633887 -2.193398,-3.226599 -1.332051,-0.611354 -2.847086,-0.431496 -3.832032,-1.710741 -0.228552,-0.296876 -0.368546,-0.637401 -0.49993,-0.984836 h -0.10967\" fill=\"#659533\" fill-opacity=\"1\" stroke=\"none\" stroke-width=\"0.054835\" transform=\"matrix(42.689104 0 0 42.689104 -2249 -1069.1268)\"/><path d=\"m 90.5948,48.594794 c -1.219858,-0.413401 -1.368077,-1.329858 -1.151534,-2.467574 -1.115343,0.350506 -0.978969,1.170069 -0.570393,2.028072 0.127052,0.266826 0.190496,0.601649 0.488415,0.732814 0.429028,0.188906 0.895564,-0.0323 1.233512,-0.293312\" fill=\"#acdd4d\" fill-opacity=\"1\" stroke=\"none\" stroke-width=\"0.054835\" transform=\"matrix(42.689104 0 0 42.689104 -2249 -1069.1268)\"/><path d=\"m 92.459188,46.017548 c 0.153538,0.523125 0.367394,1.036161 0.366407,1.590213 -0.003,1.622786 -1.364074,2.398811 -2.72431,2.796584 v 0.109669 c 0.680721,0.400022 1.438101,0.588763 2.190656,0.238094 0.30576,-0.142461 0.534915,-0.397554 0.832395,-0.551037 0.299509,-0.154525 0.813586,-0.0879 0.977707,-0.43857 0.137746,-0.294354 -0.02972,-0.692456 -0.03186,-1.003205 -0.0088,-1.286045 -0.09311,-2.492798 -1.610996,-2.741748\" fill=\"#acdd4d\" fill-opacity=\"1\" stroke=\"none\" stroke-width=\"0.054835\" transform=\"matrix(42.689104 0 0 42.689104 -2249 -1069.1268)\"/><path d=\"m 89.552935,50.185008 c -1.388695,-0.389219 -2.347156,-1.484712 -2.387569,-2.961088 -0.0147,-0.53678 0.157212,-1.065553 0.249005,-1.590214 -1.655796,0.342389 -1.664899,1.584237 -1.54492,2.961088 0.03131,0.359059 -0.134455,0.834807 0.114496,1.142706 0.213088,0.263482 0.650726,0.254708 0.93691,0.406875 0.895016,0.475803 1.877713,1.181529 2.632078,0.04063\" fill=\"#acdd4d\" fill-opacity=\"1\" stroke=\"none\" stroke-width=\"0.054835\" transform=\"matrix(42.689104 0 0 42.689104 -2249 -1069.1268)\"/><path d=\"m 89.443265,45.249861 c 1.260491,0.314479 1.640498,1.122527 1.370874,2.357903 1.023769,-0.407752 1.041206,-1.10805 0.558713,-1.972687 -0.153647,-0.275381 -0.311681,-0.557672 -0.621554,-0.678144 -0.454966,-0.176898 -0.940584,0.02391 -1.308033,0.292928\" fill=\"#acdd4d\" fill-opacity=\"1\" stroke=\"none\" stroke-width=\"0.054835\" transform=\"matrix(42.689104 0 0 42.689104 -2249 -1069.1268)\"/><path d=\"m 92.514023,45.743376 c 0.749758,-0.423655 1.05327,-1.34225 0.435938,-2.054447 -0.278397,-0.321168 -0.689714,-0.443176 -1.010444,-0.707371 -0.272694,-0.224659 -0.431771,-0.593698 -0.760561,-0.747291 -0.486496,-0.227346 -0.949687,0.145148 -1.406681,0.264853 -0.423545,0.110931 -0.855974,0.08105 -1.26115,0.274065 -0.599017,0.285416 -1.737555,1.571735 -0.878456,2.209027 0.31574,0.234255 1.118469,-0.75261 1.426971,-0.909767 0.974362,-0.496257 2.550483,-0.431935 3.191285,0.580154 0.206234,0.325665 0.206399,0.721189 0.263098,1.090777\" fill=\"#acdd4d\" fill-opacity=\"1\" stroke=\"none\" stroke-width=\"0.054835\" transform=\"matrix(42.689104 0 0 42.689104 -2249 -1069.1268)\"/><path d=\"m 91.965673,41.521084 c 0.454527,0.628573 1.258627,0.914537 1.79102,1.48515 0.824389,0.883665 1.541136,2.493291 1.462997,3.724171 -0.03241,0.510788 -0.259096,0.994651 -0.402599,1.480544 1.044826,-0.08834 2.187586,-0.674031 2.16971,-1.864389 -0.0084,-0.556026 -0.296438,-1.045867 -0.34217,-1.590214 -0.03652,-0.434183 0.372274,-0.881472 0.170153,-1.297121 -0.207276,-0.426232 -0.751294,-0.344857 -1.068898,-0.630876 -0.306911,-0.276423 -0.429139,-0.704026 -0.733966,-0.991526 -0.868421,-0.819234 -2.015404,-0.652481 -3.046247,-0.315739\" fill=\"#acdd4d\" fill-opacity=\"1\" stroke=\"none\" stroke-width=\"0.054835\" transform=\"matrix(42.689104 0 0 42.689104 -2249 -1069.1268)\"/><path d=\"m 84.562954,47.498095 c 0.21775,-0.754146 0.207606,-1.567677 0.480245,-2.303069 0.70611,-1.904254 2.291882,-2.827455 4.071057,-3.509437 -0.572861,-0.707262 -1.909353,-0.775915 -2.686913,-0.393935 -0.454033,0.223069 -0.797684,0.61958 -1.261204,0.825266 -0.444328,0.197132 -1.074381,0.04645 -1.394124,0.479861 -0.317714,0.430674 0.06366,1.14627 -0.09015,1.666051 -0.344363,1.163323 -0.541221,2.696399 0.881088,3.235263\" fill=\"#acdd4d\" fill-opacity=\"1\" stroke=\"none\" stroke-width=\"0.054835\" transform=\"matrix(42.689104 0 0 42.689104 -2249 -1069.1268)\"/>" },
};
const FLAG = Object.fromEntries(FLAGS.map(x => [x.id, x]));
const getFlag = id => FLAG[id] || null;
const weightsOf = fl => fl.w || fl.c.map(() => 1);

/* ================================================================
   標語
   ================================================================ */
const SLOGANS = [
  { id: 'theme', zh: '精選', en: 'Featured', items: ['BE PROUD OF WHO YOU ARE', 'STAND WITH QUEERS', 'LOVE IS LOVE', 'LOVE WINS', 'HAPPY PRIDE', 'OUT AND PROUD'] },
  { id: 'classic', zh: '經典口號', en: 'Classics', items: ["WE'RE HERE, WE'RE QUEER", 'GAY IS GOOD', 'OUT OF THE CLOSETS, INTO THE STREETS', 'SILENCE = DEATH', 'BE BOLD, BE PROUD', 'PRIDE IS A PROTEST', 'QUEER AND HERE', 'BORN THIS WAY', 'LOVE HAS NO GENDER', 'EQUALITY FOR ALL', 'HUMAN RIGHTS FOR ALL', 'LOVE IS A HUMAN RIGHT', 'EXISTENCE IS RESISTANCE', 'QUEER JOY IS RESISTANCE', 'YOU ARE VALID', 'FREE TO BE ME', 'VISIBILITY MATTERS', 'RAINBOWS REIGN'] },
  { id: 'trans', zh: '跨性別與多元性別', en: 'Trans & gender', items: ['TRANS RIGHTS ARE HUMAN RIGHTS', 'PROTECT TRANS KIDS', 'PROTECT THE DOLLS', 'TRANS JOY', 'TRANS IS BEAUTIFUL', 'NONBINARY AND PROUD', 'GENDER IS A SPECTRUM', 'INTERSEX INCLUSION', 'RESPECT MY PRONOUNS'] },
  { id: 'ally', zh: '盟友', en: 'Allies', items: ['PROUD ALLY', 'FREE MOM HUGS', 'FREE DAD HUGS', 'SAFE SPACE', 'YOU ARE WELCOME HERE', 'LOVE YOUR NEIGHBOR'] },
  { id: 'aspec', zh: '無性與無浪漫', en: 'Ace & aro', items: ['ACE AND PROUD', 'ARO AND PROUD', 'AROACE AND PROUD', 'NOTHING IS MISSING', 'NO ROMANCE NEEDED', 'ACE IS VALID', 'ARO IS VALID', 'LOVE COMES IN MANY FORMS'] },
  { id: 'rel', zh: '關係結構', en: 'Relationships', items: ['LOVE IS NOT A HIERARCHY', 'LOVE IS NOT A PIE', 'FRIENDSHIP IS LOVE TOO', 'PLATONIC LOVE IS REAL LOVE', 'MORE LOVE, NOT LESS', 'OUR RELATIONSHIP, OUR RULES', 'ALL LOVE IS VALID'] },
  { id: 'rights', zh: '聲援與人權', en: 'Solidarity', items: ['STAND WITH AFGHAN WOMEN', 'BREAD, WORK, FREEDOM', 'LET AFGHAN GIRLS LEARN', 'WOMAN, LIFE, FREEDOM', "WOMEN'S RIGHTS ARE HUMAN RIGHTS", 'EDUCATION IS A RIGHT', 'NONE OF US ARE FREE UNTIL ALL OF US ARE FREE', 'STAND WITH SOUTH AFRICAN WOMEN', 'DECLARE GBVF A NATIONAL DISASTER', 'END GENDER-BASED VIOLENCE', 'NI UNA MENOS', 'NOT ONE WOMAN LESS', 'ORANGE THE WORLD', '聲援阿富汗女性', '麵包・工作・自由', '讓阿富汗女孩上學', '女性・生命・自由', '女權就是人權', '受教育是基本人權', '聲援南非女性', '終止性別暴力', '一個都不能少', '讓世界亮起橘色'] },
  { id: 'dis', zh: '身心障礙', en: 'Disability', items: ['DISABILITY PRIDE', 'NOTHING ABOUT US WITHOUT US', 'ACCESS IS LOVE'] },
  { id: 'zh', zh: '中文', en: 'Chinese', items: ['驕傲做自己', '與同志站在一起', '愛最大', '愛無差別', '愛就是愛', '做自己最美', '你值得被愛', '同志驕傲', '彩虹驕傲', '婚姻平權', '性別平權', '跨性別權益就是人權', '保護跨性別孩子', '我們都一樣', '性別多元，彼此尊重', '平權路上，我們同行', '無性戀，什麼都不缺', '不談戀愛也很完整', '愛不只一種樣子', '友情也是愛', '每一種關係都值得尊重'] },
  { id: 'pond', zh: '小池日常', en: 'Pond', items: ['NAGI POND', '青苔小池', '奶霜可可', '薄荷紙張', '蛙蛙與可可', '池塘慢聊中', 'COZY POND', 'SAFE SPACE'] },
  { id: 'tw', zh: '台灣同志遊行', en: 'Taiwan Pride', items: ['聲做伙聽，路做伙行', 'OUR VOICES, OUR JOURNEY', '超．連結', '跨越標籤，理解差異', '邁向共融，交織共生', '與多元同行', 'STAND WITH DIVERSITY', '無．限．性', '成人之美', '同志好厝邊', '看見同性戀'] },
];
const proudOf = id => { const fl = getFlag(id); if (!fl) return ''; if (fl.custom || inG(fl, 'rights')) return 'BE PROUD OF WHO YOU ARE'; return fl.en.toUpperCase().replace(/ \(.*\)/, '').replace(/ \/.*$/, '') + ' AND PROUD'; };

/* ================================================================
   配色風格（彩度、用色、文字顏色一次到位）
   ================================================================ */
const LOOKS = [
  { id: 'classic', zh: '原色', en: 'Classic', tone: { sat: 1, comp: 0, target: .72, lift: 0, warm: 0, dark: 0 }, text: 'replace', gap: '#FFFFFF', track: '#FFFFFF', trackFg: '#1D1B19' },
  { id: 'soft', zh: '柔和', en: 'Soft', tone: { sat: .58, comp: .3, target: .72, lift: 0, warm: 0, dark: .75 }, text: 'replace', gap: '#FFFFFF', track: '#F3EEE6', trackFg: '#2B2622' },
  { id: 'pastel', zh: '粉彩', en: 'Pastel', tone: { sat: .48, comp: .2, target: .8, lift: .34, warm: 0, dark: 1 }, text: 'dark', gap: '#FFFFFF', track: '#FFFFFF', trackFg: '#3A3330' },
  { id: 'matte', zh: '霧面', en: 'Matte', tone: { sat: .34, comp: .45, target: .66, lift: .04, warm: .006, dark: .85 }, text: 'dark', gap: '#F4F0EA', track: '#E9E4DC', trackFg: '#2E2925' },
  { id: 'sunlit', zh: '暖陽', en: 'Sunlit', tone: { sat: .78, comp: .22, target: .74, lift: .08, warm: .018, dark: .6 }, text: 'replace', gap: '#FFF8EE', track: '#FFF4E4', trackFg: '#4A2F1C' },
  { id: 'jewel', zh: '寶石', en: 'Jewel', tone: { sat: .92, comp: .35, target: .5, lift: 0, warm: 0, dark: .2 }, text: 'light', gap: '#1C1A18', track: '#1C1A18', trackFg: '#F6EFE4' },
  { id: 'night', zh: '夜色', en: 'Night', tone: { sat: .62, comp: .5, target: .42, lift: 0, warm: 0, dark: 0 }, text: 'light', gap: '#14120F', track: '#14120F', trackFg: '#EDE6DA' },
  { id: 'neon', zh: '霓虹', en: 'Neon', tone: { sat: 1.18, comp: .12, target: .68, lift: 0, warm: 0, dark: 0 }, text: 'light', gap: '#0E0D0C', track: '#0E0D0C', trackFg: '#FFFFFF' },
  { id: 'pond-moss', pond: true, zh: '青苔紙感', en: 'Pond Moss', tone: { sat: .66, comp: .28, target: .68, lift: .06, warm: -.004, dark: .55 }, text: 'replace', gap: '#F4F8F4', track: '#E6F1E9', trackFg: '#164530' },
  { id: 'pond-cocoa', pond: true, zh: '奶霜可可', en: 'Cream Cocoa', tone: { sat: .56, comp: .34, target: .67, lift: .08, warm: .022, dark: .62 }, text: 'dark', gap: '#FBF6F1', track: '#EFE3D8', trackFg: '#4A2E21' },
  { id: 'pond-mint', pond: true, zh: '薄荷霧紙', en: 'Mint Paper', tone: { sat: .54, comp: .24, target: .77, lift: .22, warm: -.008, dark: .78 }, text: 'dark', gap: '#F4FBF8', track: '#DEF3EA', trackFg: '#144B3A' },
  { id: 'pond-night', pond: true, zh: '夜色微光', en: 'Night Cocoa', tone: { sat: .74, comp: .38, target: .48, lift: .02, warm: .008, dark: .12 }, text: 'light', gap: '#1C1917', track: '#231F1C', trackFg: '#A8E6C1' },
];
const LOOK = Object.fromEntries(LOOKS.map(x => [x.id, x]));
const WIDTHS = { s: .12, m: .19, l: .26 };
const TYPES = {
  modern: { zh: '現代', en: 'Modern', css: "-apple-system,'Helvetica Neue',Arial,'PingFang TC','Noto Sans TC','Microsoft JhengHei',sans-serif", w: 700, sp: .14 },
  bold: { zh: '粗黑', en: 'Bold', css: "'Arial Black','Helvetica Neue',Arial,'PingFang TC','Noto Sans TC','Microsoft JhengHei',sans-serif", w: 900, sp: .08 },
  serif: { zh: '典雅', en: 'Serif', css: "Georgia,'Times New Roman','Noto Serif TC','Songti TC','PMingLiU',serif", w: 700, sp: .12 },
  narrow: { zh: '窄體', en: 'Narrow', css: "'Avenir Next Condensed','Arial Narrow','Roboto Condensed','PingFang TC','Noto Sans TC',sans-serif", w: 700, sp: .18 },
};

/* ================================================================
   版型（幾何排列）：每格可放一面旗，部分格子可加標語
   ================================================================ */
const S = (pos, o = {}) => Object.assign({ kind: 'flag', pos, text: false }, o);
const LAYOUTS = [
  { id: 'quad', zh: '四段環', en: 'Four parts', joint: 'arrow', arrow: 'sym', gaps: false,
    slots: [S('top', { text: true, def: ['trans', 'BE PROUD OF WHO YOU ARE'] }), S('right', { def: ['intersex'] }), S('bottom', { text: true, def: ['poc', 'STAND WITH QUEERS'] }), S('left', { def: ['rainbow'] })],
    build: sl => ({ start: -142, segments: [sg(sl, 0, { span: 114 }), sg(sl, 1, { span: 56, accent: true }), sg(sl, 2, { span: 114 }), sg(sl, 3, { span: 76, pattern: 'straight' })] }) },
  { id: 'halves', zh: '上下雙半', en: 'Two halves', joint: 'straight', gaps: false,
    slots: [S('top', { text: true, def: ['rainbow', 'LOVE IS LOVE'] }), S('bottom', { text: true, def: ['trans', 'PROTECT TRANS KIDS'] })],
    build: sl => ({ start: 180, segments: [sg(sl, 0), sg(sl, 1)] }) },
  { id: 'ring', zh: '單旗環', en: 'Single ring', joint: 'straight', gaps: false,
    slots: [S('ring', { text: true, def: ['rainbow', 'HAPPY PRIDE'] })],
    build: sl => { const s = sl[0]; if (s.textOn && s.text) return { start: 35, segments: [sg(sl, 0, { span: 110 }), sg(sl, 0, { span: 250, noText: true })] }; return { start: -90, segments: [sg(sl, 0)] }; } },
  { id: 'duo', zh: '主副雙旗', en: 'Main + accent', joint: 'slant', gaps: true,
    slots: [S('top', { text: true, def: ['rainbow', 'BE PROUD OF WHO YOU ARE'] }), S('bottom', { def: ['trans'] })],
    build: sl => ({ start: -215, segments: [sg(sl, 0, { span: 250 }), sg(sl, 1, { span: 110 })] }) },
  { id: 'thirds', zh: '三分環', en: 'Thirds', joint: 'arrow', arrow: 'cw', gaps: true,
    slots: [S('top', { text: true, def: ['rainbow', 'LOVE WINS'] }), S('n', { def: ['trans'] }), S('n', { def: ['intersex'] })],
    build: sl => ({ start: -150, segments: [sg(sl, 0), sg(sl, 1, { accent: true }), sg(sl, 2, { accent: true })] }) },
  { id: 'badge', zh: '半弧徽章', en: 'Badge arc', joint: 'straight', gaps: false,
    slots: [S('bottom', { text: true, def: ['rainbow', 'OUT AND PROUD'] })],
    build: sl => ({ start: 15, segments: [sg(sl, 0, { span: 150 }), { style: 'empty', span: 210 }] }) },
  { id: 'banners', zh: '經典斜帶', en: 'Crossed bands', joint: 'straight', gaps: false,
    slots: [S('base', { def: ['rainbow'] }), S('bTop', { text: true, def: ['trans', 'BE PROUD OF WHO YOU ARE'] }), S('bBottom', { text: true, def: ['poc', 'STAND WITH QUEERS'] })],
    build: sl => ({ base: 'flag', baseSlot: 0, baseFlag: sl[0].flag, banners: [bn(sl, 1, { angle: 15, dist: .8, width: .21 }), bn(sl, 2, { angle: -15, dist: -.8, width: .21 })] }) },
  { id: 'spectrum', zh: '分色時辰', en: 'Colour clock', joint: 'straight', gaps: true,
    slots: [S('ring', { def: ['pi12'] }), S('tTop', { kind: 'text', def: [null, 'BE PROUD OF WHO YOU ARE'] }), S('tBottom', { kind: 'text', def: [null, 'STAND WITH QUEERS'] })],
    build: sl => { const fl = getFlag(sl[0].flag); const n = fl ? fl.c.length : 6; return { start: -90 - 180 / n, segments: Array.from({ length: n }, (_, k) => fl ? { flag: fl.id, style: 'solid', colorIndex: k, slot: 0, emblem: k === 0 } : { style: 'ghost', slot: 0, ghostShade: k }), track: trk(sl, 'inner', .5) }; } },
  { id: 'fill', zh: '整面旗', en: 'Full flag', joint: 'straight', gaps: false,
    slots: [S('ring', { def: ['progress-intersex'] }), S('tTop', { kind: 'text', def: [null, 'HAPPY PRIDE'] }), S('tBottom', { kind: 'text', def: [null, 'LOVE IS LOVE'] })],
    build: sl => ({ base: 'flag', baseSlot: 0, baseFlag: sl[0].flag, track: trk(sl, 'outer', .4) }) },
  { id: 'glow', zh: '漸層光環', en: 'Glow', joint: 'straight', gaps: false,
    slots: [S('ring', { def: ['rainbow'] }), S('tTop', { kind: 'text', def: [null, 'LOVE IS LOVE'] }), S('tBottom', { kind: 'text', def: [null, 'HAPPY PRIDE'] })],
    build: sl => ({ base: 'gradient', baseSlot: 0, baseFlag: sl[0].flag, track: trk(sl, 'inner', .44) }) },
  { id: 'layered', zh: '雙層文字環', en: 'Text track', joint: 'straight', gaps: true,
    slots: [S('ring', { def: ['progress-intersex'] }), S('tTop', { kind: 'text', def: [null, 'BE PROUD OF WHO YOU ARE'] }), S('tBottom', { kind: 'text', def: [null, 'STAND WITH QUEERS'] })],
    build: sl => ({ start: -90, segments: [sg(sl, 0, { pattern: 'straight' })], track: trk(sl, 'outer', .55) }) },
  { id: 'six', zh: '六瓣', en: 'Six petals', joint: 'slant', gaps: true,
    slots: ['rainbow', 'trans', 'bi', 'pan', 'lesbian', 'nonbinary'].map(id => S('n', { def: [id] })),
    build: sl => ({ start: -120, segments: sl.map((_, i) => sg(sl, i)) }) },
  { id: 'patch', zh: '八格拼接', en: 'Patchwork', joint: 'slant', gaps: true,
    slots: ['rainbow', 'trans', 'intersex', 'nonbinary', 'bi', 'lesbian', 'gay', 'ace'].map(id => S('n', { def: [id] })),
    build: sl => ({ start: -112.5, segments: sl.map((_, i) => sg(sl, i, { accent: true })) }) },
];
const LAYOUT = Object.fromEntries(LAYOUTS.map(x => [x.id, x]));

// 單格 → 繪製用版塊
function sg(sl, i, o = {}) {
  const s = sl[i], fl = s.flag ? getFlag(s.flag) : null;
  const textAllowed = !o.noText && s.textOn;
  if (!fl) return { style: 'ghost', span: o.span || 1, slot: i, textHint: textAllowed || (s.textCapable && s.textOn !== false && s._wire) };
  let p = s.pattern && s.pattern !== 'auto' ? s.pattern : (o.pattern || 'concentric');
  if ((!s.pattern || s.pattern === 'auto') && o.accent) p = fl.c.length === 1 ? 'solid' : (o.pattern || 'straight');
  if ((!s.pattern || s.pattern === 'auto') && (fl.prefer === 'flag' || (fl.img && fl.useImg !== false))) p = 'flag';
  if (fl.c.length === 1 && p !== 'flag') p = 'solid';
  return { flag: fl.id, style: p, span: o.span || 1, slot: i, text: textAllowed ? (s.text || '') : '', fg: 'auto', bg: 'auto', emblem: true };
}
function bn(sl, i, o) { const s = sl[i]; return Object.assign({ on: true, slot: i, flag: s.flag, text: s.textOn ? (s.text || '') : '', textHint: !s.flag && s._wire, fg: 'auto', bg: 'auto' }, o); }
function trk(sl, pos, width) {
  const ti = sl.map((s, i) => [s, i]).filter(([s]) => s.kind === 'text');
  return { on: true, pos, width, slots: ti.map(([, i]) => i), texts: ti.map(([s]) => (s.textOn !== false ? (s.text || '') : '')), wire: sl[0]._wire };
}

/* ================================================================
   繪製引擎
   ================================================================ */
const GHOST = ['#CFCCC5', '#B6B3AC', '#DCD9D2', '#A3A09A', '#C4C1BA', '#E2DFD8', '#ADAAA3', '#D5D2CB'];
const BAND_HINT = '#F2F0EB';
function makeGeom(cfg, rIn, rOut) {
  const half = (rOut - rIn) / 2, mid = (rIn + rOut) / 2, dpx = cfg.jointDepth * half;
  function off(u, b) {
    const s = Math.sin(rad(b));
    switch (cfg.joint) {
      case 'slant': return dpx * u;
      case 'cw': return -dpx * Math.abs(u);
      case 'ccw': return dpx * Math.abs(u);
      case 'sym': return (s < -1e-6 ? 1 : -1) * dpx * Math.abs(u);
      default: return 0;
    }
  }
  const ang = (b, r, side) => b + deg((off((r - mid) / half, b) + side * cfg.gap / 2) / r);
  return { rIn, rOut, half, mid, ang };
}
const annulus = (ri, ro) => SHP !== 2 ? ptsD(shPts(ro, 0, 360, 240).slice(0, -1), true) + ' ' + ptsD(shPts(ri, 360, 0, 240).slice(0, -1), true) : `M${f2(C + ro)},${C} A${ro},${ro} 0 1 1 ${f2(C - ro)},${C} A${ro},${ro} 0 1 1 ${f2(C + ro)},${C} Z M${f2(C + ri)},${C} A${ri},${ri} 0 1 0 ${f2(C - ri)},${C} A${ri},${ri} 0 1 0 ${f2(C + ri)},${C} Z`;
function sector(ri, ro, a0, a1) { if (SHP !== 2) return ptsD(shPts(ro, a0, a1).concat(shPts(ri, a1, a0)), true); const [x0, y0] = P(ro, a0), [x1, y1] = P(ro, a1), [x2, y2] = P(ri, a1), [x3, y3] = P(ri, a0); const lg = a1 - a0 > 180 ? 1 : 0; return `M${f2(x0)},${f2(y0)} A${ro},${ro} 0 ${lg} 1 ${f2(x1)},${f2(y1)} L${f2(x2)},${f2(y2)} A${ri},${ri} 0 ${lg} 0 ${f2(x3)},${f2(y3)} Z`; }
function polar(geom, b0, b1, ra, rb, full) {
  if (full) return { d: annulus(ra, rb), pts: [P(rb, 0), P(rb, 90), P(rb, 180), P(rb, 270)], fill: 'evenodd' };
  const pts = [], nA = Math.max(6, Math.ceil(Math.abs(b1 - b0) / 1.2)), nE = 10;
  for (let i = 0; i <= nA; i++) { const a0 = geom.ang(b0, rb, 1), a1 = geom.ang(b1, rb, -1); pts.push(P(rb, a0 + (a1 - a0) * i / nA)); }
  for (let i = 1; i <= nE; i++) { const r = rb - (rb - ra) * i / nE; pts.push(P(r, geom.ang(b1, r, -1))); }
  for (let i = 1; i <= nA; i++) { const a0 = geom.ang(b0, ra, 1), a1 = geom.ang(b1, ra, -1); pts.push(P(ra, a1 + (a0 - a1) * i / nA)); }
  for (let i = 1; i < nE; i++) { const r = ra + (rb - ra) * i / nE; pts.push(P(r, geom.ang(b0, r, 1))); }
  return { d: 'M' + pts.map(p => f2(p[0]) + ',' + f2(p[1])).join(' L') + ' Z', pts, fill: 'nonzero' };
}
function flagRect(fl, x, y, w, h, uid, vivid, noBase) {
  const T = vivid ? (c => c) : tone;
  const cols = fl.c, ws = weightsOf(fl), tot = ws.reduce((a, b) => a + b, 0);
  let out = '';
  if (fl.img && fl.useImg !== false) return `<image href="${fl.img}" x="${f2(x)}" y="${f2(y)}" width="${f2(w)}" height="${f2(h)}" preserveAspectRatio="xMidYMid slice"/>`;
  if (fl.decor === 'aspec') {
    // 四等分：黑、綠、紫、灰＋白色四角星（羅盤）
    const q = cols, hw = w / 2, hh = h / 2;
    out += [[x, y], [x + hw, y], [x, y + hh], [x + hw, y + hh]].map(([qx, qy], i) => `<rect x="${f2(qx)}" y="${f2(qy)}" width="${f2(hw + .6)}" height="${f2(hh + .6)}" fill="${T(q[i])}"/>`).join('');
    const cx = x + w / 2, cy = y + h / 2, ro = h * 5 / 12, ri = h * 1.46 / 12;
    out += `<polygon points="${Array.from({ length: 8 }, (_, k) => { const a = rad(-90 + k * 45), r = k % 2 ? ri : ro; return f2(cx + r * Math.cos(a)) + ',' + f2(cy + r * Math.sin(a)); }).join(' ')}" fill="#FFFFFF"/>`;
    return out;
  }
  if (fl.decor === 'disability') {
    out += `<rect x="${f2(x)}" y="${f2(y)}" width="${f2(w)}" height="${f2(h)}" fill="${T(fl.bg)}"/>`;
    const an = deg(Math.atan2(h, w)), bw = h * .36, cx = x + w / 2, cy = y + h / 2, Lg = Math.hypot(w, h) * 1.2;
    out += `<g transform="rotate(${f2(an)} ${f2(cx)} ${f2(cy)})">` + cols.map((c, i) => `<rect x="${f2(cx - Lg / 2)}" y="${f2(cy - bw / 2 + i * bw / 5)}" width="${f2(Lg)}" height="${f2(bw / 5 + .6)}" fill="${T(c)}"/>`).join('') + '</g>';
    return out;
  }
  let yy = y;
  if (!noBase) cols.forEach((c, i) => { const hh = h * ws[i] / tot; out += `<rect x="${f2(x)}" y="${f2(yy)}" width="${f2(w)}" height="${f2(hh + .6)}" fill="${T(c)}"/>`; yy += hh; });
  const u = h;
  const chev = (o, col) => o >= 0
    ? `<polygon points="${f2(x)},${f2(y)} ${f2(x + o * u)},${f2(y)} ${f2(x + o * u + u / 2)},${f2(y + h / 2)} ${f2(x + o * u)},${f2(y + h)} ${f2(x)},${f2(y + h)}" fill="${T(col)}"/>`
    : `<polygon points="${f2(x)},${f2(y - o * u)} ${f2(x + o * u + u / 2)},${f2(y + h / 2)} ${f2(x)},${f2(y + h + o * u)}" fill="${T(col)}"/>`;
  if (fl.decor === 'progress') [['#000000', .25], ['#784F17', .1875], ['#5BCEFA', .125], ['#F5A9B8', .0625], ['#FFFFFF', 0]].forEach(([c, o]) => out += chev(o, c));
  else if (fl.decor === 'progress-intersex') {
    [['#000000', .25], ['#945516', .1875], ['#7BCCE5', .125], ['#F4AEC8', .0625], ['#FFFFFF', 0], ['#FDD817', -.0625]].forEach(([c, o]) => out += chev(o, c));
    out += `<circle cx="${f2(x + .15 * u)}" cy="${f2(y + h / 2)}" r="${f2(.068 * u)}" fill="none" stroke="${T('#7902AA')}" stroke-width="${f2(.024 * u)}"/>`;
  } else if (fl.decor === 'circle') { const m = Math.min(w, h); out += `<circle cx="${f2(x + w / 2)}" cy="${f2(y + h / 2)}" r="${f2(m * .24)}" fill="none" stroke="${T('#7902AA')}" stroke-width="${f2(m * .085)}"/>`; }
  else if (fl.decor === 'hoist') out += `<polygon points="${f2(x)},${f2(y)} ${f2(x + h * .5)},${f2(y + h / 2)} ${f2(x)},${f2(y + h)}" fill="${T(fl.decorColor)}"/>`;
  else if (fl.decor === 'polyam') {
    out += `<polygon points="${f2(x)},${f2(y)} ${f2(x + h * .58)},${f2(y + h / 2)} ${f2(x)},${f2(y + h)}" fill="#FFFFFF"/>`;
    const hx = x + h * .2, hy = y + h / 2, s = h * .13;
    out += `<path d="M${f2(hx)},${f2(hy + s * .9)} C${f2(hx - s * 1.4)},${f2(hy)} ${f2(hx - s * .7)},${f2(hy - s)} ${f2(hx)},${f2(hy - s * .35)} C${f2(hx + s * .7)},${f2(hy - s)} ${f2(hx + s * 1.4)},${f2(hy)} ${f2(hx)},${f2(hy + s * .9)} Z" fill="${T('#FFB900')}"/>`;
  } else if (fl.decor === 'za') {
    // 南非驕傲旗：沿用南非國旗的白邊與黑色三角（Commons 圖，公眾領域），彩虹取代綠帶與金邊
    const pt = (f, ho) => f2(x + f / 3 * w) + ',' + f2(y + ho / 2 * h), poly = (ps, c) => `<polygon points="${ps.map(p => pt(...p)).join(' ')}" fill="${T(c)}"/>`;
    out += poly([[.6009, 0], [1.6009, .6667], [3, .6667], [3, .8], [1.5606, .8], [.3606, 0]], '#FFFFFF');
    out += poly([[.6009, 2], [1.6009, 1.3333], [3, 1.3333], [3, 1.2], [1.5606, 1.2], [.3606, 2]], '#FFFFFF');
    out += poly([[0, .2404], [1.1394, 1], [0, 1.7596], [0, 1.5994], [.8991, 1], [0, .4006]], '#000000');
  } else if (fl.decor === 'xmark') {
    const cx = x + w / 2, d = h * .42, sw = h * .13;
    out += `<path d="M${f2(cx - d)},${f2(y)} L${f2(cx + d)},${f2(y + h)} M${f2(cx + d)},${f2(y)} L${f2(cx - d)},${f2(y + h)}" stroke="${T('#000000')}" stroke-width="${f2(sw)}" fill="none"/>`;
  } else if (fl.decor === 'spike') {
    // 三個三角形：灰、主色、灰（底邊在 3/4 高，頂點在 1/4 高）
    const tri = (i, col) => `<polygon points="${f2(x + w * i / 3)},${f2(y + h * .75)} ${f2(x + w * (i + 1) / 3)},${f2(y + h * .75)} ${f2(x + w * (i + .5) / 3)},${f2(y + h * .25)}" fill="${T(col)}"/>`;
    out += tri(0, '#A3A3A3') + tri(1, fl.decorColor) + tri(2, '#A3A3A3');
  } else if (fl.decor === 'aego') {
    const id = uid + '-ag' + (UID++);
    out += `<clipPath id="${id}"><polygon points="${f2(x)},${f2(y)} ${f2(x + w)},${f2(y)} ${f2(x + w / 2)},${f2(y + h)}"/></clipPath><g clip-path="url(#${id})">`;
    [...cols].reverse().forEach((c, i) => out += `<rect x="${f2(x)}" y="${f2(y + i * h / cols.length)}" width="${f2(w)}" height="${f2(h / cols.length + .6)}" fill="${T(c)}"/>`);
    out += '</g>';
  } else if (fl.decor === 'pi') {
    out += `<text x="${f2(x + w * .505)}" y="${f2(y + h * .61)}" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-size="${f2(h * .5)}" fill="${T('#FFFF00')}">π</text>`;
  } else if (fl.decor === 'openheart') {
    // 無限愛心（Opensofias，CC0）
    const bw = w * .22, bh = h * .3, k = Math.min(bw / 208, bh / 172.4), cx = x + w * .488, cy = y + h * .483;
    out += `<g transform="translate(${f2(cx - 104 * k)} ${f2(cy - 86.2 * k)}) scale(${(+k.toFixed(5))}) translate(-88 -46.9)" fill="none" stroke="${T(fl.decorColor || '#DB0F0F')}" stroke-width="16"><path d="M192 128c128 128 128-128 0 0s-128-128 0 0z"/><path d="M192 80c64-64 128 0 0 128C64 80 128 16 192 80z"/></g>`;
  } else if (fl.decor === 'romheart') {
    // 浪漫傾向旗：淡色條底＋同位置的飽和色愛心（愛心高度＝旗高，寬約 1.08 倍）
    const id = uid + '-rh' + (UID++), cx = x + w / 2, H = h, hp = (u, v) => f2(cx + u * H) + ',' + f2(y + v * H);
    const d = `M${hp(0, 1)} C${hp(-.27, .82)} ${hp(-.54, .56)} ${hp(-.54, .3)} C${hp(-.54, .1)} ${hp(-.41, 0)} ${hp(-.27, 0)} C${hp(-.12, 0)} ${hp(-.03, .07)} ${hp(0, .15)} C${hp(.03, .07)} ${hp(.12, 0)} ${hp(.27, 0)} C${hp(.41, 0)} ${hp(.54, .1)} ${hp(.54, .3)} C${hp(.54, .56)} ${hp(.27, .82)} ${hp(0, 1)} Z`;
    out += `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">`;
    let yy = y; fl.heart.forEach((c, i) => { const hh = h * ws[i] / tot; out += `<rect x="${f2(x)}" y="${f2(yy)}" width="${f2(w)}" height="${f2(hh + .6)}" fill="${T(c)}"/>`; yy += hh; });
    out += '</g>';
  } else if (fl.decor === 'emblem') {
    const e = EMBLEMS[fl.emblem], ew = e.full ? w : w * e.w, eh = e.full ? h : h * e.h;
    out += `<svg x="${f2(x + (w - ew) / 2)}" y="${f2(y + (h - eh) / 2)}" width="${f2(ew)}" height="${f2(eh)}" viewBox="${e.vb}" preserveAspectRatio="xMidYMid meet" overflow="visible">${e.body.replace(/fill="(#[0-9a-fA-F]{6})"/g, (m, c) => `fill="${T(c)}"`)}</svg>`;
  } else if (fl.decor === 'cantonheart') {
    // 皮革驕傲旗（Tony DeBlase，1989）：左上角紅心，原版就有
    { const hx = x + w * .2, hy = y + h * .26; out += `<g transform="rotate(-14 ${f2(hx)} ${f2(hy)})">${heartPath(hx, hy, h * .25, T(fl.decorColor))}</g>`; }
  } else if (fl.decor === 'heart') {
    out += heartPath(x + w / 2, y + h * .5, h * .2, T(fl.decorColor));
  } else if (fl.decor === 'question') {
    out += `<text x="${f2(x + w / 2)}" y="${f2(y + h * .86)}" text-anchor="middle" font-family="'Archivo Black','Arial Black',sans-serif" font-size="${f2(h * .92)}" fill="#FFFFFF" stroke="#141414" stroke-width="${f2(h * .014)}" paint-order="stroke">?</text>`;
  } else if (fl.decor === 'ally') {
    const cx = x + w / 2, id = uid + '-al' + (UID++);
    out += `<clipPath id="${id}"><path d="M${f2(cx - h * .52)},${f2(y + h)} L${f2(cx)},${f2(y)} L${f2(cx + h * .52)},${f2(y + h)} L${f2(cx + h * .26)},${f2(y + h)} L${f2(cx)},${f2(y + h * .5)} L${f2(cx - h * .26)},${f2(y + h)} Z"/></clipPath><g clip-path="url(#${id})">`;
    FLAG.rainbow.c.forEach((c, i) => out += `<rect x="${f2(x)}" y="${f2(y + i * h / 6)}" width="${f2(w)}" height="${f2(h / 6 + .6)}" fill="${T(c)}"/>`);
    out += '</g>';
  }
  return out;
}
function heartPath(hx, hy, s, fill) { return `<path d="M${f2(hx)},${f2(hy + s * .9)} C${f2(hx - s * 1.4)},${f2(hy)} ${f2(hx - s * .7)},${f2(hy - s)} ${f2(hx)},${f2(hy - s * .35)} C${f2(hx + s * .7)},${f2(hy - s)} ${f2(hx + s * 1.4)},${f2(hy)} ${f2(hx)},${f2(hy + s * .9)} Z" fill="${fill}"/>`; }
function flagThumb(fl) { const uid = 'th' + (UID++); return `<svg viewBox="0 0 150 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><clipPath id="${uid}c"><rect width="150" height="100"/></clipPath><g clip-path="url(#${uid}c)">${flagRect(fl, 0, 0, 150, 100, uid, true)}</g></svg>`; }

// 字取代旗上的一條：決定字帶底色、文字色，以及其餘色條
function scheme(fl, mode, fgFix) {
  const cols = fl.c, ws = weightsOf(fl);
  let bgIdx = -1, fgIdx = -1, fg;
  const wi = cols.findIndex((c, i) => i > 0 && i < cols.length - 1 && isWhite(c));
  if (wi > 0) bgIdx = wi - 1;
  else { const mid = (cols.length - 1) / 2; let bv = -1e9; ws.forEach((w, i) => { const v = -Math.abs(i - mid) * 10 + w; if (v > bv) { bv = v; bgIdx = i; } }); }
  const bg = cols[bgIdx], tb = tone(bg);
  if (fgFix) { fg = fgFix; const mid = (cols.length - 1) / 2; let bd = 1e9; cols.forEach((c, i) => { if (same(c, fgFix) && Math.abs(i - mid) < bd) { bd = Math.abs(i - mid); fgIdx = i; } }); }
  else if (wi > 0 && contrast(tone(cols[wi]), tb) >= 1.45) { fg = cols[wi]; fgIdx = wi; }
  else { let bc = 0; cols.forEach((c, i) => { if (same(c, bg)) return; const k = contrast(tone(c), tb); if (k > bc) { bc = k; fgIdx = i; } }); fg = bc >= 3 ? cols[fgIdx] : (contrast('#FFFFFF', tb) >= contrast('#1D1B19', tb) ? '#FFFFFF' : '#1D1B19'); if (bc < 3) fgIdx = -1; }
  let fgc = isWhite(fg) ? '#FFFFFF' : (fg === '#000000' ? '#141210' : tone(fg));
  const INK = '#2A2522', CREAM = '#FFF9F0';
  if (mode === 'dark') fgc = contrast(INK, tb) >= 2.6 ? INK : CREAM;
  else if (mode === 'light') fgc = contrast(CREAM, tb) >= 2 ? CREAM : INK;
  const others = [];
  cols.forEach((c, i) => { if (same(c, bg) || i === fgIdx) return; others.push({ c, w: ws[i] }); });
  return { bg, fgc, others };
}
function arcText(cfg, uid, mid, spanDeg, rT, txt, fs, color, ctx) {
  if (!txt) return '';
  const ty = TYPES[cfg.type] || TYPES.modern;
  txt = txt.toUpperCase();
  const sp = isCJK(txt) ? Math.max(ty.sp, .3) : ty.sp;
  const bottom = Math.sin(rad(mid)) > 0.05;
  const avail = (SHP === 2 ? rad(Math.min(spanDeg, 359)) * rT : polyLen(shPts(rT, mid - Math.min(spanDeg, 359) / 2, mid + Math.min(spanDeg, 359) / 2))) * 0.9;
  const w = textWidth(txt, fs, ty.w, ty.css, sp);
  if (w > avail) fs *= avail / w;
  const rb = bottom ? rT + 0.355 * fs : rT - 0.355 * fs, half = Math.min(spanDeg, 358) / 2, id = uid + '-t' + (UID++);
  const a0 = mid - half, a1 = mid + half, lg = half * 2 > 180 ? 1 : 0;
  const [x0, y0] = P(rb, bottom ? a1 : a0), [x1, y1] = P(rb, bottom ? a0 : a1);
  ctx.defs.push(SHP === 2 ? `<path id="${id}" d="M${f2(x0)},${f2(y0)} A${f2(rb)},${f2(rb)} 0 ${lg} ${bottom ? 0 : 1} ${f2(x1)},${f2(y1)}" fill="none"/>` : `<path id="${id}" d="${ptsD(bottom ? shPts(rb, a1, a0) : shPts(rb, a0, a1))}" fill="none"/>`);
  return `<text font-family="${esc(ty.css)}" font-size="${f2(fs)}" font-weight="${ty.w}" letter-spacing="${f2(sp * fs)}" fill="${color}"><textPath href="#${id}" xlink:href="#${id}" startOffset="50%" text-anchor="middle">${esc(txt)}</textPath></text>`;
}
// 旗面：把整面旗「繞」在這一格的弧帶上——色條順著弧走，圖示（愛心、星、箭頭、問號…）保持原比例，
// 放在旗桿端或正中央；下半圈翻轉，讓圖示對看的人保持正向
const HOIST_DECOR = ['progress', 'progress-intersex', 'hoist', 'polyam', 'za'];
// 圖示在弧帶上略放大，但仍留在原本那一條色帶裡
const WRAP_SCALE = { openheart: 1.1, heart: 1.3, pi: 1.4, circle: 1.25 };
function flagStrip(fl, L, T, E, uid, plain) {
  const ws = weightsOf(fl), tot = ws.reduce((a, b) => a + b, 0), x0 = -E, len = L + 2 * E;
  let out = '';
  if (fl.decor === 'disability' && !fl.img) out += `<rect x="${f2(x0)}" y="0" width="${f2(len)}" height="${f2(T)}" fill="${tone(fl.bg)}"/>`;
  else if (fl.decor === 'aspec' && !fl.img) {
    const q = fl.c; [[x0, 0, q[0]], [L / 2, 0, q[1]], [x0, T / 2, q[2]], [L / 2, T / 2, q[3]]].forEach(([x, y, c], i) => out += `<rect x="${f2(x)}" y="${f2(y)}" width="${f2(i % 2 ? L / 2 + E : L / 2 + E + .6)}" height="${f2(T / 2 + .6)}" fill="${tone(c)}"/>`);
  } else { let y = 0; fl.c.forEach((c, i) => { const h = T * ws[i] / tot; out += `<rect x="${f2(x0)}" y="${f2(y)}" width="${f2(len)}" height="${f2(h + .6)}" fill="${tone(c)}"/>`; y += h; }); }
  const hoist = HOIST_DECOR.includes(fl.decor);
  if (plain && !hoist) return out;   // 有標語時中段會被字帶蓋住，只留色條
  if (fl.img && fl.useImg !== false) { const w = Math.min(1.5 * T, L); return out + flagRect(fl, L / 2 - w / 2, 0, w, T, uid); }
  if (!fl.decor) return out;
  const k = hoist ? 1 : (WRAP_SCALE[fl.decor === 'emblem' ? fl.emblem : fl.decor] || 1);
  if (k > 1) return out + flagRect(fl, L / 2 - .75 * T * k, T / 2 - T * k / 2, 1.5 * T * k, T * k, uid, false, true);
  const w = Math.min(1.5 * T, L + E);
  return out + flagRect(fl, hoist ? 0 : L / 2 - w / 2, 0, w, T, uid);
}
function wrapFlag(fl, b0, b1, ra, rb, uid, ctx, plain) {
  const T = rb - ra, rm = (ra + rb) / 2, span = b1 - b0, mid = (b0 + b1) / 2;
  const flip = Math.sin(rad(mid)) > 0.05, L = rad(span) * rm;
  const mDeg = Math.min(30, deg(T * 1.2 / ra)), E = rad(mDeg) * rm;   // 接縫斜切時，弧帶兩端多鋪一點
  const sid = uid + '-fs' + (UID++), cid = sid + 'c';
  const a0 = b0 - mDeg, a1 = b1 + mDeg, N = Math.max(12, Math.ceil((a1 - a0) / 1.8)), da = (a1 - a0) / N, sw = rad(da) * rb + 7;
  ctx.defs.push(`<g id="${sid}">${flagStrip(fl, L, T, E, uid, plain)}</g><clipPath id="${cid}"><rect x="${f2(-sw / 2)}" y="-.5" width="${f2(sw)}" height="${f2(T + 1)}"/></clipPath>`);
  let out = '';
  if (SHP !== 2) {
    // 方形：弧長、切線都用取樣算；色條長度改成實際長度
    const len = (r, x0, x1) => polyLen(shPts(r, x0, x1, 24));
    const Ls = len(rm, b0, b1), Es = len(rm, b0 - mDeg, b0);
    ctx.defs.push(`<g id="${sid}s">${flagStrip(fl, Ls, T, Es, uid, plain)}</g>`);
    for (let i = 0; i < N; i++) {
      const a = a0 + da * (i + .5), sx = (a >= b0 ? 1 : -1) * len(rm, b0, a), xs = flip ? Ls - sx : sx;
      const [px, py] = P(flip ? ra : rb, a), [qa, qb] = P(rm, a - .3), [qc, qd] = P(rm, a + .3), tg = deg(Math.atan2(qd - qb, qc - qa));
      const w = Math.hypot(...[0, 1].map(j => P(rb, a + da / 2)[j] - P(rb, a - da / 2)[j])) + 7;
      out += `<g transform="translate(${f2(px)} ${f2(py)}) rotate(${f2(flip ? tg - 180 : tg)})"><clipPath id="${cid}${i}"><rect x="${f2(-w / 2)}" y="-.5" width="${f2(w)}" height="${f2(T + 1)}"/></clipPath><g clip-path="url(#${cid}${i})"><use href="#${sid}s" xlink:href="#${sid}s" x="${f2(-xs)}" opacity=".999"/></g></g>`;
    }
    return out;
  }
  for (let i = 0; i < N; i++) {
    const a = a0 + da * (i + .5), sx = rad(a - b0) * rm, xs = flip ? L - sx : sx;
    const [px, py] = P(flip ? ra : rb, a);
    out += `<g transform="translate(${f2(px)} ${f2(py)}) rotate(${f2(flip ? a - 90 : a + 90)})"><g clip-path="url(#${cid})"><use href="#${sid}" xlink:href="#${sid}" x="${f2(-xs)}" opacity=".999"/></g></g>`;
  }
  return out;
}
function drawSegment(cfg, s, geom, b0, b1, uid, ctx, full) {
  if (s.style === 'empty') return '';
  const r0 = geom.rIn, r1 = geom.rOut, span = b1 - b0, mid = (b0 + b1) / 2;
  const shape = polar(geom, b0, b1, r0, r1, full);
  const off = deg((cfg.gap / 2 + 36) / geom.mid), bAng = full ? 180 : (span > off * 2.6 ? b0 + off : mid);
  const [hx, hy] = P(geom.mid, bAng);
  ctx.hits.push({ slot: s.slot, d: shape.d, rule: shape.fill, cx: hx, cy: hy });
  const sub = (ra, rb) => polar(geom, b0, b1, ra, rb, full);
  if (s.style === 'ghost') {
    let o = `<path d="${shape.d}" fill-rule="${shape.fill}" fill="${GHOST[((s.ghostShade ?? s.slot) || 0) % GHOST.length]}"/>`;
    if (s.textHint) { const bh = (r1 - r0) * .44, sh = sub(geom.mid - bh / 2, geom.mid + bh / 2); o += `<path d="${sh.d}" fill-rule="${sh.fill}" fill="${BAND_HINT}"/>`; }
    return o;
  }
  const fl = getFlag(s.flag), cols = fl.c, ws = weightsOf(fl);
  const cid = uid + '-s' + (UID++);
  ctx.defs.push(`<clipPath id="${cid}"><path d="${shape.d}" clip-rule="${shape.fill}"/></clipPath>`);
  let out = '';
  const hasText = !!(s.text && s.text.trim());
  let bandR0 = r0, bandR1 = r1, sc = null;
  if (hasText) {
    sc = scheme(fl, cfg.textMode, s.flag === 'poc' && cfg.textMode === 'replace' ? '#000000' : null);
    const bh = (r1 - r0) * (sc.others.length ? .5 : 1);
    bandR0 = geom.mid - bh / 2; bandR1 = geom.mid + bh / 2;
  }
  const rings = (list, ra, rb) => { const tot = list.reduce((a, b) => a + b.w, 0); let r = rb, o = ''; list.forEach(it => { const h = (rb - ra) * it.w / tot, sh = sub(Math.max(ra, r - h - .5), r); o += `<path d="${sh.d}" fill-rule="${sh.fill}" fill="${tone(it.c)}"/>`; r -= h; }); return o; };
  if (s.style === 'concentric') {
    if (!hasText) out += rings(cols.map((c, i) => ({ c, w: ws[i] })), r0, r1);
    else {
      const n = sc.others.length, k = Math.ceil(n / 2), outer = n === 1 ? sc.others : sc.others.slice(0, k), inner = n === 1 ? sc.others : sc.others.slice(k);
      if (n) { out += rings(outer, bandR1 - .5, r1); if (inner.length) out += rings(inner, r0, bandR0 + .5); }
      const sh = sub(bandR0, bandR1); out += `<path d="${sh.d}" fill-rule="${sh.fill}" fill="${tone(sc.bg)}"/>`;
    }
  } else {
    let inner = '';
    if (s.style === 'solid') {
      const c = cols[Math.min(s.colorIndex || 0, cols.length - 1)];
      inner += `<path d="${shape.d}" fill-rule="${shape.fill}" fill="${tone(c)}"/>`;
      const em = (fl.decor === 'circle' || (s.flag === 'pi12' && (s.colorIndex || 0) === 0)) && s.emblem !== false && !hasText;
      if (em) { const [ex, ey] = P(geom.mid, full ? -90 : mid), rr = (r1 - r0) * .26; inner += `<circle cx="${f2(ex)}" cy="${f2(ey)}" r="${f2(rr)}" fill="none" stroke="${tone('#7902AA')}" stroke-width="${f2(rr * .36)}"/>`; }
    } else if (s.style === 'straight') {
      let mn = 1e9, mx = -1e9; shape.pts.forEach(([, y]) => { mn = Math.min(mn, y); mx = Math.max(mx, y); });
      const tot = ws.reduce((a, b) => a + b, 0); let yy = mn;
      cols.forEach((c, i) => { const hh = (mx - mn) * ws[i] / tot; inner += `<rect x="-20" y="${f2(yy)}" width="1120" height="${f2(hh + .7)}" fill="${tone(c)}"/>`; yy += hh; });
    } else if (s.style === 'flag') {
      inner += wrapFlag(fl, b0, b1, r0, r1, uid, ctx, hasText);
    } else if (s.style === 'gradient') {
      const list = (cols.length > 1 ? cols : [cols[0], cols[0]]).map(c => tone(c));
      inner += htSweep(list, b0 - 3, b1 + 3, r0, r1, full);
    }
    out += `<g clip-path="url(#${cid})">${inner}</g>`;
    if (hasText) { const sh = sub(bandR0, bandR1); out += `<path d="${sh.d}" fill-rule="${sh.fill}" fill="${tone(sc.bg)}"/>`; }
  }
  if (hasText) {
    const fs = (bandR1 - bandR0) * .6 * (sc.others.length ? 1 : .62);
    out += arcText(cfg, uid, full ? cfg.start + 180 : mid, full ? 358 : span - deg(cfg.gap / geom.mid) - 2, (bandR0 + bandR1) / 2, s.text.trim(), fs, sc.fgc, ctx);
  }
  return out;
}
function drawBanner(cfg, b, rIn, rOut, uid, ctx) {
  // 細環時把斜帶往外推，讓標語那一條落在環上，不會被照片圓切掉
  const th = b.angle, bw = b.width * R, kn = shK(Math.sin(rad(b.angle)), Math.cos(rad(b.angle)), SHP), p = Math.sign(b.dist) * Math.max(SHP === 2 ? Math.abs(b.dist * R) : 0, rIn * kn + bw * .25 + 2), cid = uid + '-bn' + (UID++), yc = C - p;
  ctx.defs.push(`<clipPath id="${cid}"><path d="${annulus(rIn, rOut)}" clip-rule="evenodd"/></clipPath>`);
  const rect = (y0, y1, col) => `<rect x="-600" y="${f2(y0)}" width="2280" height="${f2(y1 - y0 + .7)}" fill="${col}"/>`;
  const ap = Math.abs(p), rm = (rIn + rOut) / 2;
  let along = 0; if (ap < rIn) along = Math.sqrt(Math.max(0, rm * rm - ap * ap));
  const cs = Math.cos(rad(th)), sn = Math.sin(rad(th)), lx = along, ly = yc - C;
  const bx = Math.sqrt(Math.max(0, (rOut - 34) ** 2 - ap * ap)) * (ap >= rIn ? .86 : 1) - (ap >= rIn ? 0 : 0), by = ly;
  ctx.hits.push({ slot: b.slot, d: `M-600,${f2(yc - bw / 2)} H1680 V${f2(yc + bw / 2)} H-600 Z`, rule: 'nonzero', transform: `rotate(${f2(th)} ${C} ${C})`, clip: cid, cx: C + bx * cs - by * sn, cy: C + bx * sn + by * cs });
  let inner = '';
  if (!b.flag) { inner += rect(yc - bw / 2, yc + bw / 2, GHOST[b.slot % GHOST.length]); if (b.textHint) inner += rect(yc - bw * .22, yc + bw * .22, BAND_HINT); return `<g clip-path="url(#${cid})"><g transform="rotate(${f2(th)} ${C} ${C})">${inner}</g></g>`; }
  const fl = getFlag(b.flag), ws = weightsOf(fl), hasText = !!(b.text && b.text.trim());
  const stripes = (list, y0, y1) => { const tot = list.reduce((a, x) => a + x.w, 0); let y = y0, o = ''; list.forEach(it => { const h = (y1 - y0) * it.w / tot; o += rect(y, y + h, tone(it.c)); y += h; }); return o; };
  let bandH = bw, fgc = null;
  if (!hasText) inner += stripes(fl.c.map((c, i) => ({ c, w: ws[i] })), yc - bw / 2, yc + bw / 2);
  else {
    const sc = scheme(fl, cfg.textMode, b.flag === 'poc' && cfg.textMode === 'replace' ? '#000000' : null), n = sc.others.length, k = Math.ceil(n / 2);
    const outer = n === 1 ? sc.others : sc.others.slice(0, k), innerL = n === 1 ? sc.others : sc.others.slice(k);
    bandH = n ? bw * .5 : bw;
    if (n) { inner += stripes(outer, yc - bw / 2, yc - bandH / 2 + .5); if (innerL.length) inner += stripes(innerL, yc + bandH / 2 - .5, yc + bw / 2); }
    inner += rect(yc - bandH / 2, yc + bandH / 2, tone(sc.bg)); fgc = sc.fgc;
  }
  let out = `<g clip-path="url(#${cid})"><g transform="rotate(${f2(th)} ${C} ${C})">${inner}`;
  if (hasText) {
    const ty = TYPES[cfg.type] || TYPES.modern, txt = b.text.trim().toUpperCase(), sp = isCJK(txt) ? Math.max(ty.sp, .3) : ty.sp;
    const cjk = isCJK(txt), hf = cjk ? .5 : .38, sgn = p > 0 ? -1 : 1, pad = 6;
    const lo = ap - bandH / 2 + 2, hi = ap + bandH / 2 - 2, wAt = f => textWidth(txt, f, ty.w, ty.css, sp);
    const cT = Math.cos(rad(th)), sT = Math.sin(rad(th));
    const nrm = (x, y) => { const X = x * cT - y * sT, Y = x * sT + y * cT; return Math.pow(Math.pow(Math.abs(X), SHP) + Math.pow(Math.abs(Y), SHP), 1 / SHP); };
    const room = SHP !== 2 ? (f, d) => {
      // 方形：沿帶子掃描，找文字上下緣都落在環上的最長一段
      const ys = [sgn * (d - hf * f), sgn * d, sgn * (d + hf * f)]; if (d - hf * f < lo || d + hf * f > hi) return null;
      let best = null, st = null;
      for (let x = -560; x <= 562; x += 6) {
        const ok = x <= 560 && ys.every(y => { const n = nrm(x, y); return n >= rIn + pad && n <= rOut - pad; });
        if (ok && st === null) st = x; if (!ok && st !== null) { if (!best || x - 6 - st > best.w) best = { w: x - 6 - st, x: (x - 6 + st) / 2 }; st = null; }
      }
      return best;
    } : (f, d) => {
      const ya = d - hf * f, yb = d + hf * f; if (ya < lo || yb > hi || yb >= rOut - pad) return null;
      const xb = Math.sqrt((rOut - pad) ** 2 - yb * yb);
      if (ya >= rIn + pad) return { w: 2 * xb, x: 0 };
      const xa = Math.sqrt(Math.max(0, (rIn + pad) ** 2 - ya * ya)); return xb > xa ? { w: xb - xa, x: (xa + xb) / 2 } : null;
    };
    let fs = 0, tx = along, td = ap;
    for (let i = 0; i <= 24; i++) {
      const d = lo + (hi - lo) * i / 24; let a = 0, b = bandH * .62;
      for (let k = 0; k < 18; k++) { const m = (a + b) / 2, r = room(m, d); if (r && wAt(m) <= r.w) a = m; else b = m; }
      if (a > fs) { const r = room(a, d); fs = a; tx = r.x; td = d; }
    }
    if (fs < 1) { fs = bandH * .3; }
    const ycT = C + sgn * td;
    out += `<text x="${f2(C + tx)}" y="${f2(ycT + fs * (cjk ? .36 : .355))}" text-anchor="middle" font-family="${esc(ty.css)}" font-size="${f2(fs)}" font-weight="${ty.w}" letter-spacing="${f2(sp * fs)}" fill="${fgc}">${esc(txt)}</text>`;
  }
  return out + '</g></g>';
}
// 網點漸變：色塊之間用網點過渡（平面印刷），不用連續漸層
function htSweep(list, A0, A1, ri, ro, wrap) {
  const n = list.length, sec = (A1 - A0) / n, st = Math.max(3.5, Math.min(9, sec * Math.PI / 180 * (ri + ro) / 2 / 6)), rows = [];
  let g = '';
  for (let k = 0; k < n; k++) { const a0 = A0 + k * sec - .3, a1 = A0 + (k + 1) * sec + .3, m = Math.max(2, Math.ceil((a1 - a0) / 3)); let d = `M${C},${C}`; for (let j = 0; j <= m; j++) { const [x, y] = P(ro + 80, a0 + (a1 - a0) * j / m); d += ` L${f2(x)},${f2(y)}`; } g += `<path d="${d} Z" fill="${list[k]}"/>`; }
  for (let r = ri + st / 2; r < ro + st; r += st) rows.push(r);
  const nb = wrap ? n : n - 1, w = sec * .56;
  for (let k = 0; k < nb; k++) {
    const B = A0 + (k + 1) * sec, cur = list[k], nxt = list[(k + 1) % n];
    rows.forEach((r, ri2) => { const da = st / r * 57.2958, off = (ri2 % 2) * da / 2;
      for (let a = B - w / 2 + off; a < B + w / 2; a += da) { const t = (a - (B - w / 2)) / w, rad = st * .74 * (t < .5 ? t / .5 : (1 - t) / .5); if (rad < .5) continue; const [x, y] = P(r, a); g += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(rad)}" fill="${t < .5 ? nxt : cur}"/>`; } });
  }
  return g;
}
function render(cfg, opt = {}) {
  TONE = cfg.tone; SHP = SHAPES[cfg.shape] || 2;
  const uid = 'p' + (UID++), ctx = { defs: [], hits: [] };
  const rIn = R * (1 - cfg.thickness);
  let segIn = rIn, segOut = R, trIn = 0, trOut = 0;
  const tr = cfg.track;
  if (tr && tr.on) {
    const tw = (R - rIn) * tr.width, g = cfg.gap;
    if (tr.pos === 'outer') { trIn = R - tw; trOut = R; segOut = trIn - g; } else { trIn = rIn; trOut = rIn + tw; segIn = trOut + g; }
  }
  let body = '';
  if (opt.photo) {
    const ph = opt.photo, sc = (2 * R) / Math.min(ph.w, ph.h) * ph.zoom, w = ph.w * sc, h = ph.h * sc;
    ctx.defs.push(`<clipPath id="${uid}-ph">${clipShape(R)}</clipPath>`);
    body += `<image class="ph" href="${ph.src}" x="${f2(C - w / 2 + ph.x)}" y="${f2(C - h / 2 + ph.y)}" width="${f2(w)}" height="${f2(h)}" preserveAspectRatio="none" clip-path="url(#${uid}-ph)"/>`;
  } else if (opt.placeholder) {
    ctx.defs.push(`<clipPath id="${uid}-pc">${clipShape(R)}</clipPath>`);
    body += `<g clip-path="url(#${uid}-pc)"><rect width="1080" height="1080" fill="${opt.wire ? '#EDEBE6' : '#DAD7D0'}"/><circle cx="540" cy="455" r="150" fill="#F6F5F2"/><ellipse cx="540" cy="930" rx="320" ry="260" fill="#F6F5F2"/></g>`;
  }
  if (cfg.gap > 0 && cfg.gapColor !== 'transparent') body += `<path d="${annulus(rIn, R)}" fill-rule="evenodd" fill="${cfg.gapColor}"/>`;
  const geom = makeGeom(cfg, segIn, segOut);
  if (cfg.base === 'flag' || cfg.base === 'gradient') {
    const fl = getFlag(cfg.baseFlag), cid = uid + '-bf';
    ctx.defs.push(`<clipPath id="${cid}"><path d="${annulus(segIn, segOut)}" clip-rule="evenodd"/></clipPath>`);
    const [hx, hy] = P((segIn + segOut) / 2, 180);
    ctx.hits.push({ slot: cfg.baseSlot, d: annulus(segIn, segOut), rule: 'evenodd', cx: hx, cy: hy });
    if (!fl) body += `<path d="${annulus(segIn, segOut)}" fill-rule="evenodd" fill="${GHOST[0]}"/>`;
    else if (cfg.base === 'flag') { const h = 2 * R, w = h * 1.5; body += `<g clip-path="url(#${cid})">${flagRect(fl, C - w / 2, C - h / 2, w, h, uid)}</g>`; }
    else {
      const cols = (fl.c.length > 1 ? fl.c : [fl.c[0], fl.c[0]]).map(c => tone(c));
      body += `<g clip-path="url(#${cid})">${htSweep(cols, -90, 270, segIn, segOut, true)}</g>`;
    }
  } else {
    const segs = cfg.segments, total = segs.reduce((a, s) => a + (s.span || 1), 0), full = segs.length === 1;
    let a = cfg.start;
    segs.forEach(s => { const sp = 360 * (s.span || 1) / total; body += drawSegment(cfg, s, geom, a, a + sp, uid, ctx, full); a += sp; });
  }
  (cfg.banners || []).forEach(b => body += drawBanner(cfg, b, segIn, segOut, uid, ctx));
  if (tr && tr.on) {
    body += `<path d="${annulus(trIn, trOut)}" fill-rule="evenodd" fill="${tr.wire ? '#E8E4DE' : cfg.trackColor}"/>`;
    const rm = (trIn + trOut) / 2, fs = (trOut - trIn) * .56;
    tr.slots.forEach((si, k) => {
      const top = k === 0, a0 = top ? -178 : 2, a1 = top ? -2 : 178;
      const [bx, by] = P(rm, top ? -9 : 9);
      ctx.hits.push({ slot: si, d: sector(trIn, trOut, a0, a1), rule: 'nonzero', cx: bx, cy: by });
      if (tr.texts[k]) body += arcText(cfg, uid, top ? -90 : 90, 168, rm, tr.texts[k], fs, cfg.trackFg, ctx);
      else if (tr.wire) { const sh = sector(rm - (trOut - trIn) * .12, rm + (trOut - trIn) * .12, top ? -120 : 60, top ? -60 : 120); body += `<path d="${sh}" fill="#D6D0C7"/>`; }
    });
  }
  if (cfg.rim) body += SHP !== 2 ? `<path d="${shapeD(rIn - 2)}" fill="none" stroke="${cfg.gapColor === 'transparent' ? '#FFFFFF' : cfg.gapColor}" stroke-width="5"/>` : `<circle cx="${C}" cy="${C}" r="${f2(rIn - 2)}" fill="none" stroke="${cfg.gapColor === 'transparent' ? '#FFFFFF' : cfg.gapColor}" stroke-width="5"/>`;
  // 互動層：點格子、編號、目前選取
  let over = '';
  if (opt.interactive || opt.badges) {
    const seen = new Set();
    if (opt.interactive) over += '<g class="hits">' + ctx.hits.map(h => `<path d="${h.d}" fill-rule="${h.rule}" fill="#FFFFFF" fill-opacity="0.001" data-slot="${h.slot}"${h.transform ? ` transform="${h.transform}"` : ''}${h.clip ? ` clip-path="url(#${h.clip})"` : ''}/>`).join('') + '</g>';
    if (opt.highlight != null) over += ctx.hits.filter(h => h.slot === opt.highlight).map(h => { const pth = `d="${h.d}" fill-rule="${h.rule}"${h.transform ? ` transform="${h.transform}"` : ''}`; const g0 = h.clip ? `<g clip-path="url(#${h.clip})">` : '<g>'; return `${g0}<path ${pth} fill="#FFFFFF" fill-opacity=".16" stroke="#FFFFFF" stroke-width="10" pointer-events="none"/><path ${pth} fill="none" stroke="#1D1B19" stroke-width="4" stroke-dasharray="14 10" pointer-events="none"/></g>`; }).join('');
    if (opt.badges) ctx.hits.forEach(h => {
      if (seen.has(h.slot)) return; seen.add(h.slot);
      const filled = opt.filled ? opt.filled[h.slot] : true, r = opt.badgeR || 30;
      const num = String(h.slot + 1).padStart(2, '0');
      over += `<g pointer-events="none"><circle cx="${f2(h.cx)}" cy="${f2(h.cy)}" r="${r}" fill="${filled ? '#141414' : '#E9E6DF'}" stroke="${filled ? '#E9E6DF' : '#141414'}" stroke-width="${filled ? 4 : 3}" ${filled ? '' : 'stroke-dasharray="7 6"'}/><text x="${f2(h.cx)}" y="${f2(h.cy + r * .34)}" text-anchor="middle" font-family="'JetBrains Mono',ui-monospace,Menlo,monospace" font-weight="500" font-size="${r * .9}" fill="${filled ? '#E9E6DF' : '#141414'}">${filled ? num : '+'}</text></g>`;
    });
  }
  SHP = 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1080 1080" width="${opt.size || 1080}" height="${opt.size || 1080}"><defs>${ctx.defs.join('')}</defs>${body}${over}</svg>`;
}

/* ================================================================
   狀態 → 繪製設定
   ================================================================ */
function blankSlots(L) { return L.slots.map(d => ({ kind: d.kind, flag: null, text: d.kind === 'text' && d.def ? d.def[1] : '', textOn: d.kind === 'text', pattern: 'auto', textCapable: d.text || d.kind === 'text' })); }
function suggestedSlots(L) { return L.slots.map(d => ({ kind: d.kind, flag: d.def ? d.def[0] : null, text: d.def && d.def[1] ? d.def[1] : '', textOn: !!(d.def && d.def[1]), pattern: 'auto', textCapable: d.text || d.kind === 'text' })); }
function initialState() { return { v: 2, layout: 'quad', slots: suggestedSlots(LAYOUT.quad), look: 'soft', width: 'm', shape: 'circle', gaps: false, rim: false, joint: 'arrow', type: 'modern', custom: [] }; }
function buildCfg(st, opts = {}) {
  const L = LAYOUT[st.layout], look = LOOK[opts.look || st.look];
  let sl = st.slots.map(s => Object.assign({}, s));
  if (opts.wire) sl = sl.map((s, i) => Object.assign(s, { flag: null, text: s.kind === 'text' ? '' : s.text, textOn: !!(L.slots[i].text || s.kind === 'text'), textCapable: true, _wire: true }));
  const cfg = {
    thickness: WIDTHS[st.width] || .19, start: -90, shape: st.shape || 'circle',
    joint: st.joint === 'arrow' ? (L.arrow || 'cw') : st.joint, jointDepth: st.joint === 'slant' ? .7 : .95,
    gap: st.gaps ? 5 : 0, gapColor: st.gaps ? look.gap : 'transparent', rim: st.rim,
    tone: opts.wire ? { sat: 1, comp: 0, target: .7, lift: 0, warm: 0, dark: 0 } : look.tone, textMode: look.text, trackColor: look.track, trackFg: look.trackFg,
    type: st.type, base: 'segments', segments: [], banners: [], track: null,
  };
  return Object.assign(cfg, L.build(sl));
}

/* ================================================================
   介面
   ================================================================ */
let state = loadState() || initialState();
if (!Array.isArray(state.custom)) state.custom = [];
// 自訂旗幟：與內建旗幟同一套資料結構，存在 state.custom
function registerCustom() {
  for (let i = FLAGS.length - 1; i >= 0; i--) if (FLAGS[i].custom) FLAGS.splice(i, 1);
  Object.keys(FLAG).forEach(k => { if (FLAG[k].custom) delete FLAG[k]; });
  state.custom.forEach(u => { const f = { id: u.id, g: 'mine', zh: u.name, en: u.name, c: u.c, w: u.w, img: u.img || null, useImg: u.useImg !== false, custom: true }; FLAGS.splice(FLAGS.findIndex(x => inG(x, 'mix')), 0, f); FLAG[f.id] = f; });
}
registerCustom();
state.slots.forEach(s => { if (s.flag && !getFlag(s.flag)) s.flag = null; });
let photo = null, step = 0, sheetSlot = 0, sheetGuided = false, flagCat = 'all', sloCat = 'theme';
const previewEl = $('#preview');
// 手機：主預覽捲出畫面時，右下角顯示小預覽，點一下回到預覽
const miniEl = document.createElement('button'); miniEl.type = 'button'; miniEl.id = 'miniPrev'; miniEl.setAttribute('aria-label', 'Preview'); document.body.appendChild(miniEl);
miniEl.addEventListener('click', () => previewEl.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' }));
let miniOut = false;
let miniFoot = false;
new IntersectionObserver(es => { es.forEach(e => { miniOut = !e.isIntersecting && previewEl.offsetParent !== null; miniEl.classList.toggle('on', miniOut && !miniFoot); if (miniOut) drawMini(); }); }, { threshold: .15 }).observe(previewEl);
{ const fo = new IntersectionObserver(es => { miniFoot = es.some(e => e.isIntersecting) || [...document.querySelectorAll('footer, .stance')].some(x => { const r = x.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; }); miniEl.classList.toggle('on', miniOut && !miniFoot); }); document.querySelectorAll('footer, .stance').forEach(x => fo.observe(x)); }
function drawMini() { if (!miniOut) return; miniEl.className = (miniFoot ? '' : 'on') + (state.shape && state.shape !== 'circle' ? ' sh-' + state.shape : ''); miniEl.innerHTML = render(buildCfg(state), { photo, placeholder: !photo }); }

function loadState() {
  try { if (location.hash.length > 4) { const s = JSON.parse(decodeURIComponent(escape(atob(location.hash.slice(1))))); if (s.v === 2 && LAYOUT[s.layout]) return s; } } catch (e) { }
  try { const s = JSON.parse(localStorage.getItem('prideFrame.v2')); if (s && s.v === 2 && LAYOUT[s.layout]) { if (!LOOK[s.look]) s.look = 'classic'; return s; } } catch (e) { }
  return null;
}
function save() {
  try { localStorage.setItem('prideFrame.v2', JSON.stringify(state)); }
  catch (e) { try { const s2 = clone(state); s2.custom.forEach(u => delete u.img); localStorage.setItem('prideFrame.v2', JSON.stringify(s2)); } catch (e2) { } }
}
const filledMap = () => state.slots.map(s => s.kind === 'text' ? !!(s.text && s.textOn !== false) : !!s.flag);
let raf = 0;
function update() {
  previewEl.classList.toggle('sh-rounded', state.shape === 'rounded'); previewEl.classList.toggle('sh-square', state.shape === 'square');
  cancelAnimationFrame(raf);
  raf = requestAnimationFrame(() => {
    const sheetOpen = $('#sheet').classList.contains('on');
    previewEl.innerHTML = render(buildCfg(state), { photo, placeholder: !photo, interactive: true, badges: step === 1 || sheetOpen, filled: filledMap(), highlight: sheetOpen ? sheetSlot : null });
    previewEl.classList.toggle('has-photo', !!photo); drawMini();
    if (sheetOpen) $('#sheetMini').innerHTML = render(buildCfg(state), { photo, placeholder: !photo, highlight: sheetSlot, badges: false, interactive: true });
    const L = LAYOUT[state.layout];
    $('#metaName').textContent = L2(L); $('#metaSub').textContent = L2(LOOK[state.look]) + ' · ' + t({ s: 'wS', m: 'wM', l: 'wL' }[state.width]);
    const code = x => x.toUpperCase().replace(/[^A-Z0-9]+/g, '_').replace(/^_|_$/g, '');
    const used = state.slots.filter(s => s.kind !== 'text' && s.flag).length, n = state.slots.length;
    $('#mcTL').innerHTML = `LAYOUT: ${code(L.en)}<br>SLOTS: ${String(used).padStart(2, '0')} / ${String(n).padStart(2, '0')} FILLED`;
    $('#mcTR').innerHTML = `LOOK: ${code(LOOK[state.look].en)}<br>WIDTH: ${{ s: 'THIN', m: 'MEDIUM', l: 'BOLD' }[state.width]} · JOIN: ${code(state.joint)}`;
    if (typeof updatePhotoStatus === 'function') updatePhotoStatus(); else $('#mcBL').innerHTML = `PHOTO: ${photo ? photo.w + ' × ' + photo.h + ' PX' : 'NONE'}<br>PROCESSING: LOCAL`;
    $('#mcBR').innerHTML = `OUTPUT: 1080 × 1080 PX<br>FORMAT: PNG / SVG`;
    previewEl.setAttribute('aria-label', L2(L));
    save();
    if (step === 1) renderSlotList();
  });
}

/* ---------- 語言 ---------- */
function applyLang() {
  if (!I18N.sc) buildSCLangPack();
  document.documentElement.lang = LANG === 'sc' ? 'zh-Hans' : (LANG === 'zh' ? 'zh-Hant' : 'en');
  document.title = LANG === 'sc' ? '骄傲头像框｜Pride Frame' : (LANG === 'zh' ? '驕傲頭像框｜Pride Frame' : 'Pride Frame｜驕傲頭像框');
  document.querySelectorAll('[data-i18n]').forEach(el => { const v = t(el.dataset.i18n); if (typeof v === 'string') el.textContent = v; });
  $('#langBtn').querySelectorAll('button[data-lang]').forEach(b => {
    const active = b.dataset.lang === LANG;
    b.classList.toggle('on', active);
    b.setAttribute('aria-pressed', String(active));
  });
  $('#flagSearch').placeholder = t('search'); $('#textInput').placeholder = t('textPh');
  $('#hFact').textContent = t('hFact')(FLAGS.filter(f => !inG(f, 'mix') && !f.custom).length);
  buildSteps(); buildRail(); buildLooks(); buildCtl(); buildTypes(); buildPhotoBox(); setStep(step); update();
  if (typeof buildModes === 'function') { buildModes(); $('#avGuide').hidden = !state.guide; $('#avGuide').innerHTML = `<span>${esc(t('guideNote'))}</span>`; setMode(state.mode || 'avatar'); setTimeout(footHT, 60); }
}
$('#langBtn').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-lang]');
  if (!b) return;
  const next = b.dataset.lang;
  if (next === LANG) return;
  LANG = next;
  havenLangTouched = true;
  try { localStorage.setItem('prideFrame.lang', LANG); } catch (err) { }
  applyLang();
});

/* ---------- 步驟 ---------- */
function buildSteps() {
  $('#steps').innerHTML = t('steps').map((s, i) => `<button class="step${i === step ? ' on' : ''}${i < step ? ' done' : ''}" type="button" data-step="${i}"><span class="n">0${i + 1}</span><b>${s}</b></button>`).join('');
  $('#steps').querySelectorAll('[data-step]').forEach(b => b.addEventListener('click', () => setStep(+b.dataset.step)));
}
function setBtn(el, text, k) { el.innerHTML = `<span>${esc(text)}</span>` + (el.classList.contains('primary') ? '<span class="ar"></span>' : ''); if (k) el.dataset.k = k; }
function setStep(i) {
  step = Math.max(0, Math.min(4, i));
  document.querySelectorAll('.pane').forEach(p => p.classList.toggle('on', +p.dataset.pane === step));
  $('#steps').querySelectorAll('.step').forEach((b, k) => { b.classList.toggle('on', k === step); b.classList.toggle('done', k < step); });
  $('#navBack').disabled = step === 0;
  setBtn($('#navNext'), step === 4 ? t('download') : t('next'), step === 4 ? 'PNG' : '0' + (step + 2));
  if (step === 1) renderSlotList();
  if (step === 2) buildLooks();
  update(); paneTop($('#panel'));
}
function paneTop(p) { if (!p) return; p.scrollTop = 0; const sc = p.querySelector('.pane-scroll'); if (sc) sc.scrollTop = 0; p.querySelectorAll('.pane.on,[data-wp].on').forEach(x => x.scrollTop = 0); const r = p.getBoundingClientRect(); if (r.top < 0) scrollBy({ top: r.top - 8, behavior: 'instant' }); }
$('#navBack').addEventListener('click', () => setStep(step - 1));
$('#navNext').addEventListener('click', () => { if (step === 4) doExport('png-1080'); else setStep(step + 1); });

/* ---------- 1. 版型畫廊 ---------- */
function buildRail() {
  const rail = $('#rail'); rail.innerHTML = '';
  LAYOUTS.forEach(L => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'layout' + (L.id === state.layout ? ' on' : '');
    const ws = { v: 2, layout: L.id, slots: blankSlots(L), look: 'soft', width: 'm', gaps: L.gaps, rim: false, joint: L.joint, type: 'modern' };
    b.innerHTML = render(buildCfg(ws, { wire: true }), { placeholder: true, wire: true, size: 220, badges: true, badgeR: 58, filled: L.slots.map(() => true) }) + `<b>${L2(L)}</b><small class="m">${String(L.slots.length).padStart(2, '0')} ${L.slots.length > 1 ? 'SLOTS' : 'SLOT'}</small>`;
    b.addEventListener('click', () => chooseLayout(L.id));
    rail.appendChild(b);
  });
  requestAnimationFrame(railArrows);
}
document.querySelectorAll('[data-rail]').forEach(b => b.addEventListener('click', () => $('#rail').scrollBy({ left: +b.dataset.rail * 300, behavior: 'smooth' })));
function railArrows() {
  const r = $('#rail'), [l, rt] = document.querySelectorAll('.rail-btn');
  l.disabled = r.scrollLeft < 8; rt.disabled = r.scrollLeft + r.clientWidth > r.scrollWidth - 8;
  const card = r.firstElementChild; if (!card) return;
  const cw = card.getBoundingClientRect().width, n = r.children.length;
  const a = Math.min(n, Math.round(r.scrollLeft / cw) + 1), b = Math.min(n, Math.floor((r.scrollLeft + r.clientWidth + 4) / cw));
  $('#railNote').textContent = `LAYOUTS ${String(a).padStart(2, '0')}–${String(Math.max(a, b)).padStart(2, '0')} / ${String(n).padStart(2, '0')}`;
}
// 滑鼠滾輪在版型列上也能左右捲（到頭後才交回頁面捲動）
$('#rail').addEventListener('wheel', e => {
  const el = e.currentTarget; if (Math.abs(e.deltaY) <= Math.abs(e.deltaX) || el.scrollWidth <= el.clientWidth + 1) return;
  const next = Math.max(0, Math.min(el.scrollWidth - el.clientWidth, el.scrollLeft + e.deltaY));
  if (next !== el.scrollLeft) { e.preventDefault(); el.scrollLeft = next; }
}, { passive: false });
$('#rail').addEventListener('scroll', railArrows, { passive: true }); window.addEventListener('resize', railArrows);
function chooseLayout(id) {
  const L = LAYOUT[id], prev = state.slots;
  const flagsPrev = prev.filter(s => s.kind !== 'text' && s.flag).map(s => s);
  const textsPrev = prev.filter(s => s.text && s.textOn).map(s => s.text);
  const ns = blankSlots(L);
  // 換版型時，沿用已選的旗與標語，依序放進新格子
  let fi = 0, ti = 0;
  ns.forEach(s => {
    if (s.kind === 'text') { if (textsPrev[ti]) { s.text = textsPrev[ti++]; s.textOn = true; } }
    else if (flagsPrev[fi]) { const p = flagsPrev[fi++]; s.flag = p.flag; if (s.textCapable && p.textOn && p.text) { s.text = p.text; s.textOn = true; ti++; } }
  });
  state.layout = id; state.slots = ns; state.joint = L.joint; state.gaps = L.gaps;
  document.querySelectorAll('.layout').forEach((b, k) => b.classList.toggle('on', LAYOUTS[k].id === id));
  buildCtl(); update();
  openSheet(0, true);
}

/* ---------- 2. 格子清單 ---------- */
function slotName(i) {
  const L = LAYOUT[state.layout], d = L.slots[i], pos = t('pos');
  return d.pos === 'n' ? pos.n(i + 1) : pos[d.pos];
}
function renderSlotList() {
  const box = $('#slotList'); box.innerHTML = '';
  state.slots.forEach((s, i) => {
    const fl = s.flag ? getFlag(s.flag) : null, filled = s.kind === 'text' ? !!s.text : !!fl;
    const b = document.createElement('button'); b.type = 'button'; b.className = 'slot';
    const line2 = s.kind === 'text' ? (s.text || t('noText')) : (fl ? (s.textCapable ? (s.textOn && s.text ? '“' + s.text + '”' : t('noText')) : '') : t('empty'));
    b.innerHTML = `<span class="badge${filled ? '' : ' empty'}">${filled ? String(i + 1).padStart(2, '0') : '+'}</span><span class="thumb">${fl ? flagThumb(fl) : (s.kind === 'text' ? `<svg viewBox="0 0 150 100"><rect width="150" height="100" fill="#DCD9D2"/><text x="75" y="64" text-anchor="middle" font-size="40" font-weight="700" fill="#141414" font-family="'Archivo Black',Arial Black,sans-serif">Aa</text></svg>` : '')}</span><span style="min-width:0"><div class="t1">${esc(slotName(i))}${fl ? ' · ' + esc(L2(fl)) : (s.kind === 'text' ? ' · ' + t('textOnly') : '')}</div><div class="t2">${esc(line2)}</div></span><span class="go m">&gt;&gt;_</span>`;
    b.addEventListener('click', () => openSheet(i, false));
    box.appendChild(b);
  });
}
$('#btnSuggest').addEventListener('click', () => { state.slots = suggestedSlots(LAYOUT[state.layout]); update(); toast(t('applied')); });
$('#btnShuffle').addEventListener('click', () => {
  const pool = FLAGS.filter(f => !inG(f, 'mix') && !f.custom);
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const slo = SLOGANS.filter(g => isZH() || g.id !== 'zh').flatMap(g => g.items).filter(x => x.length < 28);
  state.slots.forEach(s => { if (s.kind === 'text') { s.text = pick(slo); s.textOn = true; return; } s.flag = pick(pool).id; if (s.textCapable) { s.textOn = Math.random() < .75; s.text = s.textOn ? pick(slo) : ''; } });
  update();
});

/* ---------- 選旗與標語彈窗 ---------- */
function openSheet(i, guided) {
  sheetSlot = i; sheetGuided = guided;
  const s = state.slots[i];
  flagCat = 'all'; $('#flagSearch').value = '';
  sloCat = 'theme';
  fillSheet();
  $('#sheet').classList.add('on');
  update();
  setTimeout(() => { const on = $('#flagGrid .fcard.on'); if (on) on.scrollIntoView({ block: 'nearest' }); }, 50);
}
function closeSheet() { $('#sheet').classList.remove('on'); update(); if (step === 0) setStep(1); }
function fillSheet() {
  closeCustom(true);
  const i = sheetSlot, s = state.slots[i], n = state.slots.length, isText = s.kind === 'text';
  $('#sheetStep').textContent = t('slotOf')(i + 1, n);
  $('#sheetTitle').textContent = slotName(i);
  $('#secFlag').style.display = isText ? 'none' : '';
  $('#secText').style.display = (isText || s.textCapable) ? '' : 'none';
  $('#secText').classList.toggle('sub-sec', !isText);
  $('#textOnLabel').textContent = isText ? t('showText') : t('addText');
  $('#sheetPrev').style.display = i > 0 ? '' : 'none';
  setBtn($('#sheetNext'), i < n - 1 ? t('nextSlot') : t('done'), i < n - 1 ? 'S' + String(i + 2).padStart(2, '0') : 'OK');
  fillCats(); buildFlagGrid(); fillPattern(); fillText();
}
function fillCats() {
  const cats = [['all', t('all'), t('all')], ...GROUPS];
  $('#flagCats').innerHTML = cats.map(([id, zh, en]) => `<button type="button" class="chip${flagCat === id ? ' on' : ''}" data-cat="${id}">${Lzh(zh, en)}</button>`).join('');
  $('#flagCats').querySelectorAll('[data-cat]').forEach(b => b.addEventListener('click', () => { flagCat = b.dataset.cat; fillCats(); buildFlagGrid(); }));
}
const isSegSlot = i => state.slots[i].kind !== 'text' && !['banners', 'fill', 'glow', 'spectrum'].includes(state.layout);
function fillPattern() {
  const s = state.slots[sheetSlot], show = isSegSlot(sheetSlot) && !!s.flag;
  $('#patternSec').style.display = show ? '' : 'none';
  if (!show) return;
  const opts = [['auto', t('pAuto'), icoAuto], ['concentric', t('pConc'), icoRings], ['straight', t('pStraight'), icoStripes], ['flag', t('pFlag'), icoFlag], ['gradient', t('pGrad'), icoGrad]];
  segctl($('#patternCtl'), opts, s.pattern || 'auto', v => { s.pattern = v; update(); });
}
function fillText() {
  const s = state.slots[sheetSlot], isText = s.kind === 'text';
  $('#textOn').checked = isText ? s.textOn !== false : !!s.textOn;
  $('#textBox').style.display = $('#textOn').checked ? '' : 'none';
  if (document.activeElement !== $('#textInput')) $('#textInput').value = s.text || '';
  const sugg = s.flag ? [proudOf(s.flag)] : [];
  const groups = [{ id: 'theme', zh: '精選', en: 'Featured', items: [...sugg, ...SLOGANS[0].items] }, ...SLOGANS.slice(1)];
  const ordered = isZH() ? groups : groups.filter(g => g.id !== 'zh').concat(groups.filter(g => g.id === 'zh'));
  $('#sloCats').innerHTML = ordered.map(g => `<button type="button" class="chip${sloCat === g.id ? ' on' : ''}" data-c="${g.id}">${L2(g)}</button>`).join('');
  $('#sloCats').querySelectorAll('[data-c]').forEach(b => b.addEventListener('click', () => { sloCat = b.dataset.c; fillText(); }));
  const cur = ordered.find(g => g.id === sloCat) || ordered[0];
  $('#sloList').innerHTML = [...new Set(cur.items)].map(x => `<button type="button" class="chip${same(x, s.text || '') ? ' on' : ''}" data-s="${esc(x)}">${esc(x)}</button>`).join('');
  $('#sloList').querySelectorAll('[data-s]').forEach(b => b.addEventListener('click', () => { s.text = b.dataset.s; s.textOn = true; $('#textInput').value = s.text; fillText(); update(); }));
}
const primG = f => Array.isArray(f.g) ? f.g[0] : f.g;
function buildFlagGrid() {
  const s = state.slots[sheetSlot], q = $('#flagSearch').value.trim().toLowerCase();
  closeCustom(true);
  let list = FLAGS.filter(f => (flagCat === 'all' || inG(f, flagCat)) && (!q || f.zh.toLowerCase().includes(q) || toSC(f.zh).toLowerCase().includes(q) || f.en.toLowerCase().includes(q) || f.id.includes(q)));
  if (flagCat === 'all') list.sort((a, b) => (b.custom ? 1 : 0) - (a.custom ? 1 : 0));
  else list.sort((a, b) => (primG(a) === flagCat ? 0 : 1) - (primG(b) === flagCat ? 0 : 1));
  const total = FLAGS.filter(f => !f.custom).length;
  $('#flagCount').textContent = `${list.length} / ${total}`;
  const showAdd = !q && (flagCat === 'all' || flagCat === 'mine');
  const card = f => `<button type="button" class="fcard${f.id === s.flag ? ' on' : ''}" data-f="${f.id}">${flagThumb(f)}<span>${esc(L2(f))}<small>${esc(f.custom ? t('customTag') : (isZH() ? f.en : f.zh))}</small></span></button>`;
  $('#flagGrid').innerHTML = (showAdd ? `<button type="button" class="fcard add" id="fAdd"><span class="ph" aria-hidden="true">+</span><span>${esc(t('addFlag'))}<small>UPLOAD / CUSTOM</small></span></button>` : '')
    + list.map(f => f.custom ? `<div class="fwrap">${card(f)}<button type="button" class="fedit" data-edit="${f.id}">${esc(t('edit'))}</button></div>` : card(f)).join('');
  $('#flagGrid').querySelectorAll('[data-f]').forEach(b => b.addEventListener('click', () => {
    s.flag = b.dataset.f;
    $('#flagGrid').querySelectorAll('.fcard').forEach(x => x.classList.toggle('on', x === b));
    fillPattern(); fillText(); update();
  }));
  $('#flagGrid').querySelectorAll('[data-edit]').forEach(b => b.addEventListener('click', () => openCustom(b.dataset.edit)));
  const add = $('#fAdd'); if (add) add.addEventListener('click', () => openCustom(null));
}

/* ---------- 自訂旗幟：上傳圖片自動讀出色條，或自己挑色 ---------- */
let draft = null;
const NEUTRAL = ['#D9D6CF', '#FFFFFF', '#8F8C86'];
function openCustom(id) {
  const u = id ? state.custom.find(x => x.id === id) : null;
  draft = u ? clone(u) : { id: null, name: '', c: NEUTRAL.slice(), w: null, img: null, useImg: true };
  $('#flagGrid').hidden = true; $('#flagCats').hidden = true; $('#flagSearch').closest('.fi').hidden = true; $('#patternSec').style.display = 'none';
  $('#cbox').hidden = false; $('#sheet').classList.add('editing');
  $('#cbName').value = draft.name || '';
  $('#cbName').placeholder = t('cbDefault') + ' ' + (state.custom.length + (u ? 0 : 1));
  $('#cbDel').style.display = u ? '' : 'none';
  setBtn($('#cbUse'), u ? t('cbSave') : t('cbUse'), 'OK');
  drawDraft();
  $('#sheet .sheet-body').scrollTop = 0;
}
function closeCustom(silent) {
  if ($('#cbox').hidden) return;
  $('#cbox').hidden = true; $('#sheet').classList.remove('editing'); $('#flagGrid').hidden = false; $('#flagCats').hidden = false; $('#flagSearch').closest('.fi').hidden = false;
  draft = null;
  if (!silent) { buildFlagGrid(); fillPattern(); }
}
function draftFlag() { return { id: 'draft', zh: '', en: '', c: draft.c, w: draft.w, img: draft.img, useImg: draft.useImg }; }
function drawDraft() {
  $('#cbPrev').innerHTML = flagThumb(draftFlag());
  setBtn($('#cbFileBtn'), draft.img ? t('cbUpload2') : t('cbUpload'));
  $('#cbImgRow').style.display = draft.img ? '' : 'none';
  $('#cbUseImg').checked = draft.useImg !== false;
  $('#cbCount').textContent = String(draft.c.length).padStart(2, '0') + ' / 12';
  $('#cbSw').innerHTML = draft.c.map((c, i) => `<div class="sw"><span class="n">${String(i + 1).padStart(2, '0')}</span><input type="color" value="${c.toLowerCase()}" data-i="${i}" aria-label="${i + 1}"><span class="hex">${c.toUpperCase()}</span>${draft.c.length > 1 ? `<button type="button" class="x" data-x="${i}" aria-label="−">×</button>` : ''}</div>`).join('');
  $('#cbSw').querySelectorAll('input[type=color]').forEach(inp => inp.addEventListener('input', () => {
    draft.c[+inp.dataset.i] = inp.value.toUpperCase(); inp.nextElementSibling.textContent = inp.value.toUpperCase();
    $('#cbPrev').innerHTML = flagThumb(draftFlag());
  }));
  $('#cbSw').querySelectorAll('[data-x]').forEach(b => b.addEventListener('click', () => { const i = +b.dataset.x; draft.c.splice(i, 1); if (draft.w) draft.w.splice(i, 1); drawDraft(); }));
  $('#cbAdd').disabled = draft.c.length >= 12;
}
$('#cbAdd').addEventListener('click', () => { if (draft.c.length >= 12) return; draft.c.push(draft.c[draft.c.length - 1]); if (draft.w) draft.w.push(1); drawDraft(); });
$('#cbUseImg').addEventListener('change', e => { draft.useImg = e.target.checked; drawDraft(); });
$('#cbBack').addEventListener('click', () => closeCustom(false));
$('#cbFileBtn').addEventListener('click', () => $('#flagFile').click());
$('#flagFile').addEventListener('change', e => { const f = e.target.files[0]; e.target.value = ''; if (f) readFlagImage(f); });
$('#cbUse').addEventListener('click', () => {
  const name = ($('#cbName').value.trim() || $('#cbName').placeholder).slice(0, 24);
  const rec = { id: draft.id || 'u' + Date.now().toString(36), name, c: draft.c.slice(), w: draft.w ? draft.w.slice() : null, img: draft.img, useImg: draft.useImg !== false };
  if (!rec.w || rec.w.every(v => v === rec.w[0])) delete rec.w;
  if (!rec.img) { delete rec.img; delete rec.useImg; }
  const k = state.custom.findIndex(x => x.id === rec.id);
  if (k >= 0) state.custom[k] = rec; else state.custom.push(rec);
  registerCustom();
  state.slots[sheetSlot].flag = rec.id;
  flagCat = 'mine'; fillCats(); closeCustom(false); fillText(); update();
});
$('#cbDel').addEventListener('click', () => {
  if (!draft || !draft.id) return;
  const id = draft.id;
  state.custom = state.custom.filter(x => x.id !== id);
  state.slots.forEach(s => { if (s.flag === id) { s.flag = null; s.pattern = 'auto'; } });
  registerCustom(); closeCustom(false); fillText(); update();
});
function readFlagImage(file) {
  if (!file.type.startsWith('image/')) { toast(t('cbBad'), true); return; }
  const url = URL.createObjectURL(file), img = new Image();
  img.onload = () => {
    try {
      const k = Math.min(1, 480 / img.naturalWidth, 320 / img.naturalHeight);
      const cv = document.createElement('canvas'); cv.width = Math.max(1, Math.round(img.naturalWidth * k)); cv.height = Math.max(1, Math.round(img.naturalHeight * k));
      const g = cv.getContext('2d'); g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, cv.width, cv.height); g.drawImage(img, 0, 0, cv.width, cv.height);
      draft.img = cv.toDataURL('image/jpeg', .88); draft.useImg = true;
      const st = detectStripes(img); draft.c = st.c; draft.w = st.w;
      if (!$('#cbName').value.trim()) $('#cbName').value = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').slice(0, 24);
      drawDraft(); toast(t('cbRead').replace('{n}', st.c.length));
    } catch (err) { console.error(err); toast(t('cbBad'), true); }
    URL.revokeObjectURL(url);
  };
  img.onerror = () => { URL.revokeObjectURL(url); toast(t('cbBad'), true); };
  img.src = url;
}
// 從圖片讀出橫條：取右半部每一列的中位色，相鄰列顏色接近就併成同一條
function detectStripes(img) {
  const W = 64, H = 120, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const g = cv.getContext('2d', { willReadFrequently: true }); g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, W, H); g.drawImage(img, 0, 0, W, H);
  const d = g.getImageData(0, 0, W, H).data, x0 = Math.floor(W * .56), x1 = W - 2;
  const med = a => { a.sort((p, q) => p - q); return a[a.length >> 1]; };
  const rows = [];
  for (let y = 0; y < H; y++) { const r = [], gg = [], b = []; for (let x = x0; x <= x1; x++) { const i = (y * W + x) * 4; r.push(d[i]); gg.push(d[i + 1]); b.push(d[i + 2]); } rows.push([med(r), med(gg), med(b)]); }
  const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
  let runs = [];
  rows.forEach(c => { const last = runs[runs.length - 1]; if (last && dist(c, last.m) < 34) { last.s = last.s.map((v, i) => v + c[i]); last.n++; last.m = last.s.map(v => v / last.n); } else runs.push({ s: c.slice(), n: 1, m: c.slice() }); });
  const merge = (i, j) => { const a = runs[i], b = runs[j]; a.s = a.s.map((v, k) => v + b.s[k]); a.n += b.n; a.m = a.s.map(v => v / a.n); runs.splice(j, 1); };
  // 去掉邊緣雜訊造成的細條
  for (let guard = 0; guard < 400; guard++) {
    const i = runs.findIndex(r => r.n < H * .03); if (i < 0 || runs.length < 2) break;
    const L = i > 0 ? dist(runs[i].m, runs[i - 1].m) : 1e9, Rr = i < runs.length - 1 ? dist(runs[i].m, runs[i + 1].m) : 1e9;
    if (L <= Rr) merge(i - 1, i); else merge(i, i + 1);
  }
  while (runs.length > 12) { let bi = 0, bd = 1e9; for (let i = 0; i < runs.length - 1; i++) { const v = dist(runs[i].m, runs[i + 1].m); if (v < bd) { bd = v; bi = i; } } merge(bi, bi + 1); }
  const hex = m => '#' + m.map(v => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase();
  const unit = Math.min(...runs.map(r => r.n));
  const w = runs.map(r => Math.max(1, Math.min(8, Math.round(r.n / unit))));
  return { c: runs.map(r => hex(r.m)), w: w.every(v => v === w[0]) ? null : w };
}
$('#flagSearch').addEventListener('input', buildFlagGrid);
// 仍需橫向捲動時（觸控筆電等），讓一般滑鼠滾輪也能左右捲
document.querySelectorAll('.chips.scroll').forEach(el => el.addEventListener('wheel', e => {
  if (Math.abs(e.deltaY) <= Math.abs(e.deltaX) || el.scrollWidth <= el.clientWidth + 1) return;
  const next = Math.max(0, Math.min(el.scrollWidth - el.clientWidth, el.scrollLeft + e.deltaY));
  if (next !== el.scrollLeft) { e.preventDefault(); el.scrollLeft = next; }
}, { passive: false }));
$('#textOn').addEventListener('change', e => { const s = state.slots[sheetSlot]; s.textOn = e.target.checked; if (s.textOn && !s.text) s.text = s.flag ? proudOf(s.flag) : SLOGANS[0].items[0]; $('#textInput').value = s.text; fillText(); update(); });
$('#textInput').addEventListener('input', e => { const s = state.slots[sheetSlot]; s.text = e.target.value; s.textOn = true; $('#sloList').querySelectorAll('.chip').forEach(c => c.classList.toggle('on', same(c.dataset.s, s.text))); update(); });
$('#sheetClose').addEventListener('click', closeSheet);
$('#sheet').addEventListener('click', e => { if (e.target.id === 'sheet') closeSheet(); });
$('#sheetClear').addEventListener('click', () => { const s = state.slots[sheetSlot]; if (s.kind === 'text') { s.text = ''; } else { s.flag = null; s.text = ''; s.textOn = false; s.pattern = 'auto'; } fillSheet(); update(); });
$('#sheetPrev').addEventListener('click', () => { if (sheetSlot > 0) { sheetSlot--; fillSheet(); update(); $('.sheet-body').scrollTop = 0; } });
$('#sheetNext').addEventListener('click', () => { if (sheetSlot < state.slots.length - 1) { sheetSlot++; fillSheet(); update(); $('.sheet-body').scrollTop = 0; } else { closeSheet(); if (step < 1) setStep(1); } });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { if ($('#sheet').classList.contains('on')) closeSheet(); $('#dlg').classList.remove('on'); } });

// 小圖示
const icoAuto = '<svg viewBox="0 0 34 22"><path d="M17 3l2.2 5.3L25 9l-4.4 3.8L22 19l-5-3.1L12 19l1.4-6.2L9 9l5.8-.7z" fill="currentColor"/></svg>';
const icoRings = '<svg viewBox="0 0 34 22" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M5 20a12 12 0 0 1 24 0"/><path d="M10 20a7 7 0 0 1 14 0"/></svg>';
const icoStripes = '<svg viewBox="0 0 34 22" stroke="currentColor" stroke-width="2.4"><path d="M5 5h24M5 11h24M5 17h24"/></svg>';
const icoFlag = '<svg viewBox="0 0 34 22"><rect x="4" y="3" width="26" height="16" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 3l9 8-9 8z" fill="currentColor"/></svg>';
const icoGrad = '<svg viewBox="0 0 34 22"><defs><linearGradient id="ig"><stop offset="0" stop-color="currentColor" stop-opacity=".15"/><stop offset="1" stop-color="currentColor"/></linearGradient></defs><rect x="4" y="4" width="26" height="14" fill="url(#ig)"/></svg>';

/* ---------- 3. 風格 ---------- */
function buildLooks() {
  const box = $('#looks'); box.innerHTML = '';
  LOOKS.forEach(lk => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'look' + (lk.id === state.look ? ' on' : '') + (lk.pond ? ' is-pond-look' : '');
    b.innerHTML = render(buildCfg(state, { look: lk.id }), { placeholder: true, size: 160 }) + `<b>${L2(lk)}</b><small class="m">${lk.en.toUpperCase()}</small>`;
    b.addEventListener('click', () => { state.look = lk.id; box.querySelectorAll('.look').forEach(x => x.classList.toggle('on', x === b)); update(); });
    box.appendChild(b);
  });
}
const ring = (sw) => `<svg viewBox="0 0 34 22"><circle cx="17" cy="11" r="${9.5 - sw / 2}" fill="none" stroke="currentColor" stroke-width="${sw}"/></svg>`;
const jIco = { straight: '<svg viewBox="0 0 34 22"><rect x="3" y="6" width="12" height="10" fill="currentColor"/><rect x="19" y="6" width="12" height="10" fill="currentColor" opacity=".45"/></svg>', slant: '<svg viewBox="0 0 34 22"><path d="M3 6h14l-4 10H3z" fill="currentColor"/><path d="M19 6h12v10H15z" fill="currentColor" opacity=".45"/></svg>', arrow: '<svg viewBox="0 0 34 22"><path d="M3 6h11l4 5-4 5H3z" fill="currentColor"/><path d="M17 6h14v10H17l4-5z" fill="currentColor" opacity=".45"/></svg>' };
function segctl(el, items, cur, onPick) {
  el.innerHTML = items.map(([v, lab, ic]) => `<button type="button" data-v="${v}" class="${v === cur ? 'on' : ''}">${ic || ''}<span>${lab}</span></button>`).join('');
  el.querySelectorAll('button').forEach(b => b.addEventListener('click', () => { el.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); onPick(b.dataset.v); }));
}
function buildCtl() {
  const shIco = r => `<svg viewBox="0 0 34 22"><rect x="8" y="2" width="18" height="18" rx="${r}" fill="none" stroke="currentColor" stroke-width="2.6"/></svg>`;
  segctl($('#shapeCtl'), [['circle', t('shCircle'), shIco(9)], ['rounded', t('shRounded'), shIco(5)], ['square', t('shSquare'), shIco(1)]], state.shape || 'circle', v => { state.shape = v; update(); buildLooks(); if (typeof buildLayouts === 'function') buildLayouts(); });
  segctl($('#widthCtl'), [['s', t('wS'), ring(2)], ['m', t('wM'), ring(4)], ['l', t('wL'), ring(6.5)]], state.width, v => { state.width = v; update(); buildLooks(); });
  segctl($('#jointCtl'), [['straight', t('jStraight'), jIco.straight], ['slant', t('jSlant'), jIco.slant], ['arrow', t('jArrow'), jIco.arrow]], state.joint, v => { state.joint = v; update(); buildLooks(); });
  $('#tgGaps').checked = !!state.gaps; $('#tgRim').checked = !!state.rim;
}
$('#tgGaps').addEventListener('change', e => { state.gaps = e.target.checked; update(); buildLooks(); });
$('#tgRim').addEventListener('change', e => { state.rim = e.target.checked; update(); buildLooks(); });
function buildTypes() {
  const box = $('#types'); box.innerHTML = '';
  Object.entries(TYPES).forEach(([id, ty]) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'type' + (id === state.type ? ' on' : '');
    b.innerHTML = `<span class="aa" style="font-family:${ty.css.replace(/"/g, "'")};font-weight:${ty.w}">${LANG === 'sc' ? '骄傲 Aa' : (LANG === 'zh' ? '驕傲 Aa' : 'Aa 驕傲')}</span><small>${L2(ty)}</small>`;
    b.addEventListener('click', () => { state.type = id; box.querySelectorAll('.type').forEach(x => x.classList.toggle('on', x === b)); update(); buildLooks(); });
    box.appendChild(b);
  });
}

/* ---------- 4. 照片 ---------- */
function buildPhotoBox() {
  const box = $('#photoBox');
  const lead = $('#p3Lead');
  if (lead) lead.hidden = !!photo;
  if (!photo) {
    const havenBtnHtml = havenAvatarUrl ? `<button class="pf-photo-btn" type="button" id="pUseHaven" style="margin-top:8px">${esc(t('useHavenAvatar'))}</button>` : '';
    const noteTxt = IN_HAVEN_MODAL ? t('privacyHaven') : t('privacy');
    box.innerHTML = `<div class="drop hatch"><span class="xh" style="left:0;top:0"></span><span class="m">INPUT: JPG / PNG / HEIC → LOCAL_CANVAS</span><button class="btn primary" type="button" id="dropBtn" data-k="IMG"><span>${esc(t('choosePhoto'))}</span><span class="ar"></span></button>${havenBtnHtml}</div><p class="pf-photo-hint">${esc(noteTxt)}</p>`;
    $('#dropBtn').addEventListener('click', () => $('#file').click());
    if ($('#pUseHaven')) $('#pUseHaven').addEventListener('click', () => loadPhotoFromUrl(havenAvatarUrl, true));
  } else {
    const pct = Math.round((photo.zoom || 1) * 100);
    const srcLabel = photo._fromHaven ? t('photoSrcHaven') : t('photoSrcLocal');
    const havenRestore = havenAvatarUrl && !photo._fromHaven ? `<button class="pf-photo-btn" type="button" id="pUseHaven">${esc(t('useHavenAvatar'))}</button>` : '';
    const hintTxt = IN_HAVEN_MODAL ? t('photoHintHaven') : `${t('dragNote')} ${t('privacy')}`;
    box.innerHTML = `<div class="pf-photo-card"><div class="pf-photo-head"><div class="pf-photo-info"><img class="pf-photo-thumb" src="${photo.src}" alt=""><div class="pf-photo-meta"><b>${esc(srcLabel)}</b><span id="pMetaSub">${photo.w} × ${photo.h} PX · ${pct}%</span></div></div><div class="pf-zoom-bar"><div class="pf-zoom-pill"><button type="button" id="zOut" aria-label="${esc(t('zoomOut'))}">−</button><span class="pf-zoom-val" id="pZoomVal">${pct}%</span><button type="button" id="zIn" aria-label="${esc(t('zoomIn'))}">+</button></div><button class="pf-photo-btn" type="button" id="pCenter">${esc(t('center'))}</button></div></div><div class="pf-photo-actions"><button class="pf-photo-btn is-primary" type="button" id="pReplace">${esc(t('replacePhoto'))}</button>${havenRestore}<button class="pf-photo-btn is-danger" type="button" id="pRemove">${esc(t('removePhoto'))}</button></div></div><p class="pf-photo-hint">${esc(hintTxt)}</p>`;
    $('#zOut').addEventListener('click', () => zoomBy(1 / 1.12));
    $('#zIn').addEventListener('click', () => zoomBy(1.12));
    $('#pCenter').addEventListener('click', () => { photo.x = 0; photo.y = 0; photo.zoom = 1; update(); photoMoved(); });
    $('#pReplace').addEventListener('click', () => $('#file').click());
    if ($('#pUseHaven')) $('#pUseHaven').addEventListener('click', () => loadPhotoFromUrl(havenAvatarUrl, true));
    $('#pRemove').addEventListener('click', () => { photo = null; havenSyncStatus = 'idle'; buildPhotoBox(); update(); });
  }
  if (typeof updatePhotoStatus === 'function') updatePhotoStatus();
}
function zoomBy(k) { if (!photo) return; photo.zoom = Math.max(1, Math.min(5, photo.zoom * k)); photoMoved(); }
// 拖曳、縮放照片時只移動照片本身，不重畫整個頭像框
function photoMoved() {
  if (photo) {
    const pct = Math.round((photo.zoom || 1) * 100);
    const zv = $('#pZoomVal'); if (zv) zv.textContent = pct + '%';
    const ms = $('#pMetaSub'); if (ms) ms.textContent = `${photo.w} × ${photo.h} PX · ${pct}%`;
  }
  const im = previewEl.querySelector('image.ph');
  if (!im || !photo) return update();
  const sc = (2 * R) / Math.min(photo.w, photo.h) * photo.zoom, w = photo.w * sc, h = photo.h * sc;
  im.setAttribute('x', f2(C - w / 2 + photo.x)); im.setAttribute('y', f2(C - h / 2 + photo.y)); im.setAttribute('width', f2(w)); im.setAttribute('height', f2(h));
}
function loadPhoto(file) {
  if (!file || !file.type.startsWith('image/')) return;
  const fr = new FileReader();
  fr.onload = () => {
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, 1800 / Math.max(img.naturalWidth, img.naturalHeight));
      const cv = document.createElement('canvas'); cv.width = Math.round(img.naturalWidth * k); cv.height = Math.round(img.naturalHeight * k);
      cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
      const src = cv.toDataURL(file.type === 'image/png' ? 'image/png' : 'image/jpeg', .92);
      const im2 = new Image(); im2.onload = () => { havenSyncStatus = 'idle'; photo = { src, w: cv.width, h: cv.height, zoom: 1, x: 0, y: 0, img: im2, _fromHaven: false }; buildPhotoBox(); update(); }; im2.src = src;
    };
    img.src = fr.result;
  };
  fr.readAsDataURL(file);
}
$('#file').addEventListener('change', e => { loadPhoto(e.target.files[0]); e.target.value = ''; });

// 預覽互動：點格子開彈窗；在照片上拖曳、雙指縮放
const pointers = new Map(); let drag = null, pinch = null, downAt = null;
function ptInRing(e) { const r = previewEl.getBoundingClientRect(), k = 1080 / r.width, x = (e.clientX - r.left) * k - C, y = (e.clientY - r.top) * k - C, n = SHAPES[state.shape] || 2, d = n === 2 ? Math.hypot(x, y) : Math.pow(Math.pow(Math.abs(x), n) + Math.pow(Math.abs(y), n), 1 / n); return d >= R * (1 - (WIDTHS[state.width] || .19)) - 4 && d <= R + 6; }
previewEl.addEventListener('pointerdown', e => {
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  previewEl.setPointerCapture(e.pointerId);
  downAt = { x: e.clientX, y: e.clientY, slot: e.target.closest('[data-slot]')?.dataset.slot, ring: ptInRing(e) };
  if (pointers.size === 2 && photo) { const [a, b] = [...pointers.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), z: photo.zoom }; drag = null; }
  else if (photo && !downAt.ring) { drag = { x: e.clientX, y: e.clientY, px: photo.x, py: photo.y }; previewEl.classList.add('dragging'); }
});
previewEl.addEventListener('pointermove', e => {
  if (!pointers.has(e.pointerId)) return;
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pinch && pointers.size === 2) { const [a, b] = [...pointers.values()]; photo.zoom = Math.max(1, Math.min(5, pinch.z * Math.hypot(a.x - b.x, a.y - b.y) / pinch.d)); photoMoved(); return; }
  if (drag) { const k = 1080 / previewEl.clientWidth; photo.x = drag.px + (e.clientX - drag.x) * k; photo.y = drag.py + (e.clientY - drag.y) * k; photoMoved(); }
});
function endPointer(e) {
  pointers.delete(e.pointerId);
  if (pointers.size < 2) pinch = null;
  const moved = downAt ? Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y) : 99;
  if (downAt && moved < 8 && !drag) {
    if (downAt.ring && downAt.slot != null) openSheet(+downAt.slot, false);
    else if (!photo && !downAt.ring) $('#file').click();
  }
  drag = null; downAt = null; previewEl.classList.remove('dragging');
}
previewEl.addEventListener('pointerup', endPointer);
previewEl.addEventListener('pointercancel', e => { pointers.delete(e.pointerId); drag = null; pinch = null; downAt = null; previewEl.classList.remove('dragging'); });
previewEl.addEventListener('wheel', e => { if (!photo) return; e.preventDefault(); zoomBy(e.deltaY < 0 ? 1.06 : 1 / 1.06); }, { passive: false });
['dragenter', 'dragover'].forEach(ev => document.addEventListener(ev, e => { if (e.dataTransfer && [...e.dataTransfer.types].includes('Files')) { e.preventDefault(); previewEl.classList.add('dropping'); } }));
['dragleave', 'drop'].forEach(ev => document.addEventListener(ev, e => { if (ev === 'drop') e.preventDefault(); if (ev === 'drop' || e.target === document.documentElement) previewEl.classList.remove('dropping'); }));
document.addEventListener('drop', e => { previewEl.classList.remove('dropping'); const f = e.dataTransfer && e.dataTransfer.files[0]; if (f) { loadPhoto(f); if (step !== 3) setStep(3); } });

/* ---------- 5. 匯出 ---------- */
function svgToImage(svg) { return new Promise((res, rej) => { const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' })); const img = new Image(); img.onload = () => { res(img); setTimeout(() => URL.revokeObjectURL(url), 1500); }; img.onerror = e => { URL.revokeObjectURL(url); rej(e); }; img.src = url; }); }
async function exportPNG(size, withPhoto) {
  const cv = document.createElement('canvas'); cv.width = cv.height = size; const ctx = cv.getContext('2d'), k = size / 1080;
  if (withPhoto && photo) {
    ctx.save(); ctx.scale(k, k); ctx.clip(new Path2D(shapeD(R, SHAPES[state.shape] || 2)));
    const sc = (2 * R) / Math.min(photo.w, photo.h) * photo.zoom, w = photo.w * sc, h = photo.h * sc;
    ctx.drawImage(photo.img, C - w / 2 + photo.x, C - h / 2 + photo.y, w, h); ctx.restore();
  }
  ctx.drawImage(await svgToImage(render(buildCfg(state), { size })), 0, 0, size, size);
  return new Promise(res => cv.toBlob(res, 'image/png'));
}
const stamp = () => { const d = new Date(), p = n => String(n).padStart(2, '0'); return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}`; };
function showResult(blob, name, isImg) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); try { a.click(); } catch (e) { } a.remove();
  const wall = name.startsWith('pride-wallpaper');
  openDlg(t(wall ? 'resultWall' : 'resultTitle'), isImg ? `<div class="result${wall ? ' wall' : ''}"><img src="${url}" alt=""></div>` : '', `<span class="grow" style="flex:1"></span><a class="btn primary" data-k="${name.endsWith('svg') ? 'SVG' : 'PNG'}" href="${url}" download="${name}"><span>${t('save')}</span><span class="ar"></span></a>`);
}
function emptySlots() { return state.slots.filter(s => s.kind !== 'text' && !s.flag); }
function fillEmpty() { const used = state.slots.map(s => s.flag).filter(Boolean), pool = ['rainbow', 'trans', 'bi', 'pan', 'lesbian', 'nonbinary', 'intersex', 'ace', 'gay', 'aro'].filter(id => getFlag(id) && !used.includes(id)); let k = 0; state.slots.forEach(s => { if (s.kind !== 'text' && !s.flag) s.flag = pool.length ? pool[k++ % pool.length] : (used[0] || 'rainbow'); }); }
async function doExport(kind, force) {
  const em = kind !== 'frame-svg' ? emptySlots().length : 0;
  if (em && !force) {
    openDlg(t('emptyTitle'), `<p>${esc(t('emptyBody').replace('{n}', em))}</p>`, `<span class="grow" style="flex:1"></span><button class="btn" type="button" id="emAuto">${esc(t('emptyFill'))}</button><button class="btn primary" type="button" id="emGo">${esc(t('emptyGo'))}</button>`);
    $('#emAuto').onclick = () => { fillEmpty(); $('#dlg').classList.remove('on'); if (typeof renderSlotList === 'function' && step === 1) renderSlotList(); update(); doExport(kind, true); };
    $('#emGo').onclick = () => { $('#dlg').classList.remove('on'); doExport(kind, true); };
    return;
  }
  try {
    if (kind === 'frame-svg') { showResult(new Blob([render(buildCfg(state), { size: 1080 })], { type: 'image/svg+xml' }), `pride-frame-${stamp()}.svg`, true); return; }
    if (kind.startsWith('png') && !photo) toast(t('noPhotoYet'));
    const blob = await exportPNG(kind === 'png-2048' ? 2048 : 1080, kind.startsWith('png'));
    showResult(blob, `${kind === 'frame-png' ? 'pride-frame' : 'pride-avatar'}-${stamp()}.png`, true);
  } catch (e) { console.error(e); toast(t('failed'), true); }
}
document.querySelectorAll('[data-export]').forEach(b => b.addEventListener('click', () => doExport(b.dataset.export)));
$('#quickDl').addEventListener('click', () => doExport('png-1080'));
$('#btnShare').addEventListener('click', async () => {
  const s2 = clone(state); (s2.custom || []).forEach(u => delete u.img); // 連結只帶色條，不帶圖片
  const url = location.href.split('#')[0] + '#' + btoa(unescape(encodeURIComponent(JSON.stringify(s2))));
  try { await navigator.clipboard.writeText(url); toast(t('copied')); } catch (e) { openDlg(t('share'), `<input class="text-input" id="pfShareInput" value="${esc(url)}" readonly>`, ''); const si = $('#pfShareInput'); if (si) si.addEventListener('click', () => si.select()); }
});

/* ---------- 一般彈窗、提示 ---------- */
function openDlg(title, body, foot) { $('#dlgTitle').textContent = title; $('#dlgBody').innerHTML = body; $('#dlgFoot').innerHTML = foot || ''; $('#dlgFoot').style.display = foot ? '' : 'none'; $('#dlg').classList.add('on'); }
$('#dlgClose').addEventListener('click', () => $('#dlg').classList.remove('on'));
$('#dlg').addEventListener('click', e => { if (e.target.id === 'dlg') $('#dlg').classList.remove('on'); });
$('#aboutBtn').addEventListener('click', () => openDlg(t('about'), '<div class="about">' + t('aboutBody').map(p => `<p>${esc(p)}</p>`).join('') + '</div>', ''));
let toastT = 0;
function toast(m, err) { const el = $('#toast'); el.innerHTML = `<span class="m">${err ? '▲ ERROR' : '■ OK'}</span><span>${esc(m)}</span>`; el.classList.toggle('err', !!err); el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 1800); }


/* ================================================================
   桌布：尺寸 → 模板與標語 → 旗幟 → 風格與細節 → 完成。全部用點選完成，不用拉桿。
   旗幟被拆成色帶、網點與幾何形狀重新構成。
   ================================================================ */
Object.assign(I18N.zh, {
  modes: [['avatar', '頭像框', 'AVATAR'], ['wall', '桌布', 'WALLPAPER']],
  wSteps: ['尺寸', '模板與標語', '旗幟', '風格與細節', '完成'],
  w0h: '尺寸', w0l: '輸入桌布的寬和高（像素）。一開始填的是這個裝置偵測到的螢幕尺寸。',
  wW: '寬', wHh: '高', useDet: (w, h) => `用偵測到的 ${w} × ${h}`, swap: '寬高對調', showSafe: '在預覽中顯示安全範圍',
  safeNote: '每支手機的比例和圓角都不一樣。字和重點圖形會放在虛線內的安全範圍，四周多留一點，換一支手機也不怕被裁到。',
  w1h: '模板與標語', w1l: '先挑一個構圖。標語是構圖的一部分，也在這裡決定。', gTpl: '模板', gSlo: '標語', textOnL: '放上標語',
  w2h: '旗幟', w2l: '選 1 到 8 面旗，順序就是排版的順序。', picked: '已選', none: '還沒選旗', up: '往前', down: '往後', rm: '移除', maxFlags: '最多 8 面旗',
  w3h: '風格與細節', w3l: '點選就好，預覽會跟著變。',
  gGround: '底色', gCell: '網點', gAng: '網點角度', gDir: '色帶方向', gTextPos: '標語位置', gTextSize: '標語大小', capL: '旗幟名稱小字',
  gPaper: '紙白', gInk: '墨黑', cS: '細', cM: '中', cL: '粗', dH: '橫', dV: '直', tTop: '上', tMid: '中', tBot: '下', zS: '小', zM: '中', zL: '大',
  w4h: '完成', w4l: '下載 PNG，設成手機或電腦的桌布。', careS: '換上或分享之前', care1: '頭像和桌布會被很多人看到，用上驕傲旗，可能等於對外出櫃；也可能被截圖轉傳。', care2: '先想想誰會看到：家人群組、學校或工作帳號、鎖定畫面會被旁人看見的手機。', care3: '你可以只存在自己手機裡，或只在信任的人面前使用。換不換、什麼時候換，都由你決定。',  wDl: '下載桌布 PNG',
  wNC: '這張圖用到進步驕傲旗：依 CC BY-NC-SA 4.0，限非商業使用。', guideNote: '已帶入《酷兒理論導覽》探索工作室的結果：頭像框與桌布用你的性配置圖配色，桌布多一種「我的配置圖」模板。旗幟和標語都可以再換。',
  WST: { waves: ['波浪', '色帶起伏成一道道波'], arches: ['拱門', '色帶疊成半圓拱，從底部升起'], weave: ['編織', '直橫色帶上下交錯'], stamps: ['郵票', '每面旗做成一張有齒孔的郵票'], bauhaus: ['包豪斯構成', '圓、方、半圓排進格線'], memphis: ['孟菲斯', '波浪、三角與點點，明亮跳躍'], rings: ['同心圓', '每道色帶一圈，實色與網點交錯'], diagonal: ['斜帶', '色帶斜斜穿過畫面'], spectrum: ['網點光譜', '每條色帶印成一道網點漸層'], type: ['字標', '標語放大，用旗的顏色網點填字'], swatch: ['色票', '每個顏色一張色票，附網點階調'], grid: ['我的配置圖', '探索工作室的性配置圖'] },
});
Object.assign(I18N.en, {
  modes: [['avatar', 'Avatar frame', 'AVATAR'], ['wall', 'Wallpaper', 'WALLPAPER']],
  wSteps: ['Size', 'Template & slogan', 'Flags', 'Style & details', 'Done'],
  w0h: 'Size', w0l: 'Enter the wallpaper’s width and height in pixels. It starts with the screen size detected on this device.',
  wW: 'Width', wHh: 'Height', useDet: (w, h) => `Use the detected ${w} × ${h}`, swap: 'Swap width and height', showSafe: 'Show the safe area in the preview',
  safeNote: 'Phones differ in proportions and corner radius. Text and key shapes stay inside the dashed safe area, with room around it, so another phone won’t crop them.',
  w1h: 'Template & slogan', w1l: 'Pick a composition first. The slogan is part of it, so it is chosen here too.', gTpl: 'Template', gSlo: 'Slogan', textOnL: 'Add a slogan',
  w2h: 'Flags', w2l: 'Pick 1 to 8 flags; their order is the layout order.', picked: 'Selected', none: 'No flag yet', up: 'Earlier', down: 'Later', rm: 'Remove', maxFlags: 'Up to 8 flags',
  w3h: 'Style & details', w3l: 'Just tap; the preview follows.',
  gGround: 'Ground', gCell: 'Dots', gAng: 'Screen angle', gDir: 'Stripe direction', gTextPos: 'Slogan position', gTextSize: 'Slogan size', capL: 'Flag names in small print',
  gPaper: 'Paper', gInk: 'Ink', cS: 'Fine', cM: 'Medium', cL: 'Coarse', dH: 'Across', dV: 'Down', tTop: 'Top', tMid: 'Middle', tBot: 'Bottom', zS: 'Small', zM: 'Medium', zL: 'Large',
  w4h: 'Done', w4l: 'Download the PNG and set it as your wallpaper.', careS: 'Before you use or share it', care1: 'Avatars and wallpapers are seen by many people. A pride flag may out you, and images can be screenshotted and passed on.', care2: 'Think about who will see it: family chats, school or work accounts, a lock screen others can see.', care3: 'You can keep it on your phone, or only use it around people you trust. Whether and when is up to you.',  wDl: 'Download wallpaper PNG',
  wNC: 'This image uses the Progress Pride flag: CC BY-NC-SA 4.0, non-commercial use only.', guideNote: 'Loaded from the Queer Theory guide workshop: the avatar frame and wallpaper use colours from your configuration map, and the wallpaper gets a "My map" template. Every flag and slogan can be changed.',
  WST: { waves: ['Waves', 'Stripes rolling as waves'], arches: ['Arches', 'Stripes stacked into rising arches'], weave: ['Weave', 'Stripes woven over and under'], stamps: ['Stamps', 'Each flag as a perforated stamp'], bauhaus: ['Bauhaus', 'Circles, squares and half-circles on a grid'], memphis: ['Memphis', 'Squiggles, triangles and dots, bright and loose'], rings: ['Rings', 'One ring per stripe, solid and halftone in turn'], diagonal: ['Diagonal', 'Stripes cutting across the frame'], spectrum: ['Halftone spectrum', 'Each stripe printed as a halftone band'], type: ['Wordmark', 'Your slogan, large, filled with flag-coloured dots'], swatch: ['Swatches', 'A swatch per colour, with halftone tints'], grid: ['My map', 'The configuration map from the workshop'] },
});
I18N.zh.aboutBody.push('桌布把旗幟拆成色帶、網點與幾何形狀重新構成（參考包豪斯與孟菲斯的造形語彙），旗幟設計權屬各設計者。含進步驕傲旗的作品請只作非商業使用。', '這個網站可以和《酷兒理論導覽》聯動：在導覽的探索工作室做完量表，可以把結果帶進來當作預設。兩個網站各自獨立運作。');
I18N.en.aboutBody.push('Wallpapers take the flags apart into stripes, halftone and geometric shapes (borrowing the visual vocabulary of Bauhaus and Memphis); flag designs belong to their creators. Keep anything with the Progress Pride flag non-commercial.', 'This site can link with the Queer Theory guide: results from its workshop can be brought in as a starting point. The two sites work independently.');

const WP_STYLES = ['bauhaus', 'memphis', 'rings', 'diagonal', 'spectrum', 'type', 'swatch', 'waves', 'arches', 'weave', 'stamps', 'grid'];
const INK = '#24222D', PAPER = '#F1F0EC', NIGHT = '#1D1B24';
if (!state.mode || state.mode === 'frame') state.mode = state.mode === 'frame' ? 'wall' : 'avatar';
function detected() { const d = Math.min(3, devicePixelRatio || 1); let w = Math.round(screen.width * d), h = Math.round(screen.height * d); if (!(w > 300 && h > 300)) return null; const k = Math.min(1, 4096 / Math.max(w, h)); return [Math.round(w * k), Math.round(h * k)]; }
const wlDefault = () => { const d = detected() || [1179, 2556]; return { flags: [], text: '', textOn: true, caption: true, cw: d[0], ch: d[1], safe: true, style: 'bauhaus', ground: 'paper', cell: 'm', ang: 45, dir: 'h', tpos: 'bot', tsize: 'm' }; };
state.wl = Object.assign(wlDefault(), state.wl || {});
if (typeof state.wl.tsize === 'number') state.wl.tsize = 'm';
if (!WP_STYLES.includes(state.wl.style)) state.wl.style = 'bauhaus';
if (!state.wl.flags.length) { const seen = new Set(); state.slots.forEach(s => { if (s.kind !== 'text' && s.flag && !seen.has(s.flag) && getFlag(s.flag)) { seen.add(s.flag); state.wl.flags.push(s.flag); } }); }
if (!state.wl.text) { const s = state.slots.find(x => x.textOn && x.text); if (s) state.wl.text = s.text; }
if (guideSct() && !state.wl._g) { state.wl.style = 'grid'; state.wl._g = 1; }
state.wl.flags = state.wl.flags.filter(id => getFlag(id));
let wstep = 0, wCat = 'all', wSloCat = 'theme';
const WL = () => state.wl;
const wsize = () => [Math.max(600, Math.min(6000, Math.round(+WL().cw) || 1179)), Math.max(600, Math.min(6000, Math.round(+WL().ch) || 2556))];
function safeBox(W, H) { return H >= W ? { x: W * .08, y: H * .2, w: W * .84, h: H * .7 } : { x: W * .07, y: H * .1, w: W * .86, h: H * .78 }; }

/* ---------- 顏色與工具 ---------- */
const wFlags = () => { const a = WL().flags.map(getFlag).filter(Boolean); return a.length ? a : [getFlag('rainbow')]; };
const EXTRA = { progress: ['#FFFFFF', '#F5A9B8', '#5BCEFA', '#784F17', '#000000'], 'progress-intersex': ['#FFFFFF', '#F5A9B8', '#5BCEFA', '#784F17', '#000000', '#FFD800', '#7902AA'], intersex: ['#7902AA'] };
const flagCols = fl => { const a = fl.c.slice(); (EXTRA[fl.id] || []).forEach(c => a.push(c)); return a; };
function stripesOf(fl) { const c = flagCols(fl), w = c.map((_, i) => i < fl.c.length ? weightsOf(fl)[i] : .6); return { c, w, tot: w.reduce((a, b) => a + b, 0) }; }
const wText = () => (WL().textOn && (WL().text || '').trim()) ? WL().text.trim() : '';
function ground() { const g = WL().ground; if (g === 'ink') return NIGHT; if (g === 'paper') return PAPER; return /^#/.test(g) ? tc(g) : PAPER; }
const ink = () => lum(ground()) < .3 ? PAPER : INK;
const tc = c => { TONE = LOOK[state.look].tone; return tone(c); };
function vis(c) { const cc = tc(c); return contrast(cc, ground()) < 1.35 ? { c: ink(), k: .28 } : { c: cc, k: 1 }; }
const palette = () => { const seen = new Set(), out = []; wFlags().forEach(f => flagCols(f).forEach(c => { const v = vis(c); if (v.k === 1 && !seen.has(v.c.toLowerCase())) { seen.add(v.c.toLowerCase()); out.push(v.c); } })); return out.length ? out : [ink()]; };
const FONT = s => `400 ${s}px 'Archivo Black','Arial Black','PingFang TC','Noto Sans TC','Microsoft JhengHei',sans-serif`;
const MONO = s => `500 ${s}px 'JetBrains Mono',ui-monospace,Menlo,monospace`;
const nameOf = fl => (fl.en || '').toUpperCase().replace(/ \(.*\)/, '');
const CELL = { s: .7, m: 1, l: 1.5 }, TS = { s: .75, m: 1, l: 1.3 };
const cellOf = u => 9 * u * CELL[WL().cell || 'm'];
function color(hex, a) { const [r, g, b] = hexToRgb(hex); return `rgba(${r},${g},${b},${a})`; }
function rng(seed) { let x = seed % 2147483647 || 7; return () => (x = x * 16807 % 2147483647) / 2147483647; }
const seedOf = () => [...WL().flags.join('|') + WL().style].reduce((a, c) => a * 31 + c.charCodeAt(0) >>> 0, 7);
function dots(ctx, x, y, w, h, col, cell, toneFn, ang) {
  ang = ang == null ? +WL().ang : ang; const a = rad(ang), ca = Math.cos(a), sa = Math.sin(a), cs = [[x, y], [x + w, y], [x, y + h], [x + w, y + h]];
  const us = cs.map(([px, py]) => px * ca + py * sa), vs = cs.map(([px, py]) => -px * sa + py * ca);
  const u0 = Math.floor(Math.min(...us) / cell), u1 = Math.ceil(Math.max(...us) / cell), v0 = Math.floor(Math.min(...vs) / cell), v1 = Math.ceil(Math.max(...vs) / cell);
  ctx.fillStyle = col; ctx.beginPath();
  for (let i = u0; i <= u1; i++) for (let j = v0; j <= v1; j++) {
    const px = i * cell * ca - j * cell * sa, py = i * cell * sa + j * cell * ca;
    if (px < x || py < y || px >= x + w || py >= y + h) continue;
    const v = Math.max(0, Math.min(1, toneFn((px - x) / w, (py - y) / h))); if (v < .03) continue;
    const r = Math.sqrt(v) * cell * .46; ctx.moveTo(px + r, py); ctx.arc(px, py, r, 0, 6.2832);
  }
  ctx.fill();
}
/* 在任意路徑裡鋪網點：先把路徑設成裁切區 */
function dotsIn(ctx, pathFn, bx, by, bw, bh, col, cell, toneFn) { ctx.save(); ctx.beginPath(); pathFn(); ctx.clip(); dots(ctx, bx, by, bw, bh, col, cell, toneFn); ctx.restore(); }
function mk(W, H, sc) { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(W * sc)); c.height = Math.max(1, Math.round(H * sc)); const x = c.getContext('2d'); x.scale(sc, sc); return [c, x]; }
function maskDots(ctx, mask, sc, col, cell, toneFn, W, H) {
  const d = mask.getContext('2d').getImageData(0, 0, mask.width, mask.height).data, mw = mask.width, mh = mask.height;
  dots(ctx, 0, 0, W, H, col, cell, (xn, yn) => { const mx = Math.min(mw - 1, Math.floor(xn * W * sc)), my = Math.min(mh - 1, Math.floor(yn * H * sc)); const a = d[(my * mw + mx) * 4 + 3] / 255; return a ? a * toneFn(xn, yn) : 0; });
}
function fitFont(ctx, txt, maxW, maxS, fam = FONT) { let s = maxS; ctx.font = fam(s); const w = ctx.measureText(txt).width; if (w > maxW) s = s * maxW / w; ctx.font = fam(s); return s; }
function wrapLines(ctx, txt, maxW, s) { ctx.font = FONT(s); const cj = isCJK(txt), words = cj ? [...txt] : txt.split(/\s+/), out = []; let line = ''; for (const w of words) { const tr = line ? line + (cj ? '' : ' ') + w : w; if (ctx.measureText(tr).width > maxW && line) { out.push(line); line = w; } else line = tr; } if (line) out.push(line); return out; }
const slug = () => (wFlags().map(nameOf).join(' / ') + '   ·   PRIDE FRAME').slice(0, 96);
function textAndCaption(ctx, A, u, noText) {
  let { x, y, w, h } = A; const o = WL();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  if (o.caption) { ctx.fillStyle = ink(); ctx.font = MONO(Math.round(14 * u)); ctx.fillText(slug(), x, y + h); h -= 34 * u; }
  const txt = noText ? '' : wText(); if (!txt) return { x, y, w, h };
  const s = fitFont(ctx, txt, w, 92 * u * TS[o.tsize || 'm']), lh = s * 1.15;
  const ty = o.tpos === 'top' ? y + s : o.tpos === 'mid' ? y + h / 2 + s * .35 : y + h;
  if (o.tpos === 'mid') { const tw = ctx.measureText(txt).width; ctx.fillStyle = ground(); ctx.fillRect(x - 16 * u, ty - s * 1.02, tw + 32 * u, s * 1.35); }
  ctx.fillStyle = tc('#FF48B0'); ctx.fillText(txt, x + s * .035, ty - s * .03); ctx.fillStyle = ink(); ctx.fillText(txt, x, ty);
  if (o.tpos === 'top') return { x, y: y + lh + 30 * u, w, h: h - lh - 30 * u };
  if (o.tpos === 'mid') return { x, y, w, h };
  return { x, y, w, h: h - lh - 30 * u };
}

/* ---------- 模板 ---------- */
const WALL = {
  /* 包豪斯：格線上的圓、方、半圓、四分之一圓，實色與網點並用，加幾條粗黑線 */
  bauhaus(ctx, W, H, u, sc, A) {
    const P = palette(), r = rng(seedOf()), land = W > H, cols = land ? 4 : 3, rows = land ? 3 : 4, gw = A.w / cols, gh = Math.min(A.h / rows, gw * (land ? 1 : 1.15)), y0 = A.y + (A.h - gh * rows) / 2, cell = cellOf(u);
    const shapes = ['circle', 'half', 'quarter', 'square', 'tri', 'ring', 'halfV', 'dotsq'];
    let k = 0;
    for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) {
      const x = A.x + j * gw, y = y0 + i * gh, s = Math.min(gw, gh), cx = x + gw / 2, cy = y + gh / 2, c = P[k % P.length], sh = shapes[Math.floor(r() * shapes.length)], half = r() < .35; k++;
      if (r() < .18) continue;
      ctx.fillStyle = c; ctx.strokeStyle = c;
      const fillOr = (path) => { if (half) dotsIn(ctx, path, x, y, gw, gh, c, cell, () => .9); else { ctx.beginPath(); path(); ctx.fill(); } };
      const rot = Math.floor(r() * 4) * Math.PI / 2;
      if (sh === 'circle') fillOr(() => ctx.arc(cx, cy, s * .42, 0, 6.2832));
      if (sh === 'half') fillOr(() => { ctx.arc(cx, cy, s * .42, rot, rot + Math.PI); ctx.closePath(); });
      if (sh === 'halfV') fillOr(() => { ctx.arc(cx, cy + s * .2, s * .42, Math.PI, 2 * Math.PI); ctx.closePath(); });
      if (sh === 'quarter') { const qx = x + (rot % Math.PI ? gw : 0), qy = y + (rot >= Math.PI ? gh : 0); fillOr(() => { ctx.moveTo(qx, qy); ctx.arc(qx, qy, s * .88, rot, rot + Math.PI / 2); ctx.closePath(); }); }
      if (sh === 'square') fillOr(() => ctx.rect(cx - s * .36, cy - s * .36, s * .72, s * .72));
      if (sh === 'tri') fillOr(() => { ctx.moveTo(cx, cy - s * .4); ctx.lineTo(cx + s * .42, cy + s * .34); ctx.lineTo(cx - s * .42, cy + s * .34); ctx.closePath(); });
      if (sh === 'ring') { ctx.lineWidth = s * .12; ctx.beginPath(); ctx.arc(cx, cy, s * .34, 0, 6.2832); ctx.stroke(); }
      if (sh === 'dotsq') dots(ctx, x + gw * .1, y + gh * .1, gw * .8, gh * .8, c, cell, () => .85);
    }
    ctx.fillStyle = ink(); const lw = 10 * u;
    ctx.fillRect(A.x, y0 + gh * Math.floor(rows / 2) - lw / 2, A.w * (.55 + r() * .4), lw); ctx.fillRect(A.x + gw * Math.floor(cols / 2) - lw / 2, y0 - 30 * u, lw, gh * rows * (.4 + r() * .5));
  },
  /* 孟菲斯：波浪線、三角、點點、鋸齒、彩屑，鋪滿整張 */
  memphis(ctx, W, H, u, sc, A) {
    const P = palette(), r = rng(seedOf() + 3), n = Math.round(W * H / (110000 * u * u)) + 18, cell = cellOf(u);
    const avoid = (x, y) => x > A.x - 20 * u && x < A.x + A.w && y > A.y + A.h - 40 * u && y < A.y + A.h + 60 * u;
    for (let i = 0; i < n; i++) {
      const x = r() * W, y = r() * H, s = (40 + r() * 120) * u, c = P[i % P.length], kind = Math.floor(r() * 7), rot = r() * Math.PI; if (avoid(x, y)) continue;
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = c; ctx.strokeStyle = c; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      if (kind === 0) { ctx.lineWidth = s * .09; ctx.beginPath(); for (let t = 0; t <= 1.001; t += .05) ctx.lineTo(-s + t * 2 * s, Math.sin(t * Math.PI * 3) * s * .22); ctx.stroke(); }
      if (kind === 1) { ctx.lineWidth = s * .07; ctx.beginPath(); ctx.moveTo(0, -s * .5); ctx.lineTo(s * .45, s * .35); ctx.lineTo(-s * .45, s * .35); ctx.closePath(); ctx.stroke(); }
      if (kind === 2) { ctx.beginPath(); ctx.moveTo(0, -s * .45); ctx.lineTo(s * .4, s * .3); ctx.lineTo(-s * .4, s * .3); ctx.closePath(); ctx.fill(); }
      if (kind === 3) { ctx.restore(); dotsIn(ctx, () => ctx.arc(x, y, s * .55, 0, 6.2832), x - s, y - s, 2 * s, 2 * s, c, cell * .9, () => .9); continue; }
      if (kind === 4) { ctx.lineWidth = s * .08; ctx.beginPath(); for (let k = 0; k <= 6; k++) ctx.lineTo(-s * .8 + k * s * .27, k % 2 ? -s * .18 : s * .18); ctx.stroke(); }
      if (kind === 5) { ctx.fillRect(-s * .5, -s * .09, s, s * .18); }
      if (kind === 6) { ctx.beginPath(); ctx.arc(0, 0, s * .28, 0, 6.2832); ctx.fill(); ctx.lineWidth = s * .05; ctx.strokeStyle = ink(); ctx.beginPath(); ctx.arc(s * .08, s * .06, s * .28, 0, 6.2832); ctx.stroke(); }
      ctx.restore();
    }
  },
  /* 同心圓：每道色帶一圈，實色與網點交錯，圓心偏一邊 */
  rings(ctx, W, H, u, sc, A) {
    const S = wFlags().flatMap(f => stripesOf(f).c).slice(0, 14), land = W > H, cx = land ? A.x + A.w * .62 : A.x + A.w * .5, cy = land ? A.y + A.h * .5 : A.y + A.h * .42, R0 = Math.min(A.w, A.h) * (land ? .62 : .5), step = R0 / S.length, cell = cellOf(u);
    S.forEach((c, i) => { const v = vis(c), ro = R0 - i * step, ri = ro - step + 2 * u, solid = i % 2 === 0;
      const path = () => { ctx.arc(cx, cy, ro, 0, 6.2832); ctx.arc(cx, cy, Math.max(0, ri), 0, 6.2832, true); };
      if (solid && v.k === 1) { ctx.fillStyle = v.c; ctx.beginPath(); path(); ctx.fill('evenodd'); } else dotsIn(ctx, path, cx - ro, cy - ro, 2 * ro, 2 * ro, v.c, cell, () => v.k * .95);
    });
    ctx.fillStyle = ink(); ctx.fillRect(A.x, cy - 2 * u, A.w * (land ? .42 : .3), 4 * u);
  },
  /* 斜帶：色帶以 30 度斜切畫面，網點由濃到淡 */
  diagonal(ctx, W, H, u, sc, A) {
    const S = wFlags().flatMap(f => stripesOf(f).c).slice(0, 16), cell = cellOf(u), ang = -30 * Math.PI / 180, L = Math.hypot(W, H), bw = L * .55 / S.length;
    ctx.save(); ctx.translate(W / 2, H * .46); ctx.rotate(ang);
    S.forEach((c, i) => { const v = vis(c), y = (i - S.length / 2) * bw; ctx.save(); ctx.beginPath(); ctx.rect(-L, y, 2 * L, bw - 3 * u); ctx.clip(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.scale(sc, sc);
      if (i % 3 === 1) { ctx.restore(); ctx.save(); ctx.fillStyle = v.k < 1 ? color(v.c, .3) : v.c; ctx.fillRect(-L, y, 2 * L, bw - 3 * u); ctx.restore(); return; }
      dots(ctx, 0, 0, W, H, v.c, cell, (xn) => v.k * (.25 + .75 * xn)); ctx.restore(); });
    ctx.restore();
  },
  spectrum(ctx, W, H, u, sc, A) {
    const o = WL(), fl = wFlags(), cell = cellOf(u), g = 22 * u, horiz = o.dir === 'h', R = A;
    fl.forEach((f, k) => {
      const S = stripesOf(f), n = fl.length;
      const bx = horiz ? R.x + k * (R.w - g * (n - 1)) / n + k * g : R.x, by = horiz ? R.y : R.y + k * (R.h - g * (n - 1)) / n + k * g;
      const bw = horiz ? (R.w - g * (n - 1)) / n : R.w, bh = horiz ? R.h : (R.h - g * (n - 1)) / n;
      let p = 0;
      S.c.forEach((c, i) => { const span = S.w[i] / S.tot, v = vis(c);
        if (horiz) dots(ctx, bx, by + p * bh, bw, span * bh - 3 * u, v.c, cell, (xn, yn) => v.k * (.16 + .84 * Math.pow(Math.sin(Math.PI * yn), .7)));
        else dots(ctx, bx + p * bw, by, span * bw - 3 * u, bh, v.c, cell, (xn) => v.k * (.16 + .84 * Math.pow(Math.sin(Math.PI * xn), .7)));
        p += span; });
    });
  },
  type(ctx, W, H, u, sc, A) {
    const txt = wText() || 'PRIDE', cols = palette();
    let s = (W > H ? 300 : 330) * u * TS[WL().tsize || 'm'], lines;
    for (let i = 0; i < 40; i++) { lines = wrapLines(ctx, txt, A.w, s); ctx.font = FONT(s); if (lines.length * s * .98 <= A.h && lines.every(l => ctx.measureText(l).width <= A.w)) break; s *= .93; }
    const total = lines.length * s * .98, y0 = WL().tpos === 'top' ? A.y : WL().tpos === 'mid' ? A.y + (A.h - total) / 2 : A.y + A.h - total;
    lines.forEach((l, i) => { const [lc, lx] = mk(W, H, sc); lx.textBaseline = 'top'; lx.font = FONT(s); lx.fillText(l, A.x, y0 + i * s * .98); maskDots(ctx, lc, sc, cols[i % cols.length], Math.max(4 * u, s * .045 * CELL[WL().cell || 'm']), () => .95, W, H); });
  },
  swatch(ctx, W, H, u, sc, A) {
    const fl = wFlags().slice(0, 8), items = fl.flatMap(f => flagCols(f).map(c => ({ c, f }))), n = items.length, land = W > H;
    const colsN = land ? Math.min(10, Math.max(4, Math.ceil(n / 3))) : (n > 16 ? 5 : n > 9 ? 4 : 3), g = 14 * u, cw = (A.w - g * (colsN - 1)) / colsN, rows = Math.ceil(n / colsN), ch = Math.min(cw * 1.4, (A.h - g * (rows - 1)) / rows);
    items.forEach((it, i) => {
      const x = A.x + (i % colsN) * (cw + g), y = A.y + Math.floor(i / colsN) * (ch + g), cc = tc(it.c), low = contrast(cc, ground()) < 1.35;
      ctx.fillStyle = cc; ctx.fillRect(x, y, cw, ch * .5); if (low) { ctx.strokeStyle = ink(); ctx.lineWidth = u; ctx.strokeRect(x, y, cw, ch * .5); }
      [1, .66, .38, .16].forEach((k, j) => { const v = low ? { c: ink(), k: .3 * k } : { c: cc, k }; dots(ctx, x + j * cw / 4, y + ch * .5 + 6 * u, cw / 4 - 2 * u, ch * .22, v.c, Math.max(3 * u, cellOf(u) * .6), () => v.k); });
      ctx.fillStyle = ink(); ctx.textBaseline = 'top'; ctx.textAlign = 'left'; ctx.font = MONO(Math.round(Math.min(15 * u, cw / 9))); ctx.fillText(it.c.toUpperCase(), x, y + ch * .78);
      ctx.font = MONO(Math.round(Math.min(11 * u, cw / 12))); ctx.fillText(nameOf(it.f).slice(0, 18), x, y + ch * .78 + 20 * u);
    });
  },
  /* 波浪：每道色帶變成起伏的波，實色與網點交錯，鋪滿整張 */
  waves(ctx, W, H, u, sc, A) {
    const S = wFlags().flatMap(f => stripesOf(f).c).slice(0, 14), n = S.length, cell = cellOf(u), r = rng(seedOf() + 11);
    const top = A.y + 40 * u, bot = A.y + A.h, bh = (bot - top) / (n + .6), amp = Math.min(bh * 1.1, 70 * u), wl = W * (.55 + r() * .25), ph = r() * 6.28;
    S.forEach((c, i) => {
      const v = vis(c), y0 = top + i * bh, path = () => { ctx.moveTo(-10, bot); for (let x = -10; x <= W + 10; x += 8 * u) ctx.lineTo(x, y0 + Math.sin(x / wl * 6.2832 + ph + i * .35) * amp); ctx.lineTo(W + 10, bot); ctx.closePath(); };
      if (i % 2 === 0 && v.k === 1) { ctx.fillStyle = v.c; ctx.beginPath(); path(); ctx.fill(); }
      else { ctx.fillStyle = ground(); ctx.beginPath(); path(); ctx.fill(); dotsIn(ctx, path, 0, y0 - amp, W, bot - y0 + amp, v.c, cell, () => v.k * .9); }
    });
    ctx.fillStyle = ink(); ctx.fillRect(A.x, bot - 3 * u, A.w, 6 * u);
  },
  /* 拱門：色帶疊成同心半圓拱，從畫面底部升起 */
  arches(ctx, W, H, u, sc, A) {
    const S = wFlags().flatMap(f => stripesOf(f).c).slice(0, 12), n = S.length, cell = cellOf(u), land = W > H;
    const cx = A.x + A.w / 2, base = A.y + A.h, R0 = Math.min(A.w / 2, A.h * (land ? .95 : .62)), step = R0 / (n + 2);
    S.forEach((c, i) => {
      const v = vis(c), ro = R0 - i * step, ri = Math.max(0, ro - step + 3 * u);
      const path = () => { ctx.moveTo(cx - ro, base); ctx.arc(cx, base, ro, Math.PI, 2 * Math.PI); ctx.lineTo(cx + ri, base); ctx.arc(cx, base, ri, 2 * Math.PI, Math.PI, true); ctx.closePath(); };
      if (i % 3 !== 1 && v.k === 1) { ctx.fillStyle = v.c; ctx.beginPath(); path(); ctx.fill(); } else dotsIn(ctx, path, cx - ro, base - ro, 2 * ro, ro, v.c, cell, () => v.k * .95);
    });
    ctx.fillStyle = ink(); ctx.fillRect(A.x, base - 3 * u, A.w, 6 * u);
  },
  /* 編織：直向與橫向的色帶上下交錯，像織布 */
  weave(ctx, W, H, u, sc, A) {
    const S = wFlags().flatMap(f => stripesOf(f).c).slice(0, 8), n = Math.max(3, S.length), cell = cellOf(u);
    const bw = Math.min(A.w, A.h) / (n + 1.5), gap = 8 * u, cols = Math.floor((A.w + gap) / (bw + gap)), rows = Math.floor((A.h + gap) / (bw + gap));
    const ox = A.x + (A.w - cols * (bw + gap) + gap) / 2, oy = A.y + (A.h - rows * (bw + gap) + gap) / 2, col = k => vis(S[k % S.length]);
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.18)'; ctx.shadowBlur = 6 * u; ctx.shadowOffsetY = 2 * u;
    for (let i = 0; i < rows; i++) { const v = col(i); ctx.fillStyle = v.k === 1 ? v.c : color(v.c, .4); ctx.fillRect(ox - gap, oy + i * (bw + gap), cols * (bw + gap) + gap, bw); }
    for (let j = 0; j < cols; j++) { const v = col(j + 2), x = ox + j * (bw + gap);
      for (let i = 0; i < rows; i++) { if ((i + j) % 2) continue; const y = oy + i * (bw + gap);
        ctx.fillStyle = ground(); ctx.fillRect(x - 1, y - gap, bw + 2, bw + 2 * gap);
        if (v.k === 1) { ctx.fillStyle = v.c; ctx.fillRect(x, y - gap, bw, bw + 2 * gap); } else dots(ctx, x, y - gap, bw, bw + 2 * gap, v.c, cell, () => v.k * .95); } }
    ctx.restore();
  },
  /* 郵票：每面旗做成一張有齒孔的郵票，微微歪斜散在畫面上 */
  stamps(ctx, W, H, u, sc, A) {
    const fl = wFlags().slice(0, 9), r = rng(seedOf() + 29), n = fl.length, land = W > H;
    let cols = 1, sw = 0; for (let c = 1; c <= n; c++) { const rr = Math.ceil(n / c), z = Math.min(A.w / c * .8, A.h / rr * .7 / .74); if (z > sw) { sw = z; cols = c; } } const rows = Math.ceil(n / cols), cw = A.w / cols, ch = A.h / rows, sh = sw * .74;
    fl.forEach((f, k) => {
      const S = stripesOf(f), inRow = Math.min(cols, n - Math.floor(k / cols) * cols), cx = A.x + (A.w - inRow * cw) / 2 + (k % cols + .5) * cw + (r() - .5) * cw * .12, cy = A.y + (Math.floor(k / cols) + .5) * ch + (r() - .5) * ch * .12;
      ctx.save(); ctx.translate(cx, cy); ctx.rotate((r() - .5) * .22);
      const pw = sw + 22 * u, phh = sh + 22 * u, hole = 5 * u, gapP = 15 * u;
      ctx.fillStyle = INK; ctx.fillRect(-pw / 2 + 5 * u, -phh / 2 + 5 * u, pw, phh);
      ctx.fillStyle = '#FBF8F2'; ctx.fillRect(-pw / 2, -phh / 2, pw, phh);
      ctx.fillStyle = ground();
      for (let x = -pw / 2; x <= pw / 2 + .1; x += gapP) { ctx.beginPath(); ctx.arc(x, -phh / 2, hole, 0, 6.2832); ctx.arc(x, phh / 2, hole, 0, 6.2832); ctx.fill(); }
      for (let y = -phh / 2; y <= phh / 2 + .1; y += gapP) { ctx.beginPath(); ctx.arc(-pw / 2, y, hole, 0, 6.2832); ctx.arc(pw / 2, y, hole, 0, 6.2832); ctx.fill(); }
      let y = -sh / 2; S.c.forEach((c, i) => { const h = sh * S.w[i] / S.tot; ctx.fillStyle = tc(c); ctx.fillRect(-sw / 2, y, sw, h + .5); y += h; });
      ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = u; ctx.strokeRect(-sw / 2, -sh / 2, sw, sh);
      ctx.fillStyle = INK; ctx.textBaseline = 'top'; ctx.textAlign = 'left'; ctx.font = MONO(Math.round(Math.max(10 * u, sw / 18)));
      ctx.fillText(nameOf(f).toUpperCase().slice(0, 22), -sw / 2, sh / 2 + 4 * u);
      ctx.restore();
    });
  },
  grid(ctx, W, H, u, sc, A) {
    const g = guideSct(); if (!g) return;
    const zh = isZH(), L = { f: zh ? '女性\n陰柔特質' : 'WOMEN,\nFEMININE', m: zh ? '男性\n陽剛特質' : 'MEN,\nMASCULINE', d: zh ? '非二元・性別多元' : 'NON-BINARY, GENDER-DIVERSE', x: zh ? '性別\n不是重點' : 'GENDER\nNOT THE POINT', xTop: zh ? '中心：性別不是重點' : 'CENTRE: GENDER IS NOT THE POINT',
      nur: zh ? '情感（溫暖、照顧、親近）' : 'NURTURANCE (WARMTH, CARE)', ero: zh ? '情慾（性方面的吸引）' : 'EROTICISM (SEXUAL ATTRACTION)', none: zh ? '：很少或沒有' : ': RARELY OR NEVER', pnT: zh ? '伴侶人數' : 'PARTNER NUMBER', pn: zh ? ['沒有', '一位', '多位', '不是重點'] : ['NONE', 'ONE', 'SEVERAL', 'ANY'], pnG: ['0', '1', '2+', '—'],
      font: (px, w) => `${w || 500} ${px}px 'Archivo','PingFang TC','Noto Sans TC','Microsoft JhengHei',sans-serif`, big: px => FONT(px) };
    const K = { ink: INK, paper: PAPER, blue: tc('#3255A4'), pink: tc('#FF48B0'), faint: '#B9B5AD' }, note = zh ? '參考 van Anders (2015) 性配置理論' : 'AFTER VAN ANDERS (2015), SEXUAL CONFIGURATIONS THEORY';
    const meas = c => cfgDraw(c, 0, 0, 100, g, L, K) / 100, k = meas(document.createElement('canvas').getContext('2d')), pad = 26 * u;
    const Sw = Math.min(A.w - 2 * pad, (A.h - 2 * pad - 40 * u) / k), ch = Sw * k, x0 = A.x + (A.w - Sw) / 2, y0 = A.y + (A.h - ch - 40 * u) / 2;
    ctx.fillStyle = INK; ctx.fillRect(x0 - pad + 8 * u, y0 - pad + 8 * u, Sw + 2 * pad, ch + 2 * pad);
    ctx.fillStyle = PAPER; ctx.fillRect(x0 - pad, y0 - pad, Sw + 2 * pad, ch + 2 * pad); ctx.strokeStyle = INK; ctx.lineWidth = 2 * u; ctx.strokeRect(x0 - pad, y0 - pad, Sw + 2 * pad, ch + 2 * pad);
    cfgDraw(ctx, x0, y0, Sw, g, L, K);
    ctx.fillStyle = ink(); ctx.font = MONO(Math.round(13 * u)); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillText(note, A.x + A.w / 2, y0 + ch + pad + 36 * u);
  },
};
/* 性配置圖（參考 van Anders 2015 性配置理論的簡化版）
   只用網點構圖：不畫輪廓線、不在網點上墊白底。沒選的區塊是淡墨小網點，選了的換成藍（情感）或粉（情慾）大網點，兩版網角不同、刻意錯位。 */
function cfgDraw(c,x,y,S,d,L,K){
 const fs=Math.round(S/27),cell=Math.max(5.5,S/64),mis=Math.max(2,S/170),A=a=>a*Math.PI/180;
 const R=S*.27,cx=x+S/2,cy=y+fs*3.6+R,ri=R*.36,gap=cell*1.1;
 const sec={f:[150,270],m:[270,390],d:[30,150]};
 const ang=(px,py)=>(Math.atan2(py-cy,px-cx)*180/Math.PI+360)%360;
 const inSec=(k,px,py)=>{const r=Math.hypot(px-cx,py-cy);if(k==='x')return r<=ri;if(r<ri+gap||r>R)return false;const a=ang(px,py),[s0,s1]=sec[k],arc=gap/r*180/Math.PI/2;return(a>=s0+arc&&a<=s1-arc)||(a+360>=s0+arc&&a+360<=s1-arc)};
 const field=(test,bx,by,bw,bh,col,rad,off,an)=>{c.fillStyle=col;c.beginPath();const ca=Math.cos(an),sa=Math.sin(an),ex=Math.ceil(Math.hypot(bw,bh)/2/cell+1),mx=bx+bw/2,my=by+bh/2;
  for(let j=-ex;j<=ex;j++)for(let i=-ex;i<=ex;i++){const u=i*cell,v=j*cell,px=mx+u*ca-v*sa,py=my+u*sa+v*ca;if(!test(px,py))continue;c.moveTo(px+off+rad,py+off);c.arc(px+off,py+off,rad,0,6.2832)}c.fill()};
 const big=cell*.42,small=cell*.17,BL=[K.blue,0,0],PK=[K.pink,mis,Math.PI/4];
 const has=(s,kind,k)=>((d[s]&&d[s][kind])||[]).includes(k);
 const paint=(test,bx,by,bw,bh,on)=>{const n=has('nur',...on),e=has('ero',...on);
  if(!n&&!e){field(test,bx,by,bw,bh,K.faint||'#b9b5ad',small,0,0);return}
  c.globalCompositeOperation='multiply';if(n)field(test,bx,by,bw,bh,BL[0],big,BL[1],BL[2]);if(e)field(test,bx,by,bw,bh,PK[0],big,PK[1],PK[2]);c.globalCompositeOperation='source-over'};
 c.save();c.textBaseline='middle';
 for(const k of['f','m','d','x'])paint((px,py)=>inSec(k,px,py),cx-R,cy-R,2*R,2*R,['g',k]);
 // 標籤一律放在圓外，不壓在網點上
 c.fillStyle=K.ink;
 const lab=(t,px,py,al,sz,w)=>{c.font=L.font(sz,w);c.textAlign=al;const ls=String(t).split('\n');ls.forEach((ln,i)=>c.fillText(ln,px,py+(i-(ls.length-1)/2)*sz*1.2))};
 lab(L.f,cx+(R+fs*.7)*Math.cos(A(205)),cy+(R+fs*.7)*Math.sin(A(205)),'right',fs*1.1,900);
 lab(L.m,cx+(R+fs*.7)*Math.cos(A(335)),cy+(R+fs*.7)*Math.sin(A(335)),'left',fs*1.1,900);
 lab(L.d,cx,cy+R+fs*1.3,'center',fs*1.1,900);
 lab(L.xTop||String(L.x).replace('\n',''),cx,y+fs*1.2,'center',fs*.95,900);
 // 上方標籤到中心圓：一列小墨點引線（點，不是線）
 c.fillStyle=K.ink;for(let yy=y+fs*2.1;yy<cy-ri-cell*.6;yy+=cell*.9){const r0=Math.hypot(0,yy-cy);if(r0<=R+cell*.5&&r0>ri+gap*.2)continue;c.beginPath();c.arc(cx,yy,small*1.3,0,6.2832);c.fill()}
 // 伴侶人數
 let yy=cy+R+fs*3.3;c.textAlign='left';c.font=L.font(fs,900);c.fillStyle=K.ink;c.fillText(L.pnT,x,yy);yy+=fs*1.2;
 const keys=['0','1','m','x'],g2=S*.03,bw=(S-3*g2)/4,bh=S*.085;
 keys.forEach((k,i)=>{const bx=x+i*(bw+g2);paint((px,py)=>px>=bx&&px<=bx+bw&&py>=yy&&py<=yy+bh,bx,yy,bw,bh,['n',k]);
  c.fillStyle=K.ink;c.textAlign='left';c.font=L.big(Math.round(fs*1.25));c.fillText(L.pnG[i],bx,yy+bh+fs*1.05);
  const gw=c.measureText(L.pnG[i]).width;c.font=L.font(Math.round(fs*.82),500);c.fillText(L.pn[i],bx+gw+fs*.4,yy+bh+fs*1.1)});
 yy+=bh+fs*2.6;
 // 圖例
 const sw=fs*1.5;
 [['nur',BL,L.nur],['ero',PK,L.ero]].forEach(([s,[col,off,an],t],i)=>{const ly=yy+i*(sw+fs*.55);field((px,py)=>px>=x&&px<=x+sw&&py>=ly&&py<=ly+sw,x,ly,sw,sw,col,big,0,an);
  const none=((d[s]&&d[s].g)||[]).includes('n');c.fillStyle=K.ink;c.textAlign='left';c.font=L.font(Math.round(fs*.9),500);c.fillText(t+(none?L.none:''),x+sw+fs*.6,ly+sw/2)});
 yy+=2*sw+fs*.55+fs*.6;c.restore();return yy-y}
function guideSct() { const g = state.guide && state.guide.sct; return g && g.nur && g.ero ? g : null; }
const FULL = ['memphis', 'diagonal']; // 這兩個模板鋪滿整張，標語另外壓在上面
function drawWp(ctx, W, H, sc, opt = {}) {
  const u = Math.min(W, H) / 1000, o = WL(), st = o.style === 'grid' && !guideSct() ? 'bauhaus' : o.style, S = safeBox(W, H);
  ctx.fillStyle = ground(); ctx.fillRect(0, 0, W, H);
  if (FULL.includes(st)) { WALL[st](ctx, W, H, u, sc, S); textAndCaption(ctx, S, u); }
  else if (o.tpos === 'mid' && st !== 'type') { WALL[st](ctx, W, H, u, sc, S); textAndCaption(ctx, S, u); }
  else { const A = textAndCaption(ctx, S, u, st === 'type'); WALL[st](ctx, W, H, u, sc, st === 'type' ? S : A); }
  if (opt.guides && o.safe) { ctx.save(); ctx.strokeStyle = '#FF48B0'; ctx.lineWidth = 2 * u; ctx.setLineDash([12 * u, 8 * u]); ctx.strokeRect(S.x, S.y, S.w, S.h); ctx.restore(); }
}

/* ---------- 介面 ---------- */
function buildModes() { $('#modes').innerHTML = t('modes').map(([id, n, c]) => `<button class="mode${state.mode === id ? ' on' : ''}" type="button" data-mode="${id}" aria-pressed="${state.mode === id}">${esc(n)}<small>${c}</small></button>`).join(''); }
$('#modes').addEventListener('click', e => { const b = e.target.closest('[data-mode]'); if (b) setMode(b.dataset.mode); });
function setMode(m) { state.mode = m; buildModes(); const av = m === 'avatar'; $('#avApp').hidden = !av; $('#wpApp').hidden = av; if (av) update(); else { buildWp(); wpUpdate(); } save(); }
const $$w = s => [...document.querySelectorAll('#wpApp ' + s)];
function buildWp() {
  $('#wSteps').innerHTML = t('wSteps').map((s, i) => `<button class="step${i === wstep ? ' on' : ''}${i < wstep ? ' done' : ''}" type="button" data-ws="${i}"><span class="n">0${i + 1}</span><b>${esc(s)}</b></button>`).join('');
  $$w('[data-wp]').forEach(p => p.classList.toggle('on', +p.dataset.wp === wstep));
  $('#wGuide').hidden = !state.guide; $('#wGuide').innerHTML = `<span>${esc(t('guideNote'))}</span>`;
  document.querySelectorAll('#wpApp [data-i18n]').forEach(el => { const v = t(el.dataset.i18n); if (typeof v === 'string') el.textContent = v; });
  $('#wBack').disabled = wstep === 0; setBtn($('#wNext'), wstep === 4 ? t('download') : t('next'), wstep === 4 ? 'PNG' : '0' + (wstep + 2));
  [buildSize, buildTpl, buildPick, buildStyle, buildDone][wstep](); paneTop($('#wpApp .panel'));
}
$('#wSteps').addEventListener('click', e => { const b = e.target.closest('[data-ws]'); if (b) { wstep = +b.dataset.ws; buildWp(); wpUpdate(); } });
$('#wBack').addEventListener('click', () => { wstep = Math.max(0, wstep - 1); buildWp(); wpUpdate(); });
$('#wNext').addEventListener('click', () => { if (wstep === 4) return wpExport(); wstep++; buildWp(); wpUpdate(); });
const ch = () => { wpUpdate(); save(); };
function buildSize() {
  const o = WL(), d = detected(); $('#wcw').value = o.cw; $('#wch').value = o.ch; $('#wSafe').checked = !!o.safe;
  $('#wDetBtn').hidden = !d; if (d) $('#wDetBtn').textContent = t('useDet')(d[0], d[1]);
}
$('#wcw').addEventListener('input', e => { WL().cw = +e.target.value; ch(); }); $('#wch').addEventListener('input', e => { WL().ch = +e.target.value; ch(); });
$('#wDetBtn').addEventListener('click', () => { const d = detected(); if (!d) return; WL().cw = d[0]; WL().ch = d[1]; buildSize(); ch(); });
$('#wSwap').addEventListener('click', () => { const o = WL();[o.cw, o.ch] = [o.ch, o.cw]; buildSize(); ch(); });
$('#wSafe').addEventListener('change', e => { WL().safe = e.target.checked; ch(); });
function thumb(id, pw) {
  const [W, H] = wsize(), k = Math.min(pw / W, pw / H) * 1.5, cv = document.createElement('canvas'); cv.width = Math.round(W * k); cv.height = Math.round(H * k);
  requestAnimationFrame(() => { const s0 = WL().style; WL().style = id; const c = cv.getContext('2d'); c.setTransform(k, 0, 0, k, 0, 0); drawWp(c, W, H, k); WL().style = s0; }); return cv;
}
function buildTpl() {
  const o = WL(), list = WP_STYLES.filter(s => s !== 'grid' || guideSct()), names = t('WST'), box = $('#wStyles'); box.innerHTML = '';
  list.forEach(id => { const b = document.createElement('button'); b.type = 'button'; b.className = 'look' + (id === o.style ? ' on' : ''); b.appendChild(thumb(id, 120)); b.insertAdjacentHTML('beforeend', `<b>${esc(names[id][0])}</b><small>${esc(names[id][1])}</small>`);
    b.addEventListener('click', () => { o.style = id; box.querySelectorAll('.look').forEach(x => x.classList.toggle('on', x === b)); ch(); }); box.appendChild(b); });
  $('#wText').value = o.text || ''; $('#wTextOn').checked = !!o.textOn; buildSloList();
}
function buildSloList() {
  const cats = SLOGANS.filter(g => isZH() || g.id !== 'zh');
  $('#wSloCats').innerHTML = cats.map(g => `<button type="button" class="chip${wSloCat === g.id ? ' on' : ''}" data-wsc="${g.id}">${esc(L2(g))}</button>`).join('');
  const g = cats.find(x => x.id === wSloCat) || cats[0];
  $('#wSloList').innerHTML = g.items.map(x => `<button type="button" class="chip${x === WL().text ? ' on' : ''}" data-slo="${esc(x)}">${esc(x)}</button>`).join('');
}
$('#wSloCats').addEventListener('click', e => { const b = e.target.closest('[data-wsc]'); if (b) { wSloCat = b.dataset.wsc; buildSloList(); } });
$('#wText').addEventListener('input', e => { WL().text = e.target.value; ch(); });
$('#wTextOn').addEventListener('change', e => { WL().textOn = e.target.checked; ch(); });
function buildPick() {
  const o = WL();
  $('#wSel').innerHTML = o.flags.length ? o.flags.map((id, i) => { const f = getFlag(id); return `<span class="wflag">${flagThumb(f)}<span>${esc(L2(f))}</span><button type="button" data-mv="${i}:-1" aria-label="${esc(t('up'))}" ${i ? '' : 'disabled'}>←</button><button type="button" data-mv="${i}:1" aria-label="${esc(t('down'))}" ${i < o.flags.length - 1 ? '' : 'disabled'}>→</button><button type="button" data-rmf="${i}" aria-label="${esc(t('rm'))}">×</button></span>`; }).join('') : `<span class="note">${esc(t('none'))}</span>`;
  $('#wSelN').textContent = `${o.flags.length} / 8`;
  $('#wCats').innerHTML = [['all', t('all'), t('all')], ...GROUPS].map(([id, zh, en]) => `<button type="button" class="chip${wCat === id ? ' on' : ''}" data-wc="${id}">${Lzh(zh, en)}</button>`).join('');
  const q = $('#wSearch').value.trim().toLowerCase(), list = FLAGS.filter(f => (wCat === 'all' || inG(f, wCat)) && (!q || f.zh.toLowerCase().includes(q) || toSC(f.zh).toLowerCase().includes(q) || f.en.toLowerCase().includes(q) || f.id.includes(q)));
  $('#wGrid').innerHTML = list.map(f => { const i = o.flags.indexOf(f.id); return `<button type="button" class="fcard${i >= 0 ? ' on' : ''}" data-wf="${f.id}">${flagThumb(f)}<span>${i >= 0 ? `<b class="ord">${i + 1}</b> ` : ''}${esc(L2(f))}<small>${esc(isZH() ? f.en : f.zh)}</small></span></button>`; }).join('');
}
$('#wpApp').addEventListener('click', e => {
  const c = e.target.closest('[data-wc]'); if (c) { wCat = c.dataset.wc; buildPick(); return; }
  const f = e.target.closest('[data-wf]'); if (f) { const o = WL(), i = o.flags.indexOf(f.dataset.wf); if (i >= 0) o.flags.splice(i, 1); else if (o.flags.length < 8) o.flags.push(f.dataset.wf); else toast(t('maxFlags'), true); buildPick(); ch(); return; }
  const mv = e.target.closest('[data-mv]'); if (mv) { const [i, d] = mv.dataset.mv.split(':').map(Number), a = WL().flags;[a[i], a[i + d]] = [a[i + d], a[i]]; buildPick(); ch(); return; }
  const r = e.target.closest('[data-rmf]'); if (r) { WL().flags.splice(+r.dataset.rmf, 1); buildPick(); ch(); return; }
  const s = e.target.closest('[data-slo]'); if (s) { WL().text = s.dataset.slo; WL().textOn = true; $('#wText').value = WL().text; $('#wTextOn').checked = true; buildSloList(); ch(); return; }
  const op = e.target.closest('[data-opt]'); if (op) { const [k, v] = op.dataset.opt.split('='); WL()[k] = k === 'ang' ? +v : v; op.parentElement.querySelectorAll('[data-opt]').forEach(x => x.classList.toggle('on', x === op)); if (k === 'ground') buildStyle(); ch(); }
});
$('#wSearch').addEventListener('input', buildPick);
/* 風格與細節：每一列都是可以直接點的小圖示 */
const ico = {
  dot: n => `<svg viewBox="0 0 40 24" aria-hidden="true">${[0, 1, 2, 3, 4].map(i => [0, 1, 2].map(j => `<circle cx="${6 + i * 7}" cy="${5 + j * 7}" r="${n}" fill="currentColor"/>`).join('')).join('')}</svg>`,
  ang: a => `<svg viewBox="0 0 40 24" aria-hidden="true"><g transform="rotate(${a} 20 12)">${[-12, -6, 0, 6, 12].map(o => `<line x1="${20 + o}" y1="-6" x2="${20 + o}" y2="30" stroke="currentColor" stroke-width="1.6"/>`).join('')}</g></svg>`,
  dir: d => `<svg viewBox="0 0 40 24" aria-hidden="true">${[0, 1, 2, 3].map(i => d === 'h' ? `<rect x="4" y="${3 + i * 5}" width="32" height="3.4" fill="currentColor"/>` : `<rect x="${6 + i * 8}" y="2" width="5" height="20" fill="currentColor"/>`).join('')}</svg>`,
  pos: p => `<svg viewBox="0 0 40 24" aria-hidden="true"><rect x="8" y="1" width="24" height="22" fill="none" stroke="currentColor" stroke-width="1.4"/><rect x="11" y="${p === 'top' ? 4 : p === 'mid' ? 10 : 16}" width="18" height="4" fill="currentColor"/></svg>`,
  sz: z => `<svg viewBox="0 0 40 24" aria-hidden="true"><text x="20" y="18" text-anchor="middle" font-family="Archivo Black,Arial Black,sans-serif" font-size="${{ s: 10, m: 15, l: 21 }[z]}" fill="currentColor">Aa</text></svg>`,
};
function row(label, key, items) { return `<div class="group"><div class="label"><span>${esc(label)}</span></div><div class="segctl opt">${items.map(([v, lab, ic]) => `<button type="button" data-opt="${key}=${v}" class="${String(WL()[key]) === String(v) ? 'on' : ''}">${ic || ''}<span>${esc(lab)}</span></button>`).join('')}</div></div>`; }
function buildStyle() {
  const o = WL(), st = o.style, flagC = [...new Set(wFlags().flatMap(f => f.c))].slice(0, 6);
  const groundRow = `<div class="group"><div class="label"><span>${esc(t('gGround'))}</span></div><div class="segctl opt swatches"><button type="button" data-opt="ground=paper" class="${o.ground === 'paper' ? 'on' : ''}"><i style="background:${PAPER}"></i><span>${esc(t('gPaper'))}</span></button><button type="button" data-opt="ground=ink" class="${o.ground === 'ink' ? 'on' : ''}"><i style="background:${NIGHT}"></i><span>${esc(t('gInk'))}</span></button>${flagC.map(c => `<button type="button" data-opt="ground=${c}" class="${o.ground === c ? 'on' : ''}" aria-label="${c}"><i style="background:${tc(c)}"></i></button>`).join('')}</div></div>`;
  $('#wStyleBox').innerHTML = groundRow
    + (st !== 'swatch' ? row(t('gCell'), 'cell', [['s', t('cS'), ico.dot(1.2)], ['m', t('cM'), ico.dot(2)], ['l', t('cL'), ico.dot(2.9)]]) : '')
    + (['spectrum', 'type', 'rings', 'diagonal', 'bauhaus', 'memphis', 'grid'].includes(st) ? row(t('gAng'), 'ang', [[0, '0°', ico.ang(0)], [15, '15°', ico.ang(15)], [45, '45°', ico.ang(45)], [75, '75°', ico.ang(75)]]) : '')
    + (st === 'spectrum' ? row(t('gDir'), 'dir', [['h', t('dH'), ico.dir('h')], ['v', t('dV'), ico.dir('v')]]) : '')
    + row(t('gTextPos'), 'tpos', [['top', t('tTop'), ico.pos('top')], ['mid', t('tMid'), ico.pos('mid')], ['bot', t('tBot'), ico.pos('bot')]])
    + row(t('gTextSize'), 'tsize', [['s', t('zS'), ico.sz('s')], ['m', t('zM'), ico.sz('m')], ['l', t('zL'), ico.sz('l')]])
    + `<div class="toggles" style="margin-top:22px"><label class="tg"><span>${esc(t('capL'))}</span><input type="checkbox" class="switch" id="wCap" role="switch" ${o.caption ? 'checked' : ''}></label></div>`;
  $('#wCap').addEventListener('change', e => { WL().caption = e.target.checked; ch(); });
}
function buildDone() { const nc = wFlags().some(f => f.id === 'progress' || f.id === 'progress-intersex'); $('#wNC').hidden = !nc; $('#wNC').textContent = t('wNC'); $('#wDl').innerHTML = `<span>${esc(t('wDl'))}</span><span class="ar"></span>`; }
let wpRaf = 0;
function wpUpdate() {
  cancelAnimationFrame(wpRaf);
  wpRaf = requestAnimationFrame(() => {
    const [W, H] = wsize(), box = $('#wpBox'), avW = Math.max(200, box.parentElement.clientWidth - 8), avH = Math.max(200, Math.min(innerHeight - 250, 480));
    const css = Math.min(avW / W, avH / H), dpr = Math.min(2, devicePixelRatio || 1), k = css * dpr, cv = $('#wpCv');
    cv.width = Math.round(W * k); cv.height = Math.round(H * k); cv.style.width = Math.round(W * css) + 'px'; cv.style.height = Math.round(H * css) + 'px';
    const c = cv.getContext('2d'); c.setTransform(k, 0, 0, k, 0, 0); c.clearRect(0, 0, W, H); drawWp(c, W, H, k, { guides: true });
    const o = WL(), st = t('WST')[o.style] || t('WST').bauhaus;
    $('#wMeta').textContent = st[0]; $('#wSub').textContent = `${W} × ${H} PX`;
    $('#wcTL').innerHTML = `MODE: WALLPAPER<br>FLAGS: ${String(wFlags().length).padStart(2, '0')}`; $('#wcTR').innerHTML = `TEMPLATE: ${o.style.toUpperCase()}<br>LOOK: ${LOOK[state.look].en.toUpperCase()}`;
    $('#wcBL').innerHTML = `SAFE_AREA: ${o.safe ? 'SHOWN' : 'HIDDEN'}<br>PROCESSING: LOCAL`; $('#wcBR').innerHTML = `OUTPUT: ${W} × ${H} PX<br>FORMAT: PNG`;
  });
}
addEventListener('resize', () => { if (state.mode !== 'avatar') wpUpdate(); });
async function wpExport() {
  try { const [W, H] = wsize(), cv = document.createElement('canvas'); cv.width = W; cv.height = H; drawWp(cv.getContext('2d'), W, H, 1);
    const blob = await new Promise(r => cv.toBlob(r, 'image/png')); showResult(blob, `pride-wallpaper-${W}x${H}-${stamp()}.png`, true);
  } catch (e) { console.error(e); toast(t('failed'), true); }
}
$('#wDl').addEventListener('click', wpExport); $('#wQuick').addEventListener('click', wpExport);

/* 頁尾網點（顏色跟著亮暗模式） */
function footHT() {
  const f = document.querySelector('footer'), cv = f && f.querySelector('.ht'); if (!cv || !f.clientWidth || !f.clientHeight) return; const dpr = Math.min(2, devicePixelRatio || 1), w = f.clientWidth, h = f.clientHeight;
  cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); const c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0);
  dots(c, 0, 0, w, h, getComputedStyle(document.documentElement).getPropertyValue('--blue').trim() || '#3255A4', 5, (x, y) => Math.max(0, 1 - y * h / 110) * .7 + Math.max(0, (y - .55) * 1.6) * .5, 45);
}
addEventListener('resize', () => { clearTimeout(footHT._t); footHT._t = setTimeout(footHT, 200); });
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { footHT(); update(); if (state.mode !== 'avatar') buildWp(); });

/* ---------- 啟動 ---------- */
(() => {
  const nFlags = FLAGS.filter(f => !inG(f, 'mix') && !f.custom).length, nSlo = new Set(SLOGANS.flatMap(g => g.items)).size;
  const C2 = { p0: `STEP 01 / LAYOUT<br>${LAYOUTS.length} LAYOUTS · GEOMETRY_ONLY`, p1: `STEP 02 / FLAGS + SLOGANS<br>${nFlags} FLAGS · ${nSlo} SLOGANS`, p2: `STEP 03 / STYLE<br>${LOOKS.length} LOOKS · 3 WIDTHS · ${Object.keys(TYPES).length} TYPES`, p3: 'STEP 04 / PHOTO<br>PROCESSING: LOCAL · NO_UPLOAD', p4: 'STEP 05 / EXPORT<br>1080 · 2048 PX · PNG · SVG' };
  Object.entries(C2).forEach(([k, v]) => { const el = document.querySelector(`[data-code=${k}]`); if (el) el.innerHTML = v; });
  $('#footCount').textContent = `${nFlags} FLAGS · ${nSlo} SLOGANS · ${LAYOUTS.length} LAYOUTS · ${LOOKS.length} LOOKS`;
})();

/* ================================================================
   Haven Pond Bridge — 3-Way I18N, Dynamic Status & Site-Wide Sync
   ================================================================ */
Object.assign(I18N.zh, {
  syncCardTitle: '一鍵套用到 Haven（全站即時同步）',
  syncBorder: '✨ 套用為頭像框（全站同步）',
  syncAvatar: '🖼️ 合成並設為頭像',
  syncRemove: '卸下目前頭像框',
  syncing: '正在套用並全站同步…',
  useHavenAvatar: '恢復目前頭像',
  replacePhoto: '更換照片',
  removePhoto: '移除照片',
  photoSrcHaven: '目前 Haven 頭像',
  photoSrcLocal: '本機照片',
  privacyHaven: '預覽與裁切在本機完成；僅在點擊「套用／設為頭像」時上傳同步至 Haven。',
  photoHintHaven: '在左側預覽中直接拖曳照片可調整位置，滾輪可縮放；僅在點擊「套用／設為頭像」時上傳同步至 Haven。',
  needPhotoForAvatar: '請先在「照片」步驟加入照片，或先使用「套用為頭像框」',
});
Object.assign(I18N.en, {
  syncCardTitle: 'Apply to Haven (Site-Wide Live Sync)',
  syncBorder: '✨ Apply as Frame (Sync)',
  syncAvatar: '🖼️ Set as Avatar',
  syncRemove: 'Remove current frame',
  syncing: 'Syncing site-wide…',
  useHavenAvatar: 'Use Haven avatar',
  replacePhoto: 'Replace photo',
  removePhoto: 'Remove',
  photoSrcHaven: 'Current Haven avatar',
  photoSrcLocal: 'Local photo',
  privacyHaven: 'Cropping and preview run locally; uploads to Haven only when you click Apply.',
  photoHintHaven: 'Drag directly on the preview to position and scroll to zoom. Uploads only when you click Apply.',
  needPhotoForAvatar: 'Add a photo in Step 4 first, or apply as a transparent frame.',
});
buildSCLangPack();

const IN_HAVEN_MODAL = window.parent && window.parent !== window;
let havenAvatarUrl = '';
let havenHasBorder = false;
let havenLangTouched = false;
let havenSyncStatus = 'idle'; // 'idle' | 'syncing' | 'synced'
let havenReqSeq = 0;
const havenPending = new Map();

function updatePhotoStatus() {
  let procLabel;
  let blSecond;
  if (havenSyncStatus === 'syncing') {
    procLabel = 'SYNCING_TO_HAVEN...';
    blSecond = 'STATUS: SYNCING...';
  } else if (havenSyncStatus === 'synced') {
    procLabel = 'SYNCED · HAVEN';
    blSecond = 'STATUS: SYNCED · HAVEN';
  } else if (photo && photo._fromHaven) {
    procLabel = 'HAVEN_AVATAR · LOCAL_EDIT';
    blSecond = 'SOURCE: HAVEN_AVATAR';
  } else if (photo) {
    procLabel = 'LOCAL_PHOTO · READY';
    blSecond = 'SOURCE: LOCAL_PHOTO';
  } else {
    procLabel = IN_HAVEN_MODAL ? 'WAITING_PHOTO · LOCAL' : 'LOCAL · NO_UPLOAD';
    blSecond = 'PROCESSING: LOCAL';
  }
  const p3Code = document.querySelector('[data-code=p3]');
  if (p3Code) p3Code.innerHTML = `STEP 04 / PHOTO<br>PROCESSING: ${procLabel}`;
  const mcBL = $('#mcBL');
  if (mcBL) mcBL.innerHTML = `PHOTO: ${photo ? photo.w + ' × ' + photo.h + ' PX' : 'NONE'}<br>${blSecond}`;
}

if ($('#pfCreditCount') && $('#footCount')) {
  $('#pfCreditCount').textContent = $('#footCount').textContent;
}
if ($('#aboutTopBtn') && $('#aboutBtn')) {
  $('#aboutTopBtn').addEventListener('click', () => $('#aboutBtn').click());
}

if (IN_HAVEN_MODAL) {
  if ($('#pfCloseBtn')) {
    $('#pfCloseBtn').hidden = false;
    $('#pfCloseBtn').addEventListener('click', () => {
      window.parent.postMessage({ type: 'pf:close' }, location.origin);
    });
  }
  if ($('#havenStageBar')) $('#havenStageBar').hidden = false;
  if ($('#havenExportCard')) $('#havenExportCard').hidden = false;
}

function syncRemoveBtns() {
  ['#havenRemoveStage', '#havenRemoveExport'].forEach(sel => {
    const el = $(sel);
    if (el) el.hidden = !IN_HAVEN_MODAL || !havenHasBorder;
  });
}

function loadPhotoFromUrl(url, forceReplace) {
  if (!url) return;
  if (photo && !photo._fromHaven && !forceReplace) return;
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    try {
      const k = Math.min(1, 1800 / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
      const cv = document.createElement('canvas');
      cv.width = Math.max(1, Math.round((img.naturalWidth || 512) * k));
      cv.height = Math.max(1, Math.round((img.naturalHeight || 512) * k));
      cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
      const src = cv.toDataURL('image/png');
      const im2 = new Image();
      im2.onload = () => {
        havenSyncStatus = 'idle';
        photo = { src, w: cv.width, h: cv.height, zoom: 1, x: 0, y: 0, img: im2, _fromHaven: true, _url: url };
        buildPhotoBox();
        update();
      };
      im2.src = src;
    } catch (err) {
      console.warn('[PrideFrame] Could not read avatar canvas:', err);
    }
  };
  img.src = url;
}

function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const fr = new FileReader();
    fr.onload = () => resolve(fr.result);
    fr.onerror = () => reject(new Error('Failed to encode PNG'));
    fr.readAsDataURL(blob);
  });
}

function sampleBlobDominantColor(blob) {
  return new Promise(resolve => {
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      try {
        const cv = document.createElement('canvas');
        cv.width = 24; cv.height = 24;
        const cx = cv.getContext('2d');
        cx.drawImage(img, 0, 0, 24, 24);
        const d = cx.getImageData(0, 0, 24, 24).data;
        let r = 0, g = 0, b = 0, n = 0;
        for (let i = 0; i < d.length; i += 4) {
          if (d[i + 3] < 140) continue;
          r += d[i]; g += d[i + 1]; b += d[i + 2]; n++;
        }
        const hex = n ? '#' + [r / n, g / n, b / n].map(v => Math.round(v).toString(16).padStart(2, '0')).join('') : '#1D6E49';
        URL.revokeObjectURL(url);
        resolve(hex);
      } catch {
        URL.revokeObjectURL(url);
        resolve('#1D6E49');
      }
    };
    img.onerror = () => { URL.revokeObjectURL(url); resolve('#1D6E49'); };
    img.src = url;
  });
}

function setSyncBusy(busy) {
  document.querySelectorAll('[data-haven-sync]').forEach(btn => {
    btn.disabled = !!busy;
  });
}

async function runHavenSync(action, forceEmpty) {
  if (!IN_HAVEN_MODAL) return;
  if (action !== 'remove-border') {
    const em = emptySlots().length;
    if (em && !forceEmpty) {
      openDlg(
        t('emptyTitle'),
        `<p>${esc(t('emptyBody').replace('{n}', em))}</p>`,
        `<span class="grow" style="flex:1"></span><button class="btn" type="button" id="emAuto">${esc(t('emptyFill'))}</button><button class="btn primary" type="button" id="emGo">${esc(t('emptyGo'))}</button>`
      );
      $('#emAuto').onclick = () => {
        fillEmpty();
        $('#dlg').classList.remove('on');
        if (typeof renderSlotList === 'function' && step === 1) renderSlotList();
        update();
        runHavenSync(action, true);
      };
      $('#emGo').onclick = () => {
        $('#dlg').classList.remove('on');
        runHavenSync(action, true);
      };
      return;
    }
  }
  if (action === 'avatar' && !photo) {
    toast(t('needPhotoForAvatar'), true);
    setStep(3);
    return;
  }

  setSyncBusy(true);
  havenSyncStatus = 'syncing';
  updatePhotoStatus();
  const reqId = ++havenReqSeq;
  try {
    if (action === 'remove-border') {
      window.parent.postMessage({ type: 'pf:remove-border', reqId }, location.origin);
    } else if (action === 'border') {
      const blob = await exportPNG(512, false);
      const dataUrl = await blobToDataUrl(blob);
      window.parent.postMessage({ type: 'pf:apply-border', reqId, dataUrl, shape: state.shape }, location.origin);
    } else if (action === 'avatar') {
      const blob = await exportPNG(512, true);
      const [dataUrl, dominantColor] = await Promise.all([blobToDataUrl(blob), sampleBlobDominantColor(blob)]);
      window.parent.postMessage({ type: 'pf:apply-avatar', reqId, dataUrl, shape: state.shape, dominantColor }, location.origin);
    }
    const timer = setTimeout(() => {
      if (havenPending.has(reqId)) {
        havenPending.delete(reqId);
        setSyncBusy(false);
        havenSyncStatus = 'idle';
        updatePhotoStatus();
        toast(t('failed'), true);
      }
    }, 20000);
    havenPending.set(reqId, timer);
  } catch (err) {
    console.error('[PrideFrame] Haven sync error:', err);
    setSyncBusy(false);
    havenSyncStatus = 'idle';
    updatePhotoStatus();
    toast(t('failed'), true);
  }
}

document.querySelectorAll('[data-haven-sync]').forEach(btn => {
  btn.addEventListener('click', () => runHavenSync(btn.dataset.havenSync, false));
});

function applyPondTheme(theme) {
  const valid = ['nagi-moss', 'nagi-cocoa', 'nagi-mint', 'nagi-night', 'dark'];
  const mapped = valid.includes(theme)
    ? theme
    : (theme && /dark|night|nord|dracula|oled|cyber|midnight/i.test(theme) ? 'dark' : 'nagi-moss');
  document.documentElement.dataset.theme = mapped;
  footHT();
  update();
  if (state.mode !== 'avatar') buildWp();
}

window.addEventListener('message', (e) => {
  if (e.origin !== location.origin || !e.data || typeof e.data !== 'object') return;
  const msg = e.data;
  if (msg.type === 'nagi:init') {
    if (msg.theme) applyPondTheme(msg.theme);
    let savedLang = null;
    try { savedLang = localStorage.getItem('prideFrame.lang'); } catch { }
    if (msg.lang && !havenLangTouched && !savedLang) {
      const nextLang = detectDefaultLang(msg.lang);
      if (nextLang !== LANG) {
        LANG = nextLang;
        applyLang();
      }
    }
    havenHasBorder = !!msg.hasBorder;
    syncRemoveBtns();
    if (typeof msg.avatarUrl === 'string') {
      const prevUrl = havenAvatarUrl;
      havenAvatarUrl = msg.avatarUrl;
      if (havenAvatarUrl && (!photo || (photo._fromHaven && photo._url !== havenAvatarUrl))) {
        loadPhotoFromUrl(havenAvatarUrl, true);
      } else if (prevUrl !== havenAvatarUrl) {
        buildPhotoBox();
      }
    }
    updatePhotoStatus();
  } else if (msg.type === 'nagi:theme') {
    applyPondTheme(msg.theme);
  } else if (msg.type === 'nagi:result') {
    const timer = havenPending.get(msg.reqId);
    if (timer) { clearTimeout(timer); havenPending.delete(msg.reqId); }
    setSyncBusy(false);
    havenSyncStatus = msg.ok ? 'synced' : 'idle';
    if (typeof msg.hasBorder === 'boolean') {
      havenHasBorder = msg.hasBorder;
      syncRemoveBtns();
    }
    if (typeof msg.avatarUrl === 'string' && msg.avatarUrl) {
      havenAvatarUrl = msg.avatarUrl;
    }
    updatePhotoStatus();
    if (msg.message) toast(msg.message, !msg.ok);
  }
});

// Close studio modal on Escape if no inner sheet/dialog is open
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || !IN_HAVEN_MODAL) return;
  if ($('#dlg').classList.contains('on') || $('#sheet').classList.contains('on')) return;
  window.parent.postMessage({ type: 'pf:close' }, location.origin);
});

if (IN_HAVEN_MODAL) {
  window.parent.postMessage({ type: 'pf:ready' }, location.origin);
}

applyLang();
if (location.hash) history.replaceState(null, '', location.pathname + location.search);
