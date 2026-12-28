/* ============================================================
   demo-backend.js — نسخة العرض من منصة بكر
   المنصة دي بتشتغل من غير سيرفر: بيانات تجريبية محلية بنفس شكل
   جداول Supabase، وأربع حسابات دخول جاهزة. أول ما مشروع Supabase
   الحقيقي يتحط في app.js، الملف ده بيسكت خالص والمنصة بترجع للبيانات
   الحقيقية من غير أي تغيير في الكود.
   ============================================================ */
(function () {
  "use strict";
  var DEMO_HOST = "demo.bakr.local";
  var real = window.supabase && window.supabase.createClient;

  var now = Date.now();
  var day = 86400000;
  var iso = function (d) { return new Date(now + d * day).toISOString(); };
  var dateOnly = function (d) { return new Date(now + d * day).toISOString().slice(0, 10); };

  var T = "u-teacher", SEC = "u-secretary", PAR = "u-parent";
  var S = ["u-s1", "u-s2", "u-s3", "u-s4", "u-s5", "u-s6"];
  var G = ["g-1", "g-2", "g-3"];

  var DB = {
    profiles: [
      { id: T, name: "أ. محمود بكر", phone: "01000000001", email: "teacher@bakr.demo", role: "teacher", qr_code: "T-001", created_at: iso(-120) },
      { id: SEC, name: "سارة إبراهيم", phone: "01000000002", email: "secretary@bakr.demo", role: "secretary", qr_code: "S-001", created_at: iso(-90) },
      { id: PAR, name: "أحمد عبد الرحمن", phone: "01000000003", email: "parent@bakr.demo", role: "parent", qr_code: "P-001", created_at: iso(-80) },
      { id: S[0], name: "يوسف عبد الرحمن", phone: "01011111111", email: "student@bakr.demo", role: "student", qr_code: "ST-001", created_at: iso(-70) },
      { id: S[1], name: "مريم سيد", phone: "01011111112", email: "maryam@bakr.demo", role: "student", qr_code: "ST-002", created_at: iso(-66) },
      { id: S[2], name: "عمر خالد", phone: "01011111113", email: "omar@bakr.demo", role: "student", qr_code: "ST-003", created_at: iso(-60) },
      { id: S[3], name: "حبيبة مصطفى", phone: "01011111114", email: "habiba@bakr.demo", role: "student", qr_code: "ST-004", created_at: iso(-55) },
      { id: S[4], name: "زياد فتحي", phone: "01011111115", email: "ziad@bakr.demo", role: "student", qr_code: "ST-005", created_at: iso(-40) },
      { id: S[5], name: "نور الدين", phone: "01011111116", email: "nour@bakr.demo", role: "student", qr_code: "ST-006", created_at: iso(-30) }
    ],
    groups: [
      { id: G[0], name: "تالتة ثانوي — السبت", grade: "تالتة ثانوي", price: 450, schedule: "السبت 4:00 م", teacher_id: T, capacity: 20, created_at: iso(-60) },
      { id: G[1], name: "تانية ثانوي — الثلاثاء", grade: "تانية ثانوي", price: 400, schedule: "الثلاثاء 6:00 م", teacher_id: T, capacity: 18, created_at: iso(-50) },
      { id: G[2], name: "أولى ثانوي — الجمعة", grade: "أولى ثانوي", price: 350, schedule: "الجمعة 11:00 ص", teacher_id: T, capacity: 22, created_at: iso(-40) }
    ],
    enrollments: [
      { id: "e1", student_id: S[0], group_id: G[0], created_at: iso(-60) },
      { id: "e2", student_id: S[1], group_id: G[0], created_at: iso(-58) },
      { id: "e3", student_id: S[2], group_id: G[1], created_at: iso(-50) },
      { id: "e4", student_id: S[3], group_id: G[1], created_at: iso(-48) },
      { id: "e5", student_id: S[4], group_id: G[2], created_at: iso(-30) },
      { id: "e6", student_id: S[5], group_id: G[0], created_at: iso(-20) }
    ],
    sessions: [
      { id: "s1", group_id: G[0], date: dateOnly(-14), topic: "الجملة الاسمية: المبتدأ والخبر", created_at: iso(-14) },
      { id: "s2", group_id: G[0], date: dateOnly(-7), topic: "كان وأخواتها", created_at: iso(-7) },
      { id: "s3", group_id: G[0], date: dateOnly(2), topic: "البلاغة: التشبيه والاستعارة", created_at: iso(1) },
      { id: "s4", group_id: G[1], date: dateOnly(-10), topic: "الأدب: مدرسة الإحياء", created_at: iso(-10) },
      { id: "s5", group_id: G[1], date: dateOnly(3), topic: "القراءة: فنون النثر", created_at: iso(2) },
      { id: "s6", group_id: G[2], date: dateOnly(5), topic: "التعبير: كتابة المقال", created_at: iso(4) }
    ],
    attendance: [
      { id: "a1", session_id: "s1", student_id: S[0], status: "present", marked_by: T, created_at: iso(-14) },
      { id: "a2", session_id: "s1", student_id: S[1], status: "present", marked_by: T, created_at: iso(-14) },
      { id: "a3", session_id: "s2", student_id: S[0], status: "present", marked_by: T, created_at: iso(-7) },
      { id: "a4", session_id: "s2", student_id: S[1], status: "present", marked_by: T, created_at: iso(-7) }
    ],
    materials: [
      { id: "m1", group_id: G[0], title: "ملزمة الجملة الاسمية", file_url: "#", visible_to_students: true, uploaded_by: T, created_at: iso(-14) },
      { id: "m2", group_id: G[0], title: "ملزمة كان وأخواتها", file_url: "#", visible_to_students: true, uploaded_by: T, created_at: iso(-7) },
      { id: "m3", group_id: G[1], title: "مذكرة البلاغة — التشبيه", file_url: "#", visible_to_students: true, uploaded_by: T, created_at: iso(-10) }
    ],
    grades: [
      { id: "gr1", student_id: S[0], group_id: G[0], title: "كويز النحو", score: 18, total: 20, created_by: T, created_at: iso(-12) },
      { id: "gr2", student_id: S[0], group_id: G[0], title: "امتحان البلاغة", score: 44, total: 50, created_by: T, created_at: iso(-25) },
      { id: "gr3", student_id: S[1], group_id: G[0], title: "كويز النحو", score: 20, total: 20, created_by: T, created_at: iso(-12) },
      { id: "gr4", student_id: S[2], group_id: G[1], title: "كويز الأدب", score: 15, total: 20, created_by: T, created_at: iso(-9) }
    ],
    payments: [
      { id: "p1", student_id: S[0], group_id: G[0], amount: 450, paid_at: dateOnly(-30), status: "paid", recorded_by: SEC, created_at: iso(-30) },
      { id: "p2", student_id: S[1], group_id: G[0], amount: 450, paid_at: dateOnly(-28), status: "paid", recorded_by: SEC, created_at: iso(-28) },
      { id: "p3", student_id: S[2], group_id: G[1], amount: 400, paid_at: dateOnly(-20), status: "paid", recorded_by: SEC, created_at: iso(-20) },
      { id: "p4", student_id: S[0], group_id: G[0], amount: 450, paid_at: dateOnly(-60), status: "paid", recorded_by: SEC, created_at: iso(-60) },
      { id: "p5", student_id: S[0], group_id: G[0], amount: 450, paid_at: dateOnly(-1), status: "paid", recorded_by: SEC, created_at: iso(-1) }
    ],
    student_points: [
      { id: "pt1", student_id: S[0], xp: 40, reason: "حضور 4 حصص ورا بعض", awarded_by: T, created_at: iso(-5) },
      { id: "pt2", student_id: S[1], xp: 55, reason: "أعلى درجة في كويز النحو", awarded_by: T, created_at: iso(-12) }
    ],
    parent_students: [{ id: "ps1", parent_id: PAR, student_id: S[0], relation: "الأب", created_at: iso(-70) }],
    site_content: [
      { key: "hero-note", value: "الحصص بتبدأ السبت — الأماكن محدودة." },
      { key: "prices-note", value: "مش لاقي مجموعتك؟ اعمل حسابك واختار «بدون مجموعة»، ونتواصل معاك." },
      { key: "payment-note", value: "الدفع في المركز أو تحويل على المحفظة." }
    ],
    settings: [{ key: "currency", value: "ج" }],
    announcements: [{ id: "an1", title: "بداية الترم الثاني", body: "أول حصة السبت القادم 4:00 م.", kind: "عام", published: true, pinned: true, created_at: iso(-3) }],
    exams: [{ id: "ex1", group_id: G[0], title: "امتحان النحو الشامل", total: 30, exam_date: dateOnly(6), published: true, created_at: iso(-2) }],
    questions: [], audit_log: [], staff_shifts: [], staff_targets: [], exam_scores: []
  };

  var ACCOUNTS = {
    "teacher@bakr.demo": T, "secretary@bakr.demo": SEC, "parent@bakr.demo": PAR, "student@bakr.demo": S[0]
  };
  var PASS = "demo1234";

  function sessionFor(id) {
    var p = DB.profiles.find(function (x) { return x.id === id; }) || DB.profiles[3];
    return {
      access_token: "demo-token", token_type: "bearer", expires_in: 3600,
      user: { id: p.id, email: p.email, user_metadata: { name: p.name, role: p.role }, aud: "authenticated" }
    };
  }
  var ROLE_DEFAULT = { student: S[0], teacher: T, secretary: SEC, parent: PAR };
  function readUser() {
    var u = null;
    try { u = JSON.parse(localStorage.getItem("bakr-demo-user") || "null"); } catch (e) { u = null; }
    if (!u && window.BAKR_DEMO_AS && ROLE_DEFAULT[window.BAKR_DEMO_AS]) {
      u = DB.profiles.find(function (x) { return x.id === ROLE_DEFAULT[window.BAKR_DEMO_AS]; }) || null;
    }
    return u;
  }
  function writeUser(u) {
    try { u ? localStorage.setItem("bakr-demo-user", JSON.stringify(u)) : localStorage.removeItem("bakr-demo-user"); } catch (e) {}
  }

  /* ---------- query builder ---------- */
  function Q(table) {
    this.table = table; this.op = "select"; this.filters = []; this._order = null;
    this._limit = null; this._single = false; this._maybe = false; this.payload = null; this.cols = "*";
  }
  Q.prototype.select = function (cols) { this.cols = cols || "*"; if (this.op === "select") return this; return this; };
  Q.prototype.eq = function (c, v) { this.filters.push([c, "eq", v]); return this; };
  Q.prototype.neq = function (c, v) { this.filters.push([c, "neq", v]); return this; };
  Q.prototype.in = function (c, v) { this.filters.push([c, "in", v]); return this; };
  Q.prototype.gte = function (c, v) { this.filters.push([c, "gte", v]); return this; };
  Q.prototype.lte = function (c, v) { this.filters.push([c, "lte", v]); return this; };
  Q.prototype.gt = function (c, v) { this.filters.push([c, "gt", v]); return this; };
  Q.prototype.lt = function (c, v) { this.filters.push([c, "lt", v]); return this; };
  Q.prototype.match = function (o) { Object.keys(o || {}).forEach(function (k) { this.filters.push([k, "eq", o[k]]); }, this); return this; };
  Q.prototype.order = function (c, o) { this._order = [c, !(o && o.ascending === false)]; return this; };
  Q.prototype.limit = function (n) { this._limit = n; return this; };
  Q.prototype.range = function (a, b) { this._limit = b - a + 1; return this; };
  Q.prototype.single = function () { this._single = true; return this; };
  Q.prototype.maybeSingle = function () { this._maybe = true; return this; };
  Q.prototype.insert = function (rows) { this.op = "insert"; this.payload = rows; return this; };
  Q.prototype.update = function (row) { this.op = "update"; this.payload = row; return this; };
  Q.prototype.upsert = function (rows) { this.op = "upsert"; this.payload = rows; return this; };
  Q.prototype["delete"] = function () { this.op = "delete"; return this; };

  function matchRow(row, f) {
    var c = f[0], op = f[1], v = f[2];
    var val = row[c];
    if (op === "eq") return String(val) === String(v);
    if (op === "neq") return String(val) !== String(v);
    if (op === "in") return (v || []).map(String).indexOf(String(val)) !== -1;
    if (op === "gte") return val >= v;
    if (op === "lte") return val <= v;
    if (op === "gt") return val > v;
    if (op === "lt") return val < v;
    return true;
  }
  function join(table, rows) {
    if (table === "enrollments") {
      rows.forEach(function (r) {
        var g = DB.groups.find(function (x) { return x.id === r.group_id; });
        if (g) r.groups = { id: g.id, name: g.name, grade: g.grade, schedule: g.schedule, price: g.price };
      });
    }
    if (table === "attendance") {
      rows.forEach(function (r) {
        var s = DB.sessions.find(function (x) { return x.id === r.session_id; });
        if (s) r.sessions = { date: s.date, topic: s.topic };
      });
    }
    return rows;
  }
  function filt(rows, filters) {
    return rows.filter(function (r) { return filters.every(function (f) { return matchRow(r, f); }); });
  }
  Q.prototype.run = function () {
    var t = this.table;
    var pre = null;
    if (t === "student_leaderboard") {
      return { data: [{ name: "مريم سيد", xp: 95, rank: 1 }, { name: "يوسف عبد الرحمن", xp: 80, rank: 2 }, { name: "حبيبة مصطفى", xp: 65, rank: 3 }], error: null };
    }
    if (t === "group_stats") {
      pre = DB.groups.map(function (g) {
        var n = DB.enrollments.filter(function (e) { return e.group_id === g.id; }).length;
        var last = DB.sessions.filter(function (s) { return s.group_id === g.id; }).sort(function (a, b) { return a.date < b.date ? 1 : -1; })[0];
        return { group_id: g.id, capacity: g.capacity || 20, students: n, last_session: last ? last.date : null };
      });
    }
    if (t === "student_balances") {
      pre = DB.profiles.filter(function (p) { return p.role === "student"; }).map(function (p) {
        var paid = DB.payments.filter(function (x) { return x.student_id === p.id && x.status === "paid"; }).reduce(function (a, b) { return a + Number(b.amount); }, 0);
        var enr = DB.enrollments.find(function (e) { return e.student_id === p.id; });
        var g = enr ? DB.groups.find(function (x) { return x.id === enr.group_id; }) : null;
        var price = g ? Number(g.price) : 0;
        var due = price * 3;
        return { student_id: p.id, price: price, due_total: due, paid_total: paid, balance: due - paid, due_date: dateOnly(7) };
      });
    }
    var rows = pre || (DB[t] || []).slice();
    if (this.op === "select") {
      var self = this;
      rows = rows.filter(function (r) { return self.filters.every(function (f) { return matchRow(r, f); }); });
      rows = join(t, rows);
      if (this._order) {
        var c = this._order[0], asc = this._order[1];
        rows.sort(function (a, b) {
          var x = a[c], y = b[c];
          if (x === y) return 0;
          return (x > y ? 1 : -1) * (asc ? 1 : -1);
        });
      }
      if (this._limit) rows = rows.slice(0, this._limit);
      if (this._single || this._maybe) {
        if (!rows.length) {
          return this._maybe ? { data: null, error: null } : { data: null, error: { message: "No rows found" } };
        }
        return { data: rows[0], error: null };
      }
      return { data: rows, error: null };
    }
    if (this.op === "insert" || this.op === "upsert") {
      var list = Array.isArray(this.payload) ? this.payload : [this.payload];
      var added = list.map(function (r) {
        var row = Object.assign({ id: "x" + Math.random().toString(36).slice(2, 9), created_at: new Date().toISOString() }, r);
        DB[t] = DB[t] || []; DB[t].push(row); return row;
      });
      return { data: added, error: null };
    }
    if (this.op === "update") {
      var self2 = this;
      var changed = [];
      (DB[t] || []).forEach(function (r) {
        if (self2.filters.every(function (f) { return matchRow(r, f); })) { Object.assign(r, self2.payload); changed.push(r); }
      });
      return { data: changed, error: null };
    }
    if (this.op === "delete") {
      var self3 = this;
      DB[t] = (DB[t] || []).filter(function (r) { return !self3.filters.every(function (f) { return matchRow(r, f); }); });
      return { data: [], error: null };
    }
    return { data: [], error: null };
  };
  Q.prototype.then = function (ok, bad) { return Promise.resolve().then(this.run.bind(this)).then(ok, bad); };
  Q.prototype.catch = function (bad) { return this.then(null, bad); };

  function rpc(name, args) {
    args = args || {};
    var data = null;
    if (name === "ensure_profile") {
      data = DB.profiles.find(function (p) { return p.id === (readUser() || {}).id; }) || null;
    } else if (name === "enroll_self_in_group") {
      data = { ok: true };
    } else if (name === "get_leaderboard") {
      data = [{ name: "مريم سيد", xp: 95, rank: 1 }, { name: "يوسف عبد الرحمن", xp: 80, rank: 2 }, { name: "حبيبة مصطفى", xp: 65, rank: 3 }].slice(0, args.p_limit || 5);
    } else if (name === "staff_month_stats") {
      data = { days: 18, hours: 96, bonus: 450 };
    } else if (name === "create_student" || name === "create_staff") {
      data = { id: "x" + Math.random().toString(36).slice(2, 9) };
    } else if (name === "link_parent" || name === "remove_user" || name === "set_user_role" || name === "reset_user_password") {
      data = { ok: true };
    }
    return Promise.resolve({ data: data, error: null });
  }

  function client() {
    var listeners = [];
    return {
      from: function (t) { return new Q(t); },
      rpc: rpc,
      auth: {
        getSession: function () { var u = readUser(); return Promise.resolve({ data: { session: u ? sessionFor(u.id) : null }, error: null }); },
        getUser: function () { var u = readUser(); return Promise.resolve({ data: { user: u ? sessionFor(u.id).user : null }, error: null }); },
        signInWithPassword: function (c) {
          var id = ACCOUNTS[(c.email || "").toLowerCase().trim()];
          if (!id || c.password !== PASS) return Promise.resolve({ data: null, error: { message: "بيانات الدخول مش صح — في النسخة التجريبية استخدم demo1234." } });
          var p = DB.profiles.find(function (x) { return x.id === id; });
          writeUser(p);
          listeners.forEach(function (f) { try { f("SIGNED_IN", sessionFor(id)); } catch (e) {} });
          return Promise.resolve({ data: { user: sessionFor(id).user, session: sessionFor(id) }, error: null });
        },
        signUp: function (c) {
          var p = { id: "u-" + Math.random().toString(36).slice(2, 8), name: (c.options && c.options.data && c.options.data.name) || "طالب جديد", email: c.email, role: "student", phone: (c.options && c.options.data && c.options.data.phone) || "", created_at: new Date().toISOString() };
          DB.profiles.push(p); writeUser(p);
          return Promise.resolve({ data: { user: sessionFor(p.id).user, session: sessionFor(p.id) }, error: null });
        },
        signOut: function () { writeUser(null); listeners.forEach(function (f) { try { f("SIGNED_OUT", null); } catch (e) {} }); return Promise.resolve({ error: null }); },
        resetPasswordForEmail: function () { return Promise.resolve({ data: {}, error: null }); },
        updateUser: function () { return Promise.resolve({ data: {}, error: null }); },
        onAuthStateChange: function (fn) { listeners.push(fn); return { data: { subscription: { unsubscribe: function () {} } } }; }
      },
      storage: {
        from: function () { return {
          upload: function () { return Promise.resolve({ data: { path: "demo" }, error: null }); },
          getPublicUrl: function () { return { data: { publicUrl: "#" } }; },
          remove: function () { return Promise.resolve({ data: [], error: null }); }
        }; }
      },
      channel: function () { return { on: function () { return this; }, subscribe: function () { return this; }, unsubscribe: function () {} }; },
      removeChannel: function () {}
    };
  }

  window.supabase = window.supabase || {};
  window.supabase.createClient = function (url, key) {
    if (String(url).indexOf(DEMO_HOST) !== -1) return client();
    return real ? real(url, key) : null;
  };
  window.BAKR_DEMO = { accounts: Object.keys(ACCOUNTS), password: PASS };
})();
