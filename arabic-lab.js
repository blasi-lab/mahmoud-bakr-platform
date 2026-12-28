/* ============================================================
   arabic-lab.js — «مختبر اللغة»: عشر أدوات متعمولة للعربي بس
   المُعرِب · البلاغة · التشكيل · الهمزة · الجذر · الخريطة · بيت اليوم · الفصاحة · الترتيب · التصريف
   كله من غير أي مكتبة ومن غير سيرفر.
   ============================================================ */
(function () {
  "use strict";
  var root = document.getElementById("lab");
  if (!root) return;

  /* ---------- 1) المُعرِب ---------- */
  var SENTENCES = [
    {
      id: 1,
      label: "جملة فعلية",
      words: [
        { w: "كَتَبَ", state: "fi3l", type: "فعل", text: "فعل ماضٍ مبني على الفتح، لا محل له من الإعراب." },
        { w: "الطَّالِبُ", state: "raf", type: "مرفوع", text: "فاعل مرفوع، وعلامة رفعه الضمة الظاهرة على آخره." },
        { w: "الدَّرْسَ", state: "nasb", type: "منصوب", text: "مفعول به منصوب، وعلامة نصبه الفتحة الظاهرة على آخره." },
        { w: "بِإِتْقَانٍ", state: "jarr", type: "مجرور", text: "اسم مجرور بالباء، وعلامة جره الكسرة الظاهرة على آخره." }
      ],
      note: "الجملة الفعلية بتبدأ بفعل، وبعدها فاعل مرفوع، وبعدها مفعول به منصوب. الضمة والفتحة هما اللي بيقولوا لك مين بيعمل ومين بيتعمل عليه."
    },
    {
      id: 2,
      label: "إنَّ وأخواتها",
      words: [
        { w: "إِنَّ", state: "harf", type: "حرف", text: "حرف توكيد ونصب مبني على الفتح، لا محل له من الإعراب." },
        { w: "العِلْمَ", state: "nasb", type: "منصوب", text: "اسم «إنَّ» منصوب، وعلامة نصبه الفتحة الظاهرة." },
        { w: "نُورٌ", state: "raf", type: "مرفوع", text: "خبر «إنَّ» مرفوع، وعلامة رفعه الضمة الظاهرة." },
        { w: "يُضِيءُ", state: "raf", type: "مرفوع", text: "فعل مضارع مرفوع لتجرّده من الناصب والجازم، وعلامة رفعه الضمة، والفاعل ضمير مستتر تقديره «هو»." },
        { w: "الطَّرِيقَ", state: "nasb", type: "منصوب", text: "مفعول به منصوب، وعلامة نصبه الفتحة الظاهرة." }
      ],
      note: "«إنَّ» بتقلب الجملة الاسمية: المبتدأ بيبقى اسمًا لها منصوبًا، والخبر بيبقى خبرها مرفوعًا. نفس الحركة بتتغير وظيفتها."
    },
    {
      id: 3,
      label: "جزم المضارع",
      words: [
        { w: "لَمْ", state: "harf", type: "حرف", text: "حرف نفي وجزم وقلب مبني على السكون، لا محل له من الإعراب." },
        { w: "يَذْهَبْ", state: "jazm", type: "مجزوم", text: "فعل مضارع مجزوم بـ«لم»، وعلامة جزمه السكون الظاهر على آخره." },
        { w: "مُحَمَّدٌ", state: "raf", type: "مرفوع", text: "فاعل مرفوع، وعلامة رفعه الضمة الظاهرة." },
        { w: "إِلَى", state: "harf", type: "حرف", text: "حرف جر مبني على السكون، لا محل له من الإعراب." },
        { w: "المَدْرَسَةِ", state: "jarr", type: "مجرور", text: "اسم مجرور بـ«إلى»، وعلامة جره الكسرة الظاهرة." }
      ],
      note: "«لم» بتجزم الفعل المضارع، وبتقلب معناه للماضي. علامة الجزم هنا السكون، وعلامة الجر الكسرة — حركتان مختلفتان في جملة واحدة."
    }
  ];

  /* ---------- 2) كاشف البلاغة ---------- */
  var BALAGHA = [
    {
      id: 1,
      before: "العِلْمُ ",
      spot: "نُورٌ",
      after: " يُضِيءُ لِصَاحِبِهِ.",
      kind: "تشبيه بليغ",
      why: "اتشبَّه العلمُ بالنور، واتحذفت الأداة ووجه الشبه، فبقى المعنى أقوى وأقرب للذهن.",
      effect: "لما الأداة تتشال، القارئ بيحسّ إن التشبيه حقيقة مش مقارنة."
    },
    {
      id: 2,
      before: "رَأَيْتُ ",
      spot: "أَسَدًا",
      after: " يَخْطُبُ فِي القَوْمِ.",
      kind: "استعارة تصريحية",
      why: "المقصود رجلٌ شجاعٌ خطيب، لكن المشبَّه اتحذف واتساب المشبَّه به (الأسد) هو اللي ظهر في الجملة.",
      effect: "الصورة بقت حيّة: الشجاعة بقت شكلًا قدامك، مش وصفًا مجردًا."
    },
    {
      id: 3,
      before: "فُلانٌ ",
      spot: "طَوِيلُ اليَدِ",
      after: " فِيمَا لَيْسَ لَهُ.",
      kind: "كناية",
      why: "مش المقصود طول اليد حقيقةً، لكن القدرة والأخذ بغير حق. المعنى في اللازم، مش في الظاهر.",
      effect: "الكناية بتخلي القارئ هو اللي يوصل للمعنى، فالمعنى بيبقى أرسخ."
    }
  ];

  /* ---------- 4) تحدي الهمزة ---------- */
  var HAMZA = [
    { w: "اسْتَخْرَجَ", ans: "وصل", why: "فعل خماسي (استفعل) — همزته همزة وصل، بتتنطق في أول الكلام وبتسقط في وصله." },
    { w: "إِخْرَاج", ans: "قطع", why: "مصدر الفعل الرباعي «أخرج» — همزته قطع، بتتنطق دايماً." },
    { w: "اطْمَأَنَّ", ans: "وصل", why: "فعل خماسي — همزة وصل." },
    { w: "أَحْمَد", ans: "قطع", why: "اسم عَلَم، وأسماء الأعلام غالبًا همزة قطع (إلا: اسم، ابن، ابنة، امرؤ، امرأة، اثنان، اثنتان)." },
    { w: "اسْم", ans: "وصل", why: "من الأسماء السبعة اللي همزتها وصل: اسم، ابن، ابنة، امرؤ، امرأة، اثنان، اثنتان." },
    { w: "انْطَلَقَ", ans: "وصل", why: "فعل خماسي — همزة وصل." },
    { w: "إِحْسَان", ans: "قطع", why: "مصدر الفعل الرباعي «أحسن» — همزة قطع." },
    { w: "ابْن", ans: "وصل", why: "من الأسماء السبعة اللي همزتها وصل." }
  ];

  /* ---------- تشغيل: التابات ---------- */
  var tabs = [].slice.call(root.querySelectorAll(".mrb-tab"));
  var panels = [].slice.call(root.querySelectorAll(".mrb-panel"));
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      var key = tab.getAttribute("data-lab");
      tabs.forEach(function (t) { t.classList.toggle("on", t === tab); });
      panels.forEach(function (p) { p.classList.toggle("on", p.getAttribute("data-lab") === key); });
      try { tab.scrollIntoView({ inline: "nearest", block: "nearest" }); } catch (e) {}
    });
  });

  /* ---------- المُعرِب ---------- */
  var mu = root.querySelector("[data-mu]");
  if (mu) {
    var picks = mu.querySelector("[data-mu-picks]");
    var sentenceEl = mu.querySelector("[data-mu-sentence]");
    var outEl = mu.querySelector("[data-mu-out]");
    var current = SENTENCES[0];

    SENTENCES.forEach(function (s, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "mrb-pick" + (i === 0 ? " on" : "");
      b.textContent = s.label;
      b.addEventListener("click", function () {
        current = s;
        [].slice.call(picks.children).forEach(function (c) { c.classList.toggle("on", c === b); });
        renderSentence();
      });
      picks.appendChild(b);
    });

    function renderSentence() {
      sentenceEl.innerHTML = "";
      outEl.innerHTML = '<p class="mrb-out__empty">دوس على أي كلمة في الجملة، وهتلاقي إعرابها وعلامة إعرابها هنا.</p>';
      current.words.forEach(function (item) {
        var w = document.createElement("button");
        w.type = "button";
        w.className = "mrb-word";
        w.setAttribute("data-state", item.state);
        w.textContent = item.w;
        w.addEventListener("click", function () {
          [].slice.call(sentenceEl.children).forEach(function (c) { c.classList.remove("on"); });
          w.classList.add("on");
          outEl.innerHTML =
            '<div class="mrb-out__word"><b></b><span class="mrb-badge"></span></div>' +
            '<p class="mrb-out__text"></p><p class="mrb-out__note"></p>';
          outEl.querySelector("b").textContent = item.w;
          var badge = outEl.querySelector(".mrb-badge");
          badge.textContent = item.type;
          badge.setAttribute("data-state", item.state);
          outEl.querySelector(".mrb-out__text").textContent = item.text;
          outEl.querySelector(".mrb-out__note").textContent = current.note;
        });
        sentenceEl.appendChild(w);
      });
    }
    renderSentence();

    /* عرض تلقائي مرة واحدة: الجملة بتتعرّب لوحدها أول ما القسم يبان */
    var played = false;
    function autoPlay() {
      if (played) return;
      played = true;
      var words = [].slice.call(sentenceEl.children);
      var i = 0;
      var tick = function () {
        if (i >= words.length) return;
        words[i].click();
        i += 1;
        if (i < words.length) setTimeout(tick, 1100);
      };
      setTimeout(tick, 600);
    }
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { autoPlay(); io.disconnect(); } });
      }, { threshold: 0.35 });
      io.observe(mu);
    } else {
      autoPlay();
    }
  }

  /* ---------- كاشف البلاغة ---------- */
  var bl = root.querySelector("[data-bl]");
  if (bl) {
    var list = bl.querySelector("[data-bl-list]");
    var bout = bl.querySelector("[data-bl-out]");
    BALAGHA.forEach(function (b) {
      var line = document.createElement("p");
      line.className = "mrb-line";
      line.appendChild(document.createTextNode(b.before));
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mrb-spot";
      btn.textContent = b.spot;
      line.appendChild(btn);
      line.appendChild(document.createTextNode(b.after));
      btn.addEventListener("click", function () {
        [].slice.call(list.querySelectorAll(".mrb-spot")).forEach(function (s) { s.classList.remove("on"); });
        btn.classList.add("on");
        bout.innerHTML =
          '<div class="mrb-out__word"><b></b><span class="mrb-badge"></span></div>' +
          '<p class="mrb-out__text"></p><p class="mrb-out__note"></p>';
        bout.querySelector("b").textContent = b.spot;
        var badge = bout.querySelector(".mrb-badge");
        badge.textContent = b.kind;
        badge.removeAttribute("data-state");
        bout.querySelector(".mrb-out__text").textContent = b.why;
        bout.querySelector(".mrb-out__note").textContent = b.effect;
      });
      list.appendChild(line);
    });
    bout.innerHTML = '<p class="mrb-out__empty">دوس على الكلمة الملوّنة في أي سطر، تعرف نوع الصورة البلاغية وسرّ جمالها.</p>';
  }

  /* ---------- مفتاح التشكيل ---------- */
  var sh = root.querySelector("[data-sh]");
  if (sh) {
    var shapeEl = sh.querySelector("[data-sh-text]");
    var toggle = sh.querySelector("[data-sh-toggle]");
    var bare = "العلم يرفع بيتا لا عماد له، والجهل يهدم بيت العز والشرف.";
    var shaped = "العِلْمُ يَرْفَعُ بَيْتًا لا عِمَادَ لَهُ، وَالجَهْلُ يَهْدِمُ بَيْتَ العِزِّ وَالشَّرَفِ.";
    function paint(text, on) {
      shapeEl.innerHTML = "";
      [].slice.call(text).forEach(function (ch) {
        if ("\u064B\u064C\u064D\u064E\u064F\u0650\u0651\u0652\u0670".indexOf(ch) !== -1) {
          var s = document.createElement("span");
          s.textContent = ch;
          if (!on) s.className = "no";
          shapeEl.appendChild(s);
        } else {
          shapeEl.appendChild(document.createTextNode(ch));
        }
      });
    }
    paint(shaped, true);
    var on = true;
    toggle.addEventListener("click", function () {
      on = !on;
      [].slice.call(shapeEl.querySelectorAll("span")).forEach(function (s) {
        s.classList.toggle("no", !on);
      });
      toggle.textContent = on ? "شيل التشكيل" : "حُطّ التشكيل";
      toggle.classList.toggle("off", !on);
    });
  }

  /* ---------- تحدي الهمزة ---------- */
  var qz = root.querySelector("[data-qz]");
  if (qz) {
    var i = 0, score = 0, answered = false;
    var wordEl = qz.querySelector("[data-qz-word]");
    var opts = [].slice.call(qz.querySelectorAll(".mrb-opt"));
    var fb = qz.querySelector("[data-qz-fb]");
    var bar = qz.querySelector("[data-qz-bar]");
    var next = qz.querySelector("[data-qz-next]");

    function load() {
      answered = false;
      var q = HAMZA[i];
      wordEl.textContent = q.w;
      fb.textContent = "";
      next.disabled = true;
      bar.textContent = "سؤال " + (i + 1) + " من " + HAMZA.length + " · صح " + score;
      opts.forEach(function (o) {
        o.classList.remove("ok", "no");
        o.disabled = false;
      });
    }
    opts.forEach(function (o) {
      o.addEventListener("click", function () {
        if (answered) return;
        answered = true;
        var q = HAMZA[i];
        var right = o.getAttribute("data-ans") === q.ans;
        if (right) score += 1;
        o.classList.add(right ? "ok" : "no");
        opts.forEach(function (x) {
          x.disabled = true;
          if (x.getAttribute("data-ans") === q.ans) x.classList.add("ok");
        });
        fb.textContent = (right ? "صح. " : "الإجابة الصح: " + q.ans + ". ") + q.why;
        next.disabled = false;
        bar.textContent = "سؤال " + (i + 1) + " من " + HAMZA.length + " · صح " + score;
      });
    });
    next.addEventListener("click", function () {
      i = (i + 1) % HAMZA.length;
      if (i === 0) { score = 0; }
      load();
    });
    load();
  }

  /* ---------- 5) الجذر والوزن ---------- */
  var MORPH = [
    { w: "اسْتَخْرَجَ", root: "خ ر ج", wazn: "اسْتَفْعَلَ", kind: "فعل", mean: "طلب إن الحاجة تطلع من مكانها" },
    { w: "مُعَلِّم", root: "ع ل م", wazn: "مُفَعِّل", kind: "اسم فاعل", mean: "اللي بيعلّم غيره" },
    { w: "مَكْتَبَة", root: "ك ت ب", wazn: "مَفْعِلَة", kind: "اسم مكان", mean: "المكان اللي فيه الكتب" },
    { w: "اسْتِغْفَار", root: "غ ف ر", wazn: "اسْتِفْعَال", kind: "مصدر", mean: "طلب المغفرة" },
    { w: "مُجْتَهِد", root: "ج ه د", wazn: "مُفْتَعِل", kind: "اسم فاعل", mean: "اللي بيبذل مجهوده" },
    { w: "تَعَاوُن", root: "ع و ن", wazn: "تَفَاعُل", kind: "مصدر", mean: "مساعدة متبادلة بين طرفين" },
    { w: "انْطَلَقَ", root: "ط ل ق", wazn: "انْفَعَلَ", kind: "فعل", mean: "بدأ يتحرك بسرعة" },
    { w: "مِفْتَاح", root: "ف ت ح", wazn: "مِفْعَال", kind: "اسم آلة", mean: "الأداة اللي بتفتح" }
  ];

  var jz = root.querySelector("[data-jz]");
  if (jz) {
    var jp = jz.querySelector("[data-jz-picks]");
    var jw = jz.querySelector("[data-jz-word]");
    var jr = jz.querySelector("[data-jz-rows]");
    function showJz(m) {
      jw.textContent = m.w;
      jr.innerHTML = "";
      [["الجذر", m.root], ["الوزن", m.wazn], ["نوع الكلمة", m.kind], ["معناها", m.mean]].forEach(function (row) {
        var d = document.createElement("div");
        d.className = "mrb-morph__row";
        var a = document.createElement("span"); a.textContent = row[0];
        var b = document.createElement("b"); b.textContent = row[1];
        d.appendChild(a); d.appendChild(b); jr.appendChild(d);
      });
    }
    MORPH.forEach(function (m, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "mrb-pick" + (i === 0 ? " on" : "");
      b.textContent = m.w;
      b.addEventListener("click", function () {
        [].slice.call(jp.children).forEach(function (c) { c.classList.toggle("on", c === b); });
        showJz(m);
      });
      jp.appendChild(b);
    });
    showJz(MORPH[0]);
  }

  /* ---------- اسمع الجملة ---------- */
  var sayBtn = root.querySelector("[data-mrb-say]");
  if (sayBtn) {
    sayBtn.addEventListener("click", function () {
      if (!window.speechSynthesis) return;
      var sent = mu ? [].slice.call(mu.querySelectorAll(".mrb-word")).map(function (w) { return w.textContent; }).join(" ") : "";
      if (!sent) return;
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(sent);
      u.lang = "ar-EG";
      u.rate = 0.75;
      window.speechSynthesis.speak(u);
    });
  }

  /* ---------- 8) مفتاح الفصاحة ---------- */
  var FAS = [
    { am: "مش عارف", ar: "لا أعلم" },
    { am: "عايز أذاكر", ar: "أريد أن أدرس" },
    { am: "دلوقتي", ar: "الآن" },
    { am: "كده صح", ar: "هكذا صحيح" },
    { am: "ليه مشيت؟", ar: "لماذا ذهبت؟" },
    { am: "الكتاب بتاعي", ar: "الكتاب ملكي / كتابي" }
  ];
  var fas = root.querySelector("[data-fas]");
  if (fas) {
    var list = fas.querySelector("[data-fas-list]");
    FAS.forEach(function (f) {
      var row = document.createElement("div");
      row.className = "mrb-flip__row";
      row.innerHTML = '<div class="mrb-flip__am"></div><div class="mrb-flip__arrow">←</div><div class="mrb-flip__ar"></div><button type="button">شوف الفصحى</button>';
      row.querySelector(".mrb-flip__am").textContent = f.am;
      row.querySelector(".mrb-flip__ar").textContent = f.ar;
      var btn = row.querySelector("button");
      btn.addEventListener("click", function () {
        row.classList.toggle("on");
        btn.textContent = row.classList.contains("on") ? "اقفل" : "شوف الفصحى";
      });
      list.appendChild(row);
    });
  }

  /* ---------- 9) رتّب الجملة ---------- */
  var ORD = [
    { words: ["كَتَبَ", "الطَّالِبُ", "الدَّرْسَ", "بِإِتْقَانٍ"],
      note: "الفعل أولًا، وبعده الفاعل المرفوع، وبعده المفعول المنصوب. الترتيب هو اللي بيقول مين بيعمل ومين بيتعمل عليه." },
    { words: ["إِنَّ", "العِلْمَ", "نُورٌ", "يُضِيءُ", "الطَّرِيقَ"],
      note: "«إنَّ» وأخواتها: اسمها منصوب جايّ بعدها مباشرة، وخبرها مرفوع، وبعده جملة تكمّل المعنى." },
    { words: ["كانَ", "الجَوُّ", "جَمِيلًا", "أَمْسِ"],
      note: "«كان» ترفع الاسم وتنصب الخبر، والظرف «أمسِ» بيقفل الجملة." },
    { words: ["لَمْ", "يَذْهَبْ", "مُحَمَّدٌ", "إِلَى", "المَدْرَسَةِ"],
      note: "«لم» حرف جزم بيلزق في الفعل، والفاعل بعد الفعل المجزوم، والجار والمجرور في الآخر." },
    { words: ["ما", "نَجَحَ", "إِلَّا", "المُجْتَهِدُ"],
      note: "النفي والحصر: «ما» وبعدها الفعل وبعدها «إلا» والمحصور فاعل مرفوع. لو قدّمت «إلا» الجملة بتتلخبط." }
  ];
  var ordBox = root.querySelector("[data-ord]");
  if (ordBox) {
    var ordBuild = ordBox.querySelector("[data-ord-build]");
    var ordPool = ordBox.querySelector("[data-ord-pool]");
    var ordMsg = ordBox.querySelector("[data-ord-msg]");
    var ordIdx = 0, ordPicked = [], ordDone = false;

    function ordShuffle(a) {
      var b = a.slice();
      for (var k = b.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)); var t = b[k]; b[k] = b[j]; b[j] = t; }
      return b;
    }
    function ordRender() {
      var item = ORD[ordIdx];
      ordBuild.innerHTML = "";
      ordPool.innerHTML = "";
      ordMsg.className = "mrb-ord__msg";
      ordMsg.textContent = "";
      ordDone = false;
      var pool = ordShuffle(item.words.map(function (w, i) { return { w: w, i: i }; }));
      if (item.words.length > 1 && pool.map(function (p) { return p.i; }).join() === item.words.map(function (_, i) { return i; }).join()) {
        pool.push(pool.shift());
      }
      ordPicked = [];
      pool.forEach(function (p) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "mrb-ord__chip";
        b.textContent = p.w;
        b.dataset.i = p.i;
        b.addEventListener("click", function () { ordTake(b); });
        ordPool.appendChild(b);
      });
    }
    function ordTake(btn) {
      if (ordDone || btn.parentNode === ordBuild) return;
      btn.classList.remove("ok", "no");
      ordBuild.appendChild(btn);
      ordPicked.push(+btn.dataset.i);
      if (ordPicked.length === ORD[ordIdx].words.length) ordCheck();
    }
    function ordCheck() {
      ordDone = true;
      var item = ORD[ordIdx];
      var right = ordPicked.join() === item.words.map(function (_, i) { return i; }).join();
      var chips = [].slice.call(ordBuild.children);
      chips.forEach(function (c) { c.classList.add(right ? "ok" : "no"); });
      if (right) {
        ordMsg.className = "mrb-ord__msg ok";
        ordMsg.textContent = "تمام — الترتيب صح. " + item.note;
      } else {
        ordMsg.className = "mrb-ord__msg no";
        ordMsg.textContent = "الترتيب مش مظبوط. الصح: " + item.words.join(" ") + " — " + item.note;
      }
    }
    ordBox.querySelector("[data-ord-reset]").addEventListener("click", function () {
      [].slice.call(ordBuild.children).forEach(function (c) { c.classList.remove("ok", "no"); ordPool.appendChild(c); });
      ordPicked = []; ordDone = false;
      ordMsg.className = "mrb-ord__msg"; ordMsg.textContent = "";
    });
    ordBox.querySelector("[data-ord-next]").addEventListener("click", function () {
      ordIdx = (ordIdx + 1) % ORD.length;
      ordRender();
    });
    ordRender();
  }

  /* ---------- 10) مصرّف الأفعال ---------- */
  var SRF_PRON = ["أنا", "نحن", "أنتَ", "أنتِ", "أنتما", "أنتم", "أنتنَّ", "هو", "هي", "هما", "هم", "هنَّ"];
  var SRF = {
    "كتب": {
      past: ["كَتَبْتُ", "كَتَبْنَا", "كَتَبْتَ", "كَتَبْتِ", "كَتَبْتُمَا", "كَتَبْتُمْ", "كَتَبْتُنَّ", "كَتَبَ", "كَتَبَتْ", "كَتَبَا", "كَتَبُوا", "كَتَبْنَ"],
      pres: ["أَكْتُبُ", "نَكْتُبُ", "تَكْتُبُ", "تَكْتُبِينَ", "تَكْتُبَانِ", "تَكْتُبُونَ", "تَكْتُبْنَ", "يَكْتُبُ", "تَكْتُبُ", "يَكْتُبَانِ", "يَكْتُبُونَ", "يَكْتُبْنَ"],
      imp: ["", "", "اكْتُبْ", "اكْتُبِي", "اكْتُبَا", "اكْتُبُوا", "اكْتُبْنَ", "", "", "", "", ""],
      kind: "فعل صحيح سالم، ماضيه مبني على الفتح"
    },
    "ذهب": {
      past: ["ذَهَبْتُ", "ذَهَبْنَا", "ذَهَبْتَ", "ذَهَبْتِ", "ذَهَبْتُمَا", "ذَهَبْتُمْ", "ذَهَبْتُنَّ", "ذَهَبَ", "ذَهَبَتْ", "ذَهَبَا", "ذَهَبُوا", "ذَهَبْنَ"],
      pres: ["أَذْهَبُ", "نَذْهَبُ", "تَذْهَبُ", "تَذْهَبِينَ", "تَذْهَبَانِ", "تَذْهَبُونَ", "تَذْهَبْنَ", "يَذْهَبُ", "تَذْهَبُ", "يَذْهَبَانِ", "يَذْهَبُونَ", "يَذْهَبْنَ"],
      imp: ["", "", "اذْهَبْ", "اذْهَبِي", "اذْهَبَا", "اذْهَبُوا", "اذْهَبْنَ", "", "", "", "", ""],
      kind: "فعل صحيح سالم، وعينه مفتوحة في الماضي والمضارع"
    },
    "سمع": {
      past: ["سَمِعْتُ", "سَمِعْنَا", "سَمِعْتَ", "سَمِعْتِ", "سَمِعْتُمَا", "سَمِعْتُمْ", "سَمِعْتُنَّ", "سَمِعَ", "سَمِعَتْ", "سَمِعَا", "سَمِعُوا", "سَمِعْنَ"],
      pres: ["أَسْمَعُ", "نَسْمَعُ", "تَسْمَعُ", "تَسْمَعِينَ", "تَسْمَعَانِ", "تَسْمَعُونَ", "تَسْمَعْنَ", "يَسْمَعُ", "تَسْمَعُ", "يَسْمَعَانِ", "يَسْمَعُونَ", "يَسْمَعْنَ"],
      imp: ["", "", "اسْمَعْ", "اسْمَعِي", "اسْمَعَا", "اسْمَعُوا", "اسْمَعْنَ", "", "", "", "", ""],
      kind: "فعل صحيح سالم مكسور العين في الماضي"
    }
  };
  var SRF_TENSE = [
    { k: "past", label: "ماضي", note: "الماضي فعل مبني: الضمة بتظهر في «كتبتُ»، والسكون مع تاء الفاعل، والفتح مع «هو»." },
    { k: "pres", label: "مضارع", note: "المضارع مرفوع ما لم يُسبق بناصب أو جازم: الضمة للواحد، و«ان» للمثنى، و«ون» للجمع، و«ين» للمخاطبة." },
    { k: "imp", label: "أمر", note: "الأمر بيتبناه المخاطب بس، وبيتبني على السكون، وبياخد حرف مدّ: «ا» للمفرد، «ي» للمؤنث، «وا» للجمع، «ن» للنساء." }
  ];
  var srfBox = root.querySelector("[data-srf]");
  if (srfBox) {
    var srfVerbs = srfBox.querySelector("[data-srf-verbs]");
    var srfTense = srfBox.querySelector("[data-srf-tense]");
    var srfRows = srfBox.querySelector("[data-srf-rows]");
    var srfNote = srfBox.querySelector("[data-srf-note]");
    var srfVerb = "كتب", srfT = "pres";

    function srfDraw() {
      var v = SRF[srfVerb];
      var tense = srfT;
      srfRows.innerHTML = "";
      v[tense].forEach(function (form, i) {
        var pro = document.createElement("div");
        pro.className = "mrb-srf__pro";
        pro.textContent = SRF_PRON[i];
        var f = document.createElement("div");
        f.className = "mrb-srf__form" + (form ? "" : " empty");
        f.textContent = form || "—";
        srfRows.appendChild(pro);
        srfRows.appendChild(f);
      });
      var t = SRF_TENSE.filter(function (x) { return x.k === tense; })[0];
      srfNote.textContent = "«" + srfVerb + "» " + v.kind + ". " + t.note;
    }
    Object.keys(SRF).forEach(function (name) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "mrb-pick" + (name === srfVerb ? " on" : "");
      b.textContent = name;
      b.addEventListener("click", function () {
        srfVerb = name;
        [].slice.call(srfVerbs.children).forEach(function (c) { c.classList.toggle("on", c === b); });
        srfDraw();
      });
      srfVerbs.appendChild(b);
    });
    SRF_TENSE.forEach(function (t) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "mrb-pick" + (t.k === srfT ? " on" : "");
      b.textContent = t.label;
      b.addEventListener("click", function () {
        srfT = t.k;
        [].slice.call(srfTense.children).forEach(function (c) { c.classList.toggle("on", c === b); });
        srfDraw();
      });
      srfTense.appendChild(b);
    });
    srfDraw();
  }
})();
