import { GovernorateId, Language, SubCategory } from '../types';

export const TRANSLATIONS: Record<
  Language,
  {
    appName: string;
    appSubtitle: string;
    welcomeHeadline: string;
    welcomeDescription: string;
    getStarted: string;
    openAccessibilityQuick: string;
    switchLangLabel: string;
    nav: {
      home: string;
      explore: string;
      map: string;
      favorites: string;
      settings: string;
    };
    home: {
      eyebrow: string;
      heroTitle: string;
      heroLead: string;
      exploreNature: string;
      exploreNatureSub: string;
      exploreHeritage: string;
      exploreHeritageSub: string;
      popularTitle: string;
      viewAll: string;
      accessibilityStripTitle: string;
      fontScaleLabel: string;
      highContrastLabel: string;
      listenIntro: string;
    };
    categories: {
      all: string;
      natureTitle: string;
      natureSubtitle: string;
      heritageTitle: string;
      heritageSubtitle: string;
      natureBadge: string;
      heritageBadge: string;
    };
    subCategories: Record<SubCategory, string>;
    governorates: Record<GovernorateId | 'all', string>;
    explore: {
      title: string;
      subtitle: string;
      searchPlaceholder: string;
      filterByCategory: string;
      filterByGovernorate: string;
      resultsCount: string;
      emptyTitle: string;
      emptyDesc: string;
      resetFilters: string;
    };
    map: {
      title: string;
      subtitle: string;
      zoomIn: string;
      zoomOut: string;
      resetView: string;
      seaOfOman: string;
      arabianSea: string;
      viewDetails: string;
      closePanel: string;
      selectPrompt: string;
      allPins: string;
    };
    details: {
      back: string;
      saveFavorite: string;
      savedFavorite: string;
      aboutTitle: string;
      locationTitle: string;
      coordinatesLabel: string;
      openOnMap: string;
      activitiesTitle: string;
      bestTimeTitle: string;
      accessibilityToolsTitle: string;
      ttsTitle: string;
      ttsPlay: string;
      ttsPause: string;
      ttsResume: string;
      ttsStop: string;
      ttsStatusIdle: string;
      ttsStatusPlaying: string;
      ttsStatusPaused: string;
      ttsUnsupportedNote: string;
      signTitle: string;
      signShow: string;
      signHide: string;
      signPlay: string;
      signPause: string;
      signReplay: string;
      signNext: string;
      signActiveLabel: string;
    };
    weather: {
      title: string;
      forecastTitle: string;
      today: string;
      humidity: string;
      wind: string;
      kmh: string;
      loading: string;
      error: string;
      retry: string;
      refresh: string;
    };
    favorites: {
      title: string;
      subtitle: string;
      emptyTitle: string;
      emptyDesc: string;
      browseButton: string;
      countLabel: string;
    };
    settings: {
      title: string;
      subtitle: string;
      languageSection: string;
      languageDesc: string;
      arabicOption: string;
      englishOption: string;
      visualSection: string;
      fontSizeTitle: string;
      fontSizeDesc: string;
      decreaseFont: string;
      increaseFont: string;
      resetFont: string;
      highContrastTitle: string;
      highContrastDesc: string;
      reduceMotionTitle: string;
      reduceMotionDesc: string;
      communicationSection: string;
      autoSignTitle: string;
      autoSignDesc: string;
      speechRateTitle: string;
      speechRateSlow: string;
      speechRateNormal: string;
      speechRateFast: string;
      testAudioTitle: string;
      testAudioSample: string;
      testSignTitle: string;
      revisitWelcome: string;
      on: string;
      off: string;
    };
  }
> = {
  ar: {
    appName: 'دروب عُمان',
    appSubtitle: 'اكتشف سحر الطبيعة وعبق التاريخ في سلطنة عُمان',
    welcomeHeadline: 'رحلتك الميسّرة لاكتشاف روائع عُمان',
    welcomeDescription:
      'استكشف الجبال الشاهقة والأودية الفيروزية والصحاري الذهبية والقلاع التاريخية والأسواق التقليدية بواجهة واضحة ومريحة ومصممة للجميع.',
    getStarted: 'ابدأ الرحلة',
    openAccessibilityQuick: 'إعدادات سهولة الوصول',
    switchLangLabel: 'English',
    nav: {
      home: 'الرئيسية',
      explore: 'استكشف',
      map: 'الخريطة',
      favorites: 'المفضلة',
      settings: 'الإعدادات',
    },
    home: {
      eyebrow: 'سلطنة عُمان · التنوع الطبيعي والتراثي',
      heroTitle: 'من قمم الحجر إلى شواطئ ظفار',
      heroLead:
        'تعرّف على أبرز الوجهات السياحية في سلطنة عُمان مع وصف صوتي، وترجمة بلغة الإشارة، وخرائط تفاعلية سهلة الاستخدام.',
      exploreNature: 'المعالم الطبيعية',
      exploreNatureSub: 'جبال · أودية · كهوف · جزر · صحاري',
      exploreHeritage: 'المعالم الثقافية والتاريخية',
      exploreHeritageSub: 'قلاع · حصون · متاحف · أسواق · آثار',
      popularTitle: 'وجهات مختارة في عُمان',
      viewAll: 'عرض الكل',
      accessibilityStripTitle: 'أدوات القراءة والوصول السريع',
      fontScaleLabel: 'حجم الخط',
      highContrastLabel: 'تباين عالٍ',
      listenIntro: 'استمع للمقدمة',
    },
    categories: {
      all: 'الكل',
      natureTitle: 'المعالم الطبيعية في عُمان',
      natureSubtitle: 'تضاريس متفرّدة تجمع بين الجبال والأودية والكهوف والجزر والصحاري والمحميات.',
      heritageTitle: 'المعالم الثقافية والتاريخية',
      heritageSubtitle: 'إرث حضاري عريق يتجلى في القلاع والحصون والمتاحف والأسواق العُمانية.',
      natureBadge: 'معلم طبيعي',
      heritageBadge: 'معلم ثقافي وتراثي',
    },
    subCategories: {
      mountains: 'الجبال',
      valleys: 'الأودية',
      caves: 'الكهوف',
      beaches: 'الشواطئ والأخوار',
      islands: 'الجزر',
      deserts: 'الصحاري',
      reserves: 'المحميات الطبيعية',
      forts: 'القلاع والحصون',
      museums: 'المتاحف',
      markets: 'الأسواق التقليدية',
      archaeology: 'المواقع الأثرية',
    },
    governorates: {
      all: 'جميع المحافظات',
      muscat: 'محافظة مسقط',
      dakhiliyah: 'محافظة الداخلية',
      sharqiyah_north: 'شمال الشرقية',
      sharqiyah_south: 'جنوب الشرقية',
      dhofar: 'محافظة ظفار',
      musandam: 'محافظة مسندم',
      batinah_south: 'جنوب الباطنة',
    },
    explore: {
      title: 'البحث والاستكشاف',
      subtitle: 'ابحث بالاسم أو صفّ الوجهات حسب المحافظة ونوع المعلم السياحي.',
      searchPlaceholder: 'ابحث عن وجهة، محافظة، أو نشاط...',
      filterByCategory: 'تصنيف المعلم',
      filterByGovernorate: 'المحافظة',
      resultsCount: 'وجهة متاحة',
      emptyTitle: 'لم يتم العثور على وجهات مطابقة',
      emptyDesc: 'جرّب تغيير كلمات البحث أو إعادة ضبط فلاتر المحافظة والتصنيف.',
      resetFilters: 'إعادة ضبط الفلاتر',
    },
    map: {
      title: 'خريطة عُمان التفاعلية',
      subtitle: 'اضغط على أي معلم على الخريطة لاستعراض موقعه وتفاصيله السياحية.',
      zoomIn: 'تكبير',
      zoomOut: 'تصغير',
      resetView: 'إعادة الضبط',
      seaOfOman: 'بحر عُمان',
      arabianSea: 'بحر العرب',
      viewDetails: 'عرض تفاصيل الوجهة',
      closePanel: 'إغلاق',
      selectPrompt: 'اختر معلماً من الخريطة لعرض نبذة عنه أو الانتقال لتفاصيله الكاملة.',
      allPins: 'جميع المعالم',
    },
    details: {
      back: 'رجوع',
      saveFavorite: 'حفظ في المفضلة',
      savedFavorite: 'محفوظة في المفضلة',
      aboutTitle: 'نبذة عن الوجهة',
      locationTitle: 'الموقع الجغرافي',
      coordinatesLabel: 'الإحداثيات',
      openOnMap: 'عرض على الخريطة',
      activitiesTitle: 'الأنشطة المتاحة',
      bestTimeTitle: 'أفضل وقت للزيارة',
      accessibilityToolsTitle: 'أدوات سهولة الوصول والمرافقة',
      ttsTitle: 'القراءة الصوتية للمعلومات',
      ttsPlay: 'تشغيل',
      ttsPause: 'إيقاف مؤقت',
      ttsResume: 'متابعة',
      ttsStop: 'إيقاف',
      ttsStatusIdle: 'جاهز للقراءة',
      ttsStatusPlaying: 'جاري القراءة الصوتية',
      ttsStatusPaused: 'متوقف مؤقتاً',
      ttsUnsupportedNote: 'يتم عرض نص القراءة التفاعلي بالتزامن مع الصوت.',
      signTitle: 'مترجم لغة الإشارة الافتراضي',
      signShow: 'إظهار المترجم',
      signHide: 'إخفاء المترجم',
      signPlay: 'تشغيل الإشارة',
      signPause: 'إيقاف مؤقت',
      signReplay: 'إعادة العرض',
      signNext: 'الخطوة التالية',
      signActiveLabel: 'عرض لغة الإشارة التوضيحي',
    },
    weather: {
      title: 'الطقس والتوقعات المباشرة',
      forecastTitle: 'توقعات الأيام القادمة',
      today: 'اليوم',
      humidity: 'الرطوبة',
      wind: 'الرياح',
      kmh: 'كم/س',
      loading: 'جاري تحميل بيانات الطقس المباشرة...',
      error: 'تعذر جلب بيانات الطقس حالياً.',
      retry: 'إعادة المحاولة',
      refresh: 'تحديث الطقس',
    },
    favorites: {
      title: 'الوجهات المفضلة',
      subtitle: 'قائمتك الشخصية للمعالم الطبيعية والتاريخية التي ترغب بزيارتها.',
      emptyTitle: 'لا توجد وجهات محفوظة بعد',
      emptyDesc: 'اضغط على أيقونة القلب في أي بطاقة وجهة لإضافتها إلى قائمتك المفضلة.',
      browseButton: 'استكشاف الوجهات',
      countLabel: 'وجهات محفوظة',
    },
    settings: {
      title: 'الإعدادات وسهولة الوصول',
      subtitle: 'خصّص حجم النص والألوان واللغة وأدوات الإتاحة بما يناسب راحتك.',
      languageSection: 'لغة التطبيق والاتجاه',
      languageDesc: 'التبديل الفوري بين اللغة العربية (من اليمين إلى اليسار) والإنجليزية.',
      arabicOption: 'العربية (RTL)',
      englishOption: 'English (LTR)',
      visualSection: 'الوضوح البصري وحجم الخط',
      fontSizeTitle: 'حجم الخط',
      fontSizeDesc: 'تكبير أو تصغير النصوص في جميع شاشات التطبيق لسهولة القراءة.',
      decreaseFont: 'تصغير الخط',
      increaseFont: 'تكبير الخط',
      resetFont: 'الحجم الافتراضي',
      highContrastTitle: 'وضع التباين العالي',
      highContrastDesc: 'خلفية داكنة وحدود واضحة ونصوص عالية التباين لضعاف البصر.',
      reduceMotionTitle: 'تقليل الحركة والانتقالات',
      reduceMotionDesc: 'إيقاف التأثيرات الحركية السريعة لتجربة أكثر هدوءاً.',
      communicationSection: 'المساعدة الصوتية ولغة الإشارة',
      autoSignTitle: 'إظهار مترجم لغة الإشارة تلقائياً',
      autoSignDesc: 'فتح نافذة المترجم الافتراضي تلقائياً عند دخول صفحة تفاصيل أي وجهة.',
      speechRateTitle: 'سرعة القراءة الصوتية',
      speechRateSlow: 'بطيئة',
      speechRateNormal: 'متوازنة',
      speechRateFast: 'سريعة',
      testAudioTitle: 'تجربة القراءة الصوتية',
      testAudioSample:
        'مرحباً بكم في تطبيق دروب عُمان، دليلكم الميسّر لاستكشاف طبيعة سلطنة عُمان وتراثها العريق.',
      testSignTitle: 'معاينة مترجم لغة الإشارة',
      revisitWelcome: 'العودة إلى شاشة الترحيب',
      on: 'مفعّل',
      off: 'غير مفعّل',
    },
  },
  en: {
    appName: 'Oman Trails',
    appSubtitle: 'Discover Nature & Heritage Across the Sultanate of Oman',
    welcomeHeadline: 'Your Inclusive Guide to Oman’s Wonders',
    welcomeDescription:
      'Explore soaring mountains, turquoise wadis, golden deserts, historic forts, and vibrant traditional markets in a calm, accessible bilingual experience.',
    getStarted: 'Get Started',
    openAccessibilityQuick: 'Accessibility Settings',
    switchLangLabel: 'العربية',
    nav: {
      home: 'Home',
      explore: 'Explore',
      map: 'Map',
      favorites: 'Favorites',
      settings: 'Settings',
    },
    home: {
      eyebrow: 'Sultanate of Oman · Natural & Cultural Heritage',
      heroTitle: 'From Al Hajar Peaks to Dhofar Shores',
      heroLead:
        'Discover Oman’s iconic destinations with built-in voice narration, animated sign language guidance, and an interactive national map.',
      exploreNature: 'Natural Attractions',
      exploreNatureSub: 'Mountains · Wadis · Caves · Islands · Deserts',
      exploreHeritage: 'Cultural & Historical',
      exploreHeritageSub: 'Castles · Forts · Museums · Souqs · Sites',
      popularTitle: 'Featured Destinations in Oman',
      viewAll: 'View All',
      accessibilityStripTitle: 'Quick Reading & Accessibility Bar',
      fontScaleLabel: 'Text Size',
      highContrastLabel: 'High Contrast',
      listenIntro: 'Listen to Intro',
    },
    categories: {
      all: 'All',
      natureTitle: 'Natural Attractions of Oman',
      natureSubtitle: 'Diverse landscapes spanning dramatic mountains, emerald wadis, caves, islands, deserts, and reserves.',
      heritageTitle: 'Cultural & Historical Attractions',
      heritageSubtitle: 'Centuries of Omani heritage preserved in earthen forts, museums, traditional markets, and ancient ports.',
      natureBadge: 'Natural Attraction',
      heritageBadge: 'Cultural & Historical',
    },
    subCategories: {
      mountains: 'Mountains',
      valleys: 'Valleys & Wadis',
      caves: 'Caves',
      beaches: 'Beaches & Fjords',
      islands: 'Islands',
      deserts: 'Deserts',
      reserves: 'Nature Reserves',
      forts: 'Castles & Forts',
      museums: 'Museums',
      markets: 'Traditional Markets',
      archaeology: 'Archaeological Sites',
    },
    governorates: {
      all: 'All Governorates',
      muscat: 'Muscat',
      dakhiliyah: 'Ad Dakhiliyah',
      sharqiyah_north: 'Ash Sharqiyah North',
      sharqiyah_south: 'Ash Sharqiyah South',
      dhofar: 'Dhofar',
      musandam: 'Musandam',
      batinah_south: 'Al Batinah South',
    },
    explore: {
      title: 'Search & Explore',
      subtitle: 'Search by name or filter destinations across Oman’s governorates and attraction categories.',
      searchPlaceholder: 'Search destination, governorate, or activity...',
      filterByCategory: 'Attraction Category',
      filterByGovernorate: 'Governorate',
      resultsCount: 'destinations found',
      emptyTitle: 'No matching destinations',
      emptyDesc: 'Try adjusting your search keywords or resetting the governorate and category filters.',
      resetFilters: 'Reset Filters',
    },
    map: {
      title: 'Interactive Map of Oman',
      subtitle: 'Tap any pin across the Sultanate to preview the landmark and open its full guide.',
      zoomIn: 'Zoom In',
      zoomOut: 'Zoom Out',
      resetView: 'Reset View',
      seaOfOman: 'Sea of Oman',
      arabianSea: 'Arabian Sea',
      viewDetails: 'Open Destination Details',
      closePanel: 'Close',
      selectPrompt: 'Select any landmark pin on the map to inspect its location and travel highlights.',
      allPins: 'All Landmarks',
    },
    details: {
      back: 'Back',
      saveFavorite: 'Save to Favorites',
      savedFavorite: 'Saved in Favorites',
      aboutTitle: 'About This Destination',
      locationTitle: 'Geographical Location',
      coordinatesLabel: 'Coordinates',
      openOnMap: 'View on Interactive Map',
      activitiesTitle: 'Available Activities',
      bestTimeTitle: 'Best Time to Visit',
      accessibilityToolsTitle: 'Accessibility & Inclusive Guidance',
      ttsTitle: 'Text-to-Speech Narration',
      ttsPlay: 'Play',
      ttsPause: 'Pause',
      ttsResume: 'Resume',
      ttsStop: 'Stop',
      ttsStatusIdle: 'Ready to read aloud',
      ttsStatusPlaying: 'Reading aloud',
      ttsStatusPaused: 'Narration paused',
      ttsUnsupportedNote: 'Live synchronized captions follow narration playback.',
      signTitle: 'Virtual Sign Language Interpreter',
      signShow: 'Show Sign Avatar',
      signHide: 'Hide Sign Avatar',
      signPlay: 'Play Signs',
      signPause: 'Pause',
      signReplay: 'Replay',
      signNext: 'Next Sign',
      signActiveLabel: 'Animated Sign Language Sequence',
    },
    weather: {
      title: 'Live Weather & Forecast',
      forecastTitle: 'Upcoming Forecast',
      today: 'Today',
      humidity: 'Humidity',
      wind: 'Wind',
      kmh: 'km/h',
      loading: 'Loading live weather data...',
      error: 'Unable to load live weather right now.',
      retry: 'Retry',
      refresh: 'Refresh weather',
    },
    favorites: {
      title: 'Saved Favorites',
      subtitle: 'Your personal shortlist of natural and cultural places to visit in Oman.',
      emptyTitle: 'No saved destinations yet',
      emptyDesc: 'Tap the heart button on any attraction card to save it here for quick access.',
      browseButton: 'Explore Attractions',
      countLabel: 'saved places',
    },
    settings: {
      title: 'Settings & Accessibility',
      subtitle: 'Personalize typography size, visual contrast, language, and inclusive narration tools.',
      languageSection: 'Language & Layout Direction',
      languageDesc: 'Switch seamlessly between Arabic (RTL) and English (LTR).',
      arabicOption: 'العربية (RTL)',
      englishOption: 'English (LTR)',
      visualSection: 'Visual Clarity & Typography',
      fontSizeTitle: 'Font Size',
      fontSizeDesc: 'Increase or decrease text size across every screen for comfortable reading.',
      decreaseFont: 'Decrease',
      increaseFont: 'Increase',
      resetFont: 'Default',
      highContrastTitle: 'High-Contrast Mode',
      highContrastDesc: 'Pure dark background, crisp borders, and high-visibility text for low-vision users.',
      reduceMotionTitle: 'Reduce Motion',
      reduceMotionDesc: 'Minimize transitions and animations for a calmer viewing experience.',
      communicationSection: 'Voice Narration & Sign Language',
      autoSignTitle: 'Auto-Open Sign Language Avatar',
      autoSignDesc: 'Automatically display the animated sign language interpreter on destination pages.',
      speechRateTitle: 'Narration Reading Speed',
      speechRateSlow: 'Slow',
      speechRateNormal: 'Normal',
      speechRateFast: 'Brisk',
      testAudioTitle: 'Test Text-to-Speech Narration',
      testAudioSample:
        'Welcome to Oman Trails, your inclusive guide to exploring the natural beauty and cultural heritage of the Sultanate of Oman.',
      testSignTitle: 'Preview Sign Language Avatar',
      revisitWelcome: 'View Welcome Screen',
      on: 'Enabled',
      off: 'Disabled',
    },
  },
};
