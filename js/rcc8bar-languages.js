// فایل زبان‌های چندگانه برای محاسبۀ ستون ۸ سیخ (RCC 8Bar Column)
const rcc8barLanguages = {
  // ========== زبان دری (افغانستان) ==========
  prs: {
    // header
    appTitle: "محاسبۀ ستون ۸ سیخ RCC",
    appSubtitle: "محاسبۀ کامل ستون کانکریتی با ۸ سیخ اصلی و خاموت",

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
    mainBarDia: "قطر سیخ اصلی (d1)",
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
    fourEachSide: "۴ عدد در هر طرف",
    twoEachCorner: "۲ عدد در هر گوشه",
    threeEachSide: "۳ عدد در هر طرف",
    eightTotal: "۸ عدد مجموع",
  },

  // ========== زبان پشتو ==========
  pus: {
    // header
    appTitle: "د RCC ۸ بار ستنې محاسبه",
    appSubtitle: "د ۸ اصلي بارونو او خاموت سره د ستنې بشپړه محاسبه",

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
    mainBarDia: "د اصلي بار قطر (d1)",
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
    fourEachSide: "۴ په هر اړخ کې",
    twoEachCorner: "۲ په هر کونج کې",
    threeEachSide: "۳ په هر اړخ کې",
    eightTotal: "۸ ټول",
  },

  // ========== زبان انگلیسی ==========
  eng: {
    // header
    appTitle: "RCC 8Bar Column Calculator",
    appSubtitle:
      "Complete calculation for concrete column with 8 main bars and stirrups",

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
    mainBarDia: "Main Bar Diameter (d1)",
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
    fourEachSide: "4 on each side",
    twoEachCorner: "2 in each corner",
    threeEachSide: "3 on each side",
    eightTotal: "8 total",
  },
};

// زبان پیش‌فرض
let currentRcc8barLanguage = "prs"; // prs, pus, eng

// تابع تغییر زبان
function changeRcc8barLanguage(lang) {
  if (!rcc8barLanguages[lang]) {
    console.error("Language not supported:", lang);
    return;
  }

  currentRcc8barLanguage = lang;
  const trans = rcc8barLanguages[lang];

  // به‌روزرسانی تمام متن‌های صفحه
  updateRcc8barTextContent(trans);

  // ذخیره در localStorage
  localStorage.setItem("preferredRcc8barLanguage", lang);

  // نمایش پیام
  showRcc8barAlert(trans.success, "success");
}

// تابع به‌روزرسانی متن‌ها
function updateRcc8barTextContent(trans) {
  // header
  setRcc8barText("appTitle", trans.appTitle);
  setRcc8barText("appSubtitle", trans.appSubtitle);

  // menu
  setRcc8barText("menuQuantity", trans.quantity);
  setRcc8barText("menuRcc", trans.rcc);
  setRcc8barText("menuArea", trans.area);
  setRcc8barText("menuVolume", trans.volume);
  setRcc8barText("menuConvert", trans.convert);

  // sections
  setRcc8barText("columnDimensionsTitle", trans.columnDimensions);
  setRcc8barText("concreteMixTitle", trans.concreteMix);
  setRcc8barText("steelDetailsTitle", trans.steelDetails);
  setRcc8barText("pricesTitle", trans.prices);

  // labels
  setRcc8barText("sideALabel", trans.sideA);
  setRcc8barText("sideBLabel", trans.sideB);
  setRcc8barText("heightLabel", trans.height);
  setRcc8barText("cementLabel", trans.cement);
  setRcc8barText("sandLabel", trans.sand);
  setRcc8barText("aggregateLabel", trans.aggregate);
  setRcc8barText("quantityLabel", trans.quantity);
  setRcc8barText("dryVolumeLabel", trans.dryVolume);
  setRcc8barText("cementBagWeightLabel", trans.cementBagWeight);
  setRcc8barText("waterCementLabel", trans.waterCementRatio);
  setRcc8barText("admixtureLabel", trans.admixturePercent);
  setRcc8barText("mainBarDiaLabel", trans.mainBarDia);
  setRcc8barText("stirrupDiaLabel", trans.stirrupDia);
  setRcc8barText("stirrupSpacingLabel", trans.stirrupSpacing);
  setRcc8barText("overlapLabel", trans.overlap);
  setRcc8barText("coverLabel", trans.cover);
  setRcc8barText("lengthUnitLabel", trans.lengthUnit || trans.meter);
  setRcc8barText("gradeLabel", trans.grade);
  setRcc8barText("barArrangementLabel", trans.barArrangement);

  // buttons
  setRcc8barText("printBtn", trans.print);
  setRcc8barText("pdfBtn", trans.pdf);
  setRcc8barText("calculateBtn", trans.calculate);
  setRcc8barText("shareBtn", trans.share);
  setRcc8barText("saveBtn", trans.save);
  setRcc8barText("historyBtn", trans.history);

  // results tables headers
  setRcc8barText("materialTh", trans.material || "Material");
  setRcc8barText("quantityTh", trans.quantity);
  setRcc8barText("unitTh", trans.unit || "Unit");
  setRcc8barText("weightTh", trans.weight);
  setRcc8barText("costTh", trans.cost);

  // steel results
  setRcc8barText("steelVolumeText", trans.steelVolume);
  setRcc8barText("mainBarCutLengthText", trans.mainBarCutLength);
  setRcc8barText("mainBarNosText", trans.mainBarNos);
  setRcc8barText("mainBarWeightText", trans.mainBarWeight);
  setRcc8barText("stirrupCutLengthText", trans.stirrupCutLength);
  setRcc8barText("stirrupNosText", trans.stirrupNos);
  setRcc8barText("stirrupWeightText", trans.stirrupWeight);
  setRcc8barText("totalSteelWeightText", trans.totalSteelWeight);
  setRcc8barText("totalSteelCostText", trans.totalSteelCost);

  // volume table
  setRcc8barText("volumeText", trans.volume);
  setRcc8barText("dryVolumeText", trans.dryVolume);
  setRcc8barText("cementVolumeText", trans.cementVolume);
  setRcc8barText("sandVolumeText", trans.sandVolume);
  setRcc8barText("aggregateVolumeText", trans.aggregateVolume);
  setRcc8barText("formworkText", trans.formWork);
  setRcc8barText("cementBagsText", trans.cementBags);
  setRcc8barText("waterText", trans.water);

  // weight table
  setRcc8barText("concreteWeightText", trans.concreteWeight);
  setRcc8barText("cementWeightText", trans.cementWeight);
  setRcc8barText("sandWeightText", trans.sandWeight);
  setRcc8barText("aggregateWeightText", trans.aggregateWeight);
  setRcc8barText("steelWeightText", trans.steelWeight);
  setRcc8barText("admixtureWeightText", trans.admixtureWeight);

  // cost table
  setRcc8barText("concreteCostText", trans.concreteCost);
  setRcc8barText("cementCostText", trans.cementCost);
  setRcc8barText("sandCostText", trans.sandCost);
  setRcc8barText("aggregateCostText", trans.aggregateCost);
  setRcc8barText("steelCostText", trans.steelCost);
  setRcc8barText("formworkCostText", trans.formworkCost);
  setRcc8barText("perM3CostText", trans.perCubicMeterCost);
  setRcc8barText("totalCostText", trans.totalCost);

  // footer
  setRcc8barText("speedText", trans.speed);
  setRcc8barText("batteryText", trans.battery);

  // conversion
  setRcc8barText("clickToConvertVolume", trans.clickToConvertVolume);
  setRcc8barText("clickToConvertWeight", trans.clickToConvertWeight);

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
    if (options.length >= 3) {
      options[0].text = trans.fourEachSide;
      options[1].text = trans.twoEachCorner;
      options[2].text = trans.threeEachSide;
    }
  }

  // chart
  if (window.rcc8barChart) {
    rcc8barChart.options.plugins.title.text = trans.chartTitle;
    rcc8barChart.data.labels = [
      trans.cement,
      trans.sand,
      trans.aggregate,
      trans.steel,
      trans.formworkCost,
    ];
    rcc8barChart.update();
  }
}

// تابع کمکی برای تنظیم متن
function setRcc8barText(elementId, text) {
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
function loadRcc8barSavedLanguage() {
  const savedLang = localStorage.getItem("preferredRcc8barLanguage");
  if (savedLang && rcc8barLanguages[savedLang]) {
    changeRcc8barLanguage(savedLang);

    // تنظیم select
    const langSelect = document.getElementById("rcc8barLanguageSelect");
    if (langSelect) {
      langSelect.value = savedLang;
    }
  }
}

// اجرا بعد از بارگذاری صفحه
document.addEventListener("DOMContentLoaded", function () {
  loadRcc8barSavedLanguage();
});
