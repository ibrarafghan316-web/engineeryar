// فایل زبان‌های چندگانه برای محاسبۀ ستون مدور (Round Column)
const roundColumnLanguages = {
  // ========== زبان دری (افغانستان) ==========
  prs: {
    // header
    appTitle: "محاسبۀ کانکریت ستون مدور",
    appSubtitle: "محاسبۀ مقدار کانکریت، سیمنت، ریگ، جغل و فولاد برای ستون مدور",

    // units
    meter: "متر",
    centimeter: "سانتیمتر",
    foot: "فوت",

    // sections
    columnDimensions: "ابعاد ستون مدور",
    concreteMixRatio: "نسبت مخلوط کانکریت",
    grade: "گریڈ",
    waterAndAdmixture: "آب وadmixture",
    prices: "قیمت‌ها (اختیاری)",
    history: "تاریخچه محاسبات",

    // labels
    diameter: "قطر (d)",
    radius: "شعاع (r)",
    height: "بلندی (H)",
    circumference: "محیط",
    area: "مساحت مقطع",
    cement: "سیمنت",
    sand: "ریگ",
    aggregate: "جغل",
    quantity: "تعداد ستون‌ها",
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

    // column specific
    columnType: "نوع ستون",
    circularColumn: "ستون مدور",
    spiralReinforcement: "خاموت حلزونی",
    lateralTies: "خاموت معمولی",

    // additional
    crossSectionArea: "مساحت مقطع",
    circumference: "محیط",
    radius: "شعاع",
    pi: "π",
  },

  // ========== زبان پشتو ==========
  pus: {
    // header
    appTitle: "د مدور ستون کنکریټ محاسبه",
    appSubtitle: "د کنکریټ، سیمنټ، شګو، جغل او فولادو اندازه د مدور ستون لپاره",

    // units
    meter: "متر",
    centimeter: "سانتي متر",
    foot: "فوټ",

    // sections
    columnDimensions: "د مدور ستون اندازه‌ګانې",
    concreteMixRatio: "د کنکریټ مخلوط نسبت",
    grade: "ګریډ",
    waterAndAdmixture: "اوبه اوadmixture",
    prices: "بیې (اختیاري)",
    history: "پخوانۍ محاسبې",

    // labels
    diameter: "قطر (d)",
    radius: "شعاع (r)",
    height: "لوړوالی (H)",
    circumference: "محیط",
    area: "د مقطع ساحه",
    cement: "سیمنټ",
    sand: "شګه",
    aggregate: "جغل",
    quantity: "د ستونونو شمېر",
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

    // column specific
    columnType: "د ستون ډول",
    circularColumn: "مدور ستون",
    spiralReinforcement: "حلزوني خاموت",
    lateralTies: "عادي خاموت",

    // additional
    crossSectionArea: "د مقطع ساحه",
    circumference: "محیط",
    radius: "شعاع",
    pi: "π",
  },

  // ========== زبان انگلیسی ==========
  eng: {
    // header
    appTitle: "Round Column Concrete Calculator",
    appSubtitle:
      "Calculate concrete, cement, sand, aggregate and steel for circular column",

    // units
    meter: "m",
    centimeter: "cm",
    foot: "ft",

    // sections
    columnDimensions: "Round Column Dimensions",
    concreteMixRatio: "Concrete Mix Ratio",
    grade: "Grade",
    waterAndAdmixture: "Water & Admixture",
    prices: "Prices (Optional)",
    history: "Calculation History",

    // labels
    diameter: "Diameter (d)",
    radius: "Radius (r)",
    height: "Height (H)",
    circumference: "Circumference",
    area: "Cross Section Area",
    cement: "Cement",
    sand: "Sand",
    aggregate: "Aggregate",
    quantity: "Number of Columns",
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

    // column specific
    columnType: "Column Type",
    circularColumn: "Circular Column",
    spiralReinforcement: "Spiral Reinforcement",
    lateralTies: "Lateral Ties",

    // additional
    crossSectionArea: "Cross Section Area",
    circumference: "Circumference",
    radius: "Radius",
    pi: "π",
  },
};

// زبان پیش‌فرض
let currentRoundColumnLanguage = "prs"; // prs, pus, eng

// تابع تغییر زبان
function changeRoundColumnLanguage(lang) {
  if (!roundColumnLanguages[lang]) {
    console.error("Language not supported:", lang);
    return;
  }

  currentRoundColumnLanguage = lang;
  const trans = roundColumnLanguages[lang];

  // به‌روزرسانی تمام متن‌های صفحه
  updateRoundColumnTextContent(trans);

  // ذخیره در localStorage
  localStorage.setItem("preferredRoundColumnLanguage", lang);

  // نمایش پیام
  showRoundColumnAlert(trans.success, "success");
}

// تابع به‌روزرسانی متن‌ها
function updateRoundColumnTextContent(trans) {
  // header
  setRoundColumnText("appTitle", trans.appTitle);
  setRoundColumnText("appSubtitle", trans.appSubtitle);

  // menu
  setRoundColumnText("menuQuantity", trans.quantity);
  setRoundColumnText("menuRcc", trans.rcc);
  setRoundColumnText("menuArea", trans.area);
  setRoundColumnText("menuVolume", trans.volume);
  setRoundColumnText("menuConvert", trans.convert);

  // sections
  setRoundColumnText("columnDimensionsTitle", trans.columnDimensions);
  setRoundColumnText("concreteMixTitle", trans.concreteMixRatio);
  setRoundColumnText("waterTitle", trans.waterAndAdmixture);
  setRoundColumnText("pricesTitle", trans.prices);

  // labels
  setRoundColumnText("diameterLabel", trans.diameter);
  setRoundColumnText("heightLabel", trans.height);
  setRoundColumnText("cementLabel", trans.cement);
  setRoundColumnText("sandLabel", trans.sand);
  setRoundColumnText("aggregateLabel", trans.aggregate);
  setRoundColumnText("quantityLabel", trans.quantity);
  setRoundColumnText("dryVolumeLabel", trans.dryVolume);
  setRoundColumnText("cementBagWeightLabel", trans.cementBagWeight);
  setRoundColumnText("waterCementLabel", trans.waterCementRatio);
  setRoundColumnText("admixtureLabel", trans.admixturePercent);
  setRoundColumnText("cementBagRateLabel", trans.cementBagRate);
  setRoundColumnText("sandRateLabel", trans.sandRate);
  setRoundColumnText("aggregateRateLabel", trans.aggregateRate);
  setRoundColumnText("concreteRateLabel", trans.concreteRate);
  setRoundColumnText("steelRateLabel", trans.steelRate);
  setRoundColumnText("formworkRateLabel", trans.formworkRate);
  setRoundColumnText("steelRatioLabel", trans.steelRatio);
  setRoundColumnText("lengthUnitLabel", trans.lengthUnit || trans.meter);
  setRoundColumnText("gradeLabel", trans.grade);
  setRoundColumnText("columnTypeLabel", trans.columnType);

  // buttons
  setRoundColumnText("printBtn", trans.print);
  setRoundColumnText("pdfBtn", trans.pdf);
  setRoundColumnText("calculateBtn", trans.calculate);
  setRoundColumnText("shareBtn", trans.share);
  setRoundColumnText("saveBtn", trans.save);
  setRoundColumnText("historyBtn", trans.history);

  // results tables headers
  setRoundColumnText("materialTh", trans.material || "Material");
  setRoundColumnText("quantityTh", trans.quantity);
  setRoundColumnText("unitTh", trans.unit || "Unit");
  setRoundColumnText("weightTh", trans.weight);
  setRoundColumnText("costTh", trans.cost);

  // volume table
  setRoundColumnText("volumeText", trans.volume);
  setRoundColumnText("dryVolumeText", trans.dryVolume);
  setRoundColumnText("cementVolumeText", trans.cementVolume);
  setRoundColumnText("sandVolumeText", trans.sandVolume);
  setRoundColumnText("aggregateVolumeText", trans.aggregateVolume);
  setRoundColumnText("cementBagsText", trans.cementBags);
  setRoundColumnText("waterText", trans.water);
  setRoundColumnText("formworkText", trans.formwork);

  // weight table
  setRoundColumnText("concreteWeightText", trans.concreteWeight);
  setRoundColumnText("cementWeightText", trans.cementWeight);
  setRoundColumnText("sandWeightText", trans.sandWeight);
  setRoundColumnText("aggregateWeightText", trans.aggregateWeight);
  setRoundColumnText("steelWeightText", trans.steelWeight);
  setRoundColumnText("admixtureWeightText", trans.admixtureWeight);

  // cost table
  setRoundColumnText("concreteCostText", trans.concreteCost);
  setRoundColumnText("cementCostText", trans.cementCost);
  setRoundColumnText("sandCostText", trans.sandCost);
  setRoundColumnText("aggregateCostText", trans.aggregateCost);
  setRoundColumnText("steelCostText", trans.steelCost);
  setRoundColumnText("formworkCostText", trans.formworkCost);
  setRoundColumnText("perM3CostText", trans.perCubicMeterCost);
  setRoundColumnText("totalCostText", trans.totalCost);

  // additional info
  setRoundColumnText("crossSectionAreaText", trans.crossSectionArea);
  setRoundColumnText("circumferenceText", trans.circumference);
  setRoundColumnText("radiusText", trans.radius);

  // footer
  setRoundColumnText("speedText", trans.speed);
  setRoundColumnText("batteryText", trans.battery);

  // conversion
  setRoundColumnText("clickToConvertVolume", trans.clickToConvertVolume);
  setRoundColumnText("clickToConvertWeight", trans.clickToConvertWeight);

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

  // reinforcement type options
  const rebarTypeSelect = document.getElementById("rebarType");
  if (rebarTypeSelect) {
    const options = rebarTypeSelect.options;
    if (options.length >= 2) {
      options[0].text = trans.lateralTies;
      options[1].text = trans.spiralReinforcement;
    }
  }

  // chart
  if (window.roundColumnChart) {
    roundColumnChart.options.plugins.title.text = trans.chartTitle;
    roundColumnChart.data.labels = [
      trans.cement,
      trans.sand,
      trans.aggregate,
      trans.steelCost || "Steel",
      trans.formworkCost || "Formwork",
    ];
    roundColumnChart.update();
  }
}

// تابع کمکی برای تنظیم متن
function setRoundColumnText(elementId, text) {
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
function loadRoundColumnSavedLanguage() {
  const savedLang = localStorage.getItem("preferredRoundColumnLanguage");
  if (savedLang && roundColumnLanguages[savedLang]) {
    changeRoundColumnLanguage(savedLang);

    // تنظیم select
    const langSelect = document.getElementById("roundColumnLanguageSelect");
    if (langSelect) {
      langSelect.value = savedLang;
    }
  }
}

// اجرا بعد از بارگذاری صفحه
document.addEventListener("DOMContentLoaded", function () {
  loadRoundColumnSavedLanguage();
});
