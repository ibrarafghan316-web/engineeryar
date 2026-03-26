// فایل زبان‌های چندگانه برای محاسبۀ بیم ۱۰ سیخ (RCC 10Bar Beam)
const rcc10barbeamLanguages = {
  // ========== زبان دری (افغانستان) ==========
  prs: {
    // header
    appTitle: "محاسبۀ بیم ۱۰ سیخ RCC",
    appSubtitle: "محاسبۀ کامل بیم کانکریتی با ۱۰ سیخ اصلی و خاموت",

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
    fiveBottomFiveTop: "۵ پایین + ۵ بالا",
    sixBottomFourTop: "۶ پایین + ۴ بالا",
    fourBottomSixTop: "۴ پایین + ۶ بالا",
    sevenBottomThreeTop: "۷ پایین + ۳ بالا",
    threeBottomSevenTop: "۳ پایین + ۷ بالا",
    eightBottomTwoTop: "۸ پایین + ۲ بالا",
    twoBottomEightTop: "۲ پایین + ۸ بالا",
  },

  // ========== زبان پشتو ==========
  pus: {
    // header
    appTitle: "د RCC ۱۰ بار بیم محاسبه",
    appSubtitle: "د ۱۰ اصلي بارونو او خاموت سره د بیم بشپړه محاسبه",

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
    fiveBottomFiveTop: "۵ لاندې + ۵ پورته",
    sixBottomFourTop: "۶ لاندې + ۴ پورته",
    fourBottomSixTop: "۴ لاندې + ۶ پورته",
    sevenBottomThreeTop: "۷ لاندې + ۳ پورته",
    threeBottomSevenTop: "۳ لاندې + ۷ پورته",
    eightBottomTwoTop: "۸ لاندې + ۲ پورته",
    twoBottomEightTop: "۲ لاندې + ۸ پورته",
  },

  // ========== زبان انگلیسی ==========
  eng: {
    // header
    appTitle: "RCC 10Bar Beam Calculator",
    appSubtitle:
      "Complete calculation for concrete beam with 10 main bars and stirrups",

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
    fiveBottomFiveTop: "5 bottom + 5 top",
    sixBottomFourTop: "6 bottom + 4 top",
    fourBottomSixTop: "4 bottom + 6 top",
    sevenBottomThreeTop: "7 bottom + 3 top",
    threeBottomSevenTop: "3 bottom + 7 top",
    eightBottomTwoTop: "8 bottom + 2 top",
    twoBottomEightTop: "2 bottom + 8 top",
  },
};

// زبان پیش‌فرض
let currentRcc10barbeamLanguage = "prs"; // prs, pus, eng

// تابع تغییر زبان
function changeRcc10barbeamLanguage(lang) {
  if (!rcc10barbeamLanguages[lang]) {
    console.error("Language not supported:", lang);
    return;
  }

  currentRcc10barbeamLanguage = lang;
  const trans = rcc10barbeamLanguages[lang];

  // به‌روزرسانی تمام متن‌های صفحه
  updateRcc10barbeamTextContent(trans);

  // ذخیره در localStorage
  localStorage.setItem("preferredRcc10barbeamLanguage", lang);

  // نمایش پیام
  showRcc10barbeamAlert(trans.success, "success");
}

// تابع به‌روزرسانی متن‌ها
function updateRcc10barbeamTextContent(trans) {
  // header
  setRcc10barbeamText("appTitle", trans.appTitle);
  setRcc10barbeamText("appSubtitle", trans.appSubtitle);

  // menu
  setRcc10barbeamText("menuQuantity", trans.quantity);
  setRcc10barbeamText("menuRcc", trans.rcc);
  setRcc10barbeamText("menuArea", trans.area);
  setRcc10barbeamText("menuVolume", trans.volume);
  setRcc10barbeamText("menuConvert", trans.convert);

  // sections
  setRcc10barbeamText("beamDimensionsTitle", trans.beamDimensions);
  setRcc10barbeamText("concreteMixTitle", trans.concreteMix);
  setRcc10barbeamText("steelDetailsTitle", trans.steelDetails);
  setRcc10barbeamText("pricesTitle", trans.prices);

  // labels
  setRcc10barbeamText("sideALabel", trans.sideA);
  setRcc10barbeamText("sideBLabel", trans.sideB);
  setRcc10barbeamText("lengthLabel", trans.length);
  setRcc10barbeamText("cementLabel", trans.cement);
  setRcc10barbeamText("sandLabel", trans.sand);
  setRcc10barbeamText("aggregateLabel", trans.aggregate);
  setRcc10barbeamText("quantityLabel", trans.quantity);
  setRcc10barbeamText("dryVolumeLabel", trans.dryVolume);
  setRcc10barbeamText("cementBagWeightLabel", trans.cementBagWeight);
  setRcc10barbeamText("waterCementLabel", trans.waterCementRatio);
  setRcc10barbeamText("admixtureLabel", trans.admixturePercent);
  setRcc10barbeamText("mainBarDiaLabel", trans.mainBarDia);
  setRcc10barbeamText("stirrupDiaLabel", trans.stirrupDia);
  setRcc10barbeamText("stirrupSpacingLabel", trans.stirrupSpacing);
  setRcc10barbeamText("overlapLabel", trans.overlap);
  setRcc10barbeamText("coverLabel", trans.cover);
  setRcc10barbeamText("lengthUnitLabel", trans.lengthUnit || trans.meter);
  setRcc10barbeamText("gradeLabel", trans.grade);
  setRcc10barbeamText("beamTypeLabel", trans.beamType);
  setRcc10barbeamText("barArrangementLabel", trans.barArrangement);

  // buttons
  setRcc10barbeamText("printBtn", trans.print);
  setRcc10barbeamText("pdfBtn", trans.pdf);
  setRcc10barbeamText("calculateBtn", trans.calculate);
  setRcc10barbeamText("shareBtn", trans.share);
  setRcc10barbeamText("saveBtn", trans.save);
  setRcc10barbeamText("historyBtn", trans.history);

  // results tables headers
  setRcc10barbeamText("materialTh", trans.material || "Material");
  setRcc10barbeamText("quantityTh", trans.quantity);
  setRcc10barbeamText("unitTh", trans.unit || "Unit");
  setRcc10barbeamText("weightTh", trans.weight);
  setRcc10barbeamText("costTh", trans.cost);

  // steel results
  setRcc10barbeamText("steelVolumeText", trans.steelVolume);
  setRcc10barbeamText("mainBarCutLengthText", trans.mainBarCutLength);
  setRcc10barbeamText("mainBarNosText", trans.mainBarNos);
  setRcc10barbeamText("mainBarWeightText", trans.mainBarWeight);
  setRcc10barbeamText("stirrupCutLengthText", trans.stirrupCutLength);
  setRcc10barbeamText("stirrupNosText", trans.stirrupNos);
  setRcc10barbeamText("stirrupWeightText", trans.stirrupWeight);
  setRcc10barbeamText("totalSteelWeightText", trans.totalSteelWeight);
  setRcc10barbeamText("totalSteelCostText", trans.totalSteelCost);

  // volume table
  setRcc10barbeamText("volumeText", trans.volume);
  setRcc10barbeamText("dryVolumeText", trans.dryVolume);
  setRcc10barbeamText("cementVolumeText", trans.cementVolume);
  setRcc10barbeamText("sandVolumeText", trans.sandVolume);
  setRcc10barbeamText("aggregateVolumeText", trans.aggregateVolume);
  setRcc10barbeamText("formworkText", trans.formWork);
  setRcc10barbeamText("cementBagsText", trans.cementBags);
  setRcc10barbeamText("waterText", trans.water);

  // weight table
  setRcc10barbeamText("concreteWeightText", trans.concreteWeight);
  setRcc10barbeamText("cementWeightText", trans.cementWeight);
  setRcc10barbeamText("sandWeightText", trans.sandWeight);
  setRcc10barbeamText("aggregateWeightText", trans.aggregateWeight);
  setRcc10barbeamText("steelWeightText", trans.steelWeight);
  setRcc10barbeamText("admixtureWeightText", trans.admixtureWeight);

  // cost table
  setRcc10barbeamText("concreteCostText", trans.concreteCost);
  setRcc10barbeamText("cementCostText", trans.cementCost);
  setRcc10barbeamText("sandCostText", trans.sandCost);
  setRcc10barbeamText("aggregateCostText", trans.aggregateCost);
  setRcc10barbeamText("steelCostText", trans.steelCost);
  setRcc10barbeamText("formworkCostText", trans.formworkCost);
  setRcc10barbeamText("perM3CostText", trans.perCubicMeterCost);
  setRcc10barbeamText("totalCostText", trans.totalCost);

  // footer
  setRcc10barbeamText("speedText", trans.speed);
  setRcc10barbeamText("batteryText", trans.battery);

  // conversion
  setRcc10barbeamText("clickToConvertVolume", trans.clickToConvertVolume);
  setRcc10barbeamText("clickToConvertWeight", trans.clickToConvertWeight);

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
    if (options.length >= 7) {
      options[0].text = trans.fiveBottomFiveTop;
      options[1].text = trans.sixBottomFourTop;
      options[2].text = trans.fourBottomSixTop;
      options[3].text = trans.sevenBottomThreeTop;
      options[4].text = trans.threeBottomSevenTop;
      options[5].text = trans.eightBottomTwoTop;
      options[6].text = trans.twoBottomEightTop;
    }
  }

  // chart
  if (window.rcc10barbeamChart) {
    rcc10barbeamChart.options.plugins.title.text = trans.chartTitle;
    rcc10barbeamChart.data.labels = [
      trans.cement,
      trans.sand,
      trans.aggregate,
      trans.steel,
      trans.formworkCost,
    ];
    rcc10barbeamChart.update();
  }
}

// تابع کمکی برای تنظیم متن
function setRcc10barbeamText(elementId, text) {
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
function loadRcc10barbeamSavedLanguage() {
  const savedLang = localStorage.getItem("preferredRcc10barbeamLanguage");
  if (savedLang && rcc10barbeamLanguages[savedLang]) {
    changeRcc10barbeamLanguage(savedLang);

    // تنظیم select
    const langSelect = document.getElementById("rcc10barbeamLanguageSelect");
    if (langSelect) {
      langSelect.value = savedLang;
    }
  }
}

// اجرا بعد از بارگذاری صفحه
document.addEventListener("DOMContentLoaded", function () {
  loadRcc10barbeamSavedLanguage();
});
