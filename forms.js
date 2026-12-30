/* Sends guide forms to GoHighLevel instead of Netlify.
   A form opts in with data-ghl="<webhook url>". The browser posts the form
   into a hidden frame (no CORS needed), then goes to the form's thank-you page. */
(function () {
  function fill(form) {
    var p = new URLSearchParams(location.search);
    ["utm_source", "utm_medium", "utm_campaign", "utm_content"].forEach(function (k) {
      var el = form.querySelector('[name="' + k + '"]');
      if (el && !el.value && p.get(k)) el.value = p.get(k);
    });
    var lp = form.querySelector('[name="landing_page"]');
    if (lp && !lp.value) lp.value = location.pathname;
  }
  function wire(form) {
    var hook = form.getAttribute("data-ghl");
    var next = form.getAttribute("action") || "/thank-you";
    var frameName = "ghl-" + Math.random().toString(36).slice(2);
    var frame = document.createElement("iframe");
    frame.name = frameName; frame.hidden = true; frame.title = "form sender";
    document.body.appendChild(frame);
    var fn = document.createElement("input");
    fn.type = "hidden"; fn.name = "form_name"; fn.value = form.getAttribute("name") || "";
    form.appendChild(fn);
    form.addEventListener("submit", function (e) {
      var bot = form.querySelector('[name="bot-field"]');
      if (bot && bot.value) { e.preventDefault(); return; }
      fill(form);
      var zipEl = form.querySelector('[name="zip"]'), consentEl = form.querySelector('[name="share_consent"]');
      if (zipEl && window.qhcRoute) {
        var r = form.querySelector('[name="route"]');
        if (!r) { r = document.createElement("input"); r.type = "hidden"; r.name = "route"; form.appendChild(r); }
        r.value = window.qhcRoute(zipEl.value, consentEl && consentEl.checked);
        window.qhcRemember(r.value);
      }
      form.action = hook; form.method = "POST"; form.target = frameName;
      var done = false;
      function go() { if (!done) { done = true; location.href = next; } }
      frame.addEventListener("load", go, { once: true });
      setTimeout(go, 2500);
    });
  }
  function init() { document.querySelectorAll("form[data-ghl]").forEach(wire); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
