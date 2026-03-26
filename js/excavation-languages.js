// فایل زبان‌های چندگانه برای محاسبۀ خاکبرداری بستر (Bed Excavation)
const excavationLanguages = {
  // ========== زبان دری (افغانستان) ==========
  prs: {
    // header
    appTitle: "محاسبۀ خاکبرداری بستر",
    appSubtitle: "محاسبۀ حجم خاکبرداری، تعداد بار و قیمت",

    // units
    meter: "متر",
    centimeter: "سانتیمتر",
    foot: "فوت",

    // sections
    excavationDimensions: "ابعاد خاکبرداری",
    requirements: "مشخصات مورد نیاز",
    prices: "قیمت (اختیاری)",
    history: "تاریخچه محاسبات",

    // labels
    length: "طول (L)",
    width: "عرض (w)",
    depth: "عمق (d)",
    quantity: "تعداد",
    tripVolume: "حجم هر بار (m³)",
    ratePerUnit: "قیمت فی متر مکعب",

    // buttons
    print: "پرینت",
    pdf: "PDF",
    calculate: "محاسبه",
    share: "شریک",
    save: "ذخیره",
    history: "تاریخچه",

    // results table
    volume: "حجم",
    totalTrips: "تعداد بار",
    totalCost: "جمله قیمت",

    // units text
    m3: "m³",
    ft3: "ft³",
    yd3: "yd³",
    brass: "brass",
    trips: "بار",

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

    // excavation specific
    soilType: "نوع خاک",
    softSoil: "خاک نرم",
    hardSoil: "خاک سخت",
    rockySoil: "خاک سنگی",
    sand: "ریگ",
    excavationFactor: "ضریب خاکبرداری",
    swellingFactor: "ضریب تورم",
  },

  // ========== زبان پشتو ==========
  pus: {
    // header
    appTitle: "د بستر کیندنې محاسبه",
    appSubtitle: "د کیندنې حجم، د بارونو شمېر او بیه",

    // units
    meter: "متر",
    centimeter: "سانتي متر",
    foot: "فوټ",

    // sections
    excavationDimensions: "د کیندنې اندازه‌ګانې",
    requirements: "اړین مشخصات",
    prices: "بیه (اختیاري)",
    history: "پخوانۍ محاسبې",

    // labels
    length: "اوږدوالی (L)",
    width: "پلنوالی (w)",
    depth: "ژوروالی (d)",
    quantity: "تعداد",
    tripVolume: "د هر بار حجم (m³)",
    ratePerUnit: "بیه فی متر مکعب",

    // buttons
    print: "چاپ",
    pdf: "PDF",
    calculate: "محاسبه",
    share: "شریکول",
    save: "ذخیره",
    history: "تاریخچه",

    // results table
    volume: "حجم",
    totalTrips: "د بارونو شمېر",
    totalCost: "ټوله بیه",

    // units text
    m3: "m³",
    ft3: "ft³",
    yd3: "yd³",
    brass: "brass",
    trips: "بار",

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

    // excavation specific
    soilType: "د خاورې ډول",
    softSoil: "نرمه خاوره",
    hardSoil: "سخته خاوره",
    rockySoil: "ډبرینه خاوره",
    sand: "شګه",
    excavationFactor: "د کیندنې ضریب",
    swellingFactor: "د پړسوب ضریب",
  },

  // ========== زبان انگلیسی ==========
  eng: {
    // header
    appTitle: "Bed Excavation Calculator",
    appSubtitle: "Calculate excavation volume, number of trips and cost",

    // units
    meter: "m",
    centimeter: "cm",
    foot: "ft",

    // sections
    excavationDimensions: "Excavation Dimensions",
    requirements: "Requirements",
    prices: "Price (Optional)",
    history: "Calculation History",

    // labels
    length: "Length (L)",
    width: "Width (w)",
    depth: "Depth (d)",
    quantity: "Quantity",
    tripVolume: "Trip Volume (m³)",
    ratePerUnit: "Rate per m³",

    // buttons
    print: "Print",
    pdf: "PDF",
    calculate: "Calculate",
    share: "Share",
    save: "Save",
    history: "History",

    // results table
    volume: "Volume",
    totalTrips: "Total Trips",
    totalCost: "Total Cost",

    // units text
    m3: "m³",
    ft3: "ft³",
    yd3: "yd³",
    brass: "brass",
    trips: "trips",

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

    // excavation specific
    soilType: "Soil Type",
    softSoil: "Soft Soil",
    hardSoil: "Hard Soil",
    rockySoil: "Rocky Soil",
    sand: "Sand",
    excavationFactor: "Excavation Factor",
    swellingFactor: "Swelling Factor",
  },
};

// زبان پیش‌فرض
let currentExcavationLanguage = "prs"; // prs, pus, eng

// تابع تغییر زبان
function changeExcavationLanguage(lang) {
  if (!excavationLanguages[lang]) {
    console.error("Language not supported:", lang);
    return;
  }

  currentExcavationLanguage = lang;
  const trans = excavationLanguages[lang];

  // به‌روزرسانی تمام متن‌های صفحه
  updateExcavationTextContent(trans);

  // ذخیره در localStorage
  localStorage.setItem("preferredExcavationLanguage", lang);

  // نمایش پیام
  showExcavationAlert(trans.success, "success");
}

// تابع به‌روزرسانی متن‌ها
function updateExcavationTextContent(trans) {
  // header
  setExcavationText("appTitle", trans.appTitle);
  setExcavationText("appSubtitle", trans.appSubtitle);

  // menu
  setExcavationText("menuQuantity", trans.quantity);
  setExcavationText("menuRcc", trans.rcc);
  setExcavationText("menuArea", trans.area);
  setExcavationText("menuVolume", trans.volume);
  setExcavationText("menuConvert", trans.convert);

  // sections
  setExcavationText("excavationDimensionsTitle", trans.excavationDimensions);
  setExcavationText("requirementsTitle", trans.requirements);
  setExcavationText("pricesTitle", trans.prices);

  // labels
  setExcavationText("lengthLabel", trans.length);
  setExcavationText("widthLabel", trans.width);
  setExcavationText("depthLabel", trans.depth);
  setExcavationText("quantityLabel", trans.quantity);
  setExcavationText("tripVolumeLabel", trans.tripVolume);
  setExcavationText("ratePerUnitLabel", trans.ratePerUnit);
  setExcavationText("lengthUnitLabel", trans.lengthUnit || trans.meter);
  setExcavationText("soilTypeLabel", trans.soilType);

  // buttons
  setExcavationText("printBtn", trans.print);
  setExcavationText("pdfBtn", trans.pdf);
  setExcavationText("calculateBtn", trans.calculate);
  setExcavationText("shareBtn", trans.share);
  setExcavationText("saveBtn", trans.save);
  setExcavationText("historyBtn", trans.history);

  // results table headers
  setExcavationText("materialHeader", trans.material || "Material");
  setExcavationText("quantityHeader", trans.quantity);
  setExcavationText("unitHeader", trans.unit || "Unit");

  // results table rows
  setExcavationText("volumeText", trans.volume);
  setExcavationText("totalTripsText", trans.totalTrips);
  setExcavationText("totalCostText", trans.totalCost);

  // footer
  setExcavationText("speedText", trans.speed);
  setExcavationText("batteryText", trans.battery);

  // conversion
  setExcavationText("clickToConvert", trans.clickToConvert);

  // unit badges
  const badges = document.querySelectorAll(".unit-badge");
  if (badges.length >= 4) {
    badges[0].textContent = trans.m3;
    badges[1].textContent = trans.ft3;
    badges[2].textContent = trans.yd3;
    badges[3].textContent = trans.brass;
  }

  // soil type options
  const soilTypeSelect = document.getElementById("soilType");
  if (soilTypeSelect) {
    const options = soilTypeSelect.options;
    if (options.length >= 4) {
      options[0].text = trans.softSoil;
      options[1].text = trans.hardSoil;
      options[2].text = trans.rockySoil;
      options[3].text = trans.sand;
    }
  }
}

// تابع کمکی برای تنظیم متن
function setExcavationText(elementId, text) {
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
function loadExcavationSavedLanguage() {
  const savedLang = localStorage.getItem("preferredExcavationLanguage");
  if (savedLang && excavationLanguages[savedLang]) {
    changeExcavationLanguage(savedLang);

    // تنظیم select
    const langSelect = document.getElementById("excavationLanguageSelect");
    if (langSelect) {
      langSelect.value = savedLang;
    }
  }
}

// اجرا بعد از بارگذاری صفحه
document.addEventListener("DOMContentLoaded", function () {
  loadExcavationSavedLanguage();
});
