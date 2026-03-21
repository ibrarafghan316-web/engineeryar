// فایل زبان‌های چندگانه برای محاسبۀ سلب (دال)
const slabLanguages = {
  // ========== زبان دری (افغانستان) ==========
  prs: {
    // header
    appTitle: "محاسبۀ کانکریت سلب",
    appSubtitle: "محاسبۀ مقدار کانکریت، سیمنت، ریگ، جغل و فولاد برای سلب",

    // units
    meter: "متر",
    centimeter: "سانتیمتر",
    foot: "فوت",

    // sections
    slabDimensions: "ابعاد سلب",
    concreteMixRatio: "نسبت مخلوط کانکریت",
    grade: "گریڈ",
    waterAndAdmixture: "آب وadmixture",
    prices: "قیمت‌ها (اختیاری)",
    history: "تاریخچه محاسبات",

    // labels
    length: "طول",
    width: "پهنا",
    thickness: "ضخامت",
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
    steelRate: "قیمت فولاد (فی کیلو)",
    formworkRate: "قیمت فارم ورک (فی m²)",
    subtractArea: "کم کردن مساحت",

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
  },

  // ========== زبان پشتو ==========
  pus: {
    // header
    appTitle: "د سلب کنکریټ محاسبه",
    appSubtitle: "د کنکریټ، سیمنټ، شګو، جغل او فولادو اندازه محاسبه",

    // units
    meter: "متر",
    centimeter: "سانتي متر",
    foot: "فوټ",

    // sections
    slabDimensions: "د سلب اندازه‌ګانې",
    concreteMixRatio: "د کنکریټ مخلوط نسبت",
    grade: "ګریډ",
    waterAndAdmixture: "اوبه اوadmixture",
    prices: "بیې (اختیاري)",
    history: "پخوانۍ محاسبې",

    // labels
    length: "اوږدوالی",
    width: "پلنوالی",
    thickness: "ضخامت",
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
    steelRate: "د فولادو بیه (فی کیلو)",
    formworkRate: "د فارم ورک بیه (فی m²)",
    subtractArea: "د ساحې کمول",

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
  },

  // ========== زبان انگلیسی ==========
  eng: {
    // header
    appTitle: "Slab Concrete Calculator",
    appSubtitle:
      "Calculate concrete, cement, sand, aggregate and steel for slab",

    // units
    meter: "m",
    centimeter: "cm",
    foot: "ft",

    // sections
    slabDimensions: "Slab Dimensions",
    concreteMixRatio: "Concrete Mix Ratio",
    grade: "Grade",
    waterAndAdmixture: "Water & Admixture",
    prices: "Prices (Optional)",
    history: "Calculation History",

    // labels
    length: "Length",
    width: "Width",
    thickness: "Thickness",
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
    steelRate: "Steel Rate (per kg)",
    formworkRate: "Formwork Rate (per m²)",
    subtractArea: "Subtract Area",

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
  },
};

// زبان پیش‌فرض
let currentSlabLanguage = "prs"; // prs, pus, eng

// تابع تغییر زبان
function changeSlabLanguage(lang) {
  if (!slabLanguages[lang]) {
    console.error("Language not supported:", lang);
    return;
  }

  currentSlabLanguage = lang;
  const trans = slabLanguages[lang];

  // به‌روزرسانی تمام متن‌های صفحه
  updateSlabTextContent(trans);

  // ذخیره در localStorage
  localStorage.setItem("preferredSlabLanguage", lang);

  // نمایش پیام
  showSlabAlert(trans.success, "success");
}

// تابع به‌روزرسانی متن‌ها
function updateSlabTextContent(trans) {
  // header
  setSlabText("appTitle", trans.appTitle);
  setSlabText("appSubtitle", trans.appSubtitle);

  // menu
  setSlabText("menuQuantity", trans.quantity);
  setSlabText("menuRcc", trans.rcc);
  setSlabText("menuArea", trans.area);
  setSlabText("menuVolume", trans.volume);
  setSlabText("menuConvert", trans.convert);

  // sections
  setSlabText("slabDimensionsTitle", trans.slabDimensions);
  setSlabText("concreteMixTitle", trans.concreteMixRatio);
  setSlabText("waterTitle", trans.waterAndAdmixture);
  setSlabText("pricesTitle", trans.prices);

  // labels
  setSlabText("lengthLabel", trans.length);
  setSlabText("widthLabel", trans.width);
  setSlabText("thicknessLabel", trans.thickness);
  setSlabText("cementLabel", trans.cement);
  setSlabText("sandLabel", trans.sand);
  setSlabText("aggregateLabel", trans.aggregate);
  setSlabText("quantityLabel", trans.quantity);
  setSlabText("dryVolumeLabel", trans.dryVolume);
  setSlabText("cementBagWeightLabel", trans.cementBagWeight);
  setSlabText("waterCementLabel", trans.waterCementRatio);
  setSlabText("admixtureLabel", trans.admixturePercent);
  setSlabText("cementBagRateLabel", trans.cementBagRate);
  setSlabText("sandRateLabel", trans.sandRate);
  setSlabText("aggregateRateLabel", trans.aggregateRate);
  setSlabText("steelRateLabel", trans.steelRate);
  setSlabText("formworkRateLabel", trans.formworkRate);
  setSlabText("subtractAreaLabel", trans.subtractArea);
  setSlabText("lengthUnitLabel", trans.lengthUnit || trans.meter);
  setSlabText("gradeLabel", trans.grade);

  // buttons
  setSlabText("printBtn", trans.print);
  setSlabText("pdfBtn", trans.pdf);
  setSlabText("calculateBtn", trans.calculate);
  setSlabText("shareBtn", trans.share);
  setSlabText("saveBtn", trans.save);
  setSlabText("historyBtn", trans.history);

  // results tables headers
  setSlabText("materialTh", trans.material || "Material");
  setSlabText("quantityTh", trans.quantity);
  setSlabText("unitTh", trans.unit || "Unit");
  setSlabText("weightTh", trans.weight);
  setSlabText("costTh", trans.cost);

  // volume table
  setSlabText("volumeText", trans.volume);
  setSlabText("dryVolumeText", trans.dryVolume);
  setSlabText("cementVolumeText", trans.cementVolume);
  setSlabText("sandVolumeText", trans.sandVolume);
  setSlabText("aggregateVolumeText", trans.aggregateVolume);
  setSlabText("cementBagsText", trans.cementBags);
  setSlabText("waterText", trans.water);
  setSlabText("formworkText", trans.formwork);

  // weight table
  setSlabText("concreteWeightText", trans.concreteWeight);
  setSlabText("cementWeightText", trans.cementWeight);
  setSlabText("sandWeightText", trans.sandWeight);
  setSlabText("aggregateWeightText", trans.aggregateWeight);
  setSlabText("steelWeightText", trans.steelWeight);
  setSlabText("admixtureWeightText", trans.admixtureWeight);

  // cost table
  setSlabText("concreteCostText", trans.concreteCost);
  setSlabText("cementCostText", trans.cementCost);
  setSlabText("sandCostText", trans.sandCost);
  setSlabText("aggregateCostText", trans.aggregateCost);
  setSlabText("steelCostText", trans.steelCost);
  setSlabText("formworkCostText", trans.formworkCost);
  setSlabText("perM3CostText", trans.perCubicMeterCost);
  setSlabText("totalCostText", trans.totalCost);

  // footer
  setSlabText("speedText", trans.speed);
  setSlabText("batteryText", trans.battery);

  // conversion
  setSlabText("clickToConvertVolume", trans.clickToConvertVolume);
  setSlabText("clickToConvertWeight", trans.clickToConvertWeight);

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
  if (window.slabChart) {
    slabChart.options.plugins.title.text = trans.chartTitle;
    slabChart.data.labels = [
      trans.cement,
      trans.sand,
      trans.aggregate,
      trans.steel || "Steel",
      trans.formwork || "Formwork",
    ];
    slabChart.update();
  }
}

// تابع کمکی برای تنظیم متن
function setSlabText(elementId, text) {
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
function loadSlabSavedLanguage() {
  const savedLang = localStorage.getItem("preferredSlabLanguage");
  if (savedLang && slabLanguages[savedLang]) {
    changeSlabLanguage(savedLang);

    // تنظیم select
    const langSelect = document.getElementById("slabLanguageSelect");
    if (langSelect) {
      langSelect.value = savedLang;
    }
  }
}

// اجرا بعد از بارگذاری صفحه
document.addEventListener("DOMContentLoaded", function () {
  loadSlabSavedLanguage();
});
