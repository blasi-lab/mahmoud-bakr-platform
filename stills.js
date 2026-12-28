/* ==========================================================================
   افتتاحية المنصة: صورة ثابتة الأول، وفيديو (اختياري) بيظهر مكانها لما يجهز.
   - مفيش صورة = العنصر مخفي بالكامل، مش سايب فراغ في الصفحة.
   - مفيش فيديو = الصورة الثابتة بتفضل زي ما هي.
   - اتصال بطيء أو Data Saver أو تقليل الحركة = الفيديو مش بيتحمّل أصلاً.
   - الفيديو بيقف لما التاب يخفى (توفير بطارية)، وبيرجع لما ترجع.
   الملفات بتتحط في assets/stills/ وبس، والمفاتيح في window.SAWY_STILLS في index.html.
   ========================================================================== */
(function () {
  "use strict";

  var cfg = window.SAWY_STILLS || {};
  var reduceMotion = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
    : false;

  function connectionAllowsVideo() {
    var c = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (!c) return true;                       // مش معروف: نعتبره كويس
    if (c.saveData) return false;              // Data Saver شغال
    var t = String(c.effectiveType || "").toLowerCase();
    if (!t) return true;
    return t === "4g" || t === "5g" || t === "wifi" || t === "ethernet";
  }

  function sourceType(url) {
    if (/\.webm(\?|$)/i.test(url)) return "video/webm";
    if (/\.ogv(\?|$)/i.test(url)) return "video/ogg";
    return "video/mp4";
  }

  function mount(id, posterKey, videoKey) {
    var stage = document.getElementById(id);
    if (!stage) return;
    var img = stage.querySelector(".hero-stage__poster");
    var video = stage.querySelector(".hero-stage__video");
    var poster = cfg[posterKey];
    if (!poster) return;                       // مفيش صورة: نسيب المكان مخفي

    var hi = cfg[posterKey + "2x"];
    if (hi) img.srcset = poster + " 1x, " + hi + " 2x";

    img.addEventListener("load", function () {
      stage.hidden = false;
      requestAnimationFrame(function () { stage.classList.add("is-on"); });
    }, { once: true });
    img.addEventListener("error", function () { stage.hidden = true; }, { once: true });
    img.src = poster;

    var src = cfg[videoKey];
    if (!src || !video || reduceMotion || !connectionAllowsVideo()) return;   // الصورة بس

    video.addEventListener("canplay", function () {
      video.classList.add("is-playing");
      var p = video.play();
      if (p && p.catch) p.catch(function () { /* المتصفح رفض التشغيل: الصورة تفضل */ });
    }, { once: true });
    video.addEventListener("error", function () {
      video.classList.remove("is-playing");
      video.removeAttribute("src");
    }, { once: true });

    var s = document.createElement("source");
    s.src = src;
    s.type = sourceType(src);
    video.appendChild(s);
    video.load();
  }

  mount("hero-stage", "heroPoster", "heroVideo");
  mount("bio-stage", "bioPoster", "bioVideo");

  // وقف الفيديو لما التاب يخفى
  document.addEventListener("visibilitychange", function () {
    var vids = document.querySelectorAll(".hero-stage__video");
    for (var i = 0; i < vids.length; i++) {
      if (document.hidden) {
        if (!vids[i].paused) { vids[i].dataset.wasPlaying = "1"; vids[i].pause(); }
      } else if (vids[i].dataset.wasPlaying === "1") {
        delete vids[i].dataset.wasPlaying;
        var p = vids[i].play();
        if (p && p.catch) p.catch(function () {});
      }
    }
  });
})();
