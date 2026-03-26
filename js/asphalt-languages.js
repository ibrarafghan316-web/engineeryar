// فایل زبان‌های چندگانه برای محاسبۀ اسفالت (Asphalt)
const asphaltLanguages = {
  // ========== زبان دری (افغانستان) ==========
  prs: {
    // header
    appTitle: "محاسبۀ اسفالت",
    appSubtitle: "محاسبۀ حجم اسفالت، وزن و قیمت برای سردک",

    // units
    meter: "متر",
    centimeter: "سانتیمتر",
    foot: "فوت",

    // sections
    roadDimensions: "ابعاد سردک",
    requirements: "مشخصات مورد نیاز",
    prices: "قیمت‌ها (اختیاری)",
    history: "تاریخچه محاسبات",

    // labels
    length: "طول (L)",
    width: "عرض (w)",
    thickness: "ضخامت (T)",
    quantity: "تعداد",
    wastePercent: "فیصدی ضایعات",
    asphaltRate: "قیمت اسفالت (فی کیلو)",

    // buttons
    print: "پرینت",
    pdf: "PDF",
    calculate: "محاسبه",
    share: "شریک",
    save: "ذخیره",
    history: "تاریخچه",

    // results table
    volume: "حجم",
    asphalt: "اسفالت",
    asphaltCost: "قیمت اسفالت",

    // units text
    m3: "m³",
    ft3: "ft³",
    yd3: "yd³",
    brass: "brass",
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

    // conversion
    clickToConvert: "کلیک کنید برای تبدیل واحد حجم",

    // menu
    quantity: "مقدار",
    rcc: "RCC",
    area: "مساحت",
    volume: "حجم",
    convert: "تبدیل",

    // asphalt specific
    asphaltType: "نوع اسفالت",
    denseGraded: "اسفالت متراکم",
    openGraded: "اسفالت باز",
    stoneMastic: "اسفالت ماستیک سنگی",
    porousAsphalt: "اسفالت متخلخل",
    density: "چگالی",
    standardDensity: "۲۳۵۰ kg/m³",
  },

  // ========== زبان پشتو ==========
  pus: {
    // header
    appTitle: "د اسفالت محاسبه",
    appSubtitle: "د اسفالت حجم، وزن او بیه د سړک لپاره",

    // units
    meter: "متر",
    centimeter: "سانتي متر",
    foot: "فوټ",

    // sections
    roadDimensions: "د سړک اندازه‌ګانې",
    requirements: "اړین مشخصات",
    prices: "بیې (اختیاري)",
    history: "پخوانۍ محاسبې",

    // labels
    length: "اوږدوالی (L)",
    width: "پلنوالی (w)",
    thickness: "ضخامت (T)",
    quantity: "تعداد",
    wastePercent: "د ضایعاتو فیصدي",
    asphaltRate: "د اسفالت بیه (فی کیلو)",

    // buttons
    print: "چاپ",
    pdf: "PDF",
    calculate: "محاسبه",
    share: "شریکول",
    save: "ذخیره",
    history: "تاریخچه",

    // results table
    volume: "حجم",
    asphalt: "اسفالت",
    asphaltCost: "د اسفالت بیه",

    // units text
    m3: "m³",
    ft3: "ft³",
    yd3: "yd³",
    brass: "brass",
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

    // conversion
    clickToConvert: "د حجم د بدلولو لپاره کلیک وکړئ",

    // menu
    quantity: "مقدار",
    rcc: "RCC",
    area: "ساحه",
    volume: "حجم",
    convert: "بدلول",

    // asphalt specific
    asphaltType: "د اسفالت ډول",
    denseGraded: "ګڼ اسفالت",
    openGraded: "خلاص اسفالت",
    stoneMastic: "ډبرین ماستیک",
    porousAsphalt: "سوری لرونکی اسفالت",
    density: "کثافت",
    standardDensity: "۲۳۵۰ kg/m³",
  },

  // ========== زبان انگلیسی ==========
  eng: {
    // header
    appTitle: "Asphalt Calculator",
    appSubtitle: "Calculate asphalt volume, weight and cost for road",

    // units
    meter: "m",
    centimeter: "cm",
    foot: "ft",

    // sections
    roadDimensions: "Road Dimensions",
    requirements: "Requirements",
    prices: "Prices (Optional)",
    history: "Calculation History",

    // labels
    length: "Length (L)",
    width: "Width (w)",
    thickness: "Thickness (T)",
    quantity: "Quantity",
    wastePercent: "Waste Percentage",
    asphaltRate: "Asphalt Rate (per kg)",

    // buttons
    print: "Print",
    pdf: "PDF",
    calculate: "Calculate",
    share: "Share",
    save: "Save",
    history: "History",

    // results table
    volume: "Volume",
    asphalt: "Asphalt",
    asphaltCost: "Asphalt Cost",

    // units text
    m3: "m³",
    ft3: "ft³",
    yd3: "yd³",
    brass: "brass",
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

    // conversion
    clickToConvert: "Click to convert volume units",

    // menu
    quantity: "Quantity",
    rcc: "RCC",
    area: "Area",
    volume: "Volume",
    convert: "Convert",

    // asphalt specific
    asphaltType: "Asphalt Type",
    denseGraded: "Dense Graded",
    openGraded: "Open Graded",
    stoneMastic: "Stone Mastic",
    porousAsphalt: "Porous Asphalt",
    density: "Density",
    standardDensity: "2350 kg/m³",
  },
};

// زبان پیش‌فرض
let currentAsphaltLanguage = "prs"; // prs, pus, eng

// تابع تغییر زبان
function changeAsphaltLanguage(lang) {
  if (!asphaltLanguages[lang]) {
    console.error("Language not supported:", lang);
    return;
  }

  currentAsphaltLanguage = lang;
  const trans = asphaltLanguages[lang];

  // به‌روزرسانی تمام متن‌های صفحه
  updateAsphaltTextContent(trans);

  // ذخیره در localStorage
  localStorage.setItem("preferredAsphaltLanguage", lang);

  // نمایش پیام
  showAsphaltAlert(trans.success, "success");
}

// تابع به‌روزرسانی متن‌ها
function updateAsphaltTextContent(trans) {
  // header
  setAsphaltText("appTitle", trans.appTitle);
  setAsphaltText("appSubtitle", trans.appSubtitle);

  // menu
  setAsphaltText("menuQuantity", trans.quantity);
  setAsphaltText("menuRcc", trans.rcc);
  setAsphaltText("menuArea", trans.area);
  setAsphaltText("menuVolume", trans.volume);
  setAsphaltText("menuConvert", trans.convert);

  // sections
  setAsphaltText("roadDimensionsTitle", trans.roadDimensions);
  setAsphaltText("requirementsTitle", trans.requirements);
  setAsphaltText("pricesTitle", trans.prices);

  // labels
  setAsphaltText("lengthLabel", trans.length);
  setAsphaltText("widthLabel", trans.width);
  setAsphaltText("thicknessLabel", trans.thickness);
  setAsphaltText("quantityLabel", trans.quantity);
  setAsphaltText("wasteLabel", trans.wastePercent);
  setAsphaltText("asphaltRateLabel", trans.asphaltRate);
  setAsphaltText("lengthUnitLabel", trans.lengthUnit || trans.meter);
  setAsphaltText("asphaltTypeLabel", trans.asphaltType);

  // buttons
  setAsphaltText("printBtn", trans.print);
  setAsphaltText("pdfBtn", trans.pdf);
  setAsphaltText("calculateBtn", trans.calculate);
  setAsphaltText("shareBtn", trans.share);
  setAsphaltText("saveBtn", trans.save);
  setAsphaltText("historyBtn", trans.history);

  // results table headers
  setAsphaltText("materialHeader", trans.material || "Material");
  setAsphaltText("quantityHeader", trans.quantity);
  setAsphaltText("unitHeader", trans.unit || "Unit");

  // results table rows
  setAsphaltText("volumeText", trans.volume);
  setAsphaltText("asphaltText", trans.asphalt);
  setAsphaltText("asphaltCostText", trans.asphaltCost);

  // footer
  setAsphaltText("speedText", trans.speed);
  setAsphaltText("batteryText", trans.battery);

  // conversion
  setAsphaltText("clickToConvert", trans.clickToConvert);

  // unit badges
  const badges = document.querySelectorAll(".unit-badge");
  if (badges.length >= 4) {
    badges[0].textContent = trans.m3;
    badges[1].textContent = trans.ft3;
    badges[2].textContent = trans.yd3;
    badges[3].textContent = trans.brass;
  }

  // asphalt type options
  const asphaltTypeSelect = document.getElementById("asphaltType");
  if (asphaltTypeSelect) {
    const options = asphaltTypeSelect.options;
    if (options.length >= 4) {
      options[0].text = trans.denseGraded;
      options[1].text = trans.openGraded;
      options[2].text = trans.stoneMastic;
      options[3].text = trans.porousAsphalt;
    }
  }

  // density display
  const densityElement = document.getElementById("densityDisplay");
  if (densityElement) {
    densityElement.textContent = trans.standardDensity;
  }
}

// تابع کمکی برای تنظیم متن
function setAsphaltText(elementId, text) {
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
function loadAsphaltSavedLanguage() {
  const savedLang = localStorage.getItem("preferredAsphaltLanguage");
  if (savedLang && asphaltLanguages[savedLang]) {
    changeAsphaltLanguage(savedLang);

    // تنظیم select
    const langSelect = document.getElementById("asphaltLanguageSelect");
    if (langSelect) {
      langSelect.value = savedLang;
    }
  }
}

// اجرا بعد از بارگذاری صفحه
document.addEventListener("DOMContentLoaded", function () {
  loadAsphaltSavedLanguage();
});
