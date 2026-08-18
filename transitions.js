(function () {
  'use strict';

  const curtain = document.getElementById('page-curtain');
  const intro   = document.getElementById('intro-screen');
  if (!curtain) return;

  function revealPage(delay) {
    delay = delay || 0;
    curtain.style.transition = 'none';
    curtain.style.transform  = 'translateY(0)';
    setTimeout(function () {
      curtain.style.transition = 'transform 0.72s cubic-bezier(0.76,0,0.24,1)';
      curtain.style.transform  = 'translateY(-100%)';
    }, delay);
  }

  function coverPage(cb) {
    curtain.style.transition = 'none';
    curtain.style.transform  = 'translateY(100%)';
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        curtain.style.transition = 'transform 0.55s cubic-bezier(0.76,0,0.24,1)';
        curtain.style.transform  = 'translateY(0)';
        setTimeout(cb, 580);
      });
    });
  }

  /* ── イントロカバーページ（初回のみ） ── */
  var VISITED_KEY = 'ba_intro_done';
  var isFirstVisit = !sessionStorage.getItem(VISITED_KEY);

  if (intro && isFirstVisit) {
    sessionStorage.setItem(VISITED_KEY, '1');

    /* イントロ表示中はカーテンを隠す */
    curtain.style.transform  = 'translateY(-100%)';
    curtain.style.transition = 'none';

    /* 5秒後：カーテンが被さる → イントロ消去 → カーテンが抜けてページ表示 */
    setTimeout(function () {
      curtain.style.transition = 'none';
      curtain.style.transform  = 'translateY(100%)';
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          curtain.style.transition = 'transform 0.6s cubic-bezier(0.76,0,0.24,1)';
          curtain.style.transform  = 'translateY(0)';
          setTimeout(function () {
            intro.style.display = 'none';
            curtain.style.transition = 'transform 0.72s cubic-bezier(0.76,0,0.24,1)';
            curtain.style.transform  = 'translateY(-100%)';
          }, 640);
        });
      });
    }, 3000);

  } else {
    if (intro) intro.style.display = 'none';
    revealPage(40);
  }

  /* ── リンククリック：カーテンで遷移 ── */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href');
    if (!href) return;
    if (href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return;
    if (a.target === '_blank') return;

    e.preventDefault();
    coverPage(function () {
      window.location.href = href;
    });
  });

})();
