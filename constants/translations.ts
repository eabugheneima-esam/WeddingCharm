export type Language = 'en' | 'ar';

export interface Translations {
  // Common
  common: {
    save: string;
    cancel: string;
    confirm: string;
    back: string;
    share: string;
    follow: string;
    loading: string;
    error: string;
    retry: string;
    done: string;
    add: string;
    post: string;
    search: string;
    seeAll: string;
    from: string;
    reviews: string;
    loves: string;
    saves: string;
    goBack: string;
    notFound: string;
    sendInquiry: string;
    inquirySent: string;
    inquiryMessage: string;
    contactMessage: string;
    vendorNotFound: string;
    inspirationNotFound: string;
  };

  // Navigation tabs
  tabs: {
    home: string;
    vendors: string;
    inspiration: string;
    community: string;
    planner: string;
  };

  // Onboarding
  onboarding: {
    slide1Title: string;
    slide1Subtitle: string;
    slide2Title: string;
    slide2Subtitle: string;
    slide3Title: string;
    slide3Subtitle: string;
    continue: string;
    getStarted: string;
    skip: string;
  };

  // Home
  home: {
    greeting: string;
    daysToGo: string;
    yourWeddingDay: string;
    quickActions: {
      vendors: string;
      inspire: string;
      community: string;
      planner: string;
    };
    featuredVendors: string;
    weddingInspiration: string;
  };

  // Vendors
  vendors: {
    title: string;
    searchPlaceholder: string;
    vendorsFound: string;
    categories: {
      all: string;
      venues: string;
      flowers: string;
      catering: string;
      photos: string;
      music: string;
      dress: string;
      cake: string;
    };
    startingPrice: string;
    startingFrom: string;
    location: string;
    about: string;
    pricing: string;
    reviewsTitle: string;
    sendInquiry: string;
    contactTitle: string;
    contactMessage: string;
    galleryLabel: string;
  };

  // Inspiration
  inspiration: {
    title: string;
    filters: {
      all: string;
      garden: string;
      beach: string;
      rustic: string;
      floral: string;
      romantic: string;
      classic: string;
    };
    sharedInspiration: string;
    youMightLove: string;
  };

  // Community
  community: {
    title: string;
    bannerText: string;
    newPost: string;
    newPostTitle: string;
    postPlaceholder: string;
    writeFirst: string;
    oops: string;
  };

  // Planner
  planner: {
    title: string;
    overallProgress: string;
    complete: string;
    toDo: string;
    completed: string;
    addTask: string;
    addTaskTitle: string;
    taskNameLabel: string;
    taskNamePlaceholder: string;
    categories: {
      all: string;
      venue: string;
      photos: string;
      attire: string;
      catering: string;
      flowers: string;
      guests: string;
      travel: string;
      cake: string;
    };
    checklistItems: {
      bookVenue: string;
      hirePhotographer: string;
      chooseDress: string;
      sendSaveDates: string;
      bookCatering: string;
      scheduleCakeTasting: string;
      bookFlorist: string;
      planHoneymoon: string;
      sendInvitations: string;
      finalDressFitting: string;
    };
    dueDateLabels: {
      months12: string;
      months10: string;
      months9: string;
      months8: string;
      months6: string;
      months5: string;
      months3: string;
      month1: string;
    };
  };

  // Settings / Language
  settings: {
    language: string;
    english: string;
    arabic: string;
    chooseLanguage: string;
  };
}

export const en: Translations = {
  common: {
    save: 'Save',
    cancel: 'Cancel',
    confirm: 'Confirm',
    back: 'Back',
    share: 'Share',
    follow: 'Follow',
    loading: 'Loading...',
    error: 'Something went wrong',
    retry: 'Retry',
    done: 'Done',
    add: 'Add',
    post: 'Post',
    search: 'Search',
    seeAll: 'See all',
    from: 'From',
    reviews: 'reviews',
    loves: 'Loves',
    saves: 'Saves',
    goBack: 'Go back',
    notFound: 'Not found',
    sendInquiry: 'Send Inquiry',
    inquirySent: 'Inquiry Sent!',
    inquiryMessage: 'The vendor will get back to you within 24 hours.',
    contactMessage: 'Send an inquiry to this vendor?',
    vendorNotFound: 'Vendor not found',
    inspirationNotFound: 'Inspiration not found',
  },

  tabs: {
    home: 'Home',
    vendors: 'Vendors',
    inspiration: 'Inspire',
    community: 'Community',
    planner: 'Planner',
  },

  onboarding: {
    slide1Title: 'Plan Your\nDream Wedding',
    slide1Subtitle: 'Discover the finest vendors, venues, and inspiration for your perfect day.',
    slide2Title: 'Find Perfect\nVendors & Venues',
    slide2Subtitle: 'Browse hundreds of curated wedding professionals who will bring your vision to life.',
    slide3Title: 'Connect With\nThe Community',
    slide3Subtitle: 'Share your journey, get inspired, and celebrate love with couples like you.',
    continue: 'Continue',
    getStarted: 'Get Started',
    skip: 'Skip',
  },

  home: {
    greeting: 'Good morning ✨',
    daysToGo: 'Days to go',
    yourWeddingDay: 'Your Wedding Day',
    quickActions: {
      vendors: 'Vendors',
      inspire: 'Inspire',
      community: 'Community',
      planner: 'Planner',
    },
    featuredVendors: 'Featured Vendors',
    weddingInspiration: 'Wedding Inspiration',
  },

  vendors: {
    title: 'Vendors',
    searchPlaceholder: 'Search vendors, locations...',
    vendorsFound: 'vendors found',
    categories: {
      all: 'All',
      venues: 'Venues',
      flowers: 'Flowers',
      catering: 'Catering',
      photos: 'Photos',
      music: 'Music',
      dress: 'Dress',
      cake: 'Cake',
    },
    startingPrice: 'Starting from',
    startingFrom: 'From',
    location: 'Location',
    about: 'About',
    pricing: 'Pricing',
    reviewsTitle: 'Reviews',
    sendInquiry: 'Send Inquiry',
    contactTitle: 'Contact',
    contactMessage: 'Send an inquiry to this vendor?',
    galleryLabel: 'Gallery',
  },

  inspiration: {
    title: 'Inspiration',
    filters: {
      all: 'All',
      garden: 'Garden',
      beach: 'Beach',
      rustic: 'Rustic',
      floral: 'Floral',
      romantic: 'Romantic',
      classic: 'Classic',
    },
    sharedInspiration: 'Shared their inspiration',
    youMightLove: 'You might also love',
  },

  community: {
    title: 'Community',
    bannerText: 'Join 12,400+ couples sharing their journey',
    newPost: 'Post',
    newPostTitle: 'New Post',
    postPlaceholder: 'Share something with the community...',
    writeFirst: 'Please write something before posting.',
    oops: 'Oops',
  },

  planner: {
    title: 'Wedding Planner',
    overallProgress: 'Overall Progress',
    complete: 'complete',
    toDo: 'To Do',
    completed: 'Completed',
    addTask: 'Add Task',
    addTaskTitle: 'Add Task',
    taskNameLabel: 'Task name',
    taskNamePlaceholder: 'e.g. Book hair stylist',
    categories: {
      all: 'All',
      venue: 'Venue',
      photos: 'Photos',
      attire: 'Attire',
      catering: 'Catering',
      flowers: 'Flowers',
      guests: 'Guests',
      travel: 'Travel',
      cake: 'Cake',
    },
    checklistItems: {
      bookVenue: 'Book wedding venue',
      hirePhotographer: 'Hire photographer',
      chooseDress: 'Choose wedding dress',
      sendSaveDates: 'Send save-the-dates',
      bookCatering: 'Book catering service',
      scheduleCakeTasting: 'Schedule cake tasting',
      bookFlorist: 'Book florist',
      planHoneymoon: 'Plan honeymoon',
      sendInvitations: 'Send invitations',
      finalDressFitting: 'Final dress fitting',
    },
    dueDateLabels: {
      months12: '12 months before',
      months10: '10 months before',
      months9: '9 months before',
      months8: '8 months before',
      months6: '6 months before',
      months5: '5 months before',
      months3: '3 months before',
      month1: '1 month before',
    },
  },

  settings: {
    language: 'Language',
    english: 'English',
    arabic: 'Arabic',
    chooseLanguage: 'Choose Language',
  },
};

export const ar: Translations = {
  common: {
    save: 'حفظ',
    cancel: 'إلغاء',
    confirm: 'تأكيد',
    back: 'رجوع',
    share: 'مشاركة',
    follow: 'متابعة',
    loading: 'جارٍ التحميل...',
    error: 'حدث خطأ ما',
    retry: 'إعادة المحاولة',
    done: 'تم',
    add: 'إضافة',
    post: 'نشر',
    search: 'بحث',
    seeAll: 'عرض الكل',
    from: 'من',
    reviews: 'تقييم',
    loves: 'إعجاب',
    saves: 'حفظ',
    goBack: 'العودة',
    notFound: 'غير موجود',
    sendInquiry: 'إرسال استفسار',
    inquirySent: 'تم إرسال الاستفسار!',
    inquiryMessage: 'سيتواصل معك مزود الخدمة خلال 24 ساعة.',
    contactMessage: 'هل تريد إرسال استفسار لهذا المزود؟',
    vendorNotFound: 'لم يتم العثور على المزود',
    inspirationNotFound: 'لم يتم العثور على الإلهام',
  },

  tabs: {
    home: 'الرئيسية',
    vendors: 'المزودون',
    inspiration: 'إلهام',
    community: 'المجتمع',
    planner: 'المخطط',
  },

  onboarding: {
    slide1Title: 'خططي لحفل\nزفافك المثالي',
    slide1Subtitle: 'اكتشفي أفضل المزودين والأماكن والأفكار ليومك الاستثنائي.',
    slide2Title: 'ابحثي عن\nأفضل المزودين',
    slide2Subtitle: 'تصفحي مئات المختصين في حفلات الزفاف الذين سيحولون رؤيتك إلى حقيقة.',
    slide3Title: 'تواصلي مع\nالمجتمع',
    slide3Subtitle: 'شاركي رحلتك، واستلهمي الأفكار، واحتفلي بالحب مع أزواج مثلك.',
    continue: 'متابعة',
    getStarted: 'ابدأي الآن',
    skip: 'تخطي',
  },

  home: {
    greeting: 'صباح الخير ✨',
    daysToGo: 'يوم متبقٍ',
    yourWeddingDay: 'يوم زفافك',
    quickActions: {
      vendors: 'المزودون',
      inspire: 'إلهام',
      community: 'المجتمع',
      planner: 'المخطط',
    },
    featuredVendors: 'مزودون مميزون',
    weddingInspiration: 'إلهام الزفاف',
  },

  vendors: {
    title: 'المزودون',
    searchPlaceholder: 'ابحث عن مزودين، مواقع...',
    vendorsFound: 'مزود تم العثور عليه',
    categories: {
      all: 'الكل',
      venues: 'القاعات',
      flowers: 'الزهور',
      catering: 'الطعام',
      photos: 'التصوير',
      music: 'الموسيقى',
      dress: 'الفستان',
      cake: 'الكيك',
    },
    startingPrice: 'يبدأ من',
    startingFrom: 'من',
    location: 'الموقع',
    about: 'نبذة',
    pricing: 'الأسعار',
    reviewsTitle: 'التقييمات',
    sendInquiry: 'إرسال استفسار',
    contactTitle: 'تواصل',
    contactMessage: 'هل تريد إرسال استفسار لهذا المزود؟',
    galleryLabel: 'معرض الصور',
  },

  inspiration: {
    title: 'الإلهام',
    filters: {
      all: 'الكل',
      garden: 'حديقة',
      beach: 'شاطئ',
      rustic: 'ريفي',
      floral: 'زهري',
      romantic: 'رومانسي',
      classic: 'كلاسيكي',
    },
    sharedInspiration: 'شارك إلهامه',
    youMightLove: 'قد يعجبك أيضاً',
  },

  community: {
    title: 'المجتمع',
    bannerText: 'انضم لأكثر من ١٢٬٤٠٠ زوج يشاركون رحلتهم',
    newPost: 'نشر',
    newPostTitle: 'منشور جديد',
    postPlaceholder: 'شارك شيئاً مع المجتمع...',
    writeFirst: 'يرجى كتابة شيء قبل النشر.',
    oops: 'عذراً',
  },

  planner: {
    title: 'مخطط الزفاف',
    overallProgress: 'التقدم الإجمالي',
    complete: 'مكتمل',
    toDo: 'قيد الانتظار',
    completed: 'مكتملة',
    addTask: 'إضافة مهمة',
    addTaskTitle: 'إضافة مهمة',
    taskNameLabel: 'اسم المهمة',
    taskNamePlaceholder: 'مثال: حجز مصففة شعر',
    categories: {
      all: 'الكل',
      venue: 'القاعة',
      photos: 'التصوير',
      attire: 'الأزياء',
      catering: 'الطعام',
      flowers: 'الزهور',
      guests: 'الضيوف',
      travel: 'السفر',
      cake: 'الكيك',
    },
    checklistItems: {
      bookVenue: 'حجز قاعة الزفاف',
      hirePhotographer: 'توظيف مصور',
      chooseDress: 'اختيار فستان الزفاف',
      sendSaveDates: 'إرسال بطاقات حفظ التاريخ',
      bookCatering: 'حجز خدمة الطعام',
      scheduleCakeTasting: 'تحديد موعد تذوق الكيك',
      bookFlorist: 'حجز محل الزهور',
      planHoneymoon: 'التخطيط لشهر العسل',
      sendInvitations: 'إرسال الدعوات',
      finalDressFitting: 'قياس الفستان النهائي',
    },
    dueDateLabels: {
      months12: 'قبل ١٢ شهراً',
      months10: 'قبل ١٠ أشهر',
      months9: 'قبل ٩ أشهر',
      months8: 'قبل ٨ أشهر',
      months6: 'قبل ٦ أشهر',
      months5: 'قبل ٥ أشهر',
      months3: 'قبل ٣ أشهر',
      month1: 'قبل شهر واحد',
    },
  },

  settings: {
    language: 'اللغة',
    english: 'الإنجليزية',
    arabic: 'العربية',
    chooseLanguage: 'اختر اللغة',
  },
};

export const translations: Record<Language, Translations> = { en, ar };
