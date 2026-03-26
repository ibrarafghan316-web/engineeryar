// فایل زبان‌های چندگانه برای آزمایش مکعب کانکریت (Cube Test)
const cubeTestLanguages = {
  // ========== زبان دری (افغانستان) ==========
  prs: {
    // header
    appTitle: "آزمایش مکعب کانکریت",
    appSubtitle: "محاسبۀ مقاومت فشاری کانکریت با استفاده از آزمایش مکعب",

    // units
    meter: "متر",
    centimeter: "سانتیمتر",
    millimeter: "ملی‌متر",

    // sections
    specimenDetails: "مشخصات نمونه",
    testResults: "نتایج آزمایش",
    calculations: "محاسبات",
    standards: "استانداردها",
    history: "تاریخچه محاسبات",

    // labels
    cubeSize: "اندازه مکعب",
    cubeId: "شناسه نمونه",
    crushingLoad: "بار گسیختگی",
    crushingLoadUnit: "kN",
    age: "سن نمونه",
    ageUnit: "روز",
    curingMethod: "روش عمل‌آوری",
    specimenType: "نوع نمونه",
    numberOfSpecimens: "تعداد نمونه‌ها",

    // curing methods
    waterCuring: "عمل‌آوری در آب",
    airCuring: "عمل‌آوری در هوا",
    steamCuring: "عمل‌آوری با بخار",

    // specimen types
    standardCube: "مکعب استاندارد",
    cylinder: "استوانه",
    core: "مغزه",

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
    averageStrength: "مقاومت متوسط",
    standardDeviation: "انحراف معیار",
    gradeOfConcrete: "گریڈ کانکریت",
    acceptanceCriteria: "معیار پذیرش",
    status: "وضعیت",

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
    criteriaInfo: "بر اساس استاندارد ASTM C39 / BS 1881",
    individualStrength: "مقاومت تکی",
    averageOfThree: "میانگین سه نمونه",

    // standard specifications
    standardSpecs: "مشخصات استاندارد",
    loadingRate: "نرخ بارگذاری",
    rateInfo: "نرخ بارگذاری استاندارد: ۰.۲ تا ۰.۴ MPa/s",
    endCondition: "شرایط پایان آزمایش",
    endInfo: "کاهش سریع بار یا گسیختگی مشخص",
  },

  // ========== زبان پشتو ==========
  pus: {
    // header
    appTitle: "د کنکریټ مکعب ازموینه",
    appSubtitle: "د کنکریټ د فشار مقاومت محاسبه د مکعب ازموینې په مرسته",

    // units
    meter: "متر",
    centimeter: "سانتي متر",
    millimeter: "ملی متر",

    // sections
    specimenDetails: "د نمونې مشخصات",
    testResults: "د ازموینې پایلې",
    calculations: "محاسبې",
    standards: "معیارونه",
    history: "پخوانۍ محاسبې",

    // labels
    cubeSize: "د مکعب اندازه",
    cubeId: "د نمونې پېژند",
    crushingLoad: "د ماتیدو بار",
    crushingLoadUnit: "kN",
    age: "د نمونې عمر",
    ageUnit: "ورځې",
    curingMethod: "د ساتنې طریقه",
    specimenType: "د نمونې ډول",
    numberOfSpecimens: "د نمونو شمېر",

    // curing methods
    waterCuring: "په اوبو کې ساتنه",
    airCuring: "په هوا کې ساتنه",
    steamCuring: "په بخار کې ساتنه",

    // specimen types
    standardCube: "معیاري مکعب",
    cylinder: "استوانه",
    core: "مغزه",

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
    averageStrength: "منځنۍ مقاومت",
    standardDeviation: "معیاري انحراف",
    gradeOfConcrete: "د کنکریټ ګریډ",
    acceptanceCriteria: "د منلو معیار",
    status: "حالت",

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
    criteriaInfo: "د ASTM C39 / BS 1881 معیار پر بنسټ",
    individualStrength: "انفرادي مقاومت",
    averageOfThree: "د درې نمونو منځنۍ",

    // standard specifications
    standardSpecs: "معیاري مشخصات",
    loadingRate: "د بارولو کچه",
    rateInfo: "معیاري بارولو کچه: ۰.۲ تر ۰.۴ MPa/s",
    endCondition: "د ازموینې پای شرایط",
    endInfo: "د بار چټک کمښت یا څرګند ماتیدل",
  },

  // ========== زبان انگلیسی ==========
  eng: {
    // header
    appTitle: "Cube Test Calculator",
    appSubtitle: "Calculate concrete compressive strength using cube test",

    // units
    meter: "m",
    centimeter: "cm",
    millimeter: "mm",

    // sections
    specimenDetails: "Specimen Details",
    testResults: "Test Results",
    calculations: "Calculations",
    standards: "Standards",
    history: "Calculation History",

    // labels
    cubeSize: "Cube Size",
    cubeId: "Specimen ID",
    crushingLoad: "Crushing Load",
    crushingLoadUnit: "kN",
    age: "Age",
    ageUnit: "days",
    curingMethod: "Curing Method",
    specimenType: "Specimen Type",
    numberOfSpecimens: "Number of Specimens",

    // curing methods
    waterCuring: "Water Curing",
    airCuring: "Air Curing",
    steamCuring: "Steam Curing",

    // specimen types
    standardCube: "Standard Cube",
    cylinder: "Cylinder",
    core: "Core",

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
    averageStrength: "Average Strength",
    standardDeviation: "Standard Deviation",
    gradeOfConcrete: "Grade of Concrete",
    acceptanceCriteria: "Acceptance Criteria",
    status: "Status",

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
    criteriaInfo: "Based on ASTM C39 / BS 1881",
    individualStrength: "Individual Strength",
    averageOfThree: "Average of Three",

    // standard specifications
    standardSpecs: "Standard Specifications",
    loadingRate: "Loading Rate",
    rateInfo: "Standard loading rate: 0.2 to 0.4 MPa/s",
    endCondition: "End Condition",
    endInfo: "Rapid load drop or well-defined fracture",
  },
};

// زبان پیش‌فرض
let currentCubeTestLanguage = "prs"; // prs, pus, eng

// تابع تغییر زبان
function changeCubeTestLanguage(lang) {
  if (!cubeTestLanguages[lang]) {
    console.error("Language not supported:", lang);
    return;
  }

  currentCubeTestLanguage = lang;
  const trans = cubeTestLanguages[lang];

  // به‌روزرسانی تمام متن‌های صفحه
  updateCubeTestTextContent(trans);

  // ذخیره در localStorage
  localStorage.setItem("preferredCubeTestLanguage", lang);

  // نمایش پیام
  showCubeTestAlert(trans.success, "success");
}

// تابع به‌روزرسانی متن‌ها
function updateCubeTestTextContent(trans) {
  // header
  setCubeTestText("appTitle", trans.appTitle);
  setCubeTestText("appSubtitle", trans.appSubtitle);

  // menu
  setCubeTestText("menuQuantity", trans.quantity);
  setCubeTestText("menuRcc", trans.rcc);
  setCubeTestText("menuArea", trans.area);
  setCubeTestText("menuVolume", trans.volume);
  setCubeTestText("menuConvert", trans.convert);

  // sections
  setCubeTestText("specimenDetailsTitle", trans.specimenDetails);
  setCubeTestText("testResultsTitle", trans.testResults);
  setCubeTestText("calculationsTitle", trans.calculations);
  setCubeTestText("standardsTitle", trans.standards);

  // labels
  setCubeTestText("cubeSizeLabel", trans.cubeSize);
  setCubeTestText("cubeIdLabel", trans.cubeId);
  setCubeTestText("crushingLoadLabel", trans.crushingLoad);
  setCubeTestText("ageLabel", trans.age);
  setCubeTestText("curingMethodLabel", trans.curingMethod);
  setCubeTestText("specimenTypeLabel", trans.specimenType);
  setCubeTestText("numberOfSpecimensLabel", trans.numberOfSpecimens);
  setCubeTestText("gradeOfConcreteLabel", trans.gradeOfConcrete);
  setCubeTestText("lengthUnitLabel", trans.lengthUnit || trans.mm);

  // buttons
  setCubeTestText("printBtn", trans.print);
  setCubeTestText("pdfBtn", trans.pdf);
  setCubeTestText("calculateBtn", trans.calculate);
  setCubeTestText("shareBtn", trans.share);
  setCubeTestText("saveBtn", trans.save);
  setCubeTestText("historyBtn", trans.history);

  // results table headers
  setCubeTestText("materialHeader", trans.material || "Parameter");
  setCubeTestText("quantityHeader", trans.quantity);
  setCubeTestText("unitHeader", trans.unit || "Unit");

  // results table rows
  setCubeTestText("crossSectionAreaText", trans.crossSectionArea);
  setCubeTestText("compressiveStrengthText", trans.compressiveStrength);
  setCubeTestText("averageStrengthText", trans.averageStrength);
  setCubeTestText("standardDeviationText", trans.standardDeviation);
  setCubeTestText("acceptanceCriteriaText", trans.acceptanceCriteria);
  setCubeTestText("statusText", trans.status);

  // standards info
  setCubeTestText("criteriaInfo", trans.criteriaInfo);
  setCubeTestText("individualStrengthText", trans.individualStrength);
  setCubeTestText("averageOfThreeText", trans.averageOfThree);
  setCubeTestText("loadingRateText", trans.loadingRate);
  setCubeTestText("rateInfo", trans.rateInfo);
  setCubeTestText("endConditionText", trans.endCondition);
  setCubeTestText("endInfo", trans.endInfo);

  // footer
  setCubeTestText("speedText", trans.speed);
  setCubeTestText("batteryText", trans.battery);

  // conversion
  setCubeTestText("clickToConvert", trans.clickToConvert);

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
      options[0].text = trans.standardCube;
      options[1].text = trans.cylinder;
      options[2].text = trans.core;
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
function setCubeTestText(elementId, text) {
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
function loadCubeTestSavedLanguage() {
  const savedLang = localStorage.getItem("preferredCubeTestLanguage");
  if (savedLang && cubeTestLanguages[savedLang]) {
    changeCubeTestLanguage(savedLang);

    // تنظیم select
    const langSelect = document.getElementById("cubeTestLanguageSelect");
    if (langSelect) {
      langSelect.value = savedLang;
    }
  }
}

// اجرا بعد از بارگذاری صفحه
document.addEventListener("DOMContentLoaded", function () {
  loadCubeTestSavedLanguage();
});
