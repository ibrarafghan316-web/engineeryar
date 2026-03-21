// فایل زبان‌های چندگانه برای صفحه اصلی داشبورد
const dashboardLanguages = {
  // ========== زبان دری (افغانستان) ==========
  prs: {
    // header
    appTitle: "سایت محاسبات ساختمانی",
    appSubtitle: "مدیریت و دسترسی سریع به تمام ماشین‌حساب‌های ساختمانی",

    // menu
    home: "خانه",
    projects: "پروژه‌ها",
    favorites: "علاقه‌مندی‌ها",
    recent: "آخرین محاسبات",
    settings: "تنظیمات",
    about: "درباره",

    // categories
    allProjects: "همه پروژه‌ها",
    concrete: "محاسبات کانکریتی",
    masonry: "محاسبات معماری",
    finishing: "محاسبات نهایی",
    earthwork: "کندنکاری و خاکریزی",
    steel: "محاسبات فولادی",
    testing: "تست ها",
    mechanical: "تأسیسات مکانیکی",
    favorites_category: "پروژه‌های مورد علاقه",
    recent_category: "آخرین بازدیدها",

    // search
    searchPlaceholder: "جستجوی پروژه...",
    searchButton: "جستجو",
    clearSearch: "پاک کردن",
    noResults: "نتیجه‌ای یافت نشد",

    // project cards
    open: "باز کردن",
    favorite: "محبوب",
    removeFavorite: "حذف از محبوب‌ها",
    lastOpened: "آخرین بازدید",
    timesUsed: "دفعات استفاده",

    // project names - concrete
    slabCalculator: "محاسبۀ سلب",
    beamCalculator: "محاسبۀ بیم",
    squareColumn: "ستون مربعی",
    roundColumn: "ستون مدور",
    foundation: "تهداب",
    circleFoundation: "تهداب مدور",
    stripFoundation: "تهداب نواری",
    rcc4bar: "ستون ۴ سیخ",
    rcc6bar: "ستون ۶ سیخ",
    rcc6barD2: "ستون ۶ سیخ دوطبقه",
    rcc8bar: "ستون ۸ سیخ",
    rcc8barD2: "ستون ۸ سیخ دوطبقه",
    rcc8barBeam: "بیم ۸ سیخ",
    rcc8barBeamD2: "بیم ۸ سیخ دوطبقه",
    rcc10bar: "ستون ۱۰ سیخ",
    rcc10barD2: "ستون ۱۰ سیخ دوطبقه",
    rcc10barBeam: "بیم ۱۰ سیخ",
    rcc10barBeamD2: "بیم ۱۰ سیخ دوطبقه",
    rcc12barBeam: "بیم ۱۲ سیخ",
    rcc12barBeamD2: "بیم ۱۲ سیخ دوطبقه",
    boxCalvert: "باکس کالورت",
    depth: "محاسبۀ عمق",
    pipeCalvert: "پایپ کالورت",
    plum: "پلم کانکریت",
    stair: "محاسبۀ زینه",

    // project names - masonry
    brickCalculator: "محاسبۀ خشت",
    blockCalculator: "محاسبۀ بلاک",
    floorBricks: "خشت فرش",
    plasterCalculator: "محاسبۀ پلاستر",
    tileCalculator: "محاسبۀ تایل",
    chipsCalculator: "محاسبۀ چیپس",

    // project names - finishing
    paintCalculator: "محاسبۀ رنگ",
    paintCalculator2: "محاسبۀ رنگ (ساده)",
    antiTermite: "ضد ترمایت",

    // project names - earthwork
    excavation: "کندنکاری",
    bedFilling: "خاکریزی بستر",
    slopeFilling: "خاکریزی شیبدار",
    asphaltCalculator: "محاسبۀ اسفالت",

    // project names - steel
    helixBar: "سیخ حلزونی",
    formwork: "فارم ورک",
    safeLoad: "Safe Load",

    // project names - testing
    cubeTest: "تست مکعب",
    cylinderTest: "تست استوانه",

    // project names - mechanical
    acSize: "سایز کولر",
    fuelConsumption: "مصرف سوخت",
    discharge: "محاسبۀ مقدار جریان",
    superElevation: "سوپر elevation",
    waterTank: "مخزن آب",

    // project names - other
    gabion: "دیوار گابیون",

    // project descriptions
    desc_slab: "محاسبۀ کانکریت سلب",
    desc_beam: "محاسبۀ کانکریت بیم",
    desc_squareColumn: "محاسبۀ ستون مربعی",
    desc_roundColumn: "محاسبۀ ستون مدور",
    desc_foundation: "محاسبۀ تهداب",
    desc_circleFoundation: "محاسبۀ تهداب مدور",
    desc_stripFoundation: "محاسبۀ تهداب نواری",
    desc_rcc4bar: "محاسبۀ ستون ۴ سیخ",
    desc_rcc6bar: "محاسبۀ ستون ۶ سیخ",
    desc_rcc6barD2: "محاسبۀ ستون کانکریتی با ۶ سیخ اصلی در دوطبقه",
    desc_rcc8bar: "محاسبۀ ستون کانکریتی با ۸ سیخ اصلی",
    desc_rcc8barD2: "محاسبۀ ستون کانکریتی با ۸ سیخ اصلی در دوطبقه",
    desc_rcc8barBeam: "محاسبۀ بیم کانکریتی با ۸ سیخ اصلی",
    desc_rcc8barBeamD2: "محاسبۀ بیم کانکریتی با ۸ سیخ اصلی در دوطبقه",
    desc_rcc10bar: "محاسبۀ ستون کانکریتی با ۱۰ سیخ اصلی",
    desc_rcc10barD2: "محاسبۀ ستون کانکریتی با ۱۰ سیخ اصلی در دوطبقه",
    desc_rcc10barBeam: "محاسبۀ بیم کانکریتی با ۱۰ سیخ اصلی",
    desc_rcc10barBeamD2: "محاسبۀ بیم کانکریتی با ۱۰ سیخ اصلی در دوطبقه",
    desc_rcc12barBeam: "محاسبۀ بیم کانکریتی با ۱۲ سیخ اصلی",
    desc_rcc12barBeamD2: "محاسبۀ بیم کانکریتی با ۱۲ سیخ اصلی در دوطبقه",
    desc_brick: "محاسبۀ خشت و مصالح",
    desc_block: "محاسبۀ بلاک",
    desc_floorBricks: "محاسبۀ خشت فرش",
    desc_plaster: "محاسبۀ پلاستر دیوار",
    desc_tile: "محاسبۀ تایل و سرامیک",
    desc_chips: "محاسبۀ چیپس سنگی",
    desc_paint: "محاسبۀ رنگ با نمودار",
    desc_paint2: "محاسبۀ رنگ ساده",
    desc_antiTermite: "محاسبۀ ضد ترمایت",
    desc_excavation: "محاسبۀ کندنکاری",
    desc_bedFilling: "محاسبۀ خاکریزی بستر",
    desc_slopeFilling: "محاسبۀ خاکریزی شیبدار",
    desc_asphalt: "محاسبۀ اسفالت",
    desc_helixBar: "محاسبۀ سیخ حلزونی",
    desc_formwork: "محاسبۀ فارم ورک",
    desc_safeLoad: "محاسبۀ Safe Load",
    desc_cubeTest: "تست مقاومت مکعب",
    desc_cylinderTest: "تست مقاومت استوانه",
    desc_acSize: "محاسبۀ سایز کولر",
    desc_fuel: "محاسبۀ مصرف سوخت",
    desc_discharge: "محاسبۀ مقدار جریان جریان",
    desc_superElevation: "محاسبۀ سوپر elevation",
    desc_waterTank: "محاسبۀ حجم مخزن آب",
    desc_gabion: "محاسبۀ دیوار گابیون",
    desc_boxCalvert: "محاسبۀ باکس کالورت (آبرو جعبه‌ای)",
    desc_depth: "محاسبۀ عمق تهداب بر اساس خاک",
    desc_pipeCalvert: "محاسبۀ پایپ کالورت (آبرو لوله‌ای)",
    desc_plum: "محاسبۀ پلم کانکریت با سنگ‌های درشت",
    desc_stair: "محاسبۀ ابعاد و تعداد پله‌های زینه",

    // statistics
    totalProjects: "تعداد پروژه‌ها",
    favoriteProjects: "پروژه‌های محبوب",
    recentProjects: "پروژه‌های اخیر",
    categories: "دسته‌بندی‌ها",

    // footer
    copyright: "تمامی حقوق محفوظ است",
    version: "نسخه ۱.۰",

    // messages
    welcome: "خوش آمدید به داشبورد پروژه‌های ساختمانی",
    selectProject: "یک پروژه را انتخاب کنید",
    loading: "در حال بارگذاری...",

    // settings
    theme: "تم",
    lightTheme: "روشن",
    darkTheme: "تاریک",
    language: "زبان",
    currency: "واحد پول",
    saveSettings: "ذخیره تنظیمات",

    // recent
    clearHistory: "پاک کردن تاریخچه",
    noRecent: "هیچ پروژه‌ای بازدید نشده است",

    // favorites
    noFavorites: "هیچ پروژه‌ای به علاقه‌مندی‌ها اضافه نشده است",
    addToFavorites: "افزودن به علاقه‌مندی‌ها",

    // about
    aboutText:
      "این داشبورد برای مدیریت پروژه‌های محاسبۀ ساختمانی طراحی شده است. با استفاده از این صفحه می‌توانید به تمام ۳۵ پروژه دسترسی سریع داشته باشید.",
    developedBy: "توسعه داده شده توسط",

    // quick actions
    quickActions: "اقدامات سریع",
    newCalculation: "محاسبۀ جدید",
    exportData: "خروجی داده‌ها",
    importData: "ورودی داده‌ها",
    help: "راهنما",
  },

  // ========== زبان پشتو ==========
  pus: {
    // header
    appTitle: "د ساختماني محاسباتو سایت",
    appSubtitle: "د ټولو ساختماني کیلکولیټرونو مدیریت او چټک لاسرسی",

    // menu
    home: "کور",
    projects: "پروژې",
    favorites: "خوښې",
    recent: "وروستۍ محاسبې",
    settings: "تنظیمات",
    about: "په اړه",

    // categories
    allProjects: "ټولې پروژې",
    concrete: "کانکریټي محاسبې",
    masonry: "خښتو محاسبې",
    finishing: "نهايي محاسبې",
    earthwork: "خاورې کار",
    steel: "فولادي محاسبې",
    testing: "ټسټونه",
    mechanical: "مکانیکي تأسیسات",
    favorites_category: "خوښې پروژې",
    recent_category: "وروستي لیدل شوي",

    // search
    searchPlaceholder: "پروژه لټول...",
    searchButton: "لټول",
    clearSearch: "پاکول",
    noResults: "څه ونه موندل شول",

    // project cards
    open: "خلاصول",
    favorite: "محبوب",
    removeFavorite: "له خوښو لرې کول",
    lastOpened: "وروستی لیدل",
    timesUsed: "د کارولو شمېر",

    // project names - concrete
    slabCalculator: "د سلب محاسبه",
    beamCalculator: "د بیم محاسبه",
    squareColumn: "مربعي ستنه",
    roundColumn: "مدور ستنه",
    foundation: "تهداب",
    circleFoundation: "مدور تهداب",
    stripFoundation: "نواري تهداب",
    rcc4bar: "۴ باره ستنه",
    rcc6bar: "۶ باره ستنه",
    rcc6barD2: "د ۶ باره دوه پوړیزه ستنه",
    rcc8bar: "د ۸ باره ستنه",
    rcc8barD2: "د ۸ باره دوه پوړیزه ستنه",
    rcc8barBeam: "د ۸ باره بیم",
    rcc8barBeamD2: "د ۸ باره دوه پوړیزه بیم",
    rcc10bar: "د ۱۰ باره ستنه",
    rcc10barD2: "د ۱۰ باره دوه پوړیزه ستنه",
    rcc10barBeam: "د ۱۰ باره بیم",
    rcc10barBeamD2: "د ۱۰ باره دوه پوړیزه بیم",
    rcc12barBeam: "د ۱۲ باره بیم",
    rcc12barBeamD2: "د ۱۲ باره دوه پوړیزه بیم",
    boxCalvert: "باکس کلورټ",
    depth: "د ژوروالي محاسبه",
    pipeCalvert: "پایپ کلورټ",
    plum: "پلم کنکریټ",
    stair: "د زینې محاسبه",

    // project names - masonry
    brickCalculator: "د خښتو محاسبه",
    blockCalculator: "د بلاکونو محاسبه",
    floorBricks: "فرش خښتې",
    plasterCalculator: "د پلاستر محاسبه",
    tileCalculator: "د ټایلونو محاسبه",
    chipsCalculator: "د چپس محاسبه",

    // project names - finishing
    paintCalculator: "د رنګ محاسبه",
    paintCalculator2: "ساده رنګ محاسبه",
    antiTermite: "انټي ترمایت",

    // project names - earthwork
    excavation: "کیندل",
    bedFilling: "بستر ډکول",
    slopeFilling: "لیږدیز ډکول",
    asphaltCalculator: "اسفالت محاسبه",

    // project names - steel
    helixBar: "هیلکس بار",
    formwork: "فارم ورک",
    safeLoad: "خوندي بار",

    // project names - testing
    cubeTest: "مکعب ازموینه",
    cylinderTest: "استوانه ازموینه",

    // project names - mechanical
    acSize: "د ایر کنډیشنر اندازه",
    fuelConsumption: "د سونګ مصرف",
    discharge: "د جریان مقدار",
    superElevation: "سوپر ایلیویشن",
    waterTank: "د اوبو ټانک",

    // project names - other
    gabion: "ګابیون دیوال",

    // project descriptions
    desc_slab: "د سلب کانکریټ محاسبه",
    desc_beam: "د بیم کانکریټ محاسبه",
    desc_squareColumn: "د مربعي ستنې محاسبه",
    desc_roundColumn: "د مدور ستنې محاسبه",
    desc_foundation: "د تهداب محاسبه",
    desc_circleFoundation: "د مدور تهداب محاسبه",
    desc_stripFoundation: "د نواري تهداب محاسبه",
    desc_rcc4bar: "د ۴ باره ستنې محاسبه",
    desc_rcc6bar: "د ۶ باره ستنې محاسبه",
    desc_rcc6barD2:
      "د کنکریټي ستنې محاسبه د ۶ اصلي بارونو سره په دوه پوړونو کې",
    desc_rcc8bar: "د کنکریټي ستنې محاسبه د ۸ اصلي بارونو سره",
    desc_rcc8barD2:
      "د کنکریټي ستنې محاسبه د ۸ اصلي بارونو سره په دوه پوړونو کې",
    desc_rcc8barBeam: "د کنکریټي بیم محاسبه د ۸ اصلي بارونو سره",
    desc_rcc8barBeamD2:
      "د کنکریټي بیم محاسبه د ۸ اصلي بارونو سره په دوه پوړونو کې",
    desc_rcc10bar: "د کنکریټي ستنې محاسبه د ۱۰ اصلي بارونو سره",
    desc_rcc10barD2:
      "د کنکریټي ستنې محاسبه د ۱۰ اصلي بارونو سره په دوه پوړونو کې",
    desc_rcc10barBeam: "د کنکریټي بیم محاسبه د ۱۰ اصلي بارونو سره",
    desc_rcc10barBeamD2:
      "د کنکریټي بیم محاسبه د ۱۰ اصلي بارونو سره په دوه پوړونو کې",
    desc_rcc12barBeam: "د کنکریټي بیم محاسبه د ۱۲ اصلي بارونو سره",
    desc_rcc12barBeamD2:
      "د کنکریټي بیم محاسبه د ۱۲ اصلي بارونو سره په دوه پوړونو کې",

    desc_brick: "د خښتو او مصالحو محاسبه",
    desc_block: "د بلاکونو محاسبه",
    desc_floorBricks: "د فرش خښتو محاسبه",
    desc_plaster: "د دیوال پلاستر محاسبه",
    desc_tile: "د ټایلونو او سیرامیک محاسبه",
    desc_chips: "د ډبرو چپس محاسبه",
    desc_paint: "د رنګ محاسبه (نقشه)",
    desc_paint2: "ساده رنګ محاسبه",
    desc_antiTermite: "د انټي ترمایت محاسبه",
    desc_excavation: "د کیندنې محاسبه",
    desc_bedFilling: "د بستر ډکولو محاسبه",
    desc_slopeFilling: "د لیږدیز ډکولو محاسبه",
    desc_asphalt: "د اسفالت محاسبه",
    desc_helixBar: "د هیلکس بار محاسبه",
    desc_formwork: "د فارم ورک محاسبه",
    desc_safeLoad: "د خوندي بار محاسبه",
    desc_cubeTest: "د مکعب مقاومت ازموینه",
    desc_cylinderTest: "د استوانې مقاومت ازموینه",
    desc_acSize: "د ایر کنډیشنر اندازه محاسبه",
    desc_fuel: "د سونګ مصرف محاسبه",
    desc_discharge: "د جریان مقدار محاسبه",
    desc_superElevation: "د سوپر ایلیویشن محاسبه",
    desc_waterTank: "د اوبو ټانک حجم محاسبه",
    desc_gabion: "د ګابیون دیوال محاسبه",
    desc_boxCalvert: "د باکس کلورټ محاسبه",
    desc_depth: "د بنیاد د ژوروالي محاسبه د خاورې پر بنسټ",
    desc_pipeCalvert: "د پایپ کلورټ محاسبه",
    desc_plum: "د پلم کنکریټ محاسبه د لویو ډبرو سره",
    desc_stair: "د زینې د اندازو او قدمونو شمېر محاسبه",

    // statistics
    totalProjects: "د پروژو شمېر",
    favoriteProjects: "محبوبې پروژې",
    recentProjects: "وروستۍ پروژې",
    categories: "کټګورۍ",

    // footer
    copyright: "ټول حقوق خوندي دي",
    version: "نسخه ۱.۰",

    // messages
    welcome: "د ساختماني پروژو ډشبورډ ته ښه راغلاست",
    selectProject: "یوه پروژه انتخاب کړئ",
    loading: "بارېږي...",

    // settings
    theme: "تم",
    lightTheme: "روښان",
    darkTheme: "تیاره",
    language: "ژبه",
    currency: "د پیسو واحد",
    saveSettings: "تنظیمات خوندي کول",

    // recent
    clearHistory: "تاریخچه پاکول",
    noRecent: "هیڅ پروژه نه ده کتل شوې",

    // favorites
    noFavorites: "هیڅ پروژه خوښو کې نه ده",
    addToFavorites: "خوښو کې ورزیاتول",

    // about
    aboutText:
      "دا ډشبورډ د ساختماني پروژو د مدیریت لپاره ډیزاین شوی. د دې پاڼې په کارولو سره تاسو ټولو ۳۵ پروژو ته چټک لاسرسی لرئ.",
    developedBy: "توسعه ورکوونکی",

    // quick actions
    quickActions: "چټک کړنې",
    newCalculation: "نوې محاسبه",
    exportData: "ډېټا اېکسپورټ",
    importData: "ډېټا ایمپورټ",
    help: "لارښود",
  },

  // ========== زبان انگلیسی ==========
  eng: {
    // header
    appTitle: "Construction Calculation Website",
    appSubtitle: "Manage and quickly access all construction calculators",

    // menu
    home: "Home",
    projects: "Projects",
    favorites: "Favorites",
    recent: "Recent",
    settings: "Settings",
    about: "About",

    // categories
    allProjects: "All Projects",
    concrete: "Concrete Calculations",
    masonry: "Masonry Calculations",
    finishing: "Finishing Calculations",
    earthwork: "Earthwork",
    steel: "Steel Calculations",
    testing: "Testing Lab",
    mechanical: "Mechanical Systems",
    favorites_category: "Favorite Projects",
    recent_category: "Recently Viewed",

    // search
    searchPlaceholder: "Search projects...",
    searchButton: "Search",
    clearSearch: "Clear",
    noResults: "No results found",

    // project cards
    open: "Open",
    favorite: "Favorite",
    removeFavorite: "Remove from favorites",
    lastOpened: "Last opened",
    timesUsed: "Times used",

    // project names - concrete
    slabCalculator: "Slab Calculator",
    beamCalculator: "Beam Calculator",
    squareColumn: "Square Column",
    roundColumn: "Round Column",
    foundation: "Foundation",
    circleFoundation: "Circle Foundation",
    stripFoundation: "Strip Foundation",
    rcc4bar: "4-Bar Column",
    rcc6bar: "6-Bar Column",
    rcc6barD2: "6-Bar Double Column",
    rcc8bar: "8-Bar Column",
    rcc8barD2: "8-Bar Double Column",
    rcc8barBeam: "8-Bar Beam",
    rcc8barBeamD2: "8-Bar Double Beam",
    rcc10bar: "10-Bar Column",
    rcc10barD2: "10-Bar Double Column",
    rcc10barBeam: "10-Bar Beam",
    rcc10barBeamD2: "10-Bar Double Beam",
    rcc12barBeam: "12-Bar Beam",
    rcc12barBeamD2: "12-Bar Double Beam",
    boxCalvert: "Box Calvert",
    depth: "Depth Calculator",
    pipeCalvert: "Pipe Calvert",
    plum: "Plum Concrete",
    stair: "Stair Calculator",

    // project names - masonry
    brickCalculator: "Brick Calculator",
    blockCalculator: "Block Calculator",
    floorBricks: "Floor Bricks",
    plasterCalculator: "Plaster Calculator",
    tileCalculator: "Tile Calculator",
    chipsCalculator: "Chips Calculator",

    // project names - finishing
    paintCalculator: "Paint Calculator",
    paintCalculator2: "Paint Calculator (Simple)",
    antiTermite: "Anti Termite",

    // project names - earthwork
    excavation: "Excavation",
    bedFilling: "Bed Filling",
    slopeFilling: "Slope Filling",
    asphaltCalculator: "Asphalt Calculator",

    // project names - steel
    helixBar: "Helix Bar",
    formwork: "Formwork",
    safeLoad: "Safe Load",

    // project names - testing
    cubeTest: "Cube Test",
    cylinderTest: "Cylinder Test",

    // project names - mechanical
    acSize: "AC Size",
    fuelConsumption: "Fuel Consumption",
    discharge: "Discharge",
    superElevation: "Super Elevation",
    waterTank: "Water Tank",

    // project names - other
    gabion: "Gabion Wall",

    // project descriptions
    desc_slab: "Slab concrete calculation",
    desc_beam: "Beam concrete calculation",
    desc_squareColumn: "Square column calculation",
    desc_roundColumn: "Round column calculation",
    desc_foundation: "Foundation calculation",
    desc_circleFoundation: "Circle foundation calculation",
    desc_stripFoundation: "Strip foundation calculation",
    desc_rcc4bar: "4-bar column calculation",
    desc_rcc6bar: "6-bar column calculation",
    desc_rcc6barD2:
      "Concrete column calculation with 6 main bars in double floor",
    desc_rcc8bar: "Concrete column calculation with 8 main bars",
    desc_rcc8barD2:
      "Concrete column calculation with 8 main bars in double floor",
    desc_rcc8barBeam: "Concrete beam calculation with 8 main bars",
    desc_rcc8barBeamD2:
      "Concrete beam calculation with 8 main bars in double floor",
    desc_rcc10bar: "Concrete column calculation with 10 main bars",
    desc_rcc10barD2:
      "Concrete column calculation with 10 main bars in double floor",
    desc_rcc10barBeam: "Concrete beam calculation with 10 main bars",
    desc_rcc10barBeamD2:
      "Concrete beam calculation with 10 main bars in double floor",
    desc_rcc12barBeam: "Concrete beam calculation with 12 main bars",
    desc_rcc12barBeamD2:
      "Concrete beam calculation with 12 main bars in double floor",

    desc_brick: "Brick and material calculation",
    desc_block: "Block calculation",
    desc_floorBricks: "Floor bricks calculation",
    desc_plaster: "Wall plaster calculation",
    desc_tile: "Tile and ceramic calculation",
    desc_chips: "Stone chips calculation",
    desc_paint: "Paint calculation with chart",
    desc_paint2: "Simple paint calculation",
    desc_antiTermite: "Anti termite calculation",
    desc_excavation: "Excavation calculation",
    desc_bedFilling: "Bed filling calculation",
    desc_slopeFilling: "Slope filling calculation",
    desc_asphalt: "Asphalt calculation",
    desc_helixBar: "Helix bar calculation",
    desc_formwork: "Formwork calculation",
    desc_safeLoad: "Safe load calculation",
    desc_cubeTest: "Cube strength test",
    desc_cylinderTest: "Cylinder strength test",
    desc_acSize: "AC size calculation",
    desc_fuel: "Fuel consumption calculation",
    desc_discharge: "Discharge calculation",
    desc_superElevation: "Super elevation calculation",
    desc_waterTank: "Water tank volume calculation",
    desc_gabion: "Gabion wall calculation",
    desc_boxCalvert: "Box culvert calculation",
    desc_depth: "Foundation depth calculation based on soil",
    desc_pipeCalvert: "Pipe culvert calculation",
    desc_plum: "Plum concrete calculation with large stones",
    desc_stair: "Stair dimensions and step count calculation",

    // statistics
    totalProjects: "Total Projects",
    favoriteProjects: "Favorite Projects",
    recentProjects: "Recent Projects",
    categories: "Categories",

    // footer
    copyright: "All rights reserved",
    version: "Version 1.0",

    // messages
    welcome: "Welcome to Construction Projects Dashboard",
    selectProject: "Select a project",
    loading: "Loading...",

    // settings
    theme: "Theme",
    lightTheme: "Light",
    darkTheme: "Dark",
    language: "Language",
    currency: "Currency",
    saveSettings: "Save Settings",

    // recent
    clearHistory: "Clear History",
    noRecent: "No projects viewed yet",

    // favorites
    noFavorites: "No favorite projects added",
    addToFavorites: "Add to favorites",

    // about
    aboutText:
      "This dashboard is designed to manage construction calculation projects. Using this page, you can quickly access all 35 projects.",
    developedBy: "Developed by",

    // quick actions
    quickActions: "Quick Actions",
    newCalculation: "New Calculation",
    exportData: "Export Data",
    importData: "Import Data",
    help: "Help",
  },
};

// زبان پیش‌فرض
let currentDashboardLanguage = "eng";

// تابع تغییر زبان
function changeDashboardLanguage(lang) {
  if (!dashboardLanguages[lang]) {
    console.error("Language not supported:", lang);
    return;
  }

  currentDashboardLanguage = lang;
  const trans = dashboardLanguages[lang];

  // به‌روزرسانی تمام متن‌های صفحه
  updateDashboardTextContent(trans);

  // ذخیره در localStorage
  localStorage.setItem("preferredDashboardLanguage", lang);

  // نمایش پیام
  showDashboardAlert(trans.success || "Language changed", "success");
}

// تابع به‌روزرسانی متن‌ها
function updateDashboardTextContent(trans) {
  // header
  setDashboardText("appTitle", trans.appTitle);
  setDashboardText("appSubtitle", trans.appSubtitle);

  // menu
  setDashboardText("menuHome", trans.home);
  setDashboardText("menuProjects", trans.projects);
  setDashboardText("menuFavorites", trans.favorites);
  setDashboardText("menuRecent", trans.recent);
  setDashboardText("menuSettings", trans.settings);
  setDashboardText("menuAbout", trans.about);

  // search
  const searchInput = document.getElementById("searchInput");
  if (searchInput) searchInput.placeholder = trans.searchPlaceholder;
  setDashboardText("searchButton", trans.searchButton);
  setDashboardText("clearSearch", trans.clearSearch);

  // categories
  setDashboardText("categoryAll", trans.allProjects);
  setDashboardText("categoryConcrete", trans.concrete);
  setDashboardText("categoryMasonry", trans.masonry);
  setDashboardText("categoryFinishing", trans.finishing);
  setDashboardText("categoryEarthwork", trans.earthwork);
  setDashboardText("categorySteel", trans.steel);
  setDashboardText("categoryTesting", trans.testing);
  setDashboardText("categoryMechanical", trans.mechanical);
  setDashboardText("categoryFavorites", trans.favorites_category);
  setDashboardText("categoryRecent", trans.recent_category);

  // statistics
  setDashboardText("statTotal", trans.totalProjects);
  setDashboardText("statFavorites", trans.favoriteProjects);
  setDashboardText("statRecent", trans.recentProjects);
  setDashboardText("statCategories", trans.categories);

  // footer
  setDashboardText("copyright", trans.copyright);
  setDashboardText("version", trans.version);

  // quick actions
  setDashboardText("quickActions", trans.quickActions);
  setDashboardText("newCalc", trans.newCalculation);
  setDashboardText("exportData", trans.exportData);
  setDashboardText("importData", trans.importData);
  setDashboardText("help", trans.help);

  // no results
  setDashboardText("noResults", trans.noResults);
  setDashboardText("noRecent", trans.noRecent);
  setDashboardText("noFavorites", trans.noFavorites);
}

// تابع کمکی برای تنظیم متن
function setDashboardText(elementId, text) {
  const element = document.getElementById(elementId);
  if (element) {
    if (element.tagName === "INPUT" || element.tagName === "BUTTON") {
      if (element.tagName === "BUTTON") {
        const span = element.querySelector("span");
        if (span) {
          span.textContent = text;
        } else {
          element.innerHTML = `<i class="${element.querySelector("i")?.className}"></i> ${text}`;
        }
      } else {
        element.value = text;
      }
    } else {
      element.textContent = text;
    }
  }
}

// نمایش هشدار
function showDashboardAlert(message, type = "info", duration = 3000) {
  const oldAlert = document.querySelector(".dashboard-alert");
  if (oldAlert) oldAlert.remove();

  const alert = document.createElement("div");
  alert.className = `dashboard-alert alert alert-${type}`;
  alert.innerHTML = `
        <i class="fas fa-${type === "success" ? "check-circle" : "info-circle"} me-2"></i>
        ${message}
    `;

  document.body.appendChild(alert);

  setTimeout(() => {
    if (alert.parentElement) alert.remove();
  }, duration);
}

// بارگذاری زبان ذخیره شده
function loadDashboardSavedLanguage() {
  const savedLang = localStorage.getItem("preferredDashboardLanguage");
  if (savedLang && dashboardLanguages[savedLang]) {
    changeDashboardLanguage(savedLang);

    // تنظیم select
    const langSelect = document.getElementById("dashboardLanguageSelect");
    if (langSelect) {
      langSelect.value = savedLang;
    }
  }
}

// اجرا بعد از بارگذاری صفحه
document.addEventListener("DOMContentLoaded", function () {
  loadDashboardSavedLanguage();
});
