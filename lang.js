// 中英切换：#en / #zh 优先，其次浏览器语言；切换时改地址里的 #，链接分享出去还是同一种语言
(function () {
  var root = document.documentElement;
  function pick() {
    var h = location.hash.replace('#', '');
    if (h === 'en' || h === 'zh') return h;
    var langs = navigator.languages || [navigator.language || 'en'];
    return /^zh/i.test(langs[0] || '') ? 'zh' : 'en';
  }
  function apply(l) {
    root.classList.add('js-lang');
    root.classList.remove('show-zh', 'show-en');
    root.classList.add('show-' + l);
    root.lang = l === 'zh' ? 'zh-Hans' : 'en';
    var links = document.querySelectorAll('.lang-switch a');
    for (var i = 0; i < links.length; i++) {
      links[i].classList.toggle('on', links[i].getAttribute('href') === '#' + l);
    }
    var t = document.querySelector('meta[name="title-' + l + '"]');
    if (t) document.title = t.getAttribute('content');
  }
  apply(pick());
  window.addEventListener('hashchange', function () { apply(pick()); });
})();
