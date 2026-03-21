// فایل زبان‌های چندگانه برای محاسبۀ خشت کف (Floor Bricks)
const floorBricksLanguages = {
  // ========== زبان دری (افغانستان) ==========
  prs: {
    // header
    appTitle: "محاسبۀ خشت کف",
    appSubtitle: "محاسبۀ تعداد خشت، مساحت و قیمت برای کف‌پوش",

    // units
    meter: "متر",
    centimeter: "سانتیمتر",
    foot: "فوت",
    yard: "گز",

    // sections
    floorDimensions: "ابعاد کف",
    brickDimensions: "ابعاد خشت",
    requirements: "مشخصات مورد نیاز",
    prices: "قیمت‌ها (اختیاری)",
    history: "تاریخچه محاسبات",

    // labels
    floorLength: "طولی کف (L)",
    floorWidth: "عرض کف (w)",
    brickLength: "طولی خشت (L)",
    brickWidth: "عرض خشت (w)",
    quantity: "تعداد",
    wastePercent: "فیصدی ضایعات",
    brickRate: "قیمت خشت (فی m²)",

    // buttons
    print: "پرینت",
    pdf: "PDF",
    calculate: "محاسبه",
    share: "شریک",
    save: "ذخیره",
    history: "تاریخچه",

    // results table
    area: "مساحت",
    numberOfBricks: "تعداد خشت",
    bricksCost: "قیمت خشتها",

    // units text
    m2: "m²",
    ft2: "ft²",
    yd2: "yd²",
    bricks: "خشت",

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

    // floor bricks specific
    brickType: "نوع خشت",
    clayBrick: "خشت رسی",
    cementBrick: "خشت سیمنتی",
    paverBrick: "خشت موزائیکی",
    interlockingBrick: "خشت قفل‌شونده",
    brickSize: "سایز خشت",
  },

  // ========== زبان پشتو ==========
  pus: {
    // header
    appTitle: "د فرش خښتو محاسبه",
    appSubtitle: "د خښتو شمېر، ساحه او بیه د فرش لپاره",

    // units
    meter: "متر",
    centimeter: "سانتي متر",
    foot: "فوټ",
    yard: "گز",

    // sections
    floorDimensions: "د فرش اندازه‌ګانې",
    brickDimensions: "د خښتو اندازه‌ګانې",
    requirements: "اړین مشخصات",
    prices: "بیې (اختیاري)",
    history: "پخوانۍ محاسبې",

    // labels
    floorLength: "د فرش اوږدوالی (L)",
    floorWidth: "د فرش پلنوالی (w)",
    brickLength: "د خښتې اوږدوالی (L)",
    brickWidth: "د خښتې پلنوالی (w)",
    quantity: "تعداد",
    wastePercent: "د ضایعاتو فیصدي",
    brickRate: "د خښتې بیه (فی m²)",

    // buttons
    print: "چاپ",
    pdf: "PDF",
    calculate: "محاسبه",
    share: "شریکول",
    save: "ذخیره",
    history: "تاریخچه",

    // results table
    area: "ساحه",
    numberOfBricks: "د خښتو شمېر",
    bricksCost: "د خښتو بیه",

    // units text
    m2: "m²",
    ft2: "ft²",
    yd2: "yd²",
    bricks: "خښتې",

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

    // floor bricks specific
    brickType: "د خښتې ډول",
    clayBrick: "خټینه خښته",
    cementBrick: "سیمنټي خښته",
    paverBrick: "موزاییکي خښته",
    interlockingBrick: "قفلېدونکې خښته",
    brickSize: "د خښتې اندازه",
  },

  // ========== زبان انگلیسی ==========
  eng: {
    // header
    appTitle: "Floor Bricks Calculator",
    appSubtitle: "Calculate number of bricks, area and cost for flooring",

    // units
    meter: "m",
    centimeter: "cm",
    foot: "ft",
    yard: "yd",

    // sections
    floorDimensions: "Floor Dimensions",
    brickDimensions: "Brick Dimensions",
    requirements: "Requirements",
    prices: "Prices (Optional)",
    history: "Calculation History",

    // labels
    floorLength: "Floor Length (L)",
    floorWidth: "Floor Width (w)",
    brickLength: "Brick Length (L)",
    brickWidth: "Brick Width (w)",
    quantity: "Quantity",
    wastePercent: "Waste Percentage",
    brickRate: "Brick Rate (per m²)",

    // buttons
    print: "Print",
    pdf: "PDF",
    calculate: "Calculate",
    share: "Share",
    save: "Save",
    history: "History",

    // results table
    area: "Area",
    numberOfBricks: "Number of Bricks",
    bricksCost: "Bricks Cost",

    // units text
    m2: "m²",
    ft2: "ft²",
    yd2: "yd²",
    bricks: "bricks",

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

    // floor bricks specific
    brickType: "Brick Type",
    clayBrick: "Clay Brick",
    cementBrick: "Cement Brick",
    paverBrick: "Paver Brick",
    interlockingBrick: "Interlocking Brick",
    brickSize: "Brick Size",
  },
};

// زبان پیش‌فرض
let currentFloorBricksLanguage = "prs"; // prs, pus, eng

// تابع تغییر زبان
function changeFloorBricksLanguage(lang) {
  if (!floorBricksLanguages[lang]) {
    console.error("Language not supported:", lang);
    return;
  }

  currentFloorBricksLanguage = lang;
  const trans = floorBricksLanguages[lang];

  // به‌روزرسانی تمام متن‌های صفحه
  updateFloorBricksTextContent(trans);

  // ذخیره در localStorage
  localStorage.setItem("preferredFloorBricksLanguage", lang);

  // نمایش پیام
  showFloorBricksAlert(trans.success, "success");
}

// تابع به‌روزرسانی متن‌ها
function updateFloorBricksTextContent(trans) {
  // header
  setFloorBricksText("appTitle", trans.appTitle);
  setFloorBricksText("appSubtitle", trans.appSubtitle);

  // menu
  setFloorBricksText("menuQuantity", trans.quantity);
  setFloorBricksText("menuRcc", trans.rcc);
  setFloorBricksText("menuArea", trans.area);
  setFloorBricksText("menuVolume", trans.volume);
  setFloorBricksText("menuConvert", trans.convert);

  // sections
  setFloorBricksText("floorDimensionsTitle", trans.floorDimensions);
  setFloorBricksText("brickDimensionsTitle", trans.brickDimensions);
  setFloorBricksText("requirementsTitle", trans.requirements);
  setFloorBricksText("pricesTitle", trans.prices);

  // labels
  setFloorBricksText("floorLengthLabel", trans.floorLength);
  setFloorBricksText("floorWidthLabel", trans.floorWidth);
  setFloorBricksText("brickLengthLabel", trans.brickLength);
  setFloorBricksText("brickWidthLabel", trans.brickWidth);
  setFloorBricksText("quantityLabel", trans.quantity);
  setFloorBricksText("wasteLabel", trans.wastePercent);
  setFloorBricksText("brickRateLabel", trans.brickRate);
  setFloorBricksText("lengthUnitLabel", trans.lengthUnit || trans.meter);
  setFloorBricksText("brickTypeLabel", trans.brickType);

  // buttons
  setFloorBricksText("printBtn", trans.print);
  setFloorBricksText("pdfBtn", trans.pdf);
  setFloorBricksText("calculateBtn", trans.calculate);
  setFloorBricksText("shareBtn", trans.share);
  setFloorBricksText("saveBtn", trans.save);
  setFloorBricksText("historyBtn", trans.history);

  // results table headers
  setFloorBricksText("materialTh", trans.material || "Material");
  setFloorBricksText("quantityTh", trans.quantity);
  setFloorBricksText("unitTh", trans.unit || "Unit");

  // results table rows
  setFloorBricksText("areaText", trans.area);
  setFloorBricksText("numberOfBricksText", trans.numberOfBricks);
  setFloorBricksText("bricksCostText", trans.bricksCost);

  // footer
  setFloorBricksText("speedText", trans.speed);
  setFloorBricksText("batteryText", trans.battery);

  // conversion
  setFloorBricksText("clickToConvert", trans.clickToConvert);

  // unit badges
  const badges = document.querySelectorAll(".unit-badge");
  if (badges.length >= 3) {
    badges[0].textContent = trans.ft2;
    badges[1].textContent = trans.yd2;
    badges[2].textContent = trans.m2;
  }

  // brick type options
  const brickTypeSelect = document.getElementById("brickType");
  if (brickTypeSelect) {
    const options = brickTypeSelect.options;
    if (options.length >= 4) {
      options[0].text = trans.clayBrick;
      options[1].text = trans.cementBrick;
      options[2].text = trans.paverBrick;
      options[3].text = trans.interlockingBrick;
    }
  }
}

// تابع کمکی برای تنظیم متن
function setFloorBricksText(elementId, text) {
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
function loadFloorBricksSavedLanguage() {
  const savedLang = localStorage.getItem("preferredFloorBricksLanguage");
  if (savedLang && floorBricksLanguages[savedLang]) {
    changeFloorBricksLanguage(savedLang);

    // تنظیم select
    const langSelect = document.getElementById("floorBricksLanguageSelect");
    if (langSelect) {
      langSelect.value = savedLang;
    }
  }
}

// اجرا بعد از بارگذاری صفحه
document.addEventListener("DOMContentLoaded", function () {
  loadFloorBricksSavedLanguage();
});
