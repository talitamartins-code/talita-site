/* Aviso de cookies e Google Analytics.
   O Analytics só é carregado depois que o visitante clica em "Aceitar".
   A escolha fica guardada no navegador; links com data-cookie-prefs reabrem o aviso. */
(function () {
  var GA_ID = 'G-5TVB15V8CD';
  var KEY = 'tm-cookies';
  if (!/^G-[A-Z0-9]{4,}$/.test(GA_ID)) return;

  var lang = (document.documentElement.lang || 'pt').slice(0, 2);
  var TXT = {
    pt: ['Usamos cookies do Google Analytics para entender como o site é usado. Você pode aceitar ou recusar.', 'Política de Privacidade', 'Recusar', 'Aceitar', 'Aviso de cookies'],
    en: ['We use Google Analytics cookies to understand how the site is used. You can accept or decline.', 'Privacy Policy', 'Decline', 'Accept', 'Cookie notice'],
    es: ['Usamos cookies de Google Analytics para entender cómo se usa el sitio. Puede aceptarlas o rechazarlas.', 'Política de Privacidad', 'Rechazar', 'Aceptar', 'Aviso de cookies']
  }[lang] || null;
  if (!TXT) return;

  function ler() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function gravar(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  var carregado = false;
  function carregarGA() {
    if (carregado) return; carregado = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
    var s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }
  function apagarCookiesGA() {
    var host = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').forEach(function (c) {
      var nome = c.split('=')[0].trim();
      if (/^_ga/.test(nome)) {
        ['', '; domain=' + host, '; domain=.' + host].forEach(function (d) {
          document.cookie = nome + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
        });
      }
    });
  }

  var css = '.tm-cookie{position:fixed;left:16px;bottom:16px;z-index:1000;max-width:400px;background:#F9F8F6;color:#1A1A1A;border:1px solid #E4E1D8;box-shadow:0 10px 30px rgba(26,26,26,.12);padding:20px 22px;font-family:\'Montserrat\',\'Montserrat Fallback\',sans-serif;font-size:13px;line-height:1.6}' +
    '.tm-cookie p{margin:0 0 14px}' +
    '.tm-cookie a{color:#7A6337;text-decoration:underline;text-underline-offset:2px}' +
    '.tm-cookie-btns{display:flex;gap:10px}' +
    '.tm-cookie button{flex:1;font:inherit;font-size:11px;letter-spacing:.16em;text-transform:uppercase;padding:11px 14px;cursor:pointer;border:1px solid #1A1A1A;background:transparent;color:#1A1A1A;transition:background .2s,color .2s}' +
    '.tm-cookie button.tm-ok{background:#1A1A1A;color:#F9F8F6}' +
    '.tm-cookie button:hover{background:#7A6337;border-color:#7A6337;color:#F9F8F6}' +
    '.tm-cookie button:focus-visible{outline:2px solid #7A6337;outline-offset:2px}' +
    '@media (max-width:480px){.tm-cookie{left:12px;right:12px;bottom:12px;max-width:none;padding:18px}}';

  var caixa;
  function mostrar() {
    if (caixa) { caixa.hidden = false; return; }
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var pol = document.querySelector('a[href$="politica-de-privacidade.html"]');
    caixa = document.createElement('div');
    caixa.className = 'tm-cookie'; caixa.setAttribute('role', 'region'); caixa.setAttribute('aria-label', TXT[4]);
    caixa.innerHTML = '<p>' + TXT[0] + (pol ? ' <a href="' + pol.getAttribute('href') + '">' + TXT[1] + '</a>' : '') + '</p>' +
      '<div class="tm-cookie-btns"><button type="button" class="tm-no">' + TXT[2] + '</button><button type="button" class="tm-ok">' + TXT[3] + '</button></div>';
    document.body.appendChild(caixa);
    caixa.querySelector('.tm-ok').addEventListener('click', function () { gravar('sim'); caixa.hidden = true; carregarGA(); });
    caixa.querySelector('.tm-no').addEventListener('click', function () {
      var antes = ler(); gravar('nao'); caixa.hidden = true;
      if (antes === 'sim') { apagarCookiesGA(); location.reload(); }
    });
  }

  function iniciar() {
    var v = ler();
    if (v === 'sim') carregarGA(); else if (v !== 'nao') mostrar();
    document.addEventListener('click', function (e) {
      if (!e.target.closest) return;
      var a = e.target.closest('[data-cookie-prefs]');
      if (a) { e.preventDefault(); mostrar(); return; }
      /* Cliques no WhatsApp e no e-mail viram os eventos "contato_whatsapp" e "contato_email" (só com consentimento) */
      var w = e.target.closest('a[href*="wa.me/"], a[href^="mailto:"]');
      if (w && carregado && window.gtag) {
        var nome = /^mailto:/i.test(w.getAttribute('href')) ? 'contato_email' : 'contato_whatsapp';
        window.gtag('event', nome, {
          pagina: location.pathname,
          texto_link: (w.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 100),
          transport_type: 'beacon'
        });
      }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
