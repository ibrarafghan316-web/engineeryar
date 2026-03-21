// فایل زبان‌های چندگانه برای محاسبۀ بیم ۶ سیخ (RCC 6Bar Beam)
const rcc6barbeamLanguages = {
  // ========== زبان دری (افغانستان) ==========
  prs: {
    // header
    appTitle: "محاسبۀ بیم ۶ سیخ RCC",
    appSubtitle:
      "محاسبۀ کامل بیم کانکریتی با ۶ سیخ اصلی (دو قطر مختلف) و خاموت",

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
    threeBottomThreeTop: "۳ پایین + ۳ بالا",
    fourBottomTwoTop: "۴ پایین + ۲ بالا",
    twoBottomFourTop: "۲ پایین + ۴ بالا",
  },

  // ========== زبان پشتو ==========
  pus: {
    // header
    appTitle: "د RCC ۶ بار بیم محاسبه",
    appSubtitle:
      "د ۶ اصلي بارونو (دوه مختلف قطرونه) او خاموت سره د بیم بشپړه محاسبه",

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
    threeBottomThreeTop: "۳ لاندې + ۳ پورته",
    fourBottomTwoTop: "۴ لاندې + ۲ پورته",
    twoBottomFourTop: "۲ لاندې + ۴ پورته",
  },

  // ========== زبان انگلیسی ==========
  eng: {
    // header
    appTitle: "RCC 6Bar Beam Calculator",
    appSubtitle:
      "Complete calculation for concrete beam with 6 main bars (two different diameters) and stirrups",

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
    threeBottomThreeTop: "3 bottom + 3 top",
    fourBottomTwoTop: "4 bottom + 2 top",
    twoBottomFourTop: "2 bottom + 4 top",
  },
};

// زبان پیش‌فرض
let currentRcc6barbeamLanguage = "prs"; // prs, pus, eng

// تابع تغییر زبان
function changeRcc6barbeamLanguage(lang) {
  if (!rcc6barbeamLanguages[lang]) {
    console.error("Language not supported:", lang);
    return;
  }

  currentRcc6barbeamLanguage = lang;
  const trans = rcc6barbeamLanguages[lang];

  // به‌روزرسانی تمام متن‌های صفحه
  updateRcc6barbeamTextContent(trans);

  // ذخیره در localStorage
  localStorage.setItem("preferredRcc6barbeamLanguage", lang);

  // نمایش پیام
  showRcc6barbeamAlert(trans.success, "success");
}

// تابع به‌روزرسانی متن‌ها
function updateRcc6barbeamTextContent(trans) {
  // header
  setRcc6barbeamText("appTitle", trans.appTitle);
  setRcc6barbeamText("appSubtitle", trans.appSubtitle);

  // menu
  setRcc6barbeamText("menuQuantity", trans.quantity);
  setRcc6barbeamText("menuRcc", trans.rcc);
  setRcc6barbeamText("menuArea", trans.area);
  setRcc6barbeamText("menuVolume", trans.volume);
  setRcc6barbeamText("menuConvert", trans.convert);

  // sections
  setRcc6barbeamText("beamDimensionsTitle", trans.beamDimensions);
  setRcc6barbeamText("concreteMixTitle", trans.concreteMix);
  setRcc6barbeamText("steelDetailsTitle", trans.steelDetails);
  setRcc6barbeamText("pricesTitle", trans.prices);

  // labels
  setRcc6barbeamText("sideALabel", trans.sideA);
  setRcc6barbeamText("sideBLabel", trans.sideB);
  setRcc6barbeamText("lengthLabel", trans.length);
  setRcc6barbeamText("cementLabel", trans.cement);
  setRcc6barbeamText("sandLabel", trans.sand);
  setRcc6barbeamText("aggregateLabel", trans.aggregate);
  setRcc6barbeamText("quantityLabel", trans.quantity);
  setRcc6barbeamText("dryVolumeLabel", trans.dryVolume);
  setRcc6barbeamText("cementBagWeightLabel", trans.cementBagWeight);
  setRcc6barbeamText("waterCementLabel", trans.waterCementRatio);
  setRcc6barbeamText("admixtureLabel", trans.admixturePercent);
  setRcc6barbeamText("mainBarDia1Label", trans.mainBarDia1);
  setRcc6barbeamText("mainBarDia2Label", trans.mainBarDia2);
  setRcc6barbeamText("stirrupDiaLabel", trans.stirrupDia);
  setRcc6barbeamText("stirrupSpacingLabel", trans.stirrupSpacing);
  setRcc6barbeamText("overlapLabel", trans.overlap);
  setRcc6barbeamText("coverLabel", trans.cover);
  setRcc6barbeamText("lengthUnitLabel", trans.lengthUnit || trans.meter);
  setRcc6barbeamText("gradeLabel", trans.grade);
  setRcc6barbeamText("beamTypeLabel", trans.beamType);
  setRcc6barbeamText("barArrangementLabel", trans.barArrangement);

  // buttons
  setRcc6barbeamText("printBtn", trans.print);
  setRcc6barbeamText("pdfBtn", trans.pdf);
  setRcc6barbeamText("calculateBtn", trans.calculate);
  setRcc6barbeamText("shareBtn", trans.share);
  setRcc6barbeamText("saveBtn", trans.save);
  setRcc6barbeamText("historyBtn", trans.history);

  // results tables headers
  setRcc6barbeamText("materialTh", trans.material || "Material");
  setRcc6barbeamText("quantityTh", trans.quantity);
  setRcc6barbeamText("unitTh", trans.unit || "Unit");
  setRcc6barbeamText("weightTh", trans.weight);
  setRcc6barbeamText("costTh", trans.cost);

  // steel results
  setRcc6barbeamText("steelVolumeText", trans.steelVolume);
  setRcc6barbeamText("mainBar1CutLengthText", trans.mainBar1CutLength);
  setRcc6barbeamText("mainBar2CutLengthText", trans.mainBar2CutLength);
  setRcc6barbeamText("mainBar1NosText", trans.mainBar1Nos);
  setRcc6barbeamText("mainBar2NosText", trans.mainBar2Nos);
  setRcc6barbeamText("mainBar1WeightText", trans.mainBar1Weight);
  setRcc6barbeamText("mainBar2WeightText", trans.mainBar2Weight);
  setRcc6barbeamText("stirrupCutLengthText", trans.stirrupCutLength);
  setRcc6barbeamText("stirrupNosText", trans.stirrupNos);
  setRcc6barbeamText("stirrupWeightText", trans.stirrupWeight);
  setRcc6barbeamText("totalSteelWeightText", trans.totalSteelWeight);
  setRcc6barbeamText("totalSteelCostText", trans.totalSteelCost);

  // volume table
  setRcc6barbeamText("volumeText", trans.volume);
  setRcc6barbeamText("dryVolumeText", trans.dryVolume);
  setRcc6barbeamText("cementVolumeText", trans.cementVolume);
  setRcc6barbeamText("sandVolumeText", trans.sandVolume);
  setRcc6barbeamText("aggregateVolumeText", trans.aggregateVolume);
  setRcc6barbeamText("formworkText", trans.formWork);
  setRcc6barbeamText("cementBagsText", trans.cementBags);
  setRcc6barbeamText("waterText", trans.water);

  // weight table
  setRcc6barbeamText("concreteWeightText", trans.concreteWeight);
  setRcc6barbeamText("cementWeightText", trans.cementWeight);
  setRcc6barbeamText("sandWeightText", trans.sandWeight);
  setRcc6barbeamText("aggregateWeightText", trans.aggregateWeight);
  setRcc6barbeamText("steelWeightText", trans.steelWeight);
  setRcc6barbeamText("admixtureWeightText", trans.admixtureWeight);

  // cost table
  setRcc6barbeamText("concreteCostText", trans.concreteCost);
  setRcc6barbeamText("cementCostText", trans.cementCost);
  setRcc6barbeamText("sandCostText", trans.sandCost);
  setRcc6barbeamText("aggregateCostText", trans.aggregateCost);
  setRcc6barbeamText("steelCostText", trans.steelCost);
  setRcc6barbeamText("formworkCostText", trans.formworkCost);
  setRcc6barbeamText("perM3CostText", trans.perCubicMeterCost);
  setRcc6barbeamText("totalCostText", trans.totalCost);

  // footer
  setRcc6barbeamText("speedText", trans.speed);
  setRcc6barbeamText("batteryText", trans.battery);

  // conversion
  setRcc6barbeamText("clickToConvertVolume", trans.clickToConvertVolume);
  setRcc6barbeamText("clickToConvertWeight", trans.clickToConvertWeight);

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
    if (options.length >= 3) {
      options[0].text = trans.threeBottomThreeTop;
      options[1].text = trans.fourBottomTwoTop;
      options[2].text = trans.twoBottomFourTop;
    }
  }

  // chart
  if (window.rcc6barbeamChart) {
    rcc6barbeamChart.options.plugins.title.text = trans.chartTitle;
    rcc6barbeamChart.data.labels = [
      trans.cement,
      trans.sand,
      trans.aggregate,
      trans.steel,
      trans.formworkCost,
    ];
    rcc6barbeamChart.update();
  }
}

// تابع کمکی برای تنظیم متن
function setRcc6barbeamText(elementId, text) {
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
function loadRcc6barbeamSavedLanguage() {
  const savedLang = localStorage.getItem("preferredRcc6barbeamLanguage");
  if (savedLang && rcc6barbeamLanguages[savedLang]) {
    changeRcc6barbeamLanguage(savedLang);

    // تنظیم select
    const langSelect = document.getElementById("rcc6barbeamLanguageSelect");
    if (langSelect) {
      langSelect.value = savedLang;
    }
  }
}

// اجرا بعد از بارگذاری صفحه
document.addEventListener("DOMContentLoaded", function () {
  loadRcc6barbeamSavedLanguage();
});
