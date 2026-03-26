// فایل زبان‌های چندگانه برای محاسبۀ عمق تهداب (Depth of Foundation)
const depthLanguages = {
  // ========== زبان دری (افغانستان) ==========
  prs: {
    // header
    appTitle: "محاسبۀ عمق تهداب",
    appSubtitle:
      "محاسبۀ عمق پی ساختمان بر اساس ظرفیت باربری خاک و فرمول رانکین",

    // units
    meter: "متر",
    centimeter: "سانتیمتر",
    foot: "فوت",

    // sections
    soilParameters: "پارامترهای خاک",
    loadParameters: "پارامترهای بار",
    foundationParameters: "پارامترهای پی",
    results: "نتایج",
    history: "تاریخچه محاسبات",

    // labels
    soilType: "نوع خاک",
    bearingCapacity: "ظرفیت باربری خاک",
    unitWeight: "وزن مخصوص خاک",
    angleOfRepose: "زاویۀ استقرار",
    cohesion: "چسبندگی خاک",
    surcharge: "بار اضافی",
    loadOnColumn: "بار وارد بر ستون",
    columnSize: "ابعاد ستون",
    footingWidth: "عرض پی",
    safetyFactor: "ضریب اطمینان",
    waterTableDepth: "عمق سطح آب زیرزمینی",

    // soil types
    softClay: "خاک رس نرم",
    stiffClay: "خاک رس سخت",
    looseSand: "شن سست",
    denseSand: "شن متراکم",
    gravel: "جغل",
    rock: "سنگ",

    // buttons
    print: "پرینت",
    pdf: "PDF",
    calculate: "محاسبه",
    share: "شریک",
    save: "ذخیره",
    history: "تاریخچه",

    // formulas
    rankineFormula: "فرمول رانکین",
    terzaghiFormula: "فرمول ترزاقی",
    meyerhofFormula: "فرمول مایرهوف",

    // results table
    minimumDepth: "حداقل عمق مورد نیاز",
    recommendedDepth: "عمق توصیه شده",
    safeBearingCapacity: "ظرفیت باربری مجاز",
    footingArea: "مساحت پی",
    settlement: "نشست پیش‌بینی شده",

    // units text
    m: "m",
    cm: "cm",
    ft: "ft",
    kPa: "kPa",
    kNm3: "kN/m³",
    degrees: "درجه",
    mm: "mm",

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

    // conversion
    clickToConvert: "کلیک کنید برای تبدیل واحد عمق",

    // menu
    quantity: "مقدار",
    rcc: "RCC",
    area: "مساحت",
    volume: "حجم",
    convert: "تبدیل",

    // depth specific
    foundationType: "نوع پی",
    isolatedFooting: "پی منفرد",
    stripFooting: "پی نواری",
    raftFoundation: "پی گسترده",

    // rankine formula explanation
    rankineInfo: "بر اساس فرمول رانکین: Df = (q/γ) × [(1-sinφ)/(1+sinφ)]²",
  },

  // ========== زبان پشتو ==========
  pus: {
    // header
    appTitle: "د تهداب ژوروالی محاسبه",
    appSubtitle:
      "د خاورې د بار وړتیا او د رانکین فورمول پر بنسټ د تهداب ژوروالی محاسبه",

    // units
    meter: "متر",
    centimeter: "سانتي متر",
    foot: "فوټ",

    // sections
    soilParameters: "د خاورې پارامترونه",
    loadParameters: "د بار پارامترونه",
    foundationParameters: "د تهداب پارامترونه",
    results: "پایلې",
    history: "پخوانۍ محاسبې",

    // labels
    soilType: "د خاورې ډول",
    bearingCapacity: "د خاورې بار وړتیا",
    unitWeight: "د خاورې خاص وزن",
    angleOfRepose: "د استقرار زاویه",
    cohesion: "د خاورې چسپندوالی",
    surcharge: "اضافي بار",
    loadOnColumn: "په ستنه باندې بار",
    columnSize: "د ستنې اندازه",
    footingWidth: "د تهداب پلنوالی",
    safetyFactor: "د خوندیتوب ضریب",
    waterTableDepth: "د ځمکې لاندې اوبو ژوروالی",

    // soil types
    softClay: "نرمه خټه",
    stiffClay: "سخته خټه",
    looseSand: "سست شګه",
    denseSand: "ګڼه شګه",
    gravel: "جغل",
    rock: "ډبره",

    // buttons
    print: "چاپ",
    pdf: "PDF",
    calculate: "محاسبه",
    share: "شریکول",
    save: "ذخیره",
    history: "تاریخچه",

    // formulas
    rankineFormula: "د رانکین فورمول",
    terzaghiFormula: "د ترزاقي فورمول",
    meyerhofFormula: "د مایرهوف فورمول",

    // results table
    minimumDepth: "لږ تر لږه ژوروالی",
    recommendedDepth: "سپارښت شوی ژوروالی",
    safeBearingCapacity: "د بار وړتیا اجازه",
    footingArea: "د تهداب ساحه",
    settlement: "اټکل شوی ناستوالی",

    // units text
    m: "m",
    cm: "cm",
    ft: "ft",
    kPa: "kPa",
    kNm3: "kN/m³",
    degrees: "درجه",
    mm: "mm",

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

    // conversion
    clickToConvert: "د ژوروالي د بدلولو لپاره کلیک وکړئ",

    // menu
    quantity: "مقدار",
    rcc: "RCC",
    area: "ساحه",
    volume: "حجم",
    convert: "بدلول",

    // depth specific
    foundationType: "د تهداب ډول",
    isolatedFooting: "جلا تهداب",
    stripFooting: "نواري تهداب",
    raftFoundation: "پراخ تهداب",

    // rankine formula explanation
    rankineInfo: "د رانکین فورمول پر بنسټ: Df = (q/γ) × [(1-sinφ)/(1+sinφ)]²",
  },

  // ========== زبان انگلیسی ==========
  eng: {
    // header
    appTitle: "Depth of Foundation Calculator",
    appSubtitle:
      "Calculate foundation depth based on soil bearing capacity and Rankine formula",

    // units
    meter: "m",
    centimeter: "cm",
    foot: "ft",

    // sections
    soilParameters: "Soil Parameters",
    loadParameters: "Load Parameters",
    foundationParameters: "Foundation Parameters",
    results: "Results",
    history: "Calculation History",

    // labels
    soilType: "Soil Type",
    bearingCapacity: "Bearing Capacity",
    unitWeight: "Unit Weight",
    angleOfRepose: "Angle of Repose",
    cohesion: "Cohesion",
    surcharge: "Surcharge",
    loadOnColumn: "Load on Column",
    columnSize: "Column Size",
    footingWidth: "Footing Width",
    safetyFactor: "Safety Factor",
    waterTableDepth: "Water Table Depth",

    // soil types
    softClay: "Soft Clay",
    stiffClay: "Stiff Clay",
    looseSand: "Loose Sand",
    denseSand: "Dense Sand",
    gravel: "Gravel",
    rock: "Rock",

    // buttons
    print: "Print",
    pdf: "PDF",
    calculate: "Calculate",
    share: "Share",
    save: "Save",
    history: "History",

    // formulas
    rankineFormula: "Rankine Formula",
    terzaghiFormula: "Terzaghi Formula",
    meyerhofFormula: "Meyerhof Formula",

    // results table
    minimumDepth: "Minimum Required Depth",
    recommendedDepth: "Recommended Depth",
    safeBearingCapacity: "Safe Bearing Capacity",
    footingArea: "Footing Area",
    settlement: "Estimated Settlement",

    // units text
    m: "m",
    cm: "cm",
    ft: "ft",
    kPa: "kPa",
    kNm3: "kN/m³",
    degrees: "degrees",
    mm: "mm",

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

    // conversion
    clickToConvert: "Click to convert depth units",

    // menu
    quantity: "Quantity",
    rcc: "RCC",
    area: "Area",
    volume: "Volume",
    convert: "Convert",

    // depth specific
    foundationType: "Foundation Type",
    isolatedFooting: "Isolated Footing",
    stripFooting: "Strip Footing",
    raftFoundation: "Raft Foundation",

    // rankine formula explanation
    rankineInfo: "Based on Rankine formula: Df = (q/γ) × [(1-sinφ)/(1+sinφ)]²",
  },
};

// زبان پیش‌فرض
let currentDepthLanguage = "prs"; // prs, pus, eng

// تابع تغییر زبان
function changeDepthLanguage(lang) {
  if (!depthLanguages[lang]) {
    console.error("Language not supported:", lang);
    return;
  }

  currentDepthLanguage = lang;
  const trans = depthLanguages[lang];

  // به‌روزرسانی تمام متن‌های صفحه
  updateDepthTextContent(trans);

  // ذخیره در localStorage
  localStorage.setItem("preferredDepthLanguage", lang);

  // نمایش پیام
  showDepthAlert(trans.success, "success");
}

// تابع به‌روزرسانی متن‌ها
function updateDepthTextContent(trans) {
  // header
  setDepthText("appTitle", trans.appTitle);
  setDepthText("appSubtitle", trans.appSubtitle);

  // menu
  setDepthText("menuQuantity", trans.quantity);
  setDepthText("menuRcc", trans.rcc);
  setDepthText("menuArea", trans.area);
  setDepthText("menuVolume", trans.volume);
  setDepthText("menuConvert", trans.convert);

  // sections
  setDepthText("soilParametersTitle", trans.soilParameters);
  setDepthText("loadParametersTitle", trans.loadParameters);
  setDepthText("foundationParametersTitle", trans.foundationParameters);

  // labels
  setDepthText("soilTypeLabel", trans.soilType);
  setDepthText("bearingCapacityLabel", trans.bearingCapacity);
  setDepthText("unitWeightLabel", trans.unitWeight);
  setDepthText("angleOfReposeLabel", trans.angleOfRepose);
  setDepthText("cohesionLabel", trans.cohesion);
  setDepthText("surchargeLabel", trans.surcharge);
  setDepthText("loadOnColumnLabel", trans.loadOnColumn);
  setDepthText("columnSizeLabel", trans.columnSize);
  setDepthText("footingWidthLabel", trans.footingWidth);
  setDepthText("safetyFactorLabel", trans.safetyFactor);
  setDepthText("waterTableDepthLabel", trans.waterTableDepth);
  setDepthText("lengthUnitLabel", trans.lengthUnit || trans.meter);
  setDepthText("foundationTypeLabel", trans.foundationType);
  setDepthText("formulaLabel", "فرمول محاسبه");

  // buttons
  setDepthText("printBtn", trans.print);
  setDepthText("pdfBtn", trans.pdf);
  setDepthText("calculateBtn", trans.calculate);
  setDepthText("shareBtn", trans.share);
  setDepthText("saveBtn", trans.save);
  setDepthText("historyBtn", trans.history);

  // results table headers
  setDepthText("materialHeader", trans.material || "Parameter");
  setDepthText("quantityHeader", trans.quantity);
  setDepthText("unitHeader", trans.unit || "Unit");

  // results table rows
  setDepthText("minimumDepthText", trans.minimumDepth);
  setDepthText("recommendedDepthText", trans.recommendedDepth);
  setDepthText("safeBearingCapacityText", trans.safeBearingCapacity);
  setDepthText("footingAreaText", trans.footingArea);
  setDepthText("settlementText", trans.settlement);

  // formula info
  const formulaElement = document.getElementById("rankineFormulaInfo");
  if (formulaElement) {
    formulaElement.textContent = trans.rankineInfo;
  }

  // footer
  setDepthText("speedText", trans.speed);
  setDepthText("batteryText", trans.battery);

  // conversion
  setDepthText("clickToConvert", trans.clickToConvert);

  // soil type options
  const soilTypeSelect = document.getElementById("soilType");
  if (soilTypeSelect) {
    const options = soilTypeSelect.options;
    if (options.length >= 6) {
      options[0].text = trans.softClay;
      options[1].text = trans.stiffClay;
      options[2].text = trans.looseSand;
      options[3].text = trans.denseSand;
      options[4].text = trans.gravel;
      options[5].text = trans.rock;
    }
  }

  // foundation type options
  const foundationTypeSelect = document.getElementById("foundationType");
  if (foundationTypeSelect) {
    const options = foundationTypeSelect.options;
    if (options.length >= 3) {
      options[0].text = trans.isolatedFooting;
      options[1].text = trans.stripFooting;
      options[2].text = trans.raftFoundation;
    }
  }
}

// تابع کمکی برای تنظیم متن
function setDepthText(elementId, text) {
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
function loadDepthSavedLanguage() {
  const savedLang = localStorage.getItem("preferredDepthLanguage");
  if (savedLang && depthLanguages[savedLang]) {
    changeDepthLanguage(savedLang);

    // تنظیم select
    const langSelect = document.getElementById("depthLanguageSelect");
    if (langSelect) {
      langSelect.value = savedLang;
    }
  }
}

// اجرا بعد از بارگذاری صفحه
document.addEventListener("DOMContentLoaded", function () {
  loadDepthSavedLanguage();
});
