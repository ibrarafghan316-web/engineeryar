// فایل زبان‌های چندگانه برای محاسبۀ پلاستر (Plaster)
const plasterLanguages = {
  // ========== زبان دری (افغانستان) ==========
  prs: {
    // header
    appTitle: "محاسبۀ پلاستر",
    appSubtitle: "محاسبۀ مقدار ملات، سیمنت، ریگ و قیمت پلاستر برای دیوار",

    // units
    meter: "متر",
    centimeter: "سانتیمتر",
    foot: "فوت",

    // sections
    wallDimensions: "ابعاد دیوار",
    mortarMixRatio: "نسبت مخلوط ملات",
    prices: "قیمت‌ها (اختیاری)",
    history: "تاریخچه محاسبات",

    // labels
    length: "طول (L)",
    height: "بلندی (H)",
    plasterThickness: "ضخامت پلاستر",
    cement: "سیمنت",
    sand: "ریگ",
    wastePercent: "فیصدی ضایعات",
    quantity: "تعداد",
    dryVolume: "حجم خشک",
    cementBagWeight: "وزن بوری سیمنت",
    cementBagRate: "قیمت فی بوری",
    sandRate: "قیمت ریگ (فی m³)",
    plasterRate: "قیمت پلاستر (فی m²)",
    subtractArea: "کم کردن مساحت (در و پنجره)",

    // buttons
    print: "پرینت",
    pdf: "PDF",
    calculate: "محاسبه",
    share: "شریک",
    save: "ذخیره",
    history: "تاریخچه",

    // results table - volume
    mortarVolume: "حجم ملات",
    dryMortar: "ملات خشک",
    cementVolume: "سیمنت",
    sandVolume: "ریگ",
    plasterArea: "مساحت پلاستر",
    cementBags: "بوری‌های سیمنت",

    // results table - cost
    cementCost: "قیمت سیمنت",
    sandCost: "قیمت ریگ",
    plasterCost: "قیمت پلاستر",
    totalCost: "جمله قیمت",

    // units text
    bags: "بوری",
    kg: "کیلو",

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

    // conversion
    clickToConvert: "کلیک کنید برای تبدیل",

    // menu
    quantity: "مقدار",
    rcc: "RCC",
    area: "مساحت",
    volume: "حجم",
    convert: "تبدیل",

    // plaster specific
    plasterType: "نوع پلاستر",
    internalPlaster: "پلاستر داخلی",
    externalPlaster: "پلاستر خارجی",
    ceilingPlaster: "پلاستر سقف",
    oneSide: "یک طرف",
    twoSides: "دو طرف",
  },

  // ========== زبان پشتو ==========
  pus: {
    // header
    appTitle: "د پلاستر محاسبه",
    appSubtitle: "د ملاتو، سیمنټ، شګو او بیې محاسبه د پلاستر لپاره",

    // units
    meter: "متر",
    centimeter: "سانتي متر",
    foot: "فوټ",

    // sections
    wallDimensions: "د دیوال اندازه‌ګانې",
    mortarMixRatio: "د ملاتو مخلوط نسبت",
    prices: "بیې (اختیاري)",
    history: "پخوانۍ محاسبې",

    // labels
    length: "اوږدوالی (L)",
    height: "لوړوالی (H)",
    plasterThickness: "د پلاستر ضخامت",
    cement: "سیمنټ",
    sand: "شګه",
    wastePercent: "د ضایعاتو فیصدي",
    quantity: "تعداد",
    dryVolume: "خشک حجم",
    cementBagWeight: "د سیمنټ د بوجۍ وزن",
    cementBagRate: "د فی بوجۍ بیه",
    sandRate: "د شګو بیه (فی m³)",
    plasterRate: "د پلاستر بیه (فی m²)",
    subtractArea: "د ساحې کمول (در او کړکۍ)",

    // buttons
    print: "چاپ",
    pdf: "PDF",
    calculate: "محاسبه",
    share: "شریکول",
    save: "ذخیره",
    history: "تاریخچه",

    // results table - volume
    mortarVolume: "د ملاتو حجم",
    dryMortar: "خشک ملات",
    cementVolume: "سیمنټ",
    sandVolume: "شګه",
    plasterArea: "د پلاستر ساحه",
    cementBags: "د سیمنټ بوجۍ",

    // results table - cost
    cementCost: "د سیمنټ بیه",
    sandCost: "د شګو بیه",
    plasterCost: "د پلاستر بیه",
    totalCost: "ټوله بیه",

    // units text
    bags: "بوجۍ",
    kg: "کیلو",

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

    // conversion
    clickToConvert: "د بدلولو لپاره کلیک وکړئ",

    // menu
    quantity: "مقدار",
    rcc: "RCC",
    area: "ساحه",
    volume: "حجم",
    convert: "بدلول",

    // plaster specific
    plasterType: "د پلاستر ډول",
    internalPlaster: "داخلي پلاستر",
    externalPlaster: "خارجي پلاستر",
    ceilingPlaster: "د چت پلاستر",
    oneSide: "یو اړخ",
    twoSides: "دوه اړخه",
  },

  // ========== زبان انگلیسی ==========
  eng: {
    // header
    appTitle: "Plaster Calculator",
    appSubtitle: "Calculate mortar volume, cement, sand and cost for plaster",

    // units
    meter: "m",
    centimeter: "cm",
    foot: "ft",

    // sections
    wallDimensions: "Wall Dimensions",
    mortarMixRatio: "Mortar Mix Ratio",
    prices: "Prices (Optional)",
    history: "Calculation History",

    // labels
    length: "Length (L)",
    height: "Height (H)",
    plasterThickness: "Plaster Thickness",
    cement: "Cement",
    sand: "Sand",
    wastePercent: "Waste Percentage",
    quantity: "Quantity",
    dryVolume: "Dry Volume",
    cementBagWeight: "Cement Bag Weight",
    cementBagRate: "Price per Bag",
    sandRate: "Sand Rate (per m³)",
    plasterRate: "Plaster Rate (per m²)",
    subtractArea: "Subtract Area (doors/windows)",

    // buttons
    print: "Print",
    pdf: "PDF",
    calculate: "Calculate",
    share: "Share",
    save: "Save",
    history: "History",

    // results table - volume
    mortarVolume: "Mortar Volume",
    dryMortar: "Dry Mortar",
    cementVolume: "Cement",
    sandVolume: "Sand",
    plasterArea: "Plaster Area",
    cementBags: "Cement Bags",

    // results table - cost
    cementCost: "Cement Cost",
    sandCost: "Sand Cost",
    plasterCost: "Plaster Cost",
    totalCost: "Total Cost",

    // units text
    bags: "bags",
    kg: "kg",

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

    // conversion
    clickToConvert: "Click to convert",

    // menu
    quantity: "Quantity",
    rcc: "RCC",
    area: "Area",
    volume: "Volume",
    convert: "Convert",

    // plaster specific
    plasterType: "Plaster Type",
    internalPlaster: "Internal Plaster",
    externalPlaster: "External Plaster",
    ceilingPlaster: "Ceiling Plaster",
    oneSide: "One Side",
    twoSides: "Two Sides",
  },
};

// زبان پیش‌فرض
let currentPlasterLanguage = "prs"; // prs, pus, eng

// تابع تغییر زبان
function changePlasterLanguage(lang) {
  if (!plasterLanguages[lang]) {
    console.error("Language not supported:", lang);
    return;
  }

  currentPlasterLanguage = lang;
  const trans = plasterLanguages[lang];

  // به‌روزرسانی تمام متن‌های صفحه
  updatePlasterTextContent(trans);

  // ذخیره در localStorage
  localStorage.setItem("preferredPlasterLanguage", lang);

  // نمایش پیام
  showPlasterAlert(trans.success, "success");
}

// تابع به‌روزرسانی متن‌ها
function updatePlasterTextContent(trans) {
  // header
  setPlasterText("appTitle", trans.appTitle);
  setPlasterText("appSubtitle", trans.appSubtitle);

  // menu
  setPlasterText("menuQuantity", trans.quantity);
  setPlasterText("menuRcc", trans.rcc);
  setPlasterText("menuArea", trans.area);
  setPlasterText("menuVolume", trans.volume);
  setPlasterText("menuConvert", trans.convert);

  // sections
  setPlasterText("wallDimensionsTitle", trans.wallDimensions);
  setPlasterText("mortarMixTitle", trans.mortarMixRatio);
  setPlasterText("pricesTitle", trans.prices);

  // labels
  setPlasterText("lengthLabel", trans.length);
  setPlasterText("heightLabel", trans.height);
  setPlasterText("thicknessLabel", trans.plasterThickness);
  setPlasterText("cementLabel", trans.cement);
  setPlasterText("sandLabel", trans.sand);
  setPlasterText("wasteLabel", trans.wastePercent);
  setPlasterText("quantityLabel", trans.quantity);
  setPlasterText("dryVolumeLabel", trans.dryVolume);
  setPlasterText("cementBagWeightLabel", trans.cementBagWeight);
  setPlasterText("cementBagRateLabel", trans.cementBagRate);
  setPlasterText("sandRateLabel", trans.sandRate);
  setPlasterText("plasterRateLabel", trans.plasterRate);
  setPlasterText("subtractAreaLabel", trans.subtractArea);
  setPlasterText("lengthUnitLabel", trans.lengthUnit || trans.meter);
  setPlasterText("plasterTypeLabel", trans.plasterType);

  // buttons
  setPlasterText("printBtn", trans.print);
  setPlasterText("pdfBtn", trans.pdf);
  setPlasterText("calculateBtn", trans.calculate);
  setPlasterText("shareBtn", trans.share);
  setPlasterText("saveBtn", trans.save);
  setPlasterText("historyBtn", trans.history);

  // results tables headers
  setPlasterText("materialTh", trans.material || "Material");
  setPlasterText("quantityTh", trans.quantity);
  setPlasterText("unitTh", trans.unit || "Unit");
  setPlasterText("costTh", trans.cost || "Cost");

  // volume table
  setPlasterText("mortarVolumeText", trans.mortarVolume);
  setPlasterText("dryMortarText", trans.dryMortar);
  setPlasterText("cementVolumeText", trans.cementVolume);
  setPlasterText("sandVolumeText", trans.sandVolume);
  setPlasterText("plasterAreaText", trans.plasterArea);
  setPlasterText("cementBagsText", trans.cementBags);

  // cost table
  setPlasterText("cementCostText", trans.cementCost);
  setPlasterText("sandCostText", trans.sandCost);
  setPlasterText("plasterCostText", trans.plasterCost);
  setPlasterText("totalCostText", trans.totalCost);

  // footer
  setPlasterText("speedText", trans.speed);
  setPlasterText("batteryText", trans.battery);

  // conversion
  setPlasterText("clickToConvert", trans.clickToConvert);

  // plaster type options
  const plasterTypeSelect = document.getElementById("plasterType");
  if (plasterTypeSelect) {
    const options = plasterTypeSelect.options;
    if (options.length >= 3) {
      options[0].text = trans.internalPlaster;
      options[1].text = trans.externalPlaster;
      options[2].text = trans.ceilingPlaster;
    }
  }

  // side options
  const sideSelect = document.getElementById("plasterSides");
  if (sideSelect) {
    const options = sideSelect.options;
    if (options.length >= 2) {
      options[0].text = trans.oneSide;
      options[1].text = trans.twoSides;
    }
  }

  // chart
  if (window.plasterChart) {
    plasterChart.options.plugins.title.text = trans.chartTitle;
    plasterChart.data.labels = [
      trans.cement,
      trans.sand,
      trans.plasterCost || "Plaster",
    ];
    plasterChart.update();
  }
}

// تابع کمکی برای تنظیم متن
function setPlasterText(elementId, text) {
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
function loadPlasterSavedLanguage() {
  const savedLang = localStorage.getItem("preferredPlasterLanguage");
  if (savedLang && plasterLanguages[savedLang]) {
    changePlasterLanguage(savedLang);

    // تنظیم select
    const langSelect = document.getElementById("plasterLanguageSelect");
    if (langSelect) {
      langSelect.value = savedLang;
    }
  }
}

// اجرا بعد از بارگذاری صفحه
document.addEventListener("DOMContentLoaded", function () {
  loadPlasterSavedLanguage();
}); // فایل زبان‌های چندگانه برای محاسبۀ پلاستر (Plaster)
const plasterLanguages = {
  // ========== زبان دری (افغانستان) ==========
  prs: {
    // header
    appTitle: "محاسبۀ پلاستر",
    appSubtitle: "محاسبۀ مقدار ملات، سیمنت، ریگ و قیمت پلاستر برای دیوار",

    // units
    meter: "متر",
    centimeter: "سانتیمتر",
    foot: "فوت",

    // sections
    wallDimensions: "ابعاد دیوار",
    mortarMixRatio: "نسبت مخلوط ملات",
    prices: "قیمت‌ها (اختیاری)",
    history: "تاریخچه محاسبات",

    // labels
    length: "طول (L)",
    height: "بلندی (H)",
    plasterThickness: "ضخامت پلاستر",
    cement: "سیمنت",
    sand: "ریگ",
    wastePercent: "فیصدی ضایعات",
    quantity: "تعداد",
    dryVolume: "حجم خشک",
    cementBagWeight: "وزن بوری سیمنت",
    cementBagRate: "قیمت فی بوری",
    sandRate: "قیمت ریگ (فی m³)",
    plasterRate: "قیمت پلاستر (فی m²)",
    subtractArea: "کم کردن مساحت (در و پنجره)",

    // buttons
    print: "پرینت",
    pdf: "PDF",
    calculate: "محاسبه",
    share: "شریک",
    save: "ذخیره",
    history: "تاریخچه",

    // results table - volume
    mortarVolume: "حجم ملات",
    dryMortar: "ملات خشک",
    cementVolume: "سیمنت",
    sandVolume: "ریگ",
    plasterArea: "مساحت پلاستر",
    cementBags: "بوری‌های سیمنت",

    // results table - cost
    cementCost: "قیمت سیمنت",
    sandCost: "قیمت ریگ",
    plasterCost: "قیمت پلاستر",
    totalCost: "جمله قیمت",

    // units text
    bags: "بوری",
    kg: "کیلو",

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

    // conversion
    clickToConvert: "کلیک کنید برای تبدیل",

    // menu
    quantity: "مقدار",
    rcc: "RCC",
    area: "مساحت",
    volume: "حجم",
    convert: "تبدیل",

    // plaster specific
    plasterType: "نوع پلاستر",
    internalPlaster: "پلاستر داخلی",
    externalPlaster: "پلاستر خارجی",
    ceilingPlaster: "پلاستر سقف",
    oneSide: "یک طرف",
    twoSides: "دو طرف",
  },

  // ========== زبان پشتو ==========
  pus: {
    // header
    appTitle: "د پلاستر محاسبه",
    appSubtitle: "د ملاتو، سیمنټ، شګو او بیې محاسبه د پلاستر لپاره",

    // units
    meter: "متر",
    centimeter: "سانتي متر",
    foot: "فوټ",

    // sections
    wallDimensions: "د دیوال اندازه‌ګانې",
    mortarMixRatio: "د ملاتو مخلوط نسبت",
    prices: "بیې (اختیاري)",
    history: "پخوانۍ محاسبې",

    // labels
    length: "اوږدوالی (L)",
    height: "لوړوالی (H)",
    plasterThickness: "د پلاستر ضخامت",
    cement: "سیمنټ",
    sand: "شګه",
    wastePercent: "د ضایعاتو فیصدي",
    quantity: "تعداد",
    dryVolume: "خشک حجم",
    cementBagWeight: "د سیمنټ د بوجۍ وزن",
    cementBagRate: "د فی بوجۍ بیه",
    sandRate: "د شګو بیه (فی m³)",
    plasterRate: "د پلاستر بیه (فی m²)",
    subtractArea: "د ساحې کمول (در او کړکۍ)",

    // buttons
    print: "چاپ",
    pdf: "PDF",
    calculate: "محاسبه",
    share: "شریکول",
    save: "ذخیره",
    history: "تاریخچه",

    // results table - volume
    mortarVolume: "د ملاتو حجم",
    dryMortar: "خشک ملات",
    cementVolume: "سیمنټ",
    sandVolume: "شګه",
    plasterArea: "د پلاستر ساحه",
    cementBags: "د سیمنټ بوجۍ",

    // results table - cost
    cementCost: "د سیمنټ بیه",
    sandCost: "د شګو بیه",
    plasterCost: "د پلاستر بیه",
    totalCost: "ټوله بیه",

    // units text
    bags: "بوجۍ",
    kg: "کیلو",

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

    // conversion
    clickToConvert: "د بدلولو لپاره کلیک وکړئ",

    // menu
    quantity: "مقدار",
    rcc: "RCC",
    area: "ساحه",
    volume: "حجم",
    convert: "بدلول",

    // plaster specific
    plasterType: "د پلاستر ډول",
    internalPlaster: "داخلي پلاستر",
    externalPlaster: "خارجي پلاستر",
    ceilingPlaster: "د چت پلاستر",
    oneSide: "یو اړخ",
    twoSides: "دوه اړخه",
  },

  // ========== زبان انگلیسی ==========
  eng: {
    // header
    appTitle: "Plaster Calculator",
    appSubtitle: "Calculate mortar volume, cement, sand and cost for plaster",

    // units
    meter: "m",
    centimeter: "cm",
    foot: "ft",

    // sections
    wallDimensions: "Wall Dimensions",
    mortarMixRatio: "Mortar Mix Ratio",
    prices: "Prices (Optional)",
    history: "Calculation History",

    // labels
    length: "Length (L)",
    height: "Height (H)",
    plasterThickness: "Plaster Thickness",
    cement: "Cement",
    sand: "Sand",
    wastePercent: "Waste Percentage",
    quantity: "Quantity",
    dryVolume: "Dry Volume",
    cementBagWeight: "Cement Bag Weight",
    cementBagRate: "Price per Bag",
    sandRate: "Sand Rate (per m³)",
    plasterRate: "Plaster Rate (per m²)",
    subtractArea: "Subtract Area (doors/windows)",

    // buttons
    print: "Print",
    pdf: "PDF",
    calculate: "Calculate",
    share: "Share",
    save: "Save",
    history: "History",

    // results table - volume
    mortarVolume: "Mortar Volume",
    dryMortar: "Dry Mortar",
    cementVolume: "Cement",
    sandVolume: "Sand",
    plasterArea: "Plaster Area",
    cementBags: "Cement Bags",

    // results table - cost
    cementCost: "Cement Cost",
    sandCost: "Sand Cost",
    plasterCost: "Plaster Cost",
    totalCost: "Total Cost",

    // units text
    bags: "bags",
    kg: "kg",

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

    // conversion
    clickToConvert: "Click to convert",

    // menu
    quantity: "Quantity",
    rcc: "RCC",
    area: "Area",
    volume: "Volume",
    convert: "Convert",

    // plaster specific
    plasterType: "Plaster Type",
    internalPlaster: "Internal Plaster",
    externalPlaster: "External Plaster",
    ceilingPlaster: "Ceiling Plaster",
    oneSide: "One Side",
    twoSides: "Two Sides",
  },
};

// زبان پیش‌فرض
let currentPlasterLanguage = "prs"; // prs, pus, eng

// تابع تغییر زبان
function changePlasterLanguage(lang) {
  if (!plasterLanguages[lang]) {
    console.error("Language not supported:", lang);
    return;
  }

  currentPlasterLanguage = lang;
  const trans = plasterLanguages[lang];

  // به‌روزرسانی تمام متن‌های صفحه
  updatePlasterTextContent(trans);

  // ذخیره در localStorage
  localStorage.setItem("preferredPlasterLanguage", lang);

  // نمایش پیام
  showPlasterAlert(trans.success, "success");
}

// تابع به‌روزرسانی متن‌ها
function updatePlasterTextContent(trans) {
  // header
  setPlasterText("appTitle", trans.appTitle);
  setPlasterText("appSubtitle", trans.appSubtitle);

  // menu
  setPlasterText("menuQuantity", trans.quantity);
  setPlasterText("menuRcc", trans.rcc);
  setPlasterText("menuArea", trans.area);
  setPlasterText("menuVolume", trans.volume);
  setPlasterText("menuConvert", trans.convert);

  // sections
  setPlasterText("wallDimensionsTitle", trans.wallDimensions);
  setPlasterText("mortarMixTitle", trans.mortarMixRatio);
  setPlasterText("pricesTitle", trans.prices);

  // labels
  setPlasterText("lengthLabel", trans.length);
  setPlasterText("heightLabel", trans.height);
  setPlasterText("thicknessLabel", trans.plasterThickness);
  setPlasterText("cementLabel", trans.cement);
  setPlasterText("sandLabel", trans.sand);
  setPlasterText("wasteLabel", trans.wastePercent);
  setPlasterText("quantityLabel", trans.quantity);
  setPlasterText("dryVolumeLabel", trans.dryVolume);
  setPlasterText("cementBagWeightLabel", trans.cementBagWeight);
  setPlasterText("cementBagRateLabel", trans.cementBagRate);
  setPlasterText("sandRateLabel", trans.sandRate);
  setPlasterText("plasterRateLabel", trans.plasterRate);
  setPlasterText("subtractAreaLabel", trans.subtractArea);
  setPlasterText("lengthUnitLabel", trans.lengthUnit || trans.meter);
  setPlasterText("plasterTypeLabel", trans.plasterType);

  // buttons
  setPlasterText("printBtn", trans.print);
  setPlasterText("pdfBtn", trans.pdf);
  setPlasterText("calculateBtn", trans.calculate);
  setPlasterText("shareBtn", trans.share);
  setPlasterText("saveBtn", trans.save);
  setPlasterText("historyBtn", trans.history);

  // results tables headers
  setPlasterText("materialTh", trans.material || "Material");
  setPlasterText("quantityTh", trans.quantity);
  setPlasterText("unitTh", trans.unit || "Unit");
  setPlasterText("costTh", trans.cost || "Cost");

  // volume table
  setPlasterText("mortarVolumeText", trans.mortarVolume);
  setPlasterText("dryMortarText", trans.dryMortar);
  setPlasterText("cementVolumeText", trans.cementVolume);
  setPlasterText("sandVolumeText", trans.sandVolume);
  setPlasterText("plasterAreaText", trans.plasterArea);
  setPlasterText("cementBagsText", trans.cementBags);

  // cost table
  setPlasterText("cementCostText", trans.cementCost);
  setPlasterText("sandCostText", trans.sandCost);
  setPlasterText("plasterCostText", trans.plasterCost);
  setPlasterText("totalCostText", trans.totalCost);

  // footer
  setPlasterText("speedText", trans.speed);
  setPlasterText("batteryText", trans.battery);

  // conversion
  setPlasterText("clickToConvert", trans.clickToConvert);

  // plaster type options
  const plasterTypeSelect = document.getElementById("plasterType");
  if (plasterTypeSelect) {
    const options = plasterTypeSelect.options;
    if (options.length >= 3) {
      options[0].text = trans.internalPlaster;
      options[1].text = trans.externalPlaster;
      options[2].text = trans.ceilingPlaster;
    }
  }

  // side options
  const sideSelect = document.getElementById("plasterSides");
  if (sideSelect) {
    const options = sideSelect.options;
    if (options.length >= 2) {
      options[0].text = trans.oneSide;
      options[1].text = trans.twoSides;
    }
  }

  // chart
  if (window.plasterChart) {
    plasterChart.options.plugins.title.text = trans.chartTitle;
    plasterChart.data.labels = [
      trans.cement,
      trans.sand,
      trans.plasterCost || "Plaster",
    ];
    plasterChart.update();
  }
}

// تابع کمکی برای تنظیم متن
function setPlasterText(elementId, text) {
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
function loadPlasterSavedLanguage() {
  const savedLang = localStorage.getItem("preferredPlasterLanguage");
  if (savedLang && plasterLanguages[savedLang]) {
    changePlasterLanguage(savedLang);

    // تنظیم select
    const langSelect = document.getElementById("plasterLanguageSelect");
    if (langSelect) {
      langSelect.value = savedLang;
    }
  }
}

// اجرا بعد از بارگذاری صفحه
document.addEventListener("DOMContentLoaded", function () {
  loadPlasterSavedLanguage();
});
