// فایل زبان‌های چندگانه برای محاسبۀ پایپ کالورت (Pipe Calvert)
const pipeCalvertLanguages = {
  // ========== زبان دری (افغانستان) ==========
  prs: {
    // header
    appTitle: "محاسبۀ پایپ کالورت",
    appSubtitle: "محاسبۀ ابعاد و حجم پایپ کالورت برای عبور آب",

    // units
    meter: "متر",
    centimeter: "سانتیمتر",
    millimeter: "ملی‌متر",
    foot: "فوت",
    inch: "انچ",

    // sections
    pipeDimensions: "ابعاد پایپ",
    flowDetails: "مشخصات جریان",
    materialDetails: "مشخصات مصالح",
    prices: "قیمت‌ها (اختیاری)",
    results: "نتایج",
    history: "تاریخچه محاسبات",

    // labels
    diameter: "قطر داخلی (D)",
    length: "طول پایپ",
    thickness: "ضخامت دیواره",
    wallThickness: "ضخامت دیواره",
    slope: "شیب",
    flowRate: "دبی جریان",
    velocity: "سرعت جریان",
    manningN: "ضریب مانینگ",
    fillHeight: "ارتفاع خاک‌ریزی روی پایپ",
    concreteCover: "پوشش کانکریت",
    excavationDepth: "عمق خاکبرداری",
    trenchWidth: "عرض ترانشه",

    // material types
    pipeType: "نوع پایپ",
    concretePipe: "پایپ کانکریتی",
    steelPipe: "پایپ فولادی",
    pvcPipe: "پایپ PVC",
    hdpePipe: "پایپ HDPE",

    // soil types
    soilType: "نوع خاک",
    sand: "ریگ",
    gravel: "جغل",
    clay: "خاک رس",
    mixedSoil: "خاک مخلوط",

    // buttons
    print: "پرینت",
    pdf: "PDF",
    calculate: "محاسبه",
    share: "شریک",
    save: "ذخیره",
    history: "تاریخچه",

    // results - volume
    excavationVolume: "حجم خاکبرداری",
    backfillVolume: "حجم خاکریزی",
    concreteVolume: "حجم کانکریت (در صورت وجود)",
    pipeVolume: "حجم پایپ",
    flowArea: "مساحت جریان",
    wettedPerimeter: "محیط خیس شده",
    hydraulicRadius: "شعاع هیدرولیکی",

    // results - flow
    flowCapacity: "ظرفیت جریان",
    flowVelocity: "سرعت جریان",
    flowTime: "زمان عبور",

    // results - weight
    pipeWeight: "وزن پایپ",
    waterWeight: "وزن آب داخل پایپ",
    totalWeight: "وزن کل",

    // results - cost
    pipeCost: "قیمت پایپ",
    excavationCost: "قیمت خاکبرداری",
    backfillCost: "قیمت خاکریزی",
    concreteCost: "قیمت کانکریت",
    totalCost: "جمله قیمت",

    // units text
    m3: "m³",
    ft3: "ft³",
    yd3: "yd³",
    brass: "brass",
    m2: "m²",
    m: "m",
    m_per_s: "m/s",
    m3_per_s: "m³/s",
    kg: "kg",
    tonne: "تن",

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

    // pipe specific
    calvertType: "نوع کالورت",
    circular: "دایره‌ای",
    box: "جعبه‌ای",
    arch: "قوسی",
    pipeCalvert: "پایپ کالورت",
    boxCalvert: "باکس کالورت",
    headwall: "دیوار سر",
    wingwall: "دیوار جانبی",
    apron: "سکوی محافظ",
  },

  // ========== زبان پشتو ==========
  pus: {
    // header
    appTitle: "د پایپ کالورټ محاسبه",
    appSubtitle: "د اوبو بیمیدو لپاره د پایپ کالورټ اندازه‌ګانې او حجم محاسبه",

    // units
    meter: "متر",
    centimeter: "سانتي متر",
    millimeter: "ملی متر",
    foot: "فوټ",
    inch: "انچ",

    // sections
    pipeDimensions: "د پایپ اندازه‌ګانې",
    flowDetails: "د جریان مشخصات",
    materialDetails: "د مصالحو مشخصات",
    prices: "بیې (اختیاري)",
    results: "پایلې",
    history: "پخوانۍ محاسبې",

    // labels
    diameter: "قطر (D)",
    length: "د پایپ اوږدوالی",
    thickness: "د دیوال ضخامت",
    wallThickness: "د دیوال ضخامت",
    slope: "سلوپ",
    flowRate: "د جریان اندازه",
    velocity: "د جریان سرعت",
    manningN: "د مانینګ ضریب",
    fillHeight: "د خاورې لوړوالی د پایپ پاسه",
    concreteCover: "د کنکریټ پوښ",
    excavationDepth: "د کیندنې ژوروالی",
    trenchWidth: "د کندې پلنوالی",

    // material types
    pipeType: "د پایپ ډول",
    concretePipe: "کنکریټي پایپ",
    steelPipe: "فولادي پایپ",
    pvcPipe: "PVC پایپ",
    hdpePipe: "HDPE پایپ",

    // soil types
    soilType: "د خاورې ډول",
    sand: "شګه",
    gravel: "جغل",
    clay: "خټه",
    mixedSoil: "مخلوط خاوره",

    // buttons
    print: "چاپ",
    pdf: "PDF",
    calculate: "محاسبه",
    share: "شریکول",
    save: "ذخیره",
    history: "تاریخچه",

    // results - volume
    excavationVolume: "د کیندنې حجم",
    backfillVolume: "د ډکولو حجم",
    concreteVolume: "د کنکریټ حجم",
    pipeVolume: "د پایپ حجم",
    flowArea: "د جریان ساحه",
    wettedPerimeter: "لنده محیط",
    hydraulicRadius: "هایډرولیک شعاع",

    // results - flow
    flowCapacity: "د جریان ظرفیت",
    flowVelocity: "د جریان سرعت",
    flowTime: "د بیمیدو وخت",

    // results - weight
    pipeWeight: "د پایپ وزن",
    waterWeight: "د اوبو وزن د پایپ دننه",
    totalWeight: "ټول وزن",

    // results - cost
    pipeCost: "د پایپ بیه",
    excavationCost: "د کیندنې بیه",
    backfillCost: "د ډکولو بیه",
    concreteCost: "د کنکریټ بیه",
    totalCost: "ټوله بیه",

    // units text
    m3: "m³",
    ft3: "ft³",
    yd3: "yd³",
    brass: "brass",
    m2: "m²",
    m: "m",
    m_per_s: "m/s",
    m3_per_s: "m³/s",
    kg: "kg",
    tonne: "ټنه",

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

    // pipe specific
    calvertType: "د کالورټ ډول",
    circular: "مدور",
    box: "باکس",
    arch: "قوس",
    pipeCalvert: "پایپ کالورټ",
    boxCalvert: "باکس کالورټ",
    headwall: "سر دیوال",
    wingwall: "څنګلی دیوال",
    apron: "ساتونکی پلیټ فارم",
  },

  // ========== زبان انگلیسی ==========
  eng: {
    // header
    appTitle: "Pipe Calvert Calculator",
    appSubtitle: "Calculate pipe culvert dimensions, volume and flow capacity",

    // units
    meter: "m",
    centimeter: "cm",
    millimeter: "mm",
    foot: "ft",
    inch: "in",

    // sections
    pipeDimensions: "Pipe Dimensions",
    flowDetails: "Flow Details",
    materialDetails: "Material Details",
    prices: "Prices (Optional)",
    results: "Results",
    history: "Calculation History",

    // labels
    diameter: "Inner Diameter (D)",
    length: "Pipe Length",
    thickness: "Wall Thickness",
    wallThickness: "Wall Thickness",
    slope: "Slope",
    flowRate: "Flow Rate",
    velocity: "Flow Velocity",
    manningN: "Manning's n",
    fillHeight: "Fill Height over Pipe",
    concreteCover: "Concrete Cover",
    excavationDepth: "Excavation Depth",
    trenchWidth: "Trench Width",

    // material types
    pipeType: "Pipe Type",
    concretePipe: "Concrete Pipe",
    steelPipe: "Steel Pipe",
    pvcPipe: "PVC Pipe",
    hdpePipe: "HDPE Pipe",

    // soil types
    soilType: "Soil Type",
    sand: "Sand",
    gravel: "Gravel",
    clay: "Clay",
    mixedSoil: "Mixed Soil",

    // buttons
    print: "Print",
    pdf: "PDF",
    calculate: "Calculate",
    share: "Share",
    save: "Save",
    history: "History",

    // results - volume
    excavationVolume: "Excavation Volume",
    backfillVolume: "Backfill Volume",
    concreteVolume: "Concrete Volume",
    pipeVolume: "Pipe Volume",
    flowArea: "Flow Area",
    wettedPerimeter: "Wetted Perimeter",
    hydraulicRadius: "Hydraulic Radius",

    // results - flow
    flowCapacity: "Flow Capacity",
    flowVelocity: "Flow Velocity",
    flowTime: "Flow Time",

    // results - weight
    pipeWeight: "Pipe Weight",
    waterWeight: "Water Weight inside Pipe",
    totalWeight: "Total Weight",

    // results - cost
    pipeCost: "Pipe Cost",
    excavationCost: "Excavation Cost",
    backfillCost: "Backfill Cost",
    concreteCost: "Concrete Cost",
    totalCost: "Total Cost",

    // units text
    m3: "m³",
    ft3: "ft³",
    yd3: "yd³",
    brass: "brass",
    m2: "m²",
    m: "m",
    m_per_s: "m/s",
    m3_per_s: "m³/s",
    kg: "kg",
    tonne: "tonne",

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

    // pipe specific
    calvertType: "Culvert Type",
    circular: "Circular",
    box: "Box",
    arch: "Arch",
    pipeCalvert: "Pipe Culvert",
    boxCalvert: "Box Culvert",
    headwall: "Headwall",
    wingwall: "Wingwall",
    apron: "Apron",
  },
};

// زبان پیش‌فرض
let currentPipeCalvertLanguage = "prs"; // prs, pus, eng

// تابع تغییر زبان
function changePipeCalvertLanguage(lang) {
  if (!pipeCalvertLanguages[lang]) {
    console.error("Language not supported:", lang);
    return;
  }

  currentPipeCalvertLanguage = lang;
  const trans = pipeCalvertLanguages[lang];

  // به‌روزرسانی تمام متن‌های صفحه
  updatePipeCalvertTextContent(trans);

  // ذخیره در localStorage
  localStorage.setItem("preferredPipeCalvertLanguage", lang);

  // نمایش پیام
  showPipeCalvertAlert(trans.success, "success");
}

// تابع به‌روزرسانی متن‌ها
function updatePipeCalvertTextContent(trans) {
  // header
  setPipeCalvertText("appTitle", trans.appTitle);
  setPipeCalvertText("appSubtitle", trans.appSubtitle);

  // menu
  setPipeCalvertText("menuQuantity", trans.quantity);
  setPipeCalvertText("menuRcc", trans.rcc);
  setPipeCalvertText("menuArea", trans.area);
  setPipeCalvertText("menuVolume", trans.volume);
  setPipeCalvertText("menuConvert", trans.convert);

  // sections
  setPipeCalvertText("pipeDimensionsTitle", trans.pipeDimensions);
  setPipeCalvertText("flowDetailsTitle", trans.flowDetails);
  setPipeCalvertText("materialDetailsTitle", trans.materialDetails);
  setPipeCalvertText("pricesTitle", trans.prices);

  // labels
  setPipeCalvertText("diameterLabel", trans.diameter);
  setPipeCalvertText("lengthLabel", trans.length);
  setPipeCalvertText("thicknessLabel", trans.thickness);
  setPipeCalvertText("slopeLabel", trans.slope);
  setPipeCalvertText("flowRateLabel", trans.flowRate);
  setPipeCalvertText("velocityLabel", trans.velocity);
  setPipeCalvertText("manningNLabel", trans.manningN);
  setPipeCalvertText("fillHeightLabel", trans.fillHeight);
  setPipeCalvertText("concreteCoverLabel", trans.concreteCover);
  setPipeCalvertText("excavationDepthLabel", trans.excavationDepth);
  setPipeCalvertText("trenchWidthLabel", trans.trenchWidth);
  setPipeCalvertText("lengthUnitLabel", trans.lengthUnit || trans.meter);
  setPipeCalvertText("pipeTypeLabel", trans.pipeType);
  setPipeCalvertText("soilTypeLabel", trans.soilType);
  setPipeCalvertText("calvertTypeLabel", trans.calvertType);

  // buttons
  setPipeCalvertText("printBtn", trans.print);
  setPipeCalvertText("pdfBtn", trans.pdf);
  setPipeCalvertText("calculateBtn", trans.calculate);
  setPipeCalvertText("shareBtn", trans.share);
  setPipeCalvertText("saveBtn", trans.save);
  setPipeCalvertText("historyBtn", trans.history);

  // results headers
  setPipeCalvertText("volumeResults", trans.volume);
  setPipeCalvertText("flowResults", trans.flow);
  setPipeCalvertText("weightResults", trans.weight);
  setPipeCalvertText("costResults", trans.cost);

  // volume results
  setPipeCalvertText("excavationVolumeText", trans.excavationVolume);
  setPipeCalvertText("backfillVolumeText", trans.backfillVolume);
  setPipeCalvertText("concreteVolumeText", trans.concreteVolume);
  setPipeCalvertText("pipeVolumeText", trans.pipeVolume);
  setPipeCalvertText("flowAreaText", trans.flowArea);
  setPipeCalvertText("wettedPerimeterText", trans.wettedPerimeter);
  setPipeCalvertText("hydraulicRadiusText", trans.hydraulicRadius);

  // flow results
  setPipeCalvertText("flowCapacityText", trans.flowCapacity);
  setPipeCalvertText("flowVelocityText", trans.flowVelocity);
  setPipeCalvertText("flowTimeText", trans.flowTime);

  // weight results
  setPipeCalvertText("pipeWeightText", trans.pipeWeight);
  setPipeCalvertText("waterWeightText", trans.waterWeight);
  setPipeCalvertText("totalWeightText", trans.totalWeight);

  // cost results
  setPipeCalvertText("pipeCostText", trans.pipeCost);
  setPipeCalvertText("excavationCostText", trans.excavationCost);
  setPipeCalvertText("backfillCostText", trans.backfillCost);
  setPipeCalvertText("concreteCostText", trans.concreteCost);
  setPipeCalvertText("totalCostText", trans.totalCost);

  // footer
  setPipeCalvertText("speedText", trans.speed);
  setPipeCalvertText("batteryText", trans.battery);

  // conversion
  setPipeCalvertText("clickToConvertVolume", trans.clickToConvertVolume);
  setPipeCalvertText("clickToConvertWeight", trans.clickToConvertWeight);

  // pipe type options
  const pipeTypeSelect = document.getElementById("pipeType");
  if (pipeTypeSelect) {
    const options = pipeTypeSelect.options;
    if (options.length >= 4) {
      options[0].text = trans.concretePipe;
      options[1].text = trans.steelPipe;
      options[2].text = trans.pvcPipe;
      options[3].text = trans.hdpePipe;
    }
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

  // calvert type options
  const calvertTypeSelect = document.getElementById("calvertType");
  if (calvertTypeSelect) {
    const options = calvertTypeSelect.options;
    if (options.length >= 3) {
      options[0].text = trans.circular;
      options[1].text = trans.box;
      options[2].text = trans.arch;
    }
  }
}

// تابع کمکی برای تنظیم متن
function setPipeCalvertText(elementId, text) {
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
function loadPipeCalvertSavedLanguage() {
  const savedLang = localStorage.getItem("preferredPipeCalvertLanguage");
  if (savedLang && pipeCalvertLanguages[savedLang]) {
    changePipeCalvertLanguage(savedLang);

    // تنظیم select
    const langSelect = document.getElementById("pipeCalvertLanguageSelect");
    if (langSelect) {
      langSelect.value = savedLang;
    }
  }
}

// اجرا بعد از بارگذاری صفحه
document.addEventListener("DOMContentLoaded", function () {
  loadPipeCalvertSavedLanguage();
});
