// فایل زبان‌های چندگانه برای محاسبۀ بیم ۱۰ سیخ با دو قطر (RCC 10Bar Beam with d2)
const rcc10barbeamD2Languages = {
  // ========== زبان دری (افغانستان) ==========
  prs: {
    // header
    appTitle: "محاسبۀ بیم ۱۰ سیخ RCC با دو قطر",
    appSubtitle:
      "محاسبۀ کامل بیم کانکریتی با ۱۰ سیخ اصلی (دو قطر مختلف) و خاموت",

    // units
    meter: "متر",
    centimeter: "سانتیمتر",
    millimeter: "ملی‌متر",
    foot: "فوت",

    // sections
    beamDimensions: "ابعاد بیم",
    concreteMix: "نسبت مخلوط کانکریت",
    steelDetails: "مشخصات فولاد",
    prices: "قیمت‌ها (اختیاری)",
    results: "نتایج",
    history: "تاریخچه محاسبات",

    // labels
    sideA: "عرض (a)",
    sideB: "ارتفاع (b)",
    length: "طولی بیم",
    cement: "سیمنت",
    sand: "ریگ",
    aggregate: "جغل",
    quantity: "تعداد",
    dryVolume: "حجم خشک",
    cementBagWeight: "وزن بوری سیمنت",
    waterCementRatio: "نسبت آب به سیمنت",
    admixturePercent: "فیصدیadmixture",
    mainBarDia1: "قطر سیخ اصلی d1",
    mainBarDia2: "قطر سیخ اصلی d2",
    stirrupDia: "قطر خاموت (R)",
    stirrupSpacing: "فاصله خاموت (S1)",
    overlap: "هم‌پوشانی",
    cover: "پوشش کانکریت",

    // buttons
    print: "پرینت",
    pdf: "PDF",
    calculate: "محاسبه",
    share: "شریک",
    save: "ذخیره",
    history: "تاریخچه",

    // grades
    m15: "M15 (1:2:4)",
    m20: "M20 (1:1.5:3)",
    m25: "M25 (1:1:2)",
    m30: "M30 (1:0.75:1.5)",
    custom: "دلخواه",

    // steel results
    steelVolume: "حجم فولاد",
    mainBar1CutLength: "طول برش سیخ d1",
    mainBar2CutLength: "طول برش سیخ d2",
    mainBar1Nos: "تعداد سیخ d1",
    mainBar2Nos: "تعداد سیخ d2",
    mainBar1Weight: "وزن سیخ d1",
    mainBar2Weight: "وزن سیخ d2",
    stirrupCutLength: "طول برش خاموت",
    stirrupNos: "تعداد خاموت",
    stirrupWeight: "وزن خاموت",
    totalSteelWeight: "وزن کل فولاد",
    totalSteelCost: "قیمت کل فولاد",

    // results table - volume
    volume: "حجم",
    dryVolume: "حجم خشک",
    cementVolume: "سیمنت",
    sandVolume: "ریگ",
    aggregateVolume: "جغل",
    formWork: "فارم ورک",
    cementBags: "بوری‌های سیمنت",
    water: "آب",

    // results table - weight
    concreteWeight: "وزن کانکریت",
    cementWeight: "وزن سیمنت",
    sandWeight: "وزن ریگ",
    aggregateWeight: "وزن جغل",
    steelWeight: "وزن فولاد",
    admixtureWeight: "وزنadmixture",

    // results table - cost
    concreteCost: "قیمت کانکریت",
    cementCost: "قیمت سیمنت",
    sandCost: "قیمت ریگ",
    aggregateCost: "قیمت جغل",
    steelCost: "قیمت فولاد",
    formworkCost: "قیمت فارم ورک",
    perCubicMeterCost: "قیمت فی متر مکعب",
    totalCost: "جمله قیمت",

    // units text
    bags: "بوری",
    kg: "کیلو",
    lb: "پونډ",
    tonne: "تن",
    usTon: "تن امریکایی",
    mm: "mm",
    nos: "عدد",

    // messages
    success: "محاسبه با موفقیت انجام شد!",
    error: "خطا! لطفاً مقادیر را درست وارد کنید.",
    warning: "اول محاسبه را انجام دهید!",
    info: "اطلاعات",
    copied: "نتایج کپی شد!",
    saved: "محاسبه ذخیره شد!",
    loading: "در حال تهیه PDF... لطفاً صبر کنید",
    pdfError: "خطا در ساخت PDF!",
    noHistory: "هیچ محاسبه‌ای ذخیره نشده است",
    loaded: "محاسبه بارگذاری شد!",

    // footer
    speed: "۱۰۶ KB/s",
    battery: "۱۰۰٪",

    // currency
    afghani: "افغانی",
    dollar: "دالر",

    // conversion
    clickToConvertVolume: "کلیک کنید برای تبدیل حجم",
    clickToConvertWeight: "کلیک کنید برای تبدیل وزن",

    // menu
    quantity: "مقدار",
    rcc: "RCC",
    area: "مساحت",
    volume: "حجم",
    convert: "تبدیل",

    // beam specific
    beamType: "نوع بیم",
    simplySupported: "تکیه گاه ساده",
    cantilever: "طره‌ای",
    continuous: "پیوسته",
    bottomBars: "سیخهای پایین",
    topBars: "سیخهای بالا",
    barArrangement: "چیدمان سیخها",
    fiveBottomFiveTop: "۵ پایین + ۵ بالا",
    sixBottomFourTop: "۶ پایین + ۴ بالا",
    fourBottomSixTop: "۴ پایین + ۶ بالا",
    sevenBottomThreeTop: "۷ پایین + ۳ بالا",
    threeBottomSevenTop: "۳ پایین + ۷ بالا",
    eightBottomTwoTop: "۸ پایین + ۲ بالا",
    twoBottomEightTop: "۲ پایین + ۸ بالا",

    // distribution
    d1Distribution: "توزیع سیخ d1",
    d2Distribution: "توزیع سیخ d2",
  },

  // ========== زبان پشتو ==========
  pus: {
    // header
    appTitle: "د RCC ۱۰ بار بیم د دوو قطرونو سره محاسبه",
    appSubtitle:
      "د ۱۰ اصلي بارونو (دوه مختلف قطرونه) او خاموت سره د بیم بشپړه محاسبه",

    // units
    meter: "متر",
    centimeter: "سانتي متر",
    millimeter: "ملی متر",
    foot: "فوټ",

    // sections
    beamDimensions: "د بیم اندازه‌ګانې",
    concreteMix: "د کنکریټ مخلوط نسبت",
    steelDetails: "د فولادو مشخصات",
    prices: "بیې (اختیاري)",
    results: "پایلې",
    history: "پخوانۍ محاسبې",

    // labels
    sideA: "پلنوالی (a)",
    sideB: "لوړوالی (b)",
    length: "د بیم اوږدوالی",
    cement: "سیمنټ",
    sand: "شګه",
    aggregate: "جغل",
    quantity: "تعداد",
    dryVolume: "خشک حجم",
    cementBagWeight: "د سیمنټ د بوجۍ وزن",
    waterCementRatio: "د اوبو او سیمنټ تناسب",
    admixturePercent: "دadmixture فیصدي",
    mainBarDia1: "د اصلي بار قطر d1",
    mainBarDia2: "د اصلي بار قطر d2",
    stirrupDia: "د خاموت قطر (R)",
    stirrupSpacing: "د خاموت واټن (S1)",
    overlap: "هم‌پوشاني",
    cover: "د کنکریټ پوښ",

    // buttons
    print: "چاپ",
    pdf: "PDF",
    calculate: "محاسبه",
    share: "شریکول",
    save: "ذخیره",
    history: "تاریخچه",

    // grades
    m15: "M15 (1:2:4)",
    m20: "M20 (1:1.5:3)",
    m25: "M25 (1:1:2)",
    m30: "M30 (1:0.75:1.5)",
    custom: "خپل سري",

    // steel results
    steelVolume: "د فولادو حجم",
    mainBar1CutLength: "د d1 بار پرې کولو اوږدوالی",
    mainBar2CutLength: "د d2 بار پرې کولو اوږدوالی",
    mainBar1Nos: "د d1 بارونو شمېر",
    mainBar2Nos: "د d2 بارونو شمېر",
    mainBar1Weight: "د d1 بار وزن",
    mainBar2Weight: "د d2 بار وزن",
    stirrupCutLength: "د خاموت پرې کولو اوږدوالی",
    stirrupNos: "د خاموتونو شمېر",
    stirrupWeight: "د خاموت وزن",
    totalSteelWeight: "د فولادو ټول وزن",
    totalSteelCost: "د فولادو ټوله بیه",

    // results table - volume
    volume: "حجم",
    dryVolume: "خشک حجم",
    cementVolume: "سیمنټ",
    sandVolume: "شګه",
    aggregateVolume: "جغل",
    formWork: "فارم ورک",
    cementBags: "د سیمنټ بوجۍ",
    water: "اوبه",

    // results table - weight
    concreteWeight: "د کنکریټ وزن",
    cementWeight: "د سیمنټ وزن",
    sandWeight: "د شګو وزن",
    aggregateWeight: "د جغل وزن",
    steelWeight: "د فولادو وزن",
    admixtureWeight: "دadmixture وزن",

    // results table - cost
    concreteCost: "د کنکریټ بیه",
    cementCost: "د سیمنټ بیه",
    sandCost: "د شګو بیه",
    aggregateCost: "د جغل بیه",
    steelCost: "د فولادو بیه",
    formworkCost: "د فارم ورک بیه",
    perCubicMeterCost: "بیه فی متر مکعب",
    totalCost: "ټوله بیه",

    // units text
    bags: "بوجۍ",
    kg: "کیلو",
    lb: "پونډ",
    tonne: "ټنه",
    usTon: "امریکايي ټنه",
    mm: "mm",
    nos: "عدد",

    // messages
    success: "محاسبه په بریالیتوب سره ترسره شوه!",
    error: "تېروتنه! لطفاً ارزښتونه سم داخل کړئ.",
    warning: "لومړی محاسبه ترسره کړئ!",
    info: "معلومات",
    copied: "پایلې کاپي شوې!",
    saved: "محاسبه ذخیره شوه!",
    loading: "PDF چمتو کیږي... لطفاً انتظار وکړئ",
    pdfError: "د PDF په جوړولو کې تېروتنه!",
    noHistory: "هیڅ محاسبه نه ده ذخیره شوې",
    loaded: "محاسبه بار شوه!",

    // footer
    speed: "۱۰۶ KB/s",
    battery: "۱۰۰٪",

    // currency
    afghani: "افغانۍ",
    dollar: "ډالر",

    // conversion
    clickToConvertVolume: "د حجم د بدلولو لپاره کلیک وکړئ",
    clickToConvertWeight: "د وزن د بدلولو لپاره کلیک وکړئ",

    // menu
    quantity: "مقدار",
    rcc: "RCC",
    area: "ساحه",
    volume: "حجم",
    convert: "بدلول",

    // beam specific
    beamType: "د بیم ډول",
    simplySupported: "ساده تکیه",
    cantilever: "طره‌ای",
    continuous: "پرله پسې",
    bottomBars: "لاندیني بارونه",
    topBars: "پورتنۍ بارونه",
    barArrangement: "د بارونو ترتیب",
    fiveBottomFiveTop: "۵ لاندې + ۵ پورته",
    sixBottomFourTop: "۶ لاندې + ۴ پورته",
    fourBottomSixTop: "۴ لاندې + ۶ پورته",
    sevenBottomThreeTop: "۷ لاندې + ۳ پورته",
    threeBottomSevenTop: "۳ لاندې + ۷ پورته",
    eightBottomTwoTop: "۸ لاندې + ۲ پورته",
    twoBottomEightTop: "۲ لاندې + ۸ پورته",

    // distribution
    d1Distribution: "د d1 بار توزیع",
    d2Distribution: "د d2 بار توزیع",
  },

  // ========== زبان انگلیسی ==========
  eng: {
    // header
    appTitle: "RCC 10Bar Beam with d2 Calculator",
    appSubtitle:
      "Complete calculation for concrete beam with 10 main bars (two different diameters) and stirrups",

    // units
    meter: "m",
    centimeter: "cm",
    millimeter: "mm",
    foot: "ft",

    // sections
    beamDimensions: "Beam Dimensions",
    concreteMix: "Concrete Mix Ratio",
    steelDetails: "Steel Details",
    prices: "Prices (Optional)",
    results: "Results",
    history: "Calculation History",

    // labels
    sideA: "Width (a)",
    sideB: "Height (b)",
    length: "Beam Length",
    cement: "Cement",
    sand: "Sand",
    aggregate: "Aggregate",
    quantity: "Quantity",
    dryVolume: "Dry Volume",
    cementBagWeight: "Cement Bag Weight",
    waterCementRatio: "Water Cement Ratio",
    admixturePercent: "Admixture Percent",
    mainBarDia1: "Main Bar Diameter d1",
    mainBarDia2: "Main Bar Diameter d2",
    stirrupDia: "Stirrup Diameter (R)",
    stirrupSpacing: "Stirrup Spacing (S1)",
    overlap: "Overlap",
    cover: "Concrete Cover",

    // buttons
    print: "Print",
    pdf: "PDF",
    calculate: "Calculate",
    share: "Share",
    save: "Save",
    history: "History",

    // grades
    m15: "M15 (1:2:4)",
    m20: "M20 (1:1.5:3)",
    m25: "M25 (1:1:2)",
    m30: "M30 (1:0.75:1.5)",
    custom: "Custom",

    // steel results
    steelVolume: "Steel Volume",
    mainBar1CutLength: "d1 Bar Cut Length",
    mainBar2CutLength: "d2 Bar Cut Length",
    mainBar1Nos: "Number of d1 Bars",
    mainBar2Nos: "Number of d2 Bars",
    mainBar1Weight: "d1 Bar Weight",
    mainBar2Weight: "d2 Bar Weight",
    stirrupCutLength: "Stirrup Cut Length",
    stirrupNos: "Number of Stirrups",
    stirrupWeight: "Stirrup Weight",
    totalSteelWeight: "Total Steel Weight",
    totalSteelCost: "Total Steel Cost",

    // results table - volume
    volume: "Volume",
    dryVolume: "Dry Volume",
    cementVolume: "Cement",
    sandVolume: "Sand",
    aggregateVolume: "Aggregate",
    formWork: "Formwork",
    cementBags: "Cement Bags",
    water: "Water",

    // results table - weight
    concreteWeight: "Concrete Weight",
    cementWeight: "Cement Weight",
    sandWeight: "Sand Weight",
    aggregateWeight: "Aggregate Weight",
    steelWeight: "Steel Weight",
    admixtureWeight: "Admixture Weight",

    // results table - cost
    concreteCost: "Concrete Cost",
    cementCost: "Cement Cost",
    sandCost: "Sand Cost",
    aggregateCost: "Aggregate Cost",
    steelCost: "Steel Cost",
    formworkCost: "Formwork Cost",
    perCubicMeterCost: "Per Cubic Meter Cost",
    totalCost: "Total Cost",

    // units text
    bags: "bags",
    kg: "kg",
    lb: "lb",
    tonne: "tonne",
    usTon: "US ton",
    mm: "mm",
    nos: "nos",

    // messages
    success: "Calculation successful!",
    error: "Error! Please enter valid values.",
    warning: "Please calculate first!",
    info: "Information",
    copied: "Results copied to clipboard!",
    saved: "Calculation saved!",
    loading: "Generating PDF... Please wait",
    pdfError: "Error generating PDF!",
    noHistory: "No saved calculations",
    loaded: "Calculation loaded!",

    // footer
    speed: "106 KB/s",
    battery: "100%",

    // currency
    afghani: "AFN",
    dollar: "USD",

    // conversion
    clickToConvertVolume: "Click to convert volume",
    clickToConvertWeight: "Click to convert weight",

    // menu
    quantity: "Quantity",
    rcc: "RCC",
    area: "Area",
    volume: "Volume",
    convert: "Convert",

    // beam specific
    beamType: "Beam Type",
    simplySupported: "Simply Supported",
    cantilever: "Cantilever",
    continuous: "Continuous",
    bottomBars: "Bottom Bars",
    topBars: "Top Bars",
    barArrangement: "Bar Arrangement",
    fiveBottomFiveTop: "5 bottom + 5 top",
    sixBottomFourTop: "6 bottom + 4 top",
    fourBottomSixTop: "4 bottom + 6 top",
    sevenBottomThreeTop: "7 bottom + 3 top",
    threeBottomSevenTop: "3 bottom + 7 top",
    eightBottomTwoTop: "8 bottom + 2 top",
    twoBottomEightTop: "2 bottom + 8 top",

    // distribution
    d1Distribution: "d1 Distribution",
    d2Distribution: "d2 Distribution",
  },
};

// زبان پیش‌فرض
let currentRcc10barbeamD2Language = "prs"; // prs, pus, eng

// تابع تغییر زبان
function changeRcc10barbeamD2Language(lang) {
  if (!rcc10barbeamD2Languages[lang]) {
    console.error("Language not supported:", lang);
    return;
  }

  currentRcc10barbeamD2Language = lang;
  const trans = rcc10barbeamD2Languages[lang];

  // به‌روزرسانی تمام متن‌های صفحه
  updateRcc10barbeamD2TextContent(trans);

  // ذخیره در localStorage
  localStorage.setItem("preferredRcc10barbeamD2Language", lang);

  // نمایش پیام
  showRcc10barbeamD2Alert(trans.success, "success");
}

// تابع به‌روزرسانی متن‌ها
function updateRcc10barbeamD2TextContent(trans) {
  // header
  setRcc10barbeamD2Text("appTitle", trans.appTitle);
  setRcc10barbeamD2Text("appSubtitle", trans.appSubtitle);

  // menu
  setRcc10barbeamD2Text("menuQuantity", trans.quantity);
  setRcc10barbeamD2Text("menuRcc", trans.rcc);
  setRcc10barbeamD2Text("menuArea", trans.area);
  setRcc10barbeamD2Text("menuVolume", trans.volume);
  setRcc10barbeamD2Text("menuConvert", trans.convert);

  // sections
  setRcc10barbeamD2Text("beamDimensionsTitle", trans.beamDimensions);
  setRcc10barbeamD2Text("concreteMixTitle", trans.concreteMix);
  setRcc10barbeamD2Text("steelDetailsTitle", trans.steelDetails);
  setRcc10barbeamD2Text("pricesTitle", trans.prices);

  // labels
  setRcc10barbeamD2Text("sideALabel", trans.sideA);
  setRcc10barbeamD2Text("sideBLabel", trans.sideB);
  setRcc10barbeamD2Text("lengthLabel", trans.length);
  setRcc10barbeamD2Text("cementLabel", trans.cement);
  setRcc10barbeamD2Text("sandLabel", trans.sand);
  setRcc10barbeamD2Text("aggregateLabel", trans.aggregate);
  setRcc10barbeamD2Text("quantityLabel", trans.quantity);
  setRcc10barbeamD2Text("dryVolumeLabel", trans.dryVolume);
  setRcc10barbeamD2Text("cementBagWeightLabel", trans.cementBagWeight);
  setRcc10barbeamD2Text("waterCementLabel", trans.waterCementRatio);
  setRcc10barbeamD2Text("admixtureLabel", trans.admixturePercent);
  setRcc10barbeamD2Text("mainBarDia1Label", trans.mainBarDia1);
  setRcc10barbeamD2Text("mainBarDia2Label", trans.mainBarDia2);
  setRcc10barbeamD2Text("stirrupDiaLabel", trans.stirrupDia);
  setRcc10barbeamD2Text("stirrupSpacingLabel", trans.stirrupSpacing);
  setRcc10barbeamD2Text("overlapLabel", trans.overlap);
  setRcc10barbeamD2Text("coverLabel", trans.cover);
  setRcc10barbeamD2Text("lengthUnitLabel", trans.lengthUnit || trans.meter);
  setRcc10barbeamD2Text("gradeLabel", trans.grade);
  setRcc10barbeamD2Text("beamTypeLabel", trans.beamType);
  setRcc10barbeamD2Text("barArrangementLabel", trans.barArrangement);
  setRcc10barbeamD2Text("d1DistributionLabel", trans.d1Distribution);
  setRcc10barbeamD2Text("d2DistributionLabel", trans.d2Distribution);

  // buttons
  setRcc10barbeamD2Text("printBtn", trans.print);
  setRcc10barbeamD2Text("pdfBtn", trans.pdf);
  setRcc10barbeamD2Text("calculateBtn", trans.calculate);
  setRcc10barbeamD2Text("shareBtn", trans.share);
  setRcc10barbeamD2Text("saveBtn", trans.save);
  setRcc10barbeamD2Text("historyBtn", trans.history);

  // results tables headers
  setRcc10barbeamD2Text("materialTh", trans.material || "Material");
  setRcc10barbeamD2Text("quantityTh", trans.quantity);
  setRcc10barbeamD2Text("unitTh", trans.unit || "Unit");
  setRcc10barbeamD2Text("weightTh", trans.weight);
  setRcc10barbeamD2Text("costTh", trans.cost);

  // steel results
  setRcc10barbeamD2Text("steelVolumeText", trans.steelVolume);
  setRcc10barbeamD2Text("mainBar1CutLengthText", trans.mainBar1CutLength);
  setRcc10barbeamD2Text("mainBar2CutLengthText", trans.mainBar2CutLength);
  setRcc10barbeamD2Text("mainBar1NosText", trans.mainBar1Nos);
  setRcc10barbeamD2Text("mainBar2NosText", trans.mainBar2Nos);
  setRcc10barbeamD2Text("mainBar1WeightText", trans.mainBar1Weight);
  setRcc10barbeamD2Text("mainBar2WeightText", trans.mainBar2Weight);
  setRcc10barbeamD2Text("stirrupCutLengthText", trans.stirrupCutLength);
  setRcc10barbeamD2Text("stirrupNosText", trans.stirrupNos);
  setRcc10barbeamD2Text("stirrupWeightText", trans.stirrupWeight);
  setRcc10barbeamD2Text("totalSteelWeightText", trans.totalSteelWeight);
  setRcc10barbeamD2Text("totalSteelCostText", trans.totalSteelCost);

  // volume table
  setRcc10barbeamD2Text("volumeText", trans.volume);
  setRcc10barbeamD2Text("dryVolumeText", trans.dryVolume);
  setRcc10barbeamD2Text("cementVolumeText", trans.cementVolume);
  setRcc10barbeamD2Text("sandVolumeText", trans.sandVolume);
  setRcc10barbeamD2Text("aggregateVolumeText", trans.aggregateVolume);
  setRcc10barbeamD2Text("formworkText", trans.formWork);
  setRcc10barbeamD2Text("cementBagsText", trans.cementBags);
  setRcc10barbeamD2Text("waterText", trans.water);

  // weight table
  setRcc10barbeamD2Text("concreteWeightText", trans.concreteWeight);
  setRcc10barbeamD2Text("cementWeightText", trans.cementWeight);
  setRcc10barbeamD2Text("sandWeightText", trans.sandWeight);
  setRcc10barbeamD2Text("aggregateWeightText", trans.aggregateWeight);
  setRcc10barbeamD2Text("steelWeightText", trans.steelWeight);
  setRcc10barbeamD2Text("admixtureWeightText", trans.admixtureWeight);

  // cost table
  setRcc10barbeamD2Text("concreteCostText", trans.concreteCost);
  setRcc10barbeamD2Text("cementCostText", trans.cementCost);
  setRcc10barbeamD2Text("sandCostText", trans.sandCost);
  setRcc10barbeamD2Text("aggregateCostText", trans.aggregateCost);
  setRcc10barbeamD2Text("steelCostText", trans.steelCost);
  setRcc10barbeamD2Text("formworkCostText", trans.formworkCost);
  setRcc10barbeamD2Text("perM3CostText", trans.perCubicMeterCost);
  setRcc10barbeamD2Text("totalCostText", trans.totalCost);

  // footer
  setRcc10barbeamD2Text("speedText", trans.speed);
  setRcc10barbeamD2Text("batteryText", trans.battery);

  // conversion
  setRcc10barbeamD2Text("clickToConvertVolume", trans.clickToConvertVolume);
  setRcc10barbeamD2Text("clickToConvertWeight", trans.clickToConvertWeight);

  // grade options
  const gradeSelect = document.getElementById("concreteGrade");
  if (gradeSelect) {
    const options = gradeSelect.options;
    if (options.length >= 4) {
      options[0].text = trans.m15;
      options[1].text = trans.m20;
      options[2].text = trans.m25;
      options[3].text = trans.m30;
      if (options.length >= 5) {
        options[4].text = trans.custom;
      }
    }
  }

  // beam type options
  const beamTypeSelect = document.getElementById("beamType");
  if (beamTypeSelect) {
    const options = beamTypeSelect.options;
    if (options.length >= 3) {
      options[0].text = trans.simplySupported;
      options[1].text = trans.cantilever;
      options[2].text = trans.continuous;
    }
  }

  // bar arrangement options
  const barArrangementSelect = document.getElementById("barArrangement");
  if (barArrangementSelect) {
    const options = barArrangementSelect.options;
    if (options.length >= 7) {
      options[0].text = trans.fiveBottomFiveTop;
      options[1].text = trans.sixBottomFourTop;
      options[2].text = trans.fourBottomSixTop;
      options[3].text = trans.sevenBottomThreeTop;
      options[4].text = trans.threeBottomSevenTop;
      options[5].text = trans.eightBottomTwoTop;
      options[6].text = trans.twoBottomEightTop;
    }
  }

  // chart
  if (window.rcc10barbeamD2Chart) {
    rcc10barbeamD2Chart.options.plugins.title.text = trans.chartTitle;
    rcc10barbeamD2Chart.data.labels = [
      trans.cement,
      trans.sand,
      trans.aggregate,
      trans.steel,
      trans.formworkCost,
    ];
    rcc10barbeamD2Chart.update();
  }
}

// تابع کمکی برای تنظیم متن
function setRcc10barbeamD2Text(elementId, text) {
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

// بارگذاری زبان ذخیره شده
function loadRcc10barbeamD2SavedLanguage() {
  const savedLang = localStorage.getItem("preferredRcc10barbeamD2Language");
  if (savedLang && rcc10barbeamD2Languages[savedLang]) {
    changeRcc10barbeamD2Language(savedLang);

    // تنظیم select
    const langSelect = document.getElementById("rcc10barbeamD2LanguageSelect");
    if (langSelect) {
      langSelect.value = savedLang;
    }
  }
}

// اجرا بعد از بارگذاری صفحه
document.addEventListener("DOMContentLoaded", function () {
  loadRcc10barbeamD2SavedLanguage();
});
