/* ==========================================================================
   بيانات المشاريع — Projects data
   --------------------------------------------------------------------------
   كل مشروع هنا بيظهر ككارت في الموقع. عشان تضيف مشروع جديد:
   انسخ أي بلوك من تحت، حطه في آخر القايمة، وغيّر القيم.

   الحقول:
     group        'work' = قسم الأعمال، أو 'apps' = قسم التطبيقات
     name_ar      اسم المشروع بالعربي
     name_en      الاسم بالإنجليزي
     line_ar      سطر واحد بيوصف المشروع (بالعربي)
     line_en      نفس السطر بالإنجليزي
     icon         مسار الأيقونة، مثلاً 'assets/icons/raya.png'
                  لو سيبته فاضي (''), المكان بيظهر بعلامة "أيقونة مؤقتة"
     platforms    المنصات: 'web' و/أو 'android' و/أو 'ios'
     link         رابط المشروع. لو مفيش رابط عام، سيبها '' ومش هيظهر زرار
     link_ar      نص الرابط بالعربي
     link_en      نص الرابط بالإنجليزي

   مقاس الأيقونة المناسب: صورة مربعة 512×512 PNG.
   ========================================================================== */

window.PROJECTS = [

  /* ------------------------------ الأعمال ------------------------------ */
  {
    group: 'work',
    name_ar: 'هوية بوكس ستور',
    name_en: 'Box Stor identity',
    line_ar: 'الاسم والشعار والألوان والخط — هوية المتجر اللي بتشوفها على كل منتج وفي كل بوست.',
    line_en: 'The name, logo, colours and type: the identity you see on every product and in every post.',
    icon: 'assets/icons/boxstor-favicon.png',
    platforms: ['web'],
    link: 'https://boxstor-eg.pages.dev',
    link_ar: 'شوفها على المتجر',
    link_en: 'See it on the store'
  },
  {
    group: 'work',
    name_ar: 'منصة السامي في الفيزياء',
    name_en: 'Al-Sami physics platform',
    line_ar: 'منصة تعليمية لمدرس فيزياء: كورسات، امتحانات بأكواد دخول، وفيديو محمي بعلامة مائية.',
    line_en: 'A learning platform for a physics teacher: courses, exams with entry codes, and watermarked protected video.',
    icon: 'assets/icons/alsami.svg',
    platforms: ['web'],
    link: 'https://alsami-physics.pages.dev',
    link_ar: 'زيارة المنصة',
    link_en: 'Visit the platform'
  },
  {
    group: 'work',
    name_ar: 'منصة الفارس في الرياضيات',
    name_en: 'Al-Faris maths platform',
    line_ar: 'منصة تعليمية لمستر وليد بركات: شرح مرتب درس ورا درس، مذكرات PDF، امتحانات بكود بتصحيح فوري، وتصحيح المقالي بإيد المستر.',
    line_en: 'A learning platform for maths teacher Mr Walid Barakat: ordered lessons, PDF notes, exams with entry codes and instant marking, and written answers marked by the teacher himself.',
    icon: 'assets/icons/faris.png',
    platforms: ['web'],
    link: 'https://faris-math.pages.dev/',
    link_ar: 'زيارة المنصة',
    link_en: 'Visit the platform'
  },

  /* ----------------------------- التطبيقات ----------------------------- */
  {
    group: 'apps',
    name_ar: 'راية',
    name_en: 'Raya',
    line_ar: 'مشغّل صوتي أوفلاين: مكتبة، وتشغيل في الخلفية، وخزنة سرية مشفّرة تفتحها برقم سري.',
    line_en: 'An offline music player: library, background playback, and an encrypted private vault behind a PIN.',
    icon: '',
    platforms: ['android'],
    link: '',
    link_ar: '',
    link_en: ''
  },
  {
    group: 'apps',
    name_ar: 'أناشيدي',
    name_en: 'Anasheedi',
    line_ar: 'مشغّل أناشيد وقرآن: تشغيل والشاشة مقفولة، إيكولايزر، وتنبيه ورد يومي.',
    line_en: 'An anasheed and Quran player: plays with the screen locked, with an equalizer and a daily wird reminder.',
    icon: '',
    platforms: ['android'],
    link: '',
    link_ar: '',
    link_en: ''
  },
  {
    group: 'apps',
    name_ar: 'QuickQR',
    name_en: 'QuickQR',
    line_ar: 'قارئ ومُنشئ باركود و QR بيشتغل بدون إنترنت، عربي وإنجليزي.',
    line_en: 'A barcode and QR scanner and maker that works offline, in Arabic and English.',
    icon: '',
    platforms: ['android'],
    link: 'https://github.com/mmmk81667-byte/quickqr-releases/releases/latest',
    link_ar: 'تحميل النسخة',
    link_en: 'Download'
  },
  {
    group: 'apps',
    name_ar: 'PDF Studio',
    name_en: 'PDF Studio',
    line_ar: 'دفتر رقمي ومحرّر PDF على الموبايل: أقلام وملاحظات، واستيراد ملف PDF كصفحات دفتر.',
    line_en: 'A digital notebook and PDF editor for the phone: pens and ink, and PDF files imported as notebook pages.',
    icon: 'assets/icons/pdfstudio.png',
    platforms: ['android', 'web'],
    link: 'https://mmmk81667-byte.github.io/pdfstudio-web/',
    link_ar: 'نسخة الويب',
    link_en: 'Web version'
  }

];
