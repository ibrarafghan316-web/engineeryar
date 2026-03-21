// فایل زبان‌های چندگانه برای محاسبۀ ضد ترمایت (Anti Termite)
const antiTermiteLanguages = {
  // ========== زبان دری (افغانستان) ==========
  prs: {
    // header
    appTitle: "محاسبۀ ضد ترمایت",
    appSubtitle: "محاسبۀ مقدار ضد ترمایت مورد نیاز برای محافظت از ساختمان",

    // units
    meter: "متر",
    centimeter: "سانتیمتر",
    foot: "فوت",

    // sections
    groundDimensions: "ابعاد زمین",
    requirements: "مشخصات مورد نیاز",
    history: "تاریخچه محاسبات",

    // labels
    length: "طول",
    width: "عرض",
    antiTermiteRate: "میزان مصرف ضد ترمایت (فی متر مربع)",
    rateUnit: "ml/m²",

    // buttons
    print: "پرینت",
    pdf: "PDF",
    calculate: "محاسبه",
    share: "شریک",
    save: "ذخیره",
    history: "تاریخچه",

    // results table
    area: "مساحت",
    antiTermite: "ضد ترمایت",
    totalCost: "جمله قیمت",

    // units text
    m2: "m²",
    ft2: "ft²",
    yd2: "yd²",
    ml: "ml",
    liter: "لیتر",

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
    clickToConvert: "کلیک کنید برای تبدیل واحد مساحت",

    // menu
    quantity: "مقدار",
    rcc: "RCC",
    area: "مساحت",
    volume: "حجم",
    convert: "تبدیل",

    // anti termite specific
    treatmentType: "نوع درمان",
    preConstruction: "قبل از ساخت",
    postConstruction: "بعد از ساخت",
    soilTreatment: "درمان خاک",
    woodTreatment: "درمان چوب",
    concentration: "غلظت محلول",
    applicationDepth: "عمق کاربرد",
  },

  // ========== زبان پشتو ==========
  pus: {
    // header
    appTitle: "د انټي ترمایت محاسبه",
    appSubtitle: "د ودانۍ د ساتنې لپاره د انټي ترمایت مقدار محاسبه",

    // units
    meter: "متر",
    centimeter: "سانتي متر",
    foot: "فوټ",

    // sections
    groundDimensions: "د ځمکې اندازه‌ګانې",
    requirements: "اړین مشخصات",
    history: "پخوانۍ محاسبې",

    // labels
    length: "اوږدوالی",
    width: "پلنوالی",
    antiTermiteRate: "د انټي ترمایت مصرف (فی متر مربع)",
    rateUnit: "ml/m²",

    // buttons
    print: "چاپ",
    pdf: "PDF",
    calculate: "محاسبه",
    share: "شریکول",
    save: "ذخیره",
    history: "تاریخچه",

    // results table
    area: "ساحه",
    antiTermite: "انټي ترمایت",
    totalCost: "ټوله بیه",

    // units text
    m2: "m²",
    ft2: "ft²",
    yd2: "yd²",
    ml: "ml",
    liter: "لیتر",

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
    clickToConvert: "د ساحې د بدلولو لپاره کلیک وکړئ",

    // menu
    quantity: "مقدار",
    rcc: "RCC",
    area: "ساحه",
    volume: "حجم",
    convert: "بدلول",

    // anti termite specific
    treatmentType: "د درملنې ډول",
    preConstruction: "له جوړولو مخکې",
    postConstruction: "له جوړولو وروسته",
    soilTreatment: "د خاورې درملنه",
    woodTreatment: "د لرګیو درملنه",
    concentration: "د محلول غلظت",
    applicationDepth: "د کارولو ژوروالی",
  },

  // ========== زبان انگلیسی ==========
  eng: {
    // header
    appTitle: "Anti Termite Calculator",
    appSubtitle:
      "Calculate the amount of anti-termite chemical required for building protection",

    // units
    meter: "m",
    centimeter: "cm",
    foot: "ft",

    // sections
    groundDimensions: "Ground Dimensions",
    requirements: "Requirements",
    history: "Calculation History",

    // labels
    length: "Length",
    width: "Width",
    antiTermiteRate: "Anti Termite Rate (per m²)",
    rateUnit: "ml/m²",

    // buttons
    print: "Print",
    pdf: "PDF",
    calculate: "Calculate",
    share: "Share",
    save: "Save",
    history: "History",

    // results table
    area: "Area",
    antiTermite: "Anti Termite",
    totalCost: "Total Cost",

    // units text
    m2: "m²",
    ft2: "ft²",
    yd2: "yd²",
    ml: "ml",
    liter: "liter",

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
    clickToConvert: "Click to convert area units",

    // menu
    quantity: "Quantity",
    rcc: "RCC",
    area: "Area",
    volume: "Volume",
    convert: "Convert",

    // anti termite specific
    treatmentType: "Treatment Type",
    preConstruction: "Pre-Construction",
    postConstruction: "Post-Construction",
    soilTreatment: "Soil Treatment",
    woodTreatment: "Wood Treatment",
    concentration: "Solution Concentration",
    applicationDepth: "Application Depth",
  },
};

// زبان پیش‌فرض
let currentAntiTermiteLanguage = "prs"; // prs, pus, eng

// تابع تغییر زبان
function changeAntiTermiteLanguage(lang) {
  if (!antiTermiteLanguages[lang]) {
    console.error("Language not supported:", lang);
    return;
  }

  currentAntiTermiteLanguage = lang;
  const trans = antiTermiteLanguages[lang];

  // به‌روزرسانی تمام متن‌های صفحه
  updateAntiTermiteTextContent(trans);

  // ذخیره در localStorage
  localStorage.setItem("preferredAntiTermiteLanguage", lang);

  // نمایش پیام
  showAntiTermiteAlert(trans.success, "success");
}

// تابع به‌روزرسانی متن‌ها
function updateAntiTermiteTextContent(trans) {
  // header
  setAntiTermiteText("appTitle", trans.appTitle);
  setAntiTermiteText("appSubtitle", trans.appSubtitle);

  // menu
  setAntiTermiteText("menuQuantity", trans.quantity);
  setAntiTermiteText("menuRcc", trans.rcc);
  setAntiTermiteText("menuArea", trans.area);
  setAntiTermiteText("menuVolume", trans.volume);
  setAntiTermiteText("menuConvert", trans.convert);

  // sections
  setAntiTermiteText("groundDimensionsTitle", trans.groundDimensions);
  setAntiTermiteText("requirementsTitle", trans.requirements);

  // labels
  setAntiTermiteText("lengthLabel", trans.length);
  setAntiTermiteText("widthLabel", trans.width);
  setAntiTermiteText("antiTermiteRateLabel", trans.antiTermiteRate);
  setAntiTermiteText("rateUnitLabel", trans.rateUnit);
  setAntiTermiteText("lengthUnitLabel", trans.lengthUnit || trans.meter);
  setAntiTermiteText("treatmentTypeLabel", trans.treatmentType);

  // buttons
  setAntiTermiteText("printBtn", trans.print);
  setAntiTermiteText("pdfBtn", trans.pdf);
  setAntiTermiteText("calculateBtn", trans.calculate);
  setAntiTermiteText("shareBtn", trans.share);
  setAntiTermiteText("saveBtn", trans.save);
  setAntiTermiteText("historyBtn", trans.history);

  // results table headers
  setAntiTermiteText("materialHeader", trans.material || "Material");
  setAntiTermiteText("quantityHeader", trans.quantity);
  setAntiTermiteText("unitHeader", trans.unit || "Unit");

  // results table rows
  setAntiTermiteText("areaText", trans.area);
  setAntiTermiteText("antiTermiteText", trans.antiTermite);
  setAntiTermiteText("totalCostText", trans.totalCost);

  // footer
  setAntiTermiteText("speedText", trans.speed);
  setAntiTermiteText("batteryText", trans.battery);

  // conversion
  setAntiTermiteText("clickToConvert", trans.clickToConvert);

  // unit badges
  const badges = document.querySelectorAll(".unit-badge");
  if (badges.length >= 4) {
    badges[0].textContent = trans.m2;
    badges[1].textContent = trans.ft2;
    badges[2].textContent = trans.yd2;
    badges[3].textContent = trans.m2;
  }

  // treatment type options
  const treatmentTypeSelect = document.getElementById("treatmentType");
  if (treatmentTypeSelect) {
    const options = treatmentTypeSelect.options;
    if (options.length >= 4) {
      options[0].text = trans.preConstruction;
      options[1].text = trans.postConstruction;
      options[2].text = trans.soilTreatment;
      options[3].text = trans.woodTreatment;
    }
  }
}

// تابع کمکی برای تنظیم متن
function setAntiTermiteText(elementId, text) {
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
function loadAntiTermiteSavedLanguage() {
  const savedLang = localStorage.getItem("preferredAntiTermiteLanguage");
  if (savedLang && antiTermiteLanguages[savedLang]) {
    changeAntiTermiteLanguage(savedLang);

    // تنظیم select
    const langSelect = document.getElementById("antiTermiteLanguageSelect");
    if (langSelect) {
      langSelect.value = savedLang;
    }
  }
}

// اجرا بعد از بارگذاری صفحه
document.addEventListener("DOMContentLoaded", function () {
  loadAntiTermiteSavedLanguage();
});
