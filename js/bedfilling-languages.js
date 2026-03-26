// فایل زبان‌های چندگانه برای محاسبۀ بستر خاکریزی (Bed Filling)
const bedFillingLanguages = {
  // ========== زبان دری (افغانستان) ==========
  prs: {
    // header
    appTitle: "محاسبۀ خاکریزی بستر",
    appSubtitle: "محاسبۀ حجم خاک، تعداد بار و قیمت برای خاکریزی بستر",

    // units
    meter: "متر",
    centimeter: "سانتیمتر",
    foot: "فوت",

    // sections
    bedDimensions: "ابعاد بستر",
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

    // bed filling specific
    soilType: "نوع خاک",
    sand: "ریگ",
    gravel: "جغل",
    clay: "خاک رس",
    mixedSoil: "خاک مخلوط",
    compactionFactor: "ضریب تراکم",
  },

  // ========== زبان پشتو ==========
  pus: {
    // header
    appTitle: "د بستر ډکولو محاسبه",
    appSubtitle: "د خاورې حجم، د بارونو شمېر او بیه د بستر ډکولو لپاره",

    // units
    meter: "متر",
    centimeter: "سانتي متر",
    foot: "فوټ",

    // sections
    bedDimensions: "د بستر اندازه‌ګانې",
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

    // bed filling specific
    soilType: "د خاورې ډول",
    sand: "شګه",
    gravel: "جغل",
    clay: "خټه",
    mixedSoil: "مخلوط خاوره",
    compactionFactor: "د تراکم ضریب",
  },

  // ========== زبان انگلیسی ==========
  eng: {
    // header
    appTitle: "Bed Filling Calculator",
    appSubtitle:
      "Calculate soil volume, number of trips and cost for bed filling",

    // units
    meter: "m",
    centimeter: "cm",
    foot: "ft",

    // sections
    bedDimensions: "Bed Dimensions",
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

    // bed filling specific
    soilType: "Soil Type",
    sand: "Sand",
    gravel: "Gravel",
    clay: "Clay",
    mixedSoil: "Mixed Soil",
    compactionFactor: "Compaction Factor",
  },
};

// زبان پیش‌فرض
let currentBedFillingLanguage = "prs"; // prs, pus, eng

// تابع تغییر زبان
function changeBedFillingLanguage(lang) {
  if (!bedFillingLanguages[lang]) {
    console.error("Language not supported:", lang);
    return;
  }

  currentBedFillingLanguage = lang;
  const trans = bedFillingLanguages[lang];

  // به‌روزرسانی تمام متن‌های صفحه
  updateBedFillingTextContent(trans);

  // ذخیره در localStorage
  localStorage.setItem("preferredBedFillingLanguage", lang);

  // نمایش پیام
  showBedFillingAlert(trans.success, "success");
}

// تابع به‌روزرسانی متن‌ها
function updateBedFillingTextContent(trans) {
  // header
  setBedFillingText("appTitle", trans.appTitle);
  setBedFillingText("appSubtitle", trans.appSubtitle);

  // menu
  setBedFillingText("menuQuantity", trans.quantity);
  setBedFillingText("menuRcc", trans.rcc);
  setBedFillingText("menuArea", trans.area);
  setBedFillingText("menuVolume", trans.volume);
  setBedFillingText("menuConvert", trans.convert);

  // sections
  setBedFillingText("bedDimensionsTitle", trans.bedDimensions);
  setBedFillingText("requirementsTitle", trans.requirements);
  setBedFillingText("pricesTitle", trans.prices);

  // labels
  setBedFillingText("lengthLabel", trans.length);
  setBedFillingText("widthLabel", trans.width);
  setBedFillingText("depthLabel", trans.depth);
  setBedFillingText("quantityLabel", trans.quantity);
  setBedFillingText("tripVolumeLabel", trans.tripVolume);
  setBedFillingText("ratePerUnitLabel", trans.ratePerUnit);
  setBedFillingText("lengthUnitLabel", trans.lengthUnit || trans.meter);
  setBedFillingText("soilTypeLabel", trans.soilType);

  // buttons
  setBedFillingText("printBtn", trans.print);
  setBedFillingText("pdfBtn", trans.pdf);
  setBedFillingText("calculateBtn", trans.calculate);
  setBedFillingText("shareBtn", trans.share);
  setBedFillingText("saveBtn", trans.save);
  setBedFillingText("historyBtn", trans.history);

  // results table headers
  setBedFillingText("materialHeader", trans.material || "Material");
  setBedFillingText("quantityHeader", trans.quantity);
  setBedFillingText("unitHeader", trans.unit || "Unit");

  // results table rows
  setBedFillingText("volumeText", trans.volume);
  setBedFillingText("totalTripsText", trans.totalTrips);
  setBedFillingText("totalCostText", trans.totalCost);

  // footer
  setBedFillingText("speedText", trans.speed);
  setBedFillingText("batteryText", trans.battery);

  // conversion
  setBedFillingText("clickToConvert", trans.clickToConvert);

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
      options[0].text = trans.sand;
      options[1].text = trans.gravel;
      options[2].text = trans.clay;
      options[3].text = trans.mixedSoil;
    }
  }
}

// تابع کمکی برای تنظیم متن
function setBedFillingText(elementId, text) {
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
function loadBedFillingSavedLanguage() {
  const savedLang = localStorage.getItem("preferredBedFillingLanguage");
  if (savedLang && bedFillingLanguages[savedLang]) {
    changeBedFillingLanguage(savedLang);

    // تنظیم select
    const langSelect = document.getElementById("bedFillingLanguageSelect");
    if (langSelect) {
      langSelect.value = savedLang;
    }
  }
}

// اجرا بعد از بارگذاری صفحه
document.addEventListener("DOMContentLoaded", function () {
  loadBedFillingSavedLanguage();
});
