// فایل زبان‌های چندگانه برای محاسبۀ سایز کولر (AC Size)
const acSizeLanguages = {
  // ========== زبان دری (افغانستان) ==========
  prs: {
    // header
    appTitle: "محاسبۀ سایز کولر",
    appSubtitle:
      "محاسبۀ ظرفیت مناسب کولر برای خنک‌کاری اتاق بر اساس مساحت و عوامل محیطی",

    // units
    meter: "متر",
    centimeter: "سانتیمتر",
    foot: "فوت",

    // sections
    roomDimensions: "ابعاد اتاق",
    roomDetails: "مشخصات اتاق",
    results: "نتایج محاسبات",
    recommendations: "توصیه‌ها",
    history: "تاریخچه محاسبات",

    // labels
    length: "طول",
    width: "عرض",
    height: "ارتفاع",
    area: "مساحت",
    volume: "حجم",
    roomType: "نوع اتاق",
    occupants: "تعداد افراد",
    windows: "تعداد پنجره‌ها",
    windowArea: "مساحت پنجره‌ها",
    doors: "تعداد درها",
    insulation: "کیفیت عایق‌بندی",
    sunlight: "میزان نور خورشید",
    appliances: "تجهیزات الکتریکی",
    climate: "شرایط اقلیمی",

    // room types
    bedroom: "اتاق خواب",
    livingRoom: "اتاق نشیمن",
    kitchen: "آشپزخانه",
    office: "دفتر کار",
    hall: "تالار",

    // insulation levels
    poorInsulation: "ضعیف",
    averageInsulation: "متوسط",
    goodInsulation: "خوب",
    excellentInsulation: "عالی",

    // sunlight levels
    lowSunlight: "کم",
    moderateSunlight: "متوسط",
    highSunlight: "زیاد",
    veryHighSunlight: "بسیار زیاد",

    // climate zones
    mildClimate: "معتدل",
    warmClimate: "گرم",
    hotClimate: "بسیار گرم",
    humidClimate: "مرطوب",

    // buttons
    print: "پرینت",
    pdf: "PDF",
    calculate: "محاسبه",
    share: "شریک",
    save: "ذخیره",
    history: "تاریخچه",

    // results table
    recommendedCapacity: "ظرفیت توصیه شده",
    capacityInBTU: "ظرفیت (BTU/h)",
    capacityInTons: "ظرفیت (تن)",
    capacityInWatts: "ظرفیت (وات)",
    requiredPower: "توان مصرفی تقریبی",
    annualEnergyCost: "هزینه انرژی سالانه",
    roomArea: "مساحت اتاق",
    roomVolume: "حجم اتاق",

    // recommendations
    miniSplit: "کولر اسپلیت",
    windowUnit: "کولر پنجره‌ای",
    portableAC: "کولر قابل حمل",
    centralAC: "کولر مرکزی",
    tooSmall: "⚠️ این ظرفیت برای اتاق شما کوچک است",
    tooLarge: "⚠️ این ظرفیت برای اتاق شما بزرگ است",
    perfect: "✅ ظرفیت مناسب",

    // units text
    m2: "m²",
    m3: "m³",
    btu: "BTU/h",
    tons: "تن",
    watts: "وات",
    kwh: "kWh/سال",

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

    // formula info
    formulaInfo: "فرمول تقریبی: ۲۰ BTU/h به ازای هر متر مربع + عوامل اضافی",
    generalRule: "قاعده کلی: ۶۰۰ BTU/h به ازای هر نفر",
    windowRule: "هر پنجره بزرگ: +۱۰۰۰ BTU/h",
    kitchenRule: "آشپزخانه: +۴۰۰۰ BTU/h",

    // ac specific
    energyPrice: "قیمت برق",
    pricePerKwh: "قیمت فی کیلووات ساعت",
    dailyUsage: "مصرف روزانه",
    hoursPerDay: "ساعت در روز",
    monthsPerYear: "ماه در سال",
  },

  // ========== زبان پشتو ==========
  pus: {
    // header
    appTitle: "د ایر کنډیشنر اندازه محاسبه",
    appSubtitle:
      "د خونې د ساحې او چاپېریالي عواملو پر بنسټ د مناسب ایر کنډیشنر ظرفیت محاسبه",

    // units
    meter: "متر",
    centimeter: "سانتي متر",
    foot: "فوټ",

    // sections
    roomDimensions: "د خونې اندازه‌ګانې",
    roomDetails: "د خونې مشخصات",
    results: "محاسبو پایلې",
    recommendations: "سپارښتنې",
    history: "پخوانۍ محاسبې",

    // labels
    length: "اوږدوالی",
    width: "پلنوالی",
    height: "لوړوالی",
    area: "ساحه",
    volume: "حجم",
    roomType: "د خونې ډول",
    occupants: "د خلکو شمېر",
    windows: "د کړکیو شمېر",
    windowArea: "د کړکیو ساحه",
    doors: "د دروازو شمېر",
    insulation: "د عایق کیفیت",
    sunlight: "د لمر وړانګې",
    appliances: "بریښنایی وسایل",
    climate: "اقلیمي شرایط",

    // room types
    bedroom: "خوب خونه",
    livingRoom: "استراحت خونه",
    kitchen: "پخلنځی",
    office: "دفتر",
    hall: "تالار",

    // insulation levels
    poorInsulation: "ضعیف",
    averageInsulation: "منځنی",
    goodInsulation: "ښه",
    excellentInsulation: "عالی",

    // sunlight levels
    lowSunlight: "لږ",
    moderateSunlight: "منځنی",
    highSunlight: "ډېر",
    veryHighSunlight: "ډېر زیات",

    // climate zones
    mildClimate: "معتدل",
    warmClimate: "تود",
    hotClimate: "ډېر تود",
    humidClimate: "لندبل لرونکی",

    // buttons
    print: "چاپ",
    pdf: "PDF",
    calculate: "محاسبه",
    share: "شریکول",
    save: "ذخیره",
    history: "تاریخچه",

    // results table
    recommendedCapacity: "سپارښت شوی ظرفیت",
    capacityInBTU: "ظرفیت (BTU/h)",
    capacityInTons: "ظرفیت (ټنه)",
    capacityInWatts: "ظرفیت (واټ)",
    requiredPower: "اټکلي بریښنا مصرف",
    annualEnergyCost: "کلني انرژي لګښت",
    roomArea: "د خونې ساحه",
    roomVolume: "د خونې حجم",

    // recommendations
    miniSplit: "اسپلیټ ایر کنډیشنر",
    windowUnit: "د کړکۍ ایر کنډیشنر",
    portableAC: "پورټیبل ایر کنډیشنر",
    centralAC: "مرکزي ایر کنډیشنر",
    tooSmall: "⚠️ دا ظرفیت د خونې لپاره کم دی",
    tooLarge: "⚠️ دا ظرفیت د خونې لپاره ډېر دی",
    perfect: "✅ مناسب ظرفیت",

    // units text
    m2: "m²",
    m3: "m³",
    btu: "BTU/h",
    tons: "ټنه",
    watts: "واټ",
    kwh: "kWh/کال",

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
    clickToConvert: "د واحد د بدلولو لپاره کلیک وکړئ",

    // menu
    quantity: "مقدار",
    rcc: "RCC",
    area: "ساحه",
    volume: "حجم",
    convert: "بدلول",

    // formula info
    formulaInfo: "تقریبي فورمول: ۲۰ BTU/h د هر متر مربع لپاره + اضافي عوامل",
    generalRule: "عمومي قاعده: ۶۰۰ BTU/h د هر کس لپاره",
    windowRule: "لوی کړکۍ: +۱۰۰۰ BTU/h",
    kitchenRule: "پخلنځی: +۴۰۰۰ BTU/h",

    // ac specific
    energyPrice: "د بریښنا بیه",
    pricePerKwh: "بیه فی کیلوواټ ساعت",
    dailyUsage: "ورځنی مصرف",
    hoursPerDay: "ساعتونه په ورځ کې",
    monthsPerYear: "میاشتې په کال کې",
  },

  // ========== زبان انگلیسی ==========
  eng: {
    // header
    appTitle: "AC Size Calculator",
    appSubtitle:
      "Calculate appropriate AC capacity for room cooling based on area and environmental factors",

    // units
    meter: "m",
    centimeter: "cm",
    foot: "ft",

    // sections
    roomDimensions: "Room Dimensions",
    roomDetails: "Room Details",
    results: "Calculation Results",
    recommendations: "Recommendations",
    history: "Calculation History",

    // labels
    length: "Length",
    width: "Width",
    height: "Height",
    area: "Area",
    volume: "Volume",
    roomType: "Room Type",
    occupants: "Number of Occupants",
    windows: "Number of Windows",
    windowArea: "Window Area",
    doors: "Number of Doors",
    insulation: "Insulation Quality",
    sunlight: "Sunlight Exposure",
    appliances: "Electrical Appliances",
    climate: "Climate Zone",

    // room types
    bedroom: "Bedroom",
    livingRoom: "Living Room",
    kitchen: "Kitchen",
    office: "Office",
    hall: "Hall",

    // insulation levels
    poorInsulation: "Poor",
    averageInsulation: "Average",
    goodInsulation: "Good",
    excellentInsulation: "Excellent",

    // sunlight levels
    lowSunlight: "Low",
    moderateSunlight: "Moderate",
    highSunlight: "High",
    veryHighSunlight: "Very High",

    // climate zones
    mildClimate: "Mild",
    warmClimate: "Warm",
    hotClimate: "Hot",
    humidClimate: "Humid",

    // buttons
    print: "Print",
    pdf: "PDF",
    calculate: "Calculate",
    share: "Share",
    save: "Save",
    history: "History",

    // results table
    recommendedCapacity: "Recommended Capacity",
    capacityInBTU: "Capacity (BTU/h)",
    capacityInTons: "Capacity (Tons)",
    capacityInWatts: "Capacity (Watts)",
    requiredPower: "Estimated Power Consumption",
    annualEnergyCost: "Annual Energy Cost",
    roomArea: "Room Area",
    roomVolume: "Room Volume",

    // recommendations
    miniSplit: "Mini-Split AC",
    windowUnit: "Window AC Unit",
    portableAC: "Portable AC",
    centralAC: "Central AC",
    tooSmall: "⚠️ This capacity is too small for your room",
    tooLarge: "⚠️ This capacity is too large for your room",
    perfect: "✅ Perfect capacity",

    // units text
    m2: "m²",
    m3: "m³",
    btu: "BTU/h",
    tons: "tons",
    watts: "watts",
    kwh: "kWh/year",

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

    // formula info
    formulaInfo: "Approximate formula: 20 BTU/h per m² + additional factors",
    generalRule: "General rule: 600 BTU/h per person",
    windowRule: "Large window: +1000 BTU/h",
    kitchenRule: "Kitchen: +4000 BTU/h",

    // ac specific
    energyPrice: "Electricity Price",
    pricePerKwh: "Price per kWh",
    dailyUsage: "Daily Usage",
    hoursPerDay: "Hours per day",
    monthsPerYear: "Months per year",
  },
};

// زبان پیش‌فرض
let currentAcSizeLanguage = "prs"; // prs, pus, eng

// تابع تغییر زبان
function changeAcSizeLanguage(lang) {
  if (!acSizeLanguages[lang]) {
    console.error("Language not supported:", lang);
    return;
  }

  currentAcSizeLanguage = lang;
  const trans = acSizeLanguages[lang];

  // به‌روزرسانی تمام متن‌های صفحه
  updateAcSizeTextContent(trans);

  // ذخیره در localStorage
  localStorage.setItem("preferredAcSizeLanguage", lang);

  // نمایش پیام
  showAcSizeAlert(trans.success, "success");
}

// تابع به‌روزرسانی متن‌ها
function updateAcSizeTextContent(trans) {
  // header
  setAcSizeText("appTitle", trans.appTitle);
  setAcSizeText("appSubtitle", trans.appSubtitle);

  // menu
  setAcSizeText("menuQuantity", trans.quantity);
  setAcSizeText("menuRcc", trans.rcc);
  setAcSizeText("menuArea", trans.area);
  setAcSizeText("menuVolume", trans.volume);
  setAcSizeText("menuConvert", trans.convert);

  // sections
  setAcSizeText("roomDimensionsTitle", trans.roomDimensions);
  setAcSizeText("roomDetailsTitle", trans.roomDetails);
  setAcSizeText("resultsTitle", trans.results);
  setAcSizeText("recommendationsTitle", trans.recommendations);

  // labels
  setAcSizeText("lengthLabel", trans.length);
  setAcSizeText("widthLabel", trans.width);
  setAcSizeText("heightLabel", trans.height);
  setAcSizeText("roomTypeLabel", trans.roomType);
  setAcSizeText("occupantsLabel", trans.occupants);
  setAcSizeText("windowsLabel", trans.windows);
  setAcSizeText("windowAreaLabel", trans.windowArea);
  setAcSizeText("doorsLabel", trans.doors);
  setAcSizeText("insulationLabel", trans.insulation);
  setAcSizeText("sunlightLabel", trans.sunlight);
  setAcSizeText("appliancesLabel", trans.appliances);
  setAcSizeText("climateLabel", trans.climate);
  setAcSizeText("energyPriceLabel", trans.energyPrice);
  setAcSizeText("pricePerKwhLabel", trans.pricePerKwh);
  setAcSizeText("dailyUsageLabel", trans.dailyUsage);
  setAcSizeText("hoursPerDayLabel", trans.hoursPerDay);
  setAcSizeText("monthsPerYearLabel", trans.monthsPerYear);
  setAcSizeText("lengthUnitLabel", trans.lengthUnit || trans.meter);

  // buttons
  setAcSizeText("printBtn", trans.print);
  setAcSizeText("pdfBtn", trans.pdf);
  setAcSizeText("calculateBtn", trans.calculate);
  setAcSizeText("shareBtn", trans.share);
  setAcSizeText("saveBtn", trans.save);
  setAcSizeText("historyBtn", trans.history);

  // results table headers
  setAcSizeText("materialHeader", trans.material || "Parameter");
  setAcSizeText("quantityHeader", trans.quantity);
  setAcSizeText("unitHeader", trans.unit || "Unit");

  // results table rows
  setAcSizeText("roomAreaText", trans.roomArea);
  setAcSizeText("roomVolumeText", trans.roomVolume);
  setAcSizeText("recommendedCapacityText", trans.recommendedCapacity);
  setAcSizeText("capacityInBTUText", trans.capacityInBTU);
  setAcSizeText("capacityInTonsText", trans.capacityInTons);
  setAcSizeText("capacityInWattsText", trans.capacityInWatts);
  setAcSizeText("requiredPowerText", trans.requiredPower);
  setAcSizeText("annualEnergyCostText", trans.annualEnergyCost);

  // recommendations
  setAcSizeText("acTypeRecommendation", trans.recommendation);
  setAcSizeText("sizeAssessment", trans.sizeAssessment);

  // formula info
  const formulaElement = document.getElementById("formulaInfo");
  if (formulaElement) {
    formulaElement.innerHTML = `<i class="fas fa-info-circle me-2"></i>${trans.formulaInfo}`;
  }

  // footer
  setAcSizeText("speedText", trans.speed);
  setAcSizeText("batteryText", trans.battery);

  // conversion
  setAcSizeText("clickToConvert", trans.clickToConvert);

  // room type options
  const roomTypeSelect = document.getElementById("roomType");
  if (roomTypeSelect) {
    const options = roomTypeSelect.options;
    if (options.length >= 5) {
      options[0].text = trans.bedroom;
      options[1].text = trans.livingRoom;
      options[2].text = trans.kitchen;
      options[3].text = trans.office;
      options[4].text = trans.hall;
    }
  }

  // insulation options
  const insulationSelect = document.getElementById("insulation");
  if (insulationSelect) {
    const options = insulationSelect.options;
    if (options.length >= 4) {
      options[0].text = trans.poorInsulation;
      options[1].text = trans.averageInsulation;
      options[2].text = trans.goodInsulation;
      options[3].text = trans.excellentInsulation;
    }
  }

  // sunlight options
  const sunlightSelect = document.getElementById("sunlight");
  if (sunlightSelect) {
    const options = sunlightSelect.options;
    if (options.length >= 4) {
      options[0].text = trans.lowSunlight;
      options[1].text = trans.moderateSunlight;
      options[2].text = trans.highSunlight;
      options[3].text = trans.veryHighSunlight;
    }
  }

  // climate options
  const climateSelect = document.getElementById("climate");
  if (climateSelect) {
    const options = climateSelect.options;
    if (options.length >= 4) {
      options[0].text = trans.mildClimate;
      options[1].text = trans.warmClimate;
      options[2].text = trans.hotClimate;
      options[3].text = trans.humidClimate;
    }
  }
}

// تابع کمکی برای تنظیم متن
function setAcSizeText(elementId, text) {
  const element = document.getElementById(elementId);
  if (element) {
    if (
      element.tagName === "INPUT" ||
      element.tagName === "BUTTON" ||
      element.tagName === "OPTION"
    ) {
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
function loadAcSizeSavedLanguage() {
  const savedLang = localStorage.getItem("preferredAcSizeLanguage");
  if (savedLang && acSizeLanguages[savedLang]) {
    changeAcSizeLanguage(savedLang);

    // تنظیم select
    const langSelect = document.getElementById("acSizeLanguageSelect");
    if (langSelect) {
      langSelect.value = savedLang;
    }
  }
}

// اجرا بعد از بارگذاری صفحه
document.addEventListener("DOMContentLoaded", function () {
  loadAcSizeSavedLanguage();
});
