/* 月見菓子屋 Yuet Bakes — 前端互動及追蹤腳本 */
(function () {
  'use strict';

  var WA_PHONE = '8526542xxxx';

  // 1. 深淺色主題切換
  var themeToggle = document.querySelector('.theme-toggle');
  var savedTheme = localStorage.getItem('yuet-theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  if (themeToggle) {
    themeToggle.textContent = savedTheme === 'dark' ? '淺色模式' : '深色模式';
    themeToggle.addEventListener('click', function () {
      var current = document.documentElement.getAttribute('data-theme');
      var next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('yuet-theme', next);
      themeToggle.textContent = next === 'dark' ? '淺色模式' : '深色模式';
    });
  }

  // 2. 手機版選單開關
  var menuToggle = document.querySelector('.menu-toggle');
  var navLinks = document.querySelector('.nav-links');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', function () {
      var isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  // 3. 產品分類篩選
  var filterBtns = document.querySelectorAll('.filter-btn');
  var productCards = document.querySelectorAll('.product-card[data-category]');
  if (filterBtns.length && productCards.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var category = btn.getAttribute('data-filter');
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');

        productCards.forEach(function (card) {
          if (category === 'all' || card.getAttribute('data-category') === category) {
            card.classList.remove('hidden');
          } else {
            card.classList.add('hidden');
          }
        });
      });
    });
  }

  // 4. 蛋糕尺寸切換與動態更新價錢及 WhatsApp 連結
  var sizePills = document.querySelectorAll('.size-pill');
  sizePills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      var card = pill.closest('.product-card');
      if (!card) return;

      card.querySelectorAll('.size-pill').forEach(function (p) {
        p.classList.remove('active');
      });
      pill.classList.add('active');

      var size = pill.getAttribute('data-size') || '';
      var price = pill.getAttribute('data-price') || '';
      var product = card.getAttribute('data-product') || '';

      var priceEl = card.querySelector('.product-price');
      if (priceEl && price) {
        priceEl.textContent = 'HK$' + price;
      }

      var orderBtn = card.querySelector('[data-wa-order]');
      if (orderBtn) {
        var msg = '你好！我想預訂「' + product + '」（' + size + '，HK$' + price + '），請問最快幾時可以取貨／送貨？';
        orderBtn.setAttribute('href', 'https://wa.me/' + WA_PHONE + '?text=' + encodeURIComponent(msg));
        orderBtn.setAttribute('data-size', size);
        orderBtn.setAttribute('data-price', price);
      }
    });
  });

  // 5. 常見問題手風琴開關
  var faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach(function (q) {
    q.addEventListener('click', function () {
      var item = q.closest('.faq-item');
      if (!item) return;
      var isOpen = item.classList.toggle('open');
      q.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      var icon = q.querySelector('.faq-icon');
      if (icon) icon.textContent = isOpen ? '－' : '＋';
    });
  });

  // 6. WhatsApp 點擊事件追蹤（推送至 GTM dataLayer）
  window.dataLayer = window.dataLayer || [];
  document.addEventListener('click', function (e) {
    var el = e.target.closest('a[href*="wa.me"], [data-wa-order]');
    if (!el) return;

    window.dataLayer.push({
      event: 'whatsapp_click',
      button_location: el.getAttribute('data-location') || 'unknown',
      product_name: el.getAttribute('data-product') || 'general',
      product_size: el.getAttribute('data-size') || '',
      product_price: el.getAttribute('data-price') || '',
      page_path: window.location.pathname
    });
  });
})();
