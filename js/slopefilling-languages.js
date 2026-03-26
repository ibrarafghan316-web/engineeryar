// فایل زبان‌های چندگانه برای محاسبۀ خاکریزی شیبدار (Slope Filling)
const slopeFillingLanguages = {
  // ========== زبان دری (افغانستان) ==========
  prs: {
    // header
    appTitle: "محاسبۀ خاکریزی شیبدار",
    appSubtitle: "محاسبۀ حجم خاکریزی شیبدار، تعداد بار و قیمت",

    // units
    meter: "متر",
    centimeter: "سانتیمتر",
    foot: "فوت",

    // sections
    slopeDimensions: "ابعاد شیب",
    requirements: "مشخصات مورد نیاز",
    prices: "قیمت (اختیاری)",
    history: "تاریخچه محاسبات",

    // labels
    length: "طول (L)",
    width: "عرض (w)",
    heightT1: "ارتفاع اول (T1)",
    heightT2: "ارتفاع دوم (T2)",
    averageHeight: "ارتفاع متوسط",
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

    // slope filling specific
    slopeType: "نوع شیب",
    embankment: "خاکریز",
    cutting: "خاکبرداری",
    sideSlope: "شیب جانبی",
    slopeRatio: "نسبت شیب",
    slopeAngle: "زاویه شیب",
  },

  // ========== زبان پشتو ==========
  pus: {
    // header
    appTitle: "د لیږدیز ډکولو محاسبه",
    appSubtitle: "د لیږدیز ډکولو حجم، د بارونو شمېر او بیه",

    // units
    meter: "متر",
    centimeter: "سانتي متر",
    foot: "فوټ",

    // sections
    slopeDimensions: "د لیږد اندازه‌ګانې",
    requirements: "اړین مشخصات",
    prices: "بیه (اختیاري)",
    history: "پخوانۍ محاسبې",

    // labels
    length: "اوږدوالی (L)",
    width: "پلنوالی (w)",
    heightT1: "لومړی لوړوالی (T1)",
    heightT2: "دوهم لوړوالی (T2)",
    averageHeight: "منځنی لوړوالی",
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

    // slope filling specific
    slopeType: "د لیږد ډول",
    embankment: "ډکول",
    cutting: "کیندل",
    sideSlope: "څنګلی لیږد",
    slopeRatio: "د لیږد نسبت",
    slopeAngle: "د لیږد زاویه",
  },

  // ========== زبان انگلیسی ==========
  eng: {
    // header
    appTitle: "Slope Filling Calculator",
    appSubtitle: "Calculate slope filling volume, number of trips and cost",

    // units
    meter: "m",
    centimeter: "cm",
    foot: "ft",

    // sections
    slopeDimensions: "Slope Dimensions",
    requirements: "Requirements",
    prices: "Price (Optional)",
    history: "Calculation History",

    // labels
    length: "Length (L)",
    width: "Width (w)",
    heightT1: "First Height (T1)",
    heightT2: "Second Height (T2)",
    averageHeight: "Average Height",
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

    // slope filling specific
    slopeType: "Slope Type",
    embankment: "Embankment",
    cutting: "Cutting",
    sideSlope: "Side Slope",
    slopeRatio: "Slope Ratio",
    slopeAngle: "Slope Angle",
  },
};

// زبان پیش‌فرض
let currentSlopeFillingLanguage = "prs"; // prs, pus, eng

// تابع تغییر زبان
function changeSlopeFillingLanguage(lang) {
  if (!slopeFillingLanguages[lang]) {
    console.error("Language not supported:", lang);
    return;
  }

  currentSlopeFillingLanguage = lang;
  const trans = slopeFillingLanguages[lang];

  // به‌روزرسانی تمام متن‌های صفحه
  updateSlopeFillingTextContent(trans);

  // ذخیره در localStorage
  localStorage.setItem("preferredSlopeFillingLanguage", lang);

  // نمایش پیام
  showSlopeFillingAlert(trans.success, "success");
}

// تابع به‌روزرسانی متن‌ها
function updateSlopeFillingTextContent(trans) {
  // header
  setSlopeFillingText("appTitle", trans.appTitle);
  setSlopeFillingText("appSubtitle", trans.appSubtitle);

  // menu
  setSlopeFillingText("menuQuantity", trans.quantity);
  setSlopeFillingText("menuRcc", trans.rcc);
  setSlopeFillingText("menuArea", trans.area);
  setSlopeFillingText("menuVolume", trans.volume);
  setSlopeFillingText("menuConvert", trans.convert);

  // sections
  setSlopeFillingText("slopeDimensionsTitle", trans.slopeDimensions);
  setSlopeFillingText("requirementsTitle", trans.requirements);
  setSlopeFillingText("pricesTitle", trans.prices);

  // labels
  setSlopeFillingText("lengthLabel", trans.length);
  setSlopeFillingText("widthLabel", trans.width);
  setSlopeFillingText("heightT1Label", trans.heightT1);
  setSlopeFillingText("heightT2Label", trans.heightT2);
  setSlopeFillingText("averageHeightLabel", trans.averageHeight);
  setSlopeFillingText("quantityLabel", trans.quantity);
  setSlopeFillingText("tripVolumeLabel", trans.tripVolume);
  setSlopeFillingText("ratePerUnitLabel", trans.ratePerUnit);
  setSlopeFillingText("lengthUnitLabel", trans.lengthUnit || trans.meter);
  setSlopeFillingText("slopeTypeLabel", trans.slopeType);

  // buttons
  setSlopeFillingText("printBtn", trans.print);
  setSlopeFillingText("pdfBtn", trans.pdf);
  setSlopeFillingText("calculateBtn", trans.calculate);
  setSlopeFillingText("shareBtn", trans.share);
  setSlopeFillingText("saveBtn", trans.save);
  setSlopeFillingText("historyBtn", trans.history);

  // results table headers
  setSlopeFillingText("materialHeader", trans.material || "Material");
  setSlopeFillingText("quantityHeader", trans.quantity);
  setSlopeFillingText("unitHeader", trans.unit || "Unit");

  // results table rows
  setSlopeFillingText("volumeText", trans.volume);
  setSlopeFillingText("totalTripsText", trans.totalTrips);
  setSlopeFillingText("totalCostText", trans.totalCost);

  // footer
  setSlopeFillingText("speedText", trans.speed);
  setSlopeFillingText("batteryText", trans.battery);

  // conversion
  setSlopeFillingText("clickToConvert", trans.clickToConvert);

  // unit badges
  const badges = document.querySelectorAll(".unit-badge");
  if (badges.length >= 4) {
    badges[0].textContent = trans.m3;
    badges[1].textContent = trans.ft3;
    badges[2].textContent = trans.yd3;
    badges[3].textContent = trans.brass;
  }

  // slope type options
  const slopeTypeSelect = document.getElementById("slopeType");
  if (slopeTypeSelect) {
    const options = slopeTypeSelect.options;
    if (options.length >= 3) {
      options[0].text = trans.embankment;
      options[1].text = trans.cutting;
      options[2].text = trans.sideSlope;
    }
  }
}

// تابع کمکی برای تنظیم متن
function setSlopeFillingText(elementId, text) {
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
function loadSlopeFillingSavedLanguage() {
  const savedLang = localStorage.getItem("preferredSlopeFillingLanguage");
  if (savedLang && slopeFillingLanguages[savedLang]) {
    changeSlopeFillingLanguage(savedLang);

    // تنظیم select
    const langSelect = document.getElementById("slopeFillingLanguageSelect");
    if (langSelect) {
      langSelect.value = savedLang;
    }
  }
}

// اجرا بعد از بارگذاری صفحه
document.addEventListener("DOMContentLoaded", function () {
  loadSlopeFillingSavedLanguage();
});
