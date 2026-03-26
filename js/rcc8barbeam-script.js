// ========== متغیرهای سراسری ==========
let currentRcc8barbeamCurrency = "AFN";
let rcc8barbeamExchangeRate = 85;
let rcc8barbeamChart = null;
let rcc8barbeamLastResults = null;

// پریست‌هایگرید کانکریت
const rcc8barbeamGradePresets = {
  m15: { cement: 1, sand: 2, aggregate: 4, name: "M15" },
  m20: { cement: 1, sand: 1.5, aggregate: 3, name: "M20" },
  m25: { cement: 1, sand: 1, aggregate: 2, name: "M25" },
  m30: { cement: 1, sand: 0.75, aggregate: 1.5, name: "M30" },
};

// نرخ‌های تبدیل حجم
const rcc8barbeamVolumeConversions = {
  m3: { factor: 1, name: { prs: "m³", pus: "m³", eng: "m³" } },
  ft3: { factor: 35.315, name: { prs: "ft³", pus: "ft³", eng: "ft³" } },
  yd3: { factor: 1.308, name: { prs: "yd³", pus: "yd³", eng: "yd³" } },
  brass: { factor: 0.1, name: { prs: "brass", pus: "brass", eng: "brass" } },
};

// نرخ‌های تبدیل وزن
const rcc8barbeamWeightConversions = {
  kg: { factor: 1, name: { prs: "kg", pus: "kg", eng: "kg" } },
  lb: { factor: 2.20462, name: { prs: "lb", pus: "lb", eng: "lb" } },
  tonne: { factor: 0.001, name: { prs: "تن", pus: "ټنه", eng: "tonne" } },
  usTon: {
    factor: 0.00110231,
    name: { prs: "تن امریکایی", pus: "امریکايي ټنه", eng: "US ton" },
  },
};

// چگالی مواد (kg/m³)
const rcc8barbeamDensities = {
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
function updateRcc8barbeamTime() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const ampm =
    hours >= 12
      ? currentRcc8barbeamLanguage === "eng"
        ? "PM"
        : currentRcc8barbeamLanguage === "pus"
          ? "غ.م"
          : "ب.ظ"
      : currentRcc8barbeamLanguage === "eng"
        ? "AM"
        : currentRcc8barbeamLanguage === "pus"
          ? "غ.و"
          : "ق.ظ";
  const hour12 = hours % 12 || 12;
  const timeString = `${hour12}:${minutes.toString().padStart(2, "0")} ${ampm}`;
  const timeElement = document.getElementById("currentTime");
  if (timeElement) timeElement.textContent = timeString;
}

// نمایش هشدار
function showRcc8barbeamAlert(message, type = "info", duration = 3000) {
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
function formatRcc8barbeamCurrency(amount) {
  if (amount === undefined || amount === null) return "-";
  if (currentRcc8barbeamCurrency === "AFN") {
    return amount.toFixed(2) + " ؋";
  } else {
    return "$" + amount.toFixed(2);
  }
}

// ========== توابع اصلی ==========

// تغییر نوع واحد پول
function changeRcc8barbeamCurrencyType(type) {
  currentRcc8barbeamCurrency = type;

  // به‌روزرسانی نمادها
  document
    .querySelectorAll(".currency-symbol, .currency-unit")
    .forEach((el) => {
      el.textContent = currentRcc8barbeamCurrency === "AFN" ? "؋" : "$";
    });

  if (rcc8barbeamLastResults) {
    calculateRcc8barbeam();
  }

  // ذخیره در localStorage
  localStorage.setItem("preferredRcc8barbeamCurrency", type);
}

// حالت تاریک
function toggleRcc8barbeamDarkMode() {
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
  if (rcc8barbeamChart) {
    const textColor = document.body.classList.contains("dark-mode")
      ? "#fff"
      : "#333";
    rcc8barbeamChart.options.plugins.legend.labels.color = textColor;
    rcc8barbeamChart.options.plugins.title.color = textColor;
    rcc8barbeamChart.update();
  }
}

// تغییر نرخ ارز
function updateRcc8barbeamExchangeRate() {
  const rateInput = document.getElementById("exchangeRate");
  if (rateInput) {
    rcc8barbeamExchangeRate = parseFloat(rateInput.value) || 85;
    if (rcc8barbeamLastResults) {
      calculateRcc8barbeam();
    }
  }
}

// تغییر واحد طول
function changeRcc8barbeamLengthUnit() {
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
function loadRcc8barbeamGradePreset() {
  const grade = document.getElementById("concreteGrade").value;

  if (grade === "custom") return;

  const preset = rcc8barbeamGradePresets[grade];
  if (!preset) return;

  document.getElementById("cementRatio").value = preset.cement;
  document.getElementById("sandRatio").value = preset.sand;
  document.getElementById("aggregateRatio").value = preset.aggregate;

  showRcc8barbeamAlert(
    rcc8barbeamLanguages[currentRcc8barbeamLanguage].success,
    "success",
  );
}

// ========== تابع اصلی محاسبه ==========

function calculateRcc8barbeam() {
  console.log("محاسبه بیم ۸ سیخ شروع شد...");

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
    parseFloat(document.getElementById("mainBarDia")?.value) || 18;
  const stirrupDia =
    parseFloat(document.getElementById("stirrupDia")?.value) || 12.7;
  const stirrupSpacing =
    parseFloat(document.getElementById("stirrupSpacing")?.value) || 150;
  const overlap = parseFloat(document.getElementById("overlap")?.value) || 0;

  const barArrangement =
    document.getElementById("barArrangement")?.value || "fourBottomFourTop";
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
    showRcc8barbeamAlert(
      rcc8barbeamLanguages[currentRcc8barbeamLanguage].error,
      "error",
    );
    return;
  }

  if (cementRatio <= 0 || sandRatio <= 0 || aggregateRatio <= 0) {
    showRcc8barbeamAlert(
      rcc8barbeamLanguages[currentRcc8barbeamLanguage].error,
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
  const cementWeight = cementVolume * rcc8barbeamDensities.cement;
  const sandWeight = sandVolume * rcc8barbeamDensities.sand;
  const aggregateWeight = aggregateVolume * rcc8barbeamDensities.aggregate;
  const concreteWeight = beamVolume * rcc8barbeamDensities.concrete;

  // تعداد بوری‌های سیمنت
  const cementBags = cementWeight / cementBagWeight;

  // مقدار آب
  const waterVolume = (cementWeight * waterCementRatio) / 1000;
  const waterWeight = waterVolume * 1000;

  // مقدارadmixture
  const admixtureWeight = (cementWeight * admixturePercent) / 100;
  const admixtureVolume = admixtureWeight / rcc8barbeamDensities.admixture;

  // فارم ورک (برای بیم، سه طرف قالب بندی می‌شود)
  const formworkArea = (beamWidth + 2 * beamHeight) * beamLength * quantity;

  // ========== محاسبات فولاد ==========

  // ابعاد داخلی بیم (بعد از کسر پوشش کانکریت)
  const coreWidth = beamWidth - 2 * concreteCover;
  const coreHeight = beamHeight - 2 * concreteCover;

  // تعیین تعداد سیخها بر اساس چیدمان
  let mainBarNos = 8; // پیش‌فرض

  if (barArrangement === "fourBottomFourTop") {
    mainBarNos = 8; // 4 پایین + 4 بالا
  } else if (barArrangement === "fiveBottomThreeTop") {
    mainBarNos = 8; // 5 پایین + 3 بالا
  } else if (barArrangement === "threeBottomFiveTop") {
    mainBarNos = 8; // 3 پایین + 5 بالا
  } else if (barArrangement === "sixBottomTwoTop") {
    mainBarNos = 8; // 6 پایین + 2 بالا
  } else if (barArrangement === "twoBottomSixTop") {
    mainBarNos = 8; // 2 پایین + 6 بالا
  }

  // طول برش سیخ (با احتساب هم‌پوشانی)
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
  const steelVolume = totalSteelWeight / rcc8barbeamDensities.steel;

  // ========== محاسبات قیمت ==========

  let cementCost,
    sandCost,
    aggregateCost,
    concreteCost,
    steelCost,
    formworkCost,
    totalCost;

  if (currentRcc8barbeamCurrency === "AFN") {
    cementCost = cementBags * cementBagRate;
    sandCost = sandVolume * sandRate;
    aggregateCost = aggregateVolume * aggregateRate;
    concreteCost = beamVolume * concreteRate;
    steelCost = totalSteelWeight * steelRate;
    formworkCost = formworkArea * formworkRate;
  } else {
    cementCost = (cementBags * cementBagRate) / rcc8barbeamExchangeRate;
    sandCost = (sandVolume * sandRate) / rcc8barbeamExchangeRate;
    aggregateCost = (aggregateVolume * aggregateRate) / rcc8barbeamExchangeRate;
    concreteCost = (beamVolume * concreteRate) / rcc8barbeamExchangeRate;
    steelCost = (totalSteelWeight * steelRate) / rcc8barbeamExchangeRate;
    formworkCost = (formworkArea * formworkRate) / rcc8barbeamExchangeRate;
  }

  const materialsCost =
    cementCost + sandCost + aggregateCost + steelCost + formworkCost;
  const perM3Cost = beamVolume > 0 ? materialsCost / beamVolume : 0;
  totalCost = materialsCost;

  // ذخیره نتایج
  rcc8barbeamLastResults = {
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

  console.log("نتایج بیم ۸ سیخ:", rcc8barbeamLastResults);

  // به‌روزرسانی جداول
  updateRcc8barbeamResultsTables(rcc8barbeamLastResults);

  // به‌روزرسانی نمودار
  setTimeout(
    () =>
      updateRcc8barbeamChart(
        cementCost,
        sandCost,
        aggregateCost,
        steelCost,
        formworkCost,
      ),
    100,
  );

  showRcc8barbeamAlert(
    rcc8barbeamLanguages[currentRcc8barbeamLanguage].success,
    "success",
  );
}

// ========== به‌روزرسانی جداول ==========

function updateRcc8barbeamResultsTables(results) {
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
    formatRcc8barbeamCurrency(results.totalSteelCost);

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
    formatRcc8barbeamCurrency(results.concreteCost);
  document.getElementById("cementCost").textContent = formatRcc8barbeamCurrency(
    results.cementCost,
  );
  document.getElementById("sandCost").textContent = formatRcc8barbeamCurrency(
    results.sandCost,
  );
  document.getElementById("aggregateCost").textContent =
    formatRcc8barbeamCurrency(results.aggregateCost);
  document.getElementById("steelCost").textContent = formatRcc8barbeamCurrency(
    results.steelCost,
  );
  document.getElementById("formworkCost").textContent =
    formatRcc8barbeamCurrency(results.formworkCost);
  document.getElementById("perM3Cost").textContent = formatRcc8barbeamCurrency(
    results.perM3Cost,
  );
  document.getElementById("totalCost").textContent = formatRcc8barbeamCurrency(
    results.totalCost,
  );
}

// ========== نمودار ==========

function updateRcc8barbeamChart(
  cementCost,
  sandCost,
  aggregateCost,
  steelCost,
  formworkCost,
) {
  const canvas = document.getElementById("rcc8barbeamCostChart");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  if (rcc8barbeamChart) {
    rcc8barbeamChart.destroy();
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

  const trans = rcc8barbeamLanguages[currentRcc8barbeamLanguage];

  rcc8barbeamChart = new Chart(ctx, {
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
            "#9b59b6",
            "#3498db",
            "#e67e22",
            "#95a5a6",
            "#f1c40f",
          ],
          hoverBackgroundColor: [
            "#b584c4",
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
              return `${label}: ${formatRcc8barbeamCurrency(value)} (${percentage}%)`;
            },
          },
        },
      },
    },
  });
}

// ========== تبدیل واحدها ==========

let currentRcc8barbeamVolumeUnit = "m3";
let currentRcc8barbeamWeightUnit = "kg";

function convertRcc8barbeamVolumeUnits() {
  if (!rcc8barbeamLastResults) {
    showRcc8barbeamAlert(
      rcc8barbeamLanguages[currentRcc8barbeamLanguage].warning,
      "warning",
    );
    return;
  }

  const units = ["m3", "ft3", "yd3", "brass"];
  const nextIndex =
    (units.indexOf(currentRcc8barbeamVolumeUnit) + 1) % units.length;
  currentRcc8barbeamVolumeUnit = units[nextIndex];

  const conv = rcc8barbeamVolumeConversions[currentRcc8barbeamVolumeUnit];
  const unitName = conv.name[currentRcc8barbeamLanguage];
  const factor = conv.factor;

  const message =
    `${rcc8barbeamLanguages[currentRcc8barbeamLanguage].clickToConvertVolume}:\n\n` +
    `${rcc8barbeamLanguages[currentRcc8barbeamLanguage].volume}: ${(rcc8barbeamLastResults.beamVolume * factor).toFixed(3)} ${unitName}\n` +
    `${rcc8barbeamLanguages[currentRcc8barbeamLanguage].dryVolume}: ${(rcc8barbeamLastResults.dryVolume * factor).toFixed(3)} ${unitName}\n` +
    `${rcc8barbeamLanguages[currentRcc8barbeamLanguage].cementVolume}: ${(rcc8barbeamLastResults.cementVolume * factor).toFixed(3)} ${unitName}\n` +
    `${rcc8barbeamLanguages[currentRcc8barbeamLanguage].sandVolume}: ${(rcc8barbeamLastResults.sandVolume * factor).toFixed(3)} ${unitName}\n` +
    `${rcc8barbeamLanguages[currentRcc8barbeamLanguage].aggregateVolume}: ${(rcc8barbeamLastResults.aggregateVolume * factor).toFixed(3)} ${unitName}`;

  showRcc8barbeamAlert(message, "info", 5000);
}

function convertRcc8barbeamWeightUnits() {
  if (!rcc8barbeamLastResults) {
    showRcc8barbeamAlert(
      rcc8barbeamLanguages[currentRcc8barbeamLanguage].warning,
      "warning",
    );
    return;
  }

  const units = ["kg", "lb", "tonne", "usTon"];
  const nextIndex =
    (units.indexOf(currentRcc8barbeamWeightUnit) + 1) % units.length;
  currentRcc8barbeamWeightUnit = units[nextIndex];

  const conv = rcc8barbeamWeightConversions[currentRcc8barbeamWeightUnit];
  const unitName = conv.name[currentRcc8barbeamLanguage];
  const factor = conv.factor;

  const message =
    `${rcc8barbeamLanguages[currentRcc8barbeamLanguage].clickToConvertWeight}:\n\n` +
    `${rcc8barbeamLanguages[currentRcc8barbeamLanguage].concreteWeight}: ${(rcc8barbeamLastResults.concreteWeight * factor).toFixed(2)} ${unitName}\n` +
    `${rcc8barbeamLanguages[currentRcc8barbeamLanguage].cementWeight}: ${(rcc8barbeamLastResults.cementWeight * factor).toFixed(2)} ${unitName}\n` +
    `${rcc8barbeamLanguages[currentRcc8barbeamLanguage].sandWeight}: ${(rcc8barbeamLastResults.sandWeight * factor).toFixed(2)} ${unitName}\n` +
    `${rcc8barbeamLanguages[currentRcc8barbeamLanguage].aggregateWeight}: ${(rcc8barbeamLastResults.aggregateWeight * factor).toFixed(2)} ${unitName}\n` +
    `${rcc8barbeamLanguages[currentRcc8barbeamLanguage].steelWeight}: ${(rcc8barbeamLastResults.totalSteelWeight * factor).toFixed(2)} ${unitName}`;

  showRcc8barbeamAlert(message, "info", 5000);
}

// ========== تاریخچه ==========

function showRcc8barbeamHistory() {
  const saved = JSON.parse(
    localStorage.getItem("rcc8barbeamCalculations") || "[]",
  );
  const modalBody = document.getElementById("rcc8barbeamHistoryModalBody");
  const modalTitle = document.getElementById("historyModalTitle");

  if (!modalBody) return;

  if (modalTitle) {
    modalTitle.textContent =
      rcc8barbeamLanguages[currentRcc8barbeamLanguage].history;
  }

  if (saved.length === 0) {
    modalBody.innerHTML = `<p class="text-center text-muted my-3">${rcc8barbeamLanguages[currentRcc8barbeamLanguage].noHistory}</p>`;
  } else {
    let html = "";
    saved
      .slice()
      .reverse()
      .forEach((calc, index) => {
        const actualIndex = saved.length - 1 - index;
        const date = calc.date || new Date().toLocaleString();
        html += `
                <div class="history-item" onclick="loadRcc8barbeamHistoryItem(${actualIndex})">
                    <div>
                        <small class="text-muted">${date}</small>
                        <div><strong>${calc.results?.beamVolume?.toFixed(2) || 0} m³</strong></div>
                        <div><small>Steel: ${calc.results?.totalSteelWeight?.toFixed(0) || 0} kg</small></div>
                    </div>
                    <div class="text-left">
                        <span class="badge" style="background-color: #9b59b6;">${calc.currency || "AFN"}</span>
                        <div>${formatRcc8barbeamCurrency(calc.results?.totalCost || 0)}</div>
                    </div>
                </div>
            `;
      });
    modalBody.innerHTML = html;
  }

  // نمایش مودال با Bootstrap
  try {
    const modal = new bootstrap.Modal(
      document.getElementById("rcc8barbeamHistoryModal"),
    );
    modal.show();
  } catch (e) {
    console.error("خطا در نمایش مودال:", e);
  }
}

function loadRcc8barbeamHistoryItem(index) {
  const saved = JSON.parse(
    localStorage.getItem("rcc8barbeamCalculations") || "[]",
  );
  const calc = saved[index];

  if (!calc || !calc.results) return;

  // بستن مودال
  try {
    const modal = bootstrap.Modal.getInstance(
      document.getElementById("rcc8barbeamHistoryModal"),
    );
    if (modal) modal.hide();
  } catch (e) {
    console.error("خطا در بستن مودال:", e);
  }

  // تنظیم واحد پول
  if (calc.currency === "USD" && currentRcc8barbeamCurrency === "AFN") {
    document.getElementById("rcc8barbeamCurrencySelect").value = "USD";
    changeRcc8barbeamCurrencyType("USD");
  } else if (calc.currency === "AFN" && currentRcc8barbeamCurrency === "USD") {
    document.getElementById("rcc8barbeamCurrencySelect").value = "AFN";
    changeRcc8barbeamCurrencyType("AFN");
  }

  rcc8barbeamLastResults = calc.results;
  updateRcc8barbeamResultsTables(rcc8barbeamLastResults);
  updateRcc8barbeamChart(
    rcc8barbeamLastResults.cementCost,
    rcc8barbeamLastResults.sandCost,
    rcc8barbeamLastResults.aggregateCost,
    rcc8barbeamLastResults.steelCost,
    rcc8barbeamLastResults.formworkCost,
  );

  showRcc8barbeamAlert(
    rcc8barbeamLanguages[currentRcc8barbeamLanguage].loaded,
    "success",
  );
}

function saveRcc8barbeamCalculation() {
  if (!rcc8barbeamLastResults) {
    showRcc8barbeamAlert(
      rcc8barbeamLanguages[currentRcc8barbeamLanguage].warning,
      "warning",
    );
    return;
  }

  const saved = JSON.parse(
    localStorage.getItem("rcc8barbeamCalculations") || "[]",
  );
  const calculation = {
    date: new Date().toLocaleString(
      currentRcc8barbeamLanguage === "eng" ? "en-US" : "fa-IR",
    ),
    results: { ...rcc8barbeamLastResults },
    currency: currentRcc8barbeamCurrency,
  };

  saved.push(calculation);

  // محدود کردن به 30 مورد آخر
  if (saved.length > 30) {
    saved.splice(0, saved.length - 30);
  }

  localStorage.setItem("rcc8barbeamCalculations", JSON.stringify(saved));
  showRcc8barbeamAlert(
    rcc8barbeamLanguages[currentRcc8barbeamLanguage].saved,
    "success",
  );
}

// ========== PDF ==========

function generateRcc8barbeamPDF() {
  if (!rcc8barbeamLastResults) {
    showRcc8barbeamAlert(
      rcc8barbeamLanguages[currentRcc8barbeamLanguage].warning,
      "warning",
    );
    return;
  }

  if (typeof html2pdf === "undefined") {
    showRcc8barbeamAlert(
      rcc8barbeamLanguages[currentRcc8barbeamLanguage].pdfError,
      "error",
    );
    return;
  }

  const element = document.getElementById("calculator-card");
  if (!element) return;

  const opt = {
    margin: [0.5, 0.5, 0.5, 0.5],
    filename: `rcc8barbeam_calculation_${new Date().getTime()}.pdf`,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, logging: false },
    jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
  };

  showRcc8barbeamAlert(
    rcc8barbeamLanguages[currentRcc8barbeamLanguage].loading,
    "info",
    2000,
  );

  try {
    html2pdf().set(opt).from(element).save();
  } catch (error) {
    console.error("خطا در ساخت PDF:", error);
    showRcc8barbeamAlert(
      rcc8barbeamLanguages[currentRcc8barbeamLanguage].pdfError,
      "error",
    );
  }
}

// ========== اشتراک‌گذاری ==========

function shareRcc8barbeamResults() {
  if (!rcc8barbeamLastResults) {
    showRcc8barbeamAlert(
      rcc8barbeamLanguages[currentRcc8barbeamLanguage].warning,
      "warning",
    );
    return;
  }

  const trans = rcc8barbeamLanguages[currentRcc8barbeamLanguage];

  const beamTypeMap = {
    simplySupported: trans.simplySupported,
    cantilever: trans.cantilever,
    continuous: trans.continuous,
  };

  const barArrangementMap = {
    fourBottomFourTop: trans.fourBottomFourTop,
    fiveBottomThreeTop: trans.fiveBottomThreeTop,
    threeBottomFiveTop: trans.threeBottomFiveTop,
    sixBottomTwoTop: trans.sixBottomTwoTop,
    twoBottomSixTop: trans.twoBottomSixTop,
  };

  const beamType =
    document.getElementById("beamType")?.value || "simplySupported";
  const barArrangement =
    document.getElementById("barArrangement")?.value || "fourBottomFourTop";

  const text = `
🏗️ ${trans.appTitle} (${beamTypeMap[beamType]})
📅 ${new Date().toLocaleString()}
==================
📐 ${trans.volume}: ${rcc8barbeamLastResults.beamVolume.toFixed(3)} m³
🪨 ${trans.cementBags}: ${rcc8barbeamLastResults.cementBags.toFixed(1)} ${trans.bags}
🪨 ${trans.sandVolume}: ${rcc8barbeamLastResults.sandVolume.toFixed(3)} m³
🪨 ${trans.aggregateVolume}: ${rcc8barbeamLastResults.aggregateVolume.toFixed(3)} m³
⚙️ ${barArrangementMap[barArrangement]}
⚙️ Main Bars (${rcc8barbeamLastResults.mainBarDia}mm): ${rcc8barbeamLastResults.mainBarNos} × ${rcc8barbeamLastResults.mainBarWeight.toFixed(0)} kg
⚙️ Stirrups: ${rcc8barbeamLastResults.stirrupNos} × ${rcc8barbeamLastResults.stirrupWeight.toFixed(0)} kg
⚖️ ${trans.totalSteelWeight}: ${rcc8barbeamLastResults.totalSteelWeight.toFixed(0)} kg
==================
💰 ${trans.cementCost}: ${formatRcc8barbeamCurrency(rcc8barbeamLastResults.cementCost)}
💰 ${trans.sandCost}: ${formatRcc8barbeamCurrency(rcc8barbeamLastResults.sandCost)}
💰 ${trans.aggregateCost}: ${formatRcc8barbeamCurrency(rcc8barbeamLastResults.aggregateCost)}
💰 ${trans.steelCost}: ${formatRcc8barbeamCurrency(rcc8barbeamLastResults.steelCost)}
💰 ${trans.formworkCost}: ${formatRcc8barbeamCurrency(rcc8barbeamLastResults.formworkCost)}
💵 ${trans.totalCost}: ${formatRcc8barbeamCurrency(rcc8barbeamLastResults.totalCost)}
💵 ${trans.perCubicMeterCost}: ${formatRcc8barbeamCurrency(rcc8barbeamLastResults.perM3Cost)}
==================
📱 ${trans.appTitle}
    `;

  if (navigator.share) {
    navigator
      .share({
        title: trans.appTitle,
        text: text,
      })
      .catch(() => copyRcc8barbeamToClipboard(text));
  } else {
    copyRcc8barbeamToClipboard(text);
  }
}

function copyRcc8barbeamToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        showRcc8barbeamAlert(
          rcc8barbeamLanguages[currentRcc8barbeamLanguage].copied,
          "success",
        );
      })
      .catch(() => {
        fallbackRcc8barbeamCopy(text);
      });
  } else {
    fallbackRcc8barbeamCopy(text);
  }
}

function fallbackRcc8barbeamCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  try {
    document.execCommand("copy");
    showRcc8barbeamAlert(
      rcc8barbeamLanguages[currentRcc8barbeamLanguage].copied,
      "success",
    );
  } catch (err) {
    prompt(rcc8barbeamLanguages[currentRcc8barbeamLanguage].info, text);
  }

  document.body.removeChild(textarea);
}

// ========== مقداردهی اولیه ==========

document.addEventListener("DOMContentLoaded", function () {
  console.log("صفحه بیم ۸ سیخ کاملاً بارگذاری شد");

  // شروع تایمر
  updateRcc8barbeamTime();
  setInterval(updateRcc8barbeamTime, 1000);

  // تنظیم رویدادها
  setupRcc8barbeamEventListeners();

  // بارگذاری زبان ذخیره شده
  const savedLang = localStorage.getItem("preferredRcc8barbeamLanguage");
  if (savedLang && rcc8barbeamLanguages[savedLang]) {
    document.getElementById("rcc8barbeamLanguageSelect").value = savedLang;
    changeRcc8barbeamLanguage(savedLang);
  }

  // بارگذاری واحد پول ذخیره شده
  const savedCurrency = localStorage.getItem("preferredRcc8barbeamCurrency");
  if (savedCurrency) {
    document.getElementById("rcc8barbeamCurrencySelect").value = savedCurrency;
    changeRcc8barbeamCurrencyType(savedCurrency);
  }

  // محاسبۀ اولیه
  setTimeout(() => {
    calculateRcc8barbeam();

    // بارگذاری آخرین محاسبه
    try {
      const saved = JSON.parse(
        localStorage.getItem("rcc8barbeamCalculations") || "[]",
      );
      if (saved.length > 0) {
        const last = saved[saved.length - 1];
        if (
          last &&
          last.currency &&
          last.currency !== currentRcc8barbeamCurrency
        ) {
          document.getElementById("rcc8barbeamCurrencySelect").value =
            last.currency;
          changeRcc8barbeamCurrencyType(last.currency);
        }
      }
    } catch (e) {
      console.error("خطا در بارگذاری تاریخچه:", e);
    }
  }, 200);
});

function setupRcc8barbeamEventListeners() {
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
        calculateRcc8barbeam();
      }
    });
  });

  // ذخیره انتخاب واحد پول
  const currencySelect = document.getElementById("rcc8barbeamCurrencySelect");
  if (currencySelect) {
    currencySelect.addEventListener("change", function () {
      localStorage.setItem("preferredRcc8barbeamCurrency", this.value);
    });
  }
}

// ========== توابع سراسری برای فراخوانی از HTML ==========
window.toggleRcc8barbeamDarkMode = toggleRcc8barbeamDarkMode;
window.updateRcc8barbeamExchangeRate = updateRcc8barbeamExchangeRate;
window.changeRcc8barbeamCurrencyType = changeRcc8barbeamCurrencyType;
window.changeRcc8barbeamLengthUnit = changeRcc8barbeamLengthUnit;
window.loadRcc8barbeamGradePreset = loadRcc8barbeamGradePreset;
window.calculateRcc8barbeam = calculateRcc8barbeam;
window.convertRcc8barbeamVolumeUnits = convertRcc8barbeamVolumeUnits;
window.convertRcc8barbeamWeightUnits = convertRcc8barbeamWeightUnits;
window.showRcc8barbeamHistory = showRcc8barbeamHistory;
window.loadRcc8barbeamHistoryItem = loadRcc8barbeamHistoryItem;
window.saveRcc8barbeamCalculation = saveRcc8barbeamCalculation;
window.generateRcc8barbeamPDF = generateRcc8barbeamPDF;
window.shareRcc8barbeamResults = shareRcc8barbeamResults;
window.changeRcc8barbeamLanguage = changeRcc8barbeamLanguage;
