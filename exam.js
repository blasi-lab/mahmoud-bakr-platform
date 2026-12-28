/* امتحان تجريبي قصير: تصحيح فوري وسبب لكل إجابة */
(function () {
  "use strict";
  var Q = [
    { q: "ما إعراب كلمة «مجتهدٌ» في الجملة اللي تحت؟", sent: "الطالبُ مجتهدٌ.", opts: ["خبر مرفوع", "مبتدأ مرفوع", "نعت مرفوع", "فاعل مرفوع"], a: "خبر مرفوع", why: "«الطالبُ» مبتدأ مرفوع، و«مجتهدٌ» خبر المبتدأ مرفوع وعلامة رفعه الضمة." },
    { q: "ما إعراب «جميلًا» في الجملة اللي تحت؟", sent: "كان الجوُّ جميلًا.", opts: ["خبر كان منصوب", "خبر كان مرفوع", "مفعول به منصوب", "حال منصوب"], a: "خبر كان منصوب", why: "«كان» ترفع الاسم وتنصب الخبر: «الجوُّ» اسمها مرفوع، و«جميلًا» خبرها منصوب بالفتحة." },
    { q: "ما إعراب «العلمَ» في الجملة اللي تحت؟", sent: "إنَّ العلمَ نورٌ.", opts: ["اسم إنّ منصوب", "مبتدأ مرفوع", "مفعول به منصوب", "خبر إنّ مرفوع"], a: "اسم إنّ منصوب", why: "«إنَّ» حرف توكيد ونصب: تنصب الاسم وترفع الخبر، فـ«العلمَ» اسمها منصوب، و«نورٌ» خبرها مرفوع." },
    { q: "ما علامة جزم الفعل «يذهبْ» في الجملة اللي تحت؟", sent: "لم يذهبْ محمدٌ.", opts: ["السكون", "حذف النون", "الفتحة", "الضمة"], a: "السكون", why: "«لم» حرف جزم، والفعل «يذهبْ» مضارع مجزوم وعلامة جزمه السكون الظاهر على آخره." },
    { q: "ما نوع الصورة البلاغية في الجملة اللي تحت؟", sent: "العلمُ نورٌ.", opts: ["تشبيه بليغ", "استعارة تصريحية", "كناية", "مجاز مرسل"], a: "تشبيه بليغ", why: "شُبِّه العلم بالنور، وحُذفت الأداة ووجه الشبه، فبقى تشبيهًا بليغًا." },
    { q: "«رأيتُ أسدًا يخطب في القوم» — ما نوع الصورة؟", sent: "رأيتُ أسدًا يخطب في القوم.", opts: ["استعارة تصريحية", "تشبيه مرسل", "كناية", "تشبيه مجمل"], a: "استعارة تصريحية", why: "المقصود رجل شجاع خطيب؛ حُذف المشبَّه وبقى المشبَّه به (الأسد) ظاهرًا، فهي استعارة تصريحية." },
    { q: "همزة «استخرج» همزة…", sent: "استخرج الطالبُ الجوابَ.", opts: ["وصل", "قطع", "قطع في أول الكلام فقط", "وصل مخففة"], a: "وصل", why: "الفعل الخماسي «استخرج» همزته همزة وصل: تُنطق في الابتداء وتسقط في الوصل." },
    { q: "مين رواد مدرسة الديوان؟", sent: "مدرسة الديوان من مدارس التجديد في الشعر العربي.", opts: ["العقاد والمازني", "البارودي وشوقي", "صلاح عبد الصبور", "توفيق الحكيم"], a: "العقاد والمازني", why: "مدرسة الديوان أسسها عباس محمود العقاد وإبراهيم عبد القادر المازني وعبد الرحمن شكري، ودعت للشعر الذهني والتجديد." }
  ];

  function ar(n) {
    var d = "٠١٢٣٤٥٦٧٨٩";
    return String(n).replace(/[0-9]/g, function (c) { return d[+c]; });
  }

  var body = document.getElementById("exam-body");
  var why = document.getElementById("exam-why");
  var nextBtn = document.getElementById("exam-next");
  var countEl = document.getElementById("exam-count");
  var scoreEl = document.getElementById("exam-score");
  var progEl = document.getElementById("exam-progress");
  var card = document.getElementById("exam-card");
  var i = 0, score = 0, answered = false, wrong = [];

  function render() {
    answered = false;
    var q = Q[i];
    countEl.textContent = "سؤال " + ar(i + 1) + " من " + ar(Q.length);
    progEl.style.width = Math.round((i / Q.length) * 100) + "%";
    scoreEl.textContent = "صح " + ar(score);
    why.className = "exam-why";
    why.textContent = "";
    nextBtn.disabled = true;
    nextBtn.textContent = i === Q.length - 1 ? "شوف النتيجة" : "السؤال اللي بعده";
    body.innerHTML = "";
    var h = document.createElement("p");
    h.className = "exam-q";
    h.textContent = q.q;
    body.appendChild(h);
    var s = document.createElement("p");
    s.className = "exam-sent";
    s.textContent = q.sent;
    body.appendChild(s);
    var wrap = document.createElement("div");
    wrap.className = "exam-opts";
    var opts = q.opts.slice();
    for (var k = opts.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)); var tmp = opts[k]; opts[k] = opts[j]; opts[j] = tmp; }
    opts.forEach(function (opt) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "exam-opt";
      b.textContent = opt;
      b.addEventListener("click", function () {
        if (answered) return;
        answered = true;
        var right = opt === q.a;
        if (right) { score += 1; b.classList.add("ok"); }
        else { b.classList.add("no"); wrong.push(q.q); [].slice.call(wrap.children).forEach(function (c) { if (c.textContent === q.a) c.classList.add("ok"); }); }
        [].slice.call(wrap.children).forEach(function (c) { c.disabled = true; });
        why.textContent = (right ? "صح. " : "الإجابة الصح: " + q.a + ". ") + q.why;
        why.className = "exam-why on";
        scoreEl.textContent = "صح " + ar(score);
        nextBtn.disabled = false;
      });
      wrap.appendChild(b);
    });
    body.appendChild(wrap);
  }

  function finish() {
    progEl.style.width = "100%";
    var pct = Math.round((score / Q.length) * 100);
    var msg = pct === 100 ? "ممتاز، ده مستوى امتحان مش تمرين."
      : pct >= 75 ? "كويس جدًا — باقي شوية مراجعة على اللي غلطت فيه."
      : pct >= 50 ? "مقبول، ومحتاج ترجع للقواعد تاني."
      : "لسه بدري — ابدأ من النحو تاني، والامتحان ده هيفرق معاك.";
    card.innerHTML =
      '<div class="exam-end">' +
      '<span class="exam-pill">النتيجة</span>' +
      '<h1>خلصت الامتحان</h1>' +
      '<b>' + ar(score) + ' / ' + ar(Q.length) + '</b>' +
      '<p>' + msg + '</p>' +
      '<div class="exam-actions">' +
      '<button class="primary" type="button" id="again">جرّب تاني</button>' +
      '<a class="ghost" href="index.html#lab">روح لمختبر اللغة</a>' +
      '<a class="ghost" href="register.html">سجّل حسابك على المنصة</a>' +
      '</div>' +
      (wrong.length ? '<div class="exam-review"><b>راجع دي:</b><br>' + wrong.map(function (w) { return "• " + w; }).join("<br>") + '</div>' : '') +
      '</div>';
    document.getElementById("again").addEventListener("click", function () { location.reload(); });
  }

  nextBtn.addEventListener("click", function () {
    if (i === Q.length - 1) { finish(); return; }
    i += 1;
    render();
  });

  render();
})();
