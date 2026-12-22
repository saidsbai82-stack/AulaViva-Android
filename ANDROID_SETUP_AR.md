# إعداد AulaViva Android

## ما تم تعديله
- إضافة تسجيل Google الأصلي في Android مع إبقاء تسجيل الويب كما هو.
- استمرار استعمال Firebase JavaScript SDK بعد الحصول على Google ID token، حتى تبقى Firestore وموافقة المشرف كما في النسخة الأصلية.
- توجيه طلبات `/api` من تطبيق Android إلى `https://aulaviva.onrender.com`، مع إبقاء الويب على نفس النطاق.
- إضافة CORS إلى `server.ts` لاستقبال طلبات Android. يجب نشر هذا التعديل على الخادم قبل اختبار وظائف `/api`.

## الخطوات التالية على Windows
1. افتح مجلد المشروع الجديد ثم نفّذ: `npm.cmd install`
2. بعد انتهاء التثبيت نفّذ: `npx.cmd cap sync android`
3. في Firebase Console افتح مشروع Firebase المشار إليه في `firebase-applet-config.json`، وسجّل تطبيق Android بمعرّف الحزمة `com.aulaviva.app`. فعّل Google في Authentication، وأضف بصمة SHA-1، ثم نزّل `google-services.json` وضعه في `android/app/google-services.json`.
4. لا تختبر تسجيل Google قبل إضافة SHA-1 الصحيح. أضف لاحقاً أيضاً بصمة Play App Signing عند النشر على Google Play، ثم نزّل ملف `google-services.json` المحدّث.

## تنبيه مهم حول Render
تعديل CORS موجود في نسخة المشروع الجديدة فقط. لن يتغير الخادم الحالي تلقائياً، ولن ألمس إعدادات Render أو المستودع الأصلي. يجب اعتماد طريقة نشر آمنة لهذا التعديل على الخادم قبل أن تعمل طلبات API من Android؛ يمكن حسم ذلك بعد تثبيت التطبيق.

## التحقق
لم أتمكن من إجراء `npm install` أو بناء Android هنا لأن اتصال npm registry غير متاح في بيئة الفحص. لذلك يجب تنفيذ التثبيت والبناء محلياً بعد تطبيق هذه الملفات.
