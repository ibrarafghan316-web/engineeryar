// فایل زبان‌های چندگانه برای محاسبۀ بیم ۸ سیخ (RCC 8Bar Beam)
const rcc8barbeamLanguages = {
  // ========== زبان دری (افغانستان) ==========
  prs: {
    // header
    appTitle: "محاسبۀ بیم ۸ سیخ RCC",
    appSubtitle: "محاسبۀ کامل بیم کانکریتی با ۸ سیخ اصلی و خاموت",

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

    // beam specific
    beamType: "نوع بیم",
    simplySupported: "تکیه گاه ساده",
    cantilever: "طره‌ای",
    continuous: "پیوسته",
    bottomBars: "سیخهای پایین",
    topBars: "سیخهای بالا",
    barArrangement: "چیدمان سیخها",
    fourBottomFourTop: "۴ پایین + ۴ بالا",
    fiveBottomThreeTop: "۵ پایین + ۳ بالا",
    threeBottomFiveTop: "۳ پایین + ۵ بالا",
    sixBottomTwoTop: "۶ پایین + ۲ بالا",
    twoBottomSixTop: "۲ پایین + ۶ بالا",
  },

  // ========== زبان پشتو ==========
  pus: {
    // header
    appTitle: "د RCC ۸ بار بیم محاسبه",
    appSubtitle: "د ۸ اصلي بارونو او خاموت سره د بیم بشپړه محاسبه",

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

    // beam specific
    beamType: "د بیم ډول",
    simplySupported: "ساده تکیه",
    cantilever: "طره‌ای",
    continuous: "پرله پسې",
    bottomBars: "لاندیني بارونه",
    topBars: "پورتنۍ بارونه",
    barArrangement: "د بارونو ترتیب",
    fourBottomFourTop: "۴ لاندې + ۴ پورته",
    fiveBottomThreeTop: "۵ لاندې + ۳ پورته",
    threeBottomFiveTop: "۳ لاندې + ۵ پورته",
    sixBottomTwoTop: "۶ لاندې + ۲ پورته",
    twoBottomSixTop: "۲ لاندې + ۶ پورته",
  },

  // ========== زبان انگلیسی ==========
  eng: {
    // header
    appTitle: "RCC 8Bar Beam Calculator",
    appSubtitle:
      "Complete calculation for concrete beam with 8 main bars and stirrups",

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

    // beam specific
    beamType: "Beam Type",
    simplySupported: "Simply Supported",
    cantilever: "Cantilever",
    continuous: "Continuous",
    bottomBars: "Bottom Bars",
    topBars: "Top Bars",
    barArrangement: "Bar Arrangement",
    fourBottomFourTop: "4 bottom + 4 top",
    fiveBottomThreeTop: "5 bottom + 3 top",
    threeBottomFiveTop: "3 bottom + 5 top",
    sixBottomTwoTop: "6 bottom + 2 top",
    twoBottomSixTop: "2 bottom + 6 top",
  },
};

// زبان پیش‌فرض
let currentRcc8barbeamLanguage = "prs"; // prs, pus, eng

// تابع تغییر زبان
function changeRcc8barbeamLanguage(lang) {
  if (!rcc8barbeamLanguages[lang]) {
    console.error("Language not supported:", lang);
    return;
  }

  currentRcc8barbeamLanguage = lang;
  const trans = rcc8barbeamLanguages[lang];

  // به‌روزرسانی تمام متن‌های صفحه
  updateRcc8barbeamTextContent(trans);

  // ذخیره در localStorage
  localStorage.setItem("preferredRcc8barbeamLanguage", lang);

  // نمایش پیام
  showRcc8barbeamAlert(trans.success, "success");
}

// تابع به‌روزرسانی متن‌ها
function updateRcc8barbeamTextContent(trans) {
  // header
  setRcc8barbeamText("appTitle", trans.appTitle);
  setRcc8barbeamText("appSubtitle", trans.appSubtitle);

  // menu
  setRcc8barbeamText("menuQuantity", trans.quantity);
  setRcc8barbeamText("menuRcc", trans.rcc);
  setRcc8barbeamText("menuArea", trans.area);
  setRcc8barbeamText("menuVolume", trans.volume);
  setRcc8barbeamText("menuConvert", trans.convert);

  // sections
  setRcc8barbeamText("beamDimensionsTitle", trans.beamDimensions);
  setRcc8barbeamText("concreteMixTitle", trans.concreteMix);
  setRcc8barbeamText("steelDetailsTitle", trans.steelDetails);
  setRcc8barbeamText("pricesTitle", trans.prices);

  // labels
  setRcc8barbeamText("sideALabel", trans.sideA);
  setRcc8barbeamText("sideBLabel", trans.sideB);
  setRcc8barbeamText("lengthLabel", trans.length);
  setRcc8barbeamText("cementLabel", trans.cement);
  setRcc8barbeamText("sandLabel", trans.sand);
  setRcc8barbeamText("aggregateLabel", trans.aggregate);
  setRcc8barbeamText("quantityLabel", trans.quantity);
  setRcc8barbeamText("dryVolumeLabel", trans.dryVolume);
  setRcc8barbeamText("cementBagWeightLabel", trans.cementBagWeight);
  setRcc8barbeamText("waterCementLabel", trans.waterCementRatio);
  setRcc8barbeamText("admixtureLabel", trans.admixturePercent);
  setRcc8barbeamText("mainBarDiaLabel", trans.mainBarDia);
  setRcc8barbeamText("stirrupDiaLabel", trans.stirrupDia);
  setRcc8barbeamText("stirrupSpacingLabel", trans.stirrupSpacing);
  setRcc8barbeamText("overlapLabel", trans.overlap);
  setRcc8barbeamText("coverLabel", trans.cover);
  setRcc8barbeamText("lengthUnitLabel", trans.lengthUnit || trans.meter);
  setRcc8barbeamText("gradeLabel", trans.grade);
  setRcc8barbeamText("beamTypeLabel", trans.beamType);
  setRcc8barbeamText("barArrangementLabel", trans.barArrangement);

  // buttons
  setRcc8barbeamText("printBtn", trans.print);
  setRcc8barbeamText("pdfBtn", trans.pdf);
  setRcc8barbeamText("calculateBtn", trans.calculate);
  setRcc8barbeamText("shareBtn", trans.share);
  setRcc8barbeamText("saveBtn", trans.save);
  setRcc8barbeamText("historyBtn", trans.history);

  // results tables headers
  setRcc8barbeamText("materialTh", trans.material || "Material");
  setRcc8barbeamText("quantityTh", trans.quantity);
  setRcc8barbeamText("unitTh", trans.unit || "Unit");
  setRcc8barbeamText("weightTh", trans.weight);
  setRcc8barbeamText("costTh", trans.cost);

  // steel results
  setRcc8barbeamText("steelVolumeText", trans.steelVolume);
  setRcc8barbeamText("mainBarCutLengthText", trans.mainBarCutLength);
  setRcc8barbeamText("mainBarNosText", trans.mainBarNos);
  setRcc8barbeamText("mainBarWeightText", trans.mainBarWeight);
  setRcc8barbeamText("stirrupCutLengthText", trans.stirrupCutLength);
  setRcc8barbeamText("stirrupNosText", trans.stirrupNos);
  setRcc8barbeamText("stirrupWeightText", trans.stirrupWeight);
  setRcc8barbeamText("totalSteelWeightText", trans.totalSteelWeight);
  setRcc8barbeamText("totalSteelCostText", trans.totalSteelCost);

  // volume table
  setRcc8barbeamText("volumeText", trans.volume);
  setRcc8barbeamText("dryVolumeText", trans.dryVolume);
  setRcc8barbeamText("cementVolumeText", trans.cementVolume);
  setRcc8barbeamText("sandVolumeText", trans.sandVolume);
  setRcc8barbeamText("aggregateVolumeText", trans.aggregateVolume);
  setRcc8barbeamText("formworkText", trans.formWork);
  setRcc8barbeamText("cementBagsText", trans.cementBags);
  setRcc8barbeamText("waterText", trans.water);

  // weight table
  setRcc8barbeamText("concreteWeightText", trans.concreteWeight);
  setRcc8barbeamText("cementWeightText", trans.cementWeight);
  setRcc8barbeamText("sandWeightText", trans.sandWeight);
  setRcc8barbeamText("aggregateWeightText", trans.aggregateWeight);
  setRcc8barbeamText("steelWeightText", trans.steelWeight);
  setRcc8barbeamText("admixtureWeightText", trans.admixtureWeight);

  // cost table
  setRcc8barbeamText("concreteCostText", trans.concreteCost);
  setRcc8barbeamText("cementCostText", trans.cementCost);
  setRcc8barbeamText("sandCostText", trans.sandCost);
  setRcc8barbeamText("aggregateCostText", trans.aggregateCost);
  setRcc8barbeamText("steelCostText", trans.steelCost);
  setRcc8barbeamText("formworkCostText", trans.formworkCost);
  setRcc8barbeamText("perM3CostText", trans.perCubicMeterCost);
  setRcc8barbeamText("totalCostText", trans.totalCost);

  // footer
  setRcc8barbeamText("speedText", trans.speed);
  setRcc8barbeamText("batteryText", trans.battery);

  // conversion
  setRcc8barbeamText("clickToConvertVolume", trans.clickToConvertVolume);
  setRcc8barbeamText("clickToConvertWeight", trans.clickToConvertWeight);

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
    if (options.length >= 5) {
      options[0].text = trans.fourBottomFourTop;
      options[1].text = trans.fiveBottomThreeTop;
      options[2].text = trans.threeBottomFiveTop;
      options[3].text = trans.sixBottomTwoTop;
      options[4].text = trans.twoBottomSixTop;
    }
  }

  // chart
  if (window.rcc8barbeamChart) {
    rcc8barbeamChart.options.plugins.title.text = trans.chartTitle;
    rcc8barbeamChart.data.labels = [
      trans.cement,
      trans.sand,
      trans.aggregate,
      trans.steel,
      trans.formworkCost,
    ];
    rcc8barbeamChart.update();
  }
}

// تابع کمکی برای تنظیم متن
function setRcc8barbeamText(elementId, text) {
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
function loadRcc8barbeamSavedLanguage() {
  const savedLang = localStorage.getItem("preferredRcc8barbeamLanguage");
  if (savedLang && rcc8barbeamLanguages[savedLang]) {
    changeRcc8barbeamLanguage(savedLang);

    // تنظیم select
    const langSelect = document.getElementById("rcc8barbeamLanguageSelect");
    if (langSelect) {
      langSelect.value = savedLang;
    }
  }
}

// اجرا بعد از بارگذاری صفحه
document.addEventListener("DOMContentLoaded", function () {
  loadRcc8barbeamSavedLanguage();
});
