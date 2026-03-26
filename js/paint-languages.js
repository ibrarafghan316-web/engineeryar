// فایل زبان‌های چندگانه برای محاسبۀ رنگ (Paint)
const paintLanguages = {
  // ========== زبان دری (افغانستان) ==========
  prs: {
    // header
    appTitle: "محاسبۀ رنگ",
    appSubtitle: "محاسبۀ مقدار رنگ و قیمت برای نقاشی دیوارها",

    // units
    meter: "متر",
    centimeter: "سانتیمتر",
    foot: "فوت",

    // sections
    wallDimensions: "ابعاد دیوار",
    paintRequirements: "مشخصات رنگ",
    prices: "قیمت رنگ",
    results: "نتایج",
    history: "تاریخچه محاسبات",

    // labels
    length: "طول (L)",
    height: "بلندی (H)",
    subtractArea: "کم کردن مساحت (در و پنجره)",
    numberOfCoats: "تعداد لایه‌ها",
    coveragePerLiter: "پوشش هر لیتر (m²)",
    quantity: "تعداد دیوارها",
    wastePercent: "فیصدی ضایعات",
    paintRate: "قیمت هر لیتر رنگ",

    // buttons
    print: "پرینت",
    pdf: "PDF",
    calculate: "محاسبه",
    share: "شریک",
    save: "ذخیره",
    history: "تاریخچه",

    // results table
    area: "مساحت",
    paintRequired: "رنگ مورد نیاز",
    cost: "قیمت",
    areaFt: "مساحت (ft²)",
    areaYd: "مساحت (yd²)",
    paintLiters: "رنگ (لیتر)",
    paintGallons: "رنگ (گالن)",

    // units text
    m2: "m²",
    ft2: "ft²",
    yd2: "yd²",
    liters: "لیتر",
    gallons: "گالن",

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
    clickToConvert: "کلیک کنید برای تبدیل واحد",

    // menu
    quantity: "مقدار",
    rcc: "RCC",
    area: "مساحت",
    volume: "حجم",
    convert: "تبدیل",

    // paint specific
    paintType: "نوع رنگ",
    plasticPaint: "رنگ پلاستیک",
    oilPaint: "رنگ روغنی",
    acrylicPaint: "رنگ اکریلیک",
    enamelPaint: "رنگ مینا",
    recommendedCoats: "لایه‌های توصیه شده",
  },

  // ========== زبان پشتو ==========
  pus: {
    // header
    appTitle: "د رنګ محاسبه",
    appSubtitle: "د رنګ مقدار او بیې محاسبه د دیوالونو رنګ کولو لپاره",

    // units
    meter: "متر",
    centimeter: "سانتي متر",
    foot: "فوټ",

    // sections
    wallDimensions: "د دیوال اندازه‌ګانې",
    paintRequirements: "د رنګ مشخصات",
    prices: "د رنګ بیه",
    results: "پایلې",
    history: "پخوانۍ محاسبې",

    // labels
    length: "اوږدوالی (L)",
    height: "لوړوالی (H)",
    subtractArea: "د ساحې کمول (در او کړکۍ)",
    numberOfCoats: "د طبقو شمېر",
    coveragePerLiter: "د هر لیتر پوښښ (m²)",
    quantity: "د دیوالونو شمېر",
    wastePercent: "د ضایعاتو فیصدي",
    paintRate: "د هر لیتر رنګ بیه",

    // buttons
    print: "چاپ",
    pdf: "PDF",
    calculate: "محاسبه",
    share: "شریکول",
    save: "ذخیره",
    history: "تاریخچه",

    // results table
    area: "ساحه",
    paintRequired: "اړین رنګ",
    cost: "بیه",
    areaFt: "ساحه (ft²)",
    areaYd: "ساحه (yd²)",
    paintLiters: "رنګ (لیتر)",
    paintGallons: "رنګ (ګیلن)",

    // units text
    m2: "m²",
    ft2: "ft²",
    yd2: "yd²",
    liters: "لیتر",
    gallons: "ګیلن",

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
    clickToConvert: "د بدلولو لپاره کلیک وکړئ",

    // menu
    quantity: "مقدار",
    rcc: "RCC",
    area: "ساحه",
    volume: "حجم",
    convert: "بدلول",

    // paint specific
    paintType: "د رنګ ډول",
    plasticPaint: "پلاستیکي رنګ",
    oilPaint: "تېلین رنګ",
    acrylicPaint: "اکریلیک رنګ",
    enamelPaint: "مینا رنګ",
    recommendedCoats: "سپارښت شوي طبقې",
  },

  // ========== زبان انگلیسی ==========
  eng: {
    // header
    appTitle: "Paint Calculator",
    appSubtitle: "Calculate paint quantity and cost for painting walls",

    // units
    meter: "m",
    centimeter: "cm",
    foot: "ft",

    // sections
    wallDimensions: "Wall Dimensions",
    paintRequirements: "Paint Requirements",
    prices: "Paint Price",
    results: "Results",
    history: "Calculation History",

    // labels
    length: "Length (L)",
    height: "Height (H)",
    subtractArea: "Subtract Area (doors/windows)",
    numberOfCoats: "Number of Coats",
    coveragePerLiter: "Coverage per Liter (m²)",
    quantity: "Number of Walls",
    wastePercent: "Waste Percentage",
    paintRate: "Paint Rate per Liter",

    // buttons
    print: "Print",
    pdf: "PDF",
    calculate: "Calculate",
    share: "Share",
    save: "Save",
    history: "History",

    // results table
    area: "Area",
    paintRequired: "Paint Required",
    cost: "Cost",
    areaFt: "Area (ft²)",
    areaYd: "Area (yd²)",
    paintLiters: "Paint (Liters)",
    paintGallons: "Paint (Gallons)",

    // units text
    m2: "m²",
    ft2: "ft²",
    yd2: "yd²",
    liters: "liters",
    gallons: "gallons",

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
    clickToConvert: "Click to convert units",

    // menu
    quantity: "Quantity",
    rcc: "RCC",
    area: "Area",
    volume: "Volume",
    convert: "Convert",

    // paint specific
    paintType: "Paint Type",
    plasticPaint: "Plastic Paint",
    oilPaint: "Oil Paint",
    acrylicPaint: "Acrylic Paint",
    enamelPaint: "Enamel Paint",
    recommendedCoats: "Recommended Coats",
  },
};

// زبان پیش‌فرض
let currentPaintLanguage = "prs"; // prs, pus, eng

// تابع تغییر زبان
function changePaintLanguage(lang) {
  if (!paintLanguages[lang]) {
    console.error("Language not supported:", lang);
    return;
  }

  currentPaintLanguage = lang;
  const trans = paintLanguages[lang];

  // به‌روزرسانی تمام متن‌های صفحه
  updatePaintTextContent(trans);

  // ذخیره در localStorage
  localStorage.setItem("preferredPaintLanguage", lang);

  // نمایش پیام
  showPaintAlert(trans.success, "success");
}

// تابع به‌روزرسانی متن‌ها
function updatePaintTextContent(trans) {
  // header
  setPaintText("appTitle", trans.appTitle);
  setPaintText("appSubtitle", trans.appSubtitle);

  // menu
  setPaintText("menuQuantity", trans.quantity);
  setPaintText("menuRcc", trans.rcc);
  setPaintText("menuArea", trans.area);
  setPaintText("menuVolume", trans.volume);
  setPaintText("menuConvert", trans.convert);

  // sections
  setPaintText("wallDimensionsTitle", trans.wallDimensions);
  setPaintText("paintRequirementsTitle", trans.paintRequirements);
  setPaintText("pricesTitle", trans.prices);

  // labels
  setPaintText("lengthLabel", trans.length);
  setPaintText("heightLabel", trans.height);
  setPaintText("subtractAreaLabel", trans.subtractArea);
  setPaintText("coatsLabel", trans.numberOfCoats);
  setPaintText("coverageLabel", trans.coveragePerLiter);
  setPaintText("quantityLabel", trans.quantity);
  setPaintText("wasteLabel", trans.wastePercent);
  setPaintText("paintRateLabel", trans.paintRate);
  setPaintText("lengthUnitLabel", trans.lengthUnit || trans.meter);
  setPaintText("paintTypeLabel", trans.paintType);

  // buttons
  setPaintText("printBtn", trans.print);
  setPaintText("pdfBtn", trans.pdf);
  setPaintText("calculateBtn", trans.calculate);
  setPaintText("shareBtn", trans.share);
  setPaintText("saveBtn", trans.save);
  setPaintText("historyBtn", trans.history);

  // results table headers
  setPaintText("areaHeader", trans.area);
  setPaintText("paintHeader", trans.paintRequired);
  setPaintText("costHeader", trans.cost);

  // results table rows
  setPaintText("areaM2", trans.m2);
  setPaintText("areaFt2", trans.ft2);
  setPaintText("areaYd2", trans.yd2);
  setPaintText("paintLiters", trans.paintLiters);
  setPaintText("paintGallons", trans.paintGallons);

  // footer
  setPaintText("speedText", trans.speed);
  setPaintText("batteryText", trans.battery);

  // conversion
  setPaintText("clickToConvert", trans.clickToConvert);

  // paint type options
  const paintTypeSelect = document.getElementById("paintType");
  if (paintTypeSelect) {
    const options = paintTypeSelect.options;
    if (options.length >= 4) {
      options[0].text = trans.plasticPaint;
      options[1].text = trans.oilPaint;
      options[2].text = trans.acrylicPaint;
      options[3].text = trans.enamelPaint;
    }
  }
}

// تابع کمکی برای تنظیم متن
function setPaintText(elementId, text) {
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
function loadPaintSavedLanguage() {
  const savedLang = localStorage.getItem("preferredPaintLanguage");
  if (savedLang && paintLanguages[savedLang]) {
    changePaintLanguage(savedLang);

    // تنظیم select
    const langSelect = document.getElementById("paintLanguageSelect");
    if (langSelect) {
      langSelect.value = savedLang;
    }
  }
}

// اجرا بعد از بارگذاری صفحه
document.addEventListener("DOMContentLoaded", function () {
  loadPaintSavedLanguage();
});
