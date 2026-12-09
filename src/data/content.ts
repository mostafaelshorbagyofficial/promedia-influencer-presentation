export type Language = 'ar' | 'en';

export interface SectionMeta {
  id: string;
  number: string;
  shortTitle: string;
}

export interface PresentationContent {
  meta: {
    siteTitle: string;
    presentationLabel: string;
    timerLabel: string;
    sectionsIndexLabel: string;
    closeIndexLabel: string;
    startPresentation: string;
    scrollToExplore: string;
    switchLangLabel: string;
    backToTop: string;
    verifiedProfileLabel: string;
    campaignOpportunitiesLabel: string;
    contentDirectionsLabel: string;
    creatorsRosterLabel: string;
    galleryOneLabel: string;
    galleryTwoLabel: string;
    logoSlotNotice: string;
    partnerSlotTitle: string;
    partnerSlotDesc: string;
    featuredProductionBadge: string;
    featuredProductionTitle: string;
    featuredProductionDesc: string;
  };
  sectionsMeta: SectionMeta[];
  s01: {
    eyebrow: string;
    mainTitle: string;
    subtitle: string;
    tagline: string;
    description: string;
    presenceNote: string;
  };
  s02: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    servicesTitle: string;
    services: string[];
    presenceLocations: string;
    experienceBadgeValue: string;
    experienceBadgeLabel: string;
  };
  s03: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    outcomesTitle: string;
    outcomes: string[];
    closingQuote: string;
  };
  s04: {
    eyebrow: string;
    title: string;
    intro: string[];
    challengesTitle: string;
    challenges: string[];
    closingQuote: string;
  };
  s05: {
    eyebrow: string;
    title: string;
    intro: string[];
    offeringsTitle: string;
    offerings: string[];
    closingQuote: string;
  };
  s06: {
    eyebrow: string;
    title: string;
    pillars: { title: string; description: string }[];
  };
  s07: {
    eyebrow: string;
    title: string;
    description: string;
    galleryOneTitle: string;
    galleryTwoTitle: string;
  };
  s08: {
    eyebrow: string;
    title: string;
    description: string;
    opportunities: string[];
  };
  s09: {
    eyebrow: string;
    title: string;
    description: string;
    opportunities: string[];
  };
  s10: {
    eyebrow: string;
    title: string;
    description: string;
    opportunities: string[];
  };
  s11: {
    eyebrow: string;
    title: string;
    description: string;
    opportunities: string[];
  };
  s12: {
    eyebrow: string;
    title: string;
    description: string;
    contentDirections: string[];
    opportunities: string[];
  };
  s13: {
    eyebrow: string;
    title: string;
    description: string;
    opportunities: string[];
  };
  s14: {
    eyebrow: string;
    title: string;
    description: string;
    opportunities: string[];
  };
  s15: {
    eyebrow: string;
    title: string;
    description: string;
    opportunities: string[];
  };
  s16: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    opportunities: string[];
  };
  s17: {
    eyebrow: string;
    title: string;
    subtitle: string;
    platforms: { name: string; role: string }[];
  };
  s18: {
    eyebrow: string;
    title: string;
    subtitle: string;
    formats: { title: string; description: string }[];
  };
  s19: {
    eyebrow: string;
    title: string;
    industries: string[];
    closingNote: string;
  };
  s20: {
    eyebrow: string;
    title: string;
    intro: string;
    factorsLabel: string;
    factors: string[];
    closingQuote: string;
  };
  s21: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    closingQuote: string;
    mediaCaptions: string[];
  };
  s22: {
    eyebrow: string;
    title: string;
    steps: { number: string; title: string; description: string }[];
  };
  s23: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    closingQuote: string;
    brandDisciplines: string;
    emailLabel: string;
    phoneLabel: string;
    copyright: string;
  };
}

export const CONTENT: Record<Language, PresentationContent> = {
  ar: {
    meta: {
      siteTitle: 'ProMedia — التسويق عبر المؤثرين وشبكة صناع المحتوى',
      presentationLabel: 'عرض الشركة التفاعلي',
      timerLabel: 'مدة العرض',
      sectionsIndexLabel: 'فهرس الأقسام',
      closeIndexLabel: 'إغلاق الفهرس',
      startPresentation: 'ابدأ العرض',
      scrollToExplore: 'مرّر للأسفل للاستكشاف',
      switchLangLabel: 'EN',
      backToTop: 'العودة إلى البداية',
      verifiedProfileLabel: 'الحساب الرسمي',
      campaignOpportunitiesLabel: 'فرص الحملات',
      contentDirectionsLabel: 'اتجاهات المحتوى',
      creatorsRosterLabel: 'صناع المحتوى',
      galleryOneLabel: 'المجموعة الأولى',
      galleryTwoLabel: 'المجموعة الثانية',
      logoSlotNotice: 'مساحة مخصصة للشعار الرسمي لشركة ProMedia',
      partnerSlotTitle: 'شعارات شركاء النجاح',
      partnerSlotDesc:
        'مساحة مخصصة لإضافة شعارات العلامات التجارية والشركاء الفعليين الموثّقين مباشرة دون تعديل تصميم الموقع.',
      featuredProductionBadge: 'إنتاج وتعاون موثّق',
      featuredProductionTitle: 'برنامج كعب داير — تجارب السفر والمحتوى الترفيهي',
      featuredProductionDesc:
        'لقطات حقيقية من كواليس التصوير والإنتاج الميداني بمشاركة الزوزات ومحمد الهجان في رحلات دولية.',
    },
    sectionsMeta: [
      { id: 'section-01', number: '01', shortTitle: 'الغلاف' },
      { id: 'section-02', number: '02', shortTitle: 'من نحن؟' },
      { id: 'section-03', number: '03', shortTitle: 'لماذا المؤثرون؟' },
      { id: 'section-04', number: '04', shortTitle: 'التحدي' },
      { id: 'section-05', number: '05', shortTitle: 'الحل المتكامل' },
      { id: 'section-06', number: '06', shortTitle: 'لماذا ProMedia؟' },
      { id: 'section-07', number: '07', shortTitle: 'أبرز المؤثرين' },
      { id: 'section-08', number: '08', shortTitle: 'الترفيه والكوميديا' },
      { id: 'section-09', number: '09', shortTitle: 'السفر والسياحة' },
      { id: 'section-10', number: '10', shortTitle: 'الأسرة وأسلوب الحياة' },
      { id: 'section-11', number: '11', shortTitle: 'الطعام والمطاعم' },
      { id: 'section-12', number: '12', shortTitle: 'الأعمال وريادة الأعمال' },
      { id: 'section-13', number: '13', shortTitle: 'الإدارة والتعليم' },
      { id: 'section-14', number: '14', shortTitle: 'الرياضة واللياقة' },
      { id: 'section-15', number: '15', shortTitle: 'القطاع الطبي والصحي' },
      { id: 'section-16', number: '16', shortTitle: 'المسؤولية المجتمعية' },
      { id: 'section-17', number: '17', shortTitle: 'منصاتنا' },
      { id: 'section-18', number: '18', shortTitle: 'أشكال الحملات' },
      { id: 'section-19', number: '19', shortTitle: 'القطاعات التي نخدمها' },
      { id: 'section-20', number: '20', shortTitle: 'حملات مخصصة' },
      { id: 'section-21', number: '21', shortTitle: 'شركاء النجاح' },
      { id: 'section-22', number: '22', shortTitle: 'كيف نعمل؟' },
      { id: 'section-23', number: '23', shortTitle: 'تواصل معنا' },
    ],
    s01: {
      eyebrow: 'التسويق عبر المؤثرين وشبكة صناع المحتوى',
      mainTitle: 'ProMedia',
      subtitle: 'التسويق عبر المؤثرين وشبكة صناع المحتوى',
      tagline: 'قوة التأثير… تبدأ بالاختيار الصحيح',
      description:
        'نربط العلامات التجارية بالشخصيات القادرة على صناعة التأثير، وتحويل المحتوى إلى فرص حقيقية للتواصل مع الجمهور.',
      presenceNote: 'مصر • باريس | أكثر من 20 عامًا من الخبرة',
    },
    s02: {
      eyebrow: 'نبذة عن الشركة',
      title: 'من نحن؟',
      paragraphs: [
        'ProMedia شركة متكاملة للإنتاج والتسويق والعلاقات العامة، بخبرة تمتد لأكثر من 20 عامًا في صناعة المحتوى والإنتاج الإعلامي وبناء العلامات التجارية وتنفيذ الحملات التسويقية.',
        'من خلال تواجدنا في مصر وباريس، وعلاقاتنا وتعاوناتنا مع شركات ومؤسسات كبرى، نقدم حلولًا إبداعية وتسويقية تجمع بين التخطيط والإنتاج والتنفيذ.',
        'نحن لا نقدم مجرد خدمة تسويقية منفصلة، بل نمتلك منظومة متكاملة تساعد العلامات التجارية على بناء حضور قوي، والوصول إلى الجمهور المناسب، وتحقيق أهدافها.',
      ],
      servicesTitle: 'خدماتنا',
      services: [
        'الإنتاج الإعلامي وصناعة المحتوى',
        'التسويق والإعلان',
        'العلاقات العامة',
        'إدارة منصات التواصل الاجتماعي',
        'التسويق عبر المؤثرين',
        'بناء العلامة الشخصية',
        'الحملات الإبداعية',
        'شراء المساحات الإعلانية',
      ],
      presenceLocations: 'مصر • باريس',
      experienceBadgeValue: '+20',
      experienceBadgeLabel: 'عامًا من الخبرة في الإنتاج والإعلام والتسويق',
    },
    s03: {
      eyebrow: 'قيمة التسويق الحديث',
      title: 'لماذا التسويق عبر المؤثرين؟',
      paragraphs: [
        'أصبح الجمهور أكثر تفاعلًا مع المحتوى الذي يقدمه أشخاص يتابعهم ويثق في آرائهم وتجاربهم.',
        'لم يعد الإعلان التقليدي وحده كافيًا؛ فالعلامات التجارية تحتاج إلى طرق أكثر قربًا من الجمهور، وأكثر قدرة على تقديم المنتجات والخدمات في سياق طبيعي وجذاب.',
      ],
      outcomesTitle: 'ماذا يحقق التسويق عبر المؤثرين؟',
      outcomes: [
        'الوصول إلى جماهير جديدة.',
        'بناء الوعي بالعلامة التجارية.',
        'تقديم المنتجات والخدمات من خلال تجارب واقعية.',
        'تعزيز الثقة والتفاعل مع الجمهور.',
        'دعم إطلاق المنتجات والخدمات.',
        'صناعة محتوى قابل لإعادة الاستخدام عبر المنصات الرقمية.',
      ],
      closingQuote: 'الجمهور يثق في التجارب… والعلامات التجارية تنمو بالتواصل الحقيقي.',
    },
    s04: {
      eyebrow: 'واقع السوق',
      title: 'التحدي الذي تواجهه العلامات التجارية',
      intro: [
        'اختيار المؤثر المناسب ليس مجرد البحث عن حساب لديه عدد كبير من المتابعين.',
        'التحدي الحقيقي هو الوصول إلى الشخص الذي يستطيع تقديم رسالة العلامة التجارية للجمهور المناسب، بالطريقة المناسبة، وفي الوقت المناسب.',
      ],
      challengesTitle: 'ومن أبرز التحديات',
      challenges: [
        'صعوبة الوصول إلى المؤثرين المناسبين.',
        'تعدد جهات التواصل والتفاوض.',
        'اختلاف الأسعار والعروض.',
        'صعوبة تحديد الجمهور الأكثر ملاءمة.',
        'عدم وضوح شكل التعاون والمحتوى المطلوب.',
        'تنسيق مواعيد التصوير والنشر.',
        'متابعة تنفيذ الاتفاقات وقياس النتائج.',
      ],
      closingQuote: 'المؤثر الأنسب ليس بالضرورة الأكثر عددًا في المتابعين.',
    },
    s05: {
      eyebrow: 'منظومة الإدارة المتكاملة',
      title: 'الحل المتكامل من ProMedia',
      intro: [
        'مع ProMedia، تحصل العلامة التجارية على شريك واحد يدير منظومة التعاون مع المؤثرين من البداية إلى النهاية.',
        'نساعدك على اختيار الشخصيات المناسبة، ووضع تصور الحملة، وإدارة التواصل والتفاوض، وتنظيم الإنتاج والنشر والمتابعة.',
      ],
      offeringsTitle: 'ما الذي نقدمه؟',
      offerings: [
        'الوصول إلى شبكة متنوعة من المؤثرين وصناع المحتوى.',
        'دراسة أهداف العلامة التجارية والجمهور المستهدف.',
        'ترشيح الشخصيات المناسبة لكل حملة.',
        'إعداد تصور إبداعي وتسويقي للتعاون.',
        'إدارة التواصل والتفاوض والتنسيق.',
        'تنظيم إنتاج المحتوى وتنفيذ الحملة.',
        'متابعة النشر والتأكد من تنفيذ الاتفاقات.',
        'تقديم تقارير وملخصات الأداء المتاحة.',
      ],
      closingQuote: 'شريك واحد. استراتيجية واحدة. إدارة متكاملة للحملة.',
    },
    s06: {
      eyebrow: 'الميزة التنافسية',
      title: 'لماذا تختار ProMedia؟',
      pillars: [
        {
          title: 'أكثر من 20 عامًا من الخبرة',
          description: 'خبرة ممتدة في الإنتاج والإعلام والتسويق.',
        },
        {
          title: 'حلول متكاملة',
          description: 'منظومة تجمع بين الإنتاج والتسويق والعلاقات العامة.',
        },
        {
          title: 'شبكة متنوعة من صناع المحتوى',
          description: 'شبكة متنوعة من المؤثرين وصناع المحتوى في مجالات متعددة.',
        },
        {
          title: 'اختيار استراتيجي دقيق',
          description: 'اختيار المؤثرين وفقًا لأهداف الحملة والجمهور وطبيعة العلامة التجارية.',
        },
        {
          title: 'إنتاج إبداعي احترافي',
          description: 'إمكانيات إنتاجية تساعد على تحويل الأفكار إلى محتوى احترافي.',
        },
        {
          title: 'إدارة شاملة من البداية للنهاية',
          description: 'إدارة متكاملة للتعاون من التخطيط حتى التنفيذ والمتابعة.',
        },
        {
          title: 'حملات مرنة',
          description: 'حلول مرنة تتناسب مع طبيعة كل علامة تجارية وميزانيتها.',
        },
      ],
    },
    s07: {
      eyebrow: 'شبكة المواهب وصناع المحتوى',
      title: 'أبرز الأسماء في شبكة ProMedia',
      description:
        'شبكة متنوعة تضم شخصيات وصناع محتوى يمتلكون أساليب مختلفة في التواصل مع الجمهور، ويقدمون محتوى في مجالات متعددة.',
      galleryOneTitle: 'نخبة صناع المحتوى — المجموعة الأولى',
      galleryTwoTitle: 'نخبة صناع المحتوى — المجموعة الثانية',
    },
    s08: {
      eyebrow: 'فئات المحتوى — 01',
      title: 'الترفيه والكوميديا',
      description:
        'محتوى يعتمد على الترفيه وخفة الظل والتفاعل، ويمنح العلامات التجارية فرصة للظهور بصورة قريبة من الجمهور وسهلة المشاركة والانتشار.',
      opportunities: [
        'الحملات الإعلانية الكوميدية.',
        'إطلاق المنتجات والخدمات.',
        'التحديات والتفاعلات.',
        'المحتوى الترفيهي المرتبط بالعلامة التجارية.',
        'الحملات الموسمية والترندات.',
        'تجارب المنتجات بأسلوب إبداعي.',
      ],
    },
    s09: {
      eyebrow: 'فئات المحتوى — 02',
      title: 'السفر والسياحة والتجارب',
      description:
        'نقدم للعلامات التجارية السياحية فرصة للوصول إلى الجمهور من خلال تجارب حقيقية، ومحتوى بصري جذاب، وقصص تنقل متعة اكتشاف الأماكن والوجهات الجديدة.',
      opportunities: [
        'الترويج للوجهات السياحية.',
        'حملات شركات السياحة والسفر.',
        'الترويج للفنادق والمنتجعات.',
        'تغطية الرحلات والتجارب.',
        'الحملات السياحية المحلية والدولية.',
        'تقديم تجارب السفر من خلال المحتوى القصصي.',
      ],
    },
    s10: {
      eyebrow: 'فئات المحتوى — 03',
      title: 'الأسرة والعلاقات وأسلوب الحياة',
      description:
        'محتوى قريب من الحياة اليومية، يتناول العلاقات الأسرية والتربية والتجارب العائلية، ويمنح العلامات التجارية فرصة للتواصل مع جمهور يهتم بالثقة والتجارب الواقعية.',
      opportunities: [
        'المنتجات العائلية والمنزلية.',
        'منتجات الأطفال والأمهات.',
        'التعليم والأنشطة الأسرية.',
        'أسلوب الحياة والتجارب اليومية.',
        'الحملات الموسمية والعائلية.',
        'تجارب المنتجات والتوصيات.',
      ],
    },
    s11: {
      eyebrow: 'فئات المحتوى — 04',
      title: 'الطعام والمطاعم',
      description:
        'التجربة هي أساس التأثير في عالم الطعام. ومن خلال محتوى التجارب والتذوق والتقييم، تستطيع العلامات التجارية الوصول إلى جمهور مهتم باكتشاف المطاعم والمنتجات الغذائية.',
      opportunities: [
        'افتتاح المطاعم والكافيهات.',
        'مراجعات وتجارب الطعام.',
        'إطلاق المنتجات الغذائية.',
        'تغطية الفروع والفعاليات.',
        'الحملات الموسمية والعروض.',
        'الترويج للعلامات التجارية الغذائية.',
      ],
    },
    s12: {
      eyebrow: 'فئات المحتوى — 05',
      title: 'الأعمال وريادة الأعمال',
      description:
        'محتوى يستند إلى الخبرة والتجربة العملية، ويخاطب أصحاب الأعمال والمهتمين بالتسويق وتطوير المشروعات وبناء الشركات.',
      contentDirections: [
        'ريادة الأعمال وإدارة الشركات.',
        'بناء العلامات التجارية.',
        'التسويق وصناعة المحتوى.',
        'القيادة والإدارة.',
        'تطوير المشروعات.',
        'الخبرات العملية والتجارب المهنية.',
      ],
      opportunities: [
        'المؤسسات والشركات.',
        'الخدمات المهنية.',
        'الحلول التسويقية والتقنية.',
        'المؤتمرات والفعاليات.',
        'برامج تطوير الأعمال.',
        'المبادرات الخاصة برواد الأعمال.',
      ],
    },
    s13: {
      eyebrow: 'فئات المحتوى — 06',
      title: 'الإدارة والتعليم وتطوير المهارات',
      description:
        'محتوى يركز على المعرفة وتطوير المهارات والتجارب العملية، ويساعد المؤسسات التعليمية والتدريبية على الوصول إلى جمهورها.',
      opportunities: [
        'المؤسسات التعليمية.',
        'مراكز التدريب.',
        'الدورات والبرامج التعليمية.',
        'المؤتمرات والندوات.',
        'المحتوى التثقيفي.',
        'برامج تطوير المهارات والإدارة.',
      ],
    },
    s14: {
      eyebrow: 'فئات المحتوى — 07',
      title: 'الرياضة واللياقة البدنية',
      description:
        'الرياضة ليست مجرد نشاط، بل أسلوب حياة ومجتمع من الجمهور المهتم بالتحدي والحركة والتجارب الرياضية.',
      opportunities: [
        'الفعاليات والأنشطة الرياضية.',
        'الملابس والمستلزمات الرياضية.',
        'المنتجات والخدمات المرتبطة بالرياضة.',
        'التحديات والمنافسات.',
        'الحملات المرتبطة بأسلوب الحياة النشط.',
      ],
    },
    s15: {
      eyebrow: 'فئات المحتوى — 08',
      title: 'القطاع الطبي والصحي',
      description:
        'نساعد المؤسسات الطبية والعلامات التجارية الصحية على تقديم خدماتها ومعلوماتها بصورة واضحة وقريبة من الجمهور، مع مراعاة طبيعة المحتوى الطبي وضرورة الدقة والمسؤولية.',
      opportunities: [
        'المستشفيات والمراكز الطبية.',
        'العيادات والتخصصات الطبية.',
        'حملات التوعية الصحية.',
        'التعريف بالخدمات الطبية.',
        'المبادرات الصحية والمجتمعية.',
        'المحتوى التثقيفي بالتعاون مع المتخصصين.',
      ],
    },
    s16: {
      eyebrow: 'فئات المحتوى — 09',
      title: 'المسؤولية المجتمعية والتأثير الإنساني',
      paragraphs: [
        'التأثير الحقيقي لا يقتصر على الترويج للمنتجات، بل يمتد إلى دعم المبادرات التي تصنع فرقًا في المجتمع.',
        'تساعد ProMedia المؤسسات على تقديم رسائلها المجتمعية والإنسانية من خلال محتوى هادف، وشخصيات قادرة على إيصال الرسالة بصورة مؤثرة.',
      ],
      opportunities: [
        'المبادرات الإنسانية.',
        'الحملات التوعوية.',
        'دعم المؤسسات والمبادرات المجتمعية.',
        'التوعية بالقضايا المجتمعية.',
        'الحملات ذات الأثر الاجتماعي.',
      ],
    },
    s17: {
      eyebrow: 'القنوات الرقمية',
      title: 'منصاتنا… حيث يوجد جمهورك',
      subtitle: 'نختار المنصة وفقًا لطبيعة الحملة والجمهور المستهدف ونوع المحتوى المطلوب.',
      platforms: [
        {
          name: 'Instagram',
          role: 'للمحتوى البصري وبناء الصورة الذهنية والتفاعل.',
        },
        {
          name: 'TikTok',
          role: 'للمحتوى السريع والترندات والوصول إلى جماهير جديدة.',
        },
        {
          name: 'Facebook',
          role: 'للوصول إلى شرائح متنوعة وبناء المجتمعات الرقمية.',
        },
        {
          name: 'YouTube',
          role: 'للمحتوى الطويل والتجارب والمراجعات والقصص.',
        },
        {
          name: 'Snapchat',
          role: 'للمحتوى اليومي والتواصل المباشر مع الجمهور.',
        },
      ],
    },
    s18: {
      eyebrow: 'نماذج التعاون',
      title: 'أشكال الحملات التي نقدمها',
      subtitle: 'نصمم شكل التعاون وفقًا لأهداف العلامة التجارية، وليس وفق قالب واحد ثابت.',
      formats: [
        {
          title: 'حملات الوعي بالعلامة التجارية',
          description: 'حملات لزيادة الوعي بالعلامة التجارية وتعزيز حضورها.',
        },
        {
          title: 'إطلاق المنتجات والخدمات',
          description: 'حملات إطلاق المنتجات والخدمات الجديدة.',
        },
        {
          title: 'زيارات ومراجعات المؤثرين',
          description: 'زيارات وتجارب ومراجعات يقدمها المؤثرون.',
        },
        {
          title: 'تغطية الفعاليات',
          description: 'تغطية الفعاليات والافتتاحات والمناسبات.',
        },
        {
          title: 'إرسال وتجربة المنتجات',
          description: 'إرسال المنتجات للمؤثرين لتجربتها وصناعة محتوى حولها.',
        },
        {
          title: 'صناعة المحتوى الإبداعي للعلامات',
          description: 'إنتاج محتوى إبداعي قابل للاستخدام عبر منصات العلامة التجارية.',
        },
        {
          title: 'سفراء العلامة التجارية',
          description: 'تعاونات طويلة المدى لبناء ارتباط مستمر بين المؤثر والعلامة التجارية.',
        },
        {
          title: 'الحملات المتكاملة',
          description: 'حملات تجمع بين أكثر من مؤثر ومنصة ونوع محتوى لتحقيق هدف تسويقي واحد.',
        },
      ],
    },
    s19: {
      eyebrow: 'تغطية شاملة للأسواق',
      title: 'القطاعات التي نخدمها',
      industries: [
        'القطاع الطبي والصحي',
        'الرياضة واللياقة البدنية',
        'الأسرة والتربية',
        'الدين والروحانيات',
        'التجزئة وأسلوب الحياة',
        'الطعام والمطاعم',
        'السفر والسياحة',
        'الترفيه والكوميديا',
        'الأعمال والتعليم',
        'المسؤولية المجتمعية',
        'العقارات',
        'الضيافة والفنادق',
        'التكنولوجيا',
        'الموضة والجمال',
      ],
      closingNote:
        'نحدد المؤثرين وطبيعة المحتوى وفقًا للقطاع والهدف والجمهور، مع الاستعانة بالمتخصصين عند الحاجة.',
    },
    s20: {
      eyebrow: 'تفصيل الاستراتيجية',
      title: 'كل علامة تجارية لها استراتيجية مختلفة',
      intro: 'نؤمن أن الحملة الناجحة تبدأ بفهم العلامة التجارية، وليس بمجرد اختيار أسماء مؤثرين.',
      factorsLabel: 'لذلك يتم تخصيص كل حملة بناءً على',
      factors: [
        'أهداف العلامة التجارية.',
        'طبيعة المنتج أو الخدمة.',
        'الجمهور المستهدف.',
        'المجال والسوق.',
        'النطاق الجغرافي.',
        'المنصات المناسبة.',
        'نوع المحتوى المطلوب.',
        'الميزانية المتاحة.',
        'توقيت الحملة.',
      ],
      closingQuote: 'المؤثر الصحيح. الجمهور الصحيح. الرسالة الصحيحة.',
    },
    s21: {
      eyebrow: 'التعاونات والأعمال الفعلية',
      title: 'شركاء النجاح والتعاونات',
      paragraphs: [
        'نؤمن أن كل تعاون ناجح يبدأ بفهم أهداف الشريك، وينتهي بتجربة تسويقية متكاملة تحقق قيمة للطرفين.',
        'في هذا الجزء نستعرض نماذج من العلامات التجارية والحملات والتعاونات التي يمكن توثيقها من خلال الشعارات والصور والمواد الفعلية.',
      ],
      closingQuote: 'من الأفكار إلى الأثر الحقيقي.',
      mediaCaptions: [
        'الملصق الرسمي لبرنامج كعب داير',
        'كواليس التصوير في المحطات الأوروبية',
        'لقطات ميدانية من الرحلات الشتوية',
        'تصوير مشترك مع الزوزات ومحمد الهجان',
      ],
    },
    s22: {
      eyebrow: 'منهجية العمل',
      title: 'كيف نعمل؟',
      steps: [
        {
          number: '01',
          title: 'فهم المتطلبات والأهداف',
          description: 'فهم العلامة التجارية وأهداف الحملة.',
        },
        {
          number: '02',
          title: 'بناء الاستراتيجية',
          description: 'تحديد الاستراتيجية والرسائل التسويقية المناسبة.',
        },
        {
          number: '03',
          title: 'اختيار صناع المحتوى',
          description: 'اختيار المؤثرين وصناع المحتوى المناسبين.',
        },
        {
          number: '04',
          title: 'التفاوض والتنسيق',
          description: 'إدارة التواصل والتفاوض وتنسيق تفاصيل التعاون.',
        },
        {
          number: '05',
          title: 'إنتاج المحتوى',
          description: 'تطوير وإنتاج المحتوى وفقًا للتصور المعتمد.',
        },
        {
          number: '06',
          title: 'تنفيذ الحملة',
          description: 'تنفيذ الحملة والنشر وفق الخطة المتفق عليها.',
        },
        {
          number: '07',
          title: 'المتابعة والتقارير',
          description: 'متابعة النشر وتقديم ملخص الأداء والنتائج المتاحة.',
        },
      ],
    },
    s23: {
      eyebrow: 'ابدأ رحلتك معنا',
      title: 'لنجعل علامتك التجارية جزءًا من التأثير',
      paragraphs: [
        'سواء كنت تستعد لإطلاق منتج جديد، أو تبحث عن زيادة الوعي بعلامتك التجارية، أو ترغب في الوصول إلى جمهور جديد، فإن ProMedia جاهزة لبناء التعاون المناسب لأهدافك.',
        'دعنا نبدأ بفهم احتياجات علامتك التجارية، ونصمم معًا حملة تصل إلى الجمهور الصحيح برسالة مؤثرة.',
      ],
      closingQuote: 'لنصنع التأثير معًا.',
      brandDisciplines: 'الإنتاج الإعلامي | التسويق | العلاقات العامة | التسويق عبر المؤثرين',
      emailLabel: 'البريد الإلكتروني',
      phoneLabel: 'الهاتف',
      copyright: 'جميع الحقوق محفوظة لشركة ProMedia.',
    },
  },

  en: {
    meta: {
      siteTitle: 'PROMEDIA — Influencer Marketing & Creator Network',
      presentationLabel: 'Interactive Company Presentation',
      timerLabel: 'Elapsed Time',
      sectionsIndexLabel: 'Sections Index',
      closeIndexLabel: 'Close Index',
      startPresentation: 'Start Presentation',
      scrollToExplore: 'Scroll down to explore',
      switchLangLabel: 'عربي',
      backToTop: 'Back to Top',
      verifiedProfileLabel: 'Official Profile',
      campaignOpportunitiesLabel: 'Campaign Opportunities',
      contentDirectionsLabel: 'Content Directions',
      creatorsRosterLabel: 'Creators',
      galleryOneLabel: 'Collection I',
      galleryTwoLabel: 'Collection II',
      logoSlotNotice: 'Dedicated Official ProMedia Logo Asset Slot',
      partnerSlotTitle: 'Verified Partner Logos',
      partnerSlotDesc:
        'Dedicated space for official, verified partner brand logos — replaceable directly without altering the presentation layout.',
      featuredProductionBadge: 'Verified Production & Collaboration',
      featuredProductionTitle: 'Kaab Dayer — Travel & Entertainment Production',
      featuredProductionDesc:
        'Authentic behind-the-scenes production photography featuring El Zozaat and Mohamed El Hagan on international travel shoots.',
    },
    sectionsMeta: [
      { id: 'section-01', number: '01', shortTitle: 'Cover' },
      { id: 'section-02', number: '02', shortTitle: 'Who We Are' },
      { id: 'section-03', number: '03', shortTitle: 'Why Influencers?' },
      { id: 'section-04', number: '04', shortTitle: 'The Challenge' },
      { id: 'section-05', number: '05', shortTitle: 'ProMedia Solution' },
      { id: 'section-06', number: '06', shortTitle: 'Why ProMedia?' },
      { id: 'section-07', number: '07', shortTitle: 'Featured Creators' },
      { id: 'section-08', number: '08', shortTitle: 'Entertainment' },
      { id: 'section-09', number: '09', shortTitle: 'Travel & Tourism' },
      { id: 'section-10', number: '10', shortTitle: 'Family & Lifestyle' },
      { id: 'section-11', number: '11', shortTitle: 'Food & Dining' },
      { id: 'section-12', number: '12', shortTitle: 'Business' },
      { id: 'section-13', number: '13', shortTitle: 'Education' },
      { id: 'section-14', number: '14', shortTitle: 'Sports & Fitness' },
      { id: 'section-15', number: '15', shortTitle: 'Healthcare' },
      { id: 'section-16', number: '16', shortTitle: 'Social Impact' },
      { id: 'section-17', number: '17', shortTitle: 'Our Platforms' },
      { id: 'section-18', number: '18', shortTitle: 'Campaign Formats' },
      { id: 'section-19', number: '19', shortTitle: 'Industries' },
      { id: 'section-20', number: '20', shortTitle: 'Custom Campaigns' },
      { id: 'section-21', number: '21', shortTitle: 'Collaborations' },
      { id: 'section-22', number: '22', shortTitle: 'How We Work' },
      { id: 'section-23', number: '23', shortTitle: "Let's Work Together" },
    ],
    s01: {
      eyebrow: 'INFLUENCER MARKETING & CREATOR NETWORK',
      mainTitle: 'PROMEDIA',
      subtitle: 'INFLUENCER MARKETING & CREATOR NETWORK',
      tagline: 'Influence. Creativity. Connection.',
      description:
        'We connect brands with personalities capable of creating genuine influence, turning content into real opportunities to engage audiences.',
      presenceNote: 'Egypt • Paris | 20+ Years of Experience',
    },
    s02: {
      eyebrow: 'Company Profile',
      title: 'Who We Are',
      paragraphs: [
        'ProMedia is an integrated production, marketing, and public relations company with more than 20 years of experience in content creation, media production, brand building, and executing marketing campaigns.',
        'Through our presence in Egypt and Paris, and our relationships and collaborations with major companies and institutions, we deliver creative and marketing solutions that unite planning, production, and execution.',
        'We do not offer an isolated marketing service — we operate an integrated ecosystem that helps brands build a strong presence, reach the right audience, and achieve their goals.',
      ],
      servicesTitle: 'Our Services',
      services: [
        'Media Production & Content Creation',
        'Marketing & Advertising',
        'Public Relations',
        'Social Media Management',
        'Influencer Marketing',
        'Personal Branding',
        'Creative Campaigns',
        'Media Buying',
      ],
      presenceLocations: 'Egypt • Paris',
      experienceBadgeValue: '20+',
      experienceBadgeLabel: 'Years of Experience in Production, Media & Marketing',
    },
    s03: {
      eyebrow: 'Modern Brand Resonance',
      title: 'Why Influencer Marketing?',
      paragraphs: [
        'Audiences today engage far more deeply with content created by people they follow and whose opinions and real-life experiences they trust.',
        'Traditional advertising alone is no longer enough; brands need closer, more authentic ways to reach people and present products and services in a natural, compelling context.',
      ],
      outcomesTitle: 'What Influencer Marketing Delivers',
      outcomes: [
        'Reaching new target audiences.',
        'Building strong brand awareness.',
        'Presenting products and services through real-world experiences.',
        'Strengthening audience trust and engagement.',
        'Supporting product and service launches.',
        'Creating reusable content across digital platforms.',
      ],
      closingQuote: 'People Trust Experiences. Brands Grow Through Connections.',
    },
    s04: {
      eyebrow: 'Market Reality',
      title: 'The Challenge Brands Face',
      intro: [
        'Choosing the right influencer is never just about finding an account with a large follower count.',
        'The real challenge is reaching the person who can deliver your brand message to the right audience, in the right way, at the right moment.',
      ],
      challengesTitle: 'Key Challenges',
      challenges: [
        'Difficulty reaching the right influencers.',
        'Multiple points of contact and fragmented negotiations.',
        'Inconsistent pricing and commercial offers.',
        'Difficulty identifying the most relevant audience.',
        'Lack of clarity around collaboration scope and required content.',
        'Coordinating production and publishing schedules.',
        'Tracking agreement execution and measuring outcomes.',
      ],
      closingQuote: 'The Right Influencer Is Not Always the Biggest Influencer.',
    },
    s05: {
      eyebrow: 'End-to-End Management',
      title: 'The ProMedia Solution',
      intro: [
        'With ProMedia, your brand gains a single strategic partner managing the entire influencer collaboration ecosystem from start to finish.',
        'We help you select the right personalities, craft the campaign concept, manage communication and negotiation, and oversee production, publishing, and follow-up.',
      ],
      offeringsTitle: 'What We Deliver',
      offerings: [
        'Access to a diverse network of influencers and content creators.',
        'Studying brand objectives and target audiences.',
        'Shortlisting the right personalities for each campaign.',
        'Developing a creative and marketing concept for the collaboration.',
        'Managing communication, negotiation, and coordination.',
        'Organizing content production and campaign execution.',
        'Monitoring publishing and ensuring agreement fulfillment.',
        'Providing available performance reports and summaries.',
      ],
      closingQuote: 'One Partner. One Strategy. Complete Campaign Management.',
    },
    s06: {
      eyebrow: 'Competitive Advantage',
      title: 'Why Choose ProMedia?',
      pillars: [
        {
          title: '20+ Years of Experience',
          description: 'Extensive heritage in media production, broadcasting, and marketing.',
        },
        {
          title: 'Integrated Solutions',
          description: 'A unified ecosystem combining production, marketing, and public relations.',
        },
        {
          title: 'Diverse Creator Network',
          description: 'A wide spectrum of influencers and creators across multiple verticals.',
        },
        {
          title: 'Strategic Selection',
          description: 'Selecting creators based on campaign goals, audience fit, and brand identity.',
        },
        {
          title: 'Creative Production',
          description: 'In-house production capabilities that transform ideas into professional content.',
        },
        {
          title: 'End-to-End Management',
          description: 'Complete collaboration management from initial planning to execution and follow-up.',
        },
        {
          title: 'Flexible Campaigns',
          description: 'Tailored solutions adaptable to every brand profile and budget.',
        },
      ],
    },
    s07: {
      eyebrow: 'Creator Network Showcase',
      title: 'Featured Influencers in the ProMedia Network',
      description:
        'A diverse network of personalities and content creators with distinct audience communication styles across multiple content verticals.',
      galleryOneTitle: 'Featured Roster — Collection I',
      galleryTwoTitle: 'Featured Roster — Collection II',
    },
    s08: {
      eyebrow: 'Content Vertical — 01',
      title: 'Entertainment & Comedy',
      description:
        'Lighthearted, engaging entertainment content that gives brands an approachable, highly shareable presence with wide organic reach.',
      opportunities: [
        'Comedic advertising campaigns.',
        'Product and service launches.',
        'Interactive challenges and audience engagement.',
        'Brand-integrated entertainment content.',
        'Seasonal campaigns and cultural trends.',
        'Creative product experiences.',
      ],
    },
    s09: {
      eyebrow: 'Content Vertical — 02',
      title: 'Travel, Tourism & Experiences',
      description:
        'We give tourism and hospitality brands access to audiences through authentic journeys, compelling visual storytelling, and the joy of discovering new destinations.',
      opportunities: [
        'Promoting tourist destinations.',
        'Travel and tourism agency campaigns.',
        'Promoting hotels and resorts.',
        'Trip and experience coverage.',
        'Domestic and international tourism campaigns.',
        'Presenting travel experiences through storytelling content.',
      ],
    },
    s10: {
      eyebrow: 'Content Vertical — 03',
      title: 'Family, Relationships & Lifestyle',
      description:
        'Relatable everyday content covering family dynamics, parenting, and shared moments — connecting brands with audiences who value trust and real-life recommendations.',
      opportunities: [
        'Family and household products.',
        'Mother and child products.',
        'Education and family activities.',
        'Lifestyle and everyday experiences.',
        'Seasonal and family-focused campaigns.',
        'Product trials and trusted recommendations.',
      ],
    },
    s11: {
      eyebrow: 'Content Vertical — 04',
      title: 'Food & Restaurants',
      description:
        'Experience is the foundation of influence in the culinary world. Through tasting, reviews, and food storytelling, brands reach audiences eager to discover restaurants and food products.',
      opportunities: [
        'Restaurant and café openings.',
        'Food reviews and tasting experiences.',
        'Food product launches.',
        'Branch and event coverage.',
        'Seasonal campaigns and special offers.',
        'Promoting food and beverage brands.',
      ],
    },
    s12: {
      eyebrow: 'Content Vertical — 05',
      title: 'Business & Entrepreneurship',
      description:
        'Experience-driven content tailored for business owners, marketers, and audiences focused on venture growth and company building.',
      contentDirections: [
        'Entrepreneurship and company management.',
        'Brand building.',
        'Marketing and content creation.',
        'Leadership and management.',
        'Project and business development.',
        'Practical insights and professional experience.',
      ],
      opportunities: [
        'Corporations and enterprises.',
        'Professional services.',
        'Marketing and technology solutions.',
        'Conferences and industry events.',
        'Business development programs.',
        'Entrepreneurship initiatives.',
      ],
    },
    s13: {
      eyebrow: 'Content Vertical — 06',
      title: 'Management, Education & Skills Development',
      description:
        'Knowledge-focused content centered on skill development and practical learning, helping educational and training institutions connect with their target audiences.',
      opportunities: [
        'Educational institutions.',
        'Training centers.',
        'Courses and academic programs.',
        'Conferences and seminars.',
        'Educational and awareness content.',
        'Management and skill-development programs.',
      ],
    },
    s14: {
      eyebrow: 'Content Vertical — 07',
      title: 'Sports & Fitness',
      description:
        'Sports is more than an activity — it is a lifestyle and a passionate community driven by challenge, movement, and athletic experiences.',
      opportunities: [
        'Sports events and activities.',
        'Athletic apparel and sports gear.',
        'Sports-related products and services.',
        'Challenges and competitions.',
        'Active lifestyle campaigns.',
      ],
    },
    s15: {
      eyebrow: 'Content Vertical — 08',
      title: 'Medical & Healthcare',
      description:
        'We help medical institutions and healthcare brands communicate their services and information clearly and accessibly, upholding the accuracy and responsibility required for medical content.',
      opportunities: [
        'Hospitals and medical centers.',
        'Clinics and medical specialties.',
        'Health awareness campaigns.',
        'Introducing medical services.',
        'Health and community initiatives.',
        'Educational content in collaboration with specialists.',
      ],
    },
    s16: {
      eyebrow: 'Content Vertical — 09',
      title: 'Social Responsibility & Human Impact',
      paragraphs: [
        'True influence goes beyond promoting products — it extends to supporting initiatives that make a meaningful difference in society.',
        'ProMedia helps organizations deliver their social and humanitarian messages through purposeful content and personalities capable of communicating with genuine impact.',
      ],
      opportunities: [
        'Humanitarian initiatives.',
        'Public awareness campaigns.',
        'Supporting community organizations and initiatives.',
        'Raising awareness around social causes.',
        'Social-impact campaigns.',
      ],
    },
    s17: {
      eyebrow: 'Digital Channels',
      title: 'Our Platforms… Where Your Audience Lives',
      subtitle: 'We select each platform based on campaign objectives, target audience, and required content format.',
      platforms: [
        {
          name: 'Instagram',
          role: 'For visual storytelling, brand image building, and audience engagement.',
        },
        {
          name: 'TikTok',
          role: 'For fast-paced content, cultural trends, and reaching new audiences.',
        },
        {
          name: 'Facebook',
          role: 'For reaching diverse demographics and building digital communities.',
        },
        {
          name: 'YouTube',
          role: 'For long-form storytelling, deep-dive experiences, and reviews.',
        },
        {
          name: 'Snapchat',
          role: 'For daily moments and direct, personal audience connection.',
        },
      ],
    },
    s18: {
      eyebrow: 'Collaboration Models',
      title: 'Campaign Formats We Deliver',
      subtitle: 'We architect every collaboration around your brand goals — never a one-size-fits-all template.',
      formats: [
        {
          title: 'Brand Awareness Campaigns',
          description: 'Campaigns designed to elevate brand visibility and strengthen market presence.',
        },
        {
          title: 'Product Launches',
          description: 'Dedicated launch campaigns for new products and services.',
        },
        {
          title: 'Influencer Visits & Reviews',
          description: 'Authentic creator visits, firsthand experiences, and detailed reviews.',
        },
        {
          title: 'Event Coverage',
          description: 'Live and editorial coverage of events, openings, and milestones.',
        },
        {
          title: 'Product Seeding',
          description: 'Sending products to creators to experience and feature organically.',
        },
        {
          title: 'UGC & Content Creation',
          description: 'Producing creative, brand-ready content for use across your own channels.',
        },
        {
          title: 'Brand Ambassadors',
          description: 'Long-term partnerships that build sustained affinity between creator and brand.',
        },
        {
          title: 'Integrated Campaigns',
          description: 'Multi-creator, multi-platform campaigns uniting diverse formats toward one goal.',
        },
      ],
    },
    s19: {
      eyebrow: 'Cross-Sector Coverage',
      title: 'Industries We Serve',
      industries: [
        'Medical & Healthcare',
        'Sports & Fitness',
        'Family & Parenting',
        'Religion & Spirituality',
        'Retail & Lifestyle',
        'Food & Restaurants',
        'Travel & Tourism',
        'Entertainment & Comedy',
        'Business & Education',
        'Social Responsibility',
        'Real Estate',
        'Hospitality',
        'Technology',
        'Fashion & Beauty',
      ],
      closingNote:
        'We match creators and content formats to each industry, objective, and audience — bringing in subject-matter specialists whenever needed.',
    },
    s20: {
      eyebrow: 'Strategic Tailoring',
      title: 'Every Brand Requires a Different Strategy',
      intro: 'We believe a successful campaign starts with understanding the brand — not simply picking creator names.',
      factorsLabel: 'Every campaign is customized around',
      factors: [
        'Brand objectives.',
        'Nature of the product or service.',
        'Target audience.',
        'Industry and market.',
        'Geographic scope.',
        'Appropriate platforms.',
        'Required content format.',
        'Available budget.',
        'Campaign timing.',
      ],
      closingQuote: 'Right Creator. Right Audience. Right Message.',
    },
    s21: {
      eyebrow: 'Authentic Collaborations',
      title: 'Our Brands & Collaborations',
      paragraphs: [
        'We believe every successful collaboration starts with understanding partner goals and concludes with an integrated marketing experience that delivers mutual value.',
        'This showcase highlights documented productions, campaigns, and collaborations represented through verified logos, photography, and authentic media assets.',
      ],
      closingQuote: 'From Ideas to Impact.',
      mediaCaptions: [
        'Kaab Dayer Official Show Key Art',
        'Behind the Scenes — European Rail Production',
        'On-Location Winter Travel Shoot',
        'Joint Production Featuring El Zozaat & Mohamed El Hagan',
      ],
    },
    s22: {
      eyebrow: 'Our Process',
      title: 'How We Work',
      steps: [
        {
          number: '01',
          title: 'Understanding the Brief',
          description: 'Understanding the brand and core campaign objectives.',
        },
        {
          number: '02',
          title: 'Strategy Development',
          description: 'Defining the right strategy and marketing messages.',
        },
        {
          number: '03',
          title: 'Creator Selection',
          description: 'Selecting the right influencers and content creators.',
        },
        {
          number: '04',
          title: 'Negotiation & Coordination',
          description: 'Managing communication, negotiation, and collaboration logistics.',
        },
        {
          number: '05',
          title: 'Content Production',
          description: 'Developing and producing content aligned with the approved concept.',
        },
        {
          number: '06',
          title: 'Campaign Execution',
          description: 'Executing the campaign and publishing according to the agreed schedule.',
        },
        {
          number: '07',
          title: 'Follow-up & Reporting',
          description: 'Monitoring publishing and delivering available performance summaries.',
        },
      ],
    },
    s23: {
      eyebrow: 'Start the Conversation',
      title: "Let's Make Your Brand Part of the Influence",
      paragraphs: [
        'Whether you are preparing to launch a new product, looking to elevate brand awareness, or seeking to reach a new audience, ProMedia is ready to build the right collaboration for your goals.',
        'Let us start by understanding your brand needs and design a campaign that reaches the right audience with an impactful message.',
      ],
      closingQuote: "Let's Create Influence Together.",
      brandDisciplines: 'Production | Marketing | PR | Influencer Marketing',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      copyright: 'All rights reserved to ProMedia.',
    },
  },
};
