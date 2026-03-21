// فایل زبان‌های چندگانه برای محاسبۀ پلم کانکریت (Plum Concrete)
const plumLanguages = {
  // ========== زبان دری (افغانستان) ==========
  prs: {
    // header
    appTitle: "محاسبۀ پلم کانکریت",
    appSubtitle:
      "محاسبۀ مقدار سنگ (پلم)، کانکریت و قیمت برای پی‌سازی و خاکریزی",

    // units
    meter: "متر",
    centimeter: "سانتیمتر",
    foot: "فوت",

    // sections
    foundationDimensions: "ابعاد پی / بستر",
    plumParameters: "پارامترهای سنگ (پلم)",
    concreteMix: "نسبت مخلوط کانکریت",
    prices: "قیمت‌ها (اختیاری)",
    history: "تاریخچه محاسبات",

    // labels
    length: "طول (L)",
    width: "عرض (w)",
    depth: "عمق (d)",
    area: "مساحت",
    volume: "حجم کل",
    plumPercentage: "فیصدی سنگ (پلم)",
    plumSize: "اندازه سنگ (پلم)",
    plumDensity: "چگالی سنگ",
    plumSpacing: "فاصله بین سنگ‌ها",
    cementRatio: "سیمنت",
    sandRatio: "ریگ",
    aggregateRatio: "جغل",
    quantity: "تعداد",
    dryVolume: "حجم خشک",
    cementBagWeight: "وزن بوری سیمنت",
    waterCementRatio: "نسبت آب به سیمنت",

    // buttons
    print: "پرینت",
    pdf: "PDF",
    calculate: "محاسبه",
    share: "شریک",
    save: "ذخیره",
    history: "تاریخچه",

    // results table - volume
    totalVolume: "حجم کل",
    plumVolume: "حجم سنگ (پلم)",
    concreteVolume: "حجم کانکریت",
    dryConcreteVolume: "حجم خشک کانکریت",
    cementVolume: "حجم سیمنت",
    sandVolume: "حجم ریگ",
    aggregateVolume: "حجم جغل",
    cementBags: "بوری‌های سیمنت",
    numberOfPlums: "تعداد سنگ‌ها",

    // results table - weight
    concreteWeight: "وزن کانکریت",
    cementWeight: "وزن سیمنت",
    sandWeight: "وزن ریگ",
    aggregateWeight: "وزن جغل",
    plumWeight: "وزن سنگ‌ها",
    totalWeight: "وزن کل",

    // results table - cost
    concreteCost: "قیمت کانکریت",
    cementCost: "قیمت سیمنت",
    sandCost: "قیمت ریگ",
    aggregateCost: "قیمت جغل",
    plumCost: "قیمت سنگ",
    totalCost: "جمله قیمت",

    // units text
    bags: "بوری",
    kg: "کیلو",
    tonne: "تن",
    mm: "mm",
    pieces: "عدد",
    percent: "٪",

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
    clickToConvertWeight: "کلیک کنید برای تبدیل وزن",

    // menu
    quantity: "مقدار",
    rcc: "RCC",
    area: "مساحت",
    volume: "حجم",
    convert: "تبدیل",

    // plum specific
    plumType: "نوع سنگ",
    granite: "گرانیت",
    basalt: "بازالت",
    limestone: "سنگ آهک",
    quartzite: "کوارتزیت",
    standardSpecs: "مشخصات استاندارد",
    maxPlumSize: "حداکثر اندازه سنگ",
    minConcreteCover: "حداقل پوشش کانکریت",
    layerThickness: "ضخامت لایه",

    // information
    infoText:
      "پلم کانکریت (Plum Concrete) نوعی کانکریت است که در آن از سنگ‌های درشت (۱۵۰ تا ۳۰۰ میلی‌متر) به عنوان پرکننده استفاده می‌شود. حجم سنگ‌ها معمولاً بین ۳۰٪ تا ۴۰٪ حجم کل است.",
  },

  // ========== زبان پشتو ==========
  pus: {
    // header
    appTitle: "د پلم کنکریټ محاسبه",
    appSubtitle: "د ډبرو (پلم)، کنکریټ او بیې محاسبه د پی جوړولو لپاره",

    // units
    meter: "متر",
    centimeter: "سانتي متر",
    foot: "فوټ",

    // sections
    foundationDimensions: "د پی / بستر اندازه‌ګانې",
    plumParameters: "د ډبرو (پلم) پارامترونه",
    concreteMix: "د کنکریټ مخلوط نسبت",
    prices: "بیې (اختیاري)",
    history: "پخوانۍ محاسبې",

    // labels
    length: "اوږدوالی (L)",
    width: "پلنوالی (w)",
    depth: "ژوروالی (d)",
    area: "ساحه",
    volume: "ټول حجم",
    plumPercentage: "د ډبرو فیصدي",
    plumSize: "د ډبرې اندازه",
    plumDensity: "د ډبرې کثافت",
    plumSpacing: "د ډبرو واټن",
    cementRatio: "سیمنټ",
    sandRatio: "شګه",
    aggregateRatio: "جغل",
    quantity: "تعداد",
    dryVolume: "خشک حجم",
    cementBagWeight: "د سیمنټ د بوجۍ وزن",
    waterCementRatio: "د اوبو او سیمنټ تناسب",

    // buttons
    print: "چاپ",
    pdf: "PDF",
    calculate: "محاسبه",
    share: "شریکول",
    save: "ذخیره",
    history: "تاریخچه",

    // results table - volume
    totalVolume: "ټول حجم",
    plumVolume: "د ډبرو حجم",
    concreteVolume: "د کنکریټ حجم",
    dryConcreteVolume: "د کنکریټ خشک حجم",
    cementVolume: "د سیمنټ حجم",
    sandVolume: "د شګو حجم",
    aggregateVolume: "د جغل حجم",
    cementBags: "د سیمنټ بوجۍ",
    numberOfPlums: "د ډبرو شمېر",

    // results table - weight
    concreteWeight: "د کنکریټ وزن",
    cementWeight: "د سیمنټ وزن",
    sandWeight: "د شګو وزن",
    aggregateWeight: "د جغل وزن",
    plumWeight: "د ډبرو وزن",
    totalWeight: "ټول وزن",

    // results table - cost
    concreteCost: "د کنکریټ بیه",
    cementCost: "د سیمنټ بیه",
    sandCost: "د شګو بیه",
    aggregateCost: "د جغل بیه",
    plumCost: "د ډبرو بیه",
    totalCost: "ټوله بیه",

    // units text
    bags: "بوجۍ",
    kg: "کیلو",
    tonne: "ټنه",
    mm: "mm",
    pieces: "عدد",
    percent: "٪",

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
    clickToConvertWeight: "د وزن د بدلولو لپاره کلیک وکړئ",

    // menu
    quantity: "مقدار",
    rcc: "RCC",
    area: "ساحه",
    volume: "حجم",
    convert: "بدلول",

    // plum specific
    plumType: "د ډبرې ډول",
    granite: "ګرانایټ",
    basalt: "بازالت",
    limestone: "د چونې ډبره",
    quartzite: "کوارټزایټ",
    standardSpecs: "معیاري مشخصات",
    maxPlumSize: "د ډبرې حد اکثر اندازه",
    minConcreteCover: "لږ تر لږه کنکریټ پوښ",
    layerThickness: "د طبقې ضخامت",

    // information
    infoText:
      "پلم کنکریټ د کنکریټ یو ډول دی چې په کې لویې ډبرې (۱۵۰ تر ۳۰۰ ملي متره) د ډکونکي موادو په توګه کارول کیږي. د ډبرو حجم معمولاً د ټول حجم ۳۰٪ تر ۴۰٪ پورې وي.",
  },

  // ========== زبان انگلیسی ==========
  eng: {
    // header
    appTitle: "Plum Concrete Calculator",
    appSubtitle:
      "Calculate stone (plum), concrete volume and cost for foundation and filling",

    // units
    meter: "m",
    centimeter: "cm",
    foot: "ft",

    // sections
    foundationDimensions: "Foundation / Bed Dimensions",
    plumParameters: "Plum (Stone) Parameters",
    concreteMix: "Concrete Mix Ratio",
    prices: "Prices (Optional)",
    history: "Calculation History",

    // labels
    length: "Length (L)",
    width: "Width (w)",
    depth: "Depth (d)",
    area: "Area",
    volume: "Total Volume",
    plumPercentage: "Plum Percentage",
    plumSize: "Plum Size",
    plumDensity: "Plum Density",
    plumSpacing: "Spacing Between Plums",
    cementRatio: "Cement",
    sandRatio: "Sand",
    aggregateRatio: "Aggregate",
    quantity: "Quantity",
    dryVolume: "Dry Volume",
    cementBagWeight: "Cement Bag Weight",
    waterCementRatio: "Water Cement Ratio",

    // buttons
    print: "Print",
    pdf: "PDF",
    calculate: "Calculate",
    share: "Share",
    save: "Save",
    history: "History",

    // results table - volume
    totalVolume: "Total Volume",
    plumVolume: "Plum Volume",
    concreteVolume: "Concrete Volume",
    dryConcreteVolume: "Dry Concrete Volume",
    cementVolume: "Cement Volume",
    sandVolume: "Sand Volume",
    aggregateVolume: "Aggregate Volume",
    cementBags: "Cement Bags",
    numberOfPlums: "Number of Plums",

    // results table - weight
    concreteWeight: "Concrete Weight",
    cementWeight: "Cement Weight",
    sandWeight: "Sand Weight",
    aggregateWeight: "Aggregate Weight",
    plumWeight: "Plum Weight",
    totalWeight: "Total Weight",

    // results table - cost
    concreteCost: "Concrete Cost",
    cementCost: "Cement Cost",
    sandCost: "Sand Cost",
    aggregateCost: "Aggregate Cost",
    plumCost: "Plum Cost",
    totalCost: "Total Cost",

    // units text
    bags: "bags",
    kg: "kg",
    tonne: "tonne",
    mm: "mm",
    pieces: "pcs",
    percent: "%",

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
    clickToConvertWeight: "Click to convert weight",

    // menu
    quantity: "Quantity",
    rcc: "RCC",
    area: "Area",
    volume: "Volume",
    convert: "Convert",

    // plum specific
    plumType: "Stone Type",
    granite: "Granite",
    basalt: "Basalt",
    limestone: "Limestone",
    quartzite: "Quartzite",
    standardSpecs: "Standard Specifications",
    maxPlumSize: "Maximum Plum Size",
    minConcreteCover: "Minimum Concrete Cover",
    layerThickness: "Layer Thickness",

    // information
    infoText:
      "Plum concrete is a type of concrete where large stones (150-300mm) are used as filler. The volume of plums is typically 30% to 40% of total volume.",
  },
};

// زبان پیش‌فرض
let currentPlumLanguage = "prs"; // prs, pus, eng

// تابع تغییر زبان
function changePlumLanguage(lang) {
  if (!plumLanguages[lang]) {
    console.error("Language not supported:", lang);
    return;
  }

  currentPlumLanguage = lang;
  const trans = plumLanguages[lang];

  // به‌روزرسانی تمام متن‌های صفحه
  updatePlumTextContent(trans);

  // ذخیره در localStorage
  localStorage.setItem("preferredPlumLanguage", lang);

  // نمایش پیام
  showPlumAlert(trans.success, "success");
}

// تابع به‌روزرسانی متن‌ها
function updatePlumTextContent(trans) {
  // header
  setPlumText("appTitle", trans.appTitle);
  setPlumText("appSubtitle", trans.appSubtitle);

  // menu
  setPlumText("menuQuantity", trans.quantity);
  setPlumText("menuRcc", trans.rcc);
  setPlumText("menuArea", trans.area);
  setPlumText("menuVolume", trans.volume);
  setPlumText("menuConvert", trans.convert);

  // sections
  setPlumText("foundationDimensionsTitle", trans.foundationDimensions);
  setPlumText("plumParametersTitle", trans.plumParameters);
  setPlumText("concreteMixTitle", trans.concreteMix);
  setPlumText("pricesTitle", trans.prices);

  // labels
  setPlumText("lengthLabel", trans.length);
  setPlumText("widthLabel", trans.width);
  setPlumText("depthLabel", trans.depth);
  setPlumText("plumPercentageLabel", trans.plumPercentage);
  setPlumText("plumSizeLabel", trans.plumSize);
  setPlumText("plumDensityLabel", trans.plumDensity);
  setPlumText("plumSpacingLabel", trans.plumSpacing);
  setPlumText("cementLabel", trans.cementRatio);
  setPlumText("sandLabel", trans.sandRatio);
  setPlumText("aggregateLabel", trans.aggregateRatio);
  setPlumText("quantityLabel", trans.quantity);
  setPlumText("dryVolumeLabel", trans.dryVolume);
  setPlumText("cementBagWeightLabel", trans.cementBagWeight);
  setPlumText("waterCementLabel", trans.waterCementRatio);
  setPlumText("lengthUnitLabel", trans.lengthUnit || trans.meter);
  setPlumText("plumTypeLabel", trans.plumType);

  // buttons
  setPlumText("printBtn", trans.print);
  setPlumText("pdfBtn", trans.pdf);
  setPlumText("calculateBtn", trans.calculate);
  setPlumText("shareBtn", trans.share);
  setPlumText("saveBtn", trans.save);
  setPlumText("historyBtn", trans.history);

  // results tables headers
  setPlumText("materialTh", trans.material || "Material");
  setPlumText("quantityTh", trans.quantity);
  setPlumText("unitTh", trans.unit || "Unit");
  setPlumText("weightTh", trans.weight);
  setPlumText("costTh", trans.cost);

  // volume table
  setPlumText("totalVolumeText", trans.totalVolume);
  setPlumText("plumVolumeText", trans.plumVolume);
  setPlumText("concreteVolumeText", trans.concreteVolume);
  setPlumText("dryConcreteVolumeText", trans.dryConcreteVolume);
  setPlumText("cementVolumeText", trans.cementVolume);
  setPlumText("sandVolumeText", trans.sandVolume);
  setPlumText("aggregateVolumeText", trans.aggregateVolume);
  setPlumText("cementBagsText", trans.cementBags);
  setPlumText("numberOfPlumsText", trans.numberOfPlums);

  // weight table
  setPlumText("concreteWeightText", trans.concreteWeight);
  setPlumText("cementWeightText", trans.cementWeight);
  setPlumText("sandWeightText", trans.sandWeight);
  setPlumText("aggregateWeightText", trans.aggregateWeight);
  setPlumText("plumWeightText", trans.plumWeight);
  setPlumText("totalWeightText", trans.totalWeight);

  // cost table
  setPlumText("concreteCostText", trans.concreteCost);
  setPlumText("cementCostText", trans.cementCost);
  setPlumText("sandCostText", trans.sandCost);
  setPlumText("aggregateCostText", trans.aggregateCost);
  setPlumText("plumCostText", trans.plumCost);
  setPlumText("totalCostText", trans.totalCost);

  // info text
  const infoElement = document.getElementById("plumInfo");
  if (infoElement) {
    infoElement.textContent = trans.infoText;
  }

  // footer
  setPlumText("speedText", trans.speed);
  setPlumText("batteryText", trans.battery);

  // conversion
  setPlumText("clickToConvertVolume", trans.clickToConvertVolume);
  setPlumText("clickToConvertWeight", trans.clickToConvertWeight);

  // plum type options
  const plumTypeSelect = document.getElementById("plumType");
  if (plumTypeSelect) {
    const options = plumTypeSelect.options;
    if (options.length >= 4) {
      options[0].text = trans.granite;
      options[1].text = trans.basalt;
      options[2].text = trans.limestone;
      options[3].text = trans.quartzite;
    }
  }

  // grade options
  const gradeSelect = document.getElementById("concreteGrade");
  if (gradeSelect) {
    const options = gradeSelect.options;
    if (options.length >= 4) {
      options[0].text = "M10 (1:3:6)";
      options[1].text = "M15 (1:2:4)";
      options[2].text = "M20 (1:1.5:3)";
      options[3].text = "M25 (1:1:2)";
      if (options.length >= 5) {
        options[4].text = trans.custom;
      }
    }
  }
}

// تابع کمکی برای تنظیم متن
function setPlumText(elementId, text) {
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
function loadPlumSavedLanguage() {
  const savedLang = localStorage.getItem("preferredPlumLanguage");
  if (savedLang && plumLanguages[savedLang]) {
    changePlumLanguage(savedLang);

    // تنظیم select
    const langSelect = document.getElementById("plumLanguageSelect");
    if (langSelect) {
      langSelect.value = savedLang;
    }
  }
}

// اجرا بعد از بارگذاری صفحه
document.addEventListener("DOMContentLoaded", function () {
  loadPlumSavedLanguage();
});
