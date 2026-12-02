/* Einwilligung für Google Analytics und Google Ads (Consent Mode v2).
   Ohne Zustimmung setzen die Google-Dienste keine Cookies. */
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
(function(){
  var KEY = "cs-consent";
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch(e) {}
  var granted = saved === "granted";
  gtag("consent", "default", {
    ad_storage: granted ? "granted" : "denied",
    ad_user_data: granted ? "granted" : "denied",
    ad_personalization: granted ? "granted" : "denied",
    analytics_storage: granted ? "granted" : "denied",
    wait_for_update: 500
  });
  gtag("set", "ads_data_redaction", !granted);

  function decide(value){
    try { localStorage.setItem(KEY, value); } catch(e) {}
    var g = value === "granted" ? "granted" : "denied";
    gtag("consent", "update", {ad_storage:g, ad_user_data:g, ad_personalization:g, analytics_storage:g});
    gtag("set", "ads_data_redaction", g !== "granted");
    var b = document.getElementById("cs-consent");
    if (b) b.remove();
  }

  function show(){
    if (document.getElementById("cs-consent")) return;
    var b = document.createElement("div");
    b.id = "cs-consent";
    b.setAttribute("role", "dialog");
    b.setAttribute("aria-label", "Cookie-Einstellungen");
    b.innerHTML =
      '<p>Wir nutzen Google Analytics und Google Ads, um zu messen, wie Besucher die Website nutzen und welche Anzeigen zu Anfragen führen. Dafür brauchen wir Ihre Einwilligung. Mehr dazu in der <a href="datenschutz.html">Datenschutzerklärung</a>.</p>' +
      '<div><button type="button" data-v="denied">Nur notwendige</button><button type="button" data-v="granted" class="ok">Alle akzeptieren</button></div>';
    var css = document.createElement("style");
    css.textContent =
      "#cs-consent{position:fixed;left:16px;right:16px;bottom:16px;z-index:100;max-width:560px;margin-left:auto;background:#0a101a;color:#f2ecdd;border:1px solid rgba(217,178,95,.4);padding:20px 22px;font:15px/1.5 'Instrument Sans',system-ui,sans-serif;box-shadow:0 10px 40px #000c}" +
      "#cs-consent p{margin:0 0 14px;color:#c9cfda}#cs-consent a{color:#f3d998}" +
      "#cs-consent div{display:flex;flex-wrap:wrap;gap:10px;justify-content:flex-end}" +
      "#cs-consent button{font:600 15px/1.2 'Instrument Sans',system-ui,sans-serif;padding:12px 18px;border:1px solid #d9b25f;background:transparent;color:#f3d998;border-radius:2px;cursor:pointer}" +
      "#cs-consent button.ok{background:#d9b25f;color:#04070d}" +
      "#cs-consent button:focus-visible{outline:2px solid #f3d998;outline-offset:2px}";
    document.head.appendChild(css);
    b.addEventListener("click", function(e){
      var v = e.target.getAttribute && e.target.getAttribute("data-v");
      if (v) decide(v);
    });
    document.body.appendChild(b);
  }

  function init(){
    if (!saved) show();
    document.addEventListener("click", function(e){
      var t = e.target.closest && e.target.closest("[data-consent-open]");
      if (t){ e.preventDefault(); show(); }
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
