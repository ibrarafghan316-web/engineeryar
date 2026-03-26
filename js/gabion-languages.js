// فایل زبان‌های چندگانه برای محاسبۀ دیوار گابیون (Gabion Wall)
const gabionLanguages = {
  // ========== زبان دری (افغانستان) ==========
  prs: {
    // header
    appTitle: "محاسبۀ دیوار گابیون",
    appSubtitle:
      "محاسبۀ مقدار سنگ، تار گابیون و تعداد باکس‌ها برای دیوار گابیون",

    // units
    meter: "متر",
    centimeter: "سانتیمتر",
    foot: "فوت",

    // sections
    wallDimensions: "ابعاد دیوار گابیون",
    boxDimensions: "ابعاد باکس گابیون",
    prices: "قیمت‌ها (اختیاری)",
    history: "تاریخچه محاسبات",

    // labels
    length: "طول (L)",
    height: "بلندی (H)",
    thickness: "ضخامت (T)",
    width: "عرض (w)",
    boxLength: "طولی باکس",
    boxWidth: "عرض باکس",
    boxHeight: "بلندی باکس",
    stoneRate: "قیمت سنگ (فی m³)",
    wireRate: "قیمت تار گابیون (فی m²)",
    quantity: "تعداد",

    // buttons
    print: "پرینت",
    pdf: "PDF",
    calculate: "محاسبه",
    share: "شریک",
    save: "ذخیره",
    history: "تاریخچه",

    // results table
    stoneVolume: "حجم سنگ",
    wireArea: "مساحت تار گابیون",
    boxCount: "تعداد باکس‌ها",
    stoneCost: "قیمت سنگ",
    wireCost: "قیمت تار گابیون",
    totalCost: "جمله قیمت",

    // units text
    m3: "m³",
    m2: "m²",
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
    clickToConvertVolume: "کلیک کنید برای تبدیل حجم",

    // menu
    quantity: "مقدار",
    rcc: "RCC",
    area: "مساحت",
    volume: "حجم",
    convert: "تبدیل",

    // gabion specific
    gabionType: "نوع گابیون",
    boxGabion: "گابیون باکسی",
    mattressGabion: "گابیون ماترسی",
    gabionWall: "دیوار گابیون",
    stoneFilling: "پر کردن با سنگ",
    wireMesh: "تار فلزی",
    doubleTwist: "تاب مضاعف",
    zincCoating: "روکش روی",
  },

  // ========== زبان پشتو ==========
  pus: {
    // header
    appTitle: "د ګابیون دیوال محاسبه",
    appSubtitle:
      "د ډبرو، ګابیون تار او د باکسونو شمېر محاسبه د ګابیون دیوال لپاره",

    // units
    meter: "متر",
    centimeter: "سانتي متر",
    foot: "فوټ",

    // sections
    wallDimensions: "د ګابیون دیوال اندازه‌ګانې",
    boxDimensions: "د ګابیون باکس اندازه‌ګانې",
    prices: "بیې (اختیاري)",
    history: "پخوانۍ محاسبې",

    // labels
    length: "اوږدوالی (L)",
    height: "لوړوالی (H)",
    thickness: "ضخامت (T)",
    width: "پلنوالی (w)",
    boxLength: "د باکس اوږدوالی",
    boxWidth: "د باکس پلنوالی",
    boxHeight: "د باکس لوړوالی",
    stoneRate: "د ډبرو بیه (فی m³)",
    wireRate: "د ګابیون تار بیه (فی m²)",
    quantity: "تعداد",

    // buttons
    print: "چاپ",
    pdf: "PDF",
    calculate: "محاسبه",
    share: "شریکول",
    save: "ذخیره",
    history: "تاریخچه",

    // results table
    stoneVolume: "د ډبرو حجم",
    wireArea: "د ګابیون تار ساحه",
    boxCount: "د باکسونو شمېر",
    stoneCost: "د ډبرو بیه",
    wireCost: "د ګابیون تار بیه",
    totalCost: "ټوله بیه",

    // units text
    m3: "m³",
    m2: "m²",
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
    clickToConvertVolume: "د حجم د بدلولو لپاره کلیک وکړئ",

    // menu
    quantity: "مقدار",
    rcc: "RCC",
    area: "ساحه",
    volume: "حجم",
    convert: "بدلول",

    // gabion specific
    gabionType: "د ګابیون ډول",
    boxGabion: "باکسي ګابیون",
    mattressGabion: "متکي ګابیون",
    gabionWall: "ګابیون دیوال",
    stoneFilling: "د ډبرو ډکول",
    wireMesh: "فلزي تار",
    doubleTwist: "دوه ځله تاو",
    zincCoating: "زنک پوښ",
  },

  // ========== زبان انگلیسی ==========
  eng: {
    // header
    appTitle: "Gabion Wall Calculator",
    appSubtitle:
      "Calculate stone volume, wire area and number of boxes for gabion wall",

    // units
    meter: "m",
    centimeter: "cm",
    foot: "ft",

    // sections
    wallDimensions: "Gabion Wall Dimensions",
    boxDimensions: "Gabion Box Dimensions",
    prices: "Prices (Optional)",
    history: "Calculation History",

    // labels
    length: "Length (L)",
    height: "Height (H)",
    thickness: "Thickness (T)",
    width: "Width (w)",
    boxLength: "Box Length",
    boxWidth: "Box Width",
    boxHeight: "Box Height",
    stoneRate: "Stone Rate (per m³)",
    wireRate: "Gabion Wire Rate (per m²)",
    quantity: "Quantity",

    // buttons
    print: "Print",
    pdf: "PDF",
    calculate: "Calculate",
    share: "Share",
    save: "Save",
    history: "History",

    // results table
    stoneVolume: "Stone Volume",
    wireArea: "Wire Area",
    boxCount: "Number of Boxes",
    stoneCost: "Stone Cost",
    wireCost: "Wire Cost",
    totalCost: "Total Cost",

    // units text
    m3: "m³",
    m2: "m²",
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
    clickToConvertVolume: "Click to convert volume",

    // menu
    quantity: "Quantity",
    rcc: "RCC",
    area: "Area",
    volume: "Volume",
    convert: "Convert",

    // gabion specific
    gabionType: "Gabion Type",
    boxGabion: "Box Gabion",
    mattressGabion: "Mattress Gabion",
    gabionWall: "Gabion Wall",
    stoneFilling: "Stone Filling",
    wireMesh: "Wire Mesh",
    doubleTwist: "Double Twist",
    zincCoating: "Zinc Coating",
  },
};

// زبان پیش‌فرض
let currentGabionLanguage = "prs"; // prs, pus, eng

// تابع تغییر زبان
function changeGabionLanguage(lang) {
  if (!gabionLanguages[lang]) {
    console.error("Language not supported:", lang);
    return;
  }

  currentGabionLanguage = lang;
  const trans = gabionLanguages[lang];

  // به‌روزرسانی تمام متن‌های صفحه
  updateGabionTextContent(trans);

  // ذخیره در localStorage
  localStorage.setItem("preferredGabionLanguage", lang);

  // نمایش پیام
  showGabionAlert(trans.success, "success");
}

// تابع به‌روزرسانی متن‌ها
function updateGabionTextContent(trans) {
  // header
  setGabionText("appTitle", trans.appTitle);
  setGabionText("appSubtitle", trans.appSubtitle);

  // menu
  setGabionText("menuQuantity", trans.quantity);
  setGabionText("menuRcc", trans.rcc);
  setGabionText("menuArea", trans.area);
  setGabionText("menuVolume", trans.volume);
  setGabionText("menuConvert", trans.convert);

  // sections
  setGabionText("wallDimensionsTitle", trans.wallDimensions);
  setGabionText("boxDimensionsTitle", trans.boxDimensions);
  setGabionText("pricesTitle", trans.prices);

  // labels
  setGabionText("lengthLabel", trans.length);
  setGabionText("heightLabel", trans.height);
  setGabionText("thicknessLabel", trans.thickness);
  setGabionText("widthLabel", trans.width);
  setGabionText("boxLengthLabel", trans.boxLength);
  setGabionText("boxWidthLabel", trans.boxWidth);
  setGabionText("boxHeightLabel", trans.boxHeight);
  setGabionText("stoneRateLabel", trans.stoneRate);
  setGabionText("wireRateLabel", trans.wireRate);
  setGabionText("quantityLabel", trans.quantity);
  setGabionText("lengthUnitLabel", trans.lengthUnit || trans.meter);

  // buttons
  setGabionText("printBtn", trans.print);
  setGabionText("pdfBtn", trans.pdf);
  setGabionText("calculateBtn", trans.calculate);
  setGabionText("shareBtn", trans.share);
  setGabionText("saveBtn", trans.save);
  setGabionText("historyBtn", trans.history);

  // results table headers
  setGabionText("materialTh", trans.material || "Material");
  setGabionText("quantityTh", trans.quantity);
  setGabionText("unitTh", trans.unit || "Unit");

  // results table
  setGabionText("stoneVolumeText", trans.stoneVolume);
  setGabionText("wireAreaText", trans.wireArea);
  setGabionText("boxCountText", trans.boxCount);
  setGabionText("stoneCostText", trans.stoneCost);
  setGabionText("wireCostText", trans.wireCost);
  setGabionText("totalCostText", trans.totalCost);

  // footer
  setGabionText("speedText", trans.speed);
  setGabionText("batteryText", trans.battery);

  // conversion
  setGabionText("clickToConvertVolume", trans.clickToConvertVolume);

  // gabion type options
  const gabionTypeSelect = document.getElementById("gabionType");
  if (gabionTypeSelect) {
    const options = gabionTypeSelect.options;
    if (options.length >= 3) {
      options[0].text = trans.boxGabion;
      options[1].text = trans.mattressGabion;
      options[2].text = trans.gabionWall;
    }
  }
}

// تابع کمکی برای تنظیم متن
function setGabionText(elementId, text) {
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
function loadGabionSavedLanguage() {
  const savedLang = localStorage.getItem("preferredGabionLanguage");
  if (savedLang && gabionLanguages[savedLang]) {
    changeGabionLanguage(savedLang);

    // تنظیم select
    const langSelect = document.getElementById("gabionLanguageSelect");
    if (langSelect) {
      langSelect.value = savedLang;
    }
  }
}

// اجرا بعد از بارگذاری صفحه
document.addEventListener("DOMContentLoaded", function () {
  loadGabionSavedLanguage();
});
