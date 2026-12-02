/* ==========================================================
   Google Analytics (GA4)
   - Carrega assim que a página abre. Não há aviso de cookies.
   - Quem desativa na página de Privacidade não é mais rastreado
     neste navegador (a escolha fica salva em localStorage).
   - Uso: <script src="../assets/analytics.js?v=1" defer></script>
   - API: window.lpAnalytics.disable() / .enable() / .isDisabled()
   ========================================================== */
(function () {
  'use strict';

  var GA_ID = 'G-3M9JLKCE6S';
  var KEY = 'lp_consent'; // 'denied' = desativado (mesma chave do antigo aviso de cookies)

  function read() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function save(value) {
    try {
      if (value) localStorage.setItem(KEY, value);
      else localStorage.removeItem(KEY);
    } catch (e) { /* navegação privada: só vale para esta visita */ }
  }

  function loadGA() {
    if (window.gtag) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, { anonymize_ip: true });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }

  // apaga cookies do GA (_ga, _ga_XXXX)
  function clearGACookies() {
    var host = location.hostname;
    var domains = ['', host, '.' + host, '.' + host.split('.').slice(-2).join('.')];
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (name.indexOf('_ga') !== 0) return;
      domains.forEach(function (d) {
        document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + (d ? '; domain=' + d : '');
      });
    });
  }

  window.lpAnalytics = {
    isDisabled: function () { return read() === 'denied'; },
    disable: function () {
      save('denied');
      window['ga-disable-' + GA_ID] = true;
      clearGACookies();
    },
    enable: function () {
      save(null);
      window['ga-disable-' + GA_ID] = false;
      loadGA();
    }
  };

  if (read() !== 'denied') loadGA();
})();
