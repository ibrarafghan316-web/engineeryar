// فایل زبان‌های چندگانه برای محاسبۀ بیم ۴ سیخ (RCC 4Bar Beam)
const rcc4barbeamLanguages = {
  // ========== زبان دری (افغانستان) ==========
  prs: {
    // header
    appTitle: "محاسبۀ بیم ۴ سیخ RCC",
    appSubtitle: "محاسبۀ کامل بیم کانکریتی با ۴ سیخ اصلی و خاموت",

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
    mainBarDia: "قطر سیخ اصلی (d1)",
    stirrupDia: "قطر خاموت",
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
    mainBarCutLength: "طول برش سیخ اصلی",
    mainBarNos: "تعداد سیخ اصلی",
    mainBarWeight: "وزن سیخ اصلی",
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
    stirrupType: "نوع خاموت",
  },

  // ========== زبان پشتو ==========
  pus: {
    // header
    appTitle: "د RCC ۴ بار بیم محاسبه",
    appSubtitle: "د ۴ اصلي بارونو او خاموت سره د بیم بشپړه محاسبه",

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
    mainBarDia: "د اصلي بار قطر (d1)",
    stirrupDia: "د خاموت قطر",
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
    mainBarCutLength: "د اصلي بار پرې کولو اوږدوالی",
    mainBarNos: "د اصلي بارونو شمېر",
    mainBarWeight: "د اصلي بار وزن",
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
    stirrupType: "د خاموت ډول",
  },

  // ========== زبان انگلیسی ==========
  eng: {
    // header
    appTitle: "RCC 4Bar Beam Calculator",
    appSubtitle:
      "Complete calculation for concrete beam with 4 main bars and stirrups",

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
    mainBarDia: "Main Bar Diameter (d1)",
    stirrupDia: "Stirrup Diameter",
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
    mainBarCutLength: "Main Bar Cut Length",
    mainBarNos: "Number of Main Bars",
    mainBarWeight: "Main Bar Weight",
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
    stirrupType: "Stirrup Type",
  },
};

// زبان پیش‌فرض
let currentRcc4barbeamLanguage = "prs"; // prs, pus, eng

// تابع تغییر زبان
function changeRcc4barbeamLanguage(lang) {
  if (!rcc4barbeamLanguages[lang]) {
    console.error("Language not supported:", lang);
    return;
  }

  currentRcc4barbeamLanguage = lang;
  const trans = rcc4barbeamLanguages[lang];

  // به‌روزرسانی تمام متن‌های صفحه
  updateRcc4barbeamTextContent(trans);

  // ذخیره در localStorage
  localStorage.setItem("preferredRcc4barbeamLanguage", lang);

  // نمایش پیام
  showRcc4barbeamAlert(trans.success, "success");
}

// تابع به‌روزرسانی متن‌ها
function updateRcc4barbeamTextContent(trans) {
  // header
  setRcc4barbeamText("appTitle", trans.appTitle);
  setRcc4barbeamText("appSubtitle", trans.appSubtitle);

  // menu
  setRcc4barbeamText("menuQuantity", trans.quantity);
  setRcc4barbeamText("menuRcc", trans.rcc);
  setRcc4barbeamText("menuArea", trans.area);
  setRcc4barbeamText("menuVolume", trans.volume);
  setRcc4barbeamText("menuConvert", trans.convert);

  // sections
  setRcc4barbeamText("beamDimensionsTitle", trans.beamDimensions);
  setRcc4barbeamText("concreteMixTitle", trans.concreteMix);
  setRcc4barbeamText("steelDetailsTitle", trans.steelDetails);
  setRcc4barbeamText("pricesTitle", trans.prices);

  // labels
  setRcc4barbeamText("sideALabel", trans.sideA);
  setRcc4barbeamText("sideBLabel", trans.sideB);
  setRcc4barbeamText("lengthLabel", trans.length);
  setRcc4barbeamText("cementLabel", trans.cement);
  setRcc4barbeamText("sandLabel", trans.sand);
  setRcc4barbeamText("aggregateLabel", trans.aggregate);
  setRcc4barbeamText("quantityLabel", trans.quantity);
  setRcc4barbeamText("dryVolumeLabel", trans.dryVolume);
  setRcc4barbeamText("cementBagWeightLabel", trans.cementBagWeight);
  setRcc4barbeamText("waterCementLabel", trans.waterCementRatio);
  setRcc4barbeamText("admixtureLabel", trans.admixturePercent);
  setRcc4barbeamText("mainBarDiaLabel", trans.mainBarDia);
  setRcc4barbeamText("stirrupDiaLabel", trans.stirrupDia);
  setRcc4barbeamText("stirrupSpacingLabel", trans.stirrupSpacing);
  setRcc4barbeamText("overlapLabel", trans.overlap);
  setRcc4barbeamText("coverLabel", trans.cover);
  setRcc4barbeamText("lengthUnitLabel", trans.lengthUnit || trans.meter);
  setRcc4barbeamText("gradeLabel", trans.grade);
  setRcc4barbeamText("beamTypeLabel", trans.beamType);

  // buttons
  setRcc4barbeamText("printBtn", trans.print);
  setRcc4barbeamText("pdfBtn", trans.pdf);
  setRcc4barbeamText("calculateBtn", trans.calculate);
  setRcc4barbeamText("shareBtn", trans.share);
  setRcc4barbeamText("saveBtn", trans.save);
  setRcc4barbeamText("historyBtn", trans.history);

  // results tables headers
  setRcc4barbeamText("materialTh", trans.material || "Material");
  setRcc4barbeamText("quantityTh", trans.quantity);
  setRcc4barbeamText("unitTh", trans.unit || "Unit");
  setRcc4barbeamText("weightTh", trans.weight);
  setRcc4barbeamText("costTh", trans.cost);

  // steel results
  setRcc4barbeamText("steelVolumeText", trans.steelVolume);
  setRcc4barbeamText("mainBarCutLengthText", trans.mainBarCutLength);
  setRcc4barbeamText("mainBarNosText", trans.mainBarNos);
  setRcc4barbeamText("mainBarWeightText", trans.mainBarWeight);
  setRcc4barbeamText("stirrupCutLengthText", trans.stirrupCutLength);
  setRcc4barbeamText("stirrupNosText", trans.stirrupNos);
  setRcc4barbeamText("stirrupWeightText", trans.stirrupWeight);
  setRcc4barbeamText("totalSteelWeightText", trans.totalSteelWeight);
  setRcc4barbeamText("totalSteelCostText", trans.totalSteelCost);

  // volume table
  setRcc4barbeamText("volumeText", trans.volume);
  setRcc4barbeamText("dryVolumeText", trans.dryVolume);
  setRcc4barbeamText("cementVolumeText", trans.cementVolume);
  setRcc4barbeamText("sandVolumeText", trans.sandVolume);
  setRcc4barbeamText("aggregateVolumeText", trans.aggregateVolume);
  setRcc4barbeamText("formworkText", trans.formWork);
  setRcc4barbeamText("cementBagsText", trans.cementBags);
  setRcc4barbeamText("waterText", trans.water);

  // weight table
  setRcc4barbeamText("concreteWeightText", trans.concreteWeight);
  setRcc4barbeamText("cementWeightText", trans.cementWeight);
  setRcc4barbeamText("sandWeightText", trans.sandWeight);
  setRcc4barbeamText("aggregateWeightText", trans.aggregateWeight);
  setRcc4barbeamText("steelWeightText", trans.steelWeight);
  setRcc4barbeamText("admixtureWeightText", trans.admixtureWeight);

  // cost table
  setRcc4barbeamText("concreteCostText", trans.concreteCost);
  setRcc4barbeamText("cementCostText", trans.cementCost);
  setRcc4barbeamText("sandCostText", trans.sandCost);
  setRcc4barbeamText("aggregateCostText", trans.aggregateCost);
  setRcc4barbeamText("steelCostText", trans.steelCost);
  setRcc4barbeamText("formworkCostText", trans.formworkCost);
  setRcc4barbeamText("perM3CostText", trans.perCubicMeterCost);
  setRcc4barbeamText("totalCostText", trans.totalCost);

  // footer
  setRcc4barbeamText("speedText", trans.speed);
  setRcc4barbeamText("batteryText", trans.battery);

  // conversion
  setRcc4barbeamText("clickToConvertVolume", trans.clickToConvertVolume);
  setRcc4barbeamText("clickToConvertWeight", trans.clickToConvertWeight);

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

  // chart
  if (window.rcc4barbeamChart) {
    rcc4barbeamChart.options.plugins.title.text = trans.chartTitle;
    rcc4barbeamChart.data.labels = [
      trans.cement,
      trans.sand,
      trans.aggregate,
      trans.steel,
      trans.formworkCost,
    ];
    rcc4barbeamChart.update();
  }
}

// تابع کمکی برای تنظیم متن
function setRcc4barbeamText(elementId, text) {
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
function loadRcc4barbeamSavedLanguage() {
  const savedLang = localStorage.getItem("preferredRcc4barbeamLanguage");
  if (savedLang && rcc4barbeamLanguages[savedLang]) {
    changeRcc4barbeamLanguage(savedLang);

    // تنظیم select
    const langSelect = document.getElementById("rcc4barbeamLanguageSelect");
    if (langSelect) {
      langSelect.value = savedLang;
    }
  }
}

// اجرا بعد از بارگذاری صفحه
document.addEventListener("DOMContentLoaded", function () {
  loadRcc4barbeamSavedLanguage();
});
