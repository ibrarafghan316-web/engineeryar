// فایل زبان‌های چندگانه برای محاسبۀ تایل (Tile)
const tileLanguages = {
  // ========== زبان دری (افغانستان) ==========
  prs: {
    // header
    appTitle: "محاسبۀ مقدار تایل",
    appSubtitle: "محاسبۀ تعداد تایل، مساحت و قیمت نصب برای کف‌پوش",

    // units
    meter: "متر",
    centimeter: "سانتیمتر",
    millimeter: "ملی‌متر",
    foot: "فوت",
    inch: "انچ",

    // sections
    floorDimensions: "ابعاد کف",
    tileDimensions: "ابعاد تایل",
    requirements: "مشخصات مورد نیاز",
    prices: "قیمت‌ها (اختیاری)",
    history: "تاریخچه محاسبات",

    // labels
    floorLength: "طولی کف (L)",
    floorWidth: "عرض کف (w)",
    tileLength: "طولی تایل (L)",
    tileWidth: "عرض تایل (w)",
    quantity: "تعداد",
    wastePercent: "فیصدی ضایعات",
    tilerRate: "قیمت نصب تایل (فی m²)",

    // buttons
    print: "پرینت",
    pdf: "PDF",
    calculate: "محاسبه",
    share: "شریک",
    save: "ذخیره",
    history: "تاریخچه",

    // results table
    floorArea: "مساحت کف",
    tileArea: "مساحت تایل",
    tilesNeeded: "تعداد تایل مورد نیاز",
    tilesWithWaste: "تعداد با ضایعات",
    boxesNeeded: "تعداد باکس‌ها",
    installationCost: "قیمت نصب",

    // units text
    m2: "m²",
    cm2: "cm²",
    mm2: "mm²",
    pieces: "عدد",
    boxes: "باکس",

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

    // tile specific
    tileType: "نوع تایل",
    ceramicTile: "تایل سرامیکی",
    porcelainTile: "تایل پرسلان",
    marbleTile: "تایل مرمر",
    graniteTile: "تایل گرانیت",
    woodenTile: "تایل چوبی",
    tileSize: "سایز تایل",
    tilesPerBox: "تعداد در باکس",
    grouting: "دوغاب‌ریزی",
  },

  // ========== زبان پشتو ==========
  pus: {
    // header
    appTitle: "د ټایل مقدار محاسبه",
    appSubtitle: "د ټایلونو شمېر، ساحه او د نصب بیه محاسبه",

    // units
    meter: "متر",
    centimeter: "سانتي متر",
    millimeter: "ملی متر",
    foot: "فوټ",
    inch: "انچ",

    // sections
    floorDimensions: "د ځمکې اندازه‌ګانې",
    tileDimensions: "د ټایل اندازه‌ګانې",
    requirements: "اړین مشخصات",
    prices: "بیې (اختیاري)",
    history: "پخوانۍ محاسبې",

    // labels
    floorLength: "د ځمکې اوږدوالی (L)",
    floorWidth: "د ځمکې پلنوالی (w)",
    tileLength: "د ټایل اوږدوالی (L)",
    tileWidth: "د ټایل پلنوالی (w)",
    quantity: "تعداد",
    wastePercent: "د ضایعاتو فیصدي",
    tilerRate: "د ټایل نصب بیه (فی m²)",

    // buttons
    print: "چاپ",
    pdf: "PDF",
    calculate: "محاسبه",
    share: "شریکول",
    save: "ذخیره",
    history: "تاریخچه",

    // results table
    floorArea: "د ځمکې ساحه",
    tileArea: "د ټایل ساحه",
    tilesNeeded: "اړین ټایلونه",
    tilesWithWaste: "د ضایعاتو سره",
    boxesNeeded: "اړین باکسونه",
    installationCost: "د نصب بیه",

    // units text
    m2: "m²",
    cm2: "cm²",
    mm2: "mm²",
    pieces: "عدد",
    boxes: "باکس",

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

    // tile specific
    tileType: "د ټایل ډول",
    ceramicTile: "سیرامیک ټایل",
    porcelainTile: "پورسلین ټایل",
    marbleTile: "مرمر ټایل",
    graniteTile: "ګرانایټ ټایل",
    woodenTile: "لرګین ټایل",
    tileSize: "د ټایل اندازه",
    tilesPerBox: "په باکس کې شمېر",
    grouting: "ګراوټینګ",
  },

  // ========== زبان انگلیسی ==========
  eng: {
    // header
    appTitle: "Tile Quantity Calculator",
    appSubtitle:
      "Calculate number of tiles, area and installation cost for flooring",

    // units
    meter: "m",
    centimeter: "cm",
    millimeter: "mm",
    foot: "ft",
    inch: "in",

    // sections
    floorDimensions: "Floor Dimensions",
    tileDimensions: "Tile Dimensions",
    requirements: "Requirements",
    prices: "Prices (Optional)",
    history: "Calculation History",

    // labels
    floorLength: "Floor Length (L)",
    floorWidth: "Floor Width (w)",
    tileLength: "Tile Length (L)",
    tileWidth: "Tile Width (w)",
    quantity: "Quantity",
    wastePercent: "Waste Percentage",
    tilerRate: "Tiler Rate (per m²)",

    // buttons
    print: "Print",
    pdf: "PDF",
    calculate: "Calculate",
    share: "Share",
    save: "Save",
    history: "History",

    // results table
    floorArea: "Floor Area",
    tileArea: "Tile Area",
    tilesNeeded: "Tiles Needed",
    tilesWithWaste: "Tiles with Waste",
    boxesNeeded: "Boxes Needed",
    installationCost: "Installation Cost",

    // units text
    m2: "m²",
    cm2: "cm²",
    mm2: "mm²",
    pieces: "pieces",
    boxes: "boxes",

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

    // tile specific
    tileType: "Tile Type",
    ceramicTile: "Ceramic Tile",
    porcelainTile: "Porcelain Tile",
    marbleTile: "Marble Tile",
    graniteTile: "Granite Tile",
    woodenTile: "Wooden Tile",
    tileSize: "Tile Size",
    tilesPerBox: "Tiles per Box",
    grouting: "Grouting",
  },
};

// زبان پیش‌فرض
let currentTileLanguage = "prs"; // prs, pus, eng

// تابع تغییر زبان
function changeTileLanguage(lang) {
  if (!tileLanguages[lang]) {
    console.error("Language not supported:", lang);
    return;
  }

  currentTileLanguage = lang;
  const trans = tileLanguages[lang];

  // به‌روزرسانی تمام متن‌های صفحه
  updateTileTextContent(trans);

  // ذخیره در localStorage
  localStorage.setItem("preferredTileLanguage", lang);

  // نمایش پیام
  showTileAlert(trans.success, "success");
}

// تابع به‌روزرسانی متن‌ها
function updateTileTextContent(trans) {
  // header
  setTileText("appTitle", trans.appTitle);
  setTileText("appSubtitle", trans.appSubtitle);

  // menu
  setTileText("menuQuantity", trans.quantity);
  setTileText("menuRcc", trans.rcc);
  setTileText("menuArea", trans.area);
  setTileText("menuVolume", trans.volume);
  setTileText("menuConvert", trans.convert);

  // sections
  setTileText("floorDimensionsTitle", trans.floorDimensions);
  setTileText("tileDimensionsTitle", trans.tileDimensions);
  setTileText("requirementsTitle", trans.requirements);
  setTileText("pricesTitle", trans.prices);

  // labels
  setTileText("floorLengthLabel", trans.floorLength);
  setTileText("floorWidthLabel", trans.floorWidth);
  setTileText("tileLengthLabel", trans.tileLength);
  setTileText("tileWidthLabel", trans.tileWidth);
  setTileText("quantityLabel", trans.quantity);
  setTileText("wasteLabel", trans.wastePercent);
  setTileText("tilerRateLabel", trans.tilerRate);
  setTileText("lengthUnitLabel", trans.lengthUnit || trans.meter);
  setTileText("tileTypeLabel", trans.tileType);

  // buttons
  setTileText("printBtn", trans.print);
  setTileText("pdfBtn", trans.pdf);
  setTileText("calculateBtn", trans.calculate);
  setTileText("shareBtn", trans.share);
  setTileText("saveBtn", trans.save);
  setTileText("historyBtn", trans.history);

  // results table headers
  setTileText("materialTh", trans.material || "Material");
  setTileText("quantityTh", trans.quantity);
  setTileText("unitTh", trans.unit || "Unit");

  // results table rows
  setTileText("floorAreaText", trans.floorArea);
  setTileText("tileAreaText", trans.tileArea);
  setTileText("tilesNeededText", trans.tilesNeeded);
  setTileText("tilesWithWasteText", trans.tilesWithWaste);
  setTileText("boxesNeededText", trans.boxesNeeded);
  setTileText("installationCostText", trans.installationCost);

  // footer
  setTileText("speedText", trans.speed);
  setTileText("batteryText", trans.battery);

  // conversion
  setTileText("clickToConvert", trans.clickToConvert);

  // unit badges
  const badges = document.querySelectorAll(".unit-badge");
  if (badges.length >= 4) {
    badges[0].textContent = trans.m2;
    badges[1].textContent = trans.cm2;
    badges[2].textContent = trans.mm2;
    badges[3].textContent = trans.ft2 || "ft²";
  }
}

// تابع کمکی برای تنظیم متن
function setTileText(elementId, text) {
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
function loadTileSavedLanguage() {
  const savedLang = localStorage.getItem("preferredTileLanguage");
  if (savedLang && tileLanguages[savedLang]) {
    changeTileLanguage(savedLang);

    // تنظیم select
    const langSelect = document.getElementById("tileLanguageSelect");
    if (langSelect) {
      langSelect.value = savedLang;
    }
  }
}

// اجرا بعد از بارگذاری صفحه
document.addEventListener("DOMContentLoaded", function () {
  loadTileSavedLanguage();
});
