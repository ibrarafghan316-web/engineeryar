// فایل زبان‌های چندگانه برای محاسبۀ تهداب نواری (Strip Foundation)
const stripFoundationLanguages = {
  // ========== زبان دری (افغانستان) ==========
  prs: {
    // header
    appTitle: "محاسبۀ کانکریت تهداب نواری",
    appSubtitle:
      "محاسبۀ مقدار کانکریت، سیمنت، ریگ، جغل و فولاد برای تهداب نواری",

    // units
    meter: "متر",
    centimeter: "سانتیمتر",
    foot: "فوت",

    // sections
    foundationDimensions: "ابعاد تهداب نواری",
    concreteMixRatio: "نسبت مخلوط کانکریت",
    grade: "گریڈ",
    waterAndAdmixture: "آب وadmixture",
    prices: "قیمت‌ها (اختیاری)",
    history: "تاریخچه محاسبات",

    // labels
    length: "طول (L)",
    width: "عرض (w)",
    depth: "عمق (d)",
    thickness: "ضخامت (T)",
    height: "ارتفاع",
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
    foundationType: "نوع تهداب نواری",
    stripFooting: "تهداب نواری",
    continuousFooting: "تهداب پیوسته",

    // additional
    crossSectionArea: "مساحت مقطع",
    perimeter: "محیط",
    stripShape: "شکل نوار",
  },

  // ========== زبان پشتو ==========
  pus: {
    // header
    appTitle: "د نواري تهداب کنکریټ محاسبه",
    appSubtitle:
      "د کنکریټ، سیمنټ، شګو، جغل او فولادو اندازه د نواري تهداب لپاره",

    // units
    meter: "متر",
    centimeter: "سانتي متر",
    foot: "فوټ",

    // sections
    foundationDimensions: "د نواري تهداب اندازه‌ګانې",
    concreteMixRatio: "د کنکریټ مخلوط نسبت",
    grade: "ګریډ",
    waterAndAdmixture: "اوبه اوadmixture",
    prices: "بیې (اختیاري)",
    history: "پخوانۍ محاسبې",

    // labels
    length: "اوږدوالی (L)",
    width: "پلنوالی (w)",
    depth: "ژوروالی (d)",
    thickness: "ضخامت (T)",
    height: "لوړوالی",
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
    foundationType: "د نواري تهداب ډول",
    stripFooting: "نواري تهداب",
    continuousFooting: "پرله پسې تهداب",

    // additional
    crossSectionArea: "د مقطع ساحه",
    perimeter: "محیط",
    stripShape: "د نوار شکل",
  },

  // ========== زبان انگلیسی ==========
  eng: {
    // header
    appTitle: "Strip Foundation Concrete Calculator",
    appSubtitle:
      "Calculate concrete, cement, sand, aggregate and steel for strip foundation",

    // units
    meter: "m",
    centimeter: "cm",
    foot: "ft",

    // sections
    foundationDimensions: "Strip Foundation Dimensions",
    concreteMixRatio: "Concrete Mix Ratio",
    grade: "Grade",
    waterAndAdmixture: "Water & Admixture",
    prices: "Prices (Optional)",
    history: "Calculation History",

    // labels
    length: "Length (L)",
    width: "Width (w)",
    depth: "Depth (d)",
    thickness: "Thickness (T)",
    height: "Height",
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
    foundationType: "Strip Foundation Type",
    stripFooting: "Strip Footing",
    continuousFooting: "Continuous Footing",

    // additional
    crossSectionArea: "Cross Section Area",
    perimeter: "Perimeter",
    stripShape: "Strip Shape",
  },
};

// زبان پیش‌فرض
let currentStripFoundationLanguage = "prs"; // prs, pus, eng

// تابع تغییر زبان
function changeStripFoundationLanguage(lang) {
  if (!stripFoundationLanguages[lang]) {
    console.error("Language not supported:", lang);
    return;
  }

  currentStripFoundationLanguage = lang;
  const trans = stripFoundationLanguages[lang];

  // به‌روزرسانی تمام متن‌های صفحه
  updateStripFoundationTextContent(trans);

  // ذخیره در localStorage
  localStorage.setItem("preferredStripFoundationLanguage", lang);

  // نمایش پیام
  showStripFoundationAlert(trans.success, "success");
}

// تابع به‌روزرسانی متن‌ها
function updateStripFoundationTextContent(trans) {
  // header
  setStripFoundationText("appTitle", trans.appTitle);
  setStripFoundationText("appSubtitle", trans.appSubtitle);

  // menu
  setStripFoundationText("menuQuantity", trans.quantity);
  setStripFoundationText("menuRcc", trans.rcc);
  setStripFoundationText("menuArea", trans.area);
  setStripFoundationText("menuVolume", trans.volume);
  setStripFoundationText("menuConvert", trans.convert);

  // sections
  setStripFoundationText(
    "foundationDimensionsTitle",
    trans.foundationDimensions,
  );
  setStripFoundationText("concreteMixTitle", trans.concreteMixRatio);
  setStripFoundationText("waterTitle", trans.waterAndAdmixture);
  setStripFoundationText("pricesTitle", trans.prices);

  // labels
  setStripFoundationText("lengthLabel", trans.length);
  setStripFoundationText("widthLabel", trans.width);
  setStripFoundationText("depthLabel", trans.depth);
  setStripFoundationText("thicknessLabel", trans.thickness);
  setStripFoundationText("cementLabel", trans.cement);
  setStripFoundationText("sandLabel", trans.sand);
  setStripFoundationText("aggregateLabel", trans.aggregate);
  setStripFoundationText("quantityLabel", trans.quantity);
  setStripFoundationText("dryVolumeLabel", trans.dryVolume);
  setStripFoundationText("cementBagWeightLabel", trans.cementBagWeight);
  setStripFoundationText("waterCementLabel", trans.waterCementRatio);
  setStripFoundationText("admixtureLabel", trans.admixturePercent);
  setStripFoundationText("cementBagRateLabel", trans.cementBagRate);
  setStripFoundationText("sandRateLabel", trans.sandRate);
  setStripFoundationText("aggregateRateLabel", trans.aggregateRate);
  setStripFoundationText("concreteRateLabel", trans.concreteRate);
  setStripFoundationText("steelRateLabel", trans.steelRate);
  setStripFoundationText("formworkRateLabel", trans.formworkRate);
  setStripFoundationText("steelRatioLabel", trans.steelRatio);
  setStripFoundationText("lengthUnitLabel", trans.lengthUnit || trans.meter);
  setStripFoundationText("gradeLabel", trans.grade);
  setStripFoundationText("foundationTypeLabel", trans.foundationType);
  setStripFoundationText("excavationFactorLabel", trans.excavationFactor);
  setStripFoundationText("stripShapeLabel", trans.stripShape);

  // buttons
  setStripFoundationText("printBtn", trans.print);
  setStripFoundationText("pdfBtn", trans.pdf);
  setStripFoundationText("calculateBtn", trans.calculate);
  setStripFoundationText("shareBtn", trans.share);
  setStripFoundationText("saveBtn", trans.save);
  setStripFoundationText("historyBtn", trans.history);

  // results tables headers
  setStripFoundationText("materialTh", trans.material || "Material");
  setStripFoundationText("quantityTh", trans.quantity);
  setStripFoundationText("unitTh", trans.unit || "Unit");
  setStripFoundationText("weightTh", trans.weight);
  setStripFoundationText("costTh", trans.cost);

  // volume table
  setStripFoundationText("volumeText", trans.volume);
  setStripFoundationText("dryVolumeText", trans.dryVolume);
  setStripFoundationText("cementVolumeText", trans.cementVolume);
  setStripFoundationText("sandVolumeText", trans.sandVolume);
  setStripFoundationText("aggregateVolumeText", trans.aggregateVolume);
  setStripFoundationText("cementBagsText", trans.cementBags);
  setStripFoundationText("waterText", trans.water);
  setStripFoundationText("formworkText", trans.formwork);
  setStripFoundationText("excavationVolumeText", trans.excavationVolume);
  setStripFoundationText("backfillVolumeText", trans.backfillVolume);

  // weight table
  setStripFoundationText("concreteWeightText", trans.concreteWeight);
  setStripFoundationText("cementWeightText", trans.cementWeight);
  setStripFoundationText("sandWeightText", trans.sandWeight);
  setStripFoundationText("aggregateWeightText", trans.aggregateWeight);
  setStripFoundationText("steelWeightText", trans.steelWeight);
  setStripFoundationText("admixtureWeightText", trans.admixtureWeight);

  // cost table
  setStripFoundationText("concreteCostText", trans.concreteCost);
  setStripFoundationText("cementCostText", trans.cementCost);
  setStripFoundationText("sandCostText", trans.sandCost);
  setStripFoundationText("aggregateCostText", trans.aggregateCost);
  setStripFoundationText("steelCostText", trans.steelCost);
  setStripFoundationText("formworkCostText", trans.formworkCost);
  setStripFoundationText("perM3CostText", trans.perCubicMeterCost);
  setStripFoundationText("totalCostText", trans.totalCost);

  // additional info
  setStripFoundationText("crossSectionAreaText", trans.crossSectionArea);
  setStripFoundationText("perimeterText", trans.perimeter);

  // footer
  setStripFoundationText("speedText", trans.speed);
  setStripFoundationText("batteryText", trans.battery);

  // conversion
  setStripFoundationText("clickToConvertVolume", trans.clickToConvertVolume);
  setStripFoundationText("clickToConvertWeight", trans.clickToConvertWeight);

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
    if (options.length >= 2) {
      options[0].text = trans.stripFooting;
      options[1].text = trans.continuousFooting;
    }
  }

  // chart
  if (window.stripFoundationChart) {
    stripFoundationChart.options.plugins.title.text = trans.chartTitle;
    stripFoundationChart.data.labels = [
      trans.cement,
      trans.sand,
      trans.aggregate,
      trans.steelCost || "Steel",
      trans.formworkCost || "Formwork",
    ];
    stripFoundationChart.update();
  }
}

// تابع کمکی برای تنظیم متن
function setStripFoundationText(elementId, text) {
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
function loadStripFoundationSavedLanguage() {
  const savedLang = localStorage.getItem("preferredStripFoundationLanguage");
  if (savedLang && stripFoundationLanguages[savedLang]) {
    changeStripFoundationLanguage(savedLang);

    // تنظیم select
    const langSelect = document.getElementById("stripFoundationLanguageSelect");
    if (langSelect) {
      langSelect.value = savedLang;
    }
  }
}

// اجرا بعد از بارگذاری صفحه
document.addEventListener("DOMContentLoaded", function () {
  loadStripFoundationSavedLanguage();
});
