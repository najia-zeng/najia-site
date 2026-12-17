/* ============================================================
   光影效果提示词 · 展示版
   ------------------------------------------------------------
   5 条完整提示词直接铺在页面上，每条各自带「复制」按钮。
   不上传图片、不选择、不生成、不接模型，纯前端拼字符串。
   加第六种光效 = 往 LIGHTS 里加一行，卡片与提示词自动生成。
   骨架 / 画质收尾词全局只存一份，改一次 5 条同时生效。
   ------------------------------------------------------------
   bg:true = 该配方自带背景渐变，句尾不再写「不更换背景」，
   避免和配方里的「深棕/冷灰渐变背景」自相矛盾。
   ============================================================ */

var SKELETON = "严格保持原图的场景、构图、色彩与产品不变，只对画面的光影效果做调整：{recipe}。{quality}。{tail}";
var QUALITY = "无灰雾、不发灰、明暗层次鲜明干净、超清材质细节，整体画面通透干净";
var TAIL = "不新增物体、不更换背景、产品形状与包装文字不变形。";
var TAIL_BG = "不新增物体、产品形状与包装文字不变形。";

var LIGHTS = [
  { id: 'directional', name: '暗调聚光', term: '定向光',
    sub: '周围压暗，一束光只落在产品上，适合首饰和高客单小件',
    recipe: '整体压成低调暖暗氛围，一束定向聚光精准落在产品上，产品高光与折射光清晰闪耀，周围环境隐入暖调阴影只留一道窄轮廓光，明暗反差强、光边柔和，神秘优雅', thumb: '' },
  { id: 'dappled', name: '斑驳光影', term: '斑驳光',
    sub: '像窗边树影洒在产品上，有层次但不杂乱',
    recipe: '在场景中叠加自然斑驳的光影，疏密灵动但不零碎杂乱，环境光柔润有层次，阴影边缘过渡自然，斑驳投影与产品原有受光方向一致，氛围浓郁而克制', thumb: '' },
  { id: 'lowsun', name: '斜阳长影', term: '低角度斜射光',
    sub: '傍晚低角度暖光斜着进来，拉出长影子，安静有氛围',
    recipe: '黄金时刻的自然阳光以低角度暖色斜射入画，投出柔和且拉长的方向性阴影，产品表面带温润的反射高光，静物构图安静有艺术感', thumb: '' },
  { id: 'warmsoft', name: '暖调柔光', term: '圆形柔光', bg: true,
    sub: '深棕渐变背景，一团圆形柔光把产品和台面轻轻托起，膏霜表面更丝滑',
    recipe: '深棕渐变背景，一团圆形柔光聚焦打亮产品与承托台面，瓶身出现柔和透光反射，膏霜表面呈现丝滑高光，阴影柔和渐变，温润高级', thumb: '' },
  { id: 'coolspot', name: '冷调聚光', term: '圆形聚光', bg: true,
    sub: '冷灰渐变背景，一圈圆形聚光把产品框出来，明暗利落、主体突出',
    recipe: '给场景增加一圈圆形聚光，打亮背景、产品与台面，背景为高级冷调灰的深浅渐变，高对比通透锐利，主体突出', thumb: '' }
];

function esc(t) { var d = document.createElement('div'); d.textContent = t; return d.innerHTML; }

function build(L) {
  return SKELETON.replace('{recipe}', L.recipe)
                 .replace('{quality}', QUALITY)
                 .replace('{tail}', L.bg ? TAIL_BG : TAIL);
}

function renderCards() {
  var box = document.getElementById('cardList');
  if (!box) return;
  box.innerHTML = '';
  LIGHTS.forEach(function (L, i) {
    var c = document.createElement('div');
    c.className = 'prompt-card lp-card';
    c.innerHTML = '<div class="prompt-card-title">' + (i < 9 ? '0' : '') + (i + 1) + ' · ' + esc(L.name) +
                  '<span class="light-term">' + esc(L.term) + '</span>' +
                  (L.bg ? '<span class="lp-bg-tag">含背景渐变</span>' : '') + '</div>' +
                  '<div class="lp-sub">' + esc(L.sub) + '</div>' +
                  '<div class="prompt-card-body">' + esc(build(L)) + '</div>' +
                  '<button class="prompt-copy" onclick="copyPrompt(this)">复制</button>';
    box.appendChild(c);
  });
}

function copyPrompt(btn) {
  var body = btn.parentElement.querySelector('.prompt-card-body');
  if (!body) return;
  var text = body.textContent;
  var ok = function () { btn.textContent = '已复制'; setTimeout(function () { btn.textContent = '复制'; }, 1500); };
  var fail = function () { btn.textContent = '复制失败'; setTimeout(function () { btn.textContent = '复制'; }, 1500); };
  var fb = function () {
    var t = document.createElement('textarea');
    t.value = text; t.style.position = 'fixed'; t.style.top = '-9999px'; t.style.opacity = '0';
    document.body.appendChild(t); t.focus(); t.select();
    var r = false; try { r = document.execCommand('copy'); } catch (e) { r = false; }
    document.body.removeChild(t);
    r ? ok() : fail();
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(ok).catch(fb);
  } else { fb(); }
}

window.copyPrompt = copyPrompt;
renderCards();
