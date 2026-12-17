/* ============================================================
   光影效果提示词 · 内部自用版（第一步：不接模型，只拼提示词）
   ------------------------------------------------------------
   加第六种光效 = 往 LIGHTS 里加一行，选项与提示词自动生成。
   骨架 / 画质收尾词全局只存一份，改一次所有光效同时生效。
   图片仅本地预览，不上传、不参与生成。
   ============================================================ */

var SKELETON = "严格保持原图的场景、构图、色彩与产品不变，只对画面的光影效果做调整：{recipe}。{quality}。不新增物体、不更换背景、产品形状与包装文字不变形。";
var QUALITY = "无灰雾、不发灰、明暗层次鲜明干净、超清材质细节，整体画面通透干净";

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
  { id: 'warmsoft', name: '暖调柔光', term: '圆形柔光',
    sub: '深棕渐变背景，一团圆形柔光把产品和台面轻轻托起，膏霜表面更丝滑',
    recipe: '深棕渐变背景，一团圆形柔光聚焦打亮产品与承托台面，瓶身出现柔和透光反射，膏霜表面呈现丝滑高光，阴影柔和渐变，温润高级', thumb: '' },
  { id: 'coolspot', name: '冷调聚光', term: '圆形聚光',
    sub: '冷灰渐变背景，一圈圆形聚光把产品框出来，明暗利落、主体突出',
    recipe: '给场景增加一圈圆形聚光，打亮背景、产品与台面，背景为高级冷调灰的深浅渐变，高对比通透锐利，主体突出', thumb: '' }
];

var cur = '';
var $ = function (id) { return document.getElementById(id); };

function esc(t) { var d = document.createElement('div'); d.textContent = t; return d.innerHTML; }

function renderLights() {
  var box = $('lightList');
  if (!box) return;
  box.innerHTML = '';
  LIGHTS.forEach(function (L) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'light-card' + (cur === L.id ? ' on' : '');
    b.innerHTML = '<div class="light-name">' + esc(L.name) + '<span class="light-term">' + esc(L.term) + '</span></div>' +
                  '<div class="light-sub">' + esc(L.sub) + '</div>';
    b.onclick = function () { cur = L.id; renderLights(); };
    box.appendChild(b);
  });
}

function dOver(e, el) { e.preventDefault(); el.style.borderColor = 'var(--text-sec)'; el.style.background = '#f3f3f6'; }
function dLeave(e, el) { if (!el.classList.contains('has')) { el.style.borderColor = ''; el.style.background = ''; } }
function dDrop(e, el) { e.preventDefault(); var f = e.dataTransfer.files[0]; if (f && f.type.startsWith('image/')) k(f); }
function fSel(e) { var f = e.target.files[0]; if (f) k(f); }
function k(f) {
  var r = new FileReader();
  r.onload = function (ev) {
    var a = $('pArea'), c = $('pContent');
    a.classList.add('has');
    c.innerHTML = '<img src="' + ev.target.result + '" class="up-prev">' +
                  '<button class="up-rm" onclick="event.stopPropagation();clearF()">×</button>';
  };
  r.readAsDataURL(f);
}
function clearF() {
  $('pFile').value = '';
  var a = $('pArea'), c = $('pContent');
  a.classList.remove('has'); a.style.borderColor = ''; a.style.background = '';
  c.innerHTML = '<div class="up-ico">↑</div><div class="up-txt">点击上传产品图</div><div class="up-hint">拖拽图片至此或点击浏览</div>';
}

function generate() {
  if (!cur) { alert('请先选一种光影效果'); return; }
  var L = null;
  LIGHTS.forEach(function (x) { if (x.id === cur) L = x; });
  if (!L) return;
  var text = SKELETON.replace('{recipe}', L.recipe).replace('{quality}', QUALITY);
  $('vEmpty').style.display = 'none';
  $('vRes').style.display = 'block';
  $('rActions').style.display = 'flex';
  $('resTitle').textContent = L.name + ' · 完整提示词';
  $('resBody').textContent = text;
}

function resetAll() {
  clearF(); cur = ''; renderLights();
  $('vRes').style.display = 'none';
  $('rActions').style.display = 'none';
  $('vEmpty').style.display = 'flex';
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
window.clearF = clearF;
window.generate = generate;
window.resetAll = resetAll;
window.dOver = dOver;
window.dLeave = dLeave;
window.dDrop = dDrop;
window.fSel = fSel;
window.$ = $;
renderLights();
