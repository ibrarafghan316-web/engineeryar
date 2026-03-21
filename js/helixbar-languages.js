// فایل زبان‌های چندگانه برای محاسبۀ سیخ حلزونی (Helix Bar)
const helixBarLanguages = {
  // ========== زبان دری (افغانستان) ==========
  prs: {
    // header
    appTitle: "محاسبۀ سیخ حلزونی",
    appSubtitle: "محاسبۀ طول برش سیخ حلزونی برای ستون‌ها و شمع‌ها",

    // units
    meter: "متر",
    centimeter: "سانتیمتر",
    millimeter: "ملی‌متر",
    foot: "فوت",

    // sections
    helixDimensions: "ابعاد سیخ حلزونی",
    results: "نتایج",
    history: "تاریخچه محاسبات",

    // labels
    height: "ارتفاع (H)",
    diameter: "قطر (D)",
    pitch: "گام (p)",
    barDiameter: "قطر سیخ",
    numberOfTurns: "تعداد حلقه‌ها",
    totalLength: "طول کل",

    // buttons
    print: "پرینت",
    pdf: "PDF",
    calculate: "محاسبه",
    share: "شریک",
    save: "ذخیره",
    history: "تاریخچه",

    // results table
    cuttingLength: "طول برش",

    // units text
    m: "m",
    ft: "ft",
    yd: "yd",
    cm: "cm",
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

    // currency (برای سازگاری)
    afghani: "افغانی",
    dollar: "دالر",

    // conversion
    clickToConvert: "کلیک کنید برای تبدیل واحد طول",

    // menu
    quantity: "مقدار",
    rcc: "RCC",
    area: "مساحت",
    volume: "حجم",
    convert: "تبدیل",

    // helix specific
    helixType: "نوع حلزون",
    spiral: "مارپیچ",
    circularStirrup: "خاموت دایره‌ای",
    pileReinforcement: "آرماتور شمع",
    columnTie: "خاموت ستون",
    formula: "فرمول: L = √[(πD)² + p²] × n",
  },

  // ========== زبان پشتو ==========
  pus: {
    // header
    appTitle: "د هیلکس بار محاسبه",
    appSubtitle:
      "د ستنو او سولګرونو لپاره د هیلکس بار د پرې کولو اوږدوالی محاسبه",

    // units
    meter: "متر",
    centimeter: "سانتي متر",
    millimeter: "ملی متر",
    foot: "فوټ",

    // sections
    helixDimensions: "د هیلکس بار اندازه‌ګانې",
    results: "پایلې",
    history: "پخوانۍ محاسبې",

    // labels
    height: "لوړوالی (H)",
    diameter: "قطر (D)",
    pitch: "ګام (p)",
    barDiameter: "د بار قطر",
    numberOfTurns: "د حلقیو شمېر",
    totalLength: "ټول اوږدوالی",

    // buttons
    print: "چاپ",
    pdf: "PDF",
    calculate: "محاسبه",
    share: "شریکول",
    save: "ذخیره",
    history: "تاریخچه",

    // results table
    cuttingLength: "د پرې کولو اوږدوالی",

    // units text
    m: "m",
    ft: "ft",
    yd: "yd",
    cm: "cm",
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

    // currency (برای سازگاری)
    afghani: "افغانۍ",
    dollar: "ډالر",

    // conversion
    clickToConvert: "د اوږدوالي د بدلولو لپاره کلیک وکړئ",

    // menu
    quantity: "مقدار",
    rcc: "RCC",
    area: "ساحه",
    volume: "حجم",
    convert: "بدلول",

    // helix specific
    helixType: "د هیلکس ډول",
    spiral: "مارپیچ",
    circularStirrup: "مدور خاموت",
    pileReinforcement: "د سولګر آرماتور",
    columnTie: "د ستنې خاموت",
    formula: "فورمول: L = √[(πD)² + p²] × n",
  },

  // ========== زبان انگلیسی ==========
  eng: {
    // header
    appTitle: "Helix Bar Calculator",
    appSubtitle: "Calculate cutting length of helix bar for columns and piles",

    // units
    meter: "m",
    centimeter: "cm",
    millimeter: "mm",
    foot: "ft",

    // sections
    helixDimensions: "Helix Bar Dimensions",
    results: "Results",
    history: "Calculation History",

    // labels
    height: "Height (H)",
    diameter: "Diameter (D)",
    pitch: "Pitch (p)",
    barDiameter: "Bar Diameter",
    numberOfTurns: "Number of Turns",
    totalLength: "Total Length",

    // buttons
    print: "Print",
    pdf: "PDF",
    calculate: "Calculate",
    share: "Share",
    save: "Save",
    history: "History",

    // results table
    cuttingLength: "Cutting Length",

    // units text
    m: "m",
    ft: "ft",
    yd: "yd",
    cm: "cm",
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

    // currency (برای سازگاری)
    afghani: "AFN",
    dollar: "USD",

    // conversion
    clickToConvert: "Click to convert length units",

    // menu
    quantity: "Quantity",
    rcc: "RCC",
    area: "Area",
    volume: "Volume",
    convert: "Convert",

    // helix specific
    helixType: "Helix Type",
    spiral: "Spiral",
    circularStirrup: "Circular Stirrup",
    pileReinforcement: "Pile Reinforcement",
    columnTie: "Column Tie",
    formula: "Formula: L = √[(πD)² + p²] × n",
  },
};

// زبان پیش‌فرض
let currentHelixBarLanguage = "prs"; // prs, pus, eng

// تابع تغییر زبان
function changeHelixBarLanguage(lang) {
  if (!helixBarLanguages[lang]) {
    console.error("Language not supported:", lang);
    return;
  }

  currentHelixBarLanguage = lang;
  const trans = helixBarLanguages[lang];

  // به‌روزرسانی تمام متن‌های صفحه
  updateHelixBarTextContent(trans);

  // ذخیره در localStorage
  localStorage.setItem("preferredHelixBarLanguage", lang);

  // نمایش پیام
  showHelixBarAlert(trans.success, "success");
}

// تابع به‌روزرسانی متن‌ها
function updateHelixBarTextContent(trans) {
  // header
  setHelixBarText("appTitle", trans.appTitle);
  setHelixBarText("appSubtitle", trans.appSubtitle);

  // menu
  setHelixBarText("menuQuantity", trans.quantity);
  setHelixBarText("menuRcc", trans.rcc);
  setHelixBarText("menuArea", trans.area);
  setHelixBarText("menuVolume", trans.volume);
  setHelixBarText("menuConvert", trans.convert);

  // sections
  setHelixBarText("helixDimensionsTitle", trans.helixDimensions);

  // labels
  setHelixBarText("heightLabel", trans.height);
  setHelixBarText("diameterLabel", trans.diameter);
  setHelixBarText("pitchLabel", trans.pitch);
  setHelixBarText("lengthUnitLabel", trans.lengthUnit || trans.meter);
  setHelixBarText("helixTypeLabel", trans.helixType);

  // buttons
  setHelixBarText("printBtn", trans.print);
  setHelixBarText("pdfBtn", trans.pdf);
  setHelixBarText("calculateBtn", trans.calculate);
  setHelixBarText("shareBtn", trans.share);
  setHelixBarText("saveBtn", trans.save);
  setHelixBarText("historyBtn", trans.history);

  // results table headers
  setHelixBarText("materialHeader", trans.material || "Material");
  setHelixBarText("quantityHeader", trans.quantity);
  setHelixBarText("unitHeader", trans.unit || "Unit");

  // results table rows
  setHelixBarText("cuttingLengthText", trans.cuttingLength);

  // footer
  setHelixBarText("speedText", trans.speed);
  setHelixBarText("batteryText", trans.battery);

  // conversion
  setHelixBarText("clickToConvert", trans.clickToConvert);

  // formula display
  const formulaElement = document.getElementById("formulaText");
  if (formulaElement) {
    formulaElement.textContent = trans.formula;
  }

  // unit badges
  const badges = document.querySelectorAll(".unit-badge");
  if (badges.length >= 3) {
    badges[0].textContent = trans.ft;
    badges[1].textContent = trans.yd;
    badges[2].textContent = trans.m;
  }

  // helix type options
  const helixTypeSelect = document.getElementById("helixType");
  if (helixTypeSelect) {
    const options = helixTypeSelect.options;
    if (options.length >= 4) {
      options[0].text = trans.spiral;
      options[1].text = trans.circularStirrup;
      options[2].text = trans.pileReinforcement;
      options[3].text = trans.columnTie;
    }
  }
}

// تابع کمکی برای تنظیم متن
function setHelixBarText(elementId, text) {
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
function loadHelixBarSavedLanguage() {
  const savedLang = localStorage.getItem("preferredHelixBarLanguage");
  if (savedLang && helixBarLanguages[savedLang]) {
    changeHelixBarLanguage(savedLang);

    // تنظیم select
    const langSelect = document.getElementById("helixBarLanguageSelect");
    if (langSelect) {
      langSelect.value = savedLang;
    }
  }
}

// اجرا بعد از بارگذاری صفحه
document.addEventListener("DOMContentLoaded", function () {
  loadHelixBarSavedLanguage();
});
