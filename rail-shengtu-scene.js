/* ============================================================
   生图工作台 · 左侧导航（6 项版，自用，不对外）
   ------------------------------------------------------------
   2026-12-17 娜家拍板：在「光影效果提示词」下面加第 6 项「场景测试台」，
   指向本机 127.0.0.1:8903，新窗口打开，不进 iframe、不上传功能页。
   22:44 娜家说「切」：主地址 shengtu.html 与独立地址 shengtu-scene.html
   均引用本脚本；旧 rail-shengtu.js 原样保留作备份，shengtu.js 未动。
   ★ 原有 5 项的图标、文案、样式、iframe 切换行为照发布版原样重建。
   ★ logo 链接按当前页文件名回指，两个地址各自自洽。
   ★ 外壳 shengtu.js 以捕获阶段接管 a.rail-card 的点击并 preventDefault
     改 iframe，故第 6 项用 div 而不是 a，target=_blank 才不会被吃掉。
   归属：界面层（小B）。功能代码请勿在此文件内添加。
   ============================================================ */
(function () {
  var LOCAL_URL = 'http://127.0.0.1:8903/';

  var TOOLS = [
    { key: 'kuociq',       href: 'kuociq.html',       label: '\u901a\u7528\u63d0\u793a\u8bcd' },
    { key: 'kuociq-combo', href: 'kuociq-combo.html', label: '\u591a\u54c1\u7ec4\u5408\u63d0\u793a\u8bcd' },
    { key: 'kuociq-hand',  href: 'kuociq-hand.html',  label: '\u624b\u6a21\u5c55\u793a\u63d0\u793a\u8bcd' },
    { key: 'kuociq-book',  href: 'kuociq-book.html',  label: '\u6587\u5177\u7c7b\u63d0\u793a\u8bcd' },
    { key: 'kuociq-light', href: 'kuociq-light.html', label: '\u5149\u5f71\u6548\u679c\u63d0\u793a\u8bcd' }
  ];

  var S = '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">';
  var ICONS = {
    'kuociq': S + '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>',
    'kuociq-combo': S + '<rect x="7" y="3" width="13" height="13" rx="2"/><rect x="4" y="8" width="13" height="13" rx="2"/></svg>',
    'kuociq-hand': S + '<path d="M9 13V5a1.5 1.5 0 0 1 3 0v5M12 11V4a1.5 1.5 0 0 1 3 0v6M15 11V6a1.5 1.5 0 0 1 3 0v5M18 10a1.5 1.5 0 0 1 3 0v4a6 6 0 0 1-6 6h-2a6 6 0 0 1-6-6v-2a1.5 1.5 0 0 1 3 0v2"/></svg>',
    'kuociq-book': S + '<path d="M4 5a2 2 0 0 1 2-2h12v18H6a2 2 0 0 1-2-2z"/><path d="M8 7h6M8 11h6M8 15h4"/></svg>',
    'kuociq-light': S + '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    'scene-test': S + '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>'
  };
  var TRI = '<svg class="tri" viewBox="0 0 24 24"><path d="M8 4 L19 12 L8 20 Z" fill="#534AB7"/></svg>';

  var host = document.getElementById('ns-rail');
  var P = (host && host.classList.contains('nsrail')) ? 'nsrail' : 'rail';

  /* 精确匹配文件名，避免 kuociq 误命中 kuociq-book */
  var page = (location.pathname.split('/').pop() || '').toLowerCase();
  var active = '';
  TOOLS.forEach(function (t) { if (page === t.href) active = t.key; });

  var cards = TOOLS.map(function (t) {
    var inner = ICONS[t.key] + '<span class="cap">' + t.label + '</span>' + TRI;
    if (t.key === active) {
      return '<div class="' + P + '-card on" aria-current="page">' + inner + '</div>';
    }
    return '<a class="' + P + '-card" href="' + t.href + '">' + inner + '</a>';
  }).join('');

  /* 第 6 项：div + role=link，避开外壳对 a.rail-card 的捕获接管 */
  var ext = '<div class="' + P + '-card nj-external" role="link" tabindex="0"'
    + ' title="\u573a\u666f\u6d4b\u8bd5\u53f0\uff08\u672c\u673a 8903\uff09">'
    + ICONS['scene-test'] + '<span class="cap">\u573a\u666f\u6d4b\u8bd5\u53f0</span>' + TRI + '</div>';

  var html =
    '<div class="' + P + '-brand">' +
      '<a class="' + P + '-logo-link" href="' + (page || 'shengtu.html') + '" title="\u751f\u56fe\u5de5\u4f5c\u53f0"><img class="' + P + '-logo" src="img/logo.png" alt="NaStudio \u5a1c\u5bb6\u89c6\u89c9"></a>' +
      '<div>' +
        '<div class="' + P + '-name">\u751f\u56fe\u5de5\u4f5c\u53f0</div>' +
        '<div class="' + P + '-sub">NAJIA PROMPT STUDIO</div>' +
      '</div>' +
    '</div>' +
    '<div class="' + P + '-label">\u63d0\u793a\u8bcd\u5de5\u5177</div>' +
    '<div class="' + P + '-list">' + cards + ext + '</div>';

  if (host) host.innerHTML = html;

  if (host) {
    var x = host.querySelector('.nj-external');
    if (x) {
      var openLocal = function () { window.open(LOCAL_URL, '_blank', 'noopener'); };
      x.addEventListener('click', openLocal);
      x.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLocal(); }
      });
    }
  }

  var st = document.createElement('style');
  st.id = 'rail-shengtu-scene';
  st.textContent =
    '@media (min-width:1101px){' +
      '.workspace{grid-template-columns:220px minmax(0,1fr)!important}' +
      '.rail-brand,.rail-label,.rail-list,.rail-foot,' +
      '.nsrail-brand,.nsrail-label,.nsrail-list,.nsrail-foot{padding-left:16px!important;padding-right:16px!important}' +
    '}' +
    '.rail-list,.nsrail-list{gap:3px!important}' +
    '.rail .rail-card,.nsrail .nsrail-card{' +
      'position:static!important;display:flex!important;align-items:center!important;gap:10px!important;' +
      'aspect-ratio:auto!important;height:auto!important;min-height:40px!important;' +
      'padding:10px 9px!important;border:0!important;border-radius:6px!important;' +
      'background:transparent!important;box-shadow:none!important;overflow:visible!important;' +
      'color:#2c2c2a!important;font-size:13px!important;font-weight:400!important;' +
      'text-decoration:none!important;line-height:1.3!important;cursor:pointer!important}' +
    '.rail-card img,.nsrail-card img{display:none!important}' +
    '.rail-card .cap,.nsrail-card .cap{' +
      'position:static!important;padding:0!important;color:inherit!important;' +
      'font-size:13px!important;font-weight:inherit!important;letter-spacing:normal!important;' +
      'background:none!important;line-height:1.3!important;flex:0 1 auto!important}' +
    '.rail-card .ico,.nsrail-card .ico{width:17px;height:17px;flex:none;display:block}' +
    '.rail-card .tri,.nsrail-card .tri{width:11px;height:11px;flex:none;margin-left:auto;display:none}' +
    '.rail .rail-card.on,.nsrail .nsrail-card.on{' +
      'background:#EEEDFE!important;color:#26215C!important;font-weight:500!important;' +
      'border:0!important;box-shadow:none!important;cursor:default!important}' +
    '.rail .rail-card.on .tri,.nsrail .nsrail-card.on .tri{display:block!important}' +
    'a.rail-card:hover,a.nsrail-card:hover,' +
    'div.rail-card.nj-external:hover,div.nsrail-card.nj-external:hover{' +
      'background:#f6f4fd!important;border:0!important}' +
    '@media (max-width:900px){' +
      '.rail-list,.nsrail-list{flex-direction:row!important;flex-wrap:nowrap!important;' +
        'overflow-x:auto!important;gap:6px!important}' +
      '.rail .rail-card,.nsrail .nsrail-card{min-width:auto!important;width:auto!important;' +
        'flex:0 0 auto!important;white-space:nowrap!important;padding:8px 12px!important}' +
    '}';
  document.head.appendChild(st);
})();
