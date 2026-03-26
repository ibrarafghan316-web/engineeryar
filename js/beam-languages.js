// فایل زبان‌های چندگانه برای محاسبۀ بیم (Beam)
const beamLanguages = {
  // ========== زبان دری (افغانستان) ==========
  prs: {
    // header
    appTitle: "محاسبۀ کانکریت بیم",
    appSubtitle: "محاسبۀ مقدار کانکریت، سیمنت، ریگ، جغل و فولاد برای بیم",

    // units
    meter: "متر",
    centimeter: "سانتیمتر",
    foot: "فوت",

    // sections
    beamDimensions: "ابعاد بیم",
    concreteMixRatio: "نسبت مخلوط کانکریت",
    grade: "گریڈ",
    waterAndAdmixture: "آب وadmixture",
    prices: "قیمت‌ها (اختیاری)",
    history: "تاریخچه محاسبات",

    // labels
    length: "طول (L)",
    sideA: "عرض (a)",
    sideB: "ارتفاع (b)",
    height: "بلندی",
    cement: "سیمنت",
    sand: "ریگ",
    aggregate: "جغل",
    quantity: "تعداد بیمها",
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
    steelWeight: "فولاد (۱٪)",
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

    // beam specific
    beamType: "نوع بیم",
    simpleBeam: "بیم ساده",
    continuousBeam: "بیم پیوسته",
    cantileverBeam: "بیم طره‌ای",
  },

  // ========== زبان پشتو ==========
  pus: {
    // header
    appTitle: "د بیم کنکریټ محاسبه",
    appSubtitle: "د کنکریټ، سیمنټ، شګو، جغل او فولادو اندازه د بیم لپاره",

    // units
    meter: "متر",
    centimeter: "سانتي متر",
    foot: "فوټ",

    // sections
    beamDimensions: "د بیم اندازه‌ګانې",
    concreteMixRatio: "د کنکریټ مخلوط نسبت",
    grade: "ګریډ",
    waterAndAdmixture: "اوبه اوadmixture",
    prices: "بیې (اختیاري)",
    history: "پخوانۍ محاسبې",

    // labels
    length: "اوږدوالی (L)",
    sideA: "پلنوالی (a)",
    sideB: "لوړوالی (b)",
    height: "لوړوالی",
    cement: "سیمنټ",
    sand: "شګه",
    aggregate: "جغل",
    quantity: "د بیمونو شمېر",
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
    steelWeight: "فولاد (۱٪)",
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

    // beam specific
    beamType: "د بیم ډول",
    simpleBeam: "ساده بیم",
    continuousBeam: "پرله پسې بیم",
    cantileverBeam: "طره‌ای بیم",
  },

  // ========== زبان انگلیسی ==========
  eng: {
    // header
    appTitle: "Beam Concrete Calculator",
    appSubtitle:
      "Calculate concrete, cement, sand, aggregate and steel for beam",

    // units
    meter: "m",
    centimeter: "cm",
    foot: "ft",

    // sections
    beamDimensions: "Beam Dimensions",
    concreteMixRatio: "Concrete Mix Ratio",
    grade: "Grade",
    waterAndAdmixture: "Water & Admixture",
    prices: "Prices (Optional)",
    history: "Calculation History",

    // labels
    length: "Length (L)",
    sideA: "Width (a)",
    sideB: "Height (b)",
    height: "Height",
    cement: "Cement",
    sand: "Sand",
    aggregate: "Aggregate",
    quantity: "Number of Beams",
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
    steelWeight: "Steel (1%)",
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

    // beam specific
    beamType: "Beam Type",
    simpleBeam: "Simple Beam",
    continuousBeam: "Continuous Beam",
    cantileverBeam: "Cantilever Beam",
  },
};

// زبان پیش‌فرض
let currentBeamLanguage = "prs"; // prs, pus, eng

// تابع تغییر زبان
function changeBeamLanguage(lang) {
  if (!beamLanguages[lang]) {
    console.error("Language not supported:", lang);
    return;
  }

  currentBeamLanguage = lang;
  const trans = beamLanguages[lang];

  // به‌روزرسانی تمام متن‌های صفحه
  updateBeamTextContent(trans);

  // ذخیره در localStorage
  localStorage.setItem("preferredBeamLanguage", lang);

  // نمایش پیام
  showBeamAlert(trans.success, "success");
}

// تابع به‌روزرسانی متن‌ها
function updateBeamTextContent(trans) {
  // header
  setBeamText("appTitle", trans.appTitle);
  setBeamText("appSubtitle", trans.appSubtitle);

  // menu
  setBeamText("menuQuantity", trans.quantity);
  setBeamText("menuRcc", trans.rcc);
  setBeamText("menuArea", trans.area);
  setBeamText("menuVolume", trans.volume);
  setBeamText("menuConvert", trans.convert);

  // sections
  setBeamText("beamDimensionsTitle", trans.beamDimensions);
  setBeamText("concreteMixTitle", trans.concreteMixRatio);
  setBeamText("waterTitle", trans.waterAndAdmixture);
  setBeamText("pricesTitle", trans.prices);

  // labels
  setBeamText("lengthLabel", trans.length);
  setBeamText("sideALabel", trans.sideA);
  setBeamText("sideBLabel", trans.sideB);
  setBeamText("cementLabel", trans.cement);
  setBeamText("sandLabel", trans.sand);
  setBeamText("aggregateLabel", trans.aggregate);
  setBeamText("quantityLabel", trans.quantity);
  setBeamText("dryVolumeLabel", trans.dryVolume);
  setBeamText("cementBagWeightLabel", trans.cementBagWeight);
  setBeamText("waterCementLabel", trans.waterCementRatio);
  setBeamText("admixtureLabel", trans.admixturePercent);
  setBeamText("cementBagRateLabel", trans.cementBagRate);
  setBeamText("sandRateLabel", trans.sandRate);
  setBeamText("aggregateRateLabel", trans.aggregateRate);
  setBeamText("concreteRateLabel", trans.concreteRate);
  setBeamText("steelRateLabel", trans.steelRate);
  setBeamText("formworkRateLabel", trans.formworkRate);
  setBeamText("lengthUnitLabel", trans.lengthUnit || trans.meter);
  setBeamText("gradeLabel", trans.grade);
  setBeamText("beamTypeLabel", trans.beamType);

  // buttons
  setBeamText("printBtn", trans.print);
  setBeamText("pdfBtn", trans.pdf);
  setBeamText("calculateBtn", trans.calculate);
  setBeamText("shareBtn", trans.share);
  setBeamText("saveBtn", trans.save);
  setBeamText("historyBtn", trans.history);

  // results tables headers
  setBeamText("materialTh", trans.material || "Material");
  setBeamText("quantityTh", trans.quantity);
  setBeamText("unitTh", trans.unit || "Unit");
  setBeamText("weightTh", trans.weight);
  setBeamText("costTh", trans.cost);

  // volume table
  setBeamText("volumeText", trans.volume);
  setBeamText("dryVolumeText", trans.dryVolume);
  setBeamText("cementVolumeText", trans.cementVolume);
  setBeamText("sandVolumeText", trans.sandVolume);
  setBeamText("aggregateVolumeText", trans.aggregateVolume);
  setBeamText("cementBagsText", trans.cementBags);
  setBeamText("waterText", trans.water);
  setBeamText("formworkText", trans.formwork);

  // weight table
  setBeamText("concreteWeightText", trans.concreteWeight);
  setBeamText("cementWeightText", trans.cementWeight);
  setBeamText("sandWeightText", trans.sandWeight);
  setBeamText("aggregateWeightText", trans.aggregateWeight);
  setBeamText("steelWeightText", trans.steelWeight);
  setBeamText("admixtureWeightText", trans.admixtureWeight);

  // cost table
  setBeamText("concreteCostText", trans.concreteCost);
  setBeamText("cementCostText", trans.cementCost);
  setBeamText("sandCostText", trans.sandCost);
  setBeamText("aggregateCostText", trans.aggregateCost);
  setBeamText("steelCostText", trans.steelCost);
  setBeamText("formworkCostText", trans.formworkCost);
  setBeamText("perM3CostText", trans.perCubicMeterCost);
  setBeamText("totalCostText", trans.totalCost);

  // footer
  setBeamText("speedText", trans.speed);
  setBeamText("batteryText", trans.battery);

  // conversion
  setBeamText("clickToConvertVolume", trans.clickToConvertVolume);
  setBeamText("clickToConvertWeight", trans.clickToConvertWeight);

  // beam type options
  const beamTypeSelect = document.getElementById("beamType");
  if (beamTypeSelect) {
    const options = beamTypeSelect.options;
    if (options.length >= 3) {
      options[0].text = trans.simpleBeam;
      options[1].text = trans.continuousBeam;
      options[2].text = trans.cantileverBeam;
    }
  }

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

  // chart
  if (window.beamChart) {
    beamChart.options.plugins.title.text = trans.chartTitle;
    beamChart.data.labels = [
      trans.cement,
      trans.sand,
      trans.aggregate,
      trans.steelCost || "Steel",
      trans.formworkCost || "Formwork",
    ];
    beamChart.update();
  }
}

// تابع کمکی برای تنظیم متن
function setBeamText(elementId, text) {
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
function loadBeamSavedLanguage() {
  const savedLang = localStorage.getItem("preferredBeamLanguage");
  if (savedLang && beamLanguages[savedLang]) {
    changeBeamLanguage(savedLang);

    // تنظیم select
    const langSelect = document.getElementById("beamLanguageSelect");
    if (langSelect) {
      langSelect.value = savedLang;
    }
  }
}

// اجرا بعد از بارگذاری صفحه
document.addEventListener("DOMContentLoaded", function () {
  loadBeamSavedLanguage();
});
