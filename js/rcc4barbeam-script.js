// ========== متغیرهای سراسری ==========
let currentRcc4barbeamCurrency = "AFN";
let rcc4barbeamExchangeRate = 85;
let rcc4barbeamChart = null;
let rcc4barbeamLastResults = null;

// پریست‌هایگرید کانکریت
const rcc4barbeamGradePresets = {
  m15: { cement: 1, sand: 2, aggregate: 4, name: "M15" },
  m20: { cement: 1, sand: 1.5, aggregate: 3, name: "M20" },
  m25: { cement: 1, sand: 1, aggregate: 2, name: "M25" },
  m30: { cement: 1, sand: 0.75, aggregate: 1.5, name: "M30" },
};

// نرخ‌های تبدیل حجم
const rcc4barbeamVolumeConversions = {
  m3: { factor: 1, name: { prs: "m³", pus: "m³", eng: "m³" } },
  ft3: { factor: 35.315, name: { prs: "ft³", pus: "ft³", eng: "ft³" } },
  yd3: { factor: 1.308, name: { prs: "yd³", pus: "yd³", eng: "yd³" } },
  brass: { factor: 0.1, name: { prs: "brass", pus: "brass", eng: "brass" } },
};

// نرخ‌های تبدیل وزن
const rcc4barbeamWeightConversions = {
  kg: { factor: 1, name: { prs: "kg", pus: "kg", eng: "kg" } },
  lb: { factor: 2.20462, name: { prs: "lb", pus: "lb", eng: "lb" } },
  tonne: { factor: 0.001, name: { prs: "تن", pus: "ټنه", eng: "tonne" } },
  usTon: {
    factor: 0.00110231,
    name: { prs: "تن امریکایی", pus: "امریکايي ټنه", eng: "US ton" },
  },
};

// چگالی مواد (kg/m³)
const rcc4barbeamDensities = {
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
function updateRcc4barbeamTime() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const ampm =
    hours >= 12
      ? currentRcc4barbeamLanguage === "eng"
        ? "PM"
        : currentRcc4barbeamLanguage === "pus"
          ? "غ.م"
          : "ب.ظ"
      : currentRcc4barbeamLanguage === "eng"
        ? "AM"
        : currentRcc4barbeamLanguage === "pus"
          ? "غ.و"
          : "ق.ظ";
  const hour12 = hours % 12 || 12;
  const timeString = `${hour12}:${minutes.toString().padStart(2, "0")} ${ampm}`;
  const timeElement = document.getElementById("currentTime");
  if (timeElement) timeElement.textContent = timeString;
}

// نمایش هشدار
function showRcc4barbeamAlert(message, type = "info", duration = 3000) {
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
function formatRcc4barbeamCurrency(amount) {
  if (amount === undefined || amount === null) return "-";
  if (currentRcc4barbeamCurrency === "AFN") {
    return amount.toFixed(2) + " ؋";
  } else {
    return "$" + amount.toFixed(2);
  }
}

// ========== توابع اصلی ==========

// تغییر نوع واحد پول
function changeRcc4barbeamCurrencyType(type) {
  currentRcc4barbeamCurrency = type;

  // به‌روزرسانی نمادها
  document
    .querySelectorAll(".currency-symbol, .currency-unit")
    .forEach((el) => {
      el.textContent = currentRcc4barbeamCurrency === "AFN" ? "؋" : "$";
    });

  if (rcc4barbeamLastResults) {
    calculateRcc4barbeam();
  }

  // ذخیره در localStorage
  localStorage.setItem("preferredRcc4barbeamCurrency", type);
}

// حالت تاریک
function toggleRcc4barbeamDarkMode() {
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
  if (rcc4barbeamChart) {
    const textColor = document.body.classList.contains("dark-mode")
      ? "#fff"
      : "#333";
    rcc4barbeamChart.options.plugins.legend.labels.color = textColor;
    rcc4barbeamChart.options.plugins.title.color = textColor;
    rcc4barbeamChart.update();
  }
}

// تغییر نرخ ارز
function updateRcc4barbeamExchangeRate() {
  const rateInput = document.getElementById("exchangeRate");
  if (rateInput) {
    rcc4barbeamExchangeRate = parseFloat(rateInput.value) || 85;
    if (rcc4barbeamLastResults) {
      calculateRcc4barbeam();
    }
  }
}

// تغییر واحد طول
function changeRcc4barbeamLengthUnit() {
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
function loadRcc4barbeamGradePreset() {
  const grade = document.getElementById("concreteGrade").value;

  if (grade === "custom") return;

  const preset = rcc4barbeamGradePresets[grade];
  if (!preset) return;

  document.getElementById("cementRatio").value = preset.cement;
  document.getElementById("sandRatio").value = preset.sand;
  document.getElementById("aggregateRatio").value = preset.aggregate;

  showRcc4barbeamAlert(
    rcc4barbeamLanguages[currentRcc4barbeamLanguage].success,
    "success",
  );
}

// ========== تابع اصلی محاسبه ==========

function calculateRcc4barbeam() {
  console.log("محاسبه بیم ۴ سیخ شروع شد...");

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

  const mainBarDia =
    parseFloat(document.getElementById("mainBarDia")?.value) || 15;
  const stirrupDia =
    parseFloat(document.getElementById("stirrupDia")?.value) || 12.7;
  const stirrupSpacing =
    parseFloat(document.getElementById("stirrupSpacing")?.value) || 150;
  const overlap = parseFloat(document.getElementById("overlap")?.value) || 0;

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
    showRcc4barbeamAlert(
      rcc4barbeamLanguages[currentRcc4barbeamLanguage].error,
      "error",
    );
    return;
  }

  if (cementRatio <= 0 || sandRatio <= 0 || aggregateRatio <= 0) {
    showRcc4barbeamAlert(
      rcc4barbeamLanguages[currentRcc4barbeamLanguage].error,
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
  const cementWeight = cementVolume * rcc4barbeamDensities.cement;
  const sandWeight = sandVolume * rcc4barbeamDensities.sand;
  const aggregateWeight = aggregateVolume * rcc4barbeamDensities.aggregate;
  const concreteWeight = beamVolume * rcc4barbeamDensities.concrete;

  // تعداد بوری‌های سیمنت
  const cementBags = cementWeight / cementBagWeight;

  // مقدار آب
  const waterVolume = (cementWeight * waterCementRatio) / 1000;
  const waterWeight = waterVolume * 1000;

  // مقدارadmixture
  const admixtureWeight = (cementWeight * admixturePercent) / 100;
  const admixtureVolume = admixtureWeight / rcc4barbeamDensities.admixture;

  // فارم ورک (برای بیم، سه طرف قالب بندی می‌شود)
  const formworkArea = (beamWidth + 2 * beamHeight) * beamLength * quantity;

  // ========== محاسبات فولاد ==========

  // ابعاد داخلی بیم (بعد از کسر پوشش کانکریت)
  const coreWidth = beamWidth - 2 * concreteCover;
  const coreHeight = beamHeight - 2 * concreteCover;

  // تعداد سیخ اصلی (برای بیم معمولاً ۴ عدد)
  const mainBarNos = 4;

  // طول برش سیخ اصلی (با احتساب هم‌پوشانی)
  const mainBarCutLength = (beamLength + overlap / 1000) * quantity;

  // وزن سیخ اصلی
  const mainBarWeight =
    mainBarCutLength *
    mainBarNos *
    steelDensityKgPerMm2PerM *
    Math.pow(mainBarDia, 2);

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
  const totalSteelWeight = mainBarWeight + stirrupWeight;

  // حجم فولاد
  const steelVolume = totalSteelWeight / rcc4barbeamDensities.steel;

  // ========== محاسبات قیمت ==========

  let cementCost,
    sandCost,
    aggregateCost,
    concreteCost,
    steelCost,
    formworkCost,
    totalCost;

  if (currentRcc4barbeamCurrency === "AFN") {
    cementCost = cementBags * cementBagRate;
    sandCost = sandVolume * sandRate;
    aggregateCost = aggregateVolume * aggregateRate;
    concreteCost = beamVolume * concreteRate;
    steelCost = totalSteelWeight * steelRate;
    formworkCost = formworkArea * formworkRate;
  } else {
    cementCost = (cementBags * cementBagRate) / rcc4barbeamExchangeRate;
    sandCost = (sandVolume * sandRate) / rcc4barbeamExchangeRate;
    aggregateCost = (aggregateVolume * aggregateRate) / rcc4barbeamExchangeRate;
    concreteCost = (beamVolume * concreteRate) / rcc4barbeamExchangeRate;
    steelCost = (totalSteelWeight * steelRate) / rcc4barbeamExchangeRate;
    formworkCost = (formworkArea * formworkRate) / rcc4barbeamExchangeRate;
  }

  const materialsCost =
    cementCost + sandCost + aggregateCost + steelCost + formworkCost;
  const perM3Cost = beamVolume > 0 ? materialsCost / beamVolume : 0;
  totalCost = materialsCost;

  // ذخیره نتایج
  rcc4barbeamLastResults = {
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
    mainBarCutLength,
    mainBarNos,
    mainBarWeight,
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
    mainBarDia,
    beamType,
  };

  console.log("نتایج بیم ۴ سیخ:", rcc4barbeamLastResults);

  // به‌روزرسانی جداول
  updateRcc4barbeamResultsTables(rcc4barbeamLastResults);

  // به‌روزرسانی نمودار
  setTimeout(
    () =>
      updateRcc4barbeamChart(
        cementCost,
        sandCost,
        aggregateCost,
        steelCost,
        formworkCost,
      ),
    100,
  );

  showRcc4barbeamAlert(
    rcc4barbeamLanguages[currentRcc4barbeamLanguage].success,
    "success",
  );
}

// ========== به‌روزرسانی جداول ==========

function updateRcc4barbeamResultsTables(results) {
  if (!results) return;

  // جدول فولاد
  document.getElementById("steelVolume").textContent =
    results.steelVolume.toFixed(3);
  document.getElementById("mainBarCutLength").textContent =
    results.mainBarCutLength.toFixed(2);
  document.getElementById("mainBarNos").textContent = results.mainBarNos;
  document.getElementById("mainBarWeight").textContent =
    results.mainBarWeight.toFixed(0);
  document.getElementById("stirrupCutLength").textContent =
    results.stirrupCutLength.toFixed(2);
  document.getElementById("stirrupNos").textContent = results.stirrupNos;
  document.getElementById("stirrupWeight").textContent =
    results.stirrupWeight.toFixed(0);
  document.getElementById("totalSteelWeight").textContent =
    results.totalSteelWeight.toFixed(0);
  document.getElementById("totalSteelCost").textContent =
    formatRcc4barbeamCurrency(results.totalSteelCost);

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
    formatRcc4barbeamCurrency(results.concreteCost);
  document.getElementById("cementCost").textContent = formatRcc4barbeamCurrency(
    results.cementCost,
  );
  document.getElementById("sandCost").textContent = formatRcc4barbeamCurrency(
    results.sandCost,
  );
  document.getElementById("aggregateCost").textContent =
    formatRcc4barbeamCurrency(results.aggregateCost);
  document.getElementById("steelCost").textContent = formatRcc4barbeamCurrency(
    results.steelCost,
  );
  document.getElementById("formworkCost").textContent =
    formatRcc4barbeamCurrency(results.formworkCost);
  document.getElementById("perM3Cost").textContent = formatRcc4barbeamCurrency(
    results.perM3Cost,
  );
  document.getElementById("totalCost").textContent = formatRcc4barbeamCurrency(
    results.totalCost,
  );
}

// ========== نمودار ==========

function updateRcc4barbeamChart(
  cementCost,
  sandCost,
  aggregateCost,
  steelCost,
  formworkCost,
) {
  const canvas = document.getElementById("rcc4barbeamCostChart");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  if (rcc4barbeamChart) {
    rcc4barbeamChart.destroy();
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

  const trans = rcc4barbeamLanguages[currentRcc4barbeamLanguage];

  rcc4barbeamChart = new Chart(ctx, {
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
            "#16a085",
            "#3498db",
            "#e67e22",
            "#95a5a6",
            "#f1c40f",
          ],
          hoverBackgroundColor: [
            "#1abc9c",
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
              return `${label}: ${formatRcc4barbeamCurrency(value)} (${percentage}%)`;
            },
          },
        },
      },
    },
  });
}

// ========== تبدیل واحدها ==========

let currentRcc4barbeamVolumeUnit = "m3";
let currentRcc4barbeamWeightUnit = "kg";

function convertRcc4barbeamVolumeUnits() {
  if (!rcc4barbeamLastResults) {
    showRcc4barbeamAlert(
      rcc4barbeamLanguages[currentRcc4barbeamLanguage].warning,
      "warning",
    );
    return;
  }

  const units = ["m3", "ft3", "yd3", "brass"];
  const nextIndex =
    (units.indexOf(currentRcc4barbeamVolumeUnit) + 1) % units.length;
  currentRcc4barbeamVolumeUnit = units[nextIndex];

  const conv = rcc4barbeamVolumeConversions[currentRcc4barbeamVolumeUnit];
  const unitName = conv.name[currentRcc4barbeamLanguage];
  const factor = conv.factor;

  const message =
    `${rcc4barbeamLanguages[currentRcc4barbeamLanguage].clickToConvertVolume}:\n\n` +
    `${rcc4barbeamLanguages[currentRcc4barbeamLanguage].volume}: ${(rcc4barbeamLastResults.beamVolume * factor).toFixed(3)} ${unitName}\n` +
    `${rcc4barbeamLanguages[currentRcc4barbeamLanguage].dryVolume}: ${(rcc4barbeamLastResults.dryVolume * factor).toFixed(3)} ${unitName}\n` +
    `${rcc4barbeamLanguages[currentRcc4barbeamLanguage].cementVolume}: ${(rcc4barbeamLastResults.cementVolume * factor).toFixed(3)} ${unitName}\n` +
    `${rcc4barbeamLanguages[currentRcc4barbeamLanguage].sandVolume}: ${(rcc4barbeamLastResults.sandVolume * factor).toFixed(3)} ${unitName}\n` +
    `${rcc4barbeamLanguages[currentRcc4barbeamLanguage].aggregateVolume}: ${(rcc4barbeamLastResults.aggregateVolume * factor).toFixed(3)} ${unitName}`;

  showRcc4barbeamAlert(message, "info", 5000);
}

function convertRcc4barbeamWeightUnits() {
  if (!rcc4barbeamLastResults) {
    showRcc4barbeamAlert(
      rcc4barbeamLanguages[currentRcc4barbeamLanguage].warning,
      "warning",
    );
    return;
  }

  const units = ["kg", "lb", "tonne", "usTon"];
  const nextIndex =
    (units.indexOf(currentRcc4barbeamWeightUnit) + 1) % units.length;
  currentRcc4barbeamWeightUnit = units[nextIndex];

  const conv = rcc4barbeamWeightConversions[currentRcc4barbeamWeightUnit];
  const unitName = conv.name[currentRcc4barbeamLanguage];
  const factor = conv.factor;

  const message =
    `${rcc4barbeamLanguages[currentRcc4barbeamLanguage].clickToConvertWeight}:\n\n` +
    `${rcc4barbeamLanguages[currentRcc4barbeamLanguage].concreteWeight}: ${(rcc4barbeamLastResults.concreteWeight * factor).toFixed(2)} ${unitName}\n` +
    `${rcc4barbeamLanguages[currentRcc4barbeamLanguage].cementWeight}: ${(rcc4barbeamLastResults.cementWeight * factor).toFixed(2)} ${unitName}\n` +
    `${rcc4barbeamLanguages[currentRcc4barbeamLanguage].sandWeight}: ${(rcc4barbeamLastResults.sandWeight * factor).toFixed(2)} ${unitName}\n` +
    `${rcc4barbeamLanguages[currentRcc4barbeamLanguage].aggregateWeight}: ${(rcc4barbeamLastResults.aggregateWeight * factor).toFixed(2)} ${unitName}\n` +
    `${rcc4barbeamLanguages[currentRcc4barbeamLanguage].steelWeight}: ${(rcc4barbeamLastResults.totalSteelWeight * factor).toFixed(2)} ${unitName}`;

  showRcc4barbeamAlert(message, "info", 5000);
}

// ========== تاریخچه ==========

function showRcc4barbeamHistory() {
  const saved = JSON.parse(
    localStorage.getItem("rcc4barbeamCalculations") || "[]",
  );
  const modalBody = document.getElementById("rcc4barbeamHistoryModalBody");
  const modalTitle = document.getElementById("historyModalTitle");

  if (!modalBody) return;

  if (modalTitle) {
    modalTitle.textContent =
      rcc4barbeamLanguages[currentRcc4barbeamLanguage].history;
  }

  if (saved.length === 0) {
    modalBody.innerHTML = `<p class="text-center text-muted my-3">${rcc4barbeamLanguages[currentRcc4barbeamLanguage].noHistory}</p>`;
  } else {
    let html = "";
    saved
      .slice()
      .reverse()
      .forEach((calc, index) => {
        const actualIndex = saved.length - 1 - index;
        const date = calc.date || new Date().toLocaleString();
        html += `
                <div class="history-item" onclick="loadRcc4barbeamHistoryItem(${actualIndex})">
                    <div>
                        <small class="text-muted">${date}</small>
                        <div><strong>${calc.results?.beamVolume?.toFixed(2) || 0} m³</strong></div>
                        <div><small>Steel: ${calc.results?.totalSteelWeight?.toFixed(0) || 0} kg</small></div>
                    </div>
                    <div class="text-left">
                        <span class="badge" style="background-color: #16a085;">${calc.currency || "AFN"}</span>
                        <div>${formatRcc4barbeamCurrency(calc.results?.totalCost || 0)}</div>
                    </div>
                </div>
            `;
      });
    modalBody.innerHTML = html;
  }

  // نمایش مودال با Bootstrap
  try {
    const modal = new bootstrap.Modal(
      document.getElementById("rcc4barbeamHistoryModal"),
    );
    modal.show();
  } catch (e) {
    console.error("خطا در نمایش مودال:", e);
  }
}

function loadRcc4barbeamHistoryItem(index) {
  const saved = JSON.parse(
    localStorage.getItem("rcc4barbeamCalculations") || "[]",
  );
  const calc = saved[index];

  if (!calc || !calc.results) return;

  // بستن مودال
  try {
    const modal = bootstrap.Modal.getInstance(
      document.getElementById("rcc4barbeamHistoryModal"),
    );
    if (modal) modal.hide();
  } catch (e) {
    console.error("خطا در بستن مودال:", e);
  }

  // تنظیم واحد پول
  if (calc.currency === "USD" && currentRcc4barbeamCurrency === "AFN") {
    document.getElementById("rcc4barbeamCurrencySelect").value = "USD";
    changeRcc4barbeamCurrencyType("USD");
  } else if (calc.currency === "AFN" && currentRcc4barbeamCurrency === "USD") {
    document.getElementById("rcc4barbeamCurrencySelect").value = "AFN";
    changeRcc4barbeamCurrencyType("AFN");
  }

  rcc4barbeamLastResults = calc.results;
  updateRcc4barbeamResultsTables(rcc4barbeamLastResults);
  updateRcc4barbeamChart(
    rcc4barbeamLastResults.cementCost,
    rcc4barbeamLastResults.sandCost,
    rcc4barbeamLastResults.aggregateCost,
    rcc4barbeamLastResults.steelCost,
    rcc4barbeamLastResults.formworkCost,
  );

  showRcc4barbeamAlert(
    rcc4barbeamLanguages[currentRcc4barbeamLanguage].loaded,
    "success",
  );
}

function saveRcc4barbeamCalculation() {
  if (!rcc4barbeamLastResults) {
    showRcc4barbeamAlert(
      rcc4barbeamLanguages[currentRcc4barbeamLanguage].warning,
      "warning",
    );
    return;
  }

  const saved = JSON.parse(
    localStorage.getItem("rcc4barbeamCalculations") || "[]",
  );
  const calculation = {
    date: new Date().toLocaleString(
      currentRcc4barbeamLanguage === "eng" ? "en-US" : "fa-IR",
    ),
    results: { ...rcc4barbeamLastResults },
    currency: currentRcc4barbeamCurrency,
  };

  saved.push(calculation);

  // محدود کردن به 30 مورد آخر
  if (saved.length > 30) {
    saved.splice(0, saved.length - 30);
  }

  localStorage.setItem("rcc4barbeamCalculations", JSON.stringify(saved));
  showRcc4barbeamAlert(
    rcc4barbeamLanguages[currentRcc4barbeamLanguage].saved,
    "success",
  );
}

// ========== PDF ==========

function generateRcc4barbeamPDF() {
  if (!rcc4barbeamLastResults) {
    showRcc4barbeamAlert(
      rcc4barbeamLanguages[currentRcc4barbeamLanguage].warning,
      "warning",
    );
    return;
  }

  if (typeof html2pdf === "undefined") {
    showRcc4barbeamAlert(
      rcc4barbeamLanguages[currentRcc4barbeamLanguage].pdfError,
      "error",
    );
    return;
  }

  const element = document.getElementById("calculator-card");
  if (!element) return;

  const opt = {
    margin: [0.5, 0.5, 0.5, 0.5],
    filename: `rcc4barbeam_calculation_${new Date().getTime()}.pdf`,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, logging: false },
    jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
  };

  showRcc4barbeamAlert(
    rcc4barbeamLanguages[currentRcc4barbeamLanguage].loading,
    "info",
    2000,
  );

  try {
    html2pdf().set(opt).from(element).save();
  } catch (error) {
    console.error("خطا در ساخت PDF:", error);
    showRcc4barbeamAlert(
      rcc4barbeamLanguages[currentRcc4barbeamLanguage].pdfError,
      "error",
    );
  }
}

// ========== اشتراک‌گذاری ==========

function shareRcc4barbeamResults() {
  if (!rcc4barbeamLastResults) {
    showRcc4barbeamAlert(
      rcc4barbeamLanguages[currentRcc4barbeamLanguage].warning,
      "warning",
    );
    return;
  }

  const trans = rcc4barbeamLanguages[currentRcc4barbeamLanguage];

  const beamTypeMap = {
    simplySupported: trans.simplySupported,
    cantilever: trans.cantilever,
    continuous: trans.continuous,
  };

  const beamType =
    document.getElementById("beamType")?.value || "simplySupported";

  const text = `
🏗️ ${trans.appTitle} (${beamTypeMap[beamType]})
📅 ${new Date().toLocaleString()}
==================
📐 ${trans.volume}: ${rcc4barbeamLastResults.beamVolume.toFixed(3)} m³
🪨 ${trans.cementBags}: ${rcc4barbeamLastResults.cementBags.toFixed(1)} ${trans.bags}
🪨 ${trans.sandVolume}: ${rcc4barbeamLastResults.sandVolume.toFixed(3)} m³
🪨 ${trans.aggregateVolume}: ${rcc4barbeamLastResults.aggregateVolume.toFixed(3)} m³
⚙️ Main Bars (${rcc4barbeamLastResults.mainBarDia}mm): ${rcc4barbeamLastResults.mainBarNos} × ${rcc4barbeamLastResults.mainBarWeight.toFixed(0)} kg
⚙️ Stirrups: ${rcc4barbeamLastResults.stirrupNos} × ${rcc4barbeamLastResults.stirrupWeight.toFixed(0)} kg
⚖️ ${trans.totalSteelWeight}: ${rcc4barbeamLastResults.totalSteelWeight.toFixed(0)} kg
==================
💰 ${trans.cementCost}: ${formatRcc4barbeamCurrency(rcc4barbeamLastResults.cementCost)}
💰 ${trans.sandCost}: ${formatRcc4barbeamCurrency(rcc4barbeamLastResults.sandCost)}
💰 ${trans.aggregateCost}: ${formatRcc4barbeamCurrency(rcc4barbeamLastResults.aggregateCost)}
💰 ${trans.steelCost}: ${formatRcc4barbeamCurrency(rcc4barbeamLastResults.steelCost)}
💰 ${trans.formworkCost}: ${formatRcc4barbeamCurrency(rcc4barbeamLastResults.formworkCost)}
💵 ${trans.totalCost}: ${formatRcc4barbeamCurrency(rcc4barbeamLastResults.totalCost)}
💵 ${trans.perCubicMeterCost}: ${formatRcc4barbeamCurrency(rcc4barbeamLastResults.perM3Cost)}
==================
📱 ${trans.appTitle}
    `;

  if (navigator.share) {
    navigator
      .share({
        title: trans.appTitle,
        text: text,
      })
      .catch(() => copyRcc4barbeamToClipboard(text));
  } else {
    copyRcc4barbeamToClipboard(text);
  }
}

function copyRcc4barbeamToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        showRcc4barbeamAlert(
          rcc4barbeamLanguages[currentRcc4barbeamLanguage].copied,
          "success",
        );
      })
      .catch(() => {
        fallbackRcc4barbeamCopy(text);
      });
  } else {
    fallbackRcc4barbeamCopy(text);
  }
}

function fallbackRcc4barbeamCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  try {
    document.execCommand("copy");
    showRcc4barbeamAlert(
      rcc4barbeamLanguages[currentRcc4barbeamLanguage].copied,
      "success",
    );
  } catch (err) {
    prompt(rcc4barbeamLanguages[currentRcc4barbeamLanguage].info, text);
  }

  document.body.removeChild(textarea);
}

// ========== مقداردهی اولیه ==========

document.addEventListener("DOMContentLoaded", function () {
  console.log("صفحه بیم ۴ سیخ کاملاً بارگذاری شد");

  // شروع تایمر
  updateRcc4barbeamTime();
  setInterval(updateRcc4barbeamTime, 1000);

  // تنظیم رویدادها
  setupRcc4barbeamEventListeners();

  // بارگذاری زبان ذخیره شده
  const savedLang = localStorage.getItem("preferredRcc4barbeamLanguage");
  if (savedLang && rcc4barbeamLanguages[savedLang]) {
    document.getElementById("rcc4barbeamLanguageSelect").value = savedLang;
    changeRcc4barbeamLanguage(savedLang);
  }

  // بارگذاری واحد پول ذخیره شده
  const savedCurrency = localStorage.getItem("preferredRcc4barbeamCurrency");
  if (savedCurrency) {
    document.getElementById("rcc4barbeamCurrencySelect").value = savedCurrency;
    changeRcc4barbeamCurrencyType(savedCurrency);
  }

  // محاسبۀ اولیه
  setTimeout(() => {
    calculateRcc4barbeam();

    // بارگذاری آخرین محاسبه
    try {
      const saved = JSON.parse(
        localStorage.getItem("rcc4barbeamCalculations") || "[]",
      );
      if (saved.length > 0) {
        const last = saved[saved.length - 1];
        if (
          last &&
          last.currency &&
          last.currency !== currentRcc4barbeamCurrency
        ) {
          document.getElementById("rcc4barbeamCurrencySelect").value =
            last.currency;
          changeRcc4barbeamCurrencyType(last.currency);
        }
      }
    } catch (e) {
      console.error("خطا در بارگذاری تاریخچه:", e);
    }
  }, 200);
});

function setupRcc4barbeamEventListeners() {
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
        calculateRcc4barbeam();
      }
    });
  });

  // ذخیره انتخاب واحد پول
  const currencySelect = document.getElementById("rcc4barbeamCurrencySelect");
  if (currencySelect) {
    currencySelect.addEventListener("change", function () {
      localStorage.setItem("preferredRcc4barbeamCurrency", this.value);
    });
  }
}

// ========== توابع سراسری برای فراخوانی از HTML ==========
window.toggleRcc4barbeamDarkMode = toggleRcc4barbeamDarkMode;
window.updateRcc4barbeamExchangeRate = updateRcc4barbeamExchangeRate;
window.changeRcc4barbeamCurrencyType = changeRcc4barbeamCurrencyType;
window.changeRcc4barbeamLengthUnit = changeRcc4barbeamLengthUnit;
window.loadRcc4barbeamGradePreset = loadRcc4barbeamGradePreset;
window.calculateRcc4barbeam = calculateRcc4barbeam;
window.convertRcc4barbeamVolumeUnits = convertRcc4barbeamVolumeUnits;
window.convertRcc4barbeamWeightUnits = convertRcc4barbeamWeightUnits;
window.showRcc4barbeamHistory = showRcc4barbeamHistory;
window.loadRcc4barbeamHistoryItem = loadRcc4barbeamHistoryItem;
window.saveRcc4barbeamCalculation = saveRcc4barbeamCalculation;
window.generateRcc4barbeamPDF = generateRcc4barbeamPDF;
window.shareRcc4barbeamResults = shareRcc4barbeamResults;
window.changeRcc4barbeamLanguage = changeRcc4barbeamLanguage;
