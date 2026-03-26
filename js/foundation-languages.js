// فایل زبان‌های چندگانه برای محاسبۀ تهداب (Foundation)
const foundationLanguages = {
  // ========== زبان دری (افغانستان) ==========
  prs: {
    // header
    appTitle: "محاسبۀ کانکریت تهداب",
    appSubtitle: "محاسبۀ مقدار کانکریت، سیمنت، ریگ، جغل و فولاد برای تهداب",

    // units
    meter: "متر",
    centimeter: "سانتیمتر",
    foot: "فوت",

    // sections
    foundationDimensions: "ابعاد تهداب",
    concreteMixRatio: "نسبت مخلوط کانکریت",
    grade: "گریڈ",
    waterAndAdmixture: "آب وadmixture",
    prices: "قیمت‌ها (اختیاری)",
    history: "تاریخچه محاسبات",

    // labels
    length: "طول (L)",
    width: "پهنا (W)",
    depth: "عمق (d)",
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

    // foundation specific
    foundationType: "نوع تهداب",
    isolatedFooting: "تهداب منفرد",
    stripFooting: "تهداب نواری",
    raftFoundation: "تهداب گسترده",
    pileFoundation: "تهداب شمعی",

    // excavation
    excavationVolume: "حجم خاکبرداری",
    backfillVolume: "حجم خاکریزی",
    steelRatio: "درصد فولاد",
  },

  // ========== زبان پشتو ==========
  pus: {
    // header
    appTitle: "د تهداب کنکریټ محاسبه",
    appSubtitle: "د کنکریټ، سیمنټ، شګو، جغل او فولادو اندازه د تهداب لپاره",

    // units
    meter: "متر",
    centimeter: "سانتي متر",
    foot: "فوټ",

    // sections
    foundationDimensions: "د تهداب اندازه‌ګانې",
    concreteMixRatio: "د کنکریټ مخلوط نسبت",
    grade: "ګریډ",
    waterAndAdmixture: "اوبه اوadmixture",
    prices: "بیې (اختیاري)",
    history: "پخوانۍ محاسبې",

    // labels
    length: "اوږدوالی (L)",
    width: "پلنوالی (W)",
    depth: "ژوروالی (d)",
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

    // foundation specific
    foundationType: "د تهداب ډول",
    isolatedFooting: "جلا تهداب",
    stripFooting: "نوارې تهداب",
    raftFoundation: "پراخ تهداب",
    pileFoundation: "سولګر تهداب",

    // excavation
    excavationVolume: "د کیندنې حجم",
    backfillVolume: "د ډکولو حجم",
    steelRatio: "د فولادو فیصدي",
  },

  // ========== زبان انگلیسی ==========
  eng: {
    // header
    appTitle: "Foundation Concrete Calculator",
    appSubtitle:
      "Calculate concrete, cement, sand, aggregate and steel for foundation",

    // units
    meter: "m",
    centimeter: "cm",
    foot: "ft",

    // sections
    foundationDimensions: "Foundation Dimensions",
    concreteMixRatio: "Concrete Mix Ratio",
    grade: "Grade",
    waterAndAdmixture: "Water & Admixture",
    prices: "Prices (Optional)",
    history: "Calculation History",

    // labels
    length: "Length (L)",
    width: "Width (W)",
    depth: "Depth (d)",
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

    // foundation specific
    foundationType: "Foundation Type",
    isolatedFooting: "Isolated Footing",
    stripFooting: "Strip Footing",
    raftFoundation: "Raft Foundation",
    pileFoundation: "Pile Foundation",

    // excavation
    excavationVolume: "Excavation Volume",
    backfillVolume: "Backfill Volume",
    steelRatio: "Steel Ratio",
  },
};

// زبان پیش‌فرض
let currentFoundationLanguage = "prs"; // prs, pus, eng

// تابع تغییر زبان
function changeFoundationLanguage(lang) {
  if (!foundationLanguages[lang]) {
    console.error("Language not supported:", lang);
    return;
  }

  currentFoundationLanguage = lang;
  const trans = foundationLanguages[lang];

  // به‌روزرسانی تمام متن‌های صفحه
  updateFoundationTextContent(trans);

  // ذخیره در localStorage
  localStorage.setItem("preferredFoundationLanguage", lang);

  // نمایش پیام
  showFoundationAlert(trans.success, "success");
}

// تابع به‌روزرسانی متن‌ها
function updateFoundationTextContent(trans) {
  // header
  setFoundationText("appTitle", trans.appTitle);
  setFoundationText("appSubtitle", trans.appSubtitle);

  // menu
  setFoundationText("menuQuantity", trans.quantity);
  setFoundationText("menuRcc", trans.rcc);
  setFoundationText("menuArea", trans.area);
  setFoundationText("menuVolume", trans.volume);
  setFoundationText("menuConvert", trans.convert);

  // sections
  setFoundationText("foundationDimensionsTitle", trans.foundationDimensions);
  setFoundationText("concreteMixTitle", trans.concreteMixRatio);
  setFoundationText("waterTitle", trans.waterAndAdmixture);
  setFoundationText("pricesTitle", trans.prices);

  // labels
  setFoundationText("lengthLabel", trans.length);
  setFoundationText("widthLabel", trans.width);
  setFoundationText("depthLabel", trans.depth);
  setFoundationText("cementLabel", trans.cement);
  setFoundationText("sandLabel", trans.sand);
  setFoundationText("aggregateLabel", trans.aggregate);
  setFoundationText("quantityLabel", trans.quantity);
  setFoundationText("dryVolumeLabel", trans.dryVolume);
  setFoundationText("cementBagWeightLabel", trans.cementBagWeight);
  setFoundationText("waterCementLabel", trans.waterCementRatio);
  setFoundationText("admixtureLabel", trans.admixturePercent);
  setFoundationText("cementBagRateLabel", trans.cementBagRate);
  setFoundationText("sandRateLabel", trans.sandRate);
  setFoundationText("aggregateRateLabel", trans.aggregateRate);
  setFoundationText("concreteRateLabel", trans.concreteRate);
  setFoundationText("steelRateLabel", trans.steelRate);
  setFoundationText("formworkRateLabel", trans.formworkRate);
  setFoundationText("lengthUnitLabel", trans.lengthUnit || trans.meter);
  setFoundationText("gradeLabel", trans.grade);
  setFoundationText("foundationTypeLabel", trans.foundationType);
  setFoundationText("steelRatioLabel", trans.steelRatio);

  // buttons
  setFoundationText("printBtn", trans.print);
  setFoundationText("pdfBtn", trans.pdf);
  setFoundationText("calculateBtn", trans.calculate);
  setFoundationText("shareBtn", trans.share);
  setFoundationText("saveBtn", trans.save);
  setFoundationText("historyBtn", trans.history);

  // results tables headers
  setFoundationText("materialTh", trans.material || "Material");
  setFoundationText("quantityTh", trans.quantity);
  setFoundationText("unitTh", trans.unit || "Unit");
  setFoundationText("weightTh", trans.weight);
  setFoundationText("costTh", trans.cost);

  // volume table
  setFoundationText("volumeText", trans.volume);
  setFoundationText("dryVolumeText", trans.dryVolume);
  setFoundationText("cementVolumeText", trans.cementVolume);
  setFoundationText("sandVolumeText", trans.sandVolume);
  setFoundationText("aggregateVolumeText", trans.aggregateVolume);
  setFoundationText("cementBagsText", trans.cementBags);
  setFoundationText("waterText", trans.water);
  setFoundationText("formworkText", trans.formwork);

  // weight table
  setFoundationText("concreteWeightText", trans.concreteWeight);
  setFoundationText("cementWeightText", trans.cementWeight);
  setFoundationText("sandWeightText", trans.sandWeight);
  setFoundationText("aggregateWeightText", trans.aggregateWeight);
  setFoundationText("steelWeightText", trans.steelWeight);
  setFoundationText("admixtureWeightText", trans.admixtureWeight);

  // cost table
  setFoundationText("concreteCostText", trans.concreteCost);
  setFoundationText("cementCostText", trans.cementCost);
  setFoundationText("sandCostText", trans.sandCost);
  setFoundationText("aggregateCostText", trans.aggregateCost);
  setFoundationText("steelCostText", trans.steelCost);
  setFoundationText("formworkCostText", trans.formworkCost);
  setFoundationText("perM3CostText", trans.perCubicMeterCost);
  setFoundationText("totalCostText", trans.totalCost);

  // excavation
  setFoundationText("excavationVolumeText", trans.excavationVolume);
  setFoundationText("backfillVolumeText", trans.backfillVolume);

  // footer
  setFoundationText("speedText", trans.speed);
  setFoundationText("batteryText", trans.battery);

  // conversion
  setFoundationText("clickToConvertVolume", trans.clickToConvertVolume);
  setFoundationText("clickToConvertWeight", trans.clickToConvertWeight);

  // foundation type options
  const foundationTypeSelect = document.getElementById("foundationType");
  if (foundationTypeSelect) {
    const options = foundationTypeSelect.options;
    if (options.length >= 4) {
      options[0].text = trans.isolatedFooting;
      options[1].text = trans.stripFooting;
      options[2].text = trans.raftFoundation;
      options[3].text = trans.pileFoundation;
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
  if (window.foundationChart) {
    foundationChart.options.plugins.title.text = trans.chartTitle;
    foundationChart.data.labels = [
      trans.cement,
      trans.sand,
      trans.aggregate,
      trans.steelCost || "Steel",
      trans.formworkCost || "Formwork",
    ];
    foundationChart.update();
  }
}

// تابع کمکی برای تنظیم متن
function setFoundationText(elementId, text) {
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
function loadFoundationSavedLanguage() {
  const savedLang = localStorage.getItem("preferredFoundationLanguage");
  if (savedLang && foundationLanguages[savedLang]) {
    changeFoundationLanguage(savedLang);

    // تنظیم select
    const langSelect = document.getElementById("foundationLanguageSelect");
    if (langSelect) {
      langSelect.value = savedLang;
    }
  }
}

// اجرا بعد از بارگذاری صفحه
document.addEventListener("DOMContentLoaded", function () {
  loadFoundationSavedLanguage();
});
