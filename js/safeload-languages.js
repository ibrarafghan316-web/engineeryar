// فایل زبان‌های چندگانه برای محاسبۀ بار مطمئن (Safe Load)
const safeLoadLanguages = {
  // ========== زبان دری (افغانستان) ==========
  prs: {
    // header
    appTitle: "محاسبۀ بار مطمئن",
    appSubtitle: "محاسبۀ وزن کانکریت، فولاد و بار کل برای انواع سازه‌ها",

    // units
    meter: "متر",
    centimeter: "سانتیمتر",
    foot: "فوت",

    // sections
    slabDimensions: "ابعاد سلب",
    columnDimensions: "ابعاد ستون",
    beamDimensions: "ابعاد بیم",
    foundationDimensions: "ابعاد تهداب",
    requirements: "مشخصات مورد نیاز",
    results: "نتایج",
    history: "تاریخچه محاسبات",

    // labels
    length: "طول (L)",
    width: "عرض (w)",
    thickness: "ضخامت (T)",
    height: "ارتفاع (H)",
    sideA: "ضلع اول (a)",
    sideB: "ضلع دوم (b)",
    diameter: "قطر (d)",
    steelPercentage: "درصد فولاد",
    concreteDensity: "چگالی کانکریت",
    steelDensity: "چگالی فولاد",

    // buttons
    print: "پرینت",
    pdf: "PDF",
    calculate: "محاسبه",
    share: "شریک",
    save: "ذخیره",
    history: "تاریخچه",

    // results table
    concrete: "کانکریت",
    steel: "فولاد",
    totalLoad: "بار کل",

    // units text
    kg: "kg",
    lb: "lb",
    tonne: "تن",
    usTon: "تن امریکایی",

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

    // currency (برای سازگاری)
    afghani: "افغانی",
    dollar: "دالر",

    // conversion
    clickToConvert: "کلیک کنید برای تبدیل واحد وزن",

    // menu
    quantity: "مقدار",
    rcc: "RCC",
    area: "مساحت",
    volume: "حجم",
    convert: "تبدیل",

    // safe load specific
    loadType: "نوع بار",
    deadLoad: "بار مرده",
    liveLoad: "بار زنده",
    totalLoad: "بار کل",
    safetyFactor: "ضریب اطمینان",
    minSteel: "حداقل فولاد",
    maxSteel: "حداکثر فولاد",

    // structure types
    slab: "سلب",
    column: "ستون",
    beam: "بیم",
    foundation: "تهداب",
    squareColumn: "ستون مربعی",
    circularColumn: "ستون مدور",
    rectangularBeam: "بیم مستطیلی",
    stripFoundation: "تهداب نواری",
    isolatedFoundation: "تهداب منفرد",
  },

  // ========== زبان پشتو ==========
  pus: {
    // header
    appTitle: "د خوندي بار محاسبه",
    appSubtitle: "د کنکریټ، فولادو او ټول بار وزن د بېلابېلو جوړښتونو لپاره",

    // units
    meter: "متر",
    centimeter: "سانتي متر",
    foot: "فوټ",

    // sections
    slabDimensions: "د سلب اندازه‌ګانې",
    columnDimensions: "د ستنې اندازه‌ګانې",
    beamDimensions: "د بیم اندازه‌ګانې",
    foundationDimensions: "د تهداب اندازه‌ګانې",
    requirements: "اړین مشخصات",
    results: "پایلې",
    history: "پخوانۍ محاسبې",

    // labels
    length: "اوږدوالی (L)",
    width: "پلنوالی (w)",
    thickness: "ضخامت (T)",
    height: "لوړوالی (H)",
    sideA: "لومړی اړخ (a)",
    sideB: "دوهم اړخ (b)",
    diameter: "قطر (d)",
    steelPercentage: "د فولادو فیصدي",
    concreteDensity: "د کنکریټ کثافت",
    steelDensity: "د فولادو کثافت",

    // buttons
    print: "چاپ",
    pdf: "PDF",
    calculate: "محاسبه",
    share: "شریکول",
    save: "ذخیره",
    history: "تاریخچه",

    // results table
    concrete: "کنکریټ",
    steel: "فولاد",
    totalLoad: "ټول بار",

    // units text
    kg: "kg",
    lb: "lb",
    tonne: "ټنه",
    usTon: "امریکايي ټنه",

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

    // currency (برای سازگاری)
    afghani: "افغانۍ",
    dollar: "ډالر",

    // conversion
    clickToConvert: "د وزن د بدلولو لپاره کلیک وکړئ",

    // menu
    quantity: "مقدار",
    rcc: "RCC",
    area: "ساحه",
    volume: "حجم",
    convert: "بدلول",

    // safe load specific
    loadType: "د بار ډول",
    deadLoad: "مړ بار",
    liveLoad: "ژوندی بار",
    totalLoad: "ټول بار",
    safetyFactor: "د خوندیتوب ضریب",
    minSteel: "لږ تر لږه فولاد",
    maxSteel: "ډېر تر ډېره فولاد",

    // structure types
    slab: "سلب",
    column: "ستون",
    beam: "بیم",
    foundation: "تهداب",
    squareColumn: "مربعي ستنه",
    circularColumn: "مدور ستنه",
    rectangularBeam: "مستطیلي بیم",
    stripFoundation: "نواري تهداب",
    isolatedFoundation: "جلا تهداب",
  },

  // ========== زبان انگلیسی ==========
  eng: {
    // header
    appTitle: "Safe Load Calculator",
    appSubtitle:
      "Calculate concrete, steel weight and total load for various structures",

    // units
    meter: "m",
    centimeter: "cm",
    foot: "ft",

    // sections
    slabDimensions: "Slab Dimensions",
    columnDimensions: "Column Dimensions",
    beamDimensions: "Beam Dimensions",
    foundationDimensions: "Foundation Dimensions",
    requirements: "Requirements",
    results: "Results",
    history: "Calculation History",

    // labels
    length: "Length (L)",
    width: "Width (w)",
    thickness: "Thickness (T)",
    height: "Height (H)",
    sideA: "Side (a)",
    sideB: "Side (b)",
    diameter: "Diameter (d)",
    steelPercentage: "Steel Percentage",
    concreteDensity: "Concrete Density",
    steelDensity: "Steel Density",

    // buttons
    print: "Print",
    pdf: "PDF",
    calculate: "Calculate",
    share: "Share",
    save: "Save",
    history: "History",

    // results table
    concrete: "Concrete",
    steel: "Steel",
    totalLoad: "Total Load",

    // units text
    kg: "kg",
    lb: "lb",
    tonne: "tonne",
    usTon: "US ton",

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

    // currency (برای سازگاری)
    afghani: "AFN",
    dollar: "USD",

    // conversion
    clickToConvert: "Click to convert weight units",

    // menu
    quantity: "Quantity",
    rcc: "RCC",
    area: "Area",
    volume: "Volume",
    convert: "Convert",

    // safe load specific
    loadType: "Load Type",
    deadLoad: "Dead Load",
    liveLoad: "Live Load",
    totalLoad: "Total Load",
    safetyFactor: "Safety Factor",
    minSteel: "Minimum Steel",
    maxSteel: "Maximum Steel",

    // structure types
    slab: "Slab",
    column: "Column",
    beam: "Beam",
    foundation: "Foundation",
    squareColumn: "Square Column",
    circularColumn: "Circular Column",
    rectangularBeam: "Rectangular Beam",
    stripFoundation: "Strip Foundation",
    isolatedFoundation: "Isolated Foundation",
  },
};

// زبان پیش‌فرض
let currentSafeLoadLanguage = "prs"; // prs, pus, eng

// تابع تغییر زبان
function changeSafeLoadLanguage(lang) {
  if (!safeLoadLanguages[lang]) {
    console.error("Language not supported:", lang);
    return;
  }

  currentSafeLoadLanguage = lang;
  const trans = safeLoadLanguages[lang];

  // به‌روزرسانی تمام متن‌های صفحه
  updateSafeLoadTextContent(trans);

  // ذخیره در localStorage
  localStorage.setItem("preferredSafeLoadLanguage", lang);

  // نمایش پیام
  showSafeLoadAlert(trans.success, "success");
}

// تابع به‌روزرسانی متن‌ها
function updateSafeLoadTextContent(trans) {
  // header
  setSafeLoadText("appTitle", trans.appTitle);
  setSafeLoadText("appSubtitle", trans.appSubtitle);

  // menu
  setSafeLoadText("menuQuantity", trans.quantity);
  setSafeLoadText("menuRcc", trans.rcc);
  setSafeLoadText("menuArea", trans.area);
  setSafeLoadText("menuVolume", trans.volume);
  setSafeLoadText("menuConvert", trans.convert);

  // main menu items (سلب، ستون، بیم، تهداب)
  setSafeLoadText("menuSlab", trans.slab);
  setSafeLoadText("menuColumn", trans.column);
  setSafeLoadText("menuBeam", trans.beam);
  setSafeLoadText("menuFoundation", trans.foundation);

  // sections (عنوان‌ها بر اساس نوع سازه تغییر می‌کنند)
  updateSectionTitles(trans);

  // labels عمومی
  setSafeLoadText("steelPercentageLabel", trans.steelPercentage);
  setSafeLoadText("concreteDensityLabel", trans.concreteDensity);
  setSafeLoadText("steelDensityLabel", trans.steelDensity);
  setSafeLoadText("lengthUnitLabel", trans.lengthUnit || trans.meter);

  // buttons
  setSafeLoadText("printBtn", trans.print);
  setSafeLoadText("pdfBtn", trans.pdf);
  setSafeLoadText("calculateBtn", trans.calculate);
  setSafeLoadText("shareBtn", trans.share);
  setSafeLoadText("saveBtn", trans.save);
  setSafeLoadText("historyBtn", trans.history);

  // results table headers
  setSafeLoadText("materialHeader", trans.material || "Material");
  setSafeLoadText("quantityHeader", trans.quantity);
  setSafeLoadText("unitHeader", trans.unit || "Unit");

  // results table rows
  setSafeLoadText("concreteText", trans.concrete);
  setSafeLoadText("steelText", trans.steel);
  setSafeLoadText("totalLoadText", trans.totalLoad);

  // footer
  setSafeLoadText("speedText", trans.speed);
  setSafeLoadText("batteryText", trans.battery);

  // conversion
  setSafeLoadText("clickToConvert", trans.clickToConvert);

  // unit badges
  const badges = document.querySelectorAll(".unit-badge");
  if (badges.length >= 4) {
    badges[0].textContent = trans.kg;
    badges[1].textContent = trans.lb;
    badges[2].textContent = trans.tonne;
    badges[3].textContent = trans.usTon;
  }
}

// به‌روزرسانی عنوان‌های بخش‌ها بر اساس نوع سازه
function updateSectionTitles(trans) {
  const structureType =
    document.getElementById("structureType")?.value || "slab";

  let dimensionsTitle = "";
  let dimensionsId = "";

  switch (structureType) {
    case "slab":
      dimensionsTitle = trans.slab + " " + trans.dimensions;
      dimensionsId = "slabDimensionsTitle";
      break;
    case "column":
      dimensionsTitle = trans.column + " " + trans.dimensions;
      dimensionsId = "columnDimensionsTitle";
      break;
    case "beam":
      dimensionsTitle = trans.beam + " " + trans.dimensions;
      dimensionsId = "beamDimensionsTitle";
      break;
    case "foundation":
      dimensionsTitle = trans.foundation + " " + trans.dimensions;
      dimensionsId = "foundationDimensionsTitle";
      break;
  }

  setSafeLoadText(dimensionsId, dimensionsTitle);
}

// تابع کمکی برای تنظیم متن
function setSafeLoadText(elementId, text) {
  const element = document.getElementById(elementId);
  if (element) {
    if (
      element.tagName === "INPUT" ||
      element.tagName === "BUTTON" ||
      element.tagName === "SPAN"
    ) {
      if (element.tagName === "BUTTON") {
        const span = element.querySelector("span");
        if (span) {
          span.textContent = text;
        } else {
          element.innerHTML = `<i class="${element.querySelector("i")?.className}"></i> ${text}`;
        }
      } else {
        element.textContent = text;
      }
    } else {
      element.textContent = text;
    }
  }
}

// بارگذاری زبان ذخیره شده
function loadSafeLoadSavedLanguage() {
  const savedLang = localStorage.getItem("preferredSafeLoadLanguage");
  if (savedLang && safeLoadLanguages[savedLang]) {
    changeSafeLoadLanguage(savedLang);

    // تنظیم select
    const langSelect = document.getElementById("safeLoadLanguageSelect");
    if (langSelect) {
      langSelect.value = savedLang;
    }
  }
}

// اجرا بعد از بارگذاری صفحه
document.addEventListener("DOMContentLoaded", function () {
  loadSafeLoadSavedLanguage();
});
