# تقرير تسليم WUD Free Skin Type Test

تم استكمال ربط اختبار نوع البشرة بصف العميلة الأصلي في Google Sheets. يعمل الاختبار في مسار مستقل على [wadskin.com/skin-test](https://wadskin.com/skin-test)، ولم تتغير الأسئلة أو طريقة التقييم أو المنتجات أو الطلبات أو Telegram.

## ما تم تنفيذه

- التسجيل يرسل الاسم ورقم واتساب والمحافظة إلى endpoint الخادم.
- الخادم يعيد `leadId` opaque ورقم الصف `rowNumber`.
- النتيجة الأساسية المسموحة هي: `عادية`، `دهنية`، `جافة`، `مختلطة`.
- بعد ظهور النتيجة ترسل الواجهة التحديث مرة واحدة إلى الخادم.
- Make يحدّث النطاق `Leads!E{rowNumber}` فقط. لا يعيد كتابة الصف، لذلك لا يلمس Checkbox أو بقية البيانات.
- التسجيل المكرر يستخدم البحث الدائم في Make Data Store وفي العمود C من الورقة. لا يعتمد على `globalThis Map` أو ذاكرة Vercel.
- المعرّف المرسل للواجهة opaque بصيغة `wud_` ولا يحتوي رقم الهاتف.

## Google Sheets وMake

الملف المستخدم هو [WUD - Skin Test Leads](https://docs.google.com/spreadsheets/d/1J_FVc7sPYN53_gJfnm324nL2OszNeZgWnmjqw2jffew/edit)، ولم يُنشأ ملف جديد.

ورقة `Leads` تحتوي خمسة أعمدة فقط:

1. حالة التواصل — Checkbox حقيقي.
2. اسم العميلة.
3. رقم واتساب.
4. المحافظة.
5. نوع البشرة.

سيناريو Make الموحد:

- Scenario ID: `9118897`.
- Hook ID: `4276342`.
- Data Store: `292990`.
- التسجيل يبحث عن الرقم قبل الإضافة.
- التحديث يكتب الخلية E في الصف الأصلي فقط.
- السيناريو مستقل عن Telegram والطلبات.

## اختبار تكامل فعلي

تم استخدام رقم تجريبي `+967700176914` ومعرّف opaque `wud_29478082964d11d21b3095f5bc66e6f5`.

1. التسجيل الأول أعاد `success:true` و`duplicate:false` و`rowNumber:11`.
2. قراءة الصف الأول أعادت Checkbox بقيمة `FALSE`، والاسم والرقم والمحافظة، مع E فارغة.
3. إعادة التسجيل بنفس الرقم أعادت `duplicate:true` و`rowNumber:11`، ولم ينشئ صفاً جديداً.
4. إرسال النتيجة `دهنية` كتبها في E11.
5. تم تحديد A11 يدوياً عبر Google Sheets API.
6. أُعيد إرسال النتيجة. بقي A11 بقيمة `TRUE` وبقيت النتيجة في E11، ولم تتغير الخلايا الأخرى.
7. حُفظت الأدلة في [سجل الاختبار](/home/ubuntu/wad_live_repo/docs/wud-skin-test-integration-test-20261213.md).
8. حُذفت الصفوف التجريبية وسجل Data Store بعد حفظ الأدلة. أصبحت الورقة بعد التنظيف تحتوي صف العناوين فقط، كما يظهر في [لقطة التحقق](/home/ubuntu/wad_live_repo/docs/wud-skin-test-sheet-final-clean-20261213.json).

ظهر أثناء الاختبار أن Make يعيد HTTP 500 من بوابة الـWebhook مع رأس `make-actual-status: 200` بعد نجاح كتابة Google API. بقيت الكتابة صحيحة. عالج endpoint هذا الرد المحدد باعتباره نجاحاً لأن حالة Google الفعلية كانت 200.

## التحقق البرمجي

- `npm run lint`: نجح.
- `npm run build`: نجح.
- لم يتغير `api/orders/webhook.ts`.
- لم يتغير `src/data/skinTest.ts`.
- لم يتغير `src/lib/skinTestScoring.ts`.
- لم يتغير `src/lib/skinTestRecommendations.ts`.
- لم يتغير منطق Telegram أو الطلبات أو الدفع.

## الملفات المعدلة

- `api/skin-test/leads.ts`
- `src/pages/SkinTestPage.tsx`
- `server.ts`
- `.env.example`

أضيف `SKIN_TEST_LEAD_ID_SECRET` إلى `.env.example` فقط. لم تُحفظ أسرار Google أو Make في الواجهة أو GitHub.

## النشر

لم يُنشأ commit أو push أو نشر جديد حتى لحظة إعداد هذا التقرير. سيتم تنفيذ ذلك بعد مراجعة diff النهائي.
