// فایل زبان‌های چندگانه برای آزمایش استوانه کانکریت (Cylinder Test)
const cylinderTestLanguages = {
  // ========== زبان دری (افغانستان) ==========
  prs: {
    // header
    appTitle: "آزمایش استوانه کانکریت",
    appSubtitle: "محاسبۀ مقاومت فشاری کانکریت با استفاده از آزمایش استوانه",

    // units
    meter: "متر",
    centimeter: "سانتیمتر",
    millimeter: "ملی‌متر",
    inch: "انچ",

    // sections
    specimenDetails: "مشخصات نمونه",
    testResults: "نتایج آزمایش",
    calculations: "محاسبات",
    standards: "استانداردها",
    history: "تاریخچه محاسبات",

    // labels
    cylinderDiameter: "قطر استوانه",
    cylinderHeight: "ارتفاع استوانه",
    cylinderId: "شناسه نمونه",
    crushingLoad: "بار گسیختگی",
    crushingLoadUnit: "kN",
    age: "سن نمونه",
    ageUnit: "روز",
    curingMethod: "روش عمل‌آوری",
    specimenType: "نوع نمونه",
    numberOfSpecimens: "تعداد نمونه‌ها",
    aspectRatio: "نسبت ارتفاع به قطر",
    correctionFactor: "ضریب تصحیح",

    // curing methods
    waterCuring: "عمل‌آوری در آب",
    airCuring: "عمل‌آوری در هوا",
    steamCuring: "عمل‌آوری با بخار",

    // specimen types
    standardCylinder: "استوانه استاندارد",
    core: "مغزه",
    drilledCore: "مغزه حفاری شده",

    // buttons
    print: "پرینت",
    pdf: "PDF",
    calculate: "محاسبه",
    share: "شریک",
    save: "ذخیره",
    history: "تاریخچه",

    // results table
    crossSectionArea: "مساحت مقطع",
    compressiveStrength: "مقاومت فشاری",
    correctedStrength: "مقاومت تصحیح شده",
    averageStrength: "مقاومت متوسط",
    standardDeviation: "انحراف معیار",
    gradeOfConcrete: "گریڈ کانکریت",
    acceptanceCriteria: "معیار پذیرش",
    status: "وضعیت",
    equivalentCubeStrength: "مقاومت معادل مکعب",

    // grade of concrete
    m15: "M15",
    m20: "M20",
    m25: "M25",
    m30: "M30",
    m35: "M35",
    m40: "M40",

    // status
    accepted: "قبول",
    rejected: "رد",
    marginal: "مرزی",

    // units text
    mm: "mm",
    cm: "cm",
    nmm2: "N/mm²",
    mpa: "MPa",
    psi: "psi",
    kN: "kN",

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

    // conversion
    clickToConvert: "کلیک کنید برای تبدیل واحد مقاومت",

    // menu
    quantity: "مقدار",
    rcc: "RCC",
    area: "مساحت",
    volume: "حجم",
    convert: "تبدیل",

    // acceptance criteria
    criteriaInfo: "بر اساس استاندارد ASTM C39 / ASTM C42",
    individualStrength: "مقاومت تکی",
    averageOfTwo: "میانگین دو نمونه",

    // standard specifications
    standardSpecs: "مشخصات استاندارد",
    loadingRate: "نرخ بارگذاری",
    rateInfo: "نرخ بارگذاری استاندارد: ۰.۲ تا ۰.۴ MPa/s",
    endCondition: "شرایط پایان آزمایش",
    endInfo: "کاهش سریع بار یا گسیختگی مشخص",

    // cylinder specific
    standardCylinderSize: "استوانه استاندارد: ۱۵۰ × ۳۰۰ mm",
    correctionInfo: "ضریب تصحیح بر اساس نسبت L/D",
    cubeConversion: "تبدیل به مقاومت مکعب: استوانه × ۱.۲۵",
  },

  // ========== زبان پشتو ==========
  pus: {
    // header
    appTitle: "د کنکریټ استوانه ازموینه",
    appSubtitle: "د کنکریټ د فشار مقاومت محاسبه د استوانې ازموینې په مرسته",

    // units
    meter: "متر",
    centimeter: "سانتي متر",
    millimeter: "ملی متر",
    inch: "انچ",

    // sections
    specimenDetails: "د نمونې مشخصات",
    testResults: "د ازموینې پایلې",
    calculations: "محاسبې",
    standards: "معیارونه",
    history: "پخوانۍ محاسبې",

    // labels
    cylinderDiameter: "د استوانې قطر",
    cylinderHeight: "د استوانې لوړوالی",
    cylinderId: "د نمونې پېژند",
    crushingLoad: "د ماتیدو بار",
    crushingLoadUnit: "kN",
    age: "د نمونې عمر",
    ageUnit: "ورځې",
    curingMethod: "د ساتنې طریقه",
    specimenType: "د نمونې ډول",
    numberOfSpecimens: "د نمونو شمېر",
    aspectRatio: "د لوړوالي او قطر تناسب",
    correctionFactor: "د اصلاح ضریب",

    // curing methods
    waterCuring: "په اوبو کې ساتنه",
    airCuring: "په هوا کې ساتنه",
    steamCuring: "په بخار کې ساتنه",

    // specimen types
    standardCylinder: "معیاري استوانه",
    core: "مغزه",
    drilledCore: "کیندل شوې مغزه",

    // buttons
    print: "چاپ",
    pdf: "PDF",
    calculate: "محاسبه",
    share: "شریکول",
    save: "ذخیره",
    history: "تاریخچه",

    // results table
    crossSectionArea: "د مقطع ساحه",
    compressiveStrength: "د فشار مقاومت",
    correctedStrength: "اصلاح شوې مقاومت",
    averageStrength: "منځنۍ مقاومت",
    standardDeviation: "معیاري انحراف",
    gradeOfConcrete: "د کنکریټ ګریډ",
    acceptanceCriteria: "د منلو معیار",
    status: "حالت",
    equivalentCubeStrength: "د مکعب معادل مقاومت",

    // grade of concrete
    m15: "M15",
    m20: "M20",
    m25: "M25",
    m30: "M30",
    m35: "M35",
    m40: "M40",

    // status
    accepted: "مقبول",
    rejected: "رد شوی",
    marginal: "سرحدي",

    // units text
    mm: "mm",
    cm: "cm",
    nmm2: "N/mm²",
    mpa: "MPa",
    psi: "psi",
    kN: "kN",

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

    // conversion
    clickToConvert: "د مقاومت د بدلولو لپاره کلیک وکړئ",

    // menu
    quantity: "مقدار",
    rcc: "RCC",
    area: "ساحه",
    volume: "حجم",
    convert: "بدلول",

    // acceptance criteria
    criteriaInfo: "د ASTM C39 / ASTM C42 معیار پر بنسټ",
    individualStrength: "انفرادي مقاومت",
    averageOfTwo: "د دوو نمونو منځنۍ",

    // standard specifications
    standardSpecs: "معیاري مشخصات",
    loadingRate: "د بارولو کچه",
    rateInfo: "معیاري بارولو کچه: ۰.۲ تر ۰.۴ MPa/s",
    endCondition: "د ازموینې پای شرایط",
    endInfo: "د بار چټک کمښت یا څرګند ماتیدل",

    // cylinder specific
    standardCylinderSize: "معیاري استوانه: ۱۵۰ × ۳۰۰ mm",
    correctionInfo: "د اصلاح ضریب د L/D تناسب پر بنسټ",
    cubeConversion: "د مکعب مقاومت ته تبدیل: استوانه × ۱.۲۵",
  },

  // ========== زبان انگلیسی ==========
  eng: {
    // header
    appTitle: "Cylinder Test Calculator",
    appSubtitle: "Calculate concrete compressive strength using cylinder test",

    // units
    meter: "m",
    centimeter: "cm",
    millimeter: "mm",
    inch: "in",

    // sections
    specimenDetails: "Specimen Details",
    testResults: "Test Results",
    calculations: "Calculations",
    standards: "Standards",
    history: "Calculation History",

    // labels
    cylinderDiameter: "Cylinder Diameter",
    cylinderHeight: "Cylinder Height",
    cylinderId: "Specimen ID",
    crushingLoad: "Crushing Load",
    crushingLoadUnit: "kN",
    age: "Age",
    ageUnit: "days",
    curingMethod: "Curing Method",
    specimenType: "Specimen Type",
    numberOfSpecimens: "Number of Specimens",
    aspectRatio: "Height to Diameter Ratio",
    correctionFactor: "Correction Factor",

    // curing methods
    waterCuring: "Water Curing",
    airCuring: "Air Curing",
    steamCuring: "Steam Curing",

    // specimen types
    standardCylinder: "Standard Cylinder",
    core: "Core",
    drilledCore: "Drilled Core",

    // buttons
    print: "Print",
    pdf: "PDF",
    calculate: "Calculate",
    share: "Share",
    save: "Save",
    history: "History",

    // results table
    crossSectionArea: "Cross Section Area",
    compressiveStrength: "Compressive Strength",
    correctedStrength: "Corrected Strength",
    averageStrength: "Average Strength",
    standardDeviation: "Standard Deviation",
    gradeOfConcrete: "Grade of Concrete",
    acceptanceCriteria: "Acceptance Criteria",
    status: "Status",
    equivalentCubeStrength: "Equivalent Cube Strength",

    // grade of concrete
    m15: "M15",
    m20: "M20",
    m25: "M25",
    m30: "M30",
    m35: "M35",
    m40: "M40",

    // status
    accepted: "Accepted",
    rejected: "Rejected",
    marginal: "Marginal",

    // units text
    mm: "mm",
    cm: "cm",
    nmm2: "N/mm²",
    mpa: "MPa",
    psi: "psi",
    kN: "kN",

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

    // conversion
    clickToConvert: "Click to convert strength units",

    // menu
    quantity: "Quantity",
    rcc: "RCC",
    area: "Area",
    volume: "Volume",
    convert: "Convert",

    // acceptance criteria
    criteriaInfo: "Based on ASTM C39 / ASTM C42",
    individualStrength: "Individual Strength",
    averageOfTwo: "Average of Two",

    // standard specifications
    standardSpecs: "Standard Specifications",
    loadingRate: "Loading Rate",
    rateInfo: "Standard loading rate: 0.2 to 0.4 MPa/s",
    endCondition: "End Condition",
    endInfo: "Rapid load drop or well-defined fracture",

    // cylinder specific
    standardCylinderSize: "Standard cylinder: 150 × 300 mm",
    correctionInfo: "Correction factor based on L/D ratio",
    cubeConversion: "Cube strength conversion: cylinder × 1.25",
  },
};

// زبان پیش‌فرض
let currentCylinderTestLanguage = "prs"; // prs, pus, eng

// تابع تغییر زبان
function changeCylinderTestLanguage(lang) {
  if (!cylinderTestLanguages[lang]) {
    console.error("Language not supported:", lang);
    return;
  }

  currentCylinderTestLanguage = lang;
  const trans = cylinderTestLanguages[lang];

  // به‌روزرسانی تمام متن‌های صفحه
  updateCylinderTestTextContent(trans);

  // ذخیره در localStorage
  localStorage.setItem("preferredCylinderTestLanguage", lang);

  // نمایش پیام
  showCylinderTestAlert(trans.success, "success");
}

// تابع به‌روزرسانی متن‌ها
function updateCylinderTestTextContent(trans) {
  // header
  setCylinderTestText("appTitle", trans.appTitle);
  setCylinderTestText("appSubtitle", trans.appSubtitle);

  // menu
  setCylinderTestText("menuQuantity", trans.quantity);
  setCylinderTestText("menuRcc", trans.rcc);
  setCylinderTestText("menuArea", trans.area);
  setCylinderTestText("menuVolume", trans.volume);
  setCylinderTestText("menuConvert", trans.convert);

  // sections
  setCylinderTestText("specimenDetailsTitle", trans.specimenDetails);
  setCylinderTestText("testResultsTitle", trans.testResults);
  setCylinderTestText("calculationsTitle", trans.calculations);
  setCylinderTestText("standardsTitle", trans.standards);

  // labels
  setCylinderTestText("cylinderDiameterLabel", trans.cylinderDiameter);
  setCylinderTestText("cylinderHeightLabel", trans.cylinderHeight);
  setCylinderTestText("cylinderIdLabel", trans.cylinderId);
  setCylinderTestText("crushingLoadLabel", trans.crushingLoad);
  setCylinderTestText("ageLabel", trans.age);
  setCylinderTestText("curingMethodLabel", trans.curingMethod);
  setCylinderTestText("specimenTypeLabel", trans.specimenType);
  setCylinderTestText("numberOfSpecimensLabel", trans.numberOfSpecimens);
  setCylinderTestText("gradeOfConcreteLabel", trans.gradeOfConcrete);
  setCylinderTestText("lengthUnitLabel", trans.lengthUnit || trans.mm);

  // buttons
  setCylinderTestText("printBtn", trans.print);
  setCylinderTestText("pdfBtn", trans.pdf);
  setCylinderTestText("calculateBtn", trans.calculate);
  setCylinderTestText("shareBtn", trans.share);
  setCylinderTestText("saveBtn", trans.save);
  setCylinderTestText("historyBtn", trans.history);

  // results table headers
  setCylinderTestText("materialHeader", trans.material || "Parameter");
  setCylinderTestText("quantityHeader", trans.quantity);
  setCylinderTestText("unitHeader", trans.unit || "Unit");

  // results table rows
  setCylinderTestText("crossSectionAreaText", trans.crossSectionArea);
  setCylinderTestText("compressiveStrengthText", trans.compressiveStrength);
  setCylinderTestText("correctedStrengthText", trans.correctedStrength);
  setCylinderTestText("averageStrengthText", trans.averageStrength);
  setCylinderTestText("standardDeviationText", trans.standardDeviation);
  setCylinderTestText(
    "equivalentCubeStrengthText",
    trans.equivalentCubeStrength,
  );
  setCylinderTestText("acceptanceCriteriaText", trans.acceptanceCriteria);
  setCylinderTestText("statusText", trans.status);

  // standards info
  setCylinderTestText("criteriaInfo", trans.criteriaInfo);
  setCylinderTestText("individualStrengthText", trans.individualStrength);
  setCylinderTestText("averageOfTwoText", trans.averageOfTwo);
  setCylinderTestText("loadingRateText", trans.loadingRate);
  setCylinderTestText("rateInfo", trans.rateInfo);
  setCylinderTestText("endConditionText", trans.endCondition);
  setCylinderTestText("endInfo", trans.endInfo);

  // cylinder specific info
  setCylinderTestText("standardCylinderSize", trans.standardCylinderSize);
  setCylinderTestText("correctionInfo", trans.correctionInfo);
  setCylinderTestText("cubeConversion", trans.cubeConversion);

  // footer
  setCylinderTestText("speedText", trans.speed);
  setCylinderTestText("batteryText", trans.battery);

  // conversion
  setCylinderTestText("clickToConvert", trans.clickToConvert);

  // curing method options
  const curingSelect = document.getElementById("curingMethod");
  if (curingSelect) {
    const options = curingSelect.options;
    if (options.length >= 3) {
      options[0].text = trans.waterCuring;
      options[1].text = trans.airCuring;
      options[2].text = trans.steamCuring;
    }
  }

  // specimen type options
  const specimenSelect = document.getElementById("specimenType");
  if (specimenSelect) {
    const options = specimenSelect.options;
    if (options.length >= 3) {
      options[0].text = trans.standardCylinder;
      options[1].text = trans.core;
      options[2].text = trans.drilledCore;
    }
  }

  // grade options
  const gradeSelect = document.getElementById("targetGrade");
  if (gradeSelect) {
    const options = gradeSelect.options;
    if (options.length >= 6) {
      options[0].text = trans.m15;
      options[1].text = trans.m20;
      options[2].text = trans.m25;
      options[3].text = trans.m30;
      options[4].text = trans.m35;
      options[5].text = trans.m40;
    }
  }
}

// تابع کمکی برای تنظیم متن
function setCylinderTestText(elementId, text) {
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
        element.textContent = text;
      }
    } else {
      element.textContent = text;
    }
  }
}

// بارگذاری زبان ذخیره شده
function loadCylinderTestSavedLanguage() {
  const savedLang = localStorage.getItem("preferredCylinderTestLanguage");
  if (savedLang && cylinderTestLanguages[savedLang]) {
    changeCylinderTestLanguage(savedLang);

    // تنظیم select
    const langSelect = document.getElementById("cylinderTestLanguageSelect");
    if (langSelect) {
      langSelect.value = savedLang;
    }
  }
}

// اجرا بعد از بارگذاری صفحه
document.addEventListener("DOMContentLoaded", function () {
  loadCylinderTestSavedLanguage();
});
