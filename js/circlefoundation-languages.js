// فایل زبان‌های چندگانه برای محاسبۀ تهداب مدور (Circle Foundation)
const circleFoundationLanguages = {
  // ========== زبان دری (افغانستان) ==========
  prs: {
    // header
    appTitle: "محاسبۀ کانکریت تهداب مدور",
    appSubtitle:
      "محاسبۀ مقدار کانکریت، سیمنت، ریگ، جغل و فولاد برای تهداب مدور (دایره‌ای)",

    // units
    meter: "متر",
    centimeter: "سانتیمتر",
    foot: "فوت",

    // sections
    foundationDimensions: "ابعاد تهداب مدور",
    concreteMixRatio: "نسبت مخلوط کانکریت",
    grade: "گریڈ",
    waterAndAdmixture: "آب وadmixture",
    prices: "قیمت‌ها (اختیاری)",
    history: "تاریخچه محاسبات",

    // labels
    diameter: "قطر (d)",
    radius: "شعاع (r)",
    height: "ارتفاع (H)",
    depth: "عمق",
    circumference: "محیط",
    area: "مساحت مقطع",
    cement: "سیمنت",
    sand: "ریگ",
    aggregate: "جغل",
    quantity: "تعداد",
    dryVolume: "حجم خشک",
    cementBagWeight: "وزن بوری سیمنت",
    waterCementRatio: "نسبت آب به سیمنت",
    admixturePercent: "فیصدیadmixture",
    cementBagRate: "قیمت فی بوری",
    sandRate: "قیمت ریگ (فی m³)",
    aggregateRate: "قیمت جغل (فی m³)",
    concreteRate: "قیمت کانکریت (فی m³)",
    steelRate: "قیمت فولاد (فی کیلو)",
    formworkRate: "قیمت فارم ورک (فی m²)",
    steelRatio: "درصد فولاد",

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

    // results table - volume
    volume: "حجم",
    dryVolume: "حجم خشک",
    cementVolume: "سیمنت",
    sandVolume: "ریگ",
    aggregateVolume: "جغل",
    cementBags: "بوری‌های سیمنت",
    water: "آب",
    formwork: "فارم ورک",

    // results table - weight
    weight: "وزن",
    concreteWeight: "کانکریت",
    cementWeight: "سیمنت",
    sandWeight: "ریگ",
    aggregateWeight: "جغل",
    steelWeight: "فولاد",
    admixtureWeight: "اډمکچر",

    // results table - cost
    cost: "قیمت",
    concreteCost: "کانکریت",
    cementCost: "سیمنت",
    sandCost: "ریگ",
    aggregateCost: "جغل",
    steelCost: "فولاد",
    formworkCost: "فارم ورک",
    perCubicMeterCost: "قیمت فی متر مکعب",
    totalCost: "جمله قیمت",

    // excavation
    excavationVolume: "حجم خاکبرداری",
    backfillVolume: "حجم خاکریزی",
    excavationFactor: "ضریب خاکبرداری (۱۰٪ اضافه)",

    // units text
    bags: "بوری",
    kg: "کیلو",
    lb: "پونډ",
    tonne: "تن",
    usTon: "تن امریکایی",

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

    // chart
    chartTitle: "تقسیم هزینه‌ها",
    concrete: "کانکریت",

    // conversion
    clickToConvertVolume: "کلیک کنید برای تبدیل حجم",
    clickToConvertWeight: "کلیک کنید برای تبدیل وزن",

    // menu
    quantity: "مقدار",
    rcc: "RCC",
    area: "مساحت",
    volume: "حجم",
    convert: "تبدیل",

    // foundation specific
    foundationType: "نوع تهداب مدور",
    circularFooting: "تهداب دایره‌ای",
    circularRaft: "پی گسترده دایره‌ای",
    circularPile: "شمع دایره‌ای",

    // additional
    crossSectionArea: "مساحت مقطع",
    circumference: "محیط",
    radius: "شعاع",
    pi: "π",
  },

  // ========== زبان پشتو ==========
  pus: {
    // header
    appTitle: "د مدور تهداب کنکریټ محاسبه",
    appSubtitle:
      "د کنکریټ، سیمنټ، شګو، جغل او فولادو اندازه د مدور تهداب لپاره",

    // units
    meter: "متر",
    centimeter: "سانتي متر",
    foot: "فوټ",

    // sections
    foundationDimensions: "د مدور تهداب اندازه‌ګانې",
    concreteMixRatio: "د کنکریټ مخلوط نسبت",
    grade: "ګریډ",
    waterAndAdmixture: "اوبه اوadmixture",
    prices: "بیې (اختیاري)",
    history: "پخوانۍ محاسبې",

    // labels
    diameter: "قطر (d)",
    radius: "شعاع (r)",
    height: "لوړوالی (H)",
    depth: "ژوروالی",
    circumference: "محیط",
    area: "د مقطع ساحه",
    cement: "سیمنټ",
    sand: "شګه",
    aggregate: "جغل",
    quantity: "تعداد",
    dryVolume: "خشک حجم",
    cementBagWeight: "د سیمنټ د بوجۍ وزن",
    waterCementRatio: "د اوبو او سیمنټ تناسب",
    admixturePercent: "دadmixture فیصدي",
    cementBagRate: "د فی بوجۍ بیه",
    sandRate: "د شګو بیه (فی m³)",
    aggregateRate: "د جغل بیه (فی m³)",
    concreteRate: "د کنکریټ بیه (فی m³)",
    steelRate: "د فولادو بیه (فی کیلو)",
    formworkRate: "د فارم ورک بیه (فی m²)",
    steelRatio: "د فولادو فیصدي",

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

    // results table - volume
    volume: "حجم",
    dryVolume: "خشک حجم",
    cementVolume: "سیمنټ",
    sandVolume: "شګه",
    aggregateVolume: "جغل",
    cementBags: "د سیمنټ بوجۍ",
    water: "اوبه",
    formwork: "فارم ورک",

    // results table - weight
    weight: "وزن",
    concreteWeight: "کنکریټ",
    cementWeight: "سیمنټ",
    sandWeight: "شګه",
    aggregateWeight: "جغل",
    steelWeight: "فولاد",
    admixtureWeight: "اډمکچر",

    // results table - cost
    cost: "بیه",
    concreteCost: "کنکریټ",
    cementCost: "سیمنټ",
    sandCost: "شګه",
    aggregateCost: "جغل",
    steelCost: "فولاد",
    formworkCost: "فارم ورک",
    perCubicMeterCost: "بیه فی متر مکعب",
    totalCost: "ټوله بیه",

    // excavation
    excavationVolume: "د کیندنې حجم",
    backfillVolume: "د ډکولو حجم",
    excavationFactor: "د کیندنې ضریب (۱۰٪ اضافه)",

    // units text
    bags: "بوجۍ",
    kg: "کیلو",
    lb: "پونډ",
    tonne: "ټنه",
    usTon: "امریکايي ټنه",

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

    // chart
    chartTitle: "د لګښتونو وېش",
    concrete: "کنکریټ",

    // conversion
    clickToConvertVolume: "د حجم د بدلولو لپاره کلیک وکړئ",
    clickToConvertWeight: "د وزن د بدلولو لپاره کلیک وکړئ",

    // menu
    quantity: "مقدار",
    rcc: "RCC",
    area: "ساحه",
    volume: "حجم",
    convert: "بدلول",

    // foundation specific
    foundationType: "د مدور تهداب ډول",
    circularFooting: "مدور تهداب",
    circularRaft: "مدور پراخ تهداب",
    circularPile: "مدور سولګر",

    // additional
    crossSectionArea: "د مقطع ساحه",
    circumference: "محیط",
    radius: "شعاع",
    pi: "π",
  },

  // ========== زبان انگلیسی ==========
  eng: {
    // header
    appTitle: "Circle Foundation Concrete Calculator",
    appSubtitle:
      "Calculate concrete, cement, sand, aggregate and steel for circular foundation",

    // units
    meter: "m",
    centimeter: "cm",
    foot: "ft",

    // sections
    foundationDimensions: "Circle Foundation Dimensions",
    concreteMixRatio: "Concrete Mix Ratio",
    grade: "Grade",
    waterAndAdmixture: "Water & Admixture",
    prices: "Prices (Optional)",
    history: "Calculation History",

    // labels
    diameter: "Diameter (d)",
    radius: "Radius (r)",
    height: "Height (H)",
    depth: "Depth",
    circumference: "Circumference",
    area: "Cross Section Area",
    cement: "Cement",
    sand: "Sand",
    aggregate: "Aggregate",
    quantity: "Quantity",
    dryVolume: "Dry Volume",
    cementBagWeight: "Cement Bag Weight",
    waterCementRatio: "Water Cement Ratio",
    admixturePercent: "Admixture Percent",
    cementBagRate: "Price per Bag",
    sandRate: "Sand Rate (per m³)",
    aggregateRate: "Aggregate Rate (per m³)",
    concreteRate: "Concrete Rate (per m³)",
    steelRate: "Steel Rate (per kg)",
    formworkRate: "Formwork Rate (per m²)",
    steelRatio: "Steel Ratio",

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

    // results table - volume
    volume: "Volume",
    dryVolume: "Dry Volume",
    cementVolume: "Cement",
    sandVolume: "Sand",
    aggregateVolume: "Aggregate",
    cementBags: "Cement Bags",
    water: "Water",
    formwork: "Formwork",

    // results table - weight
    weight: "Weight",
    concreteWeight: "Concrete",
    cementWeight: "Cement",
    sandWeight: "Sand",
    aggregateWeight: "Aggregate",
    steelWeight: "Steel",
    admixtureWeight: "Admixture",

    // results table - cost
    cost: "Cost",
    concreteCost: "Concrete",
    cementCost: "Cement",
    sandCost: "Sand",
    aggregateCost: "Aggregate",
    steelCost: "Steel",
    formworkCost: "Formwork",
    perCubicMeterCost: "Per Cubic Meter Cost",
    totalCost: "Total Cost",

    // excavation
    excavationVolume: "Excavation Volume",
    backfillVolume: "Backfill Volume",
    excavationFactor: "Excavation Factor (10% extra)",

    // units text
    bags: "bags",
    kg: "kg",
    lb: "lb",
    tonne: "tonne",
    usTon: "US ton",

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

    // chart
    chartTitle: "Cost Distribution",
    concrete: "Concrete",

    // conversion
    clickToConvertVolume: "Click to convert volume",
    clickToConvertWeight: "Click to convert weight",

    // menu
    quantity: "Quantity",
    rcc: "RCC",
    area: "Area",
    volume: "Volume",
    convert: "Convert",

    // foundation specific
    foundationType: "Circle Foundation Type",
    circularFooting: "Circular Footing",
    circularRaft: "Circular Raft",
    circularPile: "Circular Pile",

    // additional
    crossSectionArea: "Cross Section Area",
    circumference: "Circumference",
    radius: "Radius",
    pi: "π",
  },
};

// زبان پیش‌فرض
let currentCircleFoundationLanguage = "prs"; // prs, pus, eng

// تابع تغییر زبان
function changeCircleFoundationLanguage(lang) {
  if (!circleFoundationLanguages[lang]) {
    console.error("Language not supported:", lang);
    return;
  }

  currentCircleFoundationLanguage = lang;
  const trans = circleFoundationLanguages[lang];

  // به‌روزرسانی تمام متن‌های صفحه
  updateCircleFoundationTextContent(trans);

  // ذخیره در localStorage
  localStorage.setItem("preferredCircleFoundationLanguage", lang);

  // نمایش پیام
  showCircleFoundationAlert(trans.success, "success");
}

// تابع به‌روزرسانی متن‌ها
function updateCircleFoundationTextContent(trans) {
  // header
  setCircleFoundationText("appTitle", trans.appTitle);
  setCircleFoundationText("appSubtitle", trans.appSubtitle);

  // menu
  setCircleFoundationText("menuQuantity", trans.quantity);
  setCircleFoundationText("menuRcc", trans.rcc);
  setCircleFoundationText("menuArea", trans.area);
  setCircleFoundationText("menuVolume", trans.volume);
  setCircleFoundationText("menuConvert", trans.convert);

  // sections
  setCircleFoundationText(
    "foundationDimensionsTitle",
    trans.foundationDimensions,
  );
  setCircleFoundationText("concreteMixTitle", trans.concreteMixRatio);
  setCircleFoundationText("waterTitle", trans.waterAndAdmixture);
  setCircleFoundationText("pricesTitle", trans.prices);

  // labels
  setCircleFoundationText("diameterLabel", trans.diameter);
  setCircleFoundationText("heightLabel", trans.height);
  setCircleFoundationText("depthLabel", trans.depth);
  setCircleFoundationText("cementLabel", trans.cement);
  setCircleFoundationText("sandLabel", trans.sand);
  setCircleFoundationText("aggregateLabel", trans.aggregate);
  setCircleFoundationText("quantityLabel", trans.quantity);
  setCircleFoundationText("dryVolumeLabel", trans.dryVolume);
  setCircleFoundationText("cementBagWeightLabel", trans.cementBagWeight);
  setCircleFoundationText("waterCementLabel", trans.waterCementRatio);
  setCircleFoundationText("admixtureLabel", trans.admixturePercent);
  setCircleFoundationText("cementBagRateLabel", trans.cementBagRate);
  setCircleFoundationText("sandRateLabel", trans.sandRate);
  setCircleFoundationText("aggregateRateLabel", trans.aggregateRate);
  setCircleFoundationText("concreteRateLabel", trans.concreteRate);
  setCircleFoundationText("steelRateLabel", trans.steelRate);
  setCircleFoundationText("formworkRateLabel", trans.formworkRate);
  setCircleFoundationText("steelRatioLabel", trans.steelRatio);
  setCircleFoundationText("lengthUnitLabel", trans.lengthUnit || trans.meter);
  setCircleFoundationText("gradeLabel", trans.grade);
  setCircleFoundationText("foundationTypeLabel", trans.foundationType);
  setCircleFoundationText("excavationFactorLabel", trans.excavationFactor);

  // buttons
  setCircleFoundationText("printBtn", trans.print);
  setCircleFoundationText("pdfBtn", trans.pdf);
  setCircleFoundationText("calculateBtn", trans.calculate);
  setCircleFoundationText("shareBtn", trans.share);
  setCircleFoundationText("saveBtn", trans.save);
  setCircleFoundationText("historyBtn", trans.history);

  // results tables headers
  setCircleFoundationText("materialTh", trans.material || "Material");
  setCircleFoundationText("quantityTh", trans.quantity);
  setCircleFoundationText("unitTh", trans.unit || "Unit");
  setCircleFoundationText("weightTh", trans.weight);
  setCircleFoundationText("costTh", trans.cost);

  // volume table
  setCircleFoundationText("volumeText", trans.volume);
  setCircleFoundationText("dryVolumeText", trans.dryVolume);
  setCircleFoundationText("cementVolumeText", trans.cementVolume);
  setCircleFoundationText("sandVolumeText", trans.sandVolume);
  setCircleFoundationText("aggregateVolumeText", trans.aggregateVolume);
  setCircleFoundationText("cementBagsText", trans.cementBags);
  setCircleFoundationText("waterText", trans.water);
  setCircleFoundationText("formworkText", trans.formwork);
  setCircleFoundationText("excavationVolumeText", trans.excavationVolume);
  setCircleFoundationText("backfillVolumeText", trans.backfillVolume);

  // weight table
  setCircleFoundationText("concreteWeightText", trans.concreteWeight);
  setCircleFoundationText("cementWeightText", trans.cementWeight);
  setCircleFoundationText("sandWeightText", trans.sandWeight);
  setCircleFoundationText("aggregateWeightText", trans.aggregateWeight);
  setCircleFoundationText("steelWeightText", trans.steelWeight);
  setCircleFoundationText("admixtureWeightText", trans.admixtureWeight);

  // cost table
  setCircleFoundationText("concreteCostText", trans.concreteCost);
  setCircleFoundationText("cementCostText", trans.cementCost);
  setCircleFoundationText("sandCostText", trans.sandCost);
  setCircleFoundationText("aggregateCostText", trans.aggregateCost);
  setCircleFoundationText("steelCostText", trans.steelCost);
  setCircleFoundationText("formworkCostText", trans.formworkCost);
  setCircleFoundationText("perM3CostText", trans.perCubicMeterCost);
  setCircleFoundationText("totalCostText", trans.totalCost);

  // additional info
  setCircleFoundationText("crossSectionAreaText", trans.crossSectionArea);
  setCircleFoundationText("circumferenceText", trans.circumference);
  setCircleFoundationText("radiusText", trans.radius);

  // footer
  setCircleFoundationText("speedText", trans.speed);
  setCircleFoundationText("batteryText", trans.battery);

  // conversion
  setCircleFoundationText("clickToConvertVolume", trans.clickToConvertVolume);
  setCircleFoundationText("clickToConvertWeight", trans.clickToConvertWeight);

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

  // foundation type options
  const foundationTypeSelect = document.getElementById("foundationType");
  if (foundationTypeSelect) {
    const options = foundationTypeSelect.options;
    if (options.length >= 3) {
      options[0].text = trans.circularFooting;
      options[1].text = trans.circularRaft;
      options[2].text = trans.circularPile;
    }
  }

  // chart
  if (window.circleFoundationChart) {
    circleFoundationChart.options.plugins.title.text = trans.chartTitle;
    circleFoundationChart.data.labels = [
      trans.cement,
      trans.sand,
      trans.aggregate,
      trans.steelCost || "Steel",
      trans.formworkCost || "Formwork",
    ];
    circleFoundationChart.update();
  }
}

// تابع کمکی برای تنظیم متن
function setCircleFoundationText(elementId, text) {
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
function loadCircleFoundationSavedLanguage() {
  const savedLang = localStorage.getItem("preferredCircleFoundationLanguage");
  if (savedLang && circleFoundationLanguages[savedLang]) {
    changeCircleFoundationLanguage(savedLang);

    // تنظیم select
    const langSelect = document.getElementById(
      "circleFoundationLanguageSelect",
    );
    if (langSelect) {
      langSelect.value = savedLang;
    }
  }
}

// اجرا بعد از بارگذاری صفحه
document.addEventListener("DOMContentLoaded", function () {
  loadCircleFoundationSavedLanguage();
});
