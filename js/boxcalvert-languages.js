// فایل زبان‌های چندگانه برای محاسبۀ باکس کالورت (Box Calvert)
const boxCalvertLanguages = {
  // ========== زبان دری (افغانستان) ==========
  prs: {
    // header
    appTitle: "محاسبۀ باکس کالورت",
    appSubtitle: "محاسبۀ ابعاد، حجم و ظرفیت جریان باکس کالورت (کالورت جعبه‌ای)",

    // units
    meter: "متر",
    centimeter: "سانتیمتر",
    millimeter: "ملی‌متر",
    foot: "فوت",
    inch: "انچ",

    // sections
    boxDimensions: "ابعاد باکس کالورت",
    wallDimensions: "ابعاد دیوارها",
    flowDetails: "مشخصات جریان",
    materialDetails: "مشخصات مصالح",
    prices: "قیمت‌ها (اختیاری)",
    results: "نتایج",
    history: "تاریخچه محاسبات",

    // labels
    clearSpan: "دهانۀ خالص (عرض داخلی)",
    clearHeight: "ارتفاع خالص (ارتفاع داخلی)",
    length: "طول باکس",
    topSlabThickness: "ضخامت سقف",
    bottomSlabThickness: "ضخامت کف",
    wallThickness: "ضخامت دیوارهای جانبی",
    numberOfCells: "تعداد سلول‌ها",
    slope: "شیب",
    flowRate: "دبی جریان",
    velocity: "سرعت جریان",
    manningN: "ضریب مانینگ",
    fillHeight: "ارتفاع خاک‌ریزی روی باکس",
    concreteCover: "پوشش کانکریت (اضافی)",
    excavationDepth: "عمق خاکبرداری",
    excavationWidth: "عرض خاکبرداری",

    // material types
    concreteGrade: "گریڈ کانکریت",
    m15: "M15 (1:2:4)",
    m20: "M20 (1:1.5:3)",
    m25: "M25 (1:1:2)",
    m30: "M30 (1:0.75:1.5)",

    // reinforcement
    mainBarDia: "قطر سیخ اصلی",
    distributionBarDia: "قطر سیخ توزیع",
    barSpacing: "فاصلۀ سیخها",
    concreteCoverRebar: "پوشش کانکریت روی سیخ",

    // soil types
    soilType: "نوع خاک",
    sand: "ریگ",
    gravel: "جغل",
    clay: "خاک رس",
    mixedSoil: "خاک مخلوط",

    // buttons
    print: "پرینت",
    pdf: "PDF",
    calculate: "محاسبه",
    share: "شریک",
    save: "ذخیره",
    history: "تاریخچه",

    // results - volume
    concreteVolume: "حجم کل کانکریت",
    topSlabVolume: "حجم سقف",
    bottomSlabVolume: "حجم کف",
    wallsVolume: "حجم دیوارها",
    excavationVolume: "حجم خاکبرداری",
    backfillVolume: "حجم خاکریزی",

    // results - area
    flowArea: "مساحت جریان",
    wettedPerimeter: "محیط خیس شده",
    hydraulicRadius: "شعاع هیدرولیکی",
    surfaceArea: "مساحت سطح خارجی",

    // results - flow
    flowCapacity: "ظرفیت جریان",
    flowVelocity: "سرعت جریان",
    flowTime: "زمان عبور",

    // results - weight
    concreteWeight: "وزن کانکریت",
    reinforcementWeight: "وزن آرماتور",
    totalWeight: "وزن کل سازه",
    waterWeight: "وزن آب داخل باکس",

    // results - reinforcement
    mainSteelWeight: "وزن سیخ اصلی",
    distributionSteelWeight: "وزن سیخ توزیع",
    totalSteelWeight: "وزن کل آرماتور",
    steelPercentage: "درصد آرماتور",

    // results - cost
    concreteCost: "قیمت کانکریت",
    steelCost: "قیمت آرماتور",
    excavationCost: "قیمت خاکبرداری",
    backfillCost: "قیمت خاکریزی",
    formworkCost: "قیمت قالب‌بندی",
    totalCost: "جمله قیمت",

    // units text
    m3: "m³",
    ft3: "ft³",
    yd3: "yd³",
    brass: "brass",
    m2: "m²",
    m: "m",
    m_per_s: "m/s",
    m3_per_s: "m³/s",
    kg: "kg",
    tonne: "تن",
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

    // box specific
    boxType: "نوع باکس",
    singleCell: "تک سلول",
    doubleCell: "دو سلول",
    tripleCell: "سه سلول",
    headwall: "دیوار سر",
    wingwall: "دیوار جانبی",
    apron: "سکوی محافظ",
  },

  // ========== زبان پشتو ==========
  pus: {
    // header
    appTitle: "د باکس کالورټ محاسبه",
    appSubtitle:
      "د باکس کالورټ (جعبه‌ای کالورټ) اندازه‌ګانې، حجم او د جریان ظرفیت محاسبه",

    // units
    meter: "متر",
    centimeter: "سانتي متر",
    millimeter: "ملی متر",
    foot: "فوټ",
    inch: "انچ",

    // sections
    boxDimensions: "د باکس کالورټ اندازه‌ګانې",
    wallDimensions: "د دیوالونو اندازه‌ګانې",
    flowDetails: "د جریان مشخصات",
    materialDetails: "د مصالحو مشخصات",
    prices: "بیې (اختیاري)",
    results: "پایلې",
    history: "پخوانۍ محاسبې",

    // labels
    clearSpan: "خالصه ساحه (داخلي پلنوالی)",
    clearHeight: "خالصه لوړوالی (داخلي لوړوالی)",
    length: "د باکس اوږدوالی",
    topSlabThickness: "د چت ضخامت",
    bottomSlabThickness: "د فرش ضخامت",
    wallThickness: "د څنګلي دیوال ضخامت",
    numberOfCells: "د سلولونو شمېر",
    slope: "سلوپ",
    flowRate: "د جریان اندازه",
    velocity: "د جریان سرعت",
    manningN: "د مانینګ ضریب",
    fillHeight: "د خاورې لوړوالی د باکس پاسه",
    concreteCover: "د کنکریټ اضافي پوښ",
    excavationDepth: "د کیندنې ژوروالی",
    excavationWidth: "د کیندنې پلنوالی",

    // material types
    concreteGrade: "د کنکریټ ګریډ",
    m15: "M15 (1:2:4)",
    m20: "M20 (1:1.5:3)",
    m25: "M25 (1:1:2)",
    m30: "M30 (1:0.75:1.5)",

    // reinforcement
    mainBarDia: "د اصلي بار قطر",
    distributionBarDia: "د توزیعي بار قطر",
    barSpacing: "د بارونو واټن",
    concreteCoverRebar: "د بارونو د پوښ کنکریټ",

    // soil types
    soilType: "د خاورې ډول",
    sand: "شګه",
    gravel: "جغل",
    clay: "خټه",
    mixedSoil: "مخلوط خاوره",

    // buttons
    print: "چاپ",
    pdf: "PDF",
    calculate: "محاسبه",
    share: "شریکول",
    save: "ذخیره",
    history: "تاریخچه",

    // results - volume
    concreteVolume: "د کنکریټ ټول حجم",
    topSlabVolume: "د چت حجم",
    bottomSlabVolume: "د فرش حجم",
    wallsVolume: "د دیوالونو حجم",
    excavationVolume: "د کیندنې حجم",
    backfillVolume: "د ډکولو حجم",

    // results - area
    flowArea: "د جریان ساحه",
    wettedPerimeter: "لنده محیط",
    hydraulicRadius: "هایډرولیک شعاع",
    surfaceArea: "د بهرنۍ سطحې ساحه",

    // results - flow
    flowCapacity: "د جریان ظرفیت",
    flowVelocity: "د جریان سرعت",
    flowTime: "د بیمیدو وخت",

    // results - weight
    concreteWeight: "د کنکریټ وزن",
    reinforcementWeight: "د آرماتور وزن",
    totalWeight: "د جوړښت ټول وزن",
    waterWeight: "د اوبو وزن د باکس دننه",

    // results - reinforcement
    mainSteelWeight: "د اصلي بارونو وزن",
    distributionSteelWeight: "د توزیعي بارونو وزن",
    totalSteelWeight: "د آرماتور ټول وزن",
    steelPercentage: "د آرماتور فیصدي",

    // results - cost
    concreteCost: "د کنکریټ بیه",
    steelCost: "د آرماتور بیه",
    excavationCost: "د کیندنې بیه",
    backfillCost: "د ډکولو بیه",
    formworkCost: "د فارم ورک بیه",
    totalCost: "ټوله بیه",

    // units text
    m3: "m³",
    ft3: "ft³",
    yd3: "yd³",
    brass: "brass",
    m2: "m²",
    m: "m",
    m_per_s: "m/s",
    m3_per_s: "m³/s",
    kg: "kg",
    tonne: "ټنه",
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

    // box specific
    boxType: "د باکس ډول",
    singleCell: "واحد سلول",
    doubleCell: "دوه سلوله",
    tripleCell: "درې سلوله",
    headwall: "سر دیوال",
    wingwall: "څنګلی دیوال",
    apron: "ساتونکی پلیټ فارم",
  },

  // ========== زبان انگلیسی ==========
  eng: {
    // header
    appTitle: "Box Calvert Calculator",
    appSubtitle: "Calculate box culvert dimensions, volume and flow capacity",

    // units
    meter: "m",
    centimeter: "cm",
    millimeter: "mm",
    foot: "ft",
    inch: "in",

    // sections
    boxDimensions: "Box Culvert Dimensions",
    wallDimensions: "Wall Dimensions",
    flowDetails: "Flow Details",
    materialDetails: "Material Details",
    prices: "Prices (Optional)",
    results: "Results",
    history: "Calculation History",

    // labels
    clearSpan: "Clear Span (Inner Width)",
    clearHeight: "Clear Height (Inner Height)",
    length: "Box Length",
    topSlabThickness: "Top Slab Thickness",
    bottomSlabThickness: "Bottom Slab Thickness",
    wallThickness: "Side Wall Thickness",
    numberOfCells: "Number of Cells",
    slope: "Slope",
    flowRate: "Flow Rate",
    velocity: "Flow Velocity",
    manningN: "Manning's n",
    fillHeight: "Fill Height over Box",
    concreteCover: "Additional Concrete Cover",
    excavationDepth: "Excavation Depth",
    excavationWidth: "Excavation Width",

    // material types
    concreteGrade: "Concrete Grade",
    m15: "M15 (1:2:4)",
    m20: "M20 (1:1.5:3)",
    m25: "M25 (1:1:2)",
    m30: "M30 (1:0.75:1.5)",

    // reinforcement
    mainBarDia: "Main Bar Diameter",
    distributionBarDia: "Distribution Bar Diameter",
    barSpacing: "Bar Spacing",
    concreteCoverRebar: "Concrete Cover over Rebar",

    // soil types
    soilType: "Soil Type",
    sand: "Sand",
    gravel: "Gravel",
    clay: "Clay",
    mixedSoil: "Mixed Soil",

    // buttons
    print: "Print",
    pdf: "PDF",
    calculate: "Calculate",
    share: "Share",
    save: "Save",
    history: "History",

    // results - volume
    concreteVolume: "Total Concrete Volume",
    topSlabVolume: "Top Slab Volume",
    bottomSlabVolume: "Bottom Slab Volume",
    wallsVolume: "Walls Volume",
    excavationVolume: "Excavation Volume",
    backfillVolume: "Backfill Volume",

    // results - area
    flowArea: "Flow Area",
    wettedPerimeter: "Wetted Perimeter",
    hydraulicRadius: "Hydraulic Radius",
    surfaceArea: "External Surface Area",

    // results - flow
    flowCapacity: "Flow Capacity",
    flowVelocity: "Flow Velocity",
    flowTime: "Flow Time",

    // results - weight
    concreteWeight: "Concrete Weight",
    reinforcementWeight: "Reinforcement Weight",
    totalWeight: "Total Structure Weight",
    waterWeight: "Water Weight inside Box",

    // results - reinforcement
    mainSteelWeight: "Main Steel Weight",
    distributionSteelWeight: "Distribution Steel Weight",
    totalSteelWeight: "Total Steel Weight",
    steelPercentage: "Steel Percentage",

    // results - cost
    concreteCost: "Concrete Cost",
    steelCost: "Steel Cost",
    excavationCost: "Excavation Cost",
    backfillCost: "Backfill Cost",
    formworkCost: "Formwork Cost",
    totalCost: "Total Cost",

    // units text
    m3: "m³",
    ft3: "ft³",
    yd3: "yd³",
    brass: "brass",
    m2: "m²",
    m: "m",
    m_per_s: "m/s",
    m3_per_s: "m³/s",
    kg: "kg",
    tonne: "tonne",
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

    // box specific
    boxType: "Box Type",
    singleCell: "Single Cell",
    doubleCell: "Double Cell",
    tripleCell: "Triple Cell",
    headwall: "Headwall",
    wingwall: "Wingwall",
    apron: "Apron",
  },
};

// زبان پیش‌فرض
let currentBoxCalvertLanguage = "prs"; // prs, pus, eng

// تابع تغییر زبان
function changeBoxCalvertLanguage(lang) {
  if (!boxCalvertLanguages[lang]) {
    console.error("Language not supported:", lang);
    return;
  }

  currentBoxCalvertLanguage = lang;
  const trans = boxCalvertLanguages[lang];

  // به‌روزرسانی تمام متن‌های صفحه
  updateBoxCalvertTextContent(trans);

  // ذخیره در localStorage
  localStorage.setItem("preferredBoxCalvertLanguage", lang);

  // نمایش پیام
  showBoxCalvertAlert(trans.success, "success");
}

// تابع به‌روزرسانی متن‌ها
function updateBoxCalvertTextContent(trans) {
  // header
  setBoxCalvertText("appTitle", trans.appTitle);
  setBoxCalvertText("appSubtitle", trans.appSubtitle);

  // menu
  setBoxCalvertText("menuQuantity", trans.quantity);
  setBoxCalvertText("menuRcc", trans.rcc);
  setBoxCalvertText("menuArea", trans.area);
  setBoxCalvertText("menuVolume", trans.volume);
  setBoxCalvertText("menuConvert", trans.convert);

  // sections
  setBoxCalvertText("boxDimensionsTitle", trans.boxDimensions);
  setBoxCalvertText("wallDimensionsTitle", trans.wallDimensions);
  setBoxCalvertText("flowDetailsTitle", trans.flowDetails);
  setBoxCalvertText("materialDetailsTitle", trans.materialDetails);
  setBoxCalvertText("pricesTitle", trans.prices);

  // labels
  setBoxCalvertText("clearSpanLabel", trans.clearSpan);
  setBoxCalvertText("clearHeightLabel", trans.clearHeight);
  setBoxCalvertText("lengthLabel", trans.length);
  setBoxCalvertText("topSlabThicknessLabel", trans.topSlabThickness);
  setBoxCalvertText("bottomSlabThicknessLabel", trans.bottomSlabThickness);
  setBoxCalvertText("wallThicknessLabel", trans.wallThickness);
  setBoxCalvertText("numberOfCellsLabel", trans.numberOfCells);
  setBoxCalvertText("slopeLabel", trans.slope);
  setBoxCalvertText("flowRateLabel", trans.flowRate);
  setBoxCalvertText("velocityLabel", trans.velocity);
  setBoxCalvertText("manningNLabel", trans.manningN);
  setBoxCalvertText("fillHeightLabel", trans.fillHeight);
  setBoxCalvertText("concreteCoverLabel", trans.concreteCover);
  setBoxCalvertText("excavationDepthLabel", trans.excavationDepth);
  setBoxCalvertText("excavationWidthLabel", trans.excavationWidth);
  setBoxCalvertText("lengthUnitLabel", trans.lengthUnit || trans.meter);
  setBoxCalvertText("concreteGradeLabel", trans.concreteGrade);
  setBoxCalvertText("soilTypeLabel", trans.soilType);
  setBoxCalvertText("mainBarDiaLabel", trans.mainBarDia);
  setBoxCalvertText("distributionBarDiaLabel", trans.distributionBarDia);
  setBoxCalvertText("barSpacingLabel", trans.barSpacing);
  setBoxCalvertText("concreteCoverRebarLabel", trans.concreteCoverRebar);

  // buttons
  setBoxCalvertText("printBtn", trans.print);
  setBoxCalvertText("pdfBtn", trans.pdf);
  setBoxCalvertText("calculateBtn", trans.calculate);
  setBoxCalvertText("shareBtn", trans.share);
  setBoxCalvertText("saveBtn", trans.save);
  setBoxCalvertText("historyBtn", trans.history);

  // results headers
  setBoxCalvertText("volumeResults", trans.volume);
  setBoxCalvertText("areaResults", trans.area);
  setBoxCalvertText("flowResults", trans.flow);
  setBoxCalvertText("weightResults", trans.weight);
  setBoxCalvertText("reinforcementResults", trans.reinforcement);
  setBoxCalvertText("costResults", trans.cost);

  // volume results
  setBoxCalvertText("concreteVolumeText", trans.concreteVolume);
  setBoxCalvertText("topSlabVolumeText", trans.topSlabVolume);
  setBoxCalvertText("bottomSlabVolumeText", trans.bottomSlabVolume);
  setBoxCalvertText("wallsVolumeText", trans.wallsVolume);
  setBoxCalvertText("excavationVolumeText", trans.excavationVolume);
  setBoxCalvertText("backfillVolumeText", trans.backfillVolume);

  // area results
  setBoxCalvertText("flowAreaText", trans.flowArea);
  setBoxCalvertText("wettedPerimeterText", trans.wettedPerimeter);
  setBoxCalvertText("hydraulicRadiusText", trans.hydraulicRadius);
  setBoxCalvertText("surfaceAreaText", trans.surfaceArea);

  // flow results
  setBoxCalvertText("flowCapacityText", trans.flowCapacity);
  setBoxCalvertText("flowVelocityText", trans.flowVelocity);
  setBoxCalvertText("flowTimeText", trans.flowTime);

  // weight results
  setBoxCalvertText("concreteWeightText", trans.concreteWeight);
  setBoxCalvertText("reinforcementWeightText", trans.reinforcementWeight);
  setBoxCalvertText("totalWeightText", trans.totalWeight);
  setBoxCalvertText("waterWeightText", trans.waterWeight);

  // reinforcement results
  setBoxCalvertText("mainSteelWeightText", trans.mainSteelWeight);
  setBoxCalvertText(
    "distributionSteelWeightText",
    trans.distributionSteelWeight,
  );
  setBoxCalvertText("totalSteelWeightText", trans.totalSteelWeight);
  setBoxCalvertText("steelPercentageText", trans.steelPercentage);

  // cost results
  setBoxCalvertText("concreteCostText", trans.concreteCost);
  setBoxCalvertText("steelCostText", trans.steelCost);
  setBoxCalvertText("excavationCostText", trans.excavationCost);
  setBoxCalvertText("backfillCostText", trans.backfillCost);
  setBoxCalvertText("formworkCostText", trans.formworkCost);
  setBoxCalvertText("totalCostText", trans.totalCost);

  // footer
  setBoxCalvertText("speedText", trans.speed);
  setBoxCalvertText("batteryText", trans.battery);

  // conversion
  setBoxCalvertText("clickToConvertVolume", trans.clickToConvertVolume);
  setBoxCalvertText("clickToConvertWeight", trans.clickToConvertWeight);

  // concrete grade options
  const gradeSelect = document.getElementById("concreteGrade");
  if (gradeSelect) {
    const options = gradeSelect.options;
    if (options.length >= 4) {
      options[0].text = trans.m15;
      options[1].text = trans.m20;
      options[2].text = trans.m25;
      options[3].text = trans.m30;
    }
  }

  // soil type options
  const soilTypeSelect = document.getElementById("soilType");
  if (soilTypeSelect) {
    const options = soilTypeSelect.options;
    if (options.length >= 4) {
      options[0].text = trans.sand;
      options[1].text = trans.gravel;
      options[2].text = trans.clay;
      options[3].text = trans.mixedSoil;
    }
  }

  // box type options
  const boxTypeSelect = document.getElementById("boxType");
  if (boxTypeSelect) {
    const options = boxTypeSelect.options;
    if (options.length >= 3) {
      options[0].text = trans.singleCell;
      options[1].text = trans.doubleCell;
      options[2].text = trans.tripleCell;
    }
  }

  // chart
  if (window.boxCalvertChart) {
    boxCalvertChart.options.plugins.title.text = trans.chartTitle;
    boxCalvertChart.data.labels = [
      trans.concrete,
      trans.steel,
      trans.formwork,
      trans.excavation,
      trans.backfill,
    ];
    boxCalvertChart.update();
  }
}

// تابع کمکی برای تنظیم متن
function setBoxCalvertText(elementId, text) {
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
function loadBoxCalvertSavedLanguage() {
  const savedLang = localStorage.getItem("preferredBoxCalvertLanguage");
  if (savedLang && boxCalvertLanguages[savedLang]) {
    changeBoxCalvertLanguage(savedLang);

    // تنظیم select
    const langSelect = document.getElementById("boxCalvertLanguageSelect");
    if (langSelect) {
      langSelect.value = savedLang;
    }
  }
}

// اجرا بعد از بارگذاری صفحه
document.addEventListener("DOMContentLoaded", function () {
  loadBoxCalvertSavedLanguage();
});
