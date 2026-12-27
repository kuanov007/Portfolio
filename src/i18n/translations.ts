export type Locale = 'uz' | 'ru' | 'en';

export const SUPPORTED_LOCALES: { code: Locale; shortLabel: string; nativeName: string }[] = [
  { code: 'uz', shortLabel: 'UZ', nativeName: "O'zbekcha" },
  { code: 'ru', shortLabel: 'RU', nativeName: 'Русский' },
  { code: 'en', shortLabel: 'EN', nativeName: 'English' },
];

export interface TranslationSchema {
  meta: {
    pageTitle: string;
    skipToContent: string;
  };
  nav: {
    home: string;
    about: string;
    experience: string;
    skills: string;
    projects: string;
    certifications: string;
    achievements: string;
    contact: string;
    letsTalk: string;
    primaryNavAria: string;
    mobileNavAria: string;
    openMenuAria: string;
    closeMenuAria: string;
    activeLabel: string;
    languageSelectorAria: string;
    switchToLight: string;
    switchToDark: string;
  };
  hero: {
    kicker: string;
    headlinePrefix: string;
    headlineHighlight: string;
    headlineSuffix: string;
    subtitle: string;
    exploreWork: string;
    downloadCv: string;
    checkingCv: string;
    previewPdf: string;
    previewPdfAria: string;
  };
  terminal: {
    replayAria: string;
    roleOutput: string;
    interestsOutputs: [string, string, string];
    statusOutput: string;
    locationLabel: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    description: string;
    pillars: {
      number: string;
      title: string;
      description: string;
    }[];
    education: {
      university: string;
      degree: string;
      period: string;
      location: string;
      graduated: string;
    };
  };
  experience: {
    eyebrow: string;
    heading: string;
    subheading: string;
    softwareEngineeringLabel: string;
    stackLabel: string;
    additionalHeading: string;
    tenzorsoft: {
      position: string;
      period: string;
      description: string;
      contributions: {
        code: string;
        title: string;
        bullets: string[];
      }[];
    };
    robotis: {
      position: string;
      period: string;
      categoryLabel: string;
      description: string;
      responsibilities: string[];
    };
  };
  skills: {
    eyebrow: string;
    heading: string;
    subheading: string;
    filterAria: string;
    allTab: string;
    categories: {
      'Programming Languages': string;
      Backend: string;
      'Database & Messaging': string;
      'Cloud & Infrastructure': string;
      'Development Tools': string;
      Testing: string;
      'Engineering Principles': string;
    };
    tabLabels: {
      'Programming Languages': string;
      Backend: string;
      'Database & Messaging': string;
      'Cloud & Infrastructure': string;
      'Development Tools': string;
      Testing: string;
      'Engineering Principles': string;
    };
  };
  projects: {
    eyebrow: string;
    heading: string;
    subheading: string;
    contributionHeading: string;
    viewDetails: string;
    viewDetailsAriaPrefix: string;
    repositoryLabel: string;
    viewRepositoryLabel: string;
    closeModalAria: string;
    overviewHeading: string;
    architectureHeading: string;
    stackHeading: string;
    items: Record<
      | 'custom-http-server'
      | 'toir'
      | 'treasury-financial-systems'
      | 'mynrg-ev-charging'
      | 'lms-platform',
      {
        number: string;
        category: string;
        contextLabel: string;
        status: string;
        description: string;
        contribution: string;
        architectureNotes: string;
        previewAria: string;
      }
    >;
  };
  highlights: {
    eyebrow: string;
    heading: string;
    subheading: string;
    diagramAria: string;
    items: {
      id: string;
      code: string;
      title: string;
      summary: string;
    }[];
  };
  achievements: {
    eyebrow: string;
    heading: string;
    subheading: string;
    items: {
      id: string;
      award: string;
      event: string;
      date: string;
      context: string;
    }[];
  };
  certifications: {
    eyebrow: string;
    heading: string;
    verifiedCountLabel: string;
    verifyLabel: string;
    copiedLabel: string;
    copyAriaPrefix: string;
    verifyAriaPrefix: string;
    descriptions: Record<
      'java-basic' | 'oop-patterns' | 'rest-api' | 'sql-intermediate' | 'google-linux-sql',
      string
    >;
  };
  credentials: {
    educationEyebrow: string;
    educationHeading: string;
    universityFull: string;
    degree: string;
    graduated: string;
    certifications: {
      id: string;
      title: string;
      issuer: string;
      year: string;
    }[];
    languagesEyebrow: string;
    languagesHeading: string;
    languages: {
      language: string;
      level: string;
      note: string;
    }[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    subheading: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      subjectLabel: string;
      subjectPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      helperNotePrefix: string;
      submitButton: string;
      submittingButton: string;
      successTitle: string;
      successMessage: string;
      successToast: string;
      errorTitle: string;
      errorMessage: string;
      errorNotConfigured: string;
      errorToast: string;
      errors: {
        nameRequired: string;
        nameMin: string;
        emailRequired: string;
        emailInvalid: string;
        subjectRequired: string;
        subjectMin: string;
        messageRequired: string;
        messageMin: string;
      };
    };
  };
  footer: {
    tagline: string;
    navAria: string;
    rightsReserved: string;
    location: string;
  };
  cv: {
    downloadingToast: string;
    missingTitle: string;
    missingLine1Prefix: string;
    missingLine1Suffix: string;
    missingLine2Prefix: string;
    closeButton: string;
    requestEmailButton: string;
    requestEmailSubject: string;
    closeModalAria: string;
    dismissToastAria: string;
  };
}

export const translations: Record<Locale, TranslationSchema> = {
  uz: {
    meta: {
      pageTitle: 'Azamat Kuanov — Java & Kotlin Backend Developer',
      skipToContent: "Asosiy kontentga o'tish",
    },
    nav: {
      home: 'Bosh sahifa',
      about: 'Men haqimda',
      experience: 'Tajriba',
      skills: "Ko'nikmalar",
      projects: 'Loyihalar',
      certifications: 'Sertifikatlar',
      achievements: 'Yutuqlar',
      contact: 'Aloqa',
      letsTalk: "Bog'lanish",
      primaryNavAria: 'Asosiy navigatsiya',
      mobileNavAria: 'Mobil navigatsiya',
      openMenuAria: 'Navigatsiya menyusini ochish',
      closeMenuAria: 'Navigatsiya menyusini yopish',
      activeLabel: 'Faol',
      languageSelectorAria: 'Tilni tanlash',
      switchToLight: "Yorug' mavzuga o'tish",
      switchToDark: "Qorong'i mavzuga o'tish",
    },
    hero: {
      kicker: 'JAVA BACKEND DEVELOPER · TOSHKENT',
      headlinePrefix: '',
      headlineHighlight: 'Ishonchli backend',
      headlineSuffix: 'tizimlar. Muhim dasturiy yechimlar.',
      subtitle:
        "Men Azamat, korporativ ilovalar, moliyaviy tizimlar, REST API va ma'lumotlar bazasiga asoslangan yechimlarni yaratish tajribasiga ega Java Backend dasturchiman.",
      exploreWork: "Loyihalarni ko'rish",
      downloadCv: 'CV yuklab olish',
      checkingCv: 'Tekshirilmoqda...',
      previewPdf: "PDF ko'rish",
      previewPdfAria: "CV PDF faylini yangi oynada ko'rish",
    },
    terminal: {
      replayAria: 'Terminal animatsiyasini qayta ijro etish',
      roleOutput: 'Java Backend Developer',
      interestsOutputs: [
        'Backend arxitekturasi',
        "Ma'lumotlar bazasi muhandisligi",
        'Tizim integratsiyalari',
      ],
      statusOutput: 'Ishonchli dasturlar yaratilmoqda.',
      locationLabel: "Toshkent, O'zbekiston",
    },
    about: {
      eyebrow: 'Men haqimda',
      heading: 'Koddan tashqari muhandislik.',
      description:
        "Dasturlashdagi yo'lim tizimlar sahna ortida qanday ishlashiga bo'lgan qiziqishdan boshlangan. Menga backend arxitekturasini loyihalash, murakkab biznes muammolarini hal qilish, ma'lumotlar bazalarini optimallashtirish va ishonchli integratsiyalar qurish yoqadi.",
      pillars: [
        {
          number: '01',
          title: 'Backend muhandisligi',
          description:
            'Qayta foydalanishga qulay API lar va korporativ backend ilovalarni loyihalash.',
        },
        {
          number: '02',
          title: "Ma'lumotlar bazasi",
          description:
            "Relyatsion ma'lumotlar modellari, SQL optimallashtirish, tranzaksiyalar va migratsiyalar bilan ishlash.",
        },
        {
          number: '03',
          title: 'Tizim integratsiyasi',
          description:
            'Ilovalarni tashqi platformalar bilan ulash va biznes jarayonlarni avtomatlashtirish.',
        },
      ],
      education: {
        university: 'Toshkent Axborot Texnologiyalari Universiteti (TATU)',
        degree: 'Bakalavr darajasi — Kompyuter injiniringi',
        period: '2020–2024',
        location: "Toshkent, O'zbekiston",
        graduated: '2024-yilda tamomlangan',
      },
    },
    experience: {
      eyebrow: 'Kasbiy tajriba',
      heading: 'Tizimlar yaratilgan tajriba',
      subheading:
        "Korporativ moliyaviy platformalar, davlat tizimlari integratsiyasi, elektromobillar quvvatlash infratuzilmasi va ta'lim tizimlari bo'yicha amaliy backend tajriba.",
      softwareEngineeringLabel: 'Dasturiy injiniring',
      stackLabel: 'Texnologiyalar:',
      additionalHeading: "Qo'shimcha kasbiy tajriba",
      tenzorsoft: {
        position: 'Java Backend Developer',
        period: '2025-yil oktabr – 2026-yil may',
        description:
          "Korporativ backend ilovalar, moliyaviy jarayonlar, tashqi platformalar bilan integratsiyalar va ma'lumotlar bazasiga asoslangan tizimlar ustida ishladim.",
        contributions: [
          {
            code: 'A',
            title: "G'aznachilik va moliyaviy tizimlar",
            bullets: [
              'Spring Boot yordamida RESTful API larni ishlab chiqdim.',
              "Moliyaviy tranzaksiyalarni qayta ishlash va g'aznachilik jarayonlarida qatnashdim.",
              'Moliyaviy operatsiyalar uchun biznes mantiqini amalga oshirdim.',
            ],
          },
          {
            code: 'B',
            title: 'Davlat platformalari bilan integratsiya',
            bullets: [
              'Ilovalarni davlat va nazorat platformalari bilan integratsiya qildim.',
              "Elektron hisob-fakturalar va ma'lumotlar sinxronizatsiyasini avtomatlashtirdim.",
              'Mahsulot va xizmatlar milliy tasnif kodlarini dinamik moslashtirishni joriy qildim.',
            ],
          },
          {
            code: 'C',
            title: 'MyNRG EV Charging platformasi',
            bullets: [
              'Bir vaqtning o‘zida bir nechta quvvatlash sessiyalarini qo‘llab-quvvatlovchi backend arxitekturasiga hissa qo‘shdim.',
              'Elektromobillarni quvvatlash ekotizimi uchun backend servislarida ishladim.',
            ],
          },
          {
            code: 'D',
            title: "Ma'lumotlar bazasi muhandisligi",
            bullets: [
              'PostgreSQL relyatsion sxemalarini loyihaladim va optimallashtirdim.',
              "Flyway orqali ma'lumotlar bazasi migratsiyalarini amalga oshirdim.",
              "Ma'lumotlar izchilligi va bazaviy tuzilmalar bilan ishladim.",
            ],
          },
          {
            code: 'E',
            title: 'API hujjatlashtirish',
            bullets: [
              'Swagger/OpenAPI yordamida REST API hujjatlarini standartlashtirdim.',
              'Frontend integratsiyasi va dasturchilarning loyihaga moslashuvini yengillashtirdim.',
            ],
          },
          {
            code: 'F',
            title: 'LMS Platforma',
            bullets: [
              'Test savollari va javob variantlari uchun rasm yuklash funksiyasini yaratdim.',
              'Rasmlarni saqlash uchun AWS S3 ni integratsiya qildim.',
              'Savollarni kategoriyalash tizimini joriy qildim.',
              'Moslashuvchan qayta topshirish (retake) funksiyasini ishlab chiqdim.',
            ],
          },
        ],
      },
      robotis: {
        position: 'Robot operatori (Robot Pilot)',
        period: '2026-yil may – Hozirgacha',
        categoryLabel: "Qo'shimcha kasbiy tajriba · Dasturlashdan tashqari soha",
        description: 'Avtonom robototexnika tizimlari bilan operatsion muhitda ishlash.',
        responsibilities: [
          'Turli hududlardagi avtonom robotlarni masofadan boshqarish.',
          'Jonli kamera tasvirlari va sensor ma’lumotlarini kuzatish.',
          'Aloqa uzilishlari va texnik nosozliklarni bartaraf etish.',
          'Jamoa a’zolari bilan operatsion jarayonlarni muvofiqlashtirish.',
        ],
      },
    },
    skills: {
      eyebrow: "Texnik ko'nikmalar",
      heading: 'Ishlaydigan texnologiyalarim',
      subheading:
        "Asosiy dasturlash tillari, Spring ekotizimi freymvorklari, ma'lumotlar bazalari, xabar almashish tizimlari, infratuzilma va testlash vositalari.",
      filterAria: "Texnologiyalarni toifa bo'yicha saralash",
      allTab: 'Barchasi',
      categories: {
        'Programming Languages': 'Dasturlash tillari',
        Backend: 'Backend',
        'Database & Messaging': "Ma'lumotlar bazasi va xabarlar",
        'Cloud & Infrastructure': 'Bulut va infratuzilma',
        'Development Tools': 'Dasturlash vositalari',
        Testing: 'Testlash',
        'Engineering Principles': 'Muhandislik tamoyillari',
      },
      tabLabels: {
        'Programming Languages': 'Tillar',
        Backend: 'Backend',
        'Database & Messaging': 'DB va Queue',
        'Cloud & Infrastructure': 'DevOps',
        'Development Tools': 'Vositalar',
        Testing: 'Testlash',
        'Engineering Principles': 'Arxitektura',
      },
    },
    projects: {
      eyebrow: 'Tanlangan loyihalar',
      heading: 'Loyihalar va muhandislik ishlari',
      subheading:
        "Operatsion boshqaruv, moliyaviy tizimlar, IoT quvvatlash va ta'lim platformalari bo'yicha korporativ backend hissalar hamda shaxsiy muhandislik ishlari.",
      contributionHeading: 'Mening hissam',
      viewDetails: 'Batafsil',
      viewDetailsAriaPrefix: "loyihasi tafsilotlarini ko'rish",
      repositoryLabel: 'Repozitoriy',
      viewRepositoryLabel: "Repozitoriyni ko'rish",
      closeModalAria: 'Loyiha oynasini yopish',
      overviewHeading: 'Umumiy tavsif',
      architectureHeading: 'Arxitektura qaydlari',
      stackHeading: 'Texnologiyalar steki',
      items: {
        'custom-http-server': {
          number: 'LOYIHA 01',
          category: 'Past darajadagi tizimlar va tarmoq',
          contextLabel: 'Mustaqil ochiq kodli loyiha',
          status: 'Yakunlangan',
          description:
            "Hodisalarga asoslangan I/O, past darajadagi tarmoq va parallellikni chuqur o'rganish uchun tashqi freymvorklarsiz Java 21 da noldan yaratilgan yengil, bloklamaydigan HTTP/1.1 server.",
          contribution: [
            'Arxitektura: Tayyor freymvorklarsiz, noldan event-driven HTTP/1.1 server yozdim (Java NIO).',
            "Ko'p so'rovni parallel boshqarish: Java 21 Virtual Threads yordamida asosiy oqimni bloklamasdan so'rovlarni parallel qayta ishlashni yo'lga qo'ydim.",
            "HTTP so'rovlar: Barcha asosiy metodlar (GET, POST, PUT, DELETE, HEAD, OPTIONS) uchun parser va router yozdim.",
            "Tezlik va samaradorlik: Keep-Alive qo'llab-quvvatlashini qo'shib, har bir so'rov uchun yangi ulanish ochish xarajatini kamaytirdim.",
          ].join('\n'),
          architectureNotes:
            "OP_READ/OP_WRITE vazifalarini Virtual Threads bajaruvchisiga uzatuvchi event loop, GC yuklamasini kamaytirish uchun ByteBuffer larni qayta ishlatuvchi Buffer Pool hamda bo'sh Keep-Alive TCP ulanishlarini avtomatik yopuvchi Connection Timeout Manager arxitekturasi.",
          previewAria: 'Custom HTTP Server Java NIO va Virtual Threads arxitektura diagrammasi',
        },
        toir: {
          number: 'LOYIHA 02',
          category: 'Korporativ boshqaruv backendi',
          contextLabel: 'Ishlab chiqarish backend tizimi',
          status: 'Korporativ backend hissasi',
          description:
            'Uskunalarni boshqarish, nosozlik arizalari, texnik xizmat jarayonlari, ish buyurtmalari, vazifalar va operatsion jarayonlarga qaratilgan backend tizim.',
          contribution:
            'Spring Boot REST endpointlarini, Spring Data JPA yordamida relyatsion workflow larni va PostgreSQL asosida ish buyurtmalari holatini boshqarishni ishlab chiqdim hamda qo‘llab-quvvatladim.',
          architectureNotes:
            'Aktivlar reestri, nosozlik xabarlari, rejali texnik xizmat va ish buyurtmalari bajarilishi jurnalini bog‘lovchi domen servislar.',
          previewAria: 'TOIR uskuna va texnik xizmat jarayoni arxitektura diagrammasi',
        },
        'treasury-financial-systems': {
          number: 'LOYIHA 03',
          category: 'Korporativ moliyaviy dastur',
          contextLabel: 'Ishlab chiqarish backend tizimi',
          status: 'Korporativ backend hissasi',
          description:
            "G'aznachilik jarayonlari, moliyaviy operatsiyalar hamda tashqi davlat va nazorat platformalari bilan integratsiyalar uchun backend funksionallik.",
          contribution:
            'G‘aznachilik REST API lari, moliyaviy operatsiyalar biznes mantiqi, elektron hisob-fakturalar sinxronizatsiyasi, milliy tasnif kodlari moslashuvi va Swagger/OpenAPI hujjatlarini amalga oshirdim.',
          architectureNotes:
            'Ichki hisob tekshiruvlarini tashqi nazorat shlyuzlari va standartlashtirilgan OpenAPI shartnomalari bilan muvofiqlashtiruvchi tranzaksion moliyaviy qatlam.',
          previewAria: 'Moliyaviy jarayon va nazorat tizimi integratsiyasi diagrammasi',
        },
        'mynrg-ev-charging': {
          number: 'LOYIHA 04',
          category: 'IoT va backend muhandisligi',
          contextLabel: 'Ishlab chiqarish backend tizimi',
          status: 'Korporativ backend hissasi',
          description:
            "Bir nechta quvvatlash sessiyalarini va qurilmalar bilan bog'liq jarayonlarni qo'llab-quvvatlovchi elektromobillarni quvvatlash ekotizimi.",
          contribution:
            'Parallel quvvatlash sessiyalarini boshqarish, stansiya holatini sinxronlash va apparat qismi bilan bog‘liq API endpointlar backend arxitekturasiga hissa qo‘shdim.',
          architectureNotes:
            'Raspberry Pi kontrollerlarini PostgreSQL sessiya jurnallari va REST boshqaruv API lari bilan bog‘lovchi parallel sessiyalar qatlami.',
          previewAria: 'MyNRG EV Charging parallel sessiyalar arxitektura diagrammasi',
        },
        'lms-platform': {
          number: 'LOYIHA 05',
          category: "Ta'lim texnologiyalari",
          contextLabel: 'Ishlab chiqarish backend tizimi',
          status: 'Korporativ backend hissasi',
          description:
            "Test savollarini boshqarish, rasm yuklash, AWS S3 saqlash, kategoriyalash va moslashuvchan qayta topshirish jarayonlari uchun backend funksionallik.",
          contribution:
            'Test savollari va javob variantlari uchun AWS S3 orqali rasm yuklash oqimlari, mavzu bo‘yicha kategoriyalash endpointlari hamda qayta topshirish mantiqini amalga oshirdim.',
          architectureNotes:
            'PostgreSQL relyatsion metama’lumotlarini Amazon S3 obyekt xotirasi bilan bog‘lovchi media yuklash va baholash servisi.',
          previewAria: 'LMS Platform AWS S3 va baholash tizimi diagrammasi',
        },
      },
    },
    highlights: {
      eyebrow: 'Asosiy imkoniyatlar',
      heading: 'Muhandislik yutuqlari va tajriba',
      subheading:
        "Moliyaviy tizimlar, tashqi integratsiyalar, relyatsion ma'lumotlar arxitekturasi va bulutli fayl saqlash yo'nalishlarida bajarilgan asosiy backend vazifalar.",
      diagramAria: "Backend so'rov, integratsiya va ma'lumotlar saqlash oqimi diagrammasi",
      items: [
        {
          id: 'rest-api',
          code: '01',
          title: 'Korporativ REST API ishlab chiqish',
          summary:
            'Spring Boot bilan tizimli kontrollerlar, validatsiya qatlamlari, DTO shartnomalari va aniq xato javoblarini loyihalash.',
        },
        {
          id: 'financial-logic',
          code: '02',
          title: 'Moliyaviy biznes mantiqi',
          summary:
            "Tranzaksion g'aznachilik operatsiyalari, hisob holatlari o'tishlari va barqaror tekshiruv qoidalarini amalga oshirish.",
        },
        {
          id: 'external-integrations',
          code: '03',
          title: 'Tashqi tizimlar integratsiyasi',
          summary:
            'Backend ilovalarni davlat va nazorat platformalari, elektron hisob-fakturalar hamda dinamik kod moslashtirish bilan bog‘lash.',
        },
        {
          id: 'postgres-schema',
          code: '04',
          title: 'PostgreSQL sxema loyihalash',
          summary:
            'Normallashtirilgan relyatsion jadvallar, tashqi kalit cheklovlari, indekslar va tezkor so‘rov yo‘llarini modellashtirish.',
        },
        {
          id: 'flyway-migrations',
          code: '05',
          title: 'Flyway bilan migratsiyalar',
          summary:
            'Muhitlar bo‘ylab versiyalangan va takrorlanadigan SQL migratsiyalar tarixini ishonchli boshqarish.',
        },
        {
          id: 's3-storage',
          code: '06',
          title: 'AWS S3 fayl saqlash',
          summary:
            'Savollar mediasi uchun multipart yuklashlar, obyekt kalitlari tuzilmasi va doimiy havolalarni boshqarish.',
        },
        {
          id: 'concurrent-sessions',
          code: '07',
          title: 'Parallel sessiyalarni qayta ishlash',
          summary:
            'Bir vaqtning o‘zida faol bo‘lgan bir nechta quvvatlash sessiyalarini holat izolyatsiyasi bilan barqaror boshqarish.',
        },
        {
          id: 'api-docs',
          code: '08',
          title: 'API hujjatlashtirish',
          summary:
            'Frontend hamkorligi va dasturchilar moslashuvini tezlashtirish uchun aniq Swagger/OpenAPI spetsifikatsiyalarini yuritish.',
        },
      ],
    },
    achievements: {
      eyebrow: 'E’tirof va natijalar',
      heading: 'Yutuqlar va e’tirof',
      subheading:
        "Java dasturlash va algoritmlar bo'yicha rasmiy musobaqa va o'quv yutuqlari.",
      items: [
        {
          id: 'pdp-olympiad',
          award: "3-o'rin",
          event: 'PDP Java Algorithms Olympiad',
          date: '2025-yil fevral',
          context: "Java tilida algoritmik masalalar yechish va ma'lumotlar tuzilmalari bo'yicha musobaqa.",
        },
        {
          id: 'pdp-best-student',
          award: "Eng yaxshi talaba mukofoti",
          event: 'PDP Academy',
          date: '2025-yil oktabr',
          context:
            "Java Backend Development yo'nalishida izchillik, texnik aniqlik va o'sish natijalari uchun berilgan.",
        },
      ],
    },
    certifications: {
      eyebrow: 'LITSENZIYA VA SERTIFIKATLAR',
      heading: 'Tasdiqlangan sertifikatlar',
      verifiedCountLabel: 'ta tasdiqlangan',
      verifyLabel: 'Tekshirish',
      copiedLabel: 'Nusxalandi',
      copyAriaPrefix: 'Sertifikat ID raqamini nusxalash',
      verifyAriaPrefix: 'Sertifikatni tekshirish',
      descriptions: {
        'java-basic':
          "Java asoslari, obyektga yo'naltirilgan dasturlash (OOP) va standart kutubxonalar bilan ishlash.",
        'oop-patterns':
          "Obyektga yo'naltirilgan arxitektura, SOLID tamoyillari va amaliy dasturlash patternlari.",
        'rest-api':
          "REST API bilan ishlash, HTTP metodlar, JSON ma'lumotlarini qayta ishlash va backend integratsiya.",
        'sql-intermediate':
          "Murakkab JOIN so'rovlari, ichki so'rovlar, agregatsiya va tahliliy SQL bilan ishlash.",
        'google-linux-sql':
          "Linux terminalida ishlash, tizim huquqlari va SQL ma'lumotlar bazasi asoslari.",
      },
    },
    credentials: {
      educationEyebrow: "Ta'lim va sertifikatlar",
      educationHeading: "Ta'lim va sertifikatlar",
      universityFull: 'Toshkent Axborot Texnologiyalari Universiteti',
      degree: 'Bakalavr darajasi — Kompyuter injiniringi',
      graduated: '2024-yilda tamomlangan',
      certifications: [
        {
          id: 'pdp-java-backend',
          title: 'Java Backend Development',
          issuer: 'PDP Academy',
          year: '2025',
        },
        {
          id: 'data-life-android',
          title: 'Android Development Foundation',
          issuer: 'Data Life Center',
          year: '2023',
        },
      ],
      languagesEyebrow: 'Muloqot',
      languagesHeading: 'Tillar',
      languages: [
        { language: "O'zbek tili", level: 'Ona tili', note: 'Asosiy til' },
        { language: 'Qozoq tili', level: 'C2', note: 'Mukammal' },
        { language: 'Ingliz tili', level: 'B2', note: "O'rta-yuqori daraja" },
        { language: 'Rus tili', level: 'A2', note: "Boshlang'ich daraja" },
      ],
    },
    contact: {
      eyebrow: 'Aloqa',
      heading: 'Mazmunli loyihalarni birga quramiz.',
      subheading:
        'Qiziqarli backend loyiha, ish taklifi yoki texnik muhokama bormi? Bemalol bog‘lanishingiz mumkin.',
      form: {
        nameLabel: 'Ism',
        namePlaceholder: 'Ismingiz',
        emailLabel: 'Email',
        emailPlaceholder: 'siz@kompaniya.com',
        subjectLabel: 'Mavzu',
        subjectPlaceholder: 'Java Backend lavozimi, tizim arxitekturasi yoki hamkorlik',
        messageLabel: 'Xabar',
        messagePlaceholder: 'Loyiha, jamoa yoki imkoniyat haqida qisqacha yozing...',
        helperNotePrefix: 'Xabar to‘g‘ridan-to‘g‘ri quyidagi manzilga yuboriladi:',
        submitButton: 'Xabar yuborish',
        submittingButton: 'Yuborilmoqda...',
        successTitle: 'Xabar muvaffaqiyatli yuborildi',
        successMessage:
          'Murojaatingiz uchun rahmat. Xabaringiz elektron pochtamga yuborildi — tez orada javob beraman.',
        successToast: 'Xabaringiz muvaffaqiyatli yuborildi.',
        errorTitle: 'Xabar yuborilmadi',
        errorMessage:
          'Xabarni yuborishda xatolik yuz berdi. Kiritilgan matn saqlab qolindi — iltimos, birozdan so‘ng qayta urinib ko‘ring.',
        errorNotConfigured:
          'EmailJS sozlamalari (.env) hali kiritilmagan. Iltimos, VITE_EMAILJS_* o‘zgaruvchilarini sozlang yoki to‘g‘ridan-to‘g‘ri email orqali bog‘laning.',
        errorToast: 'Xabar yuborishda xatolik yuz berdi. Qayta urinib ko‘ring.',
        errors: {
          nameRequired: 'Iltimos, ismingizni kiriting.',
          nameMin: 'Ism kamida 2 ta belgidan iborat bo‘lishi kerak.',
          emailRequired: 'Iltimos, email manzilingizni kiriting.',
          emailInvalid: 'To‘g‘ri email manzilini kiriting.',
          subjectRequired: 'Iltimos, qisqa mavzu kiriting.',
          subjectMin: 'Mavzu kamida 3 ta belgidan iborat bo‘lishi kerak.',
          messageRequired: 'Iltimos, xabar matnini yozing.',
          messageMin: 'Iltimos, batafsilroq ma’lumot yozing (kamida 15 ta belgi).',
        },
      },
    },
    footer: {
      tagline: 'Ishonchli tizimlar yarataman — har bir yechimda aniqlik.',
      navAria: 'Quyi navigatsiya',
      rightsReserved: 'Barcha huquqlar himoyalangan.',
      location: "Toshkent, O'zbekiston",
    },
    cv: {
      downloadingToast: 'Azamat_Kuanov_CV.pdf yuklab olinmoqda',
      missingTitle: 'CV PDF fayli hali yuklanmagan',
      missingLine1Prefix: 'Asl rezyume PDF fayli',
      missingLine1Suffix: 'manzilidan olinadi, ammo hozircha ushbu papkaga joylashtirilmagan.',
      missingLine2Prefix: 'Eng so‘nggi PDF rezyumeni to‘g‘ridan-to‘g‘ri email orqali so‘rashingiz mumkin:',
      closeButton: 'Yopish',
      requestEmailButton: 'Email orqali CV so‘rash',
      requestEmailSubject: 'CV so‘rovi — Azamat Kuanov',
      closeModalAria: 'Oynani yopish',
      dismissToastAria: 'Bildirishnomani yopish',
    },
  },
  ru: {
    meta: {
      pageTitle: 'Azamat Kuanov — Java & Kotlin Backend Developer',
      skipToContent: 'Перейти к основному содержимому',
    },
    nav: {
      home: 'Главная',
      about: 'Обо мне',
      experience: 'Опыт',
      skills: 'Навыки',
      projects: 'Проекты',
      certifications: 'Сертификаты',
      achievements: 'Достижения',
      contact: 'Контакты',
      letsTalk: 'Связаться',
      primaryNavAria: 'Основная навигация',
      mobileNavAria: 'Мобильная навигация',
      openMenuAria: 'Открыть меню навигации',
      closeMenuAria: 'Закрыть меню навигации',
      activeLabel: 'Активно',
      languageSelectorAria: 'Выбрать язык',
      switchToLight: 'Переключить на светлую тему',
      switchToDark: 'Переключить на темную тему',
    },
    hero: {
      kicker: 'JAVA BACKEND DEVELOPER · ТАШКЕНТ',
      headlinePrefix: 'Создаю',
      headlineHighlight: 'надежный backend.',
      headlineSuffix: 'Разрабатываю значимые системы.',
      subtitle:
        'Я Азамат, Java Backend-разработчик с практическим опытом создания корпоративных приложений, финансовых систем, REST API и решений на базе реляционных БД.',
      exploreWork: 'Мои проекты',
      downloadCv: 'Скачать CV',
      checkingCv: 'Проверка CV...',
      previewPdf: 'Открыть PDF',
      previewPdfAria: 'Открыть CV PDF в новой вкладке',
    },
    terminal: {
      replayAria: 'Повторить анимацию терминала',
      roleOutput: 'Java Backend Developer',
      interestsOutputs: [
        'Backend-архитектура',
        'Инженерия баз данных',
        'Системные интеграции',
      ],
      statusOutput: 'Создаю надежное ПО.',
      locationLabel: 'Ташкент, Узбекистан',
    },
    about: {
      eyebrow: 'Обо мне',
      heading: 'Инженерия глубже простого кода.',
      description:
        'Мой путь в разработке начался с интереса к тому, как устроены системы под капотом. Мне нравится проектировать backend-архитектуру, решать сложные бизнес-задачи, оптимизировать базы данных и выстраивать надежные интеграции.',
      pillars: [
        {
          number: '01',
          title: 'Backend-разработка',
          description:
            'Проектирование поддерживаемых API и корпоративных backend-приложений.',
        },
        {
          number: '02',
          title: 'Базы данных',
          description:
            'Работа с реляционными моделями, оптимизацией SQL, транзакциями и миграциями.',
        },
        {
          number: '03',
          title: 'Системные интеграции',
          description:
            'Интеграция сервисов с внешними платформами и автоматизация бизнес-процессов.',
        },
      ],
      education: {
        university: 'Ташкентский университет информационных технологий (ТУИТ)',
        degree: 'Бакалавриат — Компьютерный инжиниринг',
        period: '2020–2024',
        location: 'Ташкент, Узбекистан',
        graduated: 'Выпуск 2024',
      },
    },
    experience: {
      eyebrow: 'Профессиональный опыт',
      heading: 'Где я проектировал системы',
      subheading:
        'Практическая backend-разработка для корпоративных финансовых платформ, государственных интеграций, инфраструктуры зарядки электромобилей и образовательных систем.',
      softwareEngineeringLabel: 'Разработка ПО',
      stackLabel: 'Стек:',
      additionalHeading: 'Дополнительный профессиональный опыт',
      tenzorsoft: {
        position: 'Java Backend Developer',
        period: 'Октябрь 2025 – Май 2026',
        description:
          'Работал над корпоративными backend-приложениями, финансовыми процессами, интеграциями с внешними платформами и системами, работающими с базами данных.',
        contributions: [
          {
            code: 'A',
            title: 'Казначейские и финансовые системы',
            bullets: [
              'Разрабатывал RESTful API на базе Spring Boot.',
              'Участвовал в обработке финансовых транзакций и казначейских процессов.',
              'Реализовывал бизнес-логику для финансовых операций.',
            ],
          },
          {
            code: 'B',
            title: 'Интеграции с государственными платформами',
            bullets: [
              'Интегрировал приложения с государственными и регуляторными платформами.',
              'Автоматизировал электронный документооборот счетов-фактур и синхронизацию данных.',
              'Реализовал динамическое сопоставление национальных классификационных кодов продукции.',
            ],
          },
          {
            code: 'C',
            title: 'Платформа MyNRG EV Charging',
            bullets: [
              'Участвовал в разработке backend-архитектуры для параллельной обработки множества зарядных сессий.',
              'Работал над backend-сервисами экосистемы зарядки электромобилей.',
            ],
          },
          {
            code: 'D',
            title: 'Инженерия баз данных',
            bullets: [
              'Проектировал и оптимизировал реляционные схемы в PostgreSQL.',
              'Внедрял миграции базы данных с помощью Flyway.',
              'Обеспечивал согласованность данных и надежность структуры БД.',
            ],
          },
          {
            code: 'E',
            title: 'Документация API',
            bullets: [
              'Стандартизировал документацию REST API с помощью Swagger/OpenAPI.',
              'Упростил интеграцию с frontend и онбординг разработчиков.',
            ],
          },
          {
            code: 'F',
            title: 'LMS Platform',
            bullets: [
              'Реализовал загрузку изображений для тестовых вопросов и вариантов ответов.',
              'Интегрировал AWS S3 для хранения изображений.',
              'Реализовал категоризацию вопросов.',
              'Разработал настраиваемую механику повторного прохождения тестов.',
            ],
          },
        ],
      },
      robotis: {
        position: 'Оператор роботов (Robot Pilot)',
        period: 'Май 2026 – Настоящее время',
        categoryLabel: 'Дополнительный опыт · Не связано с разработкой ПО',
        description: 'Работа с автономными робототехническими системами в операционной среде.',
        responsibilities: [
          'Удаленное управление автономными роботами на нескольких локациях.',
          'Мониторинг видеопотоков и показаний датчиков в реальном времени.',
          'Диагностика перебоев связи и технических неполадок.',
          'Координация операционных процессов с членами команды.',
        ],
      },
    },
    skills: {
      eyebrow: 'Технические навыки',
      heading: 'Технологии, с которыми работаю',
      subheading:
        'Языки программирования, экосистема Spring, реляционные БД и брокеры сообщений, инфраструктурные инструменты и тестирование.',
      filterAria: 'Фильтр технологий по категории',
      allTab: 'Все',
      categories: {
        'Programming Languages': 'Языки программирования',
        Backend: 'Backend',
        'Database & Messaging': 'БД и брокеры сообщений',
        'Cloud & Infrastructure': 'Облако и инфраструктура',
        'Development Tools': 'Инструменты разработки',
        Testing: 'Тестирование',
        'Engineering Principles': 'Инженерные принципы',
      },
      tabLabels: {
        'Programming Languages': 'Языки',
        Backend: 'Бэкенд',
        'Database & Messaging': 'БД и MQ',
        'Cloud & Infrastructure': 'DevOps',
        'Development Tools': 'Инструменты',
        Testing: 'Тесты',
        'Engineering Principles': 'Принципы',
      },
    },
    projects: {
      eyebrow: 'Избранные проекты',
      heading: 'Проекты и инженерная работа',
      subheading:
        'Корпоративный backend-опыт и собственные проекты в области управления активами, финансовых систем, IoT-зарядки и образовательных платформ.',
      contributionHeading: 'Мой вклад',
      viewDetails: 'Подробнее',
      viewDetailsAriaPrefix: 'открыть подробности проекта',
      repositoryLabel: 'Репозиторий',
      viewRepositoryLabel: 'Открыть репозиторий',
      closeModalAria: 'Закрыть детали проекта',
      overviewHeading: 'Описание',
      architectureHeading: 'Заметки по архитектуре',
      stackHeading: 'Технологический стек',
      items: {
        'custom-http-server': {
          number: 'ПРОЕКТ 01',
          category: 'Низкоуровневые системы и сети',
          contextLabel: 'Независимый open-source проект',
          status: 'Завершён',
          description:
            'Легковесный неблокирующий HTTP/1.1 сервер, написанный с нуля на Java 21 без внешних фреймворков для глубокого изучения событийно-ориентированного I/O, сетевого взаимодействия и многопоточности.',
          contribution: [
            'Архитектура: Написал event-driven HTTP/1.1 сервер с нуля без готовых фреймворков (Java NIO).',
            'Параллельная обработка запросов: Настроил параллельную обработку запросов с помощью Java 21 Virtual Threads без блокировки основного потока.',
            'HTTP-запросы: Реализовал парсер и роутер для всех основных методов (GET, POST, PUT, DELETE, HEAD, OPTIONS).',
            'Скорость и эффективность: Добавил поддержку Keep-Alive, снизив накладные расходы на открытие нового соединения для каждого запроса.',
          ].join('\n'),
          architectureNotes:
            'Цикл событий, передающий задачи OP_READ/OP_WRITE в Virtual Threads executor с координацией selector.wakeup(), переиспользующий ByteBuffer через Buffer Pool и автоматически закрывающий простаивающие Keep-Alive соединения с помощью Connection Timeout Manager.',
          previewAria: 'Схема архитектуры Custom HTTP Server на Java NIO и Virtual Threads',
        },
        toir: {
          number: 'ПРОЕКТ 02',
          category: 'Корпоративный backend управления',
          contextLabel: 'Продакшн backend-система',
          status: 'Вклад в корпоративный backend',
          description:
            'Backend-система для учета оборудования, заявок на неисправности, регламентного обслуживания, заказ-нарядов, задач и операционных процессов.',
          contribution:
            'Разрабатывал и поддерживал REST-эндпоинты на Spring Boot, реляционные workflow-процессы на Spring Data JPA и логику статусов заказ-нарядов в PostgreSQL.',
          architectureNotes:
            'Доменные сервисы, связывающие реестр оборудования, инциденты, планы ТО и журнал выполнения работ.',
          previewAria: 'Схема архитектуры оборудования и процессов ТО в TOIR',
        },
        'treasury-financial-systems': {
          number: 'ПРОЕКТ 03',
          category: 'Корпоративное финансовое ПО',
          contextLabel: 'Продакшн backend-система',
          status: 'Вклад в корпоративный backend',
          description:
            'Backend-функциональность для казначейских процессов, финансовых операций и интеграций с государственными и регуляторными платформами.',
          contribution:
            'Реализовывал REST API казначейства, бизнес-логику финансовых операций, автоматическую синхронизацию электронных счетов-фактур, маппинг кодов продукции и спецификации Swagger/OpenAPI.',
          architectureNotes:
            'Транзакционный финансовый слой, связывающий внутренние проверки с внешними шлюзами регуляторов и контрактами OpenAPI.',
          previewAria: 'Диаграмма финансовых процессов и государственных интеграций',
        },
        'mynrg-ev-charging': {
          number: 'ПРОЕКТ 04',
          category: 'IoT и backend-инженерия',
          contextLabel: 'Продакшн backend-система',
          status: 'Вклад в корпоративный backend',
          description:
            'Экосистема зарядки электромобилей с backend-сервисами для одновременной работы множества зарядных сессий и взаимодействия с оборудованием.',
          contribution:
            'Участвовал в проектировании backend-архитектуры для параллельных зарядных сессий, синхронизации состояний станций и API-эндпоинтов для аппаратной части.',
          architectureNotes:
            'Слой координации параллельных сессий, соединяющий контроллеры Raspberry Pi с трекингом в PostgreSQL и REST API.',
          previewAria: 'Схема архитектуры параллельных зарядных сессий MyNRG EV Charging',
        },
        'lms-platform': {
          number: 'ПРОЕКТ 05',
          category: 'Образовательные технологии',
          contextLabel: 'Продакшн backend-система',
          status: 'Вклад в корпоративный backend',
          description:
            'Backend-модули для управления вопросами тестирования, загрузки изображений, хранения в AWS S3, категоризации и настраиваемых пересдач.',
          contribution:
            'Реализовал загрузку изображений для вопросов и ответов через AWS S3, эндпоинты категоризации по темам и настраиваемую логику повторного прохождения тестов.',
          architectureNotes:
            'Сервис оценки и обработки медиафайлов, связывающий реляционные метаданные PostgreSQL с объектным хранилищем Amazon S3.',
          previewAria: 'Диаграмма архитектуры LMS Platform и хранилища AWS S3',
        },
      },
    },
    highlights: {
      eyebrow: 'Ключевые компетенции',
      heading: 'Инженерные достижения и фокус',
      subheading:
        'Ключевые направления backend-разработки, реализованные в финансовых системах, интеграциях, проектировании БД и облачном хранении.',
      diagramAria: 'Диаграмма потока запросов, интеграций и хранения данных',
      items: [
        {
          id: 'rest-api',
          code: '01',
          title: 'Разработка корпоративных REST API',
          summary:
            'Проектирование структурированных контроллеров, слоев валидации, DTO-контрактов и предсказуемой обработки ошибок на Spring Boot.',
        },
        {
          id: 'financial-logic',
          code: '02',
          title: 'Финансовая бизнес-логика',
          summary:
            'Реализация транзакционных казначейских операций, переходов состояний и строгих правил проверки.',
        },
        {
          id: 'external-integrations',
          code: '03',
          title: 'Интеграции с внешними системами',
          summary:
            'Подключение backend-сервисов к государственным платформам, электронному документообороту и динамическому маппингу кодов.',
        },
        {
          id: 'postgres-schema',
          code: '04',
          title: 'Проектирование схем PostgreSQL',
          summary:
            'Моделирование нормализованных схем, ограничений целостности, индексов и эффективных запросов.',
        },
        {
          id: 'flyway-migrations',
          code: '05',
          title: 'Миграции БД с Flyway',
          summary:
            'Управление версионированной и воспроизводимой эволюцией схемы БД между окружениями.',
        },
        {
          id: 's3-storage',
          code: '06',
          title: 'Хранение файлов в AWS S3',
          summary:
            'Обработка multipart-загрузок, структура ключей объектов и сохранение ссылок на медиаконтент.',
        },
        {
          id: 'concurrent-sessions',
          code: '07',
          title: 'Параллельная обработка сессий',
          summary:
            'Одновременная поддержка множества активных зарядных сессий с изоляцией состояний и надежностью.',
        },
        {
          id: 'api-docs',
          code: '08',
          title: 'Документация API',
          summary:
            'Поддержка актуальных спецификаций Swagger/OpenAPI для быстрой интеграции и онбординга команды.',
        },
      ],
    },
    achievements: {
      eyebrow: 'Признание',
      heading: 'Достижения и награды',
      subheading:
        'Подтвержденные результаты в спортивном программировании на Java и обучении.',
      items: [
        {
          id: 'pdp-olympiad',
          award: '3-е место',
          event: 'PDP Java Algorithms Olympiad',
          date: 'Февраль 2025',
          context: 'Решение алгоритмических задач и работа со структурами данных на Java.',
        },
        {
          id: 'pdp-best-student',
          award: 'Лучший студент (Best Student Award)',
          event: 'PDP Academy',
          date: 'Октябрь 2025',
          context: 'Награда за последовательность, техническую дисциплину и прогресс в Java Backend Development.',
        },
      ],
    },
    certifications: {
      eyebrow: 'ЛИЦЕНЗИИ И СЕРТИФИКАТЫ',
      heading: 'Подтверждённые сертификаты',
      verifiedCountLabel: 'подтверждено',
      verifyLabel: 'Проверить',
      copiedLabel: 'Скопировано',
      copyAriaPrefix: 'Скопировать ID сертификата',
      verifyAriaPrefix: 'Проверить сертификат',
      descriptions: {
        'java-basic':
          'Основы Java, объектно-ориентированное программирование (ООП) и работа со стандартными библиотеками.',
        'oop-patterns':
          'Объектно-ориентированная архитектура, принципы SOLID и практические паттерны проектирования.',
        'rest-api':
          'Работа с REST API, HTTP-методами, обработкой JSON и бэкенд-интеграцией.',
        'sql-intermediate':
          'Сложные JOIN-запросы, подзапросы, агрегация и аналитические SQL-запросы.',
        'google-linux-sql':
          'Работа в командной строке Linux, права доступа и основы SQL-запросов.',
      },
    },
    credentials: {
      educationEyebrow: 'Академическая база и сертификаты',
      educationHeading: 'Образование и сертификаты',
      universityFull: 'Ташкентский университет информационных технологий',
      degree: 'Бакалавриат — Компьютерный инжиниринг',
      graduated: 'Выпуск 2024',
      certifications: [
        {
          id: 'pdp-java-backend',
          title: 'Java Backend Development',
          issuer: 'PDP Academy',
          year: '2025',
        },
        {
          id: 'data-life-android',
          title: 'Android Development Foundation',
          issuer: 'Data Life Center',
          year: '2023',
        },
      ],
      languagesEyebrow: 'Коммуникация',
      languagesHeading: 'Языки',
      languages: [
        { language: 'Узбекский', level: 'Родной', note: 'Основной язык' },
        { language: 'Казахский', level: 'C2', note: 'Свободное владение' },
        { language: 'Английский', level: 'B2', note: 'Выше среднего' },
        { language: 'Русский', level: 'A2', note: 'Базовый уровень' },
      ],
    },
    contact: {
      eyebrow: 'Контакты',
      heading: 'Давайте создадим что-то стоящее.',
      subheading:
        'Есть интересный backend-проект, вакансия или техническая тема для обсуждения? Буду рад пообщаться.',
      form: {
        nameLabel: 'Имя',
        namePlaceholder: 'Ваше имя',
        emailLabel: 'Email',
        emailPlaceholder: 'you@company.com',
        subjectLabel: 'Тема',
        subjectPlaceholder: 'Позиция Java Backend, архитектура или сотрудничество',
        messageLabel: 'Сообщение',
        messagePlaceholder: 'Расскажите о проекте, задачах или инженерной команде...',
        helperNotePrefix: 'Сообщение будет отправлено напрямую на',
        submitButton: 'Отправить сообщение',
        submittingButton: 'Отправка...',
        successTitle: 'Сообщение отправлено',
        successMessage:
          'Спасибо за обращение. Ваше сообщение доставлено на мою почту — я постараюсь ответить в ближайшее время.',
        successToast: 'Ваше сообщение успешно отправлено.',
        errorTitle: 'Не удалось отправить сообщение',
        errorMessage:
          'Произошла ошибка при отправке. Введенные данные сохранены — пожалуйста, попробуйте еще раз.',
        errorNotConfigured:
          'Конфигурация EmailJS (.env) еще не задана. Пожалуйста, укажите переменные VITE_EMAILJS_* или напишите напрямую на email.',
        errorToast: 'Ошибка при отправке сообщения. Попробуйте еще раз.',
        errors: {
          nameRequired: 'Пожалуйста, укажите ваше имя.',
          nameMin: 'Имя должно содержать минимум 2 символа.',
          emailRequired: 'Пожалуйста, укажите email.',
          emailInvalid: 'Введите корректный email-адрес.',
          subjectRequired: 'Пожалуйста, укажите тему письма.',
          subjectMin: 'Тема должна содержать минимум 3 символа.',
          messageRequired: 'Пожалуйста, введите сообщение.',
          messageMin: 'Опишите запрос подробнее (минимум 15 символов).',
        },
      },
    },
    footer: {
      tagline: 'Создаю надежные системы — решение за решением.',
      navAria: 'Навигация в подвале',
      rightsReserved: 'Все права защищены.',
      location: 'Ташкент, Узбекистан',
    },
    cv: {
      downloadingToast: 'Загрузка Azamat_Kuanov_CV.pdf',
      missingTitle: 'Файл CV PDF еще не загружен',
      missingLine1Prefix: 'Оригинальный PDF-файл резюме ожидается по пути',
      missingLine1Suffix: ', но пока еще не добавлен в репозиторий.',
      missingLine2Prefix: 'Вы можете запросить актуальное PDF-резюме Азамата напрямую по адресу',
      closeButton: 'Закрыть',
      requestEmailButton: 'Запросить CV по Email',
      requestEmailSubject: 'Запрос CV — Azamat Kuanov',
      closeModalAria: 'Закрыть окно',
      dismissToastAria: 'Закрыть уведомление',
    },
  },
  en: {
    meta: {
      pageTitle: 'Azamat Kuanov — Java & Kotlin Backend Developer',
      skipToContent: 'Skip to main content',
    },
    nav: {
      home: 'Home',
      about: 'About',
      experience: 'Experience',
      skills: 'Skills',
      projects: 'Projects',
      certifications: 'Certifications',
      achievements: 'Achievements',
      contact: 'Contact',
      letsTalk: "Let's Talk",
      primaryNavAria: 'Primary navigation',
      mobileNavAria: 'Mobile navigation',
      openMenuAria: 'Open navigation menu',
      closeMenuAria: 'Close navigation menu',
      activeLabel: 'Active',
      languageSelectorAria: 'Select language',
      switchToLight: 'Switch to light theme',
      switchToDark: 'Switch to dark theme',
    },
    hero: {
      kicker: 'JAVA BACKEND DEVELOPER · TASHKENT',
      headlinePrefix: 'Engineering',
      headlineHighlight: 'reliable backends.',
      headlineSuffix: 'Building software that matters.',
      subtitle:
        "I'm Azamat, a Java Backend Developer experienced in building enterprise applications, financial systems, REST APIs, and database-driven solutions.",
      exploreWork: 'Explore My Work',
      downloadCv: 'Download CV',
      checkingCv: 'Checking CV...',
      previewPdf: 'Preview PDF',
      previewPdfAria: 'Preview CV PDF in new tab',
    },
    terminal: {
      replayAria: 'Replay terminal animation',
      roleOutput: 'Java Backend Developer',
      interestsOutputs: [
        'Backend Architecture',
        'Database Engineering',
        'System Integrations',
      ],
      statusOutput: 'Building reliable software.',
      locationLabel: 'Tashkent, Uzbekistan',
    },
    about: {
      eyebrow: 'About Me',
      heading: 'Engineering beyond the code.',
      description:
        'My journey in software development has been driven by curiosity about how systems work behind the scenes. I enjoy designing backend architectures, solving complex business problems, optimizing databases, and building reliable integrations.',
      pillars: [
        {
          number: '01',
          title: 'Backend Engineering',
          description: 'Designing maintainable APIs and enterprise backend applications.',
        },
        {
          number: '02',
          title: 'Database Engineering',
          description:
            'Working with relational data models, SQL optimization, transactions, and migrations.',
        },
        {
          number: '03',
          title: 'System Integration',
          description:
            'Connecting applications with external platforms and automating business processes.',
        },
      ],
      education: {
        university: 'Tashkent University of Information Technologies (TUIT)',
        degree: "Bachelor's Degree — Computer Engineering",
        period: '2020–2024',
        location: 'Tashkent, Uzbekistan',
        graduated: 'Graduated 2024',
      },
    },
    experience: {
      eyebrow: 'Professional Experience',
      heading: "Where I've Engineered Systems",
      subheading:
        'Production backend engineering across enterprise financial platforms, regulatory integrations, EV charging infrastructure, and educational systems.',
      softwareEngineeringLabel: 'Software Engineering',
      stackLabel: 'Stack:',
      additionalHeading: 'Additional Professional Experience',
      tenzorsoft: {
        position: 'Java Backend Developer',
        period: 'October 2025 – May 2026',
        description:
          'Worked on enterprise backend applications, financial workflows, external platform integrations, and database-driven systems.',
        contributions: [
          {
            code: 'A',
            title: 'Treasury & Financial Systems',
            bullets: [
              'Developed RESTful APIs using Spring Boot.',
              'Worked on financial transaction processing and treasury workflows.',
              'Implemented business logic for financial operations.',
            ],
          },
          {
            code: 'B',
            title: 'Government Platform Integrations',
            bullets: [
              'Integrated applications with government and regulatory platforms.',
              'Automated electronic invoicing and data synchronization.',
              'Implemented dynamic mapping of national product classification codes.',
            ],
          },
          {
            code: 'C',
            title: 'MyNRG EV Charging Platform',
            bullets: [
              'Contributed to backend architecture supporting multiple concurrent charging sessions.',
              'Worked on backend services for an electric vehicle charging ecosystem.',
            ],
          },
          {
            code: 'D',
            title: 'Database Engineering',
            bullets: [
              'Designed and optimized PostgreSQL relational schemas.',
              'Implemented database migrations using Flyway.',
              'Worked on data consistency and database structure.',
            ],
          },
          {
            code: 'E',
            title: 'API Documentation',
            bullets: [
              'Standardized REST API documentation using Swagger/OpenAPI.',
              'Supported frontend integration and developer onboarding.',
            ],
          },
          {
            code: 'F',
            title: 'LMS Platform',
            bullets: [
              'Implemented image uploads for test questions and answer options.',
              'Integrated AWS S3 for image storage.',
              'Implemented question categorization.',
              'Developed configurable retake functionality.',
            ],
          },
        ],
      },
      robotis: {
        position: 'Robot Pilot',
        period: 'May 2026 – Present',
        categoryLabel: 'Additional Professional Experience · Non-Software Engineering',
        description: 'Working with autonomous robotic systems in operational environments.',
        responsibilities: [
          'Remote operation of autonomous robots across multiple locations.',
          'Monitoring live camera feeds and sensor data.',
          'Troubleshooting communication interruptions and technical issues.',
          'Coordinating operational workflows with team members.',
        ],
      },
    },
    skills: {
      eyebrow: 'Technical Skills',
      heading: 'Technologies I Work With',
      subheading:
        'Core languages, Spring ecosystem frameworks, relational and messaging technologies, infrastructure tools, and testing practices.',
      filterAria: 'Filter technologies by category',
      allTab: 'All',
      categories: {
        'Programming Languages': 'Programming Languages',
        Backend: 'Backend',
        'Database & Messaging': 'Database & Messaging',
        'Cloud & Infrastructure': 'Cloud & Infrastructure',
        'Development Tools': 'Development Tools',
        Testing: 'Testing',
        'Engineering Principles': 'Engineering Principles',
      },
      tabLabels: {
        'Programming Languages': 'Languages',
        Backend: 'Backend',
        'Database & Messaging': 'Data & MQ',
        'Cloud & Infrastructure': 'DevOps',
        'Development Tools': 'Tools',
        Testing: 'Testing',
        'Engineering Principles': 'Principles',
      },
    },
    projects: {
      eyebrow: 'Featured Projects',
      heading: 'Projects & Engineering Work',
      subheading:
        'Enterprise backend contributions and independent engineering work across operational management, financial systems, IoT charging, and educational platforms.',
      contributionHeading: 'My Contribution',
      viewDetails: 'View Details',
      viewDetailsAriaPrefix: 'View full details for',
      repositoryLabel: 'Repository',
      viewRepositoryLabel: 'View Repository',
      closeModalAria: 'Close project details',
      overviewHeading: 'Overview',
      architectureHeading: 'Architecture Notes',
      stackHeading: 'Technology Stack',
      items: {
        'custom-http-server': {
          number: 'PROJECT 01',
          category: 'Low-Level Systems & Networking',
          contextLabel: 'Independent Open-Source Project',
          status: 'Completed',
          description:
            'A lightweight, non-blocking HTTP/1.1 server built from scratch in Java 21 without external frameworks to deeply understand event-driven I/O, low-level networking, and concurrency.',
          contribution: [
            'Architecture: Built an event-driven HTTP/1.1 server from scratch without frameworks (Java NIO).',
            'Concurrent request handling: Implemented parallel request processing using Java 21 Virtual Threads without blocking the main thread.',
            'HTTP requests: Wrote a parser and router supporting all main methods (GET, POST, PUT, DELETE, HEAD, OPTIONS).',
            'Speed & efficiency: Added Keep-Alive support to reduce the overhead of opening a new connection for every request.',
          ].join('\n'),
          architectureNotes:
            'Reactor-inspired non-blocking event loop dispatching OP_READ/OP_WRITE tasks to a Virtual Thread executor with selector.wakeup(), reusing ByteBuffer instances via a Buffer Pool, and automatically closing idle Keep-Alive TCP connections through a Connection Timeout Manager.',
          previewAria: 'Custom HTTP Server Java NIO and Virtual Threads architecture diagram',
        },
        toir: {
          number: 'PROJECT 02',
          category: 'Enterprise Management Backend',
          contextLabel: 'Production Backend System',
          status: 'Enterprise Backend Contribution',
          description:
            'Backend system focused on equipment management, failure requests, maintenance workflows, work orders, tasks, and operational processes.',
          contribution:
            'Built and maintained Spring Boot REST endpoints, relational entity workflows with Spring Data JPA, and operational task/work-order state handling backed by PostgreSQL.',
          architectureNotes:
            'Structured domain services connecting asset registry records, failure incident reports, scheduled maintenance plans, and work-order execution logs.',
          previewAria: 'TOIR equipment and maintenance workflow architecture diagram',
        },
        'treasury-financial-systems': {
          number: 'PROJECT 03',
          category: 'Enterprise Financial Software',
          contextLabel: 'Production Backend System',
          status: 'Enterprise Backend Contribution',
          description:
            'Backend functionality for treasury workflows, financial operations, and integrations with external government and regulatory platforms.',
          contribution:
            'Implemented treasury REST APIs, financial operation business logic, automated electronic invoicing sync, national product classification mapping, and Swagger/OpenAPI specifications.',
          architectureNotes:
            'Transactional financial service layer coordinating internal ledger validations with external regulatory gateways and standardized OpenAPI contracts.',
          previewAria: 'Treasury & Financial Systems workflow and regulatory integration diagram',
        },
        'mynrg-ev-charging': {
          number: 'PROJECT 04',
          category: 'IoT & Backend Engineering',
          contextLabel: 'Production Backend System',
          status: 'Enterprise Backend Contribution',
          description:
            'An EV charging ecosystem with backend services supporting multiple charging sessions and hardware-related workflows.',
          contribution:
            'Contributed to backend architecture handling concurrent charging sessions, station state synchronization, and API endpoints interacting with hardware-side workflows.',
          architectureNotes:
            'Concurrency-aware session coordination layer connecting Raspberry Pi charger controllers with PostgreSQL session tracking and REST control APIs.',
          previewAria: 'MyNRG EV Charging concurrent session architecture diagram',
        },
        'lms-platform': {
          number: 'PROJECT 05',
          category: 'Education Technology',
          contextLabel: 'Production Backend System',
          status: 'Enterprise Backend Contribution',
          description:
            'Backend functionality for question management, image uploads, AWS S3 storage, categorization, and configurable retake workflows.',
          contribution:
            'Implemented media upload pipelines for test questions and answer options via AWS S3, topic categorization endpoints, and configurable exam retake logic.',
          architectureNotes:
            'Stateless media upload and assessment service pairing PostgreSQL relational metadata with Amazon S3 object storage.',
          previewAria: 'LMS Platform assessment and AWS S3 storage architecture diagram',
        },
      },
    },
    highlights: {
      eyebrow: 'Core Capabilities',
      heading: 'Engineering Highlights',
      subheading:
        'Key backend engineering responsibilities delivered across financial systems, external integrations, relational data architecture, and cloud storage pipelines.',
      diagramAria: 'Backend request, integration, and storage flow diagram',
      items: [
        {
          id: 'rest-api',
          code: '01',
          title: 'Enterprise REST API Development',
          summary:
            'Designing structured controllers, validation layers, DTO contracts, and predictable error responses with Spring Boot.',
        },
        {
          id: 'financial-logic',
          code: '02',
          title: 'Financial Business Logic',
          summary:
            'Implementing transactional treasury operations, ledger state transitions, and consistent validation rules.',
        },
        {
          id: 'external-integrations',
          code: '03',
          title: 'External System Integrations',
          summary:
            'Connecting backend applications with government and regulatory platforms, e-invoicing, and dynamic code mapping.',
        },
        {
          id: 'postgres-schema',
          code: '04',
          title: 'PostgreSQL Schema Design',
          summary:
            'Modeling normalized relational schemas, foreign-key constraints, indexes, and query-efficient access paths.',
        },
        {
          id: 'flyway-migrations',
          code: '05',
          title: 'Database Migrations with Flyway',
          summary:
            'Managing deterministic, versioned schema evolution across environments with repeatable SQL migration history.',
        },
        {
          id: 's3-storage',
          code: '06',
          title: 'AWS S3 File Storage',
          summary:
            'Handling multipart uploads, object key organization, and persistent asset references for question media.',
        },
        {
          id: 'concurrent-sessions',
          code: '07',
          title: 'Concurrent Session Processing',
          summary:
            'Supporting multiple active EV charging sessions simultaneously with clean state isolation and reliability.',
        },
        {
          id: 'api-docs',
          code: '08',
          title: 'API Documentation',
          summary:
            'Maintaining clear Swagger/OpenAPI specifications to accelerate frontend collaboration and developer onboarding.',
        },
      ],
    },
    achievements: {
      eyebrow: 'Milestones',
      heading: 'Recognition & Achievements',
      subheading:
        'Verified competitive programming and academic honors in Java software development.',
      items: [
        {
          id: 'pdp-olympiad',
          award: '3rd Place',
          event: 'PDP Java Algorithms Olympiad',
          date: 'February 2025',
          context: 'Competitive algorithmic problem solving and data structures in Java.',
        },
        {
          id: 'pdp-best-student',
          award: 'Best Student Award',
          event: 'PDP Academy',
          date: 'October 2025',
          context:
            'Recognized for consistency, technical rigor, and engineering progress in Java Backend Development.',
        },
      ],
    },
    certifications: {
      eyebrow: 'LICENSES & CERTIFICATIONS',
      heading: 'Verified Certifications',
      verifiedCountLabel: 'Verified',
      verifyLabel: 'Verify',
      copiedLabel: 'Copied',
      copyAriaPrefix: 'Copy credential ID for',
      verifyAriaPrefix: 'Verify credential for',
      descriptions: {
        'java-basic':
          'Core Java fundamentals, object-oriented programming, and standard library problem solving.',
        'oop-patterns':
          'Object-oriented architecture, SOLID principles, and practical software design patterns.',
        'rest-api':
          'RESTful API consumption, HTTP methods, JSON data handling, and backend integration.',
        'sql-intermediate':
          'Complex joins, subqueries, aggregations, and analytical SQL querying.',
        'google-linux-sql':
          'Linux command-line operations, system permissions, and foundational SQL database querying.',
      },
    },
    credentials: {
      educationEyebrow: 'Academic & Credentials',
      educationHeading: 'Education & Certifications',
      universityFull: 'Tashkent University of Information Technologies',
      degree: "Bachelor's Degree — Computer Engineering",
      graduated: 'Graduated 2024',
      certifications: [
        {
          id: 'pdp-java-backend',
          title: 'Java Backend Development',
          issuer: 'PDP Academy',
          year: '2025',
        },
        {
          id: 'data-life-android',
          title: 'Android Development Foundation',
          issuer: 'Data Life Center',
          year: '2023',
        },
      ],
      languagesEyebrow: 'Communication',
      languagesHeading: 'Languages',
      languages: [
        { language: 'Uzbek', level: 'Native', note: 'Primary language' },
        { language: 'Kazakh', level: 'C2', note: 'Proficient' },
        { language: 'English', level: 'B2', note: 'Upper-Intermediate' },
        { language: 'Russian', level: 'A2', note: 'Elementary' },
      ],
    },
    contact: {
      eyebrow: 'Contact',
      heading: "Let's build something meaningful.",
      subheading:
        'Have an interesting backend project, engineering opportunity, or technical discussion in mind? Feel free to reach out.',
      form: {
        nameLabel: 'Name',
        namePlaceholder: 'Your name',
        emailLabel: 'Email',
        emailPlaceholder: 'you@company.com',
        subjectLabel: 'Subject',
        subjectPlaceholder: 'Java Backend role, system design, or collaboration',
        messageLabel: 'Message',
        messagePlaceholder: 'Share details about the opportunity, project scope, or engineering team...',
        helperNotePrefix: 'Messages are delivered directly to',
        submitButton: 'Send Message',
        submittingButton: 'Sending...',
        successTitle: 'Message sent successfully',
        successMessage:
          'Thank you for reaching out. Your message has been delivered to my inbox and I will reply soon.',
        successToast: 'Your message was sent successfully.',
        errorTitle: 'Failed to send message',
        errorMessage:
          'Something went wrong while sending your message. Your input has been preserved — please try again.',
        errorNotConfigured:
          'EmailJS environment variables (VITE_EMAILJS_*) are not configured yet. Please configure them or reach out directly via email.',
        errorToast: 'Unable to send message. Please try again.',
        errors: {
          nameRequired: 'Please enter your name.',
          nameMin: 'Name must be at least 2 characters.',
          emailRequired: 'Please enter your email address.',
          emailInvalid: 'Please enter a valid email address.',
          subjectRequired: 'Please add a short subject.',
          subjectMin: 'Subject must be at least 3 characters.',
          messageRequired: 'Please write a message.',
          messageMin: 'Please share a bit more detail (at least 15 characters).',
        },
      },
    },
    footer: {
      tagline: 'Building reliable systems, one solution at a time.',
      navAria: 'Footer navigation',
      rightsReserved: 'All rights reserved.',
      location: 'Tashkent, Uzbekistan',
    },
    cv: {
      downloadingToast: 'Downloading Azamat_Kuanov_CV.pdf',
      missingTitle: 'CV PDF Not Yet Uploaded',
      missingLine1Prefix: 'The original resume PDF is configured to load from',
      missingLine1Suffix: ', which has not been placed in the repository yet.',
      missingLine2Prefix: "You can request Azamat's latest PDF resume directly by email at",
      closeButton: 'Close',
      requestEmailButton: 'Request CV via Email',
      requestEmailSubject: 'Request for CV — Azamat Kuanov',
      closeModalAria: 'Close modal',
      dismissToastAria: 'Dismiss notification',
    },
  },
};
