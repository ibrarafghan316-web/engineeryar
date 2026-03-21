// ========== متغیرهای سراسری ==========
let currentStairCurrency = "AFN";
let stairExchangeRate = 85;
let stairChart = null;
let stairLastResults = null;

// پریست‌هایگرید کانکریت
const stairGradePresets = {
  m15: { cement: 1, sand: 2, aggregate: 4, name: "M15" },
  m20: { cement: 1, sand: 1.5, aggregate: 3, name: "M20" },
  m25: { cement: 1, sand: 1, aggregate: 2, name: "M25" },
  m30: { cement: 1, sand: 0.75, aggregate: 1.5, name: "M30" },
};

// نرخ‌های تبدیل حجم
const stairVolumeConversions = {
  m3: { factor: 1, name: { prs: "m³", pus: "m³", eng: "m³" } },
  ft3: { factor: 35.315, name: { prs: "ft³", pus: "ft³", eng: "ft³" } },
  yd3: { factor: 1.308, name: { prs: "yd³", pus: "yd³", eng: "yd³" } },
  brass: { factor: 0.1, name: { prs: "brass", pus: "brass", eng: "brass" } },
};

// نرخ‌های تبدیل وزن
const stairWeightConversions = {
  kg: { factor: 1, name: { prs: "kg", pus: "kg", eng: "kg" } },
  lb: { factor: 2.20462, name: { prs: "lb", pus: "lb", eng: "lb" } },
  tonne: { factor: 0.001, name: { prs: "تن", pus: "ټنه", eng: "tonne" } },
  usTon: {
    factor: 0.00110231,
    name: { prs: "تن امریکایی", pus: "امریکايي ټنه", eng: "US ton" },
  },
};

// چگالی مواد (kg/m³)
const stairDensities = {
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
function updateStairTime() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const ampm =
    hours >= 12
      ? currentStairLanguage === "eng"
        ? "PM"
        : currentStairLanguage === "pus"
          ? "غ.م"
          : "ب.ظ"
      : currentStairLanguage === "eng"
        ? "AM"
        : currentStairLanguage === "pus"
          ? "غ.و"
          : "ق.ظ";
  const hour12 = hours % 12 || 12;
  const timeString = `${hour12}:${minutes.toString().padStart(2, "0")} ${ampm}`;
  const timeElement = document.getElementById("currentTime");
  if (timeElement) timeElement.textContent = timeString;
}

// نمایش هشدار
function showStairAlert(message, type = "info", duration = 3000) {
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
function formatStairCurrency(amount) {
  if (amount === undefined || amount === null) return "-";
  if (currentStairCurrency === "AFN") {
    return amount.toFixed(2) + " ؋";
  } else {
    return "$" + amount.toFixed(2);
  }
}

// ========== توابع اصلی ==========

// تغییر نوع واحد پول
function changeStairCurrencyType(type) {
  currentStairCurrency = type;

  // به‌روزرسانی نمادها
  document
    .querySelectorAll(".currency-symbol, .currency-unit")
    .forEach((el) => {
      el.textContent = currentStairCurrency === "AFN" ? "؋" : "$";
    });

  if (stairLastResults) {
    calculateStair();
  }

  // ذخیره در localStorage
  localStorage.setItem("preferredStairCurrency", type);
}

// حالت تاریک
function toggleStairDarkMode() {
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
  if (stairChart) {
    const textColor = document.body.classList.contains("dark-mode")
      ? "#fff"
      : "#333";
    stairChart.options.plugins.legend.labels.color = textColor;
    stairChart.options.plugins.title.color = textColor;
    stairChart.update();
  }
}

// تغییر نرخ ارز
function updateStairExchangeRate() {
  const rateInput = document.getElementById("exchangeRate");
  if (rateInput) {
    stairExchangeRate = parseFloat(rateInput.value) || 85;
    if (stairLastResults) {
      calculateStair();
    }
  }
}

// تغییر واحد طول
function changeStairLengthUnit() {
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
function loadStairGradePreset() {
  const grade = document.getElementById("concreteGrade").value;

  if (grade === "custom") return;

  const preset = stairGradePresets[grade];
  if (!preset) return;

  document.getElementById("cementRatio").value = preset.cement;
  document.getElementById("sandRatio").value = preset.sand;
  document.getElementById("aggregateRatio").value = preset.aggregate;

  showStairAlert(stairLanguages[currentStairLanguage].success, "success");
}

// نمایش/مخفی کردن فیلدهای پاگرد
function toggleLandingFields() {
  const hasLanding = document.getElementById("hasLanding").checked;
  const landingFields = document.getElementById("landingFields");

  if (hasLanding) {
    landingFields.style.display = "flex";
  } else {
    landingFields.style.display = "none";
  }
}

// ========== تابع اصلی محاسبه ==========

function calculateStair() {
  console.log("محاسبه راه‌پله شروع شد...");

  // گرفتن مقادیر
  let floorHeight =
    parseFloat(document.getElementById("floorHeight")?.value) || 0;
  let stairLength =
    parseFloat(document.getElementById("stairLength")?.value) || 0;
  let stairWidth =
    parseFloat(document.getElementById("stairWidth")?.value) || 0;

  let riserHeight =
    parseFloat(document.getElementById("riserHeight")?.value) || 0;
  let treadDepth =
    parseFloat(document.getElementById("treadDepth")?.value) || 0;
  let stepThickness =
    parseFloat(document.getElementById("stepThickness")?.value) || 0;
  let waistSlabThickness =
    parseFloat(document.getElementById("waistSlabThickness")?.value) || 0;

  const hasLanding = document.getElementById("hasLanding").checked;
  let landingLength = 0,
    landingWidth = 0;

  if (hasLanding) {
    landingLength =
      parseFloat(document.getElementById("landingLength")?.value) || 0;
    landingWidth =
      parseFloat(document.getElementById("landingWidth")?.value) || 0;
  }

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

  const mainBarDia =
    parseFloat(document.getElementById("mainBarDia")?.value) || 12;
  const distributionBarDia =
    parseFloat(document.getElementById("distributionBarDia")?.value) || 10;
  const stirrupDia =
    parseFloat(document.getElementById("stirrupDia")?.value) || 8;
  const barSpacing =
    parseFloat(document.getElementById("barSpacing")?.value) || 150;
  const concreteCover =
    parseFloat(document.getElementById("concreteCover")?.value) || 25;

  const stairType = document.getElementById("stairType")?.value || "straight";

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

  floorHeight = floorHeight * lengthFactor;
  stairLength = stairLength * lengthFactor;
  stairWidth = stairWidth * lengthFactor;
  riserHeight = riserHeight * lengthFactor;
  treadDepth = treadDepth * lengthFactor;
  stepThickness = stepThickness * lengthFactor;
  waistSlabThickness = waistSlabThickness * lengthFactor;
  landingLength = landingLength * lengthFactor;
  landingWidth = landingWidth * lengthFactor;
  concreteCover = concreteCover / 1000; // mm به m

  // اعتبارسنجی
  if (floorHeight <= 0 || stairLength <= 0 || stairWidth <= 0) {
    showStairAlert(stairLanguages[currentStairLanguage].error, "error");
    return;
  }

  if (riserHeight <= 0 || treadDepth <= 0) {
    showStairAlert(stairLanguages[currentStairLanguage].error, "error");
    return;
  }

  if (cementRatio <= 0 || sandRatio <= 0 || aggregateRatio <= 0) {
    showStairAlert(stairLanguages[currentStairLanguage].error, "error");
    return;
  }

  // محاسبه تعداد قدم‌ها
  const numSteps = Math.ceil(floorHeight / riserHeight);
  const actualRiserHeight = floorHeight / numSteps;

  // محاسبه زاویه راه‌پله
  const stairAngle =
    (Math.atan(actualRiserHeight / treadDepth) * 180) / Math.PI;

  // محاسبه طولی شلنگ (Stringer)
  const stringerLength = Math.sqrt(
    Math.pow(floorHeight, 2) + Math.pow(stairLength, 2),
  );

  // محاسبه حجم کانکریت قدم‌ها
  const stepVolumePerStep = stairWidth * treadDepth * stepThickness;
  const totalStepVolume = stepVolumePerStep * numSteps * quantity;

  // محاسبه حجم دال میانی
  const slabLength = stringerLength;
  const slabVolume = slabLength * stairWidth * waistSlabThickness * quantity;

  // محاسبه حجم پاگرد (اگر وجود داشته باشد)
  let landingVolume = 0;
  let landingArea = 0;

  if (hasLanding && landingLength > 0 && landingWidth > 0) {
    landingVolume =
      landingLength * landingWidth * waistSlabThickness * quantity;
    landingArea = landingLength * landingWidth * quantity;
  }

  // حجم کل کانکریت
  const concreteVolume = totalStepVolume + slabVolume + landingVolume;

  // ========== محاسبات فولاد ==========

  // تعداد سیخهای اصلی (در طول شلنگ)
  const mainBarNos = Math.ceil(stairWidth / (barSpacing / 1000)) + 1;
  const mainBarCutLength = stringerLength * mainBarNos * quantity;
  const mainBarWeight =
    mainBarCutLength * steelDensityKgPerMm2PerM * Math.pow(mainBarDia, 2);

  // تعداد سیخهای توزیع (در عرض شلنگ)
  const distBarNos = Math.ceil(stringerLength / (barSpacing / 1000)) + 1;
  const distBarCutLength = stairWidth * distBarNos * quantity;
  const distBarWeight =
    distBarCutLength *
    steelDensityKgPerMm2PerM *
    Math.pow(distributionBarDia, 2);

  // سیخهای پاگرد (اگر وجود داشته باشد)
  let landingMainBarWeight = 0,
    landingDistBarWeight = 0;

  if (hasLanding && landingLength > 0 && landingWidth > 0) {
    const landingMainBarNos = Math.ceil(landingWidth / (barSpacing / 1000)) + 1;
    const landingMainBarCutLength =
      landingLength * landingMainBarNos * quantity;
    landingMainBarWeight =
      landingMainBarCutLength *
      steelDensityKgPerMm2PerM *
      Math.pow(mainBarDia, 2);

    const landingDistBarNos =
      Math.ceil(landingLength / (barSpacing / 1000)) + 1;
    const landingDistBarCutLength = landingWidth * landingDistBarNos * quantity;
    landingDistBarWeight =
      landingDistBarCutLength *
      steelDensityKgPerMm2PerM *
      Math.pow(distributionBarDia, 2);
  }

  // وزن کل فولاد
  const totalSteelWeight =
    mainBarWeight + distBarWeight + landingMainBarWeight + landingDistBarWeight;

  // حجم فولاد
  const steelVolume = totalSteelWeight / stairDensities.steel;

  // ========== محاسبات حجم مواد ==========

  // حجم خشک
  const dryVolume = concreteVolume * dryVolumeFactor;

  // مجموع نسبت‌ها
  const totalRatio = cementRatio + sandRatio + aggregateRatio;

  // حجم مواد
  const cementVolume = (cementRatio / totalRatio) * dryVolume;
  const sandVolume = (sandRatio / totalRatio) * dryVolume;
  const aggregateVolume = (aggregateRatio / totalRatio) * dryVolume;

  // وزن مواد
  const cementWeight = cementVolume * stairDensities.cement;
  const sandWeight = sandVolume * stairDensities.sand;
  const aggregateWeight = aggregateVolume * stairDensities.aggregate;
  const concreteWeight = concreteVolume * stairDensities.concrete;

  // تعداد بوری‌های سیمنت
  const cementBags = cementWeight / cementBagWeight;

  // مقدار آب
  const waterVolume = (cementWeight * waterCementRatio) / 1000;
  const waterWeight = waterVolume * 1000;

  // مقدارadmixture
  const admixtureWeight = (cementWeight * admixturePercent) / 100;
  const admixtureVolume = admixtureWeight / stairDensities.admixture;

  // فارم ورک
  const formworkArea =
    (2 * stringerLength * stairWidth + stairLength * stairWidth) * quantity +
    landingArea;

  // ========== محاسبات قیمت ==========

  let cementCost,
    sandCost,
    aggregateCost,
    concreteCost,
    steelCost,
    formworkCost,
    totalCost;

  if (currentStairCurrency === "AFN") {
    cementCost = cementBags * cementBagRate;
    sandCost = sandVolume * sandRate;
    aggregateCost = aggregateVolume * aggregateRate;
    concreteCost = concreteVolume * concreteRate;
    steelCost = totalSteelWeight * steelRate;
    formworkCost = formworkArea * formworkRate;
  } else {
    cementCost = (cementBags * cementBagRate) / stairExchangeRate;
    sandCost = (sandVolume * sandRate) / stairExchangeRate;
    aggregateCost = (aggregateVolume * aggregateRate) / stairExchangeRate;
    concreteCost = (concreteVolume * concreteRate) / stairExchangeRate;
    steelCost = (totalSteelWeight * steelRate) / stairExchangeRate;
    formworkCost = (formworkArea * formworkRate) / stairExchangeRate;
  }

  const materialsCost =
    cementCost + sandCost + aggregateCost + steelCost + formworkCost;
  const perM3Cost = concreteVolume > 0 ? materialsCost / concreteVolume : 0;
  totalCost = materialsCost;

  // ذخیره نتایج
  stairLastResults = {
    numSteps,
    actualRiserHeight,
    stairAngle,
    stringerLength,
    concreteVolume,
    steelVolume,
    totalSteelWeight,
    formworkArea,
    mainBarCutLength,
    mainBarNos,
    mainBarWeight,
    distBarCutLength,
    distBarNos,
    distBarWeight,
    dryVolume,
    cementVolume,
    sandVolume,
    aggregateVolume,
    cementBags,
    waterVolume,
    concreteWeight,
    cementWeight,
    sandWeight,
    aggregateWeight,
    admixtureWeight,
    concreteCost,
    cementCost,
    sandCost,
    aggregateCost,
    steelCost,
    formworkCost,
    perM3Cost,
    totalCost,
    totalSteelCost: steelCost,
    mainBarDia,
    distributionBarDia,
    stairType,
    hasLanding,
  };

  console.log("نتایج راه‌پله:", stairLastResults);

  // به‌روزرسانی جداول
  updateStairResultsTables(stairLastResults);

  // به‌روزرسانی نمودار
  setTimeout(
    () =>
      updateStairChart(
        cementCost,
        sandCost,
        aggregateCost,
        steelCost,
        formworkCost,
      ),
    100,
  );

  showStairAlert(stairLanguages[currentStairLanguage].success, "success");
}

// ========== به‌روزرسانی جداول ==========

function updateStairResultsTables(results) {
  if (!results) return;

  // نتایج اصلی
  document.getElementById("numSteps").textContent = results.numSteps;
  document.getElementById("totalStepsValue").textContent = results.numSteps;
  document.getElementById("stairAngleValue").textContent =
    results.stairAngle.toFixed(1);
  document.getElementById("stringerLengthValue").textContent =
    results.stringerLength.toFixed(2);
  document.getElementById("concreteVolumeValue").textContent =
    results.concreteVolume.toFixed(3);

  // جدول فولاد
  document.getElementById("mainBarCutLength").textContent =
    results.mainBarCutLength.toFixed(2);
  document.getElementById("mainBarNos").textContent = results.mainBarNos;
  document.getElementById("mainBarWeight").textContent =
    results.mainBarWeight.toFixed(0);
  document.getElementById("distBarCutLength").textContent =
    results.distBarCutLength.toFixed(2);
  document.getElementById("distBarNos").textContent = results.distBarNos;
  document.getElementById("distBarWeight").textContent =
    results.distBarWeight.toFixed(0);
  document.getElementById("stirrupCutLength").textContent = "0.00";
  document.getElementById("stirrupNos").textContent = "0";
  document.getElementById("stirrupWeight").textContent = "0";
  document.getElementById("totalSteelWeight").textContent =
    results.totalSteelWeight.toFixed(0);
  document.getElementById("totalSteelCost").textContent = formatStairCurrency(
    results.totalSteelCost,
  );

  // جدول حجم
  document.getElementById("volume").textContent =
    results.concreteVolume.toFixed(3);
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
  document.getElementById("concreteCost").textContent = formatStairCurrency(
    results.concreteCost,
  );
  document.getElementById("cementCost").textContent = formatStairCurrency(
    results.cementCost,
  );
  document.getElementById("sandCost").textContent = formatStairCurrency(
    results.sandCost,
  );
  document.getElementById("aggregateCost").textContent = formatStairCurrency(
    results.aggregateCost,
  );
  document.getElementById("steelCost").textContent = formatStairCurrency(
    results.steelCost,
  );
  document.getElementById("formworkCost").textContent = formatStairCurrency(
    results.formworkCost,
  );
  document.getElementById("perM3Cost").textContent = formatStairCurrency(
    results.perM3Cost,
  );
  document.getElementById("totalCost").textContent = formatStairCurrency(
    results.totalCost,
  );
}

// ========== نمودار ==========

function updateStairChart(
  cementCost,
  sandCost,
  aggregateCost,
  steelCost,
  formworkCost,
) {
  const canvas = document.getElementById("stairCostChart");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  if (stairChart) {
    stairChart.destroy();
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

  const trans = stairLanguages[currentStairLanguage];

  stairChart = new Chart(ctx, {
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
            "#3498db",
            "#2ecc71",
            "#e67e22",
            "#95a5a6",
            "#f1c40f",
          ],
          hoverBackgroundColor: [
            "#5dade2",
            "#58d68d",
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
              return `${label}: ${formatStairCurrency(value)} (${percentage}%)`;
            },
          },
        },
      },
    },
  });
}

// ========== تبدیل واحدها ==========

let currentStairVolumeUnit = "m3";
let currentStairWeightUnit = "kg";

function convertStairVolumeUnits() {
  if (!stairLastResults) {
    showStairAlert(stairLanguages[currentStairLanguage].warning, "warning");
    return;
  }

  const units = ["m3", "ft3", "yd3", "brass"];
  const nextIndex = (units.indexOf(currentStairVolumeUnit) + 1) % units.length;
  currentStairVolumeUnit = units[nextIndex];

  const conv = stairVolumeConversions[currentStairVolumeUnit];
  const unitName = conv.name[currentStairLanguage];
  const factor = conv.factor;

  const message =
    `${stairLanguages[currentStairLanguage].clickToConvertVolume}:\n\n` +
    `${stairLanguages[currentStairLanguage].concreteVolume}: ${(stairLastResults.concreteVolume * factor).toFixed(3)} ${unitName}\n` +
    `${stairLanguages[currentStairLanguage].dryVolume}: ${(stairLastResults.dryVolume * factor).toFixed(3)} ${unitName}\n` +
    `${stairLanguages[currentStairLanguage].cementVolume}: ${(stairLastResults.cementVolume * factor).toFixed(3)} ${unitName}\n` +
    `${stairLanguages[currentStairLanguage].sandVolume}: ${(stairLastResults.sandVolume * factor).toFixed(3)} ${unitName}\n` +
    `${stairLanguages[currentStairLanguage].aggregateVolume}: ${(stairLastResults.aggregateVolume * factor).toFixed(3)} ${unitName}`;

  showStairAlert(message, "info", 5000);
}

function convertStairWeightUnits() {
  if (!stairLastResults) {
    showStairAlert(stairLanguages[currentStairLanguage].warning, "warning");
    return;
  }

  const units = ["kg", "lb", "tonne", "usTon"];
  const nextIndex = (units.indexOf(currentStairWeightUnit) + 1) % units.length;
  currentStairWeightUnit = units[nextIndex];

  const conv = stairWeightConversions[currentStairWeightUnit];
  const unitName = conv.name[currentStairLanguage];
  const factor = conv.factor;

  const message =
    `${stairLanguages[currentStairLanguage].clickToConvertWeight}:\n\n` +
    `${stairLanguages[currentStairLanguage].concreteWeight}: ${(stairLastResults.concreteWeight * factor).toFixed(2)} ${unitName}\n` +
    `${stairLanguages[currentStairLanguage].cementWeight}: ${(stairLastResults.cementWeight * factor).toFixed(2)} ${unitName}\n` +
    `${stairLanguages[currentStairLanguage].sandWeight}: ${(stairLastResults.sandWeight * factor).toFixed(2)} ${unitName}\n` +
    `${stairLanguages[currentStairLanguage].aggregateWeight}: ${(stairLastResults.aggregateWeight * factor).toFixed(2)} ${unitName}\n` +
    `${stairLanguages[currentStairLanguage].steelWeight}: ${(stairLastResults.totalSteelWeight * factor).toFixed(2)} ${unitName}`;

  showStairAlert(message, "info", 5000);
}

// ========== تاریخچه ==========

function showStairHistory() {
  const saved = JSON.parse(localStorage.getItem("stairCalculations") || "[]");
  const modalBody = document.getElementById("stairHistoryModalBody");
  const modalTitle = document.getElementById("historyModalTitle");

  if (!modalBody) return;

  if (modalTitle) {
    modalTitle.textContent = stairLanguages[currentStairLanguage].history;
  }

  if (saved.length === 0) {
    modalBody.innerHTML = `<p class="text-center text-muted my-3">${stairLanguages[currentStairLanguage].noHistory}</p>`;
  } else {
    let html = "";
    saved
      .slice()
      .reverse()
      .forEach((calc, index) => {
        const actualIndex = saved.length - 1 - index;
        const date = calc.date || new Date().toLocaleString();
        html += `
                <div class="history-item" onclick="loadStairHistoryItem(${actualIndex})">
                    <div>
                        <small class="text-muted">${date}</small>
                        <div><strong>${calc.results?.numSteps || 0} steps</strong></div>
                        <div><small>${calc.results?.concreteVolume?.toFixed(2) || 0} m³</small></div>
                    </div>
                    <div class="text-left">
                        <span class="badge" style="background-color: #3498db;">${calc.currency || "AFN"}</span>
                        <div>${formatStairCurrency(calc.results?.totalCost || 0)}</div>
                    </div>
                </div>
            `;
      });
    modalBody.innerHTML = html;
  }

  // نمایش مودال با Bootstrap
  try {
    const modal = new bootstrap.Modal(
      document.getElementById("stairHistoryModal"),
    );
    modal.show();
  } catch (e) {
    console.error("خطا در نمایش مودال:", e);
  }
}

function loadStairHistoryItem(index) {
  const saved = JSON.parse(localStorage.getItem("stairCalculations") || "[]");
  const calc = saved[index];

  if (!calc || !calc.results) return;

  // بستن مودال
  try {
    const modal = bootstrap.Modal.getInstance(
      document.getElementById("stairHistoryModal"),
    );
    if (modal) modal.hide();
  } catch (e) {
    console.error("خطا در بستن مودال:", e);
  }

  // تنظیم واحد پول
  if (calc.currency === "USD" && currentStairCurrency === "AFN") {
    document.getElementById("stairCurrencySelect").value = "USD";
    changeStairCurrencyType("USD");
  } else if (calc.currency === "AFN" && currentStairCurrency === "USD") {
    document.getElementById("stairCurrencySelect").value = "AFN";
    changeStairCurrencyType("AFN");
  }

  stairLastResults = calc.results;
  updateStairResultsTables(stairLastResults);
  updateStairChart(
    stairLastResults.cementCost,
    stairLastResults.sandCost,
    stairLastResults.aggregateCost,
    stairLastResults.steelCost,
    stairLastResults.formworkCost,
  );

  showStairAlert(stairLanguages[currentStairLanguage].loaded, "success");
}

function saveStairCalculation() {
  if (!stairLastResults) {
    showStairAlert(stairLanguages[currentStairLanguage].warning, "warning");
    return;
  }

  const saved = JSON.parse(localStorage.getItem("stairCalculations") || "[]");
  const calculation = {
    date: new Date().toLocaleString(
      currentStairLanguage === "eng" ? "en-US" : "fa-IR",
    ),
    results: { ...stairLastResults },
    currency: currentStairCurrency,
  };

  saved.push(calculation);

  // محدود کردن به 30 مورد آخر
  if (saved.length > 30) {
    saved.splice(0, saved.length - 30);
  }

  localStorage.setItem("stairCalculations", JSON.stringify(saved));
  showStairAlert(stairLanguages[currentStairLanguage].saved, "success");
}

// ========== PDF ==========

function generateStairPDF() {
  if (!stairLastResults) {
    showStairAlert(stairLanguages[currentStairLanguage].warning, "warning");
    return;
  }

  if (typeof html2pdf === "undefined") {
    showStairAlert(stairLanguages[currentStairLanguage].pdfError, "error");
    return;
  }

  const element = document.getElementById("calculator-card");
  if (!element) return;

  const opt = {
    margin: [0.5, 0.5, 0.5, 0.5],
    filename: `stair_calculation_${new Date().getTime()}.pdf`,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, logging: false },
    jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
  };

  showStairAlert(stairLanguages[currentStairLanguage].loading, "info", 2000);

  try {
    html2pdf().set(opt).from(element).save();
  } catch (error) {
    console.error("خطا در ساخت PDF:", error);
    showStairAlert(stairLanguages[currentStairLanguage].pdfError, "error");
  }
}

// ========== اشتراک‌گذاری ==========

function shareStairResults() {
  if (!stairLastResults) {
    showStairAlert(stairLanguages[currentStairLanguage].warning, "warning");
    return;
  }

  const trans = stairLanguages[currentStairLanguage];

  const stairTypeMap = {
    straight: trans.straight,
    lShaped: trans.lShaped,
    uShaped: trans.uShaped,
    spiral: trans.spiral,
  };

  const stairType = document.getElementById("stairType")?.value || "straight";

  const text = `
🏗️ ${trans.appTitle} (${stairTypeMap[stairType]})
📅 ${new Date().toLocaleString()}
==================
📐 ${trans.numberOfStepsResult}: ${stairLastResults.numSteps}
📏 ${trans.stairAngle}: ${stairLastResults.stairAngle.toFixed(1)}°
📐 ${trans.stringerLength}: ${stairLastResults.stringerLength.toFixed(2)} m
🪨 ${trans.concreteVolume}: ${stairLastResults.concreteVolume.toFixed(3)} m³
🪨 ${trans.cementBags}: ${stairLastResults.cementBags.toFixed(1)} ${trans.bags}
⚙️ Main Bars (${stairLastResults.mainBarDia}mm): ${stairLastResults.mainBarWeight.toFixed(0)} kg
⚙️ Dist Bars (${stairLastResults.distributionBarDia}mm): ${stairLastResults.distBarWeight.toFixed(0)} kg
⚖️ ${trans.totalSteelWeight}: ${stairLastResults.totalSteelWeight.toFixed(0)} kg
==================
💰 ${trans.totalCost}: ${formatStairCurrency(stairLastResults.totalCost)}
💰 ${trans.perCubicMeterCost}: ${formatStairCurrency(stairLastResults.perM3Cost)}
==================
📱 ${trans.appTitle}
    `;

  if (navigator.share) {
    navigator
      .share({
        title: trans.appTitle,
        text: text,
      })
      .catch(() => copyStairToClipboard(text));
  } else {
    copyStairToClipboard(text);
  }
}

function copyStairToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        showStairAlert(stairLanguages[currentStairLanguage].copied, "success");
      })
      .catch(() => {
        fallbackStairCopy(text);
      });
  } else {
    fallbackStairCopy(text);
  }
}

function fallbackStairCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  try {
    document.execCommand("copy");
    showStairAlert(stairLanguages[currentStairLanguage].copied, "success");
  } catch (err) {
    prompt(stairLanguages[currentStairLanguage].info, text);
  }

  document.body.removeChild(textarea);
}

// ========== مقداردهی اولیه ==========

document.addEventListener("DOMContentLoaded", function () {
  console.log("صفحه راه‌پله کاملاً بارگذاری شد");

  // شروع تایمر
  updateStairTime();
  setInterval(updateStairTime, 1000);

  // تنظیم رویدادها
  setupStairEventListeners();

  // بارگذاری زبان ذخیره شده
  const savedLang = localStorage.getItem("preferredStairLanguage");
  if (savedLang && stairLanguages[savedLang]) {
    document.getElementById("stairLanguageSelect").value = savedLang;
    changeStairLanguage(savedLang);
  }

  // بارگذاری واحد پول ذخیره شده
  const savedCurrency = localStorage.getItem("preferredStairCurrency");
  if (savedCurrency) {
    document.getElementById("stairCurrencySelect").value = savedCurrency;
    changeStairCurrencyType(savedCurrency);
  }

  // مخفی کردن فیلدهای پاگرد
  toggleLandingFields();

  // محاسبۀ اولیه
  setTimeout(() => {
    calculateStair();

    // بارگذاری آخرین محاسبه
    try {
      const saved = JSON.parse(
        localStorage.getItem("stairCalculations") || "[]",
      );
      if (saved.length > 0) {
        const last = saved[saved.length - 1];
        if (last && last.currency && last.currency !== currentStairCurrency) {
          document.getElementById("stairCurrencySelect").value = last.currency;
          changeStairCurrencyType(last.currency);
        }
      }
    } catch (e) {
      console.error("خطا در بارگذاری تاریخچه:", e);
    }
  }, 200);
});

function setupStairEventListeners() {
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
        calculateStair();
      }
    });
  });

  // ذخیره انتخاب واحد پول
  const currencySelect = document.getElementById("stairCurrencySelect");
  if (currencySelect) {
    currencySelect.addEventListener("change", function () {
      localStorage.setItem("preferredStairCurrency", this.value);
    });
  }

  // رویداد برای چک‌باکس پاگرد
  const hasLandingCheckbox = document.getElementById("hasLanding");
  if (hasLandingCheckbox) {
    hasLandingCheckbox.addEventListener("change", toggleLandingFields);
  }
}

// ========== توابع سراسری برای فراخوانی از HTML ==========
window.toggleStairDarkMode = toggleStairDarkMode;
window.updateStairExchangeRate = updateStairExchangeRate;
window.changeStairCurrencyType = changeStairCurrencyType;
window.changeStairLengthUnit = changeStairLengthUnit;
window.loadStairGradePreset = loadStairGradePreset;
window.toggleLandingFields = toggleLandingFields;
window.calculateStair = calculateStair;
window.convertStairVolumeUnits = convertStairVolumeUnits;
window.convertStairWeightUnits = convertStairWeightUnits;
window.showStairHistory = showStairHistory;
window.loadStairHistoryItem = loadStairHistoryItem;
window.saveStairCalculation = saveStairCalculation;
window.generateStairPDF = generateStairPDF;
window.shareStairResults = shareStairResults;
window.changeStairLanguage = changeStairLanguage;
