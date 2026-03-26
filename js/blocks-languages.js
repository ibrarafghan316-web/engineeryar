// فایل زبان‌های چندگانه برای محاسبۀ بلاک
const blocksLanguages = {
  // ========== زبان دری (افغانستان) ==========
  prs: {
    // header
    appTitle: "محاسبۀ بلاک‌های دیوار",
    appSubtitle: "محاسبۀ تعداد بلاک، سیمنت، ریگ و مصالح",

    // units
    meter: "متر",
    centimeter: "سانتیمتر",
    foot: "فوت",

    // sections
    wallDimensions: "ابعاد دیوار",
    blockDimensions: "ابعاد بلاک",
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
    blockRate: "قیمت بلاک (فی یکی)",
    subtractArea: "کم کردن مساحت (در و پنجره)",
    wastePercent: "درصد ضایعات",
    lengthUnit: "واحد طول",
    blockType: "نوع بلاک",
    exchangeRate: "نرخ دالر",

    // block types
    standardBlock: "بلاک معمولی (۴۰×۲۰×۲۰)",
    hollowBlock: "بلاک توخالی",
    solidBlock: "بلاک توپر",
    lightweightBlock: "بلاک سبک",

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
    numberOfBlocks: "تعداد بلاک",
    wallWeight: "وزن دیوار",
    blocksCost: "قیمت بلاک",
    cementBags: "بوری‌های سیمنت",
    cementCost: "قیمت سیمنت",
    sandCost: "قیمت ریگ",
    totalCost: "جمله قیمت",

    // units text
    blocks: "بلاک",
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
    block: "بلاک",

    // conversion
    clickToConvert: "کلیک کنید برای تبدیل",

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
    appTitle: "د بلاکونو د دیوال محاسبه",
    appSubtitle: "د بلاکونو، سیمنټ، شګو او مصالحو شمېر محاسبه",

    // units
    meter: "متر",
    centimeter: "سانتي متر",
    foot: "فوټ",

    // sections
    wallDimensions: "د دیوار اندازه‌ګانې",
    blockDimensions: "د بلاک اندازه‌ګانې",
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
    blockRate: "د بلاک بیه (فی یوه)",
    subtractArea: "د ساحې کمول (در او کړکۍ)",
    wastePercent: "د ضایعاتو فیصدۍ",
    lengthUnit: "د اوږدوالي واحد",
    blockType: "د بلاک ډول",
    exchangeRate: "د ډالر نرخ",

    // block types
    standardBlock: "عام بلاک (۴۰×۲۰×۲۰)",
    hollowBlock: "خالي بلاک",
    solidBlock: "ډک بلاک",
    lightweightBlock: "سپک بلاک",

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
    numberOfBlocks: "د بلاکونو شمېر",
    wallWeight: "د دیوار وزن",
    blocksCost: "د بلاکونو بیه",
    cementBags: "د سیمنټ بوجۍ",
    cementCost: "د سیمنټ بیه",
    sandCost: "د شګو بیه",
    totalCost: "ټوله بیه",

    // units text
    blocks: "بلاکونه",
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
    block: "بلاک",

    // conversion
    clickToConvert: "د بدلولو لپاره کلیک وکړئ",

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
    appTitle: "Wall Blocks Calculator",
    appSubtitle: "Calculate blocks, cement, sand and materials",

    // units
    meter: "m",
    centimeter: "cm",
    foot: "ft",

    // sections
    wallDimensions: "Wall Dimensions",
    blockDimensions: "Block Dimensions",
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
    blockRate: "Block Rate (each)",
    subtractArea: "Subtract Area (doors/windows)",
    wastePercent: "Waste Percentage",
    lengthUnit: "Length Unit",
    blockType: "Block Type",
    exchangeRate: "Exchange Rate",

    // block types
    standardBlock: "Standard Block (40×20×20 cm)",
    hollowBlock: "Hollow Block",
    solidBlock: "Solid Block",
    lightweightBlock: "Lightweight Block",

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
    numberOfBlocks: "Number of Blocks",
    wallWeight: "Wall Weight",
    blocksCost: "Blocks Cost",
    cementBags: "Cement Bags",
    cementCost: "Cement Cost",
    sandCost: "Sand Cost",
    totalCost: "Total Cost",

    // units text
    blocks: "blocks",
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
    block: "Block",

    // conversion
    clickToConvert: "Click to convert",

    // menu
    quantity: "Quantity",
    rcc: "RCC",
    area: "Area",
    volume: "Volume",
    convert: "Convert",
  },
};

// زبان پیش‌فرض
let currentBlocksLanguage = "prs"; // prs, pus, eng

// تابع تغییر زبان
function changeBlocksLanguage(lang) {
  if (!blocksLanguages[lang]) {
    console.error("Language not supported:", lang);
    return;
  }

  currentBlocksLanguage = lang;
  const trans = blocksLanguages[lang];

  // به‌روزرسانی تمام متن‌های صفحه
  updateBlocksTextContent(trans);

  // ذخیره در localStorage
  localStorage.setItem("preferredBlocksLanguage", lang);

  // نمایش پیام
  showBlocksAlert(trans.success, "success");
}

// تابع به‌روزرسانی متن‌ها
function updateBlocksTextContent(trans) {
  // header
  setBlocksText("appTitle", trans.appTitle);
  setBlocksText("appSubtitle", trans.appSubtitle);

  // menu
  setBlocksText("menuQuantity", trans.quantity);
  setBlocksText("menuRcc", trans.rcc);
  setBlocksText("menuArea", trans.area);
  setBlocksText("menuVolume", trans.volume);
  setBlocksText("menuConvert", trans.convert);

  // sections
  setBlocksText("wallDimensionsTitle", trans.wallDimensions);
  setBlocksText("blockDimensionsTitle", trans.blockDimensions);
  setBlocksText("mortarTitle", trans.mortarAndRatio);
  setBlocksText("pricesTitle", trans.prices);

  // labels
  setBlocksText("lengthLabel", trans.length);
  setBlocksText("heightLabel", trans.height);
  setBlocksText("thicknessLabel", trans.thickness);
  setBlocksText("widthLabel", trans.width);
  setBlocksText("cementLabel", trans.cement);
  setBlocksText("sandLabel", trans.sand);
  setBlocksText("mortarThickLabel", trans.mortarThickness);
  setBlocksText("quantityLabel", trans.quantity);
  setBlocksText("dryVolumeLabel", trans.dryVolume);
  setBlocksText("cementBagWeightLabel", trans.cementBagWeight);
  setBlocksText("cementBagRateLabel", trans.cementBagRate);
  setBlocksText("sandRateLabel", trans.sandRate);
  setBlocksText("blockRateLabel", trans.blockRate);
  setBlocksText("subtractAreaLabel", trans.subtractArea);
  setBlocksText("wastePercentLabel", trans.wastePercent);
  setBlocksText("lengthUnitLabel", trans.lengthUnit);
  setBlocksText("blockTypeLabel", trans.blockType);
  setBlocksText("exchangeRateLabel", trans.exchangeRate);

  // buttons
  setBlocksText("printBtn", trans.print);
  setBlocksText("pdfBtn", trans.pdf);
  setBlocksText("calculateBtn", trans.calculate);
  setBlocksText("shareBtn", trans.share);
  setBlocksText("saveBtn", trans.save);
  setBlocksText("historyBtn", trans.history);

  // results table
  setBlocksText("materialTh", trans.material);
  setBlocksText("quantityTh", trans.quantity);
  setBlocksText("unitTh", trans.unit);
  setBlocksText("wallVolumeText", trans.wallVolume);
  setBlocksText("dryMortarText", trans.dryMortar);
  setBlocksText("cementText", trans.cement_volume);
  setBlocksText("sandText", trans.sand_volume);
  setBlocksText("numBlocksText", trans.numberOfBlocks);
  setBlocksText("wallWeightText", trans.wallWeight);
  setBlocksText("blocksCostText", trans.blocksCost);
  setBlocksText("cementBagsText", trans.cementBags);
  setBlocksText("cementCostText", trans.cementCost);
  setBlocksText("sandCostText", trans.sandCost);
  setBlocksText("totalCostText", trans.totalCost);

  // footer
  setBlocksText("speedText", trans.speed);
  setBlocksText("batteryText", trans.battery);

  // conversion
  setBlocksText("clickToConvert", trans.clickToConvert);

  // chart
  if (window.blocksChart) {
    window.blocksChart.options.plugins.title.text = trans.chartTitle;
    window.blocksChart.data.labels = [trans.block, trans.cement, trans.sand];
    window.blocksChart.update();
  }
}

// تابع کمکی برای تنظیم متن
function setBlocksText(elementId, text) {
  const element = document.getElementById(elementId);
  if (element) {
    if (element.tagName === "INPUT" || element.tagName === "BUTTON") {
      if (element.tagName === "BUTTON") {
        // برای دکمه‌ها، متن داخل span را هم تغییر بده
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
function loadBlocksSavedLanguage() {
  const savedLang = localStorage.getItem("preferredBlocksLanguage");
  if (savedLang && blocksLanguages[savedLang]) {
    changeBlocksLanguage(savedLang);

    // تنظیم select
    const langSelect = document.getElementById("blocksLanguageSelect");
    if (langSelect) {
      langSelect.value = savedLang;
    }
  }
}

// اجرا بعد از بارگذاری صفحه
document.addEventListener("DOMContentLoaded", function () {
  loadBlocksSavedLanguage();
});
