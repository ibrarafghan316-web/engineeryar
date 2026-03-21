// فایل زبان‌های چندگانه برای محاسبۀ راه‌پله (Stair)
const stairLanguages = {
  // ========== زبان دری (افغانستان) ==========
  prs: {
    // header
    appTitle: "محاسبۀ راه‌پله",
    appSubtitle:
      "محاسبۀ کامل ابعاد، تعداد قدم‌ها، حجم کانکریت و فولاد برای راه‌پله",

    // units
    meter: "متر",
    centimeter: "سانتیمتر",
    millimeter: "ملی‌متر",
    foot: "فوت",

    // sections
    stairDimensions: "ابعاد راه‌پله",
    stepDimensions: "ابعاد قدم",
    concreteMix: "نسبت مخلوط کانکریت",
    steelDetails: "مشخصات فولاد",
    prices: "قیمت‌ها (اختیاری)",
    results: "نتایج",
    history: "تاریخچه محاسبات",

    // labels
    floorHeight: "ارتفاع کف تا کف",
    stairLength: "طولی راه‌پله",
    stairWidth: "عرض راه‌پله",
    riserHeight: "بلندی قدم (Riser)",
    treadDepth: "عمق قدم (Tread)",
    stepThickness: "ضخامت قدم",
    waistSlabThickness: "ضخامت دال میانی",
    numberOfSteps: "تعداد قدم‌ها",
    landingLength: "طولی پاگرد",
    landingWidth: "عرض پاگرد",
    hasLanding: "دارای پاگرد",

    cement: "سیمنت",
    sand: "ریگ",
    aggregate: "جغل",
    quantity: "تعداد",
    dryVolume: "حجم خشک",
    cementBagWeight: "وزن بوری سیمنت",
    waterCementRatio: "نسبت آب به سیمنت",
    admixturePercent: "فیصدیadmixture",

    mainBarDia: "قطر سیخ اصلی",
    distributionBarDia: "قطر سیخ توزیع",
    stirrupDia: "قطر خاموت",
    barSpacing: "فاصله سیخها",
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

    // results
    numberOfStepsResult: "تعداد قدم‌ها",
    totalSteps: "مجموع قدم‌ها",
    stairAngle: "زاویه راه‌پله",
    stringerLength: "طولی شلنگ (Stringer)",
    concreteVolume: "حجم کانکریت",
    steelVolume: "حجم فولاد",
    steelWeight: "وزن فولاد",
    formworkArea: "مساحت فارم ورک",

    // steel results
    mainBarCutLength: "طول برش سیخ اصلی",
    mainBarNos: "تعداد سیخ اصلی",
    mainBarWeight: "وزن سیخ اصلی",
    distBarCutLength: "طول برش سیخ توزیع",
    distBarNos: "تعداد سیخ توزیع",
    distBarWeight: "وزن سیخ توزیع",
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
    degrees: "درجه",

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

    // stair specific
    stairType: "نوع راه‌پله",
    straight: "راست",
    lShaped: "L شکل",
    uShaped: "U شکل",
    spiral: "حلزونی",
    withLanding: "با پاگرد",
    withoutLanding: "بدون پاگرد",
  },

  // ========== زبان پشتو ==========
  pus: {
    // header
    appTitle: "د زینې محاسبه",
    appSubtitle:
      "د اندازو، د ګامونو شمېر، د کنکریټ حجم او فولادو بشپړه محاسبه د زینې لپاره",

    // units
    meter: "متر",
    centimeter: "سانتي متر",
    millimeter: "ملی متر",
    foot: "فوټ",

    // sections
    stairDimensions: "د زینې اندازه‌ګانې",
    stepDimensions: "د ګام اندازه‌ګانې",
    concreteMix: "د کنکریټ مخلوط نسبت",
    steelDetails: "د فولادو مشخصات",
    prices: "بیې (اختیاري)",
    results: "پایلې",
    history: "پخوانۍ محاسبې",

    // labels
    floorHeight: "د پوړ څخه تر پوړ پورې لوړوالی",
    stairLength: "د زینې اوږدوالی",
    stairWidth: "د زینې پلنوالی",
    riserHeight: "د ګام لوړوالی (Riser)",
    treadDepth: "د ګام ژوروالی (Tread)",
    stepThickness: "د ګام ضخامت",
    waistSlabThickness: "د منځني دال ضخامت",
    numberOfSteps: "د ګامونو شمېر",
    landingLength: "د پاګرد اوږدوالی",
    landingWidth: "د پاګرد پلنوالی",
    hasLanding: "پاګرد لري",

    cement: "سیمنټ",
    sand: "شګه",
    aggregate: "جغل",
    quantity: "تعداد",
    dryVolume: "خشک حجم",
    cementBagWeight: "د سیمنټ د بوجۍ وزن",
    waterCementRatio: "د اوبو او سیمنټ تناسب",
    admixturePercent: "دadmixture فیصدي",

    mainBarDia: "د اصلي بار قطر",
    distributionBarDia: "د توزیع بار قطر",
    stirrupDia: "د خاموت قطر",
    barSpacing: "د بارونو واټن",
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

    // results
    numberOfStepsResult: "د ګامونو شمېر",
    totalSteps: "ټول ګامونه",
    stairAngle: "د زینې زاویه",
    stringerLength: "د شلنګ اوږدوالی (Stringer)",
    concreteVolume: "د کنکریټ حجم",
    steelVolume: "د فولادو حجم",
    steelWeight: "د فولادو وزن",
    formworkArea: "د فارم ورک ساحه",

    // steel results
    mainBarCutLength: "د اصلي بار پرې کولو اوږدوالی",
    mainBarNos: "د اصلي بارونو شمېر",
    mainBarWeight: "د اصلي بار وزن",
    distBarCutLength: "د توزیع بار پرې کولو اوږدوالی",
    distBarNos: "د توزیع بارونو شمېر",
    distBarWeight: "د توزیع بار وزن",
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
    degrees: "درجه",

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

    // stair specific
    stairType: "د زینې ډول",
    straight: "نېغه",
    lShaped: "L شکل",
    uShaped: "U شکل",
    spiral: "حلزوني",
    withLanding: "د پاګرد سره",
    withoutLanding: "د پاګرد پرته",
  },

  // ========== زبان انگلیسی ==========
  eng: {
    // header
    appTitle: "Stair Calculator",
    appSubtitle:
      "Complete calculation for stair dimensions, steps, concrete volume and steel reinforcement",

    // units
    meter: "m",
    centimeter: "cm",
    millimeter: "mm",
    foot: "ft",

    // sections
    stairDimensions: "Stair Dimensions",
    stepDimensions: "Step Dimensions",
    concreteMix: "Concrete Mix Ratio",
    steelDetails: "Steel Details",
    prices: "Prices (Optional)",
    results: "Results",
    history: "Calculation History",

    // labels
    floorHeight: "Floor to Floor Height",
    stairLength: "Stair Length",
    stairWidth: "Stair Width",
    riserHeight: "Riser Height",
    treadDepth: "Tread Depth",
    stepThickness: "Step Thickness",
    waistSlabThickness: "Waist Slab Thickness",
    numberOfSteps: "Number of Steps",
    landingLength: "Landing Length",
    landingWidth: "Landing Width",
    hasLanding: "Has Landing",

    cement: "Cement",
    sand: "Sand",
    aggregate: "Aggregate",
    quantity: "Quantity",
    dryVolume: "Dry Volume",
    cementBagWeight: "Cement Bag Weight",
    waterCementRatio: "Water Cement Ratio",
    admixturePercent: "Admixture Percent",

    mainBarDia: "Main Bar Diameter",
    distributionBarDia: "Distribution Bar Diameter",
    stirrupDia: "Stirrup Diameter",
    barSpacing: "Bar Spacing",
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

    // results
    numberOfStepsResult: "Number of Steps",
    totalSteps: "Total Steps",
    stairAngle: "Stair Angle",
    stringerLength: "Stringer Length",
    concreteVolume: "Concrete Volume",
    steelVolume: "Steel Volume",
    steelWeight: "Steel Weight",
    formworkArea: "Formwork Area",

    // steel results
    mainBarCutLength: "Main Bar Cut Length",
    mainBarNos: "Number of Main Bars",
    mainBarWeight: "Main Bar Weight",
    distBarCutLength: "Distribution Bar Cut Length",
    distBarNos: "Number of Distribution Bars",
    distBarWeight: "Distribution Bar Weight",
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
    degrees: "degrees",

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

    // stair specific
    stairType: "Stair Type",
    straight: "Straight",
    lShaped: "L-Shaped",
    uShaped: "U-Shaped",
    spiral: "Spiral",
    withLanding: "With Landing",
    withoutLanding: "Without Landing",
  },
};

// زبان پیش‌فرض
let currentStairLanguage = "prs"; // prs, pus, eng

// تابع تغییر زبان
function changeStairLanguage(lang) {
  if (!stairLanguages[lang]) {
    console.error("Language not supported:", lang);
    return;
  }

  currentStairLanguage = lang;
  const trans = stairLanguages[lang];

  // به‌روزرسانی تمام متن‌های صفحه
  updateStairTextContent(trans);

  // ذخیره در localStorage
  localStorage.setItem("preferredStairLanguage", lang);

  // نمایش پیام
  showStairAlert(trans.success, "success");
}

// تابع به‌روزرسانی متن‌ها
function updateStairTextContent(trans) {
  // header
  setStairText("appTitle", trans.appTitle);
  setStairText("appSubtitle", trans.appSubtitle);

  // menu
  setStairText("menuQuantity", trans.quantity);
  setStairText("menuRcc", trans.rcc);
  setStairText("menuArea", trans.area);
  setStairText("menuVolume", trans.volume);
  setStairText("menuConvert", trans.convert);

  // sections
  setStairText("stairDimensionsTitle", trans.stairDimensions);
  setStairText("stepDimensionsTitle", trans.stepDimensions);
  setStairText("concreteMixTitle", trans.concreteMix);
  setStairText("steelDetailsTitle", trans.steelDetails);
  setStairText("pricesTitle", trans.prices);

  // labels
  setStairText("floorHeightLabel", trans.floorHeight);
  setStairText("stairLengthLabel", trans.stairLength);
  setStairText("stairWidthLabel", trans.stairWidth);
  setStairText("riserHeightLabel", trans.riserHeight);
  setStairText("treadDepthLabel", trans.treadDepth);
  setStairText("stepThicknessLabel", trans.stepThickness);
  setStairText("waistSlabThicknessLabel", trans.waistSlabThickness);
  setStairText("landingLengthLabel", trans.landingLength);
  setStairText("landingWidthLabel", trans.landingWidth);
  setStairText("hasLandingLabel", trans.hasLanding);

  setStairText("cementLabel", trans.cement);
  setStairText("sandLabel", trans.sand);
  setStairText("aggregateLabel", trans.aggregate);
  setStairText("quantityLabel", trans.quantity);
  setStairText("dryVolumeLabel", trans.dryVolume);
  setStairText("cementBagWeightLabel", trans.cementBagWeight);
  setStairText("waterCementLabel", trans.waterCementRatio);
  setStairText("admixtureLabel", trans.admixturePercent);

  setStairText("mainBarDiaLabel", trans.mainBarDia);
  setStairText("distributionBarDiaLabel", trans.distributionBarDia);
  setStairText("stirrupDiaLabel", trans.stirrupDia);
  setStairText("barSpacingLabel", trans.barSpacing);
  setStairText("coverLabel", trans.cover);

  setStairText("lengthUnitLabel", trans.lengthUnit || trans.meter);
  setStairText("gradeLabel", trans.grade);
  setStairText("stairTypeLabel", trans.stairType);

  // buttons
  setStairText("printBtn", trans.print);
  setStairText("pdfBtn", trans.pdf);
  setStairText("calculateBtn", trans.calculate);
  setStairText("shareBtn", trans.share);
  setStairText("saveBtn", trans.save);
  setStairText("historyBtn", trans.history);

  // results
  setStairText("numberOfStepsResult", trans.numberOfStepsResult);
  setStairText("totalSteps", trans.totalSteps);
  setStairText("stairAngle", trans.stairAngle);
  setStairText("stringerLength", trans.stringerLength);
  setStairText("concreteVolume", trans.concreteVolume);

  // results tables headers
  setStairText("materialTh", trans.material || "Material");
  setStairText("quantityTh", trans.quantity);
  setStairText("unitTh", trans.unit || "Unit");
  setStairText("weightTh", trans.weight);
  setStairText("costTh", trans.cost);

  // steel results
  setStairText("mainBarCutLengthText", trans.mainBarCutLength);
  setStairText("mainBarNosText", trans.mainBarNos);
  setStairText("mainBarWeightText", trans.mainBarWeight);
  setStairText("distBarCutLengthText", trans.distBarCutLength);
  setStairText("distBarNosText", trans.distBarNos);
  setStairText("distBarWeightText", trans.distBarWeight);
  setStairText("stirrupCutLengthText", trans.stirrupCutLength);
  setStairText("stirrupNosText", trans.stirrupNos);
  setStairText("stirrupWeightText", trans.stirrupWeight);
  setStairText("totalSteelWeightText", trans.totalSteelWeight);
  setStairText("totalSteelCostText", trans.totalSteelCost);

  // volume table
  setStairText("volumeText", trans.volume);
  setStairText("dryVolumeText", trans.dryVolume);
  setStairText("cementVolumeText", trans.cementVolume);
  setStairText("sandVolumeText", trans.sandVolume);
  setStairText("aggregateVolumeText", trans.aggregateVolume);
  setStairText("formworkText", trans.formWork);
  setStairText("cementBagsText", trans.cementBags);
  setStairText("waterText", trans.water);

  // weight table
  setStairText("concreteWeightText", trans.concreteWeight);
  setStairText("cementWeightText", trans.cementWeight);
  setStairText("sandWeightText", trans.sandWeight);
  setStairText("aggregateWeightText", trans.aggregateWeight);
  setStairText("steelWeightText", trans.steelWeight);
  setStairText("admixtureWeightText", trans.admixtureWeight);

  // cost table
  setStairText("concreteCostText", trans.concreteCost);
  setStairText("cementCostText", trans.cementCost);
  setStairText("sandCostText", trans.sandCost);
  setStairText("aggregateCostText", trans.aggregateCost);
  setStairText("steelCostText", trans.steelCost);
  setStairText("formworkCostText", trans.formworkCost);
  setStairText("perM3CostText", trans.perCubicMeterCost);
  setStairText("totalCostText", trans.totalCost);

  // footer
  setStairText("speedText", trans.speed);
  setStairText("batteryText", trans.battery);

  // conversion
  setStairText("clickToConvertVolume", trans.clickToConvertVolume);
  setStairText("clickToConvertWeight", trans.clickToConvertWeight);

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

  // stair type options
  const stairTypeSelect = document.getElementById("stairType");
  if (stairTypeSelect) {
    const options = stairTypeSelect.options;
    if (options.length >= 4) {
      options[0].text = trans.straight;
      options[1].text = trans.lShaped;
      options[2].text = trans.uShaped;
      options[3].text = trans.spiral;
    }
  }

  // chart
  if (window.stairChart) {
    stairChart.options.plugins.title.text = trans.chartTitle;
    stairChart.data.labels = [
      trans.cement,
      trans.sand,
      trans.aggregate,
      trans.steel,
      trans.formworkCost,
    ];
    stairChart.update();
  }
}

// تابع کمکی برای تنظیم متن
function setStairText(elementId, text) {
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
function loadStairSavedLanguage() {
  const savedLang = localStorage.getItem("preferredStairLanguage");
  if (savedLang && stairLanguages[savedLang]) {
    changeStairLanguage(savedLang);

    // تنظیم select
    const langSelect = document.getElementById("stairLanguageSelect");
    if (langSelect) {
      langSelect.value = savedLang;
    }
  }
}

// اجرا بعد از بارگذاری صفحه
document.addEventListener("DOMContentLoaded", function () {
  loadStairSavedLanguage();
});
