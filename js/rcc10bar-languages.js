// فایل زبان‌های چندگانه برای محاسبۀ ستون ۱۰ سیخ (RCC 10Bar Column)
const rcc10barLanguages = {
  // ========== زبان دری (افغانستان) ==========
  prs: {
    // header
    appTitle: "محاسبۀ ستون ۱۰ سیخ RCC",
    appSubtitle: "محاسبۀ کامل ستون کانکریتی با ۱۰ سیخ اصلی و خاموت",

    // units
    meter: "متر",
    centimeter: "سانتیمتر",
    millimeter: "ملی‌متر",
    foot: "فوت",

    // sections
    columnDimensions: "ابعاد ستون",
    concreteMix: "نسبت مخلوط کانکریت",
    steelDetails: "مشخصات فولاد",
    prices: "قیمت‌ها (اختیاری)",
    results: "نتایج",
    history: "تاریخچه محاسبات",

    // labels
    sideA: "ضلع a",
    sideB: "ضلع b",
    height: "ارتفاع ستون",
    cement: "سیمنت",
    sand: "ریگ",
    aggregate: "جغل",
    quantity: "تعداد",
    dryVolume: "حجم خشک",
    cementBagWeight: "وزن بوری سیمنت",
    waterCementRatio: "نسبت آب به سیمنت",
    admixturePercent: "فیصدیadmixture",
    mainBarDia: "قطر سیخ اصلی",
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

    // bar arrangement
    barArrangement: "چیدمان سیخها",
    fiveEachSide: "۵ عدد در هر طرف",
    threeEachCorner: "۳ عدد در هر گوشه",
    fourCornerSixMid: "۴ گوشه + ۶ وسط",
    fiveCornerFiveMid: "۵ گوشه + ۵ وسط",
    tenTotal: "۱۰ عدد مجموع",
  },

  // ========== زبان پشتو ==========
  pus: {
    // header
    appTitle: "د RCC ۱۰ بار ستنې محاسبه",
    appSubtitle: "د ۱۰ اصلي بارونو او خاموت سره د ستنې بشپړه محاسبه",

    // units
    meter: "متر",
    centimeter: "سانتي متر",
    millimeter: "ملی متر",
    foot: "فوټ",

    // sections
    columnDimensions: "د ستنې اندازه‌ګانې",
    concreteMix: "د کنکریټ مخلوط نسبت",
    steelDetails: "د فولادو مشخصات",
    prices: "بیې (اختیاري)",
    results: "پایلې",
    history: "پخوانۍ محاسبې",

    // labels
    sideA: "اړخ a",
    sideB: "اړخ b",
    height: "د ستنې لوړوالی",
    cement: "سیمنټ",
    sand: "شګه",
    aggregate: "جغل",
    quantity: "تعداد",
    dryVolume: "خشک حجم",
    cementBagWeight: "د سیمنټ د بوجۍ وزن",
    waterCementRatio: "د اوبو او سیمنټ تناسب",
    admixturePercent: "دadmixture فیصدي",
    mainBarDia: "د اصلي بار قطر",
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

    // bar arrangement
    barArrangement: "د بارونو ترتیب",
    fiveEachSide: "۵ په هر اړخ کې",
    threeEachCorner: "۳ په هر کونج کې",
    fourCornerSixMid: "۴ کونجونه + ۶ منځ",
    fiveCornerFiveMid: "۵ کونجونه + ۵ منځ",
    tenTotal: "۱۰ ټول",
  },

  // ========== زبان انگلیسی ==========
  eng: {
    // header
    appTitle: "RCC 10Bar Column Calculator",
    appSubtitle:
      "Complete calculation for concrete column with 10 main bars and stirrups",

    // units
    meter: "m",
    centimeter: "cm",
    millimeter: "mm",
    foot: "ft",

    // sections
    columnDimensions: "Column Dimensions",
    concreteMix: "Concrete Mix Ratio",
    steelDetails: "Steel Details",
    prices: "Prices (Optional)",
    results: "Results",
    history: "Calculation History",

    // labels
    sideA: "Side a",
    sideB: "Side b",
    height: "Column Height",
    cement: "Cement",
    sand: "Sand",
    aggregate: "Aggregate",
    quantity: "Quantity",
    dryVolume: "Dry Volume",
    cementBagWeight: "Cement Bag Weight",
    waterCementRatio: "Water Cement Ratio",
    admixturePercent: "Admixture Percent",
    mainBarDia: "Main Bar Diameter",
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

    // bar arrangement
    barArrangement: "Bar Arrangement",
    fiveEachSide: "5 on each side",
    threeEachCorner: "3 in each corner",
    fourCornerSixMid: "4 corners + 6 mid",
    fiveCornerFiveMid: "5 corners + 5 mid",
    tenTotal: "10 total",
  },
};

// زبان پیش‌فرض
let currentRcc10barLanguage = "prs"; // prs, pus, eng

// تابع تغییر زبان
function changeRcc10barLanguage(lang) {
  if (!rcc10barLanguages[lang]) {
    console.error("Language not supported:", lang);
    return;
  }

  currentRcc10barLanguage = lang;
  const trans = rcc10barLanguages[lang];

  // به‌روزرسانی تمام متن‌های صفحه
  updateRcc10barTextContent(trans);

  // ذخیره در localStorage
  localStorage.setItem("preferredRcc10barLanguage", lang);

  // نمایش پیام
  showRcc10barAlert(trans.success, "success");
}

// تابع به‌روزرسانی متن‌ها
function updateRcc10barTextContent(trans) {
  // header
  setRcc10barText("appTitle", trans.appTitle);
  setRcc10barText("appSubtitle", trans.appSubtitle);

  // menu
  setRcc10barText("menuQuantity", trans.quantity);
  setRcc10barText("menuRcc", trans.rcc);
  setRcc10barText("menuArea", trans.area);
  setRcc10barText("menuVolume", trans.volume);
  setRcc10barText("menuConvert", trans.convert);

  // sections
  setRcc10barText("columnDimensionsTitle", trans.columnDimensions);
  setRcc10barText("concreteMixTitle", trans.concreteMix);
  setRcc10barText("steelDetailsTitle", trans.steelDetails);
  setRcc10barText("pricesTitle", trans.prices);

  // labels
  setRcc10barText("sideALabel", trans.sideA);
  setRcc10barText("sideBLabel", trans.sideB);
  setRcc10barText("heightLabel", trans.height);
  setRcc10barText("cementLabel", trans.cement);
  setRcc10barText("sandLabel", trans.sand);
  setRcc10barText("aggregateLabel", trans.aggregate);
  setRcc10barText("quantityLabel", trans.quantity);
  setRcc10barText("dryVolumeLabel", trans.dryVolume);
  setRcc10barText("cementBagWeightLabel", trans.cementBagWeight);
  setRcc10barText("waterCementLabel", trans.waterCementRatio);
  setRcc10barText("admixtureLabel", trans.admixturePercent);
  setRcc10barText("mainBarDiaLabel", trans.mainBarDia);
  setRcc10barText("stirrupDiaLabel", trans.stirrupDia);
  setRcc10barText("stirrupSpacingLabel", trans.stirrupSpacing);
  setRcc10barText("overlapLabel", trans.overlap);
  setRcc10barText("coverLabel", trans.cover);
  setRcc10barText("lengthUnitLabel", trans.lengthUnit || trans.meter);
  setRcc10barText("gradeLabel", trans.grade);
  setRcc10barText("barArrangementLabel", trans.barArrangement);

  // buttons
  setRcc10barText("printBtn", trans.print);
  setRcc10barText("pdfBtn", trans.pdf);
  setRcc10barText("calculateBtn", trans.calculate);
  setRcc10barText("shareBtn", trans.share);
  setRcc10barText("saveBtn", trans.save);
  setRcc10barText("historyBtn", trans.history);

  // results tables headers
  setRcc10barText("materialTh", trans.material || "Material");
  setRcc10barText("quantityTh", trans.quantity);
  setRcc10barText("unitTh", trans.unit || "Unit");
  setRcc10barText("weightTh", trans.weight);
  setRcc10barText("costTh", trans.cost);

  // steel results
  setRcc10barText("steelVolumeText", trans.steelVolume);
  setRcc10barText("mainBarCutLengthText", trans.mainBarCutLength);
  setRcc10barText("mainBarNosText", trans.mainBarNos);
  setRcc10barText("mainBarWeightText", trans.mainBarWeight);
  setRcc10barText("stirrupCutLengthText", trans.stirrupCutLength);
  setRcc10barText("stirrupNosText", trans.stirrupNos);
  setRcc10barText("stirrupWeightText", trans.stirrupWeight);
  setRcc10barText("totalSteelWeightText", trans.totalSteelWeight);
  setRcc10barText("totalSteelCostText", trans.totalSteelCost);

  // volume table
  setRcc10barText("volumeText", trans.volume);
  setRcc10barText("dryVolumeText", trans.dryVolume);
  setRcc10barText("cementVolumeText", trans.cementVolume);
  setRcc10barText("sandVolumeText", trans.sandVolume);
  setRcc10barText("aggregateVolumeText", trans.aggregateVolume);
  setRcc10barText("formworkText", trans.formWork);
  setRcc10barText("cementBagsText", trans.cementBags);
  setRcc10barText("waterText", trans.water);

  // weight table
  setRcc10barText("concreteWeightText", trans.concreteWeight);
  setRcc10barText("cementWeightText", trans.cementWeight);
  setRcc10barText("sandWeightText", trans.sandWeight);
  setRcc10barText("aggregateWeightText", trans.aggregateWeight);
  setRcc10barText("steelWeightText", trans.steelWeight);
  setRcc10barText("admixtureWeightText", trans.admixtureWeight);

  // cost table
  setRcc10barText("concreteCostText", trans.concreteCost);
  setRcc10barText("cementCostText", trans.cementCost);
  setRcc10barText("sandCostText", trans.sandCost);
  setRcc10barText("aggregateCostText", trans.aggregateCost);
  setRcc10barText("steelCostText", trans.steelCost);
  setRcc10barText("formworkCostText", trans.formworkCost);
  setRcc10barText("perM3CostText", trans.perCubicMeterCost);
  setRcc10barText("totalCostText", trans.totalCost);

  // footer
  setRcc10barText("speedText", trans.speed);
  setRcc10barText("batteryText", trans.battery);

  // conversion
  setRcc10barText("clickToConvertVolume", trans.clickToConvertVolume);
  setRcc10barText("clickToConvertWeight", trans.clickToConvertWeight);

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

  // bar arrangement options
  const barArrangementSelect = document.getElementById("barArrangement");
  if (barArrangementSelect) {
    const options = barArrangementSelect.options;
    if (options.length >= 4) {
      options[0].text = trans.fiveEachSide;
      options[1].text = trans.threeEachCorner;
      options[2].text = trans.fourCornerSixMid;
      options[3].text = trans.fiveCornerFiveMid;
    }
  }

  // chart
  if (window.rcc10barChart) {
    rcc10barChart.options.plugins.title.text = trans.chartTitle;
    rcc10barChart.data.labels = [
      trans.cement,
      trans.sand,
      trans.aggregate,
      trans.steel,
      trans.formworkCost,
    ];
    rcc10barChart.update();
  }
}

// تابع کمکی برای تنظیم متن
function setRcc10barText(elementId, text) {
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
function loadRcc10barSavedLanguage() {
  const savedLang = localStorage.getItem("preferredRcc10barLanguage");
  if (savedLang && rcc10barLanguages[savedLang]) {
    changeRcc10barLanguage(savedLang);

    // تنظیم select
    const langSelect = document.getElementById("rcc10barLanguageSelect");
    if (langSelect) {
      langSelect.value = savedLang;
    }
  }
}

// اجرا بعد از بارگذاری صفحه
document.addEventListener("DOMContentLoaded", function () {
  loadRcc10barSavedLanguage();
});
