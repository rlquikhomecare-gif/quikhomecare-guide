/* Who calls a family back. Cris covers Sacramento, Placer, El Dorado and Yolo
   counties only; every other California family gets Ryan. Used by the guide's
   forms (route field sent to GHL) and by /book-call (which calendar to show). */
(function () {
  var CRIS = "94203 94204 94205 94206 94207 94208 94209 94211 94229 94230 94232 94234 94235 94236 94237 94239 94240 94244 94245 94246 94247 94248 94249 94250 94252 94254 94256 94257 94258 94259 94261 94262 94263 94267 94268 94269 94271 94273 94274 94277 94278 94279 94280 94282 94283 94284 94285 94286 94287 94288 94289 94290 94291 94293 94294 94295 94296 94297 94298 94299 95602 95603 95604 95605 95606 95607 95608 95609 95610 95611 95612 95613 95614 95615 95616 95617 95618 95619 95621 95623 95624 95626 95627 95628 95630 95631 95632 95633 95634 95635 95636 95637 95638 95639 95641 95644 95645 95648 95650 95651 95652 95653 95655 95656 95658 95660 95661 95662 95663 95664 95667 95670 95671 95672 95673 95677 95678 95679 95680 95681 95682 95683 95684 95690 95691 95693 95694 95695 95697 95698 95701 95703 95709 95713 95714 95715 95717 95720 95721 95722 95724 95726 95728 95735 95736 95741 95742 95746 95747 95757 95758 95759 95762 95763 95765 95776 95798 95799 95811 95812 95813 95814 95815 95816 95817 95818 95819 95820 95821 95822 95823 95824 95825 95826 95827 95828 95829 95830 95831 95832 95833 95834 95835 95836 95837 95838 95840 95841 95842 95843 95851 95852 95853 95860 95864 95865 95866 95867 95887 95894 95899 95937 96140 96141 96142 96143 96145 96146 96148 96150 96151 96152 96154 96155 96157 96158 96162".split(" ");
  var set = {}; CRIS.forEach(function (z) { set[z] = 1; });
  function area(zip) { zip = String(zip || "").replace(/\D/g, "").slice(0, 5); return set[zip] ? "sac" : "ca"; }
  window.qhcRoute = function (zip, consent) { return (consent ? "specialist-" : "info-") + area(zip); };
  window.qhcArea = area;
  window.qhcBooking = {
    sac: { who: "Cris, your local placement specialist,", short: "Cris", url: "https://api.leadconnectorhq.com/widget/booking/7bc44dRc9VlkcCwRjc91" },
    ca: { who: "Ryan from Quikhomecare", short: "Ryan", url: "https://api.leadconnectorhq.com/widget/booking/EjsE7JIVo8t6yMPTOPYA" }
  };
  window.qhcRemember = function (route) { try { sessionStorage.setItem("qhc_route", route); } catch (e) {} };
})();

/* One phone number per family: Sacramento-area families see the Sacramento line (279) 300-3551,
   everyone else the main line (949) 676-9004. Area comes from <body data-area>, ?a= or the stored route. */
(function () {
  var NUM = { sac: ["+12793003551", "(279) 300-3551"], ca: ["+19496769004", "(949) 676-9004"] };
  window.qhcPhones = function (area) {
    var to = NUM[area], from = NUM[area === "sac" ? "ca" : "sac"]; if (!to) return;
    document.querySelectorAll('a[href="tel:' + from[0] + '"]').forEach(function (a) {
      a.href = "tel:" + to[0];
      a.childNodes.forEach(function (n) { if (n.nodeType === 3) n.nodeValue = n.nodeValue.split(from[1]).join(to[1]); });
      if (a.textContent.indexOf(from[1]) > -1) a.textContent = a.textContent.split(from[1]).join(to[1]);
    });
  };
  function run() {
    var a = document.body.getAttribute("data-area");
    if (!a) { var q = new URLSearchParams(location.search).get("a"); if (q === "sac" || q === "ca") a = q; }
    if (!a) { var r = ""; try { r = sessionStorage.getItem("qhc_route") || ""; } catch (e) {} a = /sac$/.test(r) ? "sac" : (/ca$/.test(r) ? "ca" : ""); }
    if (a) window.qhcPhones(a);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})();
