// فایل زبان‌های چندگانه
const languages = {
  // ========== زبان دری (افغانستان) ==========
  prs: {
    // header
    appTitle: "محاسبۀ خشت‌های دیوار",
    appSubtitle: "محاسبۀ تعداد خشت، سیمنت، ریگ و مصالح",

    // units
    meter: "متر",
    centimeter: "سانتیمتر",
    foot: "فوت",

    // sections
    wallDimensions: "ابعاد دیوار",
    brickDimensions: "ابعاد خشت",
    mortarAndRatio: "ملات و نسبت‌ها",
    prices: "قیمت‌ها (اختیاری)",
    history: "تاریخچه محاسبات",

    // labels
    length: "طول",
    height: "بلندی",
    thickness: "ضخامت",
    width: "عرض",
    cement: "سیمنت",
    sand: "ریگ",
    mortarThickness: "ضخامت ملات",
    quantity: "تعداد",
    dryVolume: "حجم خشک",
    cementBagWeight: "وزن بوری سیمنت",
    cementBagRate: "قیمت فی بوری",
    sandRate: "قیمت ریگ (فی m³)",
    brickRate: "قیمت خشت (فی یکی)",
    subtractArea: "کم کردن مساحت (در و پنجره)",
    wastePercent: "درصد ضایعات",
    lengthUnit: "واحد طول",
    brickType: "نوع خشت",
    exchangeRate: "نرخ دالر",

    // brick types
    standardBrick: "خشت معمولی (۲۲×۱۱×۷)",
    perforatedBrick: "خشت سوراخدار",
    fireBrick: "خشت نسوز",
    cementBlock: "بلوک سیمنتی (۴۰×۲۰×۲۰)",

    // buttons
    print: "پرینت",
    pdf: "PDF",
    calculate: "محاسبه",
    share: "شریک",
    save: "ذخیره",
    history: "تاریخچه",

    // results table
    material: "مصالح",
    quantity: "مقدار",
    unit: "واحد",
    wallVolume: "حجم دیوار",
    dryMortar: "ملات خشک",
    cement_volume: "سیمنت",
    sand_volume: "ریگ",
    numberOfBricks: "تعداد خشت",
    wallWeight: "وزن دیوار",
    bricksCost: "قیمت خشت",
    cementBags: "بوری‌های سیمنت",
    cementCost: "قیمت سیمنت",
    sandCost: "قیمت ریگ",
    totalCost: "جمله قیمت",

    // units text
    bricks: "خشت",
    bags: "بوری",
    ton: "تن",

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
    brick: "خشت",

    // conversion
    clickToConvert: "کلیک کنید برای تبدیل",
  },

  // ========== زبان پشتو ==========
  pus: {
    // header
    appTitle: "د خښتو د دیوال محاسبه",
    appSubtitle: "د خښتو، سیمنټ، شګو او مصالحو شمېر محاسبه",

    // units
    meter: "متر",
    centimeter: "سانتي متر",
    foot: "فوټ",

    // sections
    wallDimensions: "د دیوار اندازه‌ګانې",
    brickDimensions: "د خښتو اندازه‌ګانې",
    mortarAndRatio: "ملات او نسبت",
    prices: "بیې (اختیاري)",
    history: "پخوانۍ محاسبې",

    // labels
    length: "اوږدوالی",
    height: "لوړوالی",
    thickness: "ضخامت",
    width: "پلنوالی",
    cement: "سیمنټ",
    sand: "شګه",
    mortarThickness: "د ملات ضخامت",
    quantity: "تعداد",
    dryVolume: "خشک حجم",
    cementBagWeight: "د سیمنټ د بوجۍ وزن",
    cementBagRate: "د فی بوجۍ بیه",
    sandRate: "د شګو بیه (فی m³)",
    brickRate: "د خښتو بیه (فی یوه)",
    subtractArea: "د ساحې کمول (در او کړکۍ)",
    wastePercent: "د ضایعاتو فیصدۍ",
    lengthUnit: "د اوږدوالي واحد",
    brickType: "د خښتو ډول",
    exchangeRate: "د ډالر نرخ",

    // brick types
    standardBrick: "عام خښته (۲۲×۱۱×۷)",
    perforatedBrick: "سوری لرونکې خښته",
    fireBrick: "د اور ضد خښته",
    cementBlock: "سیمنټي بلاک (۴۰×۲۰×۲۰)",

    // buttons
    print: "چاپ",
    pdf: "PDF",
    calculate: "محاسبه",
    share: "شریکول",
    save: "ذخیره",
    history: "تاریخچه",

    // results table
    material: "مصالح",
    quantity: "اندازه",
    unit: "واحد",
    wallVolume: "د دیوار حجم",
    dryMortar: "خشک ملات",
    cement_volume: "سیمنټ",
    sand_volume: "شګه",
    numberOfBricks: "د خښتو شمېر",
    wallWeight: "د دیوار وزن",
    bricksCost: "د خښتو بیه",
    cementBags: "د سیمنټ بوجۍ",
    cementCost: "د سیمنټ بیه",
    sandCost: "د شګو بیه",
    totalCost: "ټوله بیه",

    // units text
    bricks: "خښتې",
    bags: "بوجۍ",
    ton: "ټنه",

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
    brick: "خښته",

    // conversion
    clickToConvert: "د بدلولو لپاره کلیک وکړئ",
  },

  // ========== زبان انگلیسی ==========
  eng: {
    // header
    appTitle: "Wall Bricks Calculator",
    appSubtitle: "Calculate bricks, cement, sand and materials",

    // units
    meter: "m",
    centimeter: "cm",
    foot: "ft",

    // sections
    wallDimensions: "Wall Dimensions",
    brickDimensions: "Brick Dimensions",
    mortarAndRatio: "Mortar & Ratio",
    prices: "Prices (Optional)",
    history: "Calculation History",

    // labels
    length: "Length",
    height: "Height",
    thickness: "Thickness",
    width: "Width",
    cement: "Cement",
    sand: "Sand",
    mortarThickness: "Mortar Thickness",
    quantity: "Quantity",
    dryVolume: "Dry Volume",
    cementBagWeight: "Cement Bag Weight",
    cementBagRate: "Price per Bag",
    sandRate: "Sand Rate (per m³)",
    brickRate: "Brick Rate (each)",
    subtractArea: "Subtract Area (doors/windows)",
    wastePercent: "Waste Percentage",
    lengthUnit: "Length Unit",
    brickType: "Brick Type",
    exchangeRate: "Exchange Rate",

    // brick types
    standardBrick: "Standard Brick (22×11×7 cm)",
    perforatedBrick: "Perforated Brick",
    fireBrick: "Fire Brick",
    cementBlock: "Cement Block (40×20×20 cm)",

    // buttons
    print: "Print",
    pdf: "PDF",
    calculate: "Calculate",
    share: "Share",
    save: "Save",
    history: "History",

    // results table
    material: "Material",
    quantity: "Quantity",
    unit: "Unit",
    wallVolume: "Wall Volume",
    dryMortar: "Dry Mortar",
    cement_volume: "Cement",
    sand_volume: "Sand",
    numberOfBricks: "Number of Bricks",
    wallWeight: "Wall Weight",
    bricksCost: "Bricks Cost",
    cementBags: "Cement Bags",
    cementCost: "Cement Cost",
    sandCost: "Sand Cost",
    totalCost: "Total Cost",

    // units text
    bricks: "bricks",
    bags: "bags",
    ton: "ton",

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
    brick: "Brick",

    // conversion
    clickToConvert: "Click to convert",
  },
};

// زبان پیش‌فرض
let currentLanguage = "prs"; // prs, pus, eng

// تابع تغییر زبان
function changeLanguage(lang) {
  if (!languages[lang]) {
    console.error("Language not supported:", lang);
    return;
  }

  currentLanguage = lang;
  const trans = languages[lang];

  // به‌روزرسانی تمام متن‌های صفحه
  updateTextContent(trans);

  // ذخیره در localStorage
  localStorage.setItem("preferredLanguage", lang);

  // نمایش پیام
  showAlert(trans.success, "success");
}

// تابع به‌روزرسانی متن‌ها
function updateTextContent(trans) {
  // header
  setText("appTitle", trans.appTitle);
  setText("appSubtitle", trans.appSubtitle);

  // sections
  setText("wallDimensionsTitle", trans.wallDimensions);
  setText("brickDimensionsTitle", trans.brickDimensions);
  setText("mortarTitle", trans.mortarAndRatio);
  setText("pricesTitle", trans.prices);

  // labels
  setText("lengthLabel", trans.length);
  setText("heightLabel", trans.height);
  setText("thicknessLabel", trans.thickness);
  setText("widthLabel", trans.width);
  setText("cementLabel", trans.cement);
  setText("sandLabel", trans.sand);
  setText("mortarThickLabel", trans.mortarThickness);
  setText("quantityLabel", trans.quantity);
  setText("dryVolumeLabel", trans.dryVolume);
  setText("cementBagWeightLabel", trans.cementBagWeight);
  setText("cementBagRateLabel", trans.cementBagRate);
  setText("sandRateLabel", trans.sandRate);
  setText("brickRateLabel", trans.brickRate);
  setText("subtractAreaLabel", trans.subtractArea);
  setText("wastePercentLabel", trans.wastePercent);
  setText("lengthUnitLabel", trans.lengthUnit);
  setText("brickTypeLabel", trans.brickType);
  setText("exchangeRateLabel", trans.exchangeRate);

  // buttons
  setText("printBtn", trans.print);
  setText("pdfBtn", trans.pdf);
  setText("calculateBtn", trans.calculate);
  setText("shareBtn", trans.share);
  setText("saveBtn", trans.save);
  setText("historyBtn", trans.history);

  // results table
  setText("materialTh", trans.material);
  setText("quantityTh", trans.quantity);
  setText("unitTh", trans.unit);
  setText("wallVolumeText", trans.wallVolume);
  setText("dryMortarText", trans.dryMortar);
  setText("cementText", trans.cement_volume);
  setText("sandText", trans.sand_volume);
  setText("numBricksText", trans.numberOfBricks);
  setText("wallWeightText", trans.wallWeight);
  setText("bricksCostText", trans.bricksCost);
  setText("cementBagsText", trans.cementBags);
  setText("cementCostText", trans.cementCost);
  setText("sandCostText", trans.sandCost);
  setText("totalCostText", trans.totalCost);

  // footer
  setText("speedText", trans.speed);
  setText("batteryText", trans.battery);

  // conversion
  setText("clickToConvert", trans.clickToConvert);

  // chart
  if (chart) {
    chart.options.plugins.title.text = trans.chartTitle;
    chart.data.labels = [trans.brick, trans.cement, trans.sand];
    chart.update();
  }
}

// تابع کمکی برای تنظیم متن
function setText(elementId, text) {
  const element = document.getElementById(elementId);
  if (element) {
    if (element.tagName === "INPUT" || element.tagName === "BUTTON") {
      element.value = text;
    } else {
      element.textContent = text;
    }
  }
}

// بارگذاری زبان ذخیره شده
function loadSavedLanguage() {
  const savedLang = localStorage.getItem("preferredLanguage");
  if (savedLang && languages[savedLang]) {
    changeLanguage(savedLang);

    // تنظیم select
    const langSelect = document.getElementById("languageSelect");
    if (langSelect) {
      langSelect.value = savedLang;
    }
  }
}

// اجرا بعد از بارگذاری صفحه
document.addEventListener("DOMContentLoaded", function () {
  loadSavedLanguage();
});
