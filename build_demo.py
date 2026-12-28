import html as H

def esc(s):
    return H.escape(s, quote=False)

def metrics(items):
    if not items:
        return ""
    out = ['<div class="metric-grid">']
    for label, value, small in items:
        out.append(f'<article class="metric-card"><span>{esc(label)}</span><strong>{esc(value)}</strong><small>{esc(small)}</small></article>')
    out.append('</div>')
    return "\n        ".join(out)

def table(title, head, rows):
    out = [f'<div class="panel"><h2>{esc(title)}</h2><table>']
    out.append('<tr>' + ''.join(f'<th>{esc(h)}</th>' for h in head) + '</tr>')
    for r in rows:
        cells = []
        for c in r:
            if isinstance(c, tuple) and c[0] == 'pill':
                cells.append(f'<td><span class="pill pill--{c[1]}">{esc(c[2])}</span></td>')
            else:
                cells.append(f'<td>{esc(c)}</td>')
        out.append('<tr>' + ''.join(cells) + '</tr>')
    out.append('</table></div>')
    return "\n        ".join(out)

def lst(title, rows):
    out = [f'<div class="panel"><h2>{esc(title)}</h2><ul class="demo-list">']
    for a, b in rows:
        out.append(f'<li><b>{esc(a)}</b><span>{esc(b)}</span></li>')
    out.append('</ul></div>')
    return "\n        ".join(out)

def view(key, on, blocks):
    cls = "demo-view on" if on else "demo-view"
    return f'<section class="{cls}" data-view="{key}">\n        ' + "\n        ".join(blocks) + '\n      </section>'

P = lambda kind, txt: ('pill', kind, txt)

ROLES = [
    dict(
        key='student', title='واجهة الطالب', user='يوسف ع.',
        nav=[('st-dash', 'لوحة التحكم'), ('st-lessons', 'الحصص'), ('st-grades', 'الدرجات'), ('st-files', 'الملازم'), ('st-pay', 'المدفوعات')],
        views=[
            ('st-dash', True, [
                metrics([('المجموعة', 'تالتة ثانوي', 'اللغة العربية — السبت 4:00 م'),
                         ('نسبة الحضور', '92%', '11 من 12 حصة'),
                         ('آخر درجة', '18 من 20', 'كويز النحو'),
                         ('الاشتراك', 'مدفوع', 'شهر ديسمبر')]),
                lst('الحصص القادمة', [('السبت 4:00 م', 'الأدب — القاعة 2'), ('الثلاثاء 6:00 م', 'القراءة — أونلاين')]),
                table('الدرجات', ['التقييم', 'الدرجة', 'التاريخ'],
                      [['كويز النحو', '18 من 20', '12 ديسمبر'],
                       ['امتحان الفصل الأول', '44 من 50', '28 نوفمبر'],
                       ['كويز البلاغة', '17 من 20', '14 نوفمبر']]),
            ]),
            ('st-lessons', False, [
                metrics([('حصص الشهر', '4', 'ديسمبر'), ('حضرت', '3', 'من 4'), ('الغياب', '1', 'البلاغة')]),
                table('حصص الشهر', ['الحصة', 'التاريخ', 'الحالة'],
                      [['الأدب', '20 ديسمبر', P('ok', 'حضر')],
                       ['النحو', '13 ديسمبر', P('ok', 'حضر')],
                       ['البلاغة', '6 ديسمبر', P('no', 'غاب')],
                       ['القراءة', '27 ديسمبر', P('ok', 'قادمة')]]),
                lst('المواعيد الثابتة', [('السبت', 'القاعة 2 — 4:00 م'), ('الثلاثاء', 'أونلاين — 6:00 م')]),
            ]),
            ('st-grades', False, [
                metrics([('أعلى درجة', '44 من 50', 'الفصل الأول'), ('المتوسط', '88%', 'آخر 3 تقييمات')]),
                table('كل الدرجات', ['التقييم', 'الدرجة', 'التاريخ'],
                      [['كويز النحو', '18 من 20', '12 ديسمبر'],
                       ['امتحان الفصل الأول', '44 من 50', '28 نوفمبر'],
                       ['كويز البلاغة', '17 من 20', '14 نوفمبر'],
                       ['كويز الأدب', '19 من 20', '31 أكتوبر']]),
            ]),
            ('st-files', False, [
                table('الملازم', ['الملف', 'النوع', 'الحجم'],
                      [['ملزمة الأدب', 'PDF', '2.4 ميجا'],
                       ['ملزمة النحو', 'PDF', '1.8 ميجا'],
                       ['ملزمة البلاغة', 'PDF', '2.1 ميجا'],
                       ['مراجعة نهائية — لغة عربية', 'PDF', '3.6 ميجا']]),
            ]),
            ('st-pay', False, [
                metrics([('إجمالي مدفوع', '1,350 ج', '3 شهور'), ('الحالة', 'مسدد', 'ديسمبر')]),
                table('المدفوعات', ['الشهر', 'المبلغ', 'الحالة'],
                      [['ديسمبر', '450 ج', P('ok', 'مدفوع')],
                       ['نوفمبر', '450 ج', P('ok', 'مدفوع')],
                       ['أكتوبر', '450 ج', P('ok', 'مدفوع')]]),
            ]),
        ],
    ),
    dict(
        key='teacher', title='واجهة المدرس', user='أ. محمد',
        nav=[('t-dash', 'لوحة التحكم'), ('t-students', 'الطلاب'), ('t-groups', 'المجموعات'), ('t-att', 'الحضور'), ('t-exams', 'الامتحانات'), ('t-pay', 'المدفوعات')],
        views=[
            ('t-dash', True, [
                metrics([('الطلاب', '38', '4 مجموعات'), ('حضور النهاردة', '31', 'من 34 متوقع'),
                         ('تحصيل الشهر', '12,400 ج', 'من 15,200'), ('امتحانات منشورة', '3', 'آخرها النحو')]),
                table('الطلاب المسجلين', ['الطالب', 'المجموعة', 'الحضور', 'الحالة'],
                      [['يوسف عبد الرحمن', 'تالتة ثانوي', '92%', P('ok', 'مدفوع')],
                       ['مريم سيد', 'تانية إعدادي', '88%', P('ok', 'مدفوع')],
                       ['أحمد طارق', 'أولى ثانوي', '76%', P('no', 'متأخر')],
                       ['نور الهدى', 'تالتة إعدادي', '95%', P('ok', 'مدفوع')]]),
                table('المجموعات', ['المجموعة', 'المواعيد', 'السعر', 'الطلاب'],
                      [['أولى ثانوي — العلوم المتكاملة', 'الأحد 5:00 م', '350 ج', '11'],
                       ['تالتة ثانوي — اللغة العربية', 'السبت 4:00 م', '450 ج', '14'],
                       ['تانية إعدادي — العلوم', 'الثلاثاء 4:00 م', '300 ج', '7']]),
            ]),
            ('t-students', False, [
                metrics([('إجمالي الطلاب', '38', '4 مجموعات'), ('متأخرين', '5', 'مصاريف'), ('جدد الشهر', '4', 'ديسمبر')]),
                table('كل الطلاب', ['الطالب', 'المجموعة', 'الحضور', 'الحالة'],
                      [['يوسف عبد الرحمن', 'تالتة ثانوي', '92%', P('ok', 'مدفوع')],
                       ['مريم سيد', 'تانية إعدادي', '88%', P('ok', 'مدفوع')],
                       ['أحمد طارق', 'أولى ثانوي', '76%', P('no', 'متأخر')],
                       ['نور الهدى', 'تالتة إعدادي', '95%', P('ok', 'مدفوع')],
                       ['سلمى محمود', 'تالتة ثانوي', '90%', P('ok', 'مدفوع')],
                       ['كريم عادل', 'أولى ثانوي', '81%', P('no', 'متأخر')]]),
            ]),
            ('t-groups', False, [
                metrics([('المجموعات', '4', 'شغالة'), ('أكبر مجموعة', '14', 'تالتة ثانوي'), ('أقل مجموعة', '7', 'تانية إعدادي')]),
                table('المجموعات', ['المجموعة', 'المواعيد', 'السعر', 'الطلاب'],
                      [['أولى ثانوي — العلوم المتكاملة', 'الأحد 5:00 م', '350 ج', '11'],
                       ['تالتة ثانوي — اللغة العربية', 'السبت 4:00 م', '450 ج', '14'],
                       ['تانية إعدادي — العلوم', 'الثلاثاء 4:00 م', '300 ج', '7'],
                       ['تالتة إعدادي — العلوم', 'الأربعاء 4:00 م', '300 ج', '6']]),
            ]),
            ('t-att', False, [
                metrics([('حضور النهاردة', '31', 'من 34'), ('غياب', '3', 'متسجل'), ('المجموعة', 'تالتة ثانوي', 'السبت')]),
                table('حضور آخر حصة', ['الطالب', 'المجموعة', 'الحالة'],
                      [['يوسف عبد الرحمن', 'تالتة ثانوي', P('ok', 'حضر')],
                       ['سلمى محمود', 'تالتة ثانوي', P('ok', 'حضر')],
                       ['كريم عادل', 'أولى ثانوي', P('no', 'غاب')],
                       ['مريم سيد', 'تانية إعدادي', P('ok', 'حضر')]]),
            ]),
            ('t-exams', False, [
                metrics([('منشورة', '3', 'امتحانات'), ('أعلى درجة', '48 من 50', 'الفصل الأول')]),
                table('الامتحانات', ['الامتحان', 'المجموعة', 'التاريخ', 'الحالة'],
                      [['كويز النحو', 'تالتة ثانوي', '12 ديسمبر', P('ok', 'منشور')],
                       ['امتحان الفصل الأول', 'تالتة ثانوي', '28 نوفمبر', P('ok', 'منشور')],
                       ['كويز البلاغة', 'تانية إعدادي', '14 نوفمبر', P('ok', 'منشور')],
                       ['امتحان الأدب', 'تالتة ثانوي', '2 يناير', P('no', 'مسودة')]]),
            ]),
            ('t-pay', False, [
                metrics([('تحصيل الشهر', '12,400 ج', 'من 15,200'), ('متأخرات', '2,800 ج', '5 طلاب')]),
                table('مدفوعات الطلاب', ['الطالب', 'المبلغ', 'الشهر', 'الحالة'],
                      [['يوسف عبد الرحمن', '450 ج', 'ديسمبر', P('ok', 'مدفوع')],
                       ['مريم سيد', '300 ج', 'ديسمبر', P('ok', 'مدفوع')],
                       ['أحمد طارق', '350 ج', 'ديسمبر', P('no', 'متأخر')],
                       ['نور الهدى', '300 ج', 'ديسمبر', P('ok', 'مدفوع')]]),
            ]),
        ],
    ),
    dict(
        key='parent', title='واجهة ولي الأمر', user='ولي أمر يوسف',
        nav=[('p-dash', 'متابعة الابن'), ('p-att', 'الحضور'), ('p-grades', 'الدرجات'), ('p-pay', 'المدفوعات')],
        views=[
            ('p-dash', True, [
                metrics([('الطالب', 'يوسف عبد الرحمن', 'تالتة ثانوي'), ('نسبة الحضور', '92%', '11 من 12'),
                         ('آخر درجة', '18 من 20', 'كويز النحو'), ('المدفوعات', 'مسدد', 'ديسمبر')]),
                table('سجل الحضور', ['الحصة', 'التاريخ', 'الحالة'],
                      [['الأدب', '20 ديسمبر', P('ok', 'حضر')],
                       ['النحو', '13 ديسمبر', P('ok', 'حضر')],
                       ['البلاغة', '6 ديسمبر', P('no', 'غاب')]]),
            ]),
            ('p-att', False, [
                metrics([('حضر', '11', 'حصة'), ('غاب', '1', 'حصة')]),
                table('الحضور', ['الحصة', 'التاريخ', 'الحالة'],
                      [['الأدب', '20 ديسمبر', P('ok', 'حضر')],
                       ['النحو', '13 ديسمبر', P('ok', 'حضر')],
                       ['البلاغة', '6 ديسمبر', P('no', 'غاب')],
                       ['القراءة', '27 ديسمبر', P('ok', 'قادمة')]]),
            ]),
            ('p-grades', False, [
                metrics([('آخر درجة', '18 من 20', 'كويز النحو'), ('المتوسط', '88%', 'آخر 3 تقييمات')]),
                table('الدرجات', ['التقييم', 'الدرجة', 'التاريخ'],
                      [['كويز النحو', '18 من 20', '12 ديسمبر'],
                       ['امتحان الفصل الأول', '44 من 50', '28 نوفمبر'],
                       ['كويز البلاغة', '17 من 20', '14 نوفمبر']]),
            ]),
            ('p-pay', False, [
                metrics([('إجمالي مدفوع', '1,350 ج', '3 شهور'), ('الحالة', 'مسدد', 'ديسمبر')]),
                table('المدفوعات', ['الشهر', 'المبلغ', 'الحالة'],
                      [['ديسمبر', '450 ج', P('ok', 'مدفوع')],
                       ['نوفمبر', '450 ج', P('ok', 'مدفوع')],
                       ['أكتوبر', '450 ج', P('ok', 'مدفوع')]]),
            ]),
        ],
    ),
    dict(
        key='secretary', title='واجهة السكرتارية', user='السكرتارية',
        nav=[('s-reg', 'التسجيل'), ('s-att', 'الحضور'), ('s-pay', 'المدفوعات'), ('s-follow', 'المتابعات')],
        views=[
            ('s-reg', True, [
                metrics([('تسجيلات الشهر', '9', 'هدف 20'), ('تحصيل النهاردة', '2,300 ج', '5 دفعات'),
                         ('حضور', 'مسجل', '9:02 ص'), ('متابعات مفتوحة', '3', 'أولياء أمور')]),
                table('أحدث التسجيلات', ['الطالب', 'المجموعة', 'الهاتف', 'الحالة'],
                      [['سلمى محمود', 'تالتة ثانوي', '0100 000 0000', P('ok', 'مستجد')],
                       ['كريم عادل', 'أولى ثانوي', '0100 000 0001', P('ok', 'مستجد')],
                       ['هدى سامي', 'تانية إعدادي', '0100 000 0002', P('no', 'ناقص بيانات')]]),
            ]),
            ('s-att', False, [
                metrics([('حضور النهاردة', '31', 'من 34'), ('المجموعة', 'تالتة ثانوي', 'السبت')]),
                table('تسجيل الحضور', ['الطالب', 'المجموعة', 'الحالة'],
                      [['يوسف عبد الرحمن', 'تالتة ثانوي', P('ok', 'حضر')],
                       ['سلمى محمود', 'تالتة ثانوي', P('ok', 'حضر')],
                       ['كريم عادل', 'أولى ثانوي', P('no', 'غاب')]]),
            ]),
            ('s-pay', False, [
                metrics([('تحصيل النهاردة', '2,300 ج', '5 دفعات'), ('متأخرات', '2,800 ج', '5 طلاب')]),
                table('آخر الدفعات', ['الطالب', 'المبلغ', 'المجموعة', 'الحالة'],
                      [['مريم سيد', '300 ج', 'تانية إعدادي', P('ok', 'مدفوع')],
                       ['أحمد طارق', '350 ج', 'أولى ثانوي', P('no', 'غير مدفوع')],
                       ['نور الهدى', '300 ج', 'تالتة إعدادي', P('ok', 'مدفوع')],
                       ['سلمى محمود', '450 ج', 'تالتة ثانوي', P('ok', 'مدفوع')]]),
            ]),
            ('s-follow', False, [
                metrics([('متابعات مفتوحة', '3', 'أولياء أمور'), ('اتقفلت الشهر', '7', 'متابعة')]),
                table('متابعات أولياء الأمور', ['ولي الأمر', 'الطالب', 'آخر تواصل', 'الحالة'],
                      [['والد أحمد طارق', 'أحمد طارق', '26 ديسمبر', P('no', 'مفتوح')],
                       ['والدة هدى سامي', 'هدى سامي', '24 ديسمبر', P('no', 'مفتوح')],
                       ['والد مريم سيد', 'مريم سيد', '20 ديسمبر', P('ok', 'اتقفل')]]),
            ]),
        ],
    ),
]

CSS = """  body.demo-page{background:#F1F3E6;margin:0;font-family:'Cairo',sans-serif;color:#141A0E}
  .demo-bar{background:#1C2413;color:#E7EDB6;font-size:12px;font-weight:700;padding:9px 14px;display:flex;gap:10px;align-items:center;flex-wrap:wrap}
  .demo-bar b{background:#C6D122;color:#1C2413;border-radius:8px;padding:3px 9px;font-size:11.5px}
  .demo-bar span{flex:1 1 180px;line-height:1.6}
  .demo-bar a{background:#E7EDB6;color:#1C2413;border-radius:9px;padding:5px 12px;font-weight:900;font-size:11.5px;text-decoration:none;white-space:nowrap}
  .demo-head{background:#fff;border-bottom:1px solid #E7EDB6;padding:12px 15px;display:flex;align-items:center;justify-content:space-between;gap:10px}
  .demo-head .brand{display:flex;align-items:center;gap:9px;font-weight:900;color:#1C2413;font-size:14px}
  .demo-head img{width:36px;height:36px;border-radius:50%;object-fit:cover}
  .demo-head small{display:block;font-size:10px;font-weight:600;color:#5F6D4E}
  .demo-wrap{width:min(980px,calc(100% - 20px));margin:0 auto;padding:12px 0 44px}

  .demo-jump{position:sticky;top:0;z-index:20;display:flex;gap:6px;overflow-x:auto;padding:9px 0;margin:0 0 12px;background:linear-gradient(180deg,#F1F3E6 74%,rgba(241,243,230,0));scrollbar-width:none}
  .demo-jump a{border:1px solid #CFD9B4;background:#fff;color:#1C2413;border-radius:11px;padding:7px 12px;font-size:12px;font-weight:800;white-space:nowrap;text-decoration:none}
  .demo-jump a:active{background:#C6D122;border-color:#C6D122}

  .demo-screen{background:#fff;border:1px solid #D9DFC6;border-radius:18px;overflow:hidden;margin:0 0 16px;box-shadow:0 20px 34px -30px rgba(28,36,19,.9);scroll-margin-top:64px}
  .demo-screen__bar{display:flex;align-items:center;gap:8px;background:#1C2413;color:#E7EDB6;padding:8px 12px}
  .demo-screen__bar b{font-size:12.5px;font-weight:900}
  .demo-screen__bar .ro{margin-inline-start:auto;background:rgba(231,237,182,.16);border:1px solid rgba(231,237,182,.35);border-radius:999px;padding:2px 9px;font-size:10px;font-weight:800}
  .demo-screen__dots{display:flex;gap:4px}
  .demo-screen__dots i{width:7px;height:7px;border-radius:50%;background:rgba(231,237,182,.45);display:block}

  .demo-app{background:#F7F8EF}
  .demo-app__top{display:flex;align-items:center;gap:10px;background:#fff;border-bottom:1px solid #E7EDB6;padding:9px 11px}
  .demo-app__brand{display:flex;align-items:center;gap:7px;font-weight:900;font-size:12px;color:#1C2413;white-space:nowrap}
  .demo-app__brand img{width:24px;height:24px;border-radius:50%;object-fit:cover}
  .demo-app__nav{display:flex;gap:5px;overflow-x:auto;flex:1 1 auto;scrollbar-width:none}
  .demo-app__nav button{font:inherit;font-size:10.5px;font-weight:800;color:#5F6D4E;background:none;border:1px solid transparent;padding:5px 9px;border-radius:8px;white-space:nowrap;cursor:pointer}
  .demo-app__nav button.on{background:#E7EDB6;color:#1C2413}
  .demo-app__nav button:active{background:#DDE7A4}
  .demo-app__user{font-size:10.5px;font-weight:800;color:#33501F;background:#F1F3E6;border:1px solid #D9DFC6;border-radius:999px;padding:3px 9px;white-space:nowrap}
  .demo-app__body{padding:11px}
  .demo-view{display:none}
  .demo-view.on{display:block}

  .metric-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-bottom:10px}
  .metric-card{background:#fff;border:1px solid #E7EDB6;border-radius:12px;padding:9px 10px}
  .metric-card span{display:block;font-size:10px;color:#5F6D4E;font-weight:700}
  .metric-card strong{display:block;font-size:14.5px;font-weight:900;color:#1C2413;margin-top:2px}
  .metric-card small{display:block;font-size:9.5px;color:#5F6D4E;margin-top:1px}
  .panel{background:#fff;border:1px solid #E7EDB6;border-radius:13px;padding:11px;margin-bottom:9px;overflow-x:auto;-webkit-overflow-scrolling:touch}
  .panel h2{font-size:13px;margin:0 0 8px;color:#1C2413}
  .panel table{width:100%;border-collapse:collapse;font-size:11px;table-layout:fixed}
  .panel th{text-align:right;font-size:10px;color:#5F6D4E;font-weight:800;padding:5px 3px;border-bottom:1px solid #E7EDB6}
  .panel td{padding:6px 3px;border-bottom:1px solid #F4F5EC;color:#2B3520;overflow-wrap:anywhere}
  .pill{display:inline-block;border-radius:7px;padding:2px 7px;font-size:9.5px;font-weight:800}
  .pill--ok{background:#E7EDB6;color:#33501F}
  .pill--no{background:#FBE9E2;color:#A0432A}
  .demo-list{display:grid;gap:6px;margin:0;padding:0;list-style:none;font-size:11px}
  .demo-list li{background:#F7F8EF;border-radius:9px;padding:7px 9px;display:flex;justify-content:space-between;gap:8px}
  .demo-list li b{font-weight:900}
  .demo-foot{text-align:center;font-size:11px;color:#5F6D4E;margin-top:6px;line-height:1.9}
  html,body{max-width:100%;overflow-x:hidden}
  @media(min-width:700px){
    .metric-grid{grid-template-columns:repeat(4,1fr)}
    .demo-app__body{padding:14px}
    .demo-app__nav button{font-size:11.5px}
  }
  @media(max-width:600px){
    .demo-app__top{flex-wrap:wrap;row-gap:7px}
    .demo-app__nav{order:3;flex:1 0 100%;padding-bottom:2px}
    .demo-app__user{margin-inline-start:auto}
    .panel table,.panel tbody,.panel tr,.panel td{display:block;width:auto}
    .panel th{display:none}
    .panel tr{border-bottom:1px solid #EDEFDF;padding:7px 1px}
    .panel tr:first-child{display:none}
    .panel td{border:0;padding:1px 0;font-size:11px;color:#2B3520}
    .panel td:first-child{font-weight:900;font-size:12px;color:#141A0E}
    .panel td:not(:first-child){color:#5F6D4E;font-size:10.5px}
  }
  .demo-books{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
  .demo-books figure{margin:0;background:#fff;border:1px solid #E7EDB6;border-radius:12px;padding:4px}
  .demo-books .box{display:block;aspect-ratio:4/5;border-radius:9px;overflow:hidden;background:#F1F3E6}
  .demo-books img{display:block;width:100%;height:100%;object-fit:contain}
  .demo-vids{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:9px}
  .demo-vids video{display:block;width:100%;aspect-ratio:9/16;height:auto;object-fit:cover;border-radius:12px;background:#0F1409}
  @media(min-width:700px){
    .demo-books{grid-template-columns:repeat(4,minmax(0,1fr))}
    .demo-vids{grid-template-columns:repeat(4,minmax(0,1fr))}
  }"""

screens = []
for role in ROLES:
    nav = ''.join(
        f'<button type="button" class="{"on" if i == 0 else ""}" data-view="{k}">{esc(t)}</button>'
        for i, (k, t) in enumerate(role['nav'])
    )
    views = "\n      ".join(view(k, on, blocks) for k, on, blocks in role['views'])
    screens.append(f"""  <article class="demo-screen" id="ui-{role['key']}">
    <div class="demo-screen__bar">
      <span class="demo-screen__dots" aria-hidden="true"><i></i><i></i><i></i></span>
      <b>{esc(role['title'])}</b>
      <span class="ro">قراءة فقط</span>
    </div>
    <div class="demo-app">
      <div class="demo-app__top">
        <span class="demo-app__brand"><img src="assets/teacher-thumb-88.jpg" alt="" width="24" height="24">بكر</span>
        <nav class="demo-app__nav" aria-label="تنقل {esc(role['title'])}">{nav}</nav>
        <span class="demo-app__user">{esc(role['user'])}</span>
      </div>
      <div class="demo-app__body">
      {views}
      </div>
    </div>
  </article>""")

jump = ''.join(f'<a href="#ui-{r["key"]}">{esc(r["title"])}</a>' for r in ROLES)

covers = [('cover-1.jpg','غلاف كتاب — النحو الميسّر','900','625'),
          ('cover-2.jpg','غلاف كتاب — البلاغة الواضحة','720','900'),
          ('cover-3.jpg','غلاف كتاب — الإعراب المفصّل','720','900'),
          ('cover-4.jpg','غلاف كتاب — ملزمة الأدب والقراءة','720','900')]
books_html = '<div class="demo-books">' + ''.join(
    f'<figure><span class="box"><img src="assets/books/{f}" alt="{esc(a)}" width="{w}" height="{h}" loading="lazy"></span></figure>'
    for f, a, w, h in covers) + '</div>'
vids_html = '<div class="demo-vids">' + ''.join(
    f'<video src="assets/books/v-{i}.mp4" poster="assets/books/v-{i}-poster.jpg" controls loop muted playsinline preload="none" aria-label="فيديو الكتاب {i}"></video>'
    for i in range(1, 5)) + '</div>'

books_screen = f"""  <article class="demo-screen" id="ui-books">
    <div class="demo-screen__bar">
      <span class="demo-screen__dots" aria-hidden="true"><i></i><i></i><i></i></span>
      <b>قسم الكتب</b>
      <span class="ro">قراءة فقط</span>
    </div>
    <div class="demo-app">
      <div class="demo-app__body">
        <div class="panel"><h2>الكتب</h2>
          {books_html}
          {vids_html}
        </div>
      </div>
    </div>
  </article>"""

jump = jump + '<a href="#ui-books">الكتب</a>'


doc = f"""<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>عرض الواجهات | بكر</title>
<meta name="description" content="عرض تجريبي لواجهات بكر الأربعة: الطالب، المدرس، ولي الأمر، والسكرتارية. بيانات وهمية، للعرض فقط، من غير تسجيل دخول.">
<meta name="robots" content="noindex,follow">
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="style.css?v=20261228e">
<link rel="icon" type="image/svg+xml" href="assets/logo-tile.svg?v=20261228f">
<meta name="theme-color" content="#466732">
<style>
{CSS}
</style>
</head>
<body class="demo-page">
<div class="demo-bar">
  <b>نسخة تجريبية</b>
  <span>دي الواجهات الأربعة للعرض بس — دوس على أي تاب جوه أي واجهة تشوف شاشتها. البيانات وهمية، ومفيش تسجيل دخول ومفيش أي تعديل بيتحفظ.</span>
  <a href="index.html">المنصة</a>
</div>

<div class="demo-head">
  <div class="brand">
    <img src="assets/teacher-thumb-88.jpg" alt="مستر محمد بكر" width="36" height="36">
    <span>بكر<small>عرض الواجهات</small></span>
  </div>
  <a class="btn btn-ghost btn-sm" href="register.html">سجّل حسابك</a>
</div>

<div class="demo-wrap">
  <nav class="demo-jump" aria-label="الواجهات">
    {jump}
  </nav>

{chr(10).join(screens)}

{books_screen}

  <p class="demo-foot">الأسماء والأرقام هنا وهمية للعرض بس.<br>لو حابب تعرف المنصة بجد: <a href="register.html">سجّل حساب</a> أو <a href="index.html">ارجع للصفحة الرئيسية</a>.</p>
</div>

<script>
(function(){{
  [].forEach.call(document.querySelectorAll(".demo-app"), function(app){{
    var navs = [].slice.call(app.querySelectorAll(".demo-app__nav button"));
    navs.forEach(function(btn){{
      btn.addEventListener("click", function(){{
        var key = btn.getAttribute("data-view");
        navs.forEach(function(b){{ b.classList.toggle("on", b === btn); }});
        try{{ btn.scrollIntoView({{inline:"nearest", block:"nearest"}}); }}catch(e){{}}
        [].forEach.call(app.querySelectorAll(".demo-view"), function(v){{
          v.classList.toggle("on", v.getAttribute("data-view") === key);
        }});
      }});
    }});
  }});
}})();
</script>
</body>
</html>
"""

open('/workspace/bakr/demo.html', 'w').write(doc)
print('written', len(doc), 'views:', doc.count('class="demo-view'))
