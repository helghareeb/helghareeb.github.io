# سجل التحديثات

## 2026-04-13
### ما أُنجز
- تنفيذ طبقة تفاعلية فعلية لمسار `Flashcards` عبر مكوّن جديد:
  - `src/components/FlashcardSession.astro`
- إضافة helper مساعد لربط slugs وتسلسل البطاقات:
  - `src/utils/flashcards.ts`
- تحويل الصفحات التالية من عرض ثابت إلى مسار تفاعلي يعتمد على `localStorage`:
  - `src/pages/ar/study/flashcards/[book]/training/index.astro`
  - `src/pages/ar/study/flashcards/[book]/test/index.astro`
  - `src/pages/ar/study/flashcards/[book]/results/index.astro`
  - `src/pages/en/study/flashcards/[book]/training/index.astro`
  - `src/pages/en/study/flashcards/[book]/test/index.astro`
  - `src/pages/en/study/flashcards/[book]/results/index.astro`
- إضافة واجهات تفاعلية تدعم:
  - إظهار الجواب ثم تسجيل `صحيح` أو `خطأ`
  - حفظ النتيجة محليًا على الجهاز
  - عرض عدد المجاب عليه والصحيح والخطأ
  - صفحة نتائج تعرض الأسئلة التي أخطأ فيها الطالب
  - إعادة تعليم السؤال بأنه أُتقن أو أنه ما زال يحتاج مراجعة
- توسيع التنسيق البصري للمسار الجديد داخل:
  - `src/styles/global.css`
- تحديث:
  - `project-docs/current-status.md`
  - `project-docs/project-plan.md`

### تحقق تقني
- `npm run check`: سيجري بعد هذه الجولة مباشرة

### الحالة الحالية
- لم يعد مسار `Flashcards` مجرد صفحات عرض، بل صار أول نواة عملية حقيقية للمراجعة والتدريب والاختبار وتتبع الخطأ.
- والخطوة الطبيعية التالية: إدخال الدفعة الثانية من أسئلة `أخصر المختصرات` في `كتاب الصلاة`.

## 2026-04-13
### ما أُنجز
- بدء أول دفعة عربية حقيقية من `Flashcards` كتاب:
  - `أخصر المختصرات`
- قصر هذه الجولة على:
  - `المقدمة`
  - `كتاب الطهارة`
- تحديث deck العربي في:
  - `src/content/flashcardDecks/akhsar-al-mukhtasarat-ar.md`
  ليعكس الأرقام الجديدة:
  - `36` سؤالًا إجمالًا
  - `12` مراجعة
  - `16` تدريب
  - `8` اختبار
- إضافة `36` بطاقة عربية منشورة داخل:
  - `src/content/flashcards/akhsar-al-mukhtasarat-review-01-ar.md`
  - `src/content/flashcards/akhsar-al-mukhtasarat-review-02-ar.md`
  - `src/content/flashcards/akhsar-al-mukhtasarat-review-03-ar.md`
  - `src/content/flashcards/akhsar-al-mukhtasarat-review-04-ar.md`
  - `src/content/flashcards/akhsar-al-mukhtasarat-review-05-ar.md`
  - `src/content/flashcards/akhsar-al-mukhtasarat-review-06-ar.md`
  - `src/content/flashcards/akhsar-al-mukhtasarat-review-07-ar.md`
  - `src/content/flashcards/akhsar-al-mukhtasarat-review-08-ar.md`
  - `src/content/flashcards/akhsar-al-mukhtasarat-review-09-ar.md`
  - `src/content/flashcards/akhsar-al-mukhtasarat-review-10-ar.md`
  - `src/content/flashcards/akhsar-al-mukhtasarat-review-11-ar.md`
  - `src/content/flashcards/akhsar-al-mukhtasarat-review-12-ar.md`
  - `src/content/flashcards/akhsar-al-mukhtasarat-training-01-ar.md`
  - `src/content/flashcards/akhsar-al-mukhtasarat-training-02-ar.md`
  - `src/content/flashcards/akhsar-al-mukhtasarat-training-03-ar.md`
  - `src/content/flashcards/akhsar-al-mukhtasarat-training-04-ar.md`
  - `src/content/flashcards/akhsar-al-mukhtasarat-training-05-ar.md`
  - `src/content/flashcards/akhsar-al-mukhtasarat-training-06-ar.md`
  - `src/content/flashcards/akhsar-al-mukhtasarat-training-07-ar.md`
  - `src/content/flashcards/akhsar-al-mukhtasarat-training-08-ar.md`
  - `src/content/flashcards/akhsar-al-mukhtasarat-training-09-ar.md`
  - `src/content/flashcards/akhsar-al-mukhtasarat-training-10-ar.md`
  - `src/content/flashcards/akhsar-al-mukhtasarat-training-11-ar.md`
  - `src/content/flashcards/akhsar-al-mukhtasarat-training-12-ar.md`
  - `src/content/flashcards/akhsar-al-mukhtasarat-training-13-ar.md`
  - `src/content/flashcards/akhsar-al-mukhtasarat-training-14-ar.md`
  - `src/content/flashcards/akhsar-al-mukhtasarat-training-15-ar.md`
  - `src/content/flashcards/akhsar-al-mukhtasarat-training-16-ar.md`
  - `src/content/flashcards/akhsar-al-mukhtasarat-test-01-ar.md`
  - `src/content/flashcards/akhsar-al-mukhtasarat-test-02-ar.md`
  - `src/content/flashcards/akhsar-al-mukhtasarat-test-03-ar.md`
  - `src/content/flashcards/akhsar-al-mukhtasarat-test-04-ar.md`
  - `src/content/flashcards/akhsar-al-mukhtasarat-test-05-ar.md`
  - `src/content/flashcards/akhsar-al-mukhtasarat-test-06-ar.md`
  - `src/content/flashcards/akhsar-al-mukhtasarat-test-07-ar.md`
  - `src/content/flashcards/akhsar-al-mukhtasarat-test-08-ar.md`
- تحديث:
  - `project-docs/current-status.md`
  - `project-docs/project-plan.md`
  - `project-docs/study-section-plan.md`

### تحقق تقني
- `npm run check`: سيجري بعد هذه الجولة مباشرة

### الحالة الحالية
- صار مسار `Flashcards` يحتوي الآن على أول مادة منشورة فعلية قابلة للمراجعة والتدريب والاختبار.
- والخطوة الطبيعية التالية صارت أحد مسارين:
  - إضافة طبقة النتائج وتتبع الخطأ
  - أو بدء الدفعة الثانية من أسئلة `أخصر المختصرات` في `كتاب الصلاة`

## 2026-04-13
### ما أُنجز
- بدء مسار جديد منشور داخل `فوائد من كتب متنوعة` من:
  - `تفسير الطبري: الفاتحة والبقرة`
  من تعليق الشيخ حسين عبدالرازق
- إضافة `7` دفاتر فوائد عربية منشورة داخل:
  - `src/content/studyBenefits/tafsir-al-tabari-husayn-abd-al-raziq-tafsir-and-quranic-sciences-ar.md`
  - `src/content/studyBenefits/tafsir-al-tabari-husayn-abd-al-raziq-methodology-and-usul-ar.md`
  - `src/content/studyBenefits/tafsir-al-tabari-husayn-abd-al-raziq-linguistic-benefits-ar.md`
  - `src/content/studyBenefits/tafsir-al-tabari-husayn-abd-al-raziq-creedal-and-faith-benefits-ar.md`
  - `src/content/studyBenefits/tafsir-al-tabari-husayn-abd-al-raziq-fiqh-rulings-ar.md`
  - `src/content/studyBenefits/tafsir-al-tabari-husayn-abd-al-raziq-educational-and-spiritual-benefits-ar.md`
  - `src/content/studyBenefits/tafsir-al-tabari-husayn-abd-al-raziq-reading-landmarks-ar.md`
- إضافة `7` صفحات إنجليزية مرافقة داخل:
  - `src/content/studyBenefits/tafsir-al-tabari-husayn-abd-al-raziq-tafsir-and-quranic-sciences-en.md`
  - `src/content/studyBenefits/tafsir-al-tabari-husayn-abd-al-raziq-methodology-and-usul-en.md`
  - `src/content/studyBenefits/tafsir-al-tabari-husayn-abd-al-raziq-linguistic-benefits-en.md`
  - `src/content/studyBenefits/tafsir-al-tabari-husayn-abd-al-raziq-creedal-and-faith-benefits-en.md`
  - `src/content/studyBenefits/tafsir-al-tabari-husayn-abd-al-raziq-fiqh-rulings-en.md`
  - `src/content/studyBenefits/tafsir-al-tabari-husayn-abd-al-raziq-educational-and-spiritual-benefits-en.md`
  - `src/content/studyBenefits/tafsir-al-tabari-husayn-abd-al-raziq-reading-landmarks-en.md`
- توسيع `config/breadcrumbs.ts` لإضافة:
  - الحقلين الجديدين `المنهج والأصول` و`التفسير وعلوم القرآن`
  - صفحات الكتاب الجديد داخل مسار الفوائد بالعربية والإنجليزية
- تحديث:
  - `project-docs/current-status.md`
  - `project-docs/project-plan.md`
  - `project-docs/study-section-plan.md`

### تحقق تقني
- `npm run check`: سيجري بعد هذه الجولة مباشرة

### الحالة الحالية
- صار قسم `فوائد من كتب متنوعة` يضم الآن مسارًا منشورًا رابعًا ظاهرًا للزوار:
  - `تفسير الطبري: الفاتحة والبقرة`
  من تعليق الشيخ حسين عبدالرازق
- وصارت فوائد د. ياسر برهامي على `الرسالة` مثبتة بوصفها مادة مؤجلة، بينما المسار العملي التالي الأقرب هو:
  - بناء أول دفعة حقيقية من `Flashcards` لكتاب `أخصر المختصرات`

## 2026-04-13
### ما أُنجز
- إضافة دفعة ثالثة داخل مسار `فوائد من كتب متنوعة` من:
  - شرح الشيخ حسين عبدالرازق لكتاب `الرسالة` للشافعي
- إضافة `5` دفاتر فوائد عربية منشورة داخل:
  - `src/content/studyBenefits/al-risala-husayn-abd-al-raziq-methodological-and-educational-benefits-ar.md`
  - `src/content/studyBenefits/al-risala-husayn-abd-al-raziq-rules-of-debate-and-refutation-ar.md`
  - `src/content/studyBenefits/al-risala-husayn-abd-al-raziq-creedal-and-faith-benefits-ar.md`
  - `src/content/studyBenefits/al-risala-husayn-abd-al-raziq-tafsir-and-language-benefits-ar.md`
  - `src/content/studyBenefits/al-risala-husayn-abd-al-raziq-usul-and-hadith-benefits-ar.md`
- إضافة `5` صفحات إنجليزية مرافقة داخل:
  - `src/content/studyBenefits/al-risala-husayn-abd-al-raziq-methodological-and-educational-benefits-en.md`
  - `src/content/studyBenefits/al-risala-husayn-abd-al-raziq-rules-of-debate-and-refutation-en.md`
  - `src/content/studyBenefits/al-risala-husayn-abd-al-raziq-creedal-and-faith-benefits-en.md`
  - `src/content/studyBenefits/al-risala-husayn-abd-al-raziq-tafsir-and-language-benefits-en.md`
  - `src/content/studyBenefits/al-risala-husayn-abd-al-raziq-usul-and-hadith-benefits-en.md`
- توسيع `breadcrumbs` لتشمل صفحات كتاب `الرسالة` الخاصة بدفعة الشيخ حسين في الحقول الخمسة.
- تحديث:
  - `project-docs/current-status.md`
  - `project-docs/project-plan.md`
- تثبيت قرار العمل التالي في التوثيق:
  - تأجيل فوائد د. ياسر برهامي حتى تكتمل مادتها

### تحقق تقني
- `npm run check`: ناجح بعد هذه الجولة بنتيجة:
  - `0 errors`
  - `0 warnings`
  - `0 hints`

### الحالة الحالية
- صار لدينا الآن ثلاثة مصادر منشورة داخل مسار فوائد `الرسالة`:
  - د. أحمد النقيب
  - الشيخ سامي العربي
  - الشيخ حسين عبدالرازق
- والخطوة التالية ليست د. ياسر فورًا، بل انتظار اكتمال مادته، أو الانتقال إلى فوائد تفسير الطبري للشيخ حسين، أو فتح مسار `Flashcards`.

## 2026-04-13
### ما أُنجز
- إضافة دفعة ثانية داخل مسار `فوائد من كتب متنوعة` من:
  - شرح الشيخ سامي العربي لكتاب `الرسالة` للشافعي
- إضافة `5` دفاتر فوائد عربية منشورة داخل:
  - `src/content/studyBenefits/al-risala-samy-al-arabi-methodological-and-educational-benefits-ar.md`
  - `src/content/studyBenefits/al-risala-samy-al-arabi-method-and-refutation-ar.md`
  - `src/content/studyBenefits/al-risala-samy-al-arabi-aqidah-and-faith-benefits-ar.md`
  - `src/content/studyBenefits/al-risala-samy-al-arabi-tafsir-and-language-benefits-ar.md`
  - `src/content/studyBenefits/al-risala-samy-al-arabi-usul-and-hadith-benefits-ar.md`
- إضافة `5` صفحات إنجليزية مرافقة داخل:
  - `src/content/studyBenefits/al-risala-samy-al-arabi-methodological-and-educational-benefits-en.md`
  - `src/content/studyBenefits/al-risala-samy-al-arabi-method-and-refutation-en.md`
  - `src/content/studyBenefits/al-risala-samy-al-arabi-aqidah-and-faith-benefits-en.md`
  - `src/content/studyBenefits/al-risala-samy-al-arabi-tafsir-and-language-benefits-en.md`
  - `src/content/studyBenefits/al-risala-samy-al-arabi-usul-and-hadith-benefits-en.md`
- توسيع `breadcrumbs` لتشمل الحقول الجديدة التي ظهرت مع هذه الدفعة:
  - `المنهج والرد على المخالف`
  - `العقيدة والإيمان`
  - `التفسير واللغة`
  - وصفحات كتاب `الرسالة` الخاصة بشرح الشيخ سامي العربي
- تحديث:
  - `project-docs/current-status.md`
  - `project-docs/project-plan.md`
- تثبيت الترتيب القادم في التوثيق:
  - شرح د. ياسر برهامي على `الرسالة`
  - ثم شرح الشيخ حسين عبدالرازق على `الرسالة`

### تحقق تقني
- `npm run check`: ناجح بعد هذه الجولة بنتيجة:
  - `0 errors`
  - `0 warnings`
  - `0 hints`

### الحالة الحالية
- صار لدينا الآن مصدران منشوران فعليًا داخل مسار فوائد `الرسالة`:
  - د. أحمد النقيب
  - الشيخ سامي العربي
- الخطوة الطبيعية التالية: إدخال فوائد د. ياسر برهامي على `الرسالة` بنفس النمط التنظيمي.

## 2026-04-13
### ما أُنجز
- بدء النشر الفعلي داخل مسار `فوائد من كتب متنوعة` من الكتاب الأول:
  - شرح د. أحمد النقيب لكتاب `الرسالة` للشافعي
- إضافة `4` دفاتر فوائد عربية منشورة داخل:
  - `src/content/studyBenefits/al-risala-ahmad-naqeeb-linguistic-and-methodological-notes-ar.md`
  - `src/content/studyBenefits/al-risala-ahmad-naqeeb-fiqh-rulings-ar.md`
  - `src/content/studyBenefits/al-risala-ahmad-naqeeb-usul-and-principles-ar.md`
  - `src/content/studyBenefits/al-risala-ahmad-naqeeb-educational-and-spiritual-benefits-ar.md`
- إضافة `4` صفحات إنجليزية مرافقة داخل:
  - `src/content/studyBenefits/al-risala-ahmad-naqeeb-linguistic-and-methodological-notes-en.md`
  - `src/content/studyBenefits/al-risala-ahmad-naqeeb-fiqh-rulings-en.md`
  - `src/content/studyBenefits/al-risala-ahmad-naqeeb-usul-and-principles-en.md`
  - `src/content/studyBenefits/al-risala-ahmad-naqeeb-educational-and-spiritual-benefits-en.md`
- إنشاء صفحات عرض ديناميكية جديدة لمسار الفوائد:
  - الصفحة المفردة لكل دفتر فوائد بالعربية والإنجليزية
  - صفحة الكتاب داخل الفن بالعربية والإنجليزية
- تحويل فهرس `فوائد من كتب متنوعة` إلى فهرس فعلي يعرض المواد المنشورة مرتبة بالفن ثم بالكتاب.
- تحديث البنية التقنية الداعمة لهذا المسار في:
  - `src/content.config.ts`
  - `src/utils/study.ts`
  - `src/utils/locale-switch.ts`
  - `config/breadcrumbs.ts`
  - `src/pages/sitemap.xml.ts`
- تثبيت تنبيه تحريري ظاهر في الصفحات يوضح أن هذه الفوائد من إعداد الموقع، وأن الشيخ لم يطّلع عليها.
- تحديث:
  - `project-docs/current-status.md`
  - `project-docs/project-plan.md`

### تحقق تقني
- `npm run check`: ناجح بعد هذه الجولة بنتيجة:
  - `0 errors`
  - `0 warnings`
  - `0 hints`

### الحالة الحالية
- صار قسم `فوائد من كتب متنوعة` يحتوي الآن على أول مادة منشورة فعلًا داخل الموقع، مع هيكل يسمح لنا بالاستمرار كتابًا بعد كتاب، وفنًا بعد فن.
- الخطوة الطبيعية التالية:
  - مواصلة الكتاب نفسه إذا أردنا مزيد تفريع
  - أو الانتقال مباشرة إلى فوائد الشيخ سامي العربي على `الرسالة`
  - أو فتح أول دفعة أسئلة `Flashcards` لكتاب `أخصر المختصرات`

## 2026-04-12
### ما أُنجز
- تحويل خطة `مذاكرة طالب العلم` إلى طبقة تنفيذية أولى داخل الموقع عبر:
  - إضافة قسم جديد في الملاحة العربية والإنجليزية:
    - `/ar/study/`
    - `/en/study/`
- إضافة مجموعات محتوى جديدة في:
  - `src/content.config.ts`
  وتشمل:
  - `studyBenefits`
  - `flashcardDecks`
  - `flashcards`
- إنشاء الصفحات الأساسية لهذا المسار:
  - `src/pages/ar/study/index.astro`
  - `src/pages/en/study/index.astro`
  - `src/pages/ar/study/benefits/index.astro`
  - `src/pages/en/study/benefits/index.astro`
  - `src/pages/ar/study/flashcards/index.astro`
  - `src/pages/en/study/flashcards/index.astro`
- إنشاء البنية الأولية لأول deck في بطاقات المذاكرة لكتاب `أخصر المختصرات`، بما يشمل:
  - صفحة الكتاب
  - صفحات `review`
  - صفحات `training`
  - صفحات `test`
  - صفحات `results`
  في العربية والإنجليزية
- إضافة أول مدخل محتوى لهذا المسار داخل:
  - `src/content/flashcardDecks/akhsar-al-mukhtasarat-ar.md`
  - `src/content/flashcardDecks/akhsar-al-mukhtasarat-en.md`
- تحديث الربط البنيوي لهذا القسم في:
  - `config/navigation.ts`
  - `config/breadcrumbs.ts`
  - `src/utils/content-routing.ts`
  - `src/utils/locale-switch.ts`
  - `src/pages/sitemap.xml.ts`
  - `src/pages/ar/site-map/index.astro`
  - `src/pages/en/site-map/index.astro`
  - `project-docs/project-plan.md`
  - `project-docs/current-status.md`

### تحقق تنظيمي
- أصبح مسار `مذاكرة طالب العلم` الآن ظاهرًا في الموقع نفسه، لا مجرد خطة موثقة.
- صارت نقطة البداية العملية لمسار `Flashcards` مثبتة داخل المحتوى وقابلة للتوسعة التدريجية.

### الحالة الحالية
- الخطوة الطبيعية التالية صارت واضحة ومباشرة:
  - إدخال أول دفعات `studyBenefits` من شرح `الرسالة`
  - ثم بناء أول أسئلة `Flashcards` لكتاب `أخصر المختصرات` على دفعات صغيرة

## 2026-04-12
### ما أُنجز
- تثبيت مسار مشروع جديد داخل الموقع بعنوان:
  - `مذاكرة طالب العلم`
  يتضمن:
  - `فوائد من كتب متنوعة`
  - `Flashcards`
- إضافة وثيقة تخطيط مستقلة لهذا المسار داخل:
  - `project-docs/study-section-plan.md`
- تضمنت الوثيقة:
  - التوصية المعمارية
  - البنية المقترحة للمسارات والروابط
  - اقتراح أنواع المحتوى الجديدة
  - ترتيب الأولويات
  - نقطة البداية العملية في `فوائد الرسالة`
  - نقطة البداية العملية في `Flashcards` لكتاب `أخصر المختصرات`
- تحديث `project-docs/project-plan.md` و`project-docs/current-status.md` لربط هذا المسار الجديد بالخطة العامة للموقع حتى يبقى الاستئناف سهلًا إذا انقطع الاتصال.

### تحقق تنظيمي
- هذه الجولة تخطيطية/توثيقية، وهدفها تثبيت الهيكل والقرار قبل البدء في التنفيذ البرمجي أو التحريري التفصيلي.

### الحالة الحالية
- صار لدينا الآن مسار موثق وقابل للاستئناف لقسم يخدم طالب العلم مباشرة، لا على مستوى العرض العام فقط بل على مستوى المذاكرة والمراجعة والتدريب.

## 2026-04-12
### ما أُنجز
- استكمال جولة SEO التحريرية لتشمل البوابات العليا وصفحات المجالات العلمية، عبر:
  - `src/pages/en/index.astro`
  - `src/pages/ar/index.astro`
  - `src/pages/en/scholarly-fields/index.astro`
  - `src/pages/ar/fields/index.astro`
  - جميع صفحات المجالات العلمية الفرعية الظاهرة في اللغتين ضمن:
    - `src/pages/en/scholarly-fields/*/index.astro`
    - `src/pages/ar/fields/*/index.astro`
- أصبحت هذه الصفحات تولد `title` و`description` عبر helper الـ SEO بدل الصيغ العامة الثابتة.
- جرى أيضًا تخفيف آخر بقايا الصياغة التمهيدية الظاهرة في بعض الـ badges والنصوص القصيرة داخل الواجهة.

### تحقق تقني
- `npm run check`: ناجح بعد هذه الجولة.

### الحالة الحالية
- صار مسار SEO التحريري ممتدًا الآن من القالب العام إلى المداخل المفردة، ثم الأرشيفات، ثم البوابات العليا والمجالات العلمية.

## 2026-04-12
### ما أُنجز
- استكمال جولة SEO التحريرية على بقية الأرشيفات الأساسية عبر تطبيق helper الـ SEO على:
  - `src/pages/en/critical-editions/index.astro`
  - `src/pages/ar/editions/index.astro`
  - `src/pages/en/projects/index.astro`
  - `src/pages/ar/projects/index.astro`
  - `src/pages/en/media/index.astro`
  - `src/pages/ar/media/index.astro`
  - `src/pages/en/external-links/index.astro`
  - `src/pages/ar/external-links/index.astro`
- أصبحت هذه الصفحات تولد `title` و`description` اعتمادًا على عدد العناصر الظاهرة وبعض المؤشرات السياقية بدل الصيغ العامة الثابتة.
- أُزيلت خلال هذه الجولة أيضًا عبارة `نماذج أولية` من صفحة الوسائط العربية الظاهرة.

### تحقق تقني
- `npm run check`: ناجح بعد هذه الجولة.

### الحالة الحالية
- صار تحسين SEO التحريري ممتدًا الآن عبر معظم المداخل المفردة والأرشيفات الأساسية في الموقع العربي والإنجليزي.

## 2026-04-12
### ما أُنجز
- استكمال جولة SEO التحريرية لتشمل صفحات الأرشيفات والسلاسل الأساسية، عبر تطبيق helper الـ SEO على:
  - `src/pages/en/articles/index.astro`
  - `src/pages/ar/articles/index.astro`
  - `src/pages/en/articles/series/index.astro`
  - `src/pages/ar/articles/series/index.astro`
  - `src/pages/en/articles/series/[series].astro`
  - `src/pages/ar/articles/series/[series].astro`
  - `src/pages/en/books/index.astro`
  - `src/pages/ar/books/index.astro`
- أصبحت هذه الصفحات تولد عناوين وأوصاف أكثر دقة اعتمادًا على:
  - عدد المواد
  - عدد السلاسل
  - أحدث تاريخ ظاهر
  - اسم السلسلة أو طبيعة الأرشيف

### تحقق تقني
- `npm run check`: ناجح بعد هذه الجولة.

### الحالة الحالية
- صار تحسين SEO التحريري ممتدًا الآن بين المداخل المفردة والصفحات الجامعة معًا، لا مقتصرًا على أحدهما دون الآخر.

## 2026-04-12
### ما أُنجز
- تنفيذ جولة SEO تحريرية على المداخل المفردة الأساسية عبر إضافة helper جديد داخل:
  - `src/utils/seo.ts`
- استخدام هذا helper في القوالب المفردة للأنواع الآتية بالعربية والإنجليزية:
  - المقالات
  - الكتب
  - التحقيقات
  - المشروعات
  - الوسائط
- أصبح بناء `title` أكثر اتزانًا بحسب طول العنوان، مع تقليل الإطالة غير الضرورية.
- أصبح بناء `description` يستفيد من `summary` مع ضم معلومات سياقية مفيدة عند توفرها مثل:
  - التصنيف
  - المصدر
  - السلسلة
  - نوع العمل
  - الناشر
  - السنة
  - الحالة
  - المنصة

### تحقق تقني
- `npm run check`: ناجح بعد هذه الجولة.

### الحالة الحالية
- لم يعد تحسين SEO مقتصرًا على القالب العام والخرائط والميتاداتا، بل صار يشمل أيضًا العناوين والأوصاف الفعلية للصفحات المفردة نفسها.

## 2026-04-12
### ما أُنجز
- إضافة checklist مختصرة للنشر والمراجعة السريعة داخل:
  - `project-docs/release-deploy-checklist.md`
- جمعت هذه القائمة النقاط التنفيذية الأهم قبل النشر وبعده، مثل:
  - تشغيل `npm run check`
  - تحديث ملفات التوثيق
  - مراجعة الصفحات الأساسية بعد النشر
  - التحقق من `robots.txt` و`sitemap.xml`
  - مراجعة عداد GoatCounter عند تفعيله

### تحقق تقني
- هذه الجولة توثيقية تشغيلية ولا تتطلب تعديلًا برمجيًا في التطبيق نفسه.

### الحالة الحالية
- صار للمشروع الآن مرجعان عمليان متكاملان:
  - مذكرة تفعيل SEO والعداد
  - وقائمة نشر ومراجعة سريعة قابلة لإعادة الاستخدام

## 2026-04-12
### ما أُنجز
- إضافة مذكرة تشغيل مختصرة للخطوات اليدوية المطلوبة بعد النشر داخل:
  - `project-docs/seo-analytics-activation.md`
- جمعت المذكرة في مكان واحد خطوات:
  - ضبط `PUBLIC_GOATCOUNTER_CODE`
  - إعادة النشر
  - إضافة الموقع إلى Google Search Console
  - إرسال `sitemap.xml`
  - طلب فهرسة الصفحات الأساسية
  - مراقبة الأرشفة والزيارات بعد التفعيل

### تحقق تقني
- لم تتطلب هذه الجولة تعديلًا بنيويًا في التطبيق نفسه؛ هي جولة توثيق تشغيلي تربط الجاهزية البرمجية بخطوات التفعيل الفعلية.

### الحالة الحالية
- صار الانتقال من "الكود جاهز" إلى "القياس والفهرسة يعملان" موثقًا بخطوات قصيرة قابلة للتنفيذ مباشرة.

## 2026-04-12
### ما أُنجز
- تنفيذ جولة SEO تقنية إضافية داخل المستودع عبر:
  - `src/layouts/BaseLayout.astro`
  - `src/pages/og-image.svg.ts`
  - `src/pages/robots.txt.ts`
  - `src/pages/sitemap.xml.ts`
- إضافة صورة اجتماعية افتراضية ديناميكية للموقع تُستخدم في `Open Graph` و`Twitter Cards` اعتمادًا على عنوان الصفحة واللغة.
- توسيع الميتاداتا لتشمل:
  - `og:image`
  - `og:image:alt`
  - `og:locale:alternate`
  - `twitter:url`
  - `twitter:image`
  - `twitter:image:alt`
- تحسين `structured data` بربط الصفحة الحالية بصورة المشاركة نفسها.
- تحسين `robots.txt` بإضافة سطر `Host`.
- تحسين `sitemap.xml` بإضافة `lastmod` للروابط التي تملك تاريخًا أو سنة مناسبة داخل المحتوى.

### تحقق تقني
- `npm run check`: ناجح بعد هذه الجولة.

### الحالة الحالية
- صار التنفيذ المحلي لـ SEO أكثر اكتمالًا من جهة الإشارات الاجتماعية وبيانات الخريطة، ولم يبقَ للتفعيل الكامل إلا الخطوات اليدوية الخارجية مثل Search Console ومتغيرات النشر.

## 2026-04-12
### ما أُنجز
- توسيع الجولة التحريرية الخاصة بتقليل لغة "التمهيد" و"المستقبل" لتشمل صفحات إنجليزية إضافية ظاهرة، عبر:
  - `src/pages/en/index.astro`
  - `src/pages/en/about/index.astro`
  - `src/pages/en/contact/index.astro`
  - `src/pages/en/books/index.astro`
  - `src/pages/en/projects/index.astro`
  - `src/pages/en/media/index.astro`
  - `src/pages/en/site-map/index.astro`
  - `src/pages/en/articles/series/index.astro`
  - `src/pages/en/scholarly-fields/defense-of-sunnah/index.astro`
  - `src/pages/en/scholarly-fields/islamic-studies/index.astro`
  - `src/pages/en/scholarly-fields/e-learning/index.astro`
  - `src/pages/en/scholarly-fields/ai-and-islamic-heritage/index.astro`
  - مع لمسات إضافية في `src/pages/ar/index.astro` و`src/pages/en/scholarly-fields/index.astro`.
- استبدال عبارات مثل `reserved`, `ready`, `later`, `planned`, و`قيد التنظيم` بصياغة أدق تعكس الحالة الحالية للموقع ومساراته المنشورة.

### تحقق تقني
- `npm run check`: ناجح بعد هذه الجولة.

### الحالة الحالية
- ما عادت الصفحات الظاهرة المستهدفة تعتمد على لغة تمهيدية بارزة، وأصبح الخطاب التحريري العام أوضح وأكثر نضجًا في الواجهة العربية والإنجليزية.

## 2026-04-12
### ما أُنجز
- تنفيذ جولة تحريرية إضافية لتقليل الصياغات التي توحي بأن الأقسام "تمهيدية" أو "مستقبلية" في عدد من الصفحات الظاهرة، عبر:
  - `src/pages/ar/index.astro`
  - `src/pages/en/articles/index.astro`
  - `src/pages/en/critical-editions/index.astro`
  - `src/pages/en/scholarly-fields/index.astro`
- تحويل الوصف التحريري في هذه الصفحات من لغة الإعداد والانتظار إلى لغة تعكس الحالة الحالية للموقع بوصفه أرشيفًا منشورًا ومتسعًا.

### تحقق تقني
- `npm run check`: ناجح بعد هذه الجولة.

### الحالة الحالية
- لم تتغير أعداد المحتوى في هذه الجولة، لكن الخطاب الظاهر للزائر صار أكثر اتساقًا مع واقع الموقع الفعلي.

## 2026-04-12
### ما أُنجز
- نشر الدفعة الثامنة والثلاثين والأخيرة من ترجمة مقالات الألوكة الحالية إلى الإنجليزية عبر:
  - `src/content/articles/the-prophetic-sunnah-is-revelation-sermon-en.md`
  - `src/content/articles/friday-sermon-on-the-day-of-arafah-en.md`
- إضافة `translationKey` إلى المقالات العربية الأصلية المقابلة لهذه الدفعة الثامنة والثلاثين لضمان اكتمال الربط الصحيح بين النسختين.
- إغلاق قائمة المقالات العربية المتبقية من الألوكة، بحيث لم يعد داخل المحتوى الحالي أي مقال ألوكة عربي بلا `translationKey`.

### تحقق تقني
- `npm run check`: ناجح بعد هذه الجولة.

### الحالة الحالية
- ارتفع عدد المقالات الإنجليزية في `src/content/articles/` إلى `151`.
- ارتفع عدد مقالات الألوكة المترجمة إلى الإنجليزية إلى `149` مقالة عبر أول ثمانٍ وثلاثين دفعة.

## 2026-04-12
### ما أُنجز
- نشر الدفعة السابعة والثلاثين من ترجمة مقالات الألوكة إلى الإنجليزية عبر:
  - `src/content/articles/role-of-youth-in-building-the-ummah-sermon-en.md`
  - `src/content/articles/al-wala-and-al-bara-sermon-en.md`
  - `src/content/articles/the-best-deeds-in-the-first-ten-days-of-dhu-al-hijjah-en.md`
  - `src/content/articles/the-authority-of-the-prophetic-sunnah-and-some-of-its-proofs-from-the-quran-and-the-purified-sunnah-en.md`
- إضافة `translationKey` إلى المقالات العربية الأصلية المقابلة لهذه الدفعة السابعة والثلاثين لضمان استمرار الربط الصحيح بين النسختين.
- توسيع المحتوى الإنجليزي بمواد جديدة في:
  - مواضيع عامة
  - العقيدة والتوحيد
  - خطب المناسبات
  - الحديث وعلومه

### تحقق تقني
- `npm run check`: ناجح بعد هذه الجولة.

### الحالة الحالية
- ارتفع عدد المقالات الإنجليزية في `src/content/articles/` إلى `149`.
- ارتفع عدد مقالات الألوكة المترجمة إلى الإنجليزية إلى `147` مقالة عبر أول سبعٍ وثلاثين دفعة.

## 2026-04-12
### ما أُنجز
- نشر الدفعة السادسة والثلاثين من ترجمة مقالات الألوكة إلى الإنجليزية عبر:
  - `src/content/articles/if-they-are-sincere-to-allah-and-his-messenger-en.md`
  - `src/content/articles/summary-of-al-mujmalat-al-nafiat-2-knowledge-en.md`
  - `src/content/articles/how-can-my-heart-be-sound-en.md`
  - `src/content/articles/an-enduring-challenge-for-more-than-fourteen-centuries-en.md`
- إضافة `translationKey` إلى المقالات العربية الأصلية المقابلة لهذه الدفعة السادسة والثلاثين لضمان استمرار الربط الصحيح بين النسختين.
- استكمال السلسلة الإنجليزية:
  - `Summary of Al-Mujmalat al-Nafi'at fi Masa'il al-Ilm wa-al-Taqlid wa-al-Ifta' wa-al-Ikhtilafat`
  بإضافة الحلقة `2`، ليكتمل تسلسلها من `1` إلى `5`.
- ملاحظة بنيوية: ارتفع عدد ترجمات الألوكة الإنجليزية بمقدار `4`، لكن إجمالي عدد المقالات الإنجليزية ارتفع بمقدار `3` فقط؛ لأن:
  - `src/content/articles/if-they-are-sincere-to-allah-and-his-messenger-en.md`
  كان مدخلًا إنجليزيًا قائمًا مسبقًا، ثم أُعيدت صياغته وربطه هنا بوصفه ترجمة ألوكة مع `translationKey`.

### تحقق تقني
- `npm run check`: ناجح بعد هذه الجولة.

### الحالة الحالية
- ارتفع عدد المقالات الإنجليزية في `src/content/articles/` إلى `145`.
- ارتفع عدد مقالات الألوكة المترجمة إلى الإنجليزية إلى `143` مقالة عبر أول ستٍّ وثلاثين دفعة.

## 2026-04-12
### ما أُنجز
- نشر الدفعة الخامسة والثلاثين من ترجمة مقالات الألوكة إلى الإنجليزية داخل:
  - `src/content/articles/summary-of-al-mujmalat-al-nafiat-5-difference-en.md`
  - `src/content/articles/summary-of-al-mujmalat-al-nafiat-4-ijtihad-and-following-en.md`
  - `src/content/articles/summary-of-al-mujmalat-al-nafiat-3-taqlid-en.md`
  - `src/content/articles/summary-of-al-mujmalat-al-nafiat-1-introduction-en.md`
- إضافة `translationKey` إلى المقالات العربية الأصلية المقابلة لهذه الدفعة الخامسة والثلاثين لضمان استمرار الربط الصحيح بين النسختين.
- توسيع السلسلة الإنجليزية:
  - `Summary of Al-Mujmalat al-Nafi'at fi Masa'il al-Ilm wa-al-Taqlid wa-al-Ifta' wa-al-Ikhtilafat`
  بإضافة الحلقات `1` و`3` و`4` و`5`.

### تحقق تقني
- `npm run check`: ناجح بعد هذه الجولة.

### الحالة الحالية
- ارتفع عدد المقالات الإنجليزية في `src/content/articles/` إلى `142`.
- ارتفع عدد مقالات الألوكة المترجمة إلى الإنجليزية إلى `139` مقالة عبر أول خمسٍ وثلاثين دفعة.

## 2026-04-12
### ما أُنجز
- نشر الدفعة الرابعة والثلاثون من ترجمة مقالات الألوكة إلى الإنجليزية داخل:
  - `src/content/articles/summary-of-why-i-did-not-become-shia-1-introduction-en.md`
  - `src/content/articles/sermon-on-forms-of-vicegerency-on-earth-en.md`
  - `src/content/articles/are-all-of-abu-dawuds-shaykhs-trustworthy-en.md`
  - `src/content/articles/summary-of-why-we-fell-behind-and-others-advanced-en.md`
- إضافة `translationKey` إلى المقالات العربية الأصلية المقابلة لهذه الدفعة الرابعة والثلاثين لضمان استمرار الربط الصحيح بين النسختين.
- استكمال السلسلة الإنجليزية:
  - `Summary of Why I Did Not Become Shia`
  بإضافة الحلقة `1`، ليكتمل تسلسلها من `1` إلى `7`.

### تحقق تقني
- `npm run check`: ناجح بعد هذه الجولة.

### الحالة الحالية
- ارتفع عدد المقالات الإنجليزية في `src/content/articles/` إلى `138`.
- ارتفع عدد مقالات الألوكة المترجمة إلى الإنجليزية إلى `135` مقالة عبر أول أربعٍ وثلاثين دفعة.

## 2026-04-12
### ما أُنجز
- نشر الدفعة الثالثة والثلاثين من ترجمة مقالات الألوكة إلى الإنجليزية داخل:
  - `src/content/articles/summary-of-why-i-did-not-become-shia-5-takfir-of-the-companions-en.md`
  - `src/content/articles/summary-of-why-i-did-not-become-shia-4-the-bloody-mahdi-en.md`
  - `src/content/articles/summary-of-why-i-did-not-become-shia-3-doctrinal-foundations-en.md`
  - `src/content/articles/summary-of-why-i-did-not-become-shia-2-lordship-en.md`
- إضافة `translationKey` إلى المقالات العربية الأصلية المقابلة لهذه الدفعة الثالثة والثلاثين لضمان استمرار الربط الصحيح بين النسختين.
- توسيع السلسلة الإنجليزية:
  - `Summary of Why I Did Not Become Shia`
  بإضافة الحلقات `2` و`3` و`4` و`5`.

### تحقق تقني
- `npm run check`: ناجح بعد هذه الجولة.

### الحالة الحالية
- ارتفع عدد المقالات الإنجليزية في `src/content/articles/` إلى `134`.
- ارتفع عدد مقالات الألوكة المترجمة إلى الإنجليزية إلى `131` مقالة عبر أول ثلاثٍ وثلاثين دفعة.

## 2026-04-12
### ما أُنجز
- نشر الدفعة الثانية والثلاثين من ترجمة مقالات الألوكة إلى الإنجليزية داخل:
  - `src/content/articles/fiqh-rulings-related-to-khutbat-al-hajah-en.md`
  - `src/content/articles/sermon-reflections-on-surat-al-ankabut-en.md`
  - `src/content/articles/summary-of-why-i-did-not-become-shia-7-the-imami-position-toward-muslims-en.md`
  - `src/content/articles/summary-of-why-i-did-not-become-shia-6-imami-belief-in-taqiyyah-en.md`
- إضافة `translationKey` إلى المقالات العربية الأصلية المقابلة لهذه الدفعة الثانية والثلاثين لضمان استمرار الربط الصحيح بين النسختين.
- توسيع السلسلة الإنجليزية:
  - `Summary of Why I Did Not Become Shia`
  بإضافة الحلقتين `6` و`7`.
- توسيع المحتوى الإنجليزي بمواد جديدة في:
  - الفقه وأصوله
  - تفسير القرآن
  - العقيدة والتوحيد

### تحقق تقني
- `npm run check`: ناجح بعد هذه الجولة.

### الحالة الحالية
- ارتفع عدد المقالات الإنجليزية في `src/content/articles/` إلى `130`.
- ارتفع عدد مقالات الألوكة المترجمة إلى الإنجليزية إلى `127` مقالة عبر أول اثنتين وثلاثين دفعة.

## 2026-04-12
### ما أُنجز
- نشر الدفعة الحادية والثلاثين من ترجمة مقالات الألوكة إلى الإنجليزية داخل:
  - `src/content/articles/imam-al-bukharis-precision-in-reporting-hadith-wording-en.md`
  - `src/content/articles/sermon-on-the-virtue-of-the-muslim-ummah-over-all-other-nations-en.md`
  - `src/content/articles/tashif-and-tahrif-their-nature-and-explanation-en.md`
  - `src/content/articles/on-the-muallaqat-in-sahih-al-bukhari-an-introduction-to-taghliq-al-taliq-en.md`
- إضافة `translationKey` إلى المقالات العربية الأصلية المقابلة لهذه الدفعة الحادية والثلاثين لضمان استمرار الربط الصحيح بين النسختين.
- توسيع المحتوى الإنجليزي بمواد جديدة في:
  - الحديث وعلومه
  - مواضيع عامة
  - مناهج تحقيق النصوص

### تحقق تقني
- `npm run check`: ناجح بعد هذه الجولة.

### الحالة الحالية
- ارتفع عدد المقالات الإنجليزية في `src/content/articles/` إلى `126`.
- ارتفع عدد مقالات الألوكة المترجمة إلى الإنجليزية إلى `123` مقالة عبر أول إحدى وثلاثين دفعة.

## 2026-04-12
### ما أُنجز
- نشر الدفعة الثلاثون من ترجمة مقالات الألوكة إلى الإنجليزية داخل:
  - `src/content/articles/harmony-between-word-and-deed-a-quranic-reading-in-light-of-surat-al-saff-en.md`
  - `src/content/articles/advanced-analysis-of-relationships-between-hadith-narrators-in-sahih-al-bukhari-en.md`
  - `src/content/articles/the-profitable-trade-in-the-cause-of-allah-reflections-on-surat-al-saff-en.md`
  - `src/content/articles/of-the-meanings-and-benefits-of-khutbat-al-hajah-en.md`
- إضافة `translationKey` إلى المقالات العربية الأصلية المقابلة لهذه الدفعة الثلاثون لضمان استمرار الربط الصحيح بين النسختين.
- استكمال السلسلة الإنجليزية:
  - `Itmam al-Rasf bi-Dhikr ma Hawat-hu Surat al-Saff min al-Ahkam wa-al-Wasf`
  بإضافة الحلقتين `3` و`4` مع تثبيت اتساق الترتيب داخل السلسلة.
- توسيع المحتوى الإنجليزي بمواد جديدة في:
  - التفسير وعلوم القرآن
  - الحديث وعلومه

### تحقق تقني
- `npm run check`: ناجح بعد هذه الجولة.

### الحالة الحالية
- ارتفع عدد المقالات الإنجليزية في `src/content/articles/` إلى `122`.
- ارتفع عدد مقالات الألوكة المترجمة إلى الإنجليزية إلى `119` مقالة عبر أول ثلاثين دفعة.

## 2026-04-12
### ما أُنجز
- نشر الدفعة التاسعة والعشرين من ترجمة مقالات الألوكة إلى الإنجليزية داخل:
  - `src/content/articles/be-supporters-of-allah-a-lasting-call-to-aid-and-establishment-en.md`
  - `src/content/articles/on-the-prohibition-of-greeting-nonmuslims-on-their-religious-festivals-with-evidences-and-categories-en.md`
  - `src/content/articles/summary-of-itmam-al-rasf-on-surat-al-saff-2-en.md`
  - `src/content/articles/summary-of-itmam-al-rasf-on-surat-al-saff-1-en.md`
- إضافة `translationKey` إلى المقالات العربية الأصلية المقابلة لهذه الدفعة التاسعة والعشرين لضمان استمرار الربط الصحيح بين النسختين.
- توسيع السلسلة الإنجليزية:
  - `Itmam al-Rasf bi-Dhikr ma Hawat-hu Surat al-Saff min al-Ahkam wa-al-Wasf`
  بإضافة الحلقات `1` و`2` و`9` مع الحفاظ على الترتيب داخل السلسلة.
- توسيع المحتوى الإنجليزي بمواد جديدة في:
  - التفسير وعلوم القرآن
  - العقيدة والتوحيد

### تحقق تقني
- `npm run check`: ناجح بعد هذه الجولة.

### الحالة الحالية
- ارتفع عدد المقالات الإنجليزية في `src/content/articles/` إلى `118`.
- ارتفع عدد مقالات الألوكة المترجمة إلى الإنجليزية إلى `115` مقالة عبر أول تسعٍ وعشرين دفعة.

## 2026-04-12
### ما أُنجز
- إضافة `3` كتب منشورة على أمازون داخل الموقع بالعربية والإنجليزية، عبر:
  - `src/content/books/evaluation-of-service-oriented-architecture-in-elearning-en.md`
  - `src/content/books/optimizing-service-oriented-architecture-to-support-elearning-en.md`
  - `src/content/books/enterprise-integration-opportunities-and-challenges-en.md`
  - `src/content/books/تقييم-المعمارية-الموجهة-للخدمات-في-التعليم-الإلكتروني-ar.md`
  - `src/content/books/تحسين-المعمارية-الموجهة-للخدمات-لدعم-التعليم-الإلكتروني-ar.md`
  - `src/content/books/تكامل-المؤسسات-الفرص-والتحديات-ar.md`
- نشر الدفعة الثامنة والعشرين من ترجمة مقالات الألوكة إلى الإنجليزية داخل:
  - `src/content/articles/misreading-or-bad-faith-refuting-the-objection-to-the-hadith-of-abraham-in-sahih-al-bukhari-en.md`
  - `src/content/articles/cohesion-and-organization-in-the-ranks-of-fighting-in-the-cause-of-allah-en.md`
  - `src/content/articles/prophet-jesus-in-surat-al-saff-en.md`
  - `src/content/articles/al-aziz-meanings-and-implications-in-language-and-revelation-en.md`
- إضافة `translationKey` إلى المقالات العربية الأصلية المقابلة لهذه الدفعة الثامنة والعشرين لضمان استمرار الربط الصحيح بين النسختين.
- توسيع المحتوى الإنجليزي بمواد جديدة في:
  - الحديث وعلومه
  - التفسير وعلوم القرآن
  - العقيدة والتوحيد
- تثبيت حضور الكتب الثلاثة المنشورة على أمازون داخل القسمين العربي والإنجليزي مع روابط مباشرة إلى صفحاتها.

### تحقق تقني
- `npm run check`: ناجح بعد هذه الجولة.

### الحالة الحالية
- ارتفع عدد الكتب الإنجليزية في `src/content/books/` إلى `10`.
- ارتفع عدد الكتب العربية في `src/content/books/` إلى `14`.
- ارتفع عدد المقالات الإنجليزية في `src/content/articles/` إلى `114`.
- ارتفع عدد مقالات الألوكة المترجمة إلى الإنجليزية إلى `111` مقالة عبر أول ثمانٍ وعشرين دفعة.

## 2026-04-12
### ما أُنجز
- نشر الدفعة السابعة والعشرين من ترجمة مقالات الألوكة إلى الإنجليزية داخل:
  - `src/content/articles/glorification-of-inanimate-things-and-non-rational-creatures-en.md`
  - `src/content/articles/the-greatness-of-islam-and-the-challenges-of-its-enemies-en.md`
  - `src/content/articles/what-they-said-about-sahih-al-bukhari-en.md`
  - `src/content/articles/an-overview-of-the-transmissions-and-transmitters-of-sahih-al-bukhari-en.md`
- إضافة `translationKey` إلى المقالات العربية الأصلية المقابلة لهذه الدفعة السابعة والعشرين لضمان استمرار الربط الصحيح بين النسختين.
- توسيع الترجمة الإنجليزية بمواد جديدة في:
  - الحديث وعلومه
  - التفسير وعلوم القرآن
  - الخواطر الإيمانية والدعوية

### تحقق تقني
- `npm run check`: ناجح بعد هذه الجولة.

### الحالة الحالية
- ارتفع عدد المقالات الإنجليزية في `src/content/articles/` إلى `110`.
- ارتفع عدد مقالات الألوكة المترجمة إلى الإنجليزية إلى `107` مقالة عبر أول سبع وعشرين دفعة.

## 2026-04-12
### ما أُنجز
- نشر الدفعة السادسة والعشرين من ترجمة مقالات الألوكة إلى الإنجليزية داخل:
  - `src/content/articles/criticisms-of-the-two-sahihs-do-not-undermine-them-en.md`
  - `src/content/articles/method-of-hadith-scholars-in-criticizing-historical-reports-en.md`
  - `src/content/articles/al-saghanis-baghdadi-copy-of-sahih-al-bukhari-en.md`
  - `src/content/articles/harming-moses-a-tafsir-and-analytical-reading-en.md`
- إضافة `translationKey` إلى المقالات العربية الأصلية المقابلة لهذه الدفعة السادسة والعشرين لضمان استمرار الربط الصحيح بين النسختين.
- توسيع الترجمة الإنجليزية بمواد جديدة في:
  - الحديث وعلومه
  - نقد الصحيحين
  - التاريخ والسير
  - التأملات التفسيرية

### تحقق تقني
- `npm run check`: ناجح بعد هذه الجولة.

### الحالة الحالية
- ارتفع عدد المقالات الإنجليزية في `src/content/articles/` إلى `106`.
- ارتفع عدد مقالات الألوكة المترجمة إلى الإنجليزية إلى `103` مقالة عبر أول ست وعشرين دفعة.

## 2026-04-12
### ما أُنجز
- نشر الدفعة الخامسة والعشرين من ترجمة مقالات الألوكة إلى الإنجليزية داخل:
  - `src/content/articles/critique-of-contemporary-methods-for-weakening-sound-hadiths-en.md`
  - `src/content/articles/equating-sahih-al-bukhari-with-the-quran-en.md`
  - `src/content/articles/the-falsity-of-measuring-sunnah-against-the-quran-en.md`
  - `src/content/articles/sermon-on-jizyah-and-the-rulings-of-dhimmah-en.md`
- إضافة `translationKey` إلى المقالات العربية الأصلية المقابلة لهذه الدفعة الخامسة والعشرين لضمان استمرار الربط الصحيح بين النسختين.
- توسيع الترجمة الإنجليزية بمواد جديدة في:
  - الحديث وعلومه
  - العلاقة بين السنة والقرآن
  - قضايا المجتمع

### تحقق تقني
- `npm run check`: ناجح بعد هذه الجولة.

### الحالة الحالية
- ارتفع عدد المقالات الإنجليزية في `src/content/articles/` إلى `102`.
- ارتفع عدد مقالات الألوكة المترجمة إلى الإنجليزية إلى `99` مقالة عبر أول خمس وعشرين دفعة.

## 2026-04-12
### ما أُنجز
- نشر الدفعة الرابعة والعشرين من ترجمة مقالات الألوكة إلى الإنجليزية داخل:
  - `src/content/articles/woman-created-from-a-rib-between-revelation-and-modern-doubts-en.md`
  - `src/content/articles/solitary-reports-and-certainty-en.md`
  - `src/content/articles/refuting-the-claim-that-bukhari-is-just-a-fallible-man-en.md`
  - `src/content/articles/deficiency-of-womans-intellect-and-religion-hadith-en.md`
- إضافة `translationKey` إلى المقالات العربية الأصلية المقابلة لهذه الدفعة الرابعة والعشرين لضمان استمرار الربط الصحيح بين النسختين.
- توسيع الترجمة الإنجليزية بمواد جديدة في:
  - شبهات فكرية وعقدية
  - الحديث وعلومه
  - الرد المنهجي على الطعون في صحيح البخاري

### تحقق تقني
- `npm run check`: ناجح بعد هذه الجولة.

### الحالة الحالية
- ارتفع عدد المقالات الإنجليزية في `src/content/articles/` إلى `98`.
- ارتفع عدد مقالات الألوكة المترجمة إلى الإنجليزية إلى `95` مقالة عبر أول أربع وعشرين دفعة.

## 2026-04-12
### ما أُنجز
- نشر الدفعة الثالثة والعشرين من ترجمة مقالات الألوكة إلى الإنجليزية داخل:
  - `src/content/articles/insight-in-times-of-tribulation-en.md`
  - `src/content/articles/mixed-education-and-the-consequences-of-emotional-attachment-en.md`
  - `src/content/articles/al-bukhari-and-the-ummahs-consensus-on-sahih-al-bukhari-en.md`
  - `src/content/articles/abu-bakra-and-the-hadith-on-female-rule-en.md`
- إضافة `translationKey` إلى المقالات العربية الأصلية المقابلة لهذه الدفعة الثالثة والعشرين لضمان استمرار الربط الصحيح بين النسختين.
- توسيع الترجمة الإنجليزية بمواد جديدة في:
  - النصائح والمواعظ
  - الدراسات التربوية
  - الحديث وعلومه
  - الدفاع عن المرويات الحديثية

### تحقق تقني
- `npm run check`: ناجح بعد هذه الجولة.

### الحالة الحالية
- ارتفع عدد المقالات الإنجليزية في `src/content/articles/` إلى `94`.
- ارتفع عدد مقالات الألوكة المترجمة إلى الإنجليزية إلى `91` مقالة عبر أول ثلاث وعشرين دفعة.

## 2026-04-12
### ما أُنجز
- نشر الدفعة الثانية والعشرين من ترجمة مقالات الألوكة إلى الإنجليزية داخل:
  - `src/content/articles/benefits-from-ibn-rajabs-commentary-on-al-tirmidhis-ilal-1-en.md`
  - `src/content/articles/tawhid-is-the-root-of-salvation-and-the-key-to-paradise-en.md`
  - `src/content/articles/heedlessness-its-effects-and-harms-sermon-en.md`
  - `src/content/articles/choice-statements-from-the-salaf-on-what-is-necessarily-known-of-the-religion-en.md`
- إضافة `translationKey` إلى المقالات العربية الأصلية المقابلة لهذه الدفعة الثانية والعشرين لضمان استمرار الربط الصحيح بين النسختين.
- توسيع الترجمة الإنجليزية بمواد جديدة في:
  - الحديث وعلومه
  - التوحيد
  - الرقائق والأخلاق
  - مسائل المعلوم من الدين بالضرورة

### تحقق تقني
- `npm run check`: ناجح بعد هذه الجولة.

### الحالة الحالية
- ارتفع عدد المقالات الإنجليزية في `src/content/articles/` إلى `90`.
- ارتفع عدد مقالات الألوكة المترجمة إلى الإنجليزية إلى `87` مقالة عبر أول اثنتين وعشرين دفعة.

## 2026-04-12
### ما أُنجز
- تنفيذ جولة تحسينات SEO بنيوية شملت:
  - توسيع `BaseLayout` بإضافة `canonical`
  - روابط `hreflang`
  - وسوم `Open Graph`
  - `Twitter cards`
  - `robots`
  - `googlebot`
  - `structured data`
- إضافة:
  - `src/pages/robots.txt.ts`
  - `src/pages/sitemap.xml.ts`
  لتوليد ملفي `robots.txt` و`sitemap.xml` داخل البناء النهائي.
- إضافة دعم عداد زيارات اختياري بالاعتماد على GoatCounter عبر:
  - `src/components/SiteAnalytics.astro`
  - `src/components/VisitCounter.astro`
  مع تمرير المتغير:
  - `PUBLIC_GOATCOUNTER_CODE`
  إلى خطوة البناء في:
  - `.github/workflows/deploy.yml`
- تنفيذ جولة تحريرية إضافية لتقليل عبارات `placeholder` و`provisional` في الصفحات والمداخل الإنجليزية الظاهرة، ومنها:
  - الصفحة الرئيسية الإنجليزية
  - صفحة `About`
  - صفحة `Critical Editions`
  - صفحة `Learning Path`
  - صفحات القوائم الإنجليزية للكتب والمشروعات والوسائط
  - بعض مداخل المحتوى الإنجليزية في:
    - `books`
    - `editions`
    - `media`
    - `fields`
    - `articles`

### تحقق تقني
- `npm run check`: ناجح بعد هذه الجولة.

### الحالة الحالية
- صار الموقع يملك الآن الحد الأدنى البنيوي اللازم لتحسين الظهور في محركات البحث بدل الاكتفاء بوصف الصفحة فقط.
- بقي تفعيل عداد الزيارات الفعلي مرتبطًا بضبط متغير `PUBLIC_GOATCOUNTER_CODE` في إعدادات النشر.
- لم تعد عبارات `placeholder` و`provisional` ظاهرة في الصفحات الأساسية المعروضة للمستخدم، وبقيت إشاراتها داخل ملفات التوثيق الداخلية فقط.

## 2026-04-12
### ما أُنجز
- نشر الدفعة الحادية والعشرين من ترجمة مقالات الألوكة إلى الإنجليزية داخل:
  - `src/content/articles/does-allah-create-a-people-for-the-fire-en.md`
  - `src/content/articles/defending-the-sunnah-and-refuting-the-objections-to-the-hadith-a-people-who-entrust-their-affairs-to-a-woman-will-not-prosper-en.md`
  - `src/content/articles/books-of-zuhd-and-heart-softening-in-the-method-of-hadith-scholars-between-transmitted-reports-and-heart-formation-en.md`
  - `src/content/articles/between-the-clear-and-the-ambiguous-a-quranic-foundation-for-the-ijtihad-of-the-firmly-grounded-and-a-warning-against-deviant-interpretation-en.md`
- إضافة `translationKey` إلى المقالات العربية الأصلية المقابلة لهذه الدفعة الحادية والعشرين لضمان استمرار الربط الصحيح بين النسختين.
- استئناف الترجمة وفق الترتيب الزمني العام بعد اكتمال السلسلة الإنجليزية الرمضانية.

### تحقق تقني
- `npm run check`: قيد التنفيذ بعد هذه الجولة.

### الحالة الحالية
- ارتفع عدد المقالات الإنجليزية في `src/content/articles/` إلى `86`.
- ارتفع عدد مقالات الألوكة المترجمة إلى الإنجليزية إلى `83` مقالة عبر أول إحدى وعشرين دفعة.

## 2026-04-12
### ما أُنجز
- نشر الدفعة العشرون من ترجمة مقالات الألوكة إلى الإنجليزية داخل:
  - `src/content/articles/the-muslims-path-to-allah-before-ramadan-an-introductory-reading-en.md`
  - `src/content/articles/the-station-of-wakefulness-and-preparation-for-self-accountability-the-beginning-of-the-path-en.md`
  - `src/content/articles/the-station-of-self-accountability-the-mirror-that-reveals-the-truth-en.md`
  - `src/content/articles/marriage-between-servitude-and-striving-meanings-drawn-from-the-marriage-contract-en.md`
- إضافة `translationKey` إلى المقالات العربية الأصلية المقابلة لهذه الدفعة العشرون لضمان استمرار الربط الصحيح بين النسختين.
- استكمال السلسلة الإنجليزية:
  - `The Muslim's Path to Allah Before Ramadan`
  بإضافة الحلقات `1` و`2` و`3`، ليكتمل تسلسلها من `1` إلى `8`.

### تحقق تقني
- `npm run check`: قيد التنفيذ بعد هذه الجولة.

### الحالة الحالية
- ارتفع عدد المقالات الإنجليزية في `src/content/articles/` إلى `82`.
- ارتفع عدد مقالات الألوكة المترجمة إلى الإنجليزية إلى `79` مقالة عبر أول عشرين دفعة.

## 2026-04-12
### ما أُنجز
- نشر الدفعة التاسعة عشرة من ترجمة مقالات الألوكة إلى الإنجليزية داخل:
  - `src/content/articles/how-do-we-prepare-for-ramadan-in-light-of-shabans-virtue-and-racing-to-good-deeds-en.md`
  - `src/content/articles/the-station-of-aspiration-and-resolve-turning-knowledge-into-motion-en.md`
  - `src/content/articles/the-station-of-repentance-en.md`
  - `src/content/articles/struggling-against-weak-aspiration-conceit-and-delusion-protecting-the-heart-from-falling-en.md`
- إضافة `translationKey` إلى المقالات العربية الأصلية المقابلة لهذه الدفعة التاسعة عشرة لضمان استمرار الربط الصحيح بين النسختين.
- توسيع السلسلة الإنجليزية:
  - `The Muslim's Path to Allah Before Ramadan`
  بإضافة الحلقات `4` و`5` و`6` مع ضبط `series` و`seriesSlug` و`seriesOrder`.

### تحقق تقني
- `npm run check`: قيد التنفيذ بعد هذه الجولة.

### الحالة الحالية
- ارتفع عدد المقالات الإنجليزية في `src/content/articles/` إلى `78`.
- ارتفع عدد مقالات الألوكة المترجمة إلى الإنجليزية إلى `75` مقالة عبر أول تسع عشرة دفعة.

## 2026-04-12
### ما أُنجز
- إضافة وضع `--only-new` إلى:
  - `scripts/import_alukah_author.py`
  بحيث يمكن استبعاد المقالات المستوردة سابقًا بالاعتماد على `externalUrl` أثناء مزامنة أرشيف الألوكة.
- نشر الدفعة الثامنة عشرة من ترجمة مقالات الألوكة إلى الإنجليزية داخل:
  - `src/content/articles/let-every-soul-look-to-what-it-has-sent-ahead-for-tomorrow-en.md`
  - `src/content/articles/between-toiling-toward-allah-and-the-excuse-of-ignorance-en.md`
  - `src/content/articles/love-in-a-time-of-heedlessness-receiving-ramadan-with-a-living-heart-en.md`
  - `src/content/articles/the-station-of-love-the-fruit-not-given-without-trial-en.md`
- إضافة `translationKey` إلى المقالات العربية الأصلية المقابلة لهذه الدفعة الثامنة عشرة لضمان استمرار الربط الصحيح بين النسختين.
- إنشاء نواة سلسلة إنجليزية جديدة لمقالات:
  - `The Muslim's Path to Allah Before Ramadan`
  عبر ربط المقالين الإنجليزيين الجديدين بـ `series` و`seriesSlug` و`seriesOrder`.

### تحقق تقني
- `npm run check`: قيد التنفيذ بعد هذه الجولة.

### الحالة الحالية
- ارتفع عدد المقالات الإنجليزية في `src/content/articles/` إلى `74`.
- ارتفع عدد مقالات الألوكة المترجمة إلى الإنجليزية إلى `71` مقالة عبر أول ثماني عشرة دفعة.

## 2026-04-10
### ما أُنجز
- نشر الدفعة السابعة عشرة من ترجمة مقالات الألوكة إلى الإنجليزية داخل:
  - `src/content/articles/chastity-is-the-fortress-of-woman-and-the-safeguard-of-society-en.md`
  - `src/content/articles/qadi-iyad-and-his-efforts-through-mashariq-al-anwar-and-ikmal-al-mulim-en.md`
  - `src/content/articles/a-benefit-on-researching-the-narrations-of-the-nephew-of-ibn-wahb-from-his-uncle-in-sahih-muslim-en.md`
  - `src/content/articles/scholarly-criticism-of-some-material-in-the-sahihayn-is-proof-of-their-authenticity-and-rank-en.md`
- إضافة `translationKey` إلى المقالات العربية الأصلية المقابلة لهذه الدفعة السابعة عشرة لضمان استمرار الربط الصحيح بين النسختين.

### تحقق تقني
- `npm run check`: ناجح بعد إضافة الدفعة السابعة عشرة من الترجمات الإنجليزية.

### الحالة الحالية
- ارتفع عدد المقالات الإنجليزية في `src/content/articles/` إلى `70`.
- ارتفع عدد مقالات الألوكة المترجمة إلى الإنجليزية إلى `67` مقالة عبر أول سبع عشرة دفعة.
- ظهرت أثناء مزامنة المحتوى رسائل `Duplicate id` عابرة لبعض المقالات العربية في هذه الجولة أيضًا، لكن نتيجة التحقق النهائية خرجت بلا أخطاء أو تحذيرات.

## 2026-04-10
### ما أُنجز
- نشر الدفعة السادسة عشرة من ترجمة مقالات الألوكة إلى الإنجليزية داخل:
  - `src/content/articles/half-of-ramadan-has-passed-o-servant-of-allah-en.md`
  - `src/content/articles/patterns-of-islamic-education-in-the-digital-age-a-comparative-study-en.md`
  - `src/content/articles/between-personal-ijtihad-and-legitimate-taqlid-a-response-to-the-claim-of-worshipping-by-what-settles-in-the-heart-en.md`
  - `src/content/articles/between-praising-al-bukhari-and-rejecting-his-hadiths-a-methodological-contradiction-en.md`
- إضافة `translationKey` إلى المقالات العربية الأصلية المقابلة لهذه الدفعة السادسة عشرة لضمان استمرار الربط الصحيح بين النسختين.

### تحقق تقني
- `npm run check`: ناجح بعد إضافة الدفعة السادسة عشرة من الترجمات الإنجليزية.

### الحالة الحالية
- ارتفع عدد المقالات الإنجليزية في `src/content/articles/` إلى `66`.
- ارتفع عدد مقالات الألوكة المترجمة إلى الإنجليزية إلى `63` مقالة عبر أول ست عشرة دفعة.
- ظهرت أثناء مزامنة المحتوى رسائل `Duplicate id` عابرة لبعض المقالات العربية في هذه الجولة أيضًا، لكن نتيجة التحقق النهائية خرجت بلا أخطاء أو تحذيرات.

## 2026-04-10
### ما أُنجز
- نشر الدفعة الخامسة عشرة من ترجمة مقالات الألوكة إلى الإنجليزية داخل:
  - `src/content/articles/hypocrisy-a-renewed-danger-in-a-modern-garb-sermon-en.md`
  - `src/content/articles/a-benefit-on-gradualness-in-dawah-en.md`
  - `src/content/articles/a-benefit-from-itmam-al-rasf-faith-filled-meanings-of-tasbih-en.md`
  - `src/content/articles/benefits-from-the-biography-of-imam-ibn-daqiq-al-id-625-702-ah-en.md`
- إضافة `translationKey` إلى المقالات العربية الأصلية المقابلة لهذه الدفعة الخامسة عشرة لضمان استمرار الربط الصحيح بين النسختين.

### تحقق تقني
- `npm run check`: ناجح بعد إضافة الدفعة الخامسة عشرة من الترجمات الإنجليزية.

### الحالة الحالية
- ارتفع عدد المقالات الإنجليزية في `src/content/articles/` إلى `62`.
- ارتفع عدد مقالات الألوكة المترجمة إلى الإنجليزية إلى `59` مقالة عبر أول خمس عشرة دفعة.
- ظهرت أثناء مزامنة المحتوى رسائل `Duplicate id` عابرة لبعض المقالات العربية في هذه الجولة أيضًا، لكن نتيجة التحقق النهائية خرجت بلا أخطاء أو تحذيرات.

## 2026-04-10
### ما أُنجز
- نشر الدفعة الرابعة عشرة من ترجمة مقالات الألوكة إلى الإنجليزية داخل:
  - `src/content/articles/reasons-for-the-differences-among-manuscripts-of-sahih-al-bukhari-en.md`
  - `src/content/articles/a-benefit-on-the-descriptions-of-the-throne-of-the-most-merciful-en.md`
  - `src/content/articles/a-benefit-on-the-rule-that-substituting-one-companion-for-another-does-not-harm-the-report-en.md`
  - `src/content/articles/a-benefit-on-the-superiority-of-the-companions-of-the-prophet-over-the-companions-of-moses-and-jesus-en.md`
- إضافة `translationKey` إلى المقالات العربية الأصلية المقابلة لهذه الدفعة الرابعة عشرة لضمان استمرار الربط الصحيح بين النسختين.

### تحقق تقني
- `npm run check`: ناجح بعد إضافة الدفعة الرابعة عشرة من الترجمات الإنجليزية.

### الحالة الحالية
- ارتفع عدد المقالات الإنجليزية في `src/content/articles/` إلى `58`.
- ارتفع عدد مقالات الألوكة المترجمة إلى الإنجليزية إلى `55` مقالة عبر أول أربع عشرة دفعة.
- ظهرت أثناء مزامنة المحتوى رسائل `Duplicate id` عابرة لبعض المقالات العربية في هذه الجولة أيضًا، لكن نتيجة التحقق النهائية خرجت بلا أخطاء أو تحذيرات.

## 2026-04-10
### ما أُنجز
- نشر الدفعة الثالثة عشرة من ترجمة مقالات الألوكة إلى الإنجليزية داخل:
  - `src/content/articles/al-bukhari-and-the-umayyad-and-abbasid-state-a-study-of-the-politicization-claim-en.md`
  - `src/content/articles/revelation-and-desire-en.md`
  - `src/content/articles/the-severity-of-divine-abhorrence-a-linguistic-and-legal-reading-of-kabura-maqtan-en.md`
  - `src/content/articles/a-benefit-on-the-categories-of-bayan-according-to-al-shafii-in-al-risalah-en.md`
- إضافة `translationKey` إلى المقالات العربية الأصلية المقابلة لهذه الدفعة الثالثة عشرة لضمان استمرار الربط الصحيح بين النسختين.

### تحقق تقني
- `npm run check`: ناجح بعد إضافة الدفعة الثالثة عشرة من الترجمات الإنجليزية.

### الحالة الحالية
- ارتفع عدد المقالات الإنجليزية في `src/content/articles/` إلى `54`.
- ارتفع عدد مقالات الألوكة المترجمة إلى الإنجليزية إلى `51` مقالة عبر أول ثلاث عشرة دفعة.
- ظهرت أثناء مزامنة المحتوى رسائل `Duplicate id` عابرة لبعض المقالات العربية في هذه الجولة أيضًا، لكن نتيجة التحقق النهائية خرجت بلا أخطاء أو تحذيرات.

## 2026-04-10
### ما أُنجز
- نشر الدفعة الثانية عشرة من ترجمة مقالات الألوكة إلى الإنجليزية داخل:
  - `src/content/articles/persisting-in-error-is-more-dangerous-than-the-error-itself-en.md`
  - `src/content/articles/al-hafiz-al-daraqutni-and-his-two-books-al-ilzamat-and-al-tatabbu-en.md`
  - `src/content/articles/hypocrisy-between-yesterday-and-today-a-contemporary-reading-in-light-of-the-prophetic-method-en.md`
  - `src/content/articles/the-role-of-artificial-intelligence-in-enhancing-educational-efficiency-an-in-depth-analysis-of-applications-in-islamic-education-en.md`
- إضافة `translationKey` إلى المقالات العربية الأصلية المقابلة لهذه الدفعة الثانية عشرة لضمان استمرار الربط الصحيح بين النسختين.

### تحقق تقني
- `npm run check`: ناجح بعد إضافة الدفعة الثانية عشرة من الترجمات الإنجليزية.

### الحالة الحالية
- ارتفع عدد المقالات الإنجليزية في `src/content/articles/` إلى `50`.
- ارتفع عدد مقالات الألوكة المترجمة إلى الإنجليزية إلى `47` مقالة عبر أول اثنتي عشرة دفعة.
- ظهرت أثناء مزامنة المحتوى رسائل `Duplicate id` عابرة لبعض المقالات العربية في هذه الجولة أيضًا، لكن نتيجة التحقق النهائية خرجت بلا أخطاء أو تحذيرات.

## 2026-04-10
### ما أُنجز
- نشر الدفعة الحادية عشرة من ترجمة مقالات الألوكة إلى الإنجليزية داخل:
  - `src/content/articles/changes-daees-should-consider-when-dealing-with-different-generations-en.md`
  - `src/content/articles/al-hakim-dimensions-and-indications-in-quranic-context-and-legal-foundation-en.md`
  - `src/content/articles/patterns-of-e-learning-in-terms-of-study-progression-a-comparison-and-analysis-en.md`
  - `src/content/articles/an-analysis-of-the-probabilistic-verification-method-in-the-study-of-prophetic-hadith-an-in-depth-academic-critique-en.md`
- إضافة `translationKey` إلى المقالات العربية الأصلية المقابلة لهذه الدفعة الحادية عشرة لضمان استمرار الربط الصحيح بين النسختين.

### تحقق تقني
- `npm run check`: ناجح بعد إضافة الدفعة الحادية عشرة من الترجمات الإنجليزية.

### الحالة الحالية
- ارتفع عدد المقالات الإنجليزية في `src/content/articles/` إلى `46`.
- ارتفع عدد مقالات الألوكة المترجمة إلى الإنجليزية إلى `43` مقالة عبر أول إحدى عشرة دفعة.
- ظهرت أثناء مزامنة المحتوى رسائل `Duplicate id` عابرة لبعض المقالات العربية في هذه الجولة أيضًا، لكن نتيجة التحقق النهائية خرجت بلا أخطاء أو تحذيرات.

## 2026-04-10
### ما أُنجز
- نشر الدفعة العاشرة من ترجمة مقالات الألوكة إلى الإنجليزية داخل:
  - `src/content/articles/al-istihsan-and-analogy-in-imam-al-shafiis-method-en.md`
  - `src/content/articles/artificial-intelligence-and-its-relationship-to-the-islamic-sciences-an-advanced-academic-vision-en.md`
  - `src/content/articles/the-importance-of-technology-in-serving-the-sciences-of-the-prophetic-sunnah-the-multi-isnad-project-for-sahih-muslim-as-a-model-en.md`
  - `src/content/articles/the-meaning-of-the-divine-name-allah-a-benefit-from-itmam-al-rasf-en.md`
- إضافة `translationKey` إلى المقالات العربية الأصلية المقابلة لهذه الدفعة العاشرة لضمان استمرار الربط الصحيح بين النسختين.

### تحقق تقني
- `npm run check`: ناجح بعد إضافة الدفعة العاشرة من الترجمات الإنجليزية.

### الحالة الحالية
- ارتفع عدد المقالات الإنجليزية في `src/content/articles/` إلى `42`.
- ارتفع عدد مقالات الألوكة المترجمة إلى الإنجليزية إلى `39` مقالة عبر أول عشر دفعات.
- ظهرت أثناء مزامنة المحتوى رسائل `Duplicate id` عابرة لبعض المقالات العربية في هذه الجولة أيضًا، لكن نتيجة التحقق النهائية خرجت بلا أخطاء أو تحذيرات.

## 2026-04-10
### ما أُنجز
- نشر الدفعة التاسعة من ترجمة مقالات الألوكة إلى الإنجليزية داخل:
  - `src/content/articles/between-al-ilal-al-saghir-and-al-ilal-al-kabir-of-al-tirmidhi-en.md`
  - `src/content/articles/the-problem-of-engineering-thinking-in-dawah-work-en.md`
  - `src/content/articles/o-son-of-adam-do-not-be-less-perceptive-than-the-heavens-the-earth-and-the-mountains-en.md`
  - `src/content/articles/the-problem-of-choosing-ones-post-how-a-muslim-young-man-finds-his-role-in-supporting-his-faith-en.md`
- إضافة `translationKey` إلى المقالات العربية الأصلية المقابلة لهذه الدفعة التاسعة لضمان استمرار الربط الصحيح بين النسختين.
- استبدال المقالة الإنجليزية المكررة التي ظهرت أثناء تجهيز هذه الجولة بمقالة رابعة جديدة، حتى تبقى الدفعة التاسعة مكوَّنة من `4` إضافات فريدة فعلًا.

### تحقق تقني
- `npm run check`: ناجح بعد إضافة الدفعة التاسعة من الترجمات الإنجليزية.

### الحالة الحالية
- ارتفع عدد المقالات الإنجليزية في `src/content/articles/` إلى `38`.
- ارتفع عدد مقالات الألوكة المترجمة إلى الإنجليزية إلى `35` مقالة عبر أول تسع دفعات.
- ظهرت أثناء مزامنة المحتوى رسائل `Duplicate id` عابرة لبعض المقالات العربية في هذه الجولة أيضًا، لكن نتيجة التحقق النهائية خرجت بلا أخطاء أو تحذيرات.

## 2026-04-10
### ما أُنجز
- نشر الدفعة الثامنة من ترجمة مقالات الألوكة إلى الإنجليزية داخل:
  - `src/content/articles/strategies-of-hypocrisy-in-undermining-societies-en.md`
  - `src/content/articles/lasting-divine-patterns-from-surat-al-anfal-en.md`
  - `src/content/articles/salvation-from-wandering-by-holding-to-the-clear-and-taking-satan-as-an-enemy-en.md`
  - `src/content/articles/the-problem-of-knowledge-formation-for-muslim-youth-en.md`
- إضافة `translationKey` إلى المقالات العربية الأصلية المقابلة لهذه الدفعة الثامنة لضمان استمرار الربط الصحيح بين النسختين.

### تحقق تقني
- `npm run check`: ناجح بعد إضافة الدفعة الثامنة من الترجمات الإنجليزية.

### الحالة الحالية
- ارتفع عدد المقالات الإنجليزية في `src/content/articles/` إلى `34`.
- ارتفع عدد مقالات الألوكة المترجمة إلى الإنجليزية إلى `31` مقالة عبر أول ثماني دفعات.
- ظهرت أثناء مزامنة المحتوى رسائل `Duplicate id` عابرة لبعض المقالات العربية في هذه الجولة أيضًا، لكن نتيجة التحقق النهائية خرجت بلا أخطاء أو تحذيرات.

## 2026-04-10
### ما أُنجز
- نشر الدفعة السابعة من ترجمة مقالات الألوكة إلى الإنجليزية داخل:
  - `src/content/articles/distinguishing-between-transmission-and-copy-in-sahih-al-bukhari-en.md`
  - `src/content/articles/the-ummahs-care-for-the-transmissions-and-copies-of-sahih-al-bukhari-en.md`
  - `src/content/articles/returning-to-the-beginning-of-revelation-as-the-ummahs-way-out-en.md`
  - `src/content/articles/abu-ali-al-ghassani-al-jayyani-and-his-book-taqyid-al-muhmal-en.md`
- إضافة `translationKey` إلى المقالات العربية الأصلية المقابلة لهذه الدفعة السابعة لضمان استمرار الربط الصحيح بين النسختين.

### تحقق تقني
- `npm run check`: ناجح بعد إضافة الدفعة السابعة من الترجمات الإنجليزية.

### الحالة الحالية
- ارتفع عدد المقالات الإنجليزية في `src/content/articles/` إلى `30`.
- ارتفع عدد مقالات الألوكة المترجمة إلى الإنجليزية إلى `27` مقالة عبر أول سبع دفعات.
- ظهرت أثناء مزامنة المحتوى رسالة `Duplicate id` عابرة لمادة عربية واحدة في هذه الجولة، لكن نتيجة التحقق النهائية خرجت بلا أخطاء أو تحذيرات.

## 2026-04-10
### ما أُنجز
- نشر الدفعة السادسة من ترجمة مقالات الألوكة إلى الإنجليزية داخل:
  - `src/content/articles/when-the-sun-of-revelation-shone-a-short-story-en.md`
  - `src/content/articles/a-note-on-the-conditions-of-a-word-taking-alif-and-lam-en.md`
  - `src/content/articles/a-note-on-the-varieties-of-trial-en.md`
  - `src/content/articles/ibn-qarqul-al-hamzi-and-his-book-matali-al-anwar-en.md`
- إضافة `translationKey` إلى المقالات العربية الأصلية المقابلة لهذه الدفعة السادسة لضمان استمرار الربط الصحيح بين النسختين.

### تحقق تقني
- `npm run check`: ناجح بعد إضافة الدفعة السادسة من الترجمات الإنجليزية.

### الحالة الحالية
- ارتفع عدد المقالات الإنجليزية في `src/content/articles/` إلى `26`.
- ارتفع عدد مقالات الألوكة المترجمة إلى الإنجليزية إلى `23` مقالة عبر أول ست دفعات.
- ظهرت أثناء مزامنة المحتوى رسائل `Duplicate id` عابرة لبعض المقالات العربية في هذه الجولة أيضًا، لكن نتيجة التحقق النهائية خرجت بلا أخطاء أو تحذيرات.

## 2026-04-10
### ما أُنجز
- نشر الدفعة الخامسة من ترجمة مقالات الألوكة إلى الإنجليزية داخل:
  - `src/content/articles/a-note-on-the-difference-between-bayan-and-jadal-wa-burhan-en.md`
  - `src/content/articles/why-are-mawquf-reports-so-frequent-from-ibn-masud-en.md`
  - `src/content/articles/disagreement-is-evil-en.md`
  - `src/content/articles/themes-of-belief-and-dawah-in-khutbat-al-hajah-en.md`
- إضافة `translationKey` إلى المقالات العربية الأصلية المقابلة لهذه الدفعة الخامسة لضمان استمرار الربط الصحيح بين النسختين.

### تحقق تقني
- `npm run check`: ناجح بعد إضافة الدفعة الخامسة من الترجمات الإنجليزية.

### الحالة الحالية
- ارتفع عدد المقالات الإنجليزية في `src/content/articles/` إلى `22`.
- ارتفع عدد مقالات الألوكة المترجمة إلى الإنجليزية إلى `19` مقالة عبر أول خمس دفعات.
- ظهرت أثناء مزامنة المحتوى رسائل `Duplicate id` عابرة لبعض المقالات العربية في هذه الجولة أيضًا، لكن نتيجة التحقق النهائية خرجت بلا أخطاء أو تحذيرات.

## 2026-04-10
### ما أُنجز
- نشر الدفعة الرابعة من ترجمة مقالات الألوكة إلى الإنجليزية داخل:
  - `src/content/articles/between-the-image-of-knowledge-and-its-reality-en.md`
  - `src/content/articles/will-you-forgive-him-on-the-day-of-resurrection-en.md`
  - `src/content/articles/among-the-etiquette-of-the-student-of-knowledge-with-the-quran-and-sunnah-en.md`
  - `src/content/articles/when-he-betrayed-the-trust-and-fell-into-heedlessness-en.md`
- إضافة `translationKey` إلى المقالات العربية الأصلية المقابلة لهذه الدفعة الرابعة لضمان استمرار الربط الصحيح بين النسختين.

### تحقق تقني
- `npm run check`: ناجح بعد إضافة الدفعة الرابعة من الترجمات الإنجليزية.

### الحالة الحالية
- ارتفع عدد المقالات الإنجليزية في `src/content/articles/` إلى `18`.
- ارتفع عدد مقالات الألوكة المترجمة إلى الإنجليزية إلى `15` مقالة عبر أول أربع دفعات.
- ظهرت أثناء مزامنة المحتوى رسائل `Duplicate id` عابرة لبعض المقالات العربية في هذه الجولة أيضًا، لكن نتيجة التحقق النهائية خرجت بلا أخطاء أو تحذيرات.

## 2026-04-10
### ما أُنجز
- نشر الدفعة الثالثة من ترجمة مقالات الألوكة إلى الإنجليزية داخل:
  - `src/content/articles/short-story-when-he-changed-they-changed-en.md`
  - `src/content/articles/where-are-we-driving-our-children-a-real-story-en.md`
  - `src/content/articles/the-white-hair-a-short-story-en.md`
  - `src/content/articles/real-story-when-slogans-faded-and-revelation-shone-en.md`
- إضافة `translationKey` إلى المقالات العربية الأصلية المقابلة لهذه الدفعة الثالثة لضمان استمرار الربط الصحيح بين النسختين.

### تحقق تقني
- `npm run check`: ناجح بعد إضافة الدفعة الثالثة من الترجمات الإنجليزية.

### الحالة الحالية
- ارتفع عدد المقالات الإنجليزية في `src/content/articles/` إلى `14`.
- ارتفع عدد مقالات الألوكة المترجمة إلى الإنجليزية إلى `11` مقالة عبر أول ثلاث دفعات.
- ظهرت أثناء مزامنة المحتوى رسائل `Duplicate id` عابرة لبعض المقالات العربية في هذه الجولة أيضًا، لكن نتيجة التحقق النهائية خرجت بلا أخطاء أو تحذيرات.

## 2026-04-10
### ما أُنجز
- نشر الدفعة الثانية من ترجمة مقالات الألوكة إلى الإنجليزية داخل:
  - `src/content/articles/a-note-on-the-book-accepting-reports-and-knowing-transmitters-en.md`
  - `src/content/articles/benefits-related-to-mamar-bin-rashid-and-his-coming-to-yemen-en.md`
  - `src/content/articles/a-subtle-point-on-gifting-the-reward-of-recitation-to-the-dead-en.md`
  - `src/content/articles/do-the-texts-encompass-all-emerging-events-en.md`
- إضافة `translationKey` إلى المقالات العربية الأصلية المقابلة لهذه الدفعة الثانية لضمان استمرار الربط الصحيح بين النسختين.

### تحقق تقني
- `npm run check`: ناجح بعد إضافة الدفعة الثانية من الترجمات الإنجليزية.

### الحالة الحالية
- ارتفع عدد المقالات الإنجليزية في `src/content/articles/` إلى `10`.
- ارتفع عدد مقالات الألوكة المترجمة إلى الإنجليزية إلى `7` مقالات عبر أول دفعتين.
- ظهرت أثناء مزامنة المحتوى رسائل `Duplicate id` عابرة لبعض المقالات العربية، لكن نتيجة التحقق النهائية خرجت بلا أخطاء أو تحذيرات.

## 2026-04-10
### ما أُنجز
- إنشاء صفحة عربية مجمعة لمقالات الألوكة داخل:
  - `src/pages/ar/fields/alukah/articles/index.astro`
  تعرض جميع مقالات الألوكة المستوردة داخل الموقع، مع أبرز التصنيفات والسلاسل.
- إنشاء صفحة مقابلة جاهزة للنسخة الإنجليزية داخل:
  - `src/pages/en/scholarly-fields/alukah/articles/index.astro`
  لتجميع المقالات الإنجليزية المترجمة من الألوكة كلما أُضيفت دفعات جديدة.
- ربط بوابة الألوكة العربية والإنجليزية بهذه الصفحات الجديدة داخل:
  - `src/pages/ar/fields/alukah/index.astro`
  - `src/pages/en/scholarly-fields/alukah/index.astro`
- تحديث `breadcrumbs` لهذه المسارات الجديدة داخل:
  - `config/breadcrumbs.ts`
- توسيع نموذج بيانات المقالات داخل:
  - `src/content.config.ts`
  بإضافة الحقل الاختياري:
  - `translationKey`
  لربط الترجمة العربية والإنجليزية للمقال نفسه حتى مع اختلاف الـ `slug`.
- تحديث منطق زر تبديل اللغة في:
  - `src/components/SiteHeader.astro`
  ليستخدم `translationKey` عند توفره في الربط بين المقال العربي ونظيره الإنجليزي.
- نشر أول دفعة ترجمة إنجليزية فعلية من مقالات الألوكة داخل:
  - `src/content/articles/empowerment-comes-only-through-servitude-en.md`
  - `src/content/articles/method-of-the-firmly-grounded-in-knowledge-en.md`
  - `src/content/articles/behind-the-walls-short-story-en.md`
- إضافة `translationKey` إلى المقالات العربية الأصلية المقابلة لهذه الدفعة الأولى لضمان عمل الربط ثنائي الاتجاه بين اللغتين.

### تحقق تقني
- `npm run check`: ناجح بعد إنشاء صفحة قائمة الألوكة، وإضافة أول دفعة ترجمة إنجليزية، وتوسيع منطق الربط بين اللغتين.

### الحالة الحالية
- أصبح الوصول إلى قائمة مقالات الألوكة داخل الموقع مباشرًا وواضحًا من خلال:
  - `/ar/fields/alukah/articles/`
- بدأت ترجمة الألوكة إلى الإنجليزية فعليًا، وأصبحت الصفحة:
  - `/en/scholarly-fields/alukah/articles/`
  جاهزة لعرض الدفعات المترجمة تباعًا.
- صار الانتقال بين العربية والإنجليزية في المقالات المترجمة الجديدة أكثر مرونة من السابق، ولم يعد مقيدًا بتطابق اسم `slug` فقط.

## 2026-04-10
### ما أُنجز
- تجهيز البنية الإنجليزية لقسم المقالات لاستقبال الترجمة المرحلية داخل:
  - `src/pages/en/articles/index.astro`
  - `src/pages/en/articles/series/index.astro`
  - `src/pages/en/articles/series/[series].astro`
- تحسين صفحة المقالات الإنجليزية لتعرض:
  - أحدث المقالات المنشورة
  - السلاسل الإنجليزية البارزة عند توفرها
  - رسالة واضحة عند غياب المواد الإنجليزية بدل ترك الصفحة أقرب إلى نموذج تمهيدي
- تحديث زر تبديل اللغة داخل:
  - `src/components/SiteHeader.astro`
  بحيث يتحقق من وجود المقال أو السلسلة في اللغة المقابلة قبل التحويل، ويعيد الزائر إلى:
  - `/en/articles/`
  - `/en/articles/series/`
  - `/ar/articles/`
  - `/ar/articles/series/`
  عند غياب النظير المترجم، بدل التوجيه إلى صفحة غير موجودة.
- تثبيت قرار العمل على ترجمة المقالات العربية إلى الإنجليزية على دفعات داخل المحادثة، مع تحديث:
  - `project-docs/current-status.md`
  - `project-docs/update-log.md`
  بعد كل جولة حتى يسهل الاستئناف عند انقطاع الاتصال.

### تحقق تقني
- `npm run check`: ناجح بعد تجهيز صفحات السلاسل الإنجليزية وتحسين زر تبديل اللغة، بدون أخطاء أو تحذيرات.

### الحالة الحالية
- صار الموقع الإنجليزي جاهزًا بنيويًا لاستقبال المقالات المترجمة والسلاسل الإنجليزية على دفعات.
- لم تبدأ بعد جولة الترجمة الفعلية للمقالات العربية نفسها؛ والمرحلة الحالية هي تثبيت المسار التقني والاستمرارية التشغيلية قبل إدخال المحتوى الإنجليزي بكثافة.

## 2026-04-10
### ما أُنجز
- إضافة صندوق واضح داخل صفحة المقال المفرد في اللغتين داخل:
  - `src/pages/ar/articles/[slug].astro`
  - `src/pages/en/articles/[slug].astro`
  لبيان أن المقال منشور أصلًا على جهة خارجية، مع رابط مباشر إلى المصدر عند توفر:
  - `sourceName`
  - `externalUrl`
- إنشاء أداة استيراد جديدة خاصة بأرشيف الكاتب في الألوكة داخل:
  - `scripts/import_alukah_author.py`
- تجهيز الأداة لتتعامل مع:
  - صفحات الكاتب المرقمة على الألوكة
  - ترقيم ASP.NET المعتمد على `postback`
  - استخراج العنوان والتاريخ والتصنيف والمتن والملخص
  - توليد ملفات Markdown متوافقة مع `Content Collections`
  - إضافة بيانات المصدر الأصلية:
    - `sourceName: "شبكة الألوكة"`
    - `externalUrl`
    - `articleType: "مقال خارجي"`
- تحسين الأداة أثناء التنفيذ لتكون أصلب عند الاستيراد الحقيقي، وذلك عبر:
  - إضافة رسائل تقدم مرحلية لكل صفحة ولكل مقال
  - تقصير مهلة الطلبات الشبكية لتفادي التعليق الصامت
  - تجاوز العناصر غير القابلة للاستيراد بدل إيقاف العملية كلها
  - تقصير `slug`ات العناوين الطويلة بما يمنع أخطاء `File name too long`
  - ترتيب السلاسل المستنتجة تلقائيًا من الأقدم إلى الأحدث بدل الاعتماد على ترتيب الأرشيف التنازلي
  - تنظيف تنسيق الـ `frontmatter` الناتج
- استيراد أرشيف الكاتب من الألوكة من الرابط:
  - `https://www.alukah.net/authors/view/home/16869/`
- عدد الصفحات التي قرأتها الأداة من أرشيف الكاتب: `5`
- عدد المداخل التي ظهرت في الأرشيف وقت الاستيراد: `150`
- عدد المقالات التي استوردت بنجاح إلى:
  - `src/content/articles/`
  هو `149` مقالًا عربيًا.
- تجاوز مدخل واحد لأنه صفحة مكتبة/PDF وليست صفحة مقال قابلة للاستيراد بنفس البنية:
  - `من واجبنا تجاه جريمة حرق المصحف (PDF)`
- التحقق من أن المقالات المستوردة من الألوكة أصبحت تعرض تلقائيًا الإشارة إلى النشر الأصلي والرابط الخارجي من داخل الموقع.
- حذف `4` ملفات مكررة نتجت من تشغيل تجريبي سابق قبل تثبيت سياسة تقصير `slug`ات المقالات الطويلة، حتى لا تتولد صفحات مكررة للمقال نفسه.
- مراجعة مرحلة ما بعد الاستيراد لمقالات الألوكة بهدف تحسين الفرز، وليس مجرد جلب المتن.
- تحديث منطق المستورد داخل:
  - `scripts/import_alukah_author.py`
  ليقوم بفرز سلاسل أوضح بدل السلسلة العامة `ملخص كتاب`.
- إضافة قواعد كشف صريحة داخل المستورد للسلاسل التالية:
  - `طريق المسلم إلى الله قبل رمضان`
  - `ملخص كتاب: لماذا لم أتشيع`
  - `ملخص كتاب: المجملات النافعات في مسائل العلم والتقليد والإفتاء والاختلافات`
  - `إتمام الرصف بذكر ما حوته سورة الصف من الأحكام والوصف`
- جعل ترتيب حلقات هذه السلاسل يعتمد على:
  - الترقيم الصريح في العنوان عند وجوده
  - أو تاريخ النشر عند غياب الترقيم
- إضافة تطبيع لبعض التصنيفات المتقاربة داخل المستورد، مثل:
  - `تفسير القرآن الكريم` -> `التفسير وعلوم القرآن`
  - `الآداب والأخلاق` -> `الرقائق والأخلاق والآداب`
- تحسين منطق `summary` داخل المستورد حتى لا تبقى بعض المقالات بملخصات عامة جدًا مثل:
  - `ملخص كتاب:`
- التحقق بعد المراجعة من أن سلاسل الألوكة الأوضح أصبحت كالآتي:
  - `إتمام الرصف بذكر ما حوته سورة الصف من الأحكام والوصف` بعدد `9`
  - `طريق المسلم إلى الله قبل رمضان` بعدد `8`
  - `ملخص كتاب: لماذا لم أتشيع` بعدد `7`
  - `ملخص كتاب: المجملات النافعات في مسائل العلم والتقليد والإفتاء والاختلافات` بعدد `5`
- إعادة تنظيف الملفات الطويلة التي سببت تصادمات أو مخرجات تجريبية جانبية أثناء إعادة تشغيل المستورد.
- تثبيت قاعدة عمل أوضح للمشروع: بعد كل دفعة استيراد كبيرة يجب تحديث:
  - `project-docs/current-status.md`
  - `project-docs/update-log.md`
  حتى يظل الاستئناف سهلًا إذا انقطعت الجلسة أو الشبكة.

### تحقق تقني
- `npm run build`: ناجح بعد إضافة صندوق النشر الأصلي داخل صفحات المقالات.
- `npm run build`: ناجح بعد استيراد أرشيف الألوكة أوليًا.
- `npm run build`: ناجح بعد تنظيف التكرارات الناتجة من التشغيل التجريبي، وأصبح البناء يولد `439` صفحة.
- `npm run build`: لا يزال ينجح بعد تحسين فرز سلاسل الألوكة، لكن مع بقاء تحذيرات `Duplicate id` أثناء مرحلة مزامنة المحتوى.

### الحالة الحالية
- صار لدى المشروع الآن مساران موثقان للاستيراد الخارجي:
  - `WordPress`
  - `الألوكة`
- أصبح أرشيف الألوكة حاضرًا داخل الموقع بوصفه محتوى داخليًا منظمًا، مع الحفاظ على الإشارة الواضحة إلى مصدر النشر الأصلي.
- ظهرت سلاسل أولية مستنتجة آليًا داخل بعض مواد الألوكة، مثل:
  - `طريق المسلم إلى الله قبل رمضان`
  - `ملخص كتاب: لماذا لم أتشيع`
  - `ملخص كتاب: المجملات النافعات في مسائل العلم والتقليد والإفتاء والاختلافات`
  - `إتمام الرصف بذكر ما حوته سورة الصف من الأحكام والوصف`
- بقيت ملاحظة تقنية واحدة تحتاج تتبعًا لاحقًا:
  - تحذيرات `Duplicate id` في مزامنة المحتوى
  رغم أن أسماء ملفات مقالات الألوكة نفسها لا تظهر مكررة مباشرة بعد التنظيف، مما يرجح وجود تصادم في طبقة التعريف أو التطبيع لا في عدد الملفات الظاهر فقط.

## 2026-04-09
### ما أُنجز
- تحسين سلوك الهيدر على الموبايل داخل:
  - `src/styles/global.css`
  عبر إلغاء `sticky` على الشاشات الصغيرة، وتخفيف تكدس عناصر الملاحة حتى لا يزاحم الهيدر بداية الصفحة عند التصفح من الهاتف.
- ترقية الهيدر على الهاتف إلى قائمة قابلة للفتح والإغلاق فعليًا عبر تحديث:
  - `src/components/SiteHeader.astro`
  - `src/styles/global.css`
  بحيث لم يعد الهيدر يحتل مساحة كبيرة ثابتة في أعلى الشاشة على الموبايل.
- تحديث المقال العربي المنشور بعنوان:
  - `المسلمُ قد يُستضعف، لكنَّه لا يهونُ على الله ما دام مؤمنًا قائمًا بالحق`
  داخل:
  - `src/content/articles/muslim-may-be-oppressed-but-not-humiliated-ar.md`
  اعتمادًا على النسخة المعدلة الواردة من ملف Word.
- إدخال التعديلات النصية والبنيوية الأحدث في المقال، بما شمل:
  - إضافة السطر التمهيدي الفرعي للمقال
  - إعادة تنظيم عدد من العناوين الداخلية
  - توسيع بعض الاقتباسات القرآنية والحديثية
  - تحديث عدد من المواضع التحريرية في المتن
- استخراج روابط سلسلة مقالات كاملة من ملف Word مرفوع من المستخدم، ثم استيرادها إلى الموقع من WordPress بوصفها مقالات داخلية منظمة.
- إضافة أداة استيراد محلية جديدة داخل:
  - `scripts/import_wordpress_series.py`
  تقوم بالآتي:
  - استخراج العناوين والروابط من ملف Word
  - جلب صفحات WordPress
  - استخراج متن المقال
  - توليد ملفات Markdown متوافقة مع `Content Collections`
- استيراد سلسلة:
  - `مختصر شرح  كتاب الرسالة للشافعي - شرح د. ياسر برهامي`
  وإنشاء `64` ملف مقال عربي جديد داخل:
  - `src/content/articles/al-risala-001-ar.md`
  إلى
  - `src/content/articles/al-risala-064-ar.md`
- تحديث صفحة أرشيف المقالات العربية داخل:
  - `src/pages/ar/articles/index.astro`
  لتعرض أحدث المواد بترتيب زمني أفضل، ولتعكس أن القسم أصبح يحتوي مواد منشورة فعلية لا مجرد نماذج أولية.
- توسيع نموذج بيانات المقالات داخل:
  - `src/content.config.ts`
  بإضافة:
  - `seriesSlug`
  - `seriesOrder`
  لدعم السلاسل على نحو أكثر تنظيمًا.
- تحديث أداة الاستيراد داخل:
  - `scripts/import_wordpress_series.py`
  بحيث تولّد حقول السلسلة والترتيب تلقائيًا في الاستيرادات القادمة.
- تحديث ملفات سلسلة `الرسالة` الحالية نفسها لإضافة:
  - `seriesSlug: "al-risala"`
  - `seriesOrder`
  لكل حلقة بحسب ترتيبها.
- إنشاء فهرس مستقل للسلاسل المقالية العربية داخل:
  - `src/pages/ar/articles/series/index.astro`
- إنشاء صفحة مستقلة لسلسلة `الرسالة` داخل:
  - `src/pages/ar/articles/series/[series].astro`
  مع توليد المسار:
  - `/ar/articles/series/al-risala/`
- تحديث صفحة المقال العربي المفرد داخل:
  - `src/pages/ar/articles/[slug].astro`
  لإظهار:
  - رابط فهرس السلسلة
  - الحلقة السابقة
  - الحلقة التالية
  عندما يكون المقال جزءًا من سلسلة.
- تحديث الصفحة الرئيسية العربية داخل:
  - `src/pages/ar/index.astro`
  لإبراز سلسلة `الرسالة` الجديدة كإضافة منشورة بارزة.
- تحديث منطق المسارات في:
  - `src/utils/content-routing.ts`
  لإضافة مسار موحد لصفحات السلاسل المقالية.
- تحسين منطق التحويل اللغوي في:
  - `src/components/SiteHeader.astro`
  للتعامل بأمان مع صفحات السلاسل الجديدة.
- توسيع أداة الاستيراد داخل:
  - `scripts/import_wordpress_series.py`
  لتقبل أيضًا ملفات روابط نصية مباشرة، لا ملفات Word فقط.
- إضافة دعم داخل الأداة نفسها لـ:
  - تحويل العناوين الرقمية إلى صيغة أوضح مثل `الدرس 00`
  - تجاوز الروابط المكسورة أثناء الاستيراد مع الإبلاغ عنها بدل إيقاف العملية كلها
- إضافة ملف روابط السلسلة الثانية داخل:
  - `project-docs/ahmad-al-naqeeb-risala-links.txt`
- استيراد سلسلة عربية ثانية بعنوان:
  - `ملخص شرح كتاب الرسالة - الشيخ د. أحمد النقيب`
  من روابط WordPress المباشرة.
- إنشاء `75` ملف مقال جديد لهذه السلسلة داخل:
  - `src/content/articles/al-risala-ahmad-naqeeb-001-ar.md`
  إلى
  - `src/content/articles/al-risala-ahmad-naqeeb-076-ar.md`
  مع غياب ملف `064` لأن رابط المصدر المقابل كان غير موجود.
- توليد صفحة سلسلة مستقلة جديدة تلقائيًا للمسار:
  - `/ar/articles/series/al-risala-ahmad-naqeeb/`
- تعميم إبراز السلاسل داخل الصفحة الرئيسية العربية في:
  - `src/pages/ar/index.astro`
  بحيث لا تبقى الواجهة مقصورة على سلسلة واحدة محددة.
- تخفيف أي لبس بصري متعلق بترتيب السلسلة في الواجهة عبر عدم إظهار رقم الترتيب الداخلي بوصفه رقم الحلقة داخل صفحة المقال المفرد وصفحة السلسلة.
- نشر مقال عربي معتمد جديد داخل أرشيف المقالات بعنوان:
  - `المسلمُ قد يُستضعف، لكنَّه لا يهونُ على الله ما دام مؤمنًا قائمًا بالحق`
- إضافة ملف المحتوى الجديد داخل:
  - `src/content/articles/muslim-may-be-oppressed-but-not-humiliated-ar.md`
- تعبئة بيانات النشر الأساسية للمقال، بما يشمل:
  - العنوان
  - تاريخ النشر
  - الوصف المختصر
  - التصنيف
  - نوع المقال
  - زمن القراءة
  - حالة النشر
- التحقق من نجاح البناء بعد إضافة المقال، والتأكد من توليد الصفحة الديناميكية للمسار:
  - `/ar/articles/muslim-may-be-oppressed-but-not-humiliated/`
- تثبيت توجيه تشغيلي جديد في مسار العمل يقضي بتحديث ملفات حالة المشروع دائمًا بعد كل جولة عمل مهمة.

### تحقق تقني
- `npm run build`: ناجح بعد إضافة المقال الجديد.
- `npm run build`: ناجح أيضًا بعد تحديث المقال وتحسين الهيدر على الموبايل.
- `npm run build`: ناجح بعد استيراد السلسلة الجديدة كاملة، وأصبح البناء يولد `121` صفحة.
- `npm run build`: ناجح بعد جولة التحسينات البنيوية للسلسلة، وأصبح البناء يولد `123` صفحة.
- `npm run build`: ناجح بعد استيراد السلسلة الثانية، وأصبح البناء يولد `199` صفحة.
- `npm run build`: ناجح أيضًا بعد إضافة سلسلة المخطوطات الجديدة.
- `npm run build`: ناجح أيضًا بعد إضافة الدورة الثانية في المخطوطات، وأصبح البناء يولد `211` صفحة.
- `npm run build`: ناجح أيضًا بعد إضافة الدورة الثالثة في المخطوطات، وأصبح البناء يولد `216` صفحة.
- `npm run build`: ناجح أيضًا بعد إضافة الدورة الرابعة في المخطوطات، وأصبح البناء يولد `220` صفحة.
- `npm run build`: ناجح أيضًا بعد إضافة الدورة الخامسة في المخطوطات، وأصبح البناء يولد `230` صفحة.
- `npm run build`: ناجح أيضًا بعد إضافة الدورة السادسة في المخطوطات، وأصبح البناء يولد `235` صفحة.
- `npm run build`: ناجح أيضًا بعد إضافة الدورة السابعة في المخطوطات، وأصبح البناء يولد `240` صفحة.
- `npm run build`: ناجح أيضًا بعد إضافة الدورة الثامنة في المخطوطات، وأصبح البناء يولد `266` صفحة.
- `npm run build`: ناجح أيضًا بعد تحديث صفحتي السيرة الذاتية بالعربية والإنجليزية، وظل البناء يولد `266` صفحة.
- `npm run build`: ناجح أيضًا بعد تحديث قسم الروابط الخارجية وإضافة المقالين المختصرين، وأصبح البناء يولد `288` صفحة.

### الحالة الحالية
- بدأ المشروع ينتقل من مرحلة البنية التأسيسية العامة إلى مرحلة إدخال المحتوى العربي المعتمد فعليًا.
- أصبح قسم المقالات العربية يحتوي الآن على مادة منشورة حقيقية إضافية إلى جانب المداخل السابقة.
- أصبحت نسخة هذا المقال المنشورة أقرب إلى الصيغة المعتمدة النهائية من جهة التحرير والبنية.
- تحسن سلوك التصفح على الهاتف في أعلى الصفحة، ولم يعد الهيدر يثبت فوق المحتوى أو يشغل نصف الشاشة دون إمكان إغلاقه.
- أصبح أرشيف المقالات العربية يحتوي الآن على سلسلة كبيرة مستوردة ومنظمة داخليًا بدل الاعتماد على الروابط الخارجية وحدها.
- أصبح لدى المشروع مسار عملي شبه آلي لتكرار الاستيراد لاحقًا من WordPress كلما زُوّدنا بملف روابط مشابه.
- أصبحت السلسلة المستوردة الآن كيانًا واضحًا داخل الموقع، لا مجرد مجموعة مقالات متجاورة في الأرشيف.
- صار الانتقال بين حلقات السلسلة أوضح كثيرًا، وصارت نقطة الدخول إليها موجودة من الأرشيف ومن الصفحة الرئيسية أيضًا.
- أصبح مسار إدخال السلاسل التالية أسرع بكثير، لأننا لم نعد نحتاج إلى ملف Word منسق خصيصًا؛ تكفي الآن قائمة روابط نصية مباشرة.
- السلسلة الثانية أُدرجت بنجاح تقريبًا كاملة، مع استثناء رابط واحد مكسور في المصدر نفسه:
  - `https://f3lam.wordpress.com/2024/12/28/63`
- إضافة تنبيه تنظيمي داخل صفحة سلسلة أحمد النقيب يوضح للزائر أن الدرس `63` مفقود من المصدر الخارجي نفسه.
- تعديل اسم سلسلة د. ياسر برهامي في ملفات المحتوى والوثائق من:
  - `شرح مختصر لكتاب الرسالة للشافعي - شرح د. ياسر برهامي`
  إلى:
  - `مختصر شرح  كتاب الرسالة للشافعي - شرح د. ياسر برهامي`
- استيراد سلسلة ثالثة من ملف Word بعنوان:
  - `ملخص الدورة الأولى في علوم المخطوطات: مهارات وأدوات قراءة المخطوط العربي - الشيخ صالح الأزهري`
- إنشاء `4` ملفات مقال جديدة لهذه السلسلة داخل:
  - `src/content/articles/manuscript-skills-course-001-ar.md`
  إلى
  - `src/content/articles/manuscript-skills-course-004-ar.md`
- التأكد من دخول السلسلة الجديدة تلقائيًا ضمن فهرس السلاسل الحالي بفضل البنية التي جرى إعدادها سابقًا.
- استيراد سلسلة رابعة من ملف Word بعنوان:
  - `الدورة الثانية: قراءة في مخطوطات عتاق - الشيخ صالح الأزهري`
- إنشاء `6` ملفات مقال جديدة لهذه السلسلة داخل:
  - `src/content/articles/manuscript-atiq-course-001-ar.md`
  إلى
  - `src/content/articles/manuscript-atiq-course-006-ar.md`
- التأكد من دخول الدورة الثانية في المخطوطات تلقائيًا إلى فهرس السلاسل الحالي دون الحاجة إلى تخصيص بنيوي جديد.
- استيراد سلسلة خامسة من ملف Word بعنوان:
  - `الدورة الثالثة: قيود الوقف والتملك والمطالعة في المخطوط العربي، عناصر البناء ومهارات التحليل - الشيخ صالح الأزهري`
- إنشاء `4` ملفات مقال جديدة لهذه السلسلة داخل:
  - `src/content/articles/manuscript-waqf-course-001-ar.md`
  إلى
  - `src/content/articles/manuscript-waqf-course-004-ar.md`
- التأكد من دخول الدورة الثالثة في المخطوطات تلقائيًا إلى فهرس السلاسل الحالي دون الحاجة إلى أي تعديل بنيوي جديد.
- استيراد سلسلة سادسة من ملف Word بعنوان:
  - `الدورة الرابعة: السماعات المثبتة على المخطوطات - البناء، والإفادة، ومهارات التحليل - الشيخ صالح الأزهري`
- إنشاء `3` ملفات مقال جديدة لهذه السلسلة داخل:
  - `src/content/articles/manuscript-samaat-course-001-ar.md`
  إلى
  - `src/content/articles/manuscript-samaat-course-003-ar.md`
- التأكد من دخول الدورة الرابعة في المخطوطات تلقائيًا إلى فهرس السلاسل الحالي دون الحاجة إلى أي تعديل بنيوي جديد.
- استيراد سلسلة سابعة من ملف Word بعنوان:
  - `الدورة الخامسة: قراءة في سماعات مخطوطات نفيسة - الشيخ صالح الأزهري`
- إنشاء `9` ملفات مقال جديدة لهذه السلسلة داخل:
  - `src/content/articles/manuscript-nafisa-samaat-course-001-ar.md`
  إلى
  - `src/content/articles/manuscript-nafisa-samaat-course-009-ar.md`
- التأكد من دخول الدورة الخامسة في المخطوطات تلقائيًا إلى فهرس السلاسل الحالي دون الحاجة إلى أي تعديل بنيوي جديد.
- استيراد سلسلة ثامنة من ملف Word بعنوان:
  - `الدورة السادسة: ضوابط وقرائن التعرف على اسم الناسخ وتاريخ النسخ في المخطوطات العربية - الشيخ صالح الأزهري`
- إنشاء `4` ملفات مقال جديدة لهذه السلسلة داخل:
  - `src/content/articles/manuscript-copyist-course-001-ar.md`
  إلى
  - `src/content/articles/manuscript-copyist-course-004-ar.md`
- التأكد من دخول الدورة السادسة في المخطوطات تلقائيًا إلى فهرس السلاسل الحالي دون الحاجة إلى أي تعديل بنيوي جديد.
- استيراد سلسلة تاسعة من ملف Word بعنوان:
  - `الدورة السابعة: دورة دراسة النسخ الخطية مسارات ومهارات - الشيخ صالح الأزهري`
- إنشاء `4` ملفات مقال جديدة لهذه السلسلة داخل:
  - `src/content/articles/manuscript-handwriting-course-001-ar.md`
  إلى
  - `src/content/articles/manuscript-handwriting-course-004-ar.md`
- التأكد من دخول الدورة السابعة في المخطوطات تلقائيًا إلى فهرس السلاسل الحالي دون الحاجة إلى أي تعديل بنيوي جديد.
- استيراد سلسلة عاشرة من ملف Word بعنوان:
  - `الدورة الثامنة - إتقان علم المخطوطات - الشيخ صالح الأزهري`
- إنشاء `25` ملف مقال جديد لهذه السلسلة داخل:
  - `src/content/articles/manuscript-mastery-course-001-ar.md`
  إلى
  - `src/content/articles/manuscript-mastery-course-025-ar.md`
- التأكد من دخول الدورة الثامنة في المخطوطات تلقائيًا إلى فهرس السلاسل الحالي دون الحاجة إلى أي تعديل بنيوي جديد.
- تحديث صفحة السيرة الذاتية العربية داخل:
  - `src/pages/ar/cv/index.astro`
  لتتحول من صفحة تمهيدية إلى سيرة فعلية تشمل البيانات الشخصية، والمؤهلات، والتدرج الوظيفي، والاهتمامات الشرعية، وبيانات التواصل.
- تحديث صفحة السيرة الذاتية الإنجليزية داخل:
  - `src/pages/en/cv/index.astro`
  لتوازي النسخة العربية في البنية والمحتوى، مع صياغة إنجليزية مبنية على النص المرسل والملف الأكاديمي المرفق.
- الاستفادة من الملف:
  - `/home/helghareeb/Downloads/Haitham_El-Ghareeb.pdf`
  في استكمال بيانات المؤهلات العلمية، والتدرج الوظيفي، والجوائز، والروابط المهنية.
- استبدال المداخل التجريبية في قسم:
  - `src/content/externalLinks/`
  بمداخل فعلية بالعربية والإنجليزية لروابط أكاديمية ومؤسسية ونشرية واجتماعية مرتبطة بالحضور العلمي المنشور خارج الموقع.
- إضافة مداخل جديدة موصوفة لروابط من:
  - موقع كلية الحاسبات والمعلومات بجامعة المنصورة
  - منصة MyMans
  - شبكة الألوكة
  - منصة مداد
  - مكتبة نور
  - Facebook
  - X
  - طريق الإسلام
- إضافة ملخصين داخليين جديدين لمقالين منشورين على طريق الإسلام، مع نظيرين إنجليزيين لهما، داخل أرشيف المقالات.
- ربط مداخل مقالي طريق الإسلام من قسم الروابط الخارجية بصفحات مختصرة داخل الموقع نفسه، بحيث أصبح للقارئ مدخل داخلي موجز إلى المقال إلى جانب الرابط الخارجي الأصلي.
- تحديث:
  - `src/pages/ar/external-links/index.astro`
  - `src/pages/en/external-links/index.astro`
  لعرض الأرشيف الفعلي الكامل للروابط الخارجية بدل الاقتصار على عينات تأسيسية محدودة.
- تحديث:
  - `src/pages/ar/index.astro`
  - `src/pages/en/index.astro`
  لإظهار عدة روابط خارجية مميزة وربط بطاقاتها بصفحاتها الداخلية.
- أصبحت ملاحظة الدرس المفقود ظاهرة داخل صفحة السلسلة نفسها بدل أن تبقى معلومة داخلية فقط.
- دخلت سلسلة المخطوطات الجديدة إلى الموقع بنجاح، وأصبح مسار استيراد السلاسل من الملفات المرفوعة مستقرًا وعمليًا.
- أصبح بالإمكان الآن إدخال دورات متتابعة في علوم المخطوطات على البنية نفسها دون أي تعديل إضافي في الكود.
- توثيق الحالة التشغيلية للمشروع أصبح جزءًا ثابتًا من سير العمل، لا ملاحظة مؤقتة فقط.

### الخطوة التالية
- متابعة إدخال المقالات المعتمدة التالية بالطريقة نفسها، مع تحديث ملفات الحالة والسجل بعد كل دفعة.
- بدء استيراد سلسلة المقالات من الروابط الخارجية إذا زوّدنا المستخدم بها.
- مراجعة عناوين وملخصات السلسلة الجديدة وتحسين تسمية المسارات إذا قررنا لاحقًا الانتقال من الأرقام المتسلسلة إلى slugs وصفية أكثر تفصيلًا.
- بدء استيراد السلسلة التالية على المسار نفسه بعد أن أصبحت البنية جاهزة ومجربة عمليًا.
- متابعة السلسلة التالية مباشرة بالطريقة نفسها، أو الرجوع لاحقًا لمراجعة الرابط المفقود إن توفرت نسخة صحيحة له.
- مواصلة استيراد السلاسل التالية بالطريقة نفسها، سواء عبر ملف Word أو عبر قائمة روابط مباشرة.

## 2026-04-08
### ما أُنجز
- مراجعة المستودع والوثائق المرجعية كاملة قبل استئناف العمل.
- تثبيت الفجوة بين خريطة المشروع المعتمدة والتنفيذ الحالي بوصفها أولوية التنفيذ التالية.
- توسيع الملاحة الفعلية في الموقع لتشمل:
  - المجالات العلمية
  - المشروعات
  - الوسائط
  - الروابط الخارجية
  - تواصل
- إنشاء الصفحات التأسيسية لهذه الأقسام بالعربية والإنجليزية.
- إنشاء صفحة مستقلة للمسار التعليمي المقترح بالعربية والإنجليزية.
- إنشاء بوابة `المجالات العلمية` وصفحة `Scholarly Fields` وربطهما بالملاحة.
- إنشاء الصفحات الفرعية الفعلية للمجالات العلمية المتخصصة بالعربية:
  - الدراسات الإسلامية
  - الدفاع عن السنة والشبهات
  - الألوكة
  - المخطوطات
  - الذكاء الاصطناعي والتراث الإسلامي
  - التحكيم العلمي
  - التعليم الإلكتروني للعلوم الإسلامية
- إنشاء الصفحات الفرعية المناظرة بالإنجليزية.
- ربط بطاقات المجالات العلمية بهذه الصفحات الفرعية.
- تحديث زر التبديل بين العربية والإنجليزية ليغطي الصفحات الجديدة، بما فيها صفحات المجالات الفرعية.
- إنشاء ملف حالة مرجعي مختصر داخل:
  - `project-docs/current-status.md`
  ليُحدَّث مع كل جولة مهمة من العمل.
- توسيع `Content Collections` داخل `src/content.config.ts` لتشمل:
  - `media`
  - `externalLinks`
  - `fields`
- إنشاء مداخل محتوى أولية لهذه المجموعات الجديدة لتفعيل البنية المنظمة من الآن.
- تحديث الصفحة الرئيسية العربية والإنجليزية بحيث تبرز:
  - المجالات العلمية
  - المشروعات
  - الوسائط
  - الروابط الخارجية
  إلى جانب الكتب والتحقيقات والمقالات.
- تحديث الفوتر ليعكس الأقسام الأساسية وأقسام التوسع بدل الاكتفاء بالبنية القديمة.
- إضافة مكوّن `breadcrumbs` موحد يظهر في الصفحات الداخلية لرفع وضوح التنقل.
- إنشاء صفحة `Site Index` / `دليل الموقع` في اللغتين كفهرس عام للبنية الحالية.
- ربط دليل الموقع بالفوتر وتحديث زر التبديل بين العربية والإنجليزية ليشمل هذه الصفحة أيضًا.
- إعادة تنظيم الهيدر بصريًا بحيث لا تظهر كل الروابط بالوزن نفسه:
  - صف/مستوى للروابط الأساسية
  - صف/مستوى للروابط الثانوية الخاصة بالتوسع
- إضافة رابط مباشر إلى `Site Index` / `دليل الموقع` داخل الهيدر نفسه.
- تحسين أنماط CSS الخاصة بالهيدر لتبقى القراءة أوضح على الشاشات الكبيرة والصغيرة.
- إضافة تمايز بصري أوضح بين أنواع الصفحات المختلفة:
  - `hero--home` للصفحة الرئيسية
  - `hero--portal` للبوابات الجامعة
  - `hero--detail` للصفحات الفرعية المتخصصة
- إضافة شارات تعريفية خفيفة داخل بعض الصفحات لشرح طبيعة المسار أو وظيفته بصريًا.
- تحسين بطاقات المجالات العلمية في الصفحة الرئيسية والبوابات لتظهر بصمة أوضح من البطاقات العادية.
- ترقية قوالب صفحات الكيانات الأساسية في اللغتين:
  - الكتب
  - التحقيقات / Critical Editions
  - المشروعات / Projects
  - الوسائط / Media
- إضافة بنية عرض أوضح لهذه الصفحات عبر:
  - `entity-summary`
  - `entity-panel`
  - `entity-meta-grid`
  - `entity-card`
- ربط صفحات الوسائط فعليًا بمجموعة `media` بدل الاكتفاء بالنصوص العامة.
- إنشاء أداة مساعدة لمسارات المحتوى داخل:
  - `src/utils/content-routing.ts`
- إنشاء مكوّن مشترك لعرض صفحات العناصر المفردة داخل:
  - `src/components/EntityEntryPage.astro`
- إنشاء صفحات ديناميكية مفردة للآتي في العربية والإنجليزية:
  - الكتب
  - التحقيقات / Critical Editions
  - المشروعات / Projects
  - الوسائط / Media
- ربط بطاقات صفحات الأرشيف بهذه الصفحات المفردة الجديدة لتصبح تجربة التصفح أعمق وأكثر طبيعية.
- توسيع `src/content.config.ts` ليشمل حقول بيانات أغنى في الكتب والتحقيقات والمشروعات والوسائط.
- تحديث المداخل التجريبية الحالية بهذه الحقول الجديدة بدل الاقتصار على:
  - `title`
  - `summary`
  - `status`
- تحديث مكوّن `EntityEntryPage` لعرض الروابط الخارجية ضمن البيانات الموجزة عند وجودها.
- إظهار بعض الحقول الجديدة داخل بطاقات الأرشيف والصفحات المفردة، مثل:
  - نوع العمل
  - السنة
  - الناشر
  - نوع المصدر
  - المجال
  - المنصة
- توسيع نموذج بيانات `articles` ليشمل حقولًا إضافية مثل:
  - `sourceName`
  - `articleType`
  - `readingTime`
  - `externalUrl`
- توسيع نموذج بيانات `externalLinks` ليشمل:
  - `linkType`
  - `sourceName`
- إعادة بناء أرشيف المقالات في اللغتين ليستخدم القالب الأحدث نفسه وروابط الصفحات المفردة.
- إعادة بناء قسم الروابط الخارجية في اللغتين ليعرض روابط موصوفة وبطاقات قابلة للتوسعة.
- إنشاء صفحات مفردة للمقالات والروابط الخارجية وربطها بالأرشيفات.
- تحسين منطق زر تبديل اللغة داخل `src/components/SiteHeader.astro` ليشمل المسارات الديناميكية للصفحات المفردة، مثل:
  - المقالات
  - الكتب
  - التحقيقات
  - المشروعات
  - الوسائط
  - الروابط الخارجية

### تحقق تقني
- `npm run build`: ناجح بعد إضافة الأقسام والصفحات الجديدة.
- `npm run check`: ناجح بدون أخطاء أو تحذيرات أو ملاحظات.

### الحالة الحالية
- أصبح الهيكل التنفيذي للموقع أقرب بكثير إلى خريطة المشروع المعتمدة في الوثائق.
- أصبحت البنية التنظيمية للمحتوى أوضح من السابق، ولم تعد الصفحة الرئيسية مقصورة على الأقسام الأولى فقط.
- أصبحت تجربة التصفح أوضح بفضل مسارات التنقل الداخلية وصفحة الدليل العام.
- أصبح الهيدر أكثر هدوءًا وتنظيمًا بعد فصل الروابط الأساسية عن روابط التوسع.
- أصبحت الصفحة الرئيسية والبوابات والصفحات التخصصية أقل تشابهًا من الناحية البصرية.
- أصبحت صفحات الكيانات الكبرى أقرب إلى قوالب جاهزة للبيانات الفعلية عند بدء إدخال المحتوى الحقيقي.
- أصبح للموقع الآن عمق تنقل حقيقي داخل أقسام الكتب والتحقيقات والمشروعات والوسائط عبر صفحات عناصر مفردة.
- أصبح نموذج البيانات نفسه أنضج وأكثر قربًا من الاحتياج الفعلي للمحتوى النهائي.
- أصبحت الأنواع الرئيسية في الموقع كلها تقريبًا مغطاة الآن ببنية متقاربة من حيث:
  - الأرشيف
  - الصفحة المفردة
  - الحقول الأساسية
- أصبحت تجربة الانتقال بين العربية والإنجليزية أكثر اتساقًا حتى داخل عدد كبير من الصفحات المفردة الجديدة.
- لا تزال أغلب الصفحات الجديدة بصياغة تأسيسية تمهيدية، وتنتظر المحتوى العلمي الحقيقي المعتمد.

### الخطوة التالية
- إدخال محتوى حقيقي معتمد في الأقسام الجديدة ذات الأولوية، أو
- توسيع الاعتماد على البنية المنظمة الجديدة في الأقسام المختلفة بدل النصوص اليدوية كلما أمكن.

## 2026-04-04
### ما أُنجز
- بدء نقل المشروع من الصفحة القديمة إلى موقع علمي شخصي جديد.
- اعتماد GitHub Pages منصة نشر للموقع.
- اعتماد التوجه العام: موقع حديث هجين بين الأكاديمي والتراثي.
- اعتماد البنية الثنائية للغات: العربية والإنجليزية.
- اعتماد خريطة الموقع الأولية ثم تحديثها وفق قرارات المشروع.
- اعتماد فصل الكتب عن التحقيقات.
- اعتماد أقسام مستقلة للمخطوطات، والدفاع عن السنة والشبهات، والذكاء الاصطناعي والتراث الإسلامي، والتعليم الإلكتروني للعلوم الإسلامية، والتحكيم العلمي، والمشروعات العلمية، والوسائط.
- اعتماد قسم مستقل للألوكة، مع إمكان التصنيف والسلاسل.
- اعتماد قسم المسار التعليمي المقترح لطالب العلم.
- اعتماد قسم الروابط الخارجية.
- اعتماد أن التحكيم العلمي سيعرض عرضًا مختصرًا عامًا للرسائل والأعمال المحكمة.
- رفع ملفات التوثيق الأساسية إلى المستودع داخل `project-docs/`.

### الملفات المضافة إلى المستودع
- `project-docs/project-plan.md`
- `project-docs/site-map.md`
- `project-docs/execution-method.md`
- `project-docs/home-page-plan.md`
- `project-docs/navigation-structure.md`
- `project-docs/technical-architecture.md`
- `project-docs/update-log.md`

### قرارات تقنية
- عدم الاكتفاء بترميم الموقع القديم.
- التوجه إلى إعادة بناء منظمة من الصفر.
- اعتماد Astro إطارًا عمليًا نهائيًا مقترحًا للبناء.
- اعتماد GitHub Actions مع GitHub Pages للنشر.
- اعتماد Markdown/MDX وContent Collections لإدارة المحتوى.

### ملاحظات
- نُصّا `README.md` و`LICENSE` الجدد جرى إعدادهما من جهة المحتوى، ويجري العمل على استبدال الملفين القديمين في المستودع ضمن المسار التنفيذي المناسب.
- ستُربط الوسائط الثقيلة خارجيًا عند الحاجة بدلًا من رفعها داخل المستودع مباشرة.

### الخطوة التالية
- إنشاء الهيكل الأساسي الجديد للمشروع داخل المستودع.
- إعداد المجلدات الرئيسة للمحتوى والواجهة والإعدادات والأصول.
- متابعة تجهيز هوية المستودع وملفات البداية.

---

## 2026-04-05
### ما أُنجز
- إعادة بناء الواجهة العامة للموقع على Astro بصفحات عربية وإنجليزية قابلة للتصفح.
- إنشاء هيدر وفوتر موحدين، وتفعيل التبديل بين العربية والإنجليزية.
- حذف بقايا الموقع القديم من المستودع وعدم الاعتماد عليه بعد الآن.
- تحديث `README.md` و`LICENSE` بما يعبر عن المشروع الحالي بدل القالب القديم.
- بناء الصفحة الرئيسية العربية والإنجليزية بصورة حديثة ومنظمة.
- إدخال نصوص تعريفية أولية في صفحات:
  - النبذة
  - السيرة الذاتية
  - الكتب
  - التحقيقات
  - المقالات
- إنشاء Content Collections فعلية للمقالات والكتب والتحقيقات والمشروعات داخل `src/content/`.
- إدخال عناصر محتوى أولية بالعربية والإنجليزية لتكون قابلة للتعديل لاحقًا.
- ربط صفحات الكتب والتحقيقات والمقالات بالمحتوى الفعلي بدل الاكتفاء بالنصوص الثابتة.
- ربط الصفحة الرئيسية بالمحتوى الفعلي لعرض نماذج الكتب والتحقيقات والمقالات تلقائيًا.
- تجهيز Workflow للنشر إلى GitHub Pages عبر GitHub Actions داخل:
  - `.github/workflows/deploy.yml`
- تحديث `.gitignore` ليهمل:
  - `.astro`
  - `dist`
- إزالة `dist/` من تتبع git تمهيدًا لاعتماد النشر التلقائي عبر Actions بدل رفع البناء يدويًا.

### تحقق تقني
- `npm install`: تم بنجاح.
- `npm run build`: ناجح.
- `npm run check`: ناجح.
- النتيجة الحالية: لا توجد أخطاء أو تحذيرات أو ملاحظات من Astro check.

### ما بقي قبل ظهور الموقع الجديد على الإنترنت
- عمل `git add` ثم `git commit` ثم `git push` إلى الفرع `master`.
- تفعيل GitHub Pages من إعدادات المستودع بحيث يكون المصدر:
  - `GitHub Actions`
- انتظار نجاح Workflow النشر داخل تبويب `Actions`.

### عائق اليوم
- فشل `git push` بسبب عدم استخدام Token أو SSH مع GitHub.
- كلمة المرور العادية لم تعد مدعومة من GitHub لعمليات git عبر HTTPS.

### أول خطوة غدًا
- إنشاء Personal Access Token أو ضبط SSH.
- ثم تنفيذ:
  - `git add .`
  - `git commit -m "Launch new Astro-based scholarly website"`
  - `git push origin master`
- ثم التحقق من صفحة `Actions` وصفحة `Pages` حتى يظهر الموقع الجديد على:
  - `https://helghareeb.github.io`

### ملاحظة مهمة
- المحتوى المُدخل حاليًا أولي ومقصوده تجهيز البنية والنصوص الأساسية، وسيُراجع لاحقًا من المستخدم لتصحيح الصياغات والبيانات العلمية الدقيقة.

---

## 2026-04-10
### ما أُنجز
- تنفيذ جولة تحريرية مخصصة لتقليل عبارات `placeholder` والصياغات المؤقتة في الصفحات العربية الأكثر ظهورًا.
- تحسين النصوص في صفحات:
  - `src/pages/ar/about/index.astro`
  - `src/pages/ar/fields/index.astro`
  - `src/pages/ar/learning-path/index.astro`
  - `src/pages/ar/contact/index.astro`
  - `src/pages/ar/books/index.astro`
  - `src/pages/ar/editions/index.astro`
  - `src/pages/ar/projects/index.astro`
  - عدد من صفحات المجالات الفرعية العربية
  - `src/pages/ar/external-links/index.astro`
  - `src/pages/ar/index.astro`
- إزالة عدد من العبارات التي كانت تصف الصفحات بأنها أُنشئت فقط لتثبيت المسار أو أنها ستُملأ لاحقًا، واستبدالها بصياغة تصف القيمة الحالية للمحتوى.
- تحسين بعض بطاقات المحتوى العربية التي كانت لا تزال تجريبية بوضوح في:
  - `src/content/fields/`
  - `src/content/books/`
  - `src/content/editions/`
  - `src/content/projects/`
  - `src/content/media/`
  - `src/content/articles/tahqiq-and-knowledge-ordering-ar.md`

### تحقق تقني
- `npm run build`: ناجح.
- ما زالت تحذيرات `Duplicate id` تظهر أثناء مزامنة المحتوى في بعض مجموعات `fields` و`books` و`projects`، لكنها لا تمنع البناء حتى الآن.

### الأثر
- الواجهة العربية أصبحت أقل إحساسًا بأنها تحت الإنشاء، خصوصًا في صفحات النبذة، والمجالات، والكتب، والتحقيقات، والتواصل، والمشروعات.
- بقيت بعض البطاقات التمهيدية المحدودة في المحتوى الثانوي، ويمكن معالجتها لاحقًا على دفعات دون ضغط.

### الخطوة التالية
- استكمال تنظيف البطاقات التمهيدية المتبقية في المحتوى الثانوي أو النسخة الإنجليزية، أو
- تخصيص جولة مستقلة لتشخيص تحذيرات `Duplicate id` وإنهائها نهائيًا.

### تحديث لاحق في اليوم نفسه
- تنفيذ جولة على حساب GitHub الشخصي `helghareeb` لاستخراج المستودعات العامة التي تمثل كتبًا أو مشاريع كتب منشورة.
- قراءة ملفات `README.md` للمستودعات الأوضح صلة بالنشر العلمي، واختيار الأعمال المناسبة للإدراج داخل الموقع.
- إضافة 4 أعمال جديدة إلى قسم الكتب بالعربية والإنجليزية، اعتمادًا على المستودعات التالية:
  - `helghareeb/tabary-01`
  - `helghareeb/resala-shafi-huessein`
  - `helghareeb/resala-shafi-samy`
  - `helghareeb/muslim-la-yahon`
- إضافة رابط خارجي موصوف يجمع مستودعات الكتب المنشورة على GitHub داخل:
  - `src/content/externalLinks/github-books-ar.md`
  - `src/content/externalLinks/github-books-en.md`
- أصبحت هذه الأعمال تظهر ضمن قسم الكتب، مع روابط مباشرة إلى GitHub بوصفه منصة الاستضافة أو النشر.

### تحديث لاحق إضافي
- بناءً على طلب المستخدم، أُضيف مستودعا `helghareeb/e-Commerce` و`helghareeb/DSS` إلى قسم الكتب الإنجليزي فقط.
- أضيف الملفان:
  - `src/content/books/ai-driven-ecommerce-systems-en.md`
  - `src/content/books/decision-support-systems-book-en.md`
- صار قسم الكتب الإنجليزي يضم أيضًا كتبًا أكاديمية تقنية منشورة على GitHub إلى جانب الأعمال السابقة.

### تحديث لاحق إضافي
- بناءً على طلب المستخدم، أُضيف كتاب `تحريم الاختلاط ووجوب الحجاب` إلى قسم الكتب العربي اعتمادًا على مستودع:
  - `helghareeb/hijab-ekhtelat`
- أضيف الملف:
  - `src/content/books/hijab-and-mixed-gathering-ar.md`
- أصبح الكتاب ظاهرًا ضمن قسم الكتب العربي مع رابط مباشر إلى GitHub.

### تحديث لاحق إضافي
- تنفيذ جولة جديدة على صفحات مكتبة نور ومداد والألوكة المرتبطة بالمؤلف.
- إضافة الكتب العربية غير الموجودة من مكتبة نور داخل قسم الكتب:
  - `مِن واجبنا تجاه جريمة حرق المصحف`
  - `مِن واجبنا تجاه جريمة حرق المصحف - شرائح العرض`
  - `ملخص في معجزة رحلة الإسراء والمعراج`
  - `الاختلاط بين الرجال والنساء - شرائح العرض`
- إضافة رابط خارجي عربي مستقل لكتاب `واجبنا تجاه جريمة حرق المصحف` على مداد داخل:
  - `src/content/externalLinks/midad-burning-quran-book-ar.md`
- إضافة رابط خارجي عربي مستقل لظهور كتاب `من واجبنا تجاه جريمة حرق المصحف (PDF)` داخل مكتبة الألوكة في:
  - `src/content/externalLinks/alukah-burning-quran-book-ar.md`
- تعديل صفحة الكتب الإنجليزية والواجهة الإنجليزية لترتيب الكتب بالأحدث أولًا، مع تفضيل الأعمال المنشورة أو الجاهزة للنشر على البطاقات المؤقتة.

### تحديث لاحق إضافي
- تنفيذ جولة فرز أخرى على بقية المستودعات العامة في GitHub لتمييز ما يصلح أن يظهر مشروعًا أو مادة تعليمية بدل الكتب.
- تحديث مشروع الموقع الشخصي نفسه ليرتبط بمستودعه الحقيقي:
  - `https://github.com/helghareeb/helghareeb.github.io`
- إضافة مستودع `helghareeb/iv` إلى قسم المشروعات بالعربية والإنجليزية بوصفه مشروعًا تعليميًا رقميًا متعلقًا بمقرر Information Visualization.

### تحديث لاحق إضافي
- إضافة صفحات الحضور البحثي الخارجي إلى قسم الروابط الخارجية بالعربية والإنجليزية:
  - مقال Nature Scientific Reports
  - Google Scholar
  - ScholarGPS
  - IEEE Xplore author page
  - ORCID
  - GitHub profile
- تحديث السيرة الذاتية الإنجليزية لتضمين هذه الروابط المهنية والبحثية مباشرة ضمن قسم الروابط وقسم مستقل موجز عن الحضور البحثي.

### تحديث لاحق إضافي
- تنفيذ جولة مخصصة لمعالجة تحذيرات `Duplicate id` في Astro.
- التحقق من أن ملفات `src/content/` نفسها لا تحتوي على تكرار فعلي في الأسماء أو المسارات.
- حذف مجلد الكاش المولد `.astro` ثم إعادة تشغيل:
  - `npm run build`
- النتيجة: اختفت تحذيرات `Duplicate id` تمامًا، وأصبح البناء ينجح من جديد دون تلك التحذيرات، ما يرجح أن السبب كان بيانات كاش متراكمة لا تكرارًا حقيقيًا في المحتوى الحالي.

### تحديث 2026-10-11
- استيراد 19 مقالًا جديدًا من صفحة المؤلف على الألوكة (من «واسطة العقد» حتى «سلسلة الميزان (2)»)، وربط مقال «المسلم قد يستضعف...» الموجود أصلًا في الموقع بنسخته على الألوكة؛ فصار الموقع يغطي كل ما نُشر على الألوكة (169 مادة) بالعربية والإنجليزية.
- إضافة نسخ إنجليزية داخلية للمقالات العشرين، مرتبطة بالعربية عبر `translationKey`.
- سلسلة جديدة: «سلسلة الميزان: كيف نزن الشبهات» / The Mizan Series.
- إصلاح الحواشي في 54 مقالًا قديمًا: كانت روابطها تشير إلى الصفحة الرئيسة للألوكة وكانت نصوص الحواشي مفقودة أو ملتصقة؛ أعيد بناؤها حواشي Markdown حقيقية من صفحات الألوكة الأصلية.
- حقل جديد اختياري `alternateLinks` للمقالات يُعرض تحت رابط الألوكة («منشور أيضًا على»)، وأضيف لمقالين منشورين على طريق الإسلام.
- كتب: Information Storage and Retrieval، وFundamentals of Information Systems، وكتاب DSA27، و«أولى جامعة» (ع/إ)، ورابط الألوكة لكتاب «المسلم لا يهون».
- السيرة الذاتية (ع/إ): مدير تحرير مجلة المنصورة لعلوم الحاسبات والمعلومات (MJCIS) منذ 24 سبتمبر 2026، وعضو هيئة التحرير منذ أبريل 2023، وقسم لأحدث الأبحاث يشمل ورقة IEEE Access المقبولة في 8 أكتوبر 2026.

### تحديث لاحق 2026-10-11
- كتاب «قطرة من الحياة» (دار طابة، 2025): صفحة كتاب بالعربية والإنجليزية بوصف الناشر، وقارئ إلكتروني للكتاب كاملًا في `/ar/books/qatra-min-al-hayah/read/` (226 صفحة صورًا بصيغة WebP)، وتحميل PDF من `public/books/qatra-min-al-hayah/`، ورابط النسخة الورقية على موقع دار طابة. النشر الإلكتروني بإذن (المؤلف، 2026-10-11).
- مراجعة آيات القرآن في الصفحات الإنجليزية العشرين الجديدة على ترجمة Saheeh International (157 إحالة)، وتصحيح ستة مواضع.
- تصحيح نسبة «التوضيح للأوهام الواقعة في الصحيح» مع التمييز بين سبط ابن العجمي الأب (برهان الدين أبي الوفاء إبراهيم بن محمد، ت 841هـ) والابن مؤلف الكتاب (أبي ذر أحمد بن إبراهيم، ت 884هـ).
- إضافة الحديث السابع (قتل أبي رافع، البخاري 4039) إلى الصفحة الإنجليزية «The Practical Sunnah and the Ruling on One Who Harms the Prophet».
- تقصير روابط الألوكة في كل المقالات إلى صيغة `/<القسم>/0/<الرقم>/`، وتعديل `scripts/import_alukah_author.py` ليكتب الروابط القصيرة ويقارن بالرقم.
- إضافة الحديث السابع (قتل أبي رافع، البخاري 4039) إلى الصفحة العربية لمقال «دلالة السنة العملية على حكم من آذى النبي صلى الله عليه وسلم»، مع حاشيته.

### تحديث 2026-10-11 (الصيغة النهائية)
- مراجعة شاملة للموقع بالعربية والإنجليزية: حذف كل النصوص التمهيدية والوصفية للبنية والفقرات المؤقتة، وحذف 11 مدخلًا تجريبيًا بروابط example.com، وإلغاء قسم الوسائط لخلوه من محتوى حقيقي.
- إضافة تحقيق «التوضيح للأوهام الواقعة في الصحيح» إلى قسم التحقيقات، وصفحة 404، وبيانات Person الحقيقية في JSON-LD.
- صفحات «نبذة» و«تواصل» و«المجالات العلمية» و«المسار التعليمي» بمحتوى فعلي محسوب من مجموعات المحتوى؛ وعرض جميع الكتب والمقالات (مجمعة حسب التصنيف) بدل أول ست مواد.
- توحيد تصنيفات المقالات المتقاربة، وإصلاح روابط تبديل اللغة ومسار التنقل (صفر روابط داخلية مكسورة في 772 صفحة).

### تحديث 2026-10-11 (إضافات)
- صفحة «الأبحاث المنشورة» / Publications (ع/إ): 49 عملًا من السيرة الذاتية (دوريات، مؤتمرات، فصول، كتب) في `src/data/publications.ts`، مع 20 معرّف DOI تم التحقق منها في Crossref بمطابقة العنوان واسم المؤلف.
- صفحة «التدريس» / Teaching (ع/إ): المقررات وكتبها المفتوحة ومستودعاتها، والإشراف على الرسائل.
- بحث في الموقع (Pagefind، فهرس عربي وفهرس إنجليزي) في `/ar/search/` و`/en/search/`، وخلاصات RSS في `/ar/rss.xml` و`/en/rss.xml`.
- مقدمة لكل سلسلة من السلاسل الخمس عشرة (ع/إ) في `config/series-intros.ts`.
- نسخ إنجليزية لملخصات «الرسالة» (برهامي والنقيب) ودورات المخطوطات الثماني (198 مقالًا)، و83 بطاقة مراجعة إنجليزية لـ«أخصر المختصرات».
- MERLOT صار دورًا سابقًا؛ الاسم الكامل للشيخ أبي حفص سامي بن العربي في العنوان الإنجليزي؛ إكمال سلسلة «إتمام الرصف» الإنجليزية (9 حلقات).

### تحديث 2026-10-11 (نقل المدونة وتحسين الظهور في البحث)
- نقل كل محتوى مدونة صاحب الموقع (207 تدوينات) إلى الموقع مادةً أصلية: حذف `sourceName` و`externalUrl` من 394 ملفًا (ع/إ)، وصار `articleType` «مقال» / "Translation"، وحذف الإشارة إلى المدونة من القوالب ومقدمات السلاسل. لا يوجد في الموقع أي رابط إليها.
- التدوينات العشر الناقصة: «تابع: باب خبر الواحد» حلّت محل النسخة المكررة في `al-risala-040`، وسلسلتان جديدتان بأسماء تصنيفات المدونة: «خرابيش حاسبات» (`computing-notes`، 4) و«شرح علل الترمذي لابن رجب» (`ilal-al-tirmidhi`، 5)، مع ترجمتها ومقدمتي السلسلتين. في `ilal-al-tirmidhi-004` أبقيت النسخة النهائية من المقال وحُذفت ردود المحادثة والنسخة المكررة؛ وأُزيلت روابط الاستشهاد الآلية الميتة (ppl-ai paste.txt).
- ترجمة كاملة لحلقات برهامي 33–64 بدل النظرات المختصرة.
- تحسين محركات البحث: صور مشاركة PNG (`public/og/default-{ar,en}.png`) بدل SVG؛ hreflang يُذكر فقط حين توجد ترجمة فعلية (كان يشير إلى صفحات الأقسام)، وفك ترميز المسار في `getAlternateLocalePath` فصار تبديل اللغة يعمل في الصفحات ذات الروابط العربية، وربط السلاسل ذات الروابط المختلفة بين اللغتين؛ بيانات Article وBreadcrumbList المنظمة؛ og:type=article وتاريخ النشر؛ إثراء بيانات Person؛ حقلا `googleSiteVerification` و`bingSiteVerification` في `config/site.ts`؛ إرسال روابط خريطة الموقع إلى IndexNow بعد كل نشر (مفتاح في `public/`).

### تحديث 2026-10-12
- صفحة «مصحف الغريب» / Mushaf al-Gharib (ع/إ) في `/ar/mushaf-gharib/` و`/en/mushaf-gharib/`، وبطاقة في صفحة الكتب. ملفات PDF تُنشر من المستودع العام `helghareeb/mushaf-gharib` إلى صفحاته (`https://helghareeb.github.io/mushaf-gharib/`) مع `manifest.json` عند كل دفع؛ تعرض الصفحة القائمة وقت البناء ثم تحدّثها في المتصفح من الملف الحي (`src/utils/mushaf-files.ts`)، فيظهر كل تحديث دون إعادة بناء الموقع.
- رمز التحقق من Google Search Console في `config/site.ts`.
- تنظيف بقايا المحادثة الآلية: `ilal-al-tirmidhi-001` (المخطط المكرر وعبارات «إليك…» وعلامات الاستشهاد الآلية)، و`manuscript-atiq-course-004` و`manuscript-nafisa-samaat-course-002`/`008` (عبارات «لا تتردد»/«هل ترغب» وملخصان).

### تحديث 2026-10-13
- كتاب «أولى جامعة» (ع/إ): نشر النسخة المحدَّثة (يوليو 2026، 476 صفحة A5) للتحميل من `public/books/ula-jamia/ula-jamia-updated-2026-07.pdf`، مع إبقاء رابط نسخة الألوكة (24 يونيو 2026) وتمييزها بأنها النسخة الأولى، وقسم «ما الجديد في النسخة المحدَّثة» ونبذة الكتاب ومحاوره. ملف PDF منسوخ من مخرجات مستودع الكتاب الخاص، ولا رابط في الموقع إلى ذلك المستودع.

### تحديث 2026-10-17 (مقالات لم تنشرها الألوكة)
- نشر 26 مقالًا أصليًا (ع/إ، 52 ملفًا) من مجلد «02 - غير منشور» في أرشيف الألوكة: مقالات أُرسلت إلى الألوكة ولم تُنشر، وتاريخ ملفاتها قبل سبتمبر 2026. تاريخ كل مقال في الموقع هو تاريخ آخر تعديل لملفه. الإنجليزية ترجمة كاملة لا ملخص.
- ما بعد سبتمبر 2026 مؤجل حتى يتبين قرار الألوكة فيه. ومؤجل كذلك بطلب المؤلف: «وقفات مع تفسير سورة الأحقاف»، و«في الدفاع عن أبي هريرة»، ومقالا الحجاب (اختلاف بينهما في مسألة تغطية الوجه)، ومسودة كتاب «تذكير المسلمات».
- سلاسل جديدة (مع مقدماتها في `config/series-intros.ts`): «بطلان القول بعرض السنة على القرآن» (18 حلقة: 14 منشورة في الألوكة رُبطت بالسلسلة، و4 جديدة: 2، 11، 16، 18)، و«فوائد من شرح علل الترمذي لابن رجب» (2)، و«التعليم الديني الإسلامي في ألمانيا» (3)، و«الطريق إلى القدس» (2).
- «طريق المسلم إلى الله قبل رمضان»: إضافة الخاتمة حلقةً تاسعة، وتعديل مقدمة السلسلة.
- تنظيف المحتوى: حذف ملاحظة تحريرية من «اختصار الخطبة»، وكلمة إنجليزية دخيلة في «الدعوة إلى التوحيد»، وأرقام الآيات الملتصقة بالأقواس من خط المصحف، واستعادة رموز ﷺ ورضي الله عنه الضائعة في «كشف الكربة» مع تمييز نص ابن رجب بلونه الأحمر كما في الأصل.
- لاحقًا في اليوم نفسه: نشر الصيغة الجديدة المختصرة «وقفات تدبرية ومنهجية مع تفسير سورة الأحقاف» (ع/إ) بدل المسودة القديمة المؤجلة، بطلب المؤلف.

### تحديث 2026-10-28
- «سلسلة الميزان: كيف نزن الشبهات»: نشر الحلقات 3 و4 و5 من الألوكة (ع/إ) مع روابطها: الإسراء والمعراج والمسجد الأقصى (185477)، وقبة الصخرة ودعوى صرف الحج (185554)، وأبرهة والفيل ودعوى الاقتباس من المكابيين (185729). النص العربي مستورد بـ`scripts/import_alukah_author.py --only-new` مع تحويل الحواشي إلى `[^n]`، والإنجليزية ترجمة كاملة.
- مداد: رابطا «أولى جامعة» (`midad.com/book/196478`) و«قطرة من الحياة» (`midad.com/book/196471`) في صفحتي الكتابين (ع/إ) وفي الروابط الخارجية، وتحديث وصف صفحة مداد.
- روابط النشر على مواقع أخرى (بحث 2026-10-28): «دور الشباب في بناء الأمة» على طريق الإسلام (`ar.islamway.net/article/94206`) في `alternateLinks` (ع/إ)؛ وصفحة «من واجبنا تجاه جريمة حرق المصحف» تجمع روابط مداد (195513 و195496) والألوكة والمنصة العقدية (`mosannefat.net/books/43536`)، مع صفحة المؤلف في المنصة العقدية في الروابط الخارجية. لم يُعثر على مقالاته في صيد الفوائد والمسلم والدرر وقصة الإسلام وإسلام ويب. موقع reel-story.com ينقل مقالاته دون توثيق، فلم يُربط.
- «كيف يكون قلبي سليمًا؟»: تضمين الملخص المرئي (Google Drive، `1uO7y8ThsRGVh5L1KJXO0oDC7T2tzNdCj`) أعلى مقال الألوكة وملخص طريق الإسلام (ع/إ)، مع رابط لفتحه على Drive.

### تحديث 2026-10-28 (المرئيات الدعوية)
- قسم «مرئيات دعوية» في صفحة المرئيات (ع/إ) قبل تسجيلات المقررات: «لو قالوا» (10 حلقات + السلسلة كاملة)، و«تلاوات مرئية» (سورة الإخلاص)، و«ملخصات كتب مرئية» (كيف يكون قلبي سليمًا). لكل مرئي: تشغيل داخل الصفحة، وتحميل، ونسخة الجوال، ونسخة حالة واتساب (أقل من 10 م.ب)، وملف الوصف، ومشاركة واتساب.
- البيانات في `src/data/videos/{law-qalu,quran-recitations,book-summaries}.json` يكتبها `make_site_data.py` في مستودع الإنتاج (`E:\work\sada-video`) من معرّفات Drive؛ والصور المصغرة من الفيديو نفسه في `public/videos/thumbs/`. المكوّن `DawahPlaylist.astro`.
- «كيف يكون قلبي سليمًا؟»: الإصدار الجديد (2026، نص متزامن مع التعليق الصوتي نفسه) أفقي وعمودي وحالة واتساب، والإصدار الأول باقٍ عنصرًا ثانيًا في «ملخصات كتب مرئية»؛ والمقال (ع/إ) يعرض الإصدار الجديد. الملفات في Drive: `فيديوهات دعوية/ملخصات كتب/كيف يكون قلبي سليما/`.
- «لو قالوا — من السنة النبوية»: قائمة جديدة (ع/إ): الحلقة كاملة بالعرض، وأربعة أحاديث من صحيح البخاري (3445، 3435، 3443، 3448) لكلٍّ منها مقطع للجوال ونسخة لحالات واتساب وملف وصف. الصوت: القراءة الكاملة لصحيح البخاري حديثًا حديثًا (archive.org `bukhari_audiobook`) بعد تحسينها، والنص المشكول من hadith-api. الملفات في Drive: `فيديوهات دعوية/لو قالوا/من السنة النبوية/`.
- حذف «لو قالوا — من السنة النبوية» (الحلقة والمقاطع وحالات واتساب) من الموقع ومن Drive بطلب المؤلف: تسجيل صحيح البخاري المستعمل (archive.org `bukhari_audiobook`) فيه خطأ («موسى» مكان «عيسى… وروح منه» في 3435) ويبدو مولَّدًا آليًّا، فرُفض مصدرًا.
- نقل التخزين إلى Google Drive جامعة المنصورة (1 تيرابايت): كل روابط المرئيات (الملفات والمجلدات) وروابط المقال صارت من المجلد المشترك «الموقع الشخصي - هام» (`1HVVcU4nmRE4uKS7UhPMNhs2PXb6ZX2Q9`). يقرأ `drive_ids.py` في مستودع الإنتاج المعرّفات من قاعدة Drive المحلية.

### تحديث 2026-10-29 (الحديث النبوي)
- قسم «الحديث النبوي» (ع/إ) في `/ar/hadith/`: بداية مشروع الكتب التسعة بقراءة د. يوسف بن نوح أحمد (بإذنه). أول كتاب: صحيح البخاري، كتاب بدء الوحي (١–٧): النص المشكول، والإسناد منفصلًا حتى الصحابي (من سلاسل hadithdb)، وغريب الحديث مُعلَّمًا في النص بشرحه ومصدره (hadithdb)، والحكم والتخريج والترجمة الإنجليزية، وشرح موجز وفوائد (`src/data/hadith/notes/bukhari.json`، قيد مراجعة المؤلف)، وخانة الصوت بعد التقسيم والمراجعة.
- البيانات: `src/data/hadith/<book>.json` يكتبها `tools/build_site_data.py` في `E:\work\hadith-audio`؛ والشرح والفوائد في ملف مستقل لا يكتبه سكربت.
- الحديث النبوي قسمًا رئيسًا: زر في رأس الصفحة الرئيسية، وبطاقة المشروع بعد التعريف مباشرة (ع/إ)، ومدخل في «المشروعات»، وصفحة القسم تحوي «عن المشروع» (ما في صفحة كل حديث، والمصادر، وحالة الكتب التسعة). وخط النص أكبر ومضبوط الحاشيتين، والأرقام هندية في الصفحات العربية.
- موطأ مالك (رواية يحيى الليثي) في قسم الحديث: ١٩ كتابًا (١–٩٥٧، ٩٤٢ حديثًا)، الصوت لكل حديث (القارئ اعتمده المؤلف بالسماع) مقطوعًا بمحاذاة تفريغ «صدى» مع النص ومضبوطًا على الوقفات، ومرفوعًا إلى Drive الجامعة (`الحديث النبوي/موطأ مالك`)؛ وحكم الهلالي، والغريب مطابقًا بالنص (لا بالرقم) ومحصورًا فيما يرد في الحديث.
- الصوت في صفحات الحديث: مشغّل Drive المضمَّن يُفتح عند «استماع» (لأن Drive يمنع تشغيل ملفاته في وسم audio من موقع آخر)، وفتح مشغّل حديثٍ يغلق غيره فيتوقف.
- أزرار المشاركة في الموقع (`ShareButtons.astro`): واتساب وتليجرام وفيسبوك وX ولينكدإن والبريد ونسخ الرابط، وقائمة المشاركة في الهاتف؛ في رأس كل مقال وكتاب وتحقيق وآخره، وفي كل حديث وصفحات الكتب الحديثية، وفي بطاقات المرئيات.

## 2026-10-29 — تشغيل صوت الأحاديث

- مشغّل Google Drive لا يعمل لملفات الصوت داخل موقع آخر (يظل يدور)، ويرفض Drive تسليم ملف MP3 مباشرة لموقع آخر (403)؛ أما مشغّل الفيديو فيعمل.
- لذلك نُشر صوت كل حديث أيضًا ملفَّ MP4 خفيفًا (بطاقة ثابتة + الصوت نفسه) في مجلد الكتاب على Drive، وتشغّله الصفحات (الحقل `audio.player`). بقيت ملفات MP3 كما هي.
- الموطأ: ٩٢٩ حديثًا بمشغّل يعمل.

## 2026-10-29 — موقع مستقل لكل كتاب من كتب الحديث

- كل كتاب صار موقعًا مستقلًّا على GitHub Pages في مستودع خاص به (`helghareeb/hadith-<book>`) تحت النطاق نفسه: `helghareeb.github.io/hadith-malik/` و`/hadith-bukhari/`؛ لكل كتاب حدّ ١ جيجابايت مستقل، والتصميم والقوائم هي نفسها، فلا يشعر القارئ بالانتقال.
- المصدر واحد في هذا المستودع؛ موقع الكتاب يُبنى بـ `HADITH_BOOK=<book> npm run build`، وسير عمل المستودع الآخر يسحب هذا المستودع ويبنيه وينشره (يدويًّا عبر `gh workflow run deploy -R helghareeb/hadith-<book>`، ويوميًّا تلقائيًّا).
- الروابط القديمة `/ar/hadith/<book>/...` تُحوِّل إلى العناوين الجديدة.
- أزيلت أزرار المشاركة المكررة تحت كل حديث في صفحة الكتاب (كانت ٤١٪ من حجمها)؛ زر المشاركة في رأس الصفحة.
- صحيح البخاري انتقل أيضًا إلى موقعه المستقل `helghareeb.github.io/hadith-bukhari/` (المستودع `helghareeb/hadith-bukhari`).


## 2026-11-01 — المشاركة ومشغّل الحديث على الهاتف

- أعيد ترتيب المشاركة بأيقونات وأزرار لمس واضحة (44px على الأقل)، وعمودين للهاتف. المشاركة عبر النظام وواتساب ونسخ الرابط في الواجهة، وبقية المنصات في «المزيد»، مع دعم Escape وإعلان نجاح النسخ لقارئ الشاشة.
- مشغّل الحديث: فتح وإغلاق واضحان، iframe بعرض المساحة المتاحة وارتفاع أدنى 240px، وإغلاق السابق عند فتح حديث آخر، ورابط فتح Drive، وزر تحميل MP3 الأصلي المستقل عن ملف MP4 المستخدم للتشغيل.
- المرئيات: إغلاق البطاقة يفرغ iframe لإيقاف المقطع؛ فتح بطاقة يغلق غيرها. ارتفاع المشغّل على الهاتف لا يقل عن 240px.
- اختبارات متصفح على 320 و390 و768 و1440px: لا تمرير أفقي أو أخطاء JavaScript، ونجاح نسخ الرابط وفتح وإغلاق المشغّل وصحة معرّف تنزيل MP3 وحصرية مشغّل المرئيات. تشغيل الوسائط داخل Drive على كل هاتف يظل خارج ما تثبته اختبارات التخطيط. قُرئت صلاحية anyone/reader لعينة تشغيل من الموطأ.
- أضيفت @types/node لتعريف process وإكمال فحص Astro: صفر أخطاء وصفر تحذيرات، مع أربعة تلميحات سابقة في مكونات أخرى. ملفات البناء وأدلة الفحص لهذه الدفعة على القرص الخارجي E:.
- تأكيد المؤلف لنطاق المشروع: الأصل صوت الكتب التسعة حديثًا حديثًا، متاح مجانًا عبر Drive والموقع، مع النص والشرح والغريب؛ الفيديوهات مختارات وسلاسل معينة. لا يغير هذا التحديث نصوص الحديث أو معرّفات الصوت.


## 2026-11-01 — دورة البخاري الأولى: بدء الوحي ١–٧

- رُبطت الأحاديث السبعة بصوت د. يوسف بن نوح أحمد من المصدر الصحيح `sahih-albukhari_001.mp3`؛ ملفات MP3 ونسخ التشغيل الخفيفة في Drive المنصورة، تحت «الحديث النبوي/صحيح البخاري/001 - بدء الوحي».
- قُرئت بيانات الملفات الأربعة عشر سحابيًا وتحققت الأسماء والأحجام وإتاحة anyone/reader؛ نُزّلت ملفات MP3 السبعة دون تسجيل دخول وطابقت بصمات SHA-256 أصولها المحلية.
- اعتمد المؤلف صراحة الاستمرار بمراجعة آلية موثقة وحجز المشكوك فيه. رُوجعت محاذاة الحدود والمطابقة مع تفريغ صدى وعدم تداخل المقاطع وسلامة الترميز وتطابق PCM بين MP3 ونسخة التشغيل؛ لا تُدّعى مراجعة بشرية بالسماع. لذلك صُحح الوصف العام للمشروع في اللغتين.
- لم يتغير المتن أو الغريب أو النبذة أو الفوائد في هذه الدفعة؛ بقيت مسودات الشرح والفوائد موسومة قيد المراجعة. أدلة هذه الدورة محفوظة في مستودع dawah-projects وعلى القرص الخارجي.


## 2026-11-01 — دورة البخاري الثانية: كتاب الإيمان ٨–١٥

- أضيفت صفحات الأحاديث ٨–١٥ في كتاب الإيمان، مع ثماني نبذات وفوائد موسومة قيد المراجعة، وعزو إلى مواضع شرحها في فتح الباري لابن حجر، ط السلفية. أُظهرت إحالة مصدر النبذة على الصفحة.
- استُكملت ستة مداخل للغريب من الشاهد الرقمي نفسه، محفوظة في مصدر تحريري منفصل يقرأه مولد البيانات.
- اجتاز الصوت للأحاديث ٨ و٩ و١١–١٥ الفحص الآلي؛ حُجز ١٠ لانخفاض المطابقة والالتباس في تفريغ اسم الراوي (عمر/عمرو). الحجز لا يثبت خطأ التسجيل؛ لم يُرفع مقطعه ضمن الملفات العامة ولم يُربط له صوت.
- ظهرت الملفات الأربعة عشر المجازة سحابيًا بصلاحية القراءة العامة، ونُزّلت ملفات MP3 السبعة دون حساب وطابقت بصماتها. بقيت بيانات بدء الوحي ١–٧ ومسوداتها السابقة كما هي. عدد صوت البخاري في صفحة المشروع يُحسب من المعرفات الموجودة بدل العبارة الثابتة.
- أفاد المؤلف بأنه استمع إلى الأحاديث السبعة الأولى واستحسنها؛ وُثقت مراجعته اللاحقة في سجل تلك الدفعة.


## 2026-11-29 — إزالة المستودعات التي صارت خاصة

- جعل المؤلف خمسة مستودعات خاصة: `tabary-01` و`resala-shafi-samy` و`resala-shafi-huessein` و`muslim-la-yahon` و`Da3wa`. أزيلت من الموقع كل روابطها.
- حُذفت مداخل الكتب الستة التي لم يكن لها رابط إلا هذه المستودعات: تفريغ دروس تفسير الطبري، وشرح الرسالة للشيخ حسين بن عبدالرزاق، وشرح الرسالة للشيخ سامي بن العربي (عربي وإنجليزي لكل منها)، وحُذفت روابطها من «المسار التعليمي» في اللغتين. بقيت صفحات الفوائد المستخلصة من هذه الدروس كما هي.
- «المسلم لا يهون على الله وإن هان على الناس»: صار رابطه وجهة نشره مكتبة الألوكة (182452) بدل GitHub، وحُذفت جملة المستودع من النص في اللغتين. أزيل استثناؤه بالاسم من صفحة الألوكة العربية لأن رابطه صار من الألوكة.
- `Da3wa` لم يكن مربوطًا من الموقع. مستودعا د. أحمد النقيب (`resala-shafi-naqeb` و`alnaqeb-archive`) خاصان من قبل وغير مربوطين.
- `npm run check`: صفر أخطاء وصفر تحذيرات. البناء ناجح، ولا يرد في `dist` اسم أي من المستودعات الخمسة ولا روابط الصفحات المحذوفة.

## 2026-12-30 — السيرة الذاتية والنبذة: التخصص الدقيق، الإعارة، مسابقة هواوي، خدمة الكلية

- بطلب المؤلف: ذُكر تخصصه الدقيق «علوم البيانات» في صفحتي السيرة الذاتية والنبذة باللغتين، وتقدمت علوم البيانات (جودة البيانات وتنظيفها وحوكمتها) والتعلم الآلي في مجالات الاهتمام، وأضيفت «علوم البيانات» إلى `knowsAbout` في `src/layouts/BaseLayout.astro`.
- الإعارة: صارت «جامعة المجمعة (فرع الزلفي)، من مارس 2015م إلى يوليو 2016م، أستاذًا مساعدًا (Assistant Professor، وهو مسمّى يقابل درجة مدرس)». وكانت الصفحات تذكر 2015–2017، وتذكر الإنجليزية «Associate Professor»، وتذكر النبذتان «جامعة الزلفي».
- مسابقة هواوي ICT 2019-2020: الصياغة الآن أنه أشرف على الفريق الطلابي الفائز بالجائزة الكبرى؛ وكانت النبذة الإنجليزية تقول إنه فاز بها.
- أضيف إلى صفحتي السيرة الذاتية قسم «خدمة الكلية والجامعة» ببطاقتين: الكنترولات والإرشاد الأكاديمي، واللوائح والجودة واللجان.
- ثم أضيف بطلب المؤلف في اليوم نفسه: مشاركته في أعمال الجودة بالقسم (الاعتماد البرامجي للقسم والمؤسسي للكلية) في بطاقة اللوائح والجودة واللجان، وعضويته في القسم الحاصل على جائزة الجامعة لأفضل قسم علمي (2025م) في بطاقة الإنجازات.
- `npm run check`: صفر أخطاء وصفر تحذيرات. البناء ناجح، وروجعت الصفحات الأربع في ناتج البناء نصًّا، وصفحتا السيرة الذاتية صورةً.
