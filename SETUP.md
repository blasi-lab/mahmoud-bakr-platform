# منصة الأستاذ محمود بكر — إيه اللي ناقص علشان تبقى شغالة

الموقع كامل ومستقل عن منصة الأستاذ محمود، ومحتاج الحاجات دي بس:

## 1. مشروع Supabase جديد (لازم)
الكود بيقرأ من Supabase. الملف `app.js` فيه دلوقتي مكان فاضي:

```js
const SUPABASE_URL = "https://YOUR-PROJECT.supabase.co";
const SUPABASE_ANON_KEY = "YOUR_ANON_KEY";
```

المطلوب:
1. مشروع جديد على supabase.com (مجاني).
2. تشغيل ملفات الـ SQL بالترتيب من الريبو:
   `supabase_fixed.sql` ← `supabase_permissions.sql` ← `supabase_parents.sql` ←
   `supabase_staff.sql` ← `supabase_staff_accounts.sql` ← `supabase_sessions_time.sql` ←
   `supabase_students_balances.sql` ← `supabase_site_content.sql` ← `supabase_qr.sql` ←
   `supabase_editing.sql` ← `supabase_audit_settings.sql`
3. حط الـ Project URL والـ anon key مكانهم فوق.
4. اعمل bucket اسمه `materials` (private) زي منصة البسيط.

## 2. المجموعات والأسعار
مفيش أي مجموعة أو سعر على المنصة، وده مقصود. أول ما تتبعت، بتتضاف من لوحة المدرس.

## 3. بيانات التواصل
زرار الواتساب ورقم التليفون اتشالوا من الصفحة العامة لأن الرقم مش معروف.
لما يوصل الرقم، بيتضاف في `index.html` (قسم CTA) وفي `supabase_site_content.sql`.

## 4. التثبيت على الكمبيوتر
المنصة PWA: من Chrome أو Edge على الكمبيوتر، زرار «تثبيت» بيظهر في الشريط تحت،
وبتتثبت كتطبيق ليه أيقونة على الجهاز. مفيش ملف setup.exe.
