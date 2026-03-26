// ========== متغیرهای سراسری ==========
let currentRcc12barbeamD2Currency = "AFN";
let rcc12barbeamD2ExchangeRate = 85;
let rcc12barbeamD2Chart = null;
let rcc12barbeamD2LastResults = null;

// پریست‌هایگرید کانکریت
const rcc12barbeamD2GradePresets = {
  m15: { cement: 1, sand: 2, aggregate: 4, name: "M15" },
  m20: { cement: 1, sand: 1.5, aggregate: 3, name: "M20" },
  m25: { cement: 1, sand: 1, aggregate: 2, name: "M25" },
  m30: { cement: 1, sand: 0.75, aggregate: 1.5, name: "M30" },
};

// نرخ‌های تبدیل حجم
const rcc12barbeamD2VolumeConversions = {
  m3: { factor: 1, name: { prs: "m³", pus: "m³", eng: "m³" } },
  ft3: { factor: 35.315, name: { prs: "ft³", pus: "ft³", eng: "ft³" } },
  yd3: { factor: 1.308, name: { prs: "yd³", pus: "yd³", eng: "yd³" } },
  brass: { factor: 0.1, name: { prs: "brass", pus: "brass", eng: "brass" } },
};

// نرخ‌های تبدیل وزن
const rcc12barbeamD2WeightConversions = {
  kg: { factor: 1, name: { prs: "kg", pus: "kg", eng: "kg" } },
  lb: { factor: 2.20462, name: { prs: "lb", pus: "lb", eng: "lb" } },
  tonne: { factor: 0.001, name: { prs: "تن", pus: "ټنه", eng: "tonne" } },
  usTon: {
    factor: 0.00110231,
    name: { prs: "تن امریکایی", pus: "امریکايي ټنه", eng: "US ton" },
  },
};

// چگالی مواد (kg/m³)
const rcc12barbeamD2Densities = {
  cement: 1440,
  sand: 1600,
  aggregate: 1550,
  concrete: 2400,
  steel: 7850,
  admixture: 1100,
};

// چگالی فولاد بر حسب kg/mm²/m
const steelDensityKgPerMm2PerM = 0.006165; // (π/4 * 7850 * 10^-6)

// ========== توابع کمکی ==========

// نمایش زمان فعلی
function updateRcc12barbeamD2Time() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const ampm =
    hours >= 12
      ? currentRcc12barbeamD2Language === "eng"
        ? "PM"
        : currentRcc12barbeamD2Language === "pus"
          ? "غ.م"
          : "ب.ظ"
      : currentRcc12barbeamD2Language === "eng"
        ? "AM"
        : currentRcc12barbeamD2Language === "pus"
          ? "غ.و"
          : "ق.ظ";
  const hour12 = hours % 12 || 12;
  const timeString = `${hour12}:${minutes.toString().padStart(2, "0")} ${ampm}`;
  const timeElement = document.getElementById("currentTime");
  if (timeElement) timeElement.textContent = timeString;
}

// نمایش هشدار
function showRcc12barbeamD2Alert(message, type = "info", duration = 3000) {
  const oldAlert = document.querySelector(".alert");
  if (oldAlert) oldAlert.remove();

  const alert = document.createElement("div");
  alert.className = `alert alert-${type} alert-dismissible fade show`;
  alert.role = "alert";
  alert.innerHTML = `
        ${message}
        <button type="button" class="btn-close" onclick="this.parentElement.remove()"></button>
    `;

  document.body.appendChild(alert);

  setTimeout(() => {
    if (alert.parentElement) alert.remove();
  }, duration);
}

// فرمت قیمت
function formatRcc12barbeamD2Currency(amount) {
  if (amount === undefined || amount === null) return "-";
  if (currentRcc12barbeamD2Currency === "AFN") {
    return amount.toFixed(2) + " ؋";
  } else {
    return "$" + amount.toFixed(2);
  }
}

// ========== توابع اصلی ==========

// تغییر نوع واحد پول
function changeRcc12barbeamD2CurrencyType(type) {
  currentRcc12barbeamD2Currency = type;

  // به‌روزرسانی نمادها
  document
    .querySelectorAll(".currency-symbol, .currency-unit")
    .forEach((el) => {
      el.textContent = currentRcc12barbeamD2Currency === "AFN" ? "؋" : "$";
    });

  if (rcc12barbeamD2LastResults) {
    calculateRcc12barbeamD2();
  }

  // ذخیره در localStorage
  localStorage.setItem("preferredRcc12barbeamD2Currency", type);
}

// حالت تاریک
function toggleRcc12barbeamD2DarkMode() {
  document.body.classList.toggle("dark-mode");
  const icon = document.querySelector("#darkModeToggle i");
  if (icon) {
    if (document.body.classList.contains("dark-mode")) {
      icon.className = "fas fa-sun";
    } else {
      icon.className = "fas fa-moon";
    }
  }

  // به‌روزرسانی نمودار
  if (rcc12barbeamD2Chart) {
    const textColor = document.body.classList.contains("dark-mode")
      ? "#fff"
      : "#333";
    rcc12barbeamD2Chart.options.plugins.legend.labels.color = textColor;
    rcc12barbeamD2Chart.options.plugins.title.color = textColor;
    rcc12barbeamD2Chart.update();
  }
}

// تغییر نرخ ارز
function updateRcc12barbeamD2ExchangeRate() {
  const rateInput = document.getElementById("exchangeRate");
  if (rateInput) {
    rcc12barbeamD2ExchangeRate = parseFloat(rateInput.value) || 85;
    if (rcc12barbeamD2LastResults) {
      calculateRcc12barbeamD2();
    }
  }
}

// تغییر واحد طول
function changeRcc12barbeamD2LengthUnit() {
  const unit = document.getElementById("lengthUnit");
  if (!unit) return;

  const unitValue = unit.value;
  const unitElements = document.querySelectorAll(".unit-length");

  // تغییر متن واحد
  let unitText = "m";
  if (unitValue === "cm") unitText = "cm";
  else if (unitValue === "mm") unitText = "mm";
  else if (unitValue === "ft") unitText = "ft";

  unitElements.forEach((el) => (el.textContent = unitText));
}

// بارگذاری پریستگرید
function loadRcc12barbeamD2GradePreset() {
  const grade = document.getElementById("concreteGrade").value;

  if (grade === "custom") return;

  const preset = rcc12barbeamD2GradePresets[grade];
  if (!preset) return;

  document.getElementById("cementRatio").value = preset.cement;
  document.getElementById("sandRatio").value = preset.sand;
  document.getElementById("aggregateRatio").value = preset.aggregate;

  showRcc12barbeamD2Alert(
    rcc12barbeamD2Languages[currentRcc12barbeamD2Language].success,
    "success",
  );
}

// به‌روزرسانی توزیع سیخها بر اساس چیدمان
function updateBarDistribution() {
  const arrangement = document.getElementById("barArrangement").value;
  const d1Dist = document.getElementById("d1Distribution");
  const d2Dist = document.getElementById("d2Distribution");

  if (arrangement === "sixBottomSixTop") {
    d1Dist.textContent = "۶ عدد (پایین)";
    d2Dist.textContent = "۶ عدد (بالا)";
  } else if (arrangement === "sevenBottomFiveTop") {
    d1Dist.textContent = "۷ عدد (پایین)";
    d2Dist.textContent = "۵ عدد (بالا)";
  } else if (arrangement === "fiveBottomSevenTop") {
    d1Dist.textContent = "۵ عدد (پایین)";
    d2Dist.textContent = "۷ عدد (بالا)";
  } else if (arrangement === "eightBottomFourTop") {
    d1Dist.textContent = "۸ عدد (پایین)";
    d2Dist.textContent = "۴ عدد (بالا)";
  } else if (arrangement === "fourBottomEightTop") {
    d1Dist.textContent = "۴ عدد (پایین)";
    d2Dist.textContent = "۸ عدد (بالا)";
  } else if (arrangement === "nineBottomThreeTop") {
    d1Dist.textContent = "۹ عدد (پایین)";
    d2Dist.textContent = "۳ عدد (بالا)";
  } else if (arrangement === "threeBottomNineTop") {
    d1Dist.textContent = "۳ عدد (پایین)";
    d2Dist.textContent = "۹ عدد (بالا)";
  } else if (arrangement === "tenBottomTwoTop") {
    d1Dist.textContent = "۱۰ عدد (پایین)";
    d2Dist.textContent = "۲ عدد (بالا)";
  } else if (arrangement === "twoBottomTenTop") {
    d1Dist.textContent = "۲ عدد (پایین)";
    d2Dist.textContent = "۱۰ عدد (بالا)";
  }
}

// ========== تابع اصلی محاسبه ==========

function calculateRcc12barbeamD2() {
  console.log("محاسبه بیم ۱۲ سیخ با دو قطر شروع شد...");

  // گرفتن مقادیر
  let beamWidth = parseFloat(document.getElementById("beamWidth")?.value) || 0;
  let beamHeight =
    parseFloat(document.getElementById("beamHeight")?.value) || 0;
  let beamLength =
    parseFloat(document.getElementById("beamLength")?.value) || 0;
  let concreteCover =
    parseFloat(document.getElementById("concreteCover")?.value) || 25;

  const cementRatio =
    parseFloat(document.getElementById("cementRatio")?.value) || 0;
  const sandRatio =
    parseFloat(document.getElementById("sandRatio")?.value) || 0;
  const aggregateRatio =
    parseFloat(document.getElementById("aggregateRatio")?.value) || 0;

  const quantity = parseFloat(document.getElementById("quantity")?.value) || 1;
  const dryVolumeFactor =
    parseFloat(document.getElementById("dryVolume")?.value) || 1.55;
  const cementBagWeight =
    parseFloat(document.getElementById("cementBagWeight")?.value) || 50;
  const waterCementRatio =
    parseFloat(document.getElementById("waterCementRatio")?.value) || 0.55;
  const admixturePercent =
    parseFloat(document.getElementById("admixturePercent")?.value) || 0.01;

  const mainBarDia1 =
    parseFloat(document.getElementById("mainBarDia1")?.value) || 25;
  const mainBarDia2 =
    parseFloat(document.getElementById("mainBarDia2")?.value) || 20;
  const stirrupDia =
    parseFloat(document.getElementById("stirrupDia")?.value) || 12.7;
  const stirrupSpacing =
    parseFloat(document.getElementById("stirrupSpacing")?.value) || 150;
  const overlap = parseFloat(document.getElementById("overlap")?.value) || 0;

  const barArrangement =
    document.getElementById("barArrangement")?.value || "sixBottomSixTop";
  const beamType =
    document.getElementById("beamType")?.value || "simplySupported";

  const cementBagRate =
    parseFloat(document.getElementById("cementBagRate")?.value) || 0;
  const sandRate = parseFloat(document.getElementById("sandRate")?.value) || 0;
  const aggregateRate =
    parseFloat(document.getElementById("aggregateRate")?.value) || 0;
  const concreteRate =
    parseFloat(document.getElementById("concreteRate")?.value) || 0;
  const steelRate =
    parseFloat(document.getElementById("steelRate")?.value) || 0;
  const formworkRate =
    parseFloat(document.getElementById("formworkRate")?.value) || 0;

  // تبدیل واحد طول به متر
  const unit = document.getElementById("lengthUnit")?.value || "m";
  let lengthFactor = 1;

  if (unit === "cm") {
    lengthFactor = 0.01;
  } else if (unit === "mm") {
    lengthFactor = 0.001;
  } else if (unit === "ft") {
    lengthFactor = 1 / 3.28084;
  }

  beamWidth = beamWidth * lengthFactor;
  beamHeight = beamHeight * lengthFactor;
  beamLength = beamLength * lengthFactor;
  concreteCover = concreteCover / 1000; // mm به m

  // اعتبارسنجی
  if (beamWidth <= 0 || beamHeight <= 0 || beamLength <= 0) {
    showRcc12barbeamD2Alert(
      rcc12barbeamD2Languages[currentRcc12barbeamD2Language].error,
      "error",
    );
    return;
  }

  if (cementRatio <= 0 || sandRatio <= 0 || aggregateRatio <= 0) {
    showRcc12barbeamD2Alert(
      rcc12barbeamD2Languages[currentRcc12barbeamD2Language].error,
      "error",
    );
    return;
  }

  // محاسبه حجم کانکریت
  const beamVolume = beamWidth * beamHeight * beamLength * quantity;

  // حجم خشک
  const dryVolume = beamVolume * dryVolumeFactor;

  // مجموع نسبت‌ها
  const totalRatio = cementRatio + sandRatio + aggregateRatio;

  // حجم مواد
  const cementVolume = (cementRatio / totalRatio) * dryVolume;
  const sandVolume = (sandRatio / totalRatio) * dryVolume;
  const aggregateVolume = (aggregateRatio / totalRatio) * dryVolume;

  // وزن مواد
  const cementWeight = cementVolume * rcc12barbeamD2Densities.cement;
  const sandWeight = sandVolume * rcc12barbeamD2Densities.sand;
  const aggregateWeight = aggregateVolume * rcc12barbeamD2Densities.aggregate;
  const concreteWeight = beamVolume * rcc12barbeamD2Densities.concrete;

  // تعداد بوری‌های سیمنت
  const cementBags = cementWeight / cementBagWeight;

  // مقدار آب
  const waterVolume = (cementWeight * waterCementRatio) / 1000;
  const waterWeight = waterVolume * 1000;

  // مقدارadmixture
  const admixtureWeight = (cementWeight * admixturePercent) / 100;
  const admixtureVolume = admixtureWeight / rcc12barbeamD2Densities.admixture;

  // فارم ورک (برای بیم، سه طرف قالب بندی می‌شود)
  const formworkArea = (beamWidth + 2 * beamHeight) * beamLength * quantity;

  // ========== محاسبات فولاد با دو قطر ==========

  // ابعاد داخلی بیم (بعد از کسر پوشش کانکریت)
  const coreWidth = beamWidth - 2 * concreteCover;
  const coreHeight = beamHeight - 2 * concreteCover;

  // تعیین تعداد سیخها بر اساس چیدمان
  let mainBar1Nos = 0; // تعداد سیخ با قطر d1
  let mainBar2Nos = 0; // تعداد سیخ با قطر d2

  if (barArrangement === "sixBottomSixTop") {
    mainBar1Nos = 6; // 6 عدد پایین با قطر d1
    mainBar2Nos = 6; // 6 عدد بالا با قطر d2
  } else if (barArrangement === "sevenBottomFiveTop") {
    mainBar1Nos = 7; // 7 عدد پایین با قطر d1
    mainBar2Nos = 5; // 5 عدد بالا با قطر d2
  } else if (barArrangement === "fiveBottomSevenTop") {
    mainBar1Nos = 5; // 5 عدد پایین با قطر d1
    mainBar2Nos = 7; // 7 عدد بالا با قطر d2
  } else if (barArrangement === "eightBottomFourTop") {
    mainBar1Nos = 8; // 8 عدد پایین با قطر d1
    mainBar2Nos = 4; // 4 عدد بالا با قطر d2
  } else if (barArrangement === "fourBottomEightTop") {
    mainBar1Nos = 4; // 4 عدد پایین با قطر d1
    mainBar2Nos = 8; // 8 عدد بالا با قطر d2
  } else if (barArrangement === "nineBottomThreeTop") {
    mainBar1Nos = 9; // 9 عدد پایین با قطر d1
    mainBar2Nos = 3; // 3 عدد بالا با قطر d2
  } else if (barArrangement === "threeBottomNineTop") {
    mainBar1Nos = 3; // 3 عدد پایین با قطر d1
    mainBar2Nos = 9; // 9 عدد بالا با قطر d2
  } else if (barArrangement === "tenBottomTwoTop") {
    mainBar1Nos = 10; // 10 عدد پایین با قطر d1
    mainBar2Nos = 2; // 2 عدد بالا با قطر d2
  } else if (barArrangement === "twoBottomTenTop") {
    mainBar1Nos = 2; // 2 عدد پایین با قطر d1
    mainBar2Nos = 10; // 10 عدد بالا با قطر d2
  }

  // طول برش سیخ (با احتساب هم‌پوشانی)
  const mainBarCutLength = (beamLength + overlap / 1000) * quantity;

  // وزن سیخها
  const mainBar1Weight =
    mainBarCutLength *
    mainBar1Nos *
    steelDensityKgPerMm2PerM *
    Math.pow(mainBarDia1, 2);
  const mainBar2Weight =
    mainBarCutLength *
    mainBar2Nos *
    steelDensityKgPerMm2PerM *
    Math.pow(mainBarDia2, 2);

  // محاسبه طول خاموت
  // طول یک خاموت = 2*(a + b) + 2*hook (تقریبی 24*d)
  const stirrupPerimeter = 2 * (coreWidth + coreHeight);
  const hookLength = (24 * stirrupDia) / 1000; // طول قلاب بر حسب متر
  const stirrupLengthPerPiece = stirrupPerimeter + 2 * hookLength;

  // تعداد خاموت
  const stirrupNos = Math.ceil(beamLength / (stirrupSpacing / 1000)) + 1;
  const totalStirrupNos = stirrupNos * quantity;

  // طول برش خاموت
  const stirrupCutLength = stirrupLengthPerPiece * totalStirrupNos;

  // وزن خاموت
  const stirrupWeight =
    stirrupCutLength * steelDensityKgPerMm2PerM * Math.pow(stirrupDia, 2);

  // وزن کل فولاد
  const totalSteelWeight = mainBar1Weight + mainBar2Weight + stirrupWeight;

  // حجم فولاد
  const steelVolume = totalSteelWeight / rcc12barbeamD2Densities.steel;

  // ========== محاسبات قیمت ==========

  let cementCost,
    sandCost,
    aggregateCost,
    concreteCost,
    steelCost,
    formworkCost,
    totalCost;

  if (currentRcc12barbeamD2Currency === "AFN") {
    cementCost = cementBags * cementBagRate;
    sandCost = sandVolume * sandRate;
    aggregateCost = aggregateVolume * aggregateRate;
    concreteCost = beamVolume * concreteRate;
    steelCost = totalSteelWeight * steelRate;
    formworkCost = formworkArea * formworkRate;
  } else {
    cementCost = (cementBags * cementBagRate) / rcc12barbeamD2ExchangeRate;
    sandCost = (sandVolume * sandRate) / rcc12barbeamD2ExchangeRate;
    aggregateCost =
      (aggregateVolume * aggregateRate) / rcc12barbeamD2ExchangeRate;
    concreteCost = (beamVolume * concreteRate) / rcc12barbeamD2ExchangeRate;
    steelCost = (totalSteelWeight * steelRate) / rcc12barbeamD2ExchangeRate;
    formworkCost = (formworkArea * formworkRate) / rcc12barbeamD2ExchangeRate;
  }

  const materialsCost =
    cementCost + sandCost + aggregateCost + steelCost + formworkCost;
  const perM3Cost = beamVolume > 0 ? materialsCost / beamVolume : 0;
  totalCost = materialsCost;

  // ذخیره نتایج
  rcc12barbeamD2LastResults = {
    beamVolume,
    dryVolume,
    cementVolume,
    sandVolume,
    aggregateVolume,
    cementBags,
    waterVolume,
    formworkArea,
    concreteWeight,
    cementWeight,
    sandWeight,
    aggregateWeight,
    admixtureWeight,
    steelVolume,
    mainBar1CutLength: mainBarCutLength,
    mainBar2CutLength: mainBarCutLength,
    mainBar1Nos,
    mainBar2Nos,
    mainBar1Weight,
    mainBar2Weight,
    stirrupCutLength,
    stirrupNos: totalStirrupNos,
    stirrupWeight,
    totalSteelWeight,
    concreteCost,
    cementCost,
    sandCost,
    aggregateCost,
    steelCost,
    formworkCost,
    perM3Cost,
    totalCost,
    totalSteelCost: steelCost,
    mainBarDia1,
    mainBarDia2,
    beamType,
  };

  console.log("نتایج بیم ۱۲ سیخ با دو قطر:", rcc12barbeamD2LastResults);

  // به‌روزرسانی جداول
  updateRcc12barbeamD2ResultsTables(rcc12barbeamD2LastResults);

  // به‌روزرسانی نمودار
  setTimeout(
    () =>
      updateRcc12barbeamD2Chart(
        cementCost,
        sandCost,
        aggregateCost,
        steelCost,
        formworkCost,
      ),
    100,
  );

  showRcc12barbeamD2Alert(
    rcc12barbeamD2Languages[currentRcc12barbeamD2Language].success,
    "success",
  );
}

// ========== به‌روزرسانی جداول ==========

function updateRcc12barbeamD2ResultsTables(results) {
  if (!results) return;

  // جدول فولاد
  document.getElementById("steelVolume").textContent =
    results.steelVolume.toFixed(3);
  document.getElementById("mainBar1CutLength").textContent =
    results.mainBar1CutLength.toFixed(2);
  document.getElementById("mainBar2CutLength").textContent =
    results.mainBar2CutLength.toFixed(2);
  document.getElementById("mainBar1Nos").textContent = results.mainBar1Nos;
  document.getElementById("mainBar2Nos").textContent = results.mainBar2Nos;
  document.getElementById("mainBar1Weight").textContent =
    results.mainBar1Weight.toFixed(0);
  document.getElementById("mainBar2Weight").textContent =
    results.mainBar2Weight.toFixed(0);
  document.getElementById("stirrupCutLength").textContent =
    results.stirrupCutLength.toFixed(2);
  document.getElementById("stirrupNos").textContent = results.stirrupNos;
  document.getElementById("stirrupWeight").textContent =
    results.stirrupWeight.toFixed(0);
  document.getElementById("totalSteelWeight").textContent =
    results.totalSteelWeight.toFixed(0);
  document.getElementById("totalSteelCost").textContent =
    formatRcc12barbeamD2Currency(results.totalSteelCost);

  // جدول حجم
  document.getElementById("volume").textContent = results.beamVolume.toFixed(3);
  document.getElementById("dryVolumeResult").textContent =
    results.dryVolume.toFixed(3);
  document.getElementById("cementVolume").textContent =
    results.cementVolume.toFixed(3);
  document.getElementById("sandVolume").textContent =
    results.sandVolume.toFixed(3);
  document.getElementById("aggregateVolume").textContent =
    results.aggregateVolume.toFixed(3);
  document.getElementById("formwork").textContent =
    results.formworkArea.toFixed(2);
  document.getElementById("cementBags").textContent =
    results.cementBags.toFixed(1);
  document.getElementById("water").textContent = results.waterVolume.toFixed(3);

  // جدول وزن
  document.getElementById("concreteWeight").textContent =
    results.concreteWeight.toFixed(0);
  document.getElementById("cementWeight").textContent =
    results.cementWeight.toFixed(0);
  document.getElementById("sandWeight").textContent =
    results.sandWeight.toFixed(0);
  document.getElementById("aggregateWeight").textContent =
    results.aggregateWeight.toFixed(0);
  document.getElementById("steelWeight").textContent =
    results.totalSteelWeight.toFixed(0);
  document.getElementById("admixtureWeight").textContent =
    results.admixtureWeight.toFixed(2);

  // جدول قیمت
  document.getElementById("concreteCost").textContent =
    formatRcc12barbeamD2Currency(results.concreteCost);
  document.getElementById("cementCost").textContent =
    formatRcc12barbeamD2Currency(results.cementCost);
  document.getElementById("sandCost").textContent =
    formatRcc12barbeamD2Currency(results.sandCost);
  document.getElementById("aggregateCost").textContent =
    formatRcc12barbeamD2Currency(results.aggregateCost);
  document.getElementById("steelCost").textContent =
    formatRcc12barbeamD2Currency(results.steelCost);
  document.getElementById("formworkCost").textContent =
    formatRcc12barbeamD2Currency(results.formworkCost);
  document.getElementById("perM3Cost").textContent =
    formatRcc12barbeamD2Currency(results.perM3Cost);
  document.getElementById("totalCost").textContent =
    formatRcc12barbeamD2Currency(results.totalCost);
}

// ========== نمودار ==========

function updateRcc12barbeamD2Chart(
  cementCost,
  sandCost,
  aggregateCost,
  steelCost,
  formworkCost,
) {
  const canvas = document.getElementById("rcc12barbeamD2CostChart");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  if (rcc12barbeamD2Chart) {
    rcc12barbeamD2Chart.destroy();
  }

  // اگر همه صفر باشند
  let cCost = cementCost,
    sCost = sandCost,
    aCost = aggregateCost,
    stCost = steelCost,
    fCost = formworkCost;
  if (
    cementCost === 0 &&
    sandCost === 0 &&
    aggregateCost === 0 &&
    steelCost === 0 &&
    formworkCost === 0
  ) {
    cCost = 1;
    sCost = 1;
    aCost = 1;
    stCost = 1;
    fCost = 1;
  }

  const trans = rcc12barbeamD2Languages[currentRcc12barbeamD2Language];

  rcc12barbeamD2Chart = new Chart(ctx, {
    type: "pie",
    data: {
      labels: [
        trans.cement,
        trans.sand,
        trans.aggregate,
        trans.steel,
        trans.formworkCost,
      ],
      datasets: [
        {
          data: [cCost, sCost, aCost, stCost, fCost],
          backgroundColor: [
            "#d4af37",
            "#3498db",
            "#e67e22",
            "#95a5a6",
            "#f1c40f",
          ],
          hoverBackgroundColor: [
            "#e0c35c",
            "#5dade2",
            "#f39c12",
            "#bdc3c7",
            "#f7dc6f",
          ],
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "bottom",
          labels: {
            color: document.body.classList.contains("dark-mode")
              ? "#fff"
              : "#333",
            font: {
              size: 11,
            },
          },
        },
        title: {
          display: true,
          text: trans.chartTitle,
          color: document.body.classList.contains("dark-mode")
            ? "#fff"
            : "#333",
          font: {
            size: 14,
            weight: "bold",
          },
        },
        tooltip: {
          callbacks: {
            label: function (context) {
              const label = context.label || "";
              const value = context.raw || 0;
              const total = context.dataset.data.reduce((a, b) => a + b, 0);
              const percentage = ((value / total) * 100).toFixed(1);
              return `${label}: ${formatRcc12barbeamD2Currency(value)} (${percentage}%)`;
            },
          },
        },
      },
    },
  });
}

// ========== تبدیل واحدها ==========

let currentRcc12barbeamD2VolumeUnit = "m3";
let currentRcc12barbeamD2WeightUnit = "kg";

function convertRcc12barbeamD2VolumeUnits() {
  if (!rcc12barbeamD2LastResults) {
    showRcc12barbeamD2Alert(
      rcc12barbeamD2Languages[currentRcc12barbeamD2Language].warning,
      "warning",
    );
    return;
  }

  const units = ["m3", "ft3", "yd3", "brass"];
  const nextIndex =
    (units.indexOf(currentRcc12barbeamD2VolumeUnit) + 1) % units.length;
  currentRcc12barbeamD2VolumeUnit = units[nextIndex];

  const conv = rcc12barbeamD2VolumeConversions[currentRcc12barbeamD2VolumeUnit];
  const unitName = conv.name[currentRcc12barbeamD2Language];
  const factor = conv.factor;

  const message =
    `${rcc12barbeamD2Languages[currentRcc12barbeamD2Language].clickToConvertVolume}:\n\n` +
    `${rcc12barbeamD2Languages[currentRcc12barbeamD2Language].volume}: ${(rcc12barbeamD2LastResults.beamVolume * factor).toFixed(3)} ${unitName}\n` +
    `${rcc12barbeamD2Languages[currentRcc12barbeamD2Language].dryVolume}: ${(rcc12barbeamD2LastResults.dryVolume * factor).toFixed(3)} ${unitName}\n` +
    `${rcc12barbeamD2Languages[currentRcc12barbeamD2Language].cementVolume}: ${(rcc12barbeamD2LastResults.cementVolume * factor).toFixed(3)} ${unitName}\n` +
    `${rcc12barbeamD2Languages[currentRcc12barbeamD2Language].sandVolume}: ${(rcc12barbeamD2LastResults.sandVolume * factor).toFixed(3)} ${unitName}\n` +
    `${rcc12barbeamD2Languages[currentRcc12barbeamD2Language].aggregateVolume}: ${(rcc12barbeamD2LastResults.aggregateVolume * factor).toFixed(3)} ${unitName}`;

  showRcc12barbeamD2Alert(message, "info", 5000);
}

function convertRcc12barbeamD2WeightUnits() {
  if (!rcc12barbeamD2LastResults) {
    showRcc12barbeamD2Alert(
      rcc12barbeamD2Languages[currentRcc12barbeamD2Language].warning,
      "warning",
    );
    return;
  }

  const units = ["kg", "lb", "tonne", "usTon"];
  const nextIndex =
    (units.indexOf(currentRcc12barbeamD2WeightUnit) + 1) % units.length;
  currentRcc12barbeamD2WeightUnit = units[nextIndex];

  const conv = rcc12barbeamD2WeightConversions[currentRcc12barbeamD2WeightUnit];
  const unitName = conv.name[currentRcc12barbeamD2Language];
  const factor = conv.factor;

  const message =
    `${rcc12barbeamD2Languages[currentRcc12barbeamD2Language].clickToConvertWeight}:\n\n` +
    `${rcc12barbeamD2Languages[currentRcc12barbeamD2Language].concreteWeight}: ${(rcc12barbeamD2LastResults.concreteWeight * factor).toFixed(2)} ${unitName}\n` +
    `${rcc12barbeamD2Languages[currentRcc12barbeamD2Language].cementWeight}: ${(rcc12barbeamD2LastResults.cementWeight * factor).toFixed(2)} ${unitName}\n` +
    `${rcc12barbeamD2Languages[currentRcc12barbeamD2Language].sandWeight}: ${(rcc12barbeamD2LastResults.sandWeight * factor).toFixed(2)} ${unitName}\n` +
    `${rcc12barbeamD2Languages[currentRcc12barbeamD2Language].aggregateWeight}: ${(rcc12barbeamD2LastResults.aggregateWeight * factor).toFixed(2)} ${unitName}\n` +
    `${rcc12barbeamD2Languages[currentRcc12barbeamD2Language].steelWeight}: ${(rcc12barbeamD2LastResults.totalSteelWeight * factor).toFixed(2)} ${unitName}`;

  showRcc12barbeamD2Alert(message, "info", 5000);
}

// ========== تاریخچه ==========

function showRcc12barbeamD2History() {
  const saved = JSON.parse(
    localStorage.getItem("rcc12barbeamD2Calculations") || "[]",
  );
  const modalBody = document.getElementById("rcc12barbeamD2HistoryModalBody");
  const modalTitle = document.getElementById("historyModalTitle");

  if (!modalBody) return;

  if (modalTitle) {
    modalTitle.textContent =
      rcc12barbeamD2Languages[currentRcc12barbeamD2Language].history;
  }

  if (saved.length === 0) {
    modalBody.innerHTML = `<p class="text-center text-muted my-3">${rcc12barbeamD2Languages[currentRcc12barbeamD2Language].noHistory}</p>`;
  } else {
    let html = "";
    saved
      .slice()
      .reverse()
      .forEach((calc, index) => {
        const actualIndex = saved.length - 1 - index;
        const date = calc.date || new Date().toLocaleString();
        html += `
                <div class="history-item" onclick="loadRcc12barbeamD2HistoryItem(${actualIndex})">
                    <div>
                        <small class="text-muted">${date}</small>
                        <div><strong>${calc.results?.beamVolume?.toFixed(2) || 0} m³</strong></div>
                        <div><small>Steel: ${calc.results?.totalSteelWeight?.toFixed(0) || 0} kg</small></div>
                    </div>
                    <div class="text-left">
                        <span class="badge" style="background-color: #d4af37;">${calc.currency || "AFN"}</span>
                        <div>${formatRcc12barbeamD2Currency(calc.results?.totalCost || 0)}</div>
                    </div>
                </div>
            `;
      });
    modalBody.innerHTML = html;
  }

  // نمایش مودال با Bootstrap
  try {
    const modal = new bootstrap.Modal(
      document.getElementById("rcc12barbeamD2HistoryModal"),
    );
    modal.show();
  } catch (e) {
    console.error("خطا در نمایش مودال:", e);
  }
}

function loadRcc12barbeamD2HistoryItem(index) {
  const saved = JSON.parse(
    localStorage.getItem("rcc12barbeamD2Calculations") || "[]",
  );
  const calc = saved[index];

  if (!calc || !calc.results) return;

  // بستن مودال
  try {
    const modal = bootstrap.Modal.getInstance(
      document.getElementById("rcc12barbeamD2HistoryModal"),
    );
    if (modal) modal.hide();
  } catch (e) {
    console.error("خطا در بستن مودال:", e);
  }

  // تنظیم واحد پول
  if (calc.currency === "USD" && currentRcc12barbeamD2Currency === "AFN") {
    document.getElementById("rcc12barbeamD2CurrencySelect").value = "USD";
    changeRcc12barbeamD2CurrencyType("USD");
  } else if (
    calc.currency === "AFN" &&
    currentRcc12barbeamD2Currency === "USD"
  ) {
    document.getElementById("rcc12barbeamD2CurrencySelect").value = "AFN";
    changeRcc12barbeamD2CurrencyType("AFN");
  }

  rcc12barbeamD2LastResults = calc.results;
  updateRcc12barbeamD2ResultsTables(rcc12barbeamD2LastResults);
  updateRcc12barbeamD2Chart(
    rcc12barbeamD2LastResults.cementCost,
    rcc12barbeamD2LastResults.sandCost,
    rcc12barbeamD2LastResults.aggregateCost,
    rcc12barbeamD2LastResults.steelCost,
    rcc12barbeamD2LastResults.formworkCost,
  );

  showRcc12barbeamD2Alert(
    rcc12barbeamD2Languages[currentRcc12barbeamD2Language].loaded,
    "success",
  );
}

function saveRcc12barbeamD2Calculation() {
  if (!rcc12barbeamD2LastResults) {
    showRcc12barbeamD2Alert(
      rcc12barbeamD2Languages[currentRcc12barbeamD2Language].warning,
      "warning",
    );
    return;
  }

  const saved = JSON.parse(
    localStorage.getItem("rcc12barbeamD2Calculations") || "[]",
  );
  const calculation = {
    date: new Date().toLocaleString(
      currentRcc12barbeamD2Language === "eng" ? "en-US" : "fa-IR",
    ),
    results: { ...rcc12barbeamD2LastResults },
    currency: currentRcc12barbeamD2Currency,
  };

  saved.push(calculation);

  // محدود کردن به 30 مورد آخر
  if (saved.length > 30) {
    saved.splice(0, saved.length - 30);
  }

  localStorage.setItem("rcc12barbeamD2Calculations", JSON.stringify(saved));
  showRcc12barbeamD2Alert(
    rcc12barbeamD2Languages[currentRcc12barbeamD2Language].saved,
    "success",
  );
}

// ========== PDF ==========

function generateRcc12barbeamD2PDF() {
  if (!rcc12barbeamD2LastResults) {
    showRcc12barbeamD2Alert(
      rcc12barbeamD2Languages[currentRcc12barbeamD2Language].warning,
      "warning",
    );
    return;
  }

  if (typeof html2pdf === "undefined") {
    showRcc12barbeamD2Alert(
      rcc12barbeamD2Languages[currentRcc12barbeamD2Language].pdfError,
      "error",
    );
    return;
  }

  const element = document.getElementById("calculator-card");
  if (!element) return;

  const opt = {
    margin: [0.5, 0.5, 0.5, 0.5],
    filename: `rcc12barbeamD2_calculation_${new Date().getTime()}.pdf`,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, logging: false },
    jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
  };

  showRcc12barbeamD2Alert(
    rcc12barbeamD2Languages[currentRcc12barbeamD2Language].loading,
    "info",
    2000,
  );

  try {
    html2pdf().set(opt).from(element).save();
  } catch (error) {
    console.error("خطا در ساخت PDF:", error);
    showRcc12barbeamD2Alert(
      rcc12barbeamD2Languages[currentRcc12barbeamD2Language].pdfError,
      "error",
    );
  }
}

// ========== اشتراک‌گذاری ==========

function shareRcc12barbeamD2Results() {
  if (!rcc12barbeamD2LastResults) {
    showRcc12barbeamD2Alert(
      rcc12barbeamD2Languages[currentRcc12barbeamD2Language].warning,
      "warning",
    );
    return;
  }

  const trans = rcc12barbeamD2Languages[currentRcc12barbeamD2Language];

  const beamTypeMap = {
    simplySupported: trans.simplySupported,
    cantilever: trans.cantilever,
    continuous: trans.continuous,
  };

  const barArrangementMap = {
    sixBottomSixTop: trans.sixBottomSixTop,
    sevenBottomFiveTop: trans.sevenBottomFiveTop,
    fiveBottomSevenTop: trans.fiveBottomSevenTop,
    eightBottomFourTop: trans.eightBottomFourTop,
    fourBottomEightTop: trans.fourBottomEightTop,
    nineBottomThreeTop: trans.nineBottomThreeTop,
    threeBottomNineTop: trans.threeBottomNineTop,
    tenBottomTwoTop: trans.tenBottomTwoTop,
    twoBottomTenTop: trans.twoBottomTenTop,
  };

  const beamType =
    document.getElementById("beamType")?.value || "simplySupported";
  const barArrangement =
    document.getElementById("barArrangement")?.value || "sixBottomSixTop";

  const text = `
🏗️ ${trans.appTitle} (${beamTypeMap[beamType]})
📅 ${new Date().toLocaleString()}
==================
📐 ${trans.volume}: ${rcc12barbeamD2LastResults.beamVolume.toFixed(3)} m³
🪨 ${trans.cementBags}: ${rcc12barbeamD2LastResults.cementBags.toFixed(1)} ${trans.bags}
🪨 ${trans.sandVolume}: ${rcc12barbeamD2LastResults.sandVolume.toFixed(3)} m³
🪨 ${trans.aggregateVolume}: ${rcc12barbeamD2LastResults.aggregateVolume.toFixed(3)} m³
⚙️ ${barArrangementMap[barArrangement]}
⚙️ d1 (${rcc12barbeamD2LastResults.mainBarDia1}mm): ${rcc12barbeamD2LastResults.mainBar1Nos} × ${rcc12barbeamD2LastResults.mainBar1Weight.toFixed(0)} kg
⚙️ d2 (${rcc12barbeamD2LastResults.mainBarDia2}mm): ${rcc12barbeamD2LastResults.mainBar2Nos} × ${rcc12barbeamD2LastResults.mainBar2Weight.toFixed(0)} kg
⚙️ Stirrups: ${rcc12barbeamD2LastResults.stirrupNos} × ${rcc12barbeamD2LastResults.stirrupWeight.toFixed(0)} kg
⚖️ ${trans.totalSteelWeight}: ${rcc12barbeamD2LastResults.totalSteelWeight.toFixed(0)} kg
==================
💰 ${trans.cementCost}: ${formatRcc12barbeamD2Currency(rcc12barbeamD2LastResults.cementCost)}
💰 ${trans.sandCost}: ${formatRcc12barbeamD2Currency(rcc12barbeamD2LastResults.sandCost)}
💰 ${trans.aggregateCost}: ${formatRcc12barbeamD2Currency(rcc12barbeamD2LastResults.aggregateCost)}
💰 ${trans.steelCost}: ${formatRcc12barbeamD2Currency(rcc12barbeamD2LastResults.steelCost)}
💰 ${trans.formworkCost}: ${formatRcc12barbeamD2Currency(rcc12barbeamD2LastResults.formworkCost)}
💵 ${trans.totalCost}: ${formatRcc12barbeamD2Currency(rcc12barbeamD2LastResults.totalCost)}
💵 ${trans.perCubicMeterCost}: ${formatRcc12barbeamD2Currency(rcc12barbeamD2LastResults.perM3Cost)}
==================
📱 ${trans.appTitle}
    `;

  if (navigator.share) {
    navigator
      .share({
        title: trans.appTitle,
        text: text,
      })
      .catch(() => copyRcc12barbeamD2ToClipboard(text));
  } else {
    copyRcc12barbeamD2ToClipboard(text);
  }
}

function copyRcc12barbeamD2ToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        showRcc12barbeamD2Alert(
          rcc12barbeamD2Languages[currentRcc12barbeamD2Language].copied,
          "success",
        );
      })
      .catch(() => {
        fallbackRcc12barbeamD2Copy(text);
      });
  } else {
    fallbackRcc12barbeamD2Copy(text);
  }
}

function fallbackRcc12barbeamD2Copy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  try {
    document.execCommand("copy");
    showRcc12barbeamD2Alert(
      rcc12barbeamD2Languages[currentRcc12barbeamD2Language].copied,
      "success",
    );
  } catch (err) {
    prompt(rcc12barbeamD2Languages[currentRcc12barbeamD2Language].info, text);
  }

  document.body.removeChild(textarea);
}

// ========== مقداردهی اولیه ==========

document.addEventListener("DOMContentLoaded", function () {
  console.log("صفحه بیم ۱۲ سیخ با دو قطر کاملاً بارگذاری شد");

  // شروع تایمر
  updateRcc12barbeamD2Time();
  setInterval(updateRcc12barbeamD2Time, 1000);

  // تنظیم رویدادها
  setupRcc12barbeamD2EventListeners();

  // بارگذاری زبان ذخیره شده
  const savedLang = localStorage.getItem("preferredRcc12barbeamD2Language");
  if (savedLang && rcc12barbeamD2Languages[savedLang]) {
    document.getElementById("rcc12barbeamD2LanguageSelect").value = savedLang;
    changeRcc12barbeamD2Language(savedLang);
  }

  // بارگذاری واحد پول ذخیره شده
  const savedCurrency = localStorage.getItem("preferredRcc12barbeamD2Currency");
  if (savedCurrency) {
    document.getElementById("rcc12barbeamD2CurrencySelect").value =
      savedCurrency;
    changeRcc12barbeamD2CurrencyType(savedCurrency);
  }

  // به‌روزرسانی توزیع سیخها
  updateBarDistribution();

  // محاسبۀ اولیه
  setTimeout(() => {
    calculateRcc12barbeamD2();

    // بارگذاری آخرین محاسبه
    try {
      const saved = JSON.parse(
        localStorage.getItem("rcc12barbeamD2Calculations") || "[]",
      );
      if (saved.length > 0) {
        const last = saved[saved.length - 1];
        if (
          last &&
          last.currency &&
          last.currency !== currentRcc12barbeamD2Currency
        ) {
          document.getElementById("rcc12barbeamD2CurrencySelect").value =
            last.currency;
          changeRcc12barbeamD2CurrencyType(last.currency);
        }
      }
    } catch (e) {
      console.error("خطا در بارگذاری تاریخچه:", e);
    }
  }, 200);
});

function setupRcc12barbeamD2EventListeners() {
  // اعتبارسنجی ورودی‌ها
  document.querySelectorAll('input[type="number"]').forEach((input) => {
    input.addEventListener("input", function () {
      if (this.value < 0) this.value = 0;
    });
  });

  // محاسبه با دکمه Enter
  document.querySelectorAll("input").forEach((input) => {
    input.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        calculateRcc12barbeamD2();
      }
    });
  });

  // ذخیره انتخاب واحد پول
  const currencySelect = document.getElementById(
    "rcc12barbeamD2CurrencySelect",
  );
  if (currencySelect) {
    currencySelect.addEventListener("change", function () {
      localStorage.setItem("preferredRcc12barbeamD2Currency", this.value);
    });
  }

  // به‌روزرسانی توزیع با تغییر چیدمان
  const barArrangementSelect = document.getElementById("barArrangement");
  if (barArrangementSelect) {
    barArrangementSelect.addEventListener("change", updateBarDistribution);
  }
}

// ========== توابع سراسری برای فراخوانی از HTML ==========
window.toggleRcc12barbeamD2DarkMode = toggleRcc12barbeamD2DarkMode;
window.updateRcc12barbeamD2ExchangeRate = updateRcc12barbeamD2ExchangeRate;
window.changeRcc12barbeamD2CurrencyType = changeRcc12barbeamD2CurrencyType;
window.changeRcc12barbeamD2LengthUnit = changeRcc12barbeamD2LengthUnit;
window.loadRcc12barbeamD2GradePreset = loadRcc12barbeamD2GradePreset;
window.updateBarDistribution = updateBarDistribution;
window.calculateRcc12barbeamD2 = calculateRcc12barbeamD2;
window.convertRcc12barbeamD2VolumeUnits = convertRcc12barbeamD2VolumeUnits;
window.convertRcc12barbeamD2WeightUnits = convertRcc12barbeamD2WeightUnits;
window.showRcc12barbeamD2History = showRcc12barbeamD2History;
window.loadRcc12barbeamD2HistoryItem = loadRcc12barbeamD2HistoryItem;
window.saveRcc12barbeamD2Calculation = saveRcc12barbeamD2Calculation;
window.generateRcc12barbeamD2PDF = generateRcc12barbeamD2PDF;
window.shareRcc12barbeamD2Results = shareRcc12barbeamD2Results;
window.changeRcc12barbeamD2Language = changeRcc12barbeamD2Language;
