// فایل زبان‌های چندگانه برای محاسبۀ رنگ (Paint Calculator) - نسخه دوم
const paint2Languages = {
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
    quantity: "تعداد",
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
    paint: "رنگ",
    cost: "قیمت",

    // units text
    m2: "m²",
    ft2: "ft²",
    yd2: "yd²",
    liters: "لیتر",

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
    quantity: "تعداد",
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
    paint: "رنګ",
    cost: "بیه",

    // units text
    m2: "m²",
    ft2: "ft²",
    yd2: "yd²",
    liters: "لیتر",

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
    quantity: "Quantity",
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
    paint: "Paint",
    cost: "Cost",

    // units text
    m2: "m²",
    ft2: "ft²",
    yd2: "yd²",
    liters: "liters",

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
let currentPaint2Language = "prs"; // prs, pus, eng

// تابع تغییر زبان
function changePaint2Language(lang) {
  if (!paint2Languages[lang]) {
    console.error("Language not supported:", lang);
    return;
  }

  currentPaint2Language = lang;
  const trans = paint2Languages[lang];

  // به‌روزرسانی تمام متن‌های صفحه
  updatePaint2TextContent(trans);

  // ذخیره در localStorage
  localStorage.setItem("preferredPaint2Language", lang);

  // نمایش پیام
  showPaint2Alert(trans.success, "success");
}

// تابع به‌روزرسانی متن‌ها
function updatePaint2TextContent(trans) {
  // header
  setPaint2Text("appTitle", trans.appTitle);
  setPaint2Text("appSubtitle", trans.appSubtitle);

  // menu
  setPaint2Text("menuQuantity", trans.quantity);
  setPaint2Text("menuRcc", trans.rcc);
  setPaint2Text("menuArea", trans.area);
  setPaint2Text("menuVolume", trans.volume);
  setPaint2Text("menuConvert", trans.convert);

  // sections
  setPaint2Text("wallDimensionsTitle", trans.wallDimensions);
  setPaint2Text("paintRequirementsTitle", trans.paintRequirements);
  setPaint2Text("pricesTitle", trans.prices);

  // labels
  setPaint2Text("lengthLabel", trans.length);
  setPaint2Text("heightLabel", trans.height);
  setPaint2Text("subtractAreaLabel", trans.subtractArea);
  setPaint2Text("coatsLabel", trans.numberOfCoats);
  setPaint2Text("coverageLabel", trans.coveragePerLiter);
  setPaint2Text("quantityLabel", trans.quantity);
  setPaint2Text("wasteLabel", trans.wastePercent);
  setPaint2Text("paintRateLabel", trans.paintRate);
  setPaint2Text("lengthUnitLabel", trans.lengthUnit || trans.meter);
  setPaint2Text("paintTypeLabel", trans.paintType);

  // buttons
  setPaint2Text("printBtn", trans.print);
  setPaint2Text("pdfBtn", trans.pdf);
  setPaint2Text("calculateBtn", trans.calculate);
  setPaint2Text("shareBtn", trans.share);
  setPaint2Text("saveBtn", trans.save);
  setPaint2Text("historyBtn", trans.history);

  // results table headers
  setPaint2Text("materialHeader", trans.material || "Material");
  setPaint2Text("quantityHeader", trans.quantity);
  setPaint2Text("unitHeader", trans.unit || "Unit");

  // results table rows
  setPaint2Text("areaText", trans.area);
  setPaint2Text("paintText", trans.paint);
  setPaint2Text("costText", trans.cost);

  // conversion badges
  const badges = document.querySelectorAll(".unit-badge");
  if (badges.length >= 4) {
    badges[0].textContent = trans.m2;
    badges[1].textContent = trans.ft2;
    badges[2].textContent = trans.yd2;
    badges[3].textContent = trans.m2;
  }

  // footer
  setPaint2Text("speedText", trans.speed);
  setPaint2Text("batteryText", trans.battery);

  // conversion
  setPaint2Text("clickToConvert", trans.clickToConvert);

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
function setPaint2Text(elementId, text) {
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
function loadPaint2SavedLanguage() {
  const savedLang = localStorage.getItem("preferredPaint2Language");
  if (savedLang && paint2Languages[savedLang]) {
    changePaint2Language(savedLang);

    // تنظیم select
    const langSelect = document.getElementById("paint2LanguageSelect");
    if (langSelect) {
      langSelect.value = savedLang;
    }
  }
}

// اجرا بعد از بارگذاری صفحه
document.addEventListener("DOMContentLoaded", function () {
  loadPaint2SavedLanguage();
});
