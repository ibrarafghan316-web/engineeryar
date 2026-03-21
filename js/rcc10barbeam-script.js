// ========== متغیرهای سراسری ==========
let currentRcc10barbeamCurrency = "AFN";
let rcc10barbeamExchangeRate = 85;
let rcc10barbeamChart = null;
let rcc10barbeamLastResults = null;

// پریست‌هایگرید کانکریت
const rcc10barbeamGradePresets = {
  m15: { cement: 1, sand: 2, aggregate: 4, name: "M15" },
  m20: { cement: 1, sand: 1.5, aggregate: 3, name: "M20" },
  m25: { cement: 1, sand: 1, aggregate: 2, name: "M25" },
  m30: { cement: 1, sand: 0.75, aggregate: 1.5, name: "M30" },
};

// نرخ‌های تبدیل حجم
const rcc10barbeamVolumeConversions = {
  m3: { factor: 1, name: { prs: "m³", pus: "m³", eng: "m³" } },
  ft3: { factor: 35.315, name: { prs: "ft³", pus: "ft³", eng: "ft³" } },
  yd3: { factor: 1.308, name: { prs: "yd³", pus: "yd³", eng: "yd³" } },
  brass: { factor: 0.1, name: { prs: "brass", pus: "brass", eng: "brass" } },
};

// نرخ‌های تبدیل وزن
const rcc10barbeamWeightConversions = {
  kg: { factor: 1, name: { prs: "kg", pus: "kg", eng: "kg" } },
  lb: { factor: 2.20462, name: { prs: "lb", pus: "lb", eng: "lb" } },
  tonne: { factor: 0.001, name: { prs: "تن", pus: "ټنه", eng: "tonne" } },
  usTon: {
    factor: 0.00110231,
    name: { prs: "تن امریکایی", pus: "امریکايي ټنه", eng: "US ton" },
  },
};

// چگالی مواد (kg/m³)
const rcc10barbeamDensities = {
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
function updateRcc10barbeamTime() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const ampm =
    hours >= 12
      ? currentRcc10barbeamLanguage === "eng"
        ? "PM"
        : currentRcc10barbeamLanguage === "pus"
          ? "غ.م"
          : "ب.ظ"
      : currentRcc10barbeamLanguage === "eng"
        ? "AM"
        : currentRcc10barbeamLanguage === "pus"
          ? "غ.و"
          : "ق.ظ";
  const hour12 = hours % 12 || 12;
  const timeString = `${hour12}:${minutes.toString().padStart(2, "0")} ${ampm}`;
  const timeElement = document.getElementById("currentTime");
  if (timeElement) timeElement.textContent = timeString;
}

// نمایش هشدار
function showRcc10barbeamAlert(message, type = "info", duration = 3000) {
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
function formatRcc10barbeamCurrency(amount) {
  if (amount === undefined || amount === null) return "-";
  if (currentRcc10barbeamCurrency === "AFN") {
    return amount.toFixed(2) + " ؋";
  } else {
    return "$" + amount.toFixed(2);
  }
}

// ========== توابع اصلی ==========

// تغییر نوع واحد پول
function changeRcc10barbeamCurrencyType(type) {
  currentRcc10barbeamCurrency = type;

  // به‌روزرسانی نمادها
  document
    .querySelectorAll(".currency-symbol, .currency-unit")
    .forEach((el) => {
      el.textContent = currentRcc10barbeamCurrency === "AFN" ? "؋" : "$";
    });

  if (rcc10barbeamLastResults) {
    calculateRcc10barbeam();
  }

  // ذخیره در localStorage
  localStorage.setItem("preferredRcc10barbeamCurrency", type);
}

// حالت تاریک
function toggleRcc10barbeamDarkMode() {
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
  if (rcc10barbeamChart) {
    const textColor = document.body.classList.contains("dark-mode")
      ? "#fff"
      : "#333";
    rcc10barbeamChart.options.plugins.legend.labels.color = textColor;
    rcc10barbeamChart.options.plugins.title.color = textColor;
    rcc10barbeamChart.update();
  }
}

// تغییر نرخ ارز
function updateRcc10barbeamExchangeRate() {
  const rateInput = document.getElementById("exchangeRate");
  if (rateInput) {
    rcc10barbeamExchangeRate = parseFloat(rateInput.value) || 85;
    if (rcc10barbeamLastResults) {
      calculateRcc10barbeam();
    }
  }
}

// تغییر واحد طول
function changeRcc10barbeamLengthUnit() {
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
function loadRcc10barbeamGradePreset() {
  const grade = document.getElementById("concreteGrade").value;

  if (grade === "custom") return;

  const preset = rcc10barbeamGradePresets[grade];
  if (!preset) return;

  document.getElementById("cementRatio").value = preset.cement;
  document.getElementById("sandRatio").value = preset.sand;
  document.getElementById("aggregateRatio").value = preset.aggregate;

  showRcc10barbeamAlert(
    rcc10barbeamLanguages[currentRcc10barbeamLanguage].success,
    "success",
  );
}

// به‌روزرسانی توزیع سیخها بر اساس چیدمان
function updateBarDistribution() {
  const arrangement = document.getElementById("barArrangement").value;
  const barDist = document.getElementById("barDistribution");
  const trans = rcc10barbeamLanguages[currentRcc10barbeamLanguage];

  if (arrangement === "fiveBottomFiveTop") {
    barDist.textContent = "۱۰ عدد (۵ پایین + ۵ بالا)";
  } else if (arrangement === "sixBottomFourTop") {
    barDist.textContent = "۱۰ عدد (۶ پایین + ۴ بالا)";
  } else if (arrangement === "fourBottomSixTop") {
    barDist.textContent = "۱۰ عدد (۴ پایین + ۶ بالا)";
  } else if (arrangement === "sevenBottomThreeTop") {
    barDist.textContent = "۱۰ عدد (۷ پایین + ۳ بالا)";
  } else if (arrangement === "threeBottomSevenTop") {
    barDist.textContent = "۱۰ عدد (۳ پایین + ۷ بالا)";
  } else if (arrangement === "eightBottomTwoTop") {
    barDist.textContent = "۱۰ عدد (۸ پایین + ۲ بالا)";
  } else if (arrangement === "twoBottomEightTop") {
    barDist.textContent = "۱۰ عدد (۲ پایین + ۸ بالا)";
  }
}

// ========== تابع اصلی محاسبه ==========

function calculateRcc10barbeam() {
  console.log("محاسبه بیم ۱۰ سیخ شروع شد...");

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
    parseFloat(document.getElementById("mainBarDia")?.value) || 22;
  const stirrupDia =
    parseFloat(document.getElementById("stirrupDia")?.value) || 12.7;
  const stirrupSpacing =
    parseFloat(document.getElementById("stirrupSpacing")?.value) || 150;
  const overlap = parseFloat(document.getElementById("overlap")?.value) || 0;

  const barArrangement =
    document.getElementById("barArrangement")?.value || "fiveBottomFiveTop";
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
    showRcc10barbeamAlert(
      rcc10barbeamLanguages[currentRcc10barbeamLanguage].error,
      "error",
    );
    return;
  }

  if (cementRatio <= 0 || sandRatio <= 0 || aggregateRatio <= 0) {
    showRcc10barbeamAlert(
      rcc10barbeamLanguages[currentRcc10barbeamLanguage].error,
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
  const cementWeight = cementVolume * rcc10barbeamDensities.cement;
  const sandWeight = sandVolume * rcc10barbeamDensities.sand;
  const aggregateWeight = aggregateVolume * rcc10barbeamDensities.aggregate;
  const concreteWeight = beamVolume * rcc10barbeamDensities.concrete;

  // تعداد بوری‌های سیمنت
  const cementBags = cementWeight / cementBagWeight;

  // مقدار آب
  const waterVolume = (cementWeight * waterCementRatio) / 1000;
  const waterWeight = waterVolume * 1000;

  // مقدارadmixture
  const admixtureWeight = (cementWeight * admixturePercent) / 100;
  const admixtureVolume = admixtureWeight / rcc10barbeamDensities.admixture;

  // فارم ورک (برای بیم، سه طرف قالب بندی می‌شود)
  const formworkArea = (beamWidth + 2 * beamHeight) * beamLength * quantity;

  // ========== محاسبات فولاد ==========

  // ابعاد داخلی بیم (بعد از کسر پوشش کانکریت)
  const coreWidth = beamWidth - 2 * concreteCover;
  const coreHeight = beamHeight - 2 * concreteCover;

  // تعداد سیخ اصلی (برای بیم ۱۰ سیخ)
  const mainBarNos = 10;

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
  const steelVolume = totalSteelWeight / rcc10barbeamDensities.steel;

  // ========== محاسبات قیمت ==========

  let cementCost,
    sandCost,
    aggregateCost,
    concreteCost,
    steelCost,
    formworkCost,
    totalCost;

  if (currentRcc10barbeamCurrency === "AFN") {
    cementCost = cementBags * cementBagRate;
    sandCost = sandVolume * sandRate;
    aggregateCost = aggregateVolume * aggregateRate;
    concreteCost = beamVolume * concreteRate;
    steelCost = totalSteelWeight * steelRate;
    formworkCost = formworkArea * formworkRate;
  } else {
    cementCost = (cementBags * cementBagRate) / rcc10barbeamExchangeRate;
    sandCost = (sandVolume * sandRate) / rcc10barbeamExchangeRate;
    aggregateCost =
      (aggregateVolume * aggregateRate) / rcc10barbeamExchangeRate;
    concreteCost = (beamVolume * concreteRate) / rcc10barbeamExchangeRate;
    steelCost = (totalSteelWeight * steelRate) / rcc10barbeamExchangeRate;
    formworkCost = (formworkArea * formworkRate) / rcc10barbeamExchangeRate;
  }

  const materialsCost =
    cementCost + sandCost + aggregateCost + steelCost + formworkCost;
  const perM3Cost = beamVolume > 0 ? materialsCost / beamVolume : 0;
  totalCost = materialsCost;

  // ذخیره نتایج
  rcc10barbeamLastResults = {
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

  console.log("نتایج بیم ۱۰ سیخ:", rcc10barbeamLastResults);

  // به‌روزرسانی جداول
  updateRcc10barbeamResultsTables(rcc10barbeamLastResults);

  // به‌روزرسانی نمودار
  setTimeout(
    () =>
      updateRcc10barbeamChart(
        cementCost,
        sandCost,
        aggregateCost,
        steelCost,
        formworkCost,
      ),
    100,
  );

  showRcc10barbeamAlert(
    rcc10barbeamLanguages[currentRcc10barbeamLanguage].success,
    "success",
  );
}

// ========== به‌روزرسانی جداول ==========

function updateRcc10barbeamResultsTables(results) {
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
    formatRcc10barbeamCurrency(results.totalSteelCost);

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
    formatRcc10barbeamCurrency(results.concreteCost);
  document.getElementById("cementCost").textContent =
    formatRcc10barbeamCurrency(results.cementCost);
  document.getElementById("sandCost").textContent = formatRcc10barbeamCurrency(
    results.sandCost,
  );
  document.getElementById("aggregateCost").textContent =
    formatRcc10barbeamCurrency(results.aggregateCost);
  document.getElementById("steelCost").textContent = formatRcc10barbeamCurrency(
    results.steelCost,
  );
  document.getElementById("formworkCost").textContent =
    formatRcc10barbeamCurrency(results.formworkCost);
  document.getElementById("perM3Cost").textContent = formatRcc10barbeamCurrency(
    results.perM3Cost,
  );
  document.getElementById("totalCost").textContent = formatRcc10barbeamCurrency(
    results.totalCost,
  );
}

// ========== نمودار ==========

function updateRcc10barbeamChart(
  cementCost,
  sandCost,
  aggregateCost,
  steelCost,
  formworkCost,
) {
  const canvas = document.getElementById("rcc10barbeamCostChart");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  if (rcc10barbeamChart) {
    rcc10barbeamChart.destroy();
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

  const trans = rcc10barbeamLanguages[currentRcc10barbeamLanguage];

  rcc10barbeamChart = new Chart(ctx, {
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
            "#d35400",
            "#3498db",
            "#e67e22",
            "#95a5a6",
            "#f1c40f",
          ],
          hoverBackgroundColor: [
            "#e67e22",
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
              return `${label}: ${formatRcc10barbeamCurrency(value)} (${percentage}%)`;
            },
          },
        },
      },
    },
  });
}

// ========== تبدیل واحدها ==========

let currentRcc10barbeamVolumeUnit = "m3";
let currentRcc10barbeamWeightUnit = "kg";

function convertRcc10barbeamVolumeUnits() {
  if (!rcc10barbeamLastResults) {
    showRcc10barbeamAlert(
      rcc10barbeamLanguages[currentRcc10barbeamLanguage].warning,
      "warning",
    );
    return;
  }

  const units = ["m3", "ft3", "yd3", "brass"];
  const nextIndex =
    (units.indexOf(currentRcc10barbeamVolumeUnit) + 1) % units.length;
  currentRcc10barbeamVolumeUnit = units[nextIndex];

  const conv = rcc10barbeamVolumeConversions[currentRcc10barbeamVolumeUnit];
  const unitName = conv.name[currentRcc10barbeamLanguage];
  const factor = conv.factor;

  const message =
    `${rcc10barbeamLanguages[currentRcc10barbeamLanguage].clickToConvertVolume}:\n\n` +
    `${rcc10barbeamLanguages[currentRcc10barbeamLanguage].volume}: ${(rcc10barbeamLastResults.beamVolume * factor).toFixed(3)} ${unitName}\n` +
    `${rcc10barbeamLanguages[currentRcc10barbeamLanguage].dryVolume}: ${(rcc10barbeamLastResults.dryVolume * factor).toFixed(3)} ${unitName}\n` +
    `${rcc10barbeamLanguages[currentRcc10barbeamLanguage].cementVolume}: ${(rcc10barbeamLastResults.cementVolume * factor).toFixed(3)} ${unitName}\n` +
    `${rcc10barbeamLanguages[currentRcc10barbeamLanguage].sandVolume}: ${(rcc10barbeamLastResults.sandVolume * factor).toFixed(3)} ${unitName}\n` +
    `${rcc10barbeamLanguages[currentRcc10barbeamLanguage].aggregateVolume}: ${(rcc10barbeamLastResults.aggregateVolume * factor).toFixed(3)} ${unitName}`;

  showRcc10barbeamAlert(message, "info", 5000);
}

function convertRcc10barbeamWeightUnits() {
  if (!rcc10barbeamLastResults) {
    showRcc10barbeamAlert(
      rcc10barbeamLanguages[currentRcc10barbeamLanguage].warning,
      "warning",
    );
    return;
  }

  const units = ["kg", "lb", "tonne", "usTon"];
  const nextIndex =
    (units.indexOf(currentRcc10barbeamWeightUnit) + 1) % units.length;
  currentRcc10barbeamWeightUnit = units[nextIndex];

  const conv = rcc10barbeamWeightConversions[currentRcc10barbeamWeightUnit];
  const unitName = conv.name[currentRcc10barbeamLanguage];
  const factor = conv.factor;

  const message =
    `${rcc10barbeamLanguages[currentRcc10barbeamLanguage].clickToConvertWeight}:\n\n` +
    `${rcc10barbeamLanguages[currentRcc10barbeamLanguage].concreteWeight}: ${(rcc10barbeamLastResults.concreteWeight * factor).toFixed(2)} ${unitName}\n` +
    `${rcc10barbeamLanguages[currentRcc10barbeamLanguage].cementWeight}: ${(rcc10barbeamLastResults.cementWeight * factor).toFixed(2)} ${unitName}\n` +
    `${rcc10barbeamLanguages[currentRcc10barbeamLanguage].sandWeight}: ${(rcc10barbeamLastResults.sandWeight * factor).toFixed(2)} ${unitName}\n` +
    `${rcc10barbeamLanguages[currentRcc10barbeamLanguage].aggregateWeight}: ${(rcc10barbeamLastResults.aggregateWeight * factor).toFixed(2)} ${unitName}\n` +
    `${rcc10barbeamLanguages[currentRcc10barbeamLanguage].steelWeight}: ${(rcc10barbeamLastResults.totalSteelWeight * factor).toFixed(2)} ${unitName}`;

  showRcc10barbeamAlert(message, "info", 5000);
}

// ========== تاریخچه ==========

function showRcc10barbeamHistory() {
  const saved = JSON.parse(
    localStorage.getItem("rcc10barbeamCalculations") || "[]",
  );
  const modalBody = document.getElementById("rcc10barbeamHistoryModalBody");
  const modalTitle = document.getElementById("historyModalTitle");

  if (!modalBody) return;

  if (modalTitle) {
    modalTitle.textContent =
      rcc10barbeamLanguages[currentRcc10barbeamLanguage].history;
  }

  if (saved.length === 0) {
    modalBody.innerHTML = `<p class="text-center text-muted my-3">${rcc10barbeamLanguages[currentRcc10barbeamLanguage].noHistory}</p>`;
  } else {
    let html = "";
    saved
      .slice()
      .reverse()
      .forEach((calc, index) => {
        const actualIndex = saved.length - 1 - index;
        const date = calc.date || new Date().toLocaleString();
        html += `
                <div class="history-item" onclick="loadRcc10barbeamHistoryItem(${actualIndex})">
                    <div>
                        <small class="text-muted">${date}</small>
                        <div><strong>${calc.results?.beamVolume?.toFixed(2) || 0} m³</strong></div>
                        <div><small>Steel: ${calc.results?.totalSteelWeight?.toFixed(0) || 0} kg</small></div>
                    </div>
                    <div class="text-left">
                        <span class="badge" style="background-color: #d35400;">${calc.currency || "AFN"}</span>
                        <div>${formatRcc10barbeamCurrency(calc.results?.totalCost || 0)}</div>
                    </div>
                </div>
            `;
      });
    modalBody.innerHTML = html;
  }

  // نمایش مودال با Bootstrap
  try {
    const modal = new bootstrap.Modal(
      document.getElementById("rcc10barbeamHistoryModal"),
    );
    modal.show();
  } catch (e) {
    console.error("خطا در نمایش مودال:", e);
  }
}

function loadRcc10barbeamHistoryItem(index) {
  const saved = JSON.parse(
    localStorage.getItem("rcc10barbeamCalculations") || "[]",
  );
  const calc = saved[index];

  if (!calc || !calc.results) return;

  // بستن مودال
  try {
    const modal = bootstrap.Modal.getInstance(
      document.getElementById("rcc10barbeamHistoryModal"),
    );
    if (modal) modal.hide();
  } catch (e) {
    console.error("خطا در بستن مودال:", e);
  }

  // تنظیم واحد پول
  if (calc.currency === "USD" && currentRcc10barbeamCurrency === "AFN") {
    document.getElementById("rcc10barbeamCurrencySelect").value = "USD";
    changeRcc10barbeamCurrencyType("USD");
  } else if (calc.currency === "AFN" && currentRcc10barbeamCurrency === "USD") {
    document.getElementById("rcc10barbeamCurrencySelect").value = "AFN";
    changeRcc10barbeamCurrencyType("AFN");
  }

  rcc10barbeamLastResults = calc.results;
  updateRcc10barbeamResultsTables(rcc10barbeamLastResults);
  updateRcc10barbeamChart(
    rcc10barbeamLastResults.cementCost,
    rcc10barbeamLastResults.sandCost,
    rcc10barbeamLastResults.aggregateCost,
    rcc10barbeamLastResults.steelCost,
    rcc10barbeamLastResults.formworkCost,
  );

  showRcc10barbeamAlert(
    rcc10barbeamLanguages[currentRcc10barbeamLanguage].loaded,
    "success",
  );
}

function saveRcc10barbeamCalculation() {
  if (!rcc10barbeamLastResults) {
    showRcc10barbeamAlert(
      rcc10barbeamLanguages[currentRcc10barbeamLanguage].warning,
      "warning",
    );
    return;
  }

  const saved = JSON.parse(
    localStorage.getItem("rcc10barbeamCalculations") || "[]",
  );
  const calculation = {
    date: new Date().toLocaleString(
      currentRcc10barbeamLanguage === "eng" ? "en-US" : "fa-IR",
    ),
    results: { ...rcc10barbeamLastResults },
    currency: currentRcc10barbeamCurrency,
  };

  saved.push(calculation);

  // محدود کردن به 30 مورد آخر
  if (saved.length > 30) {
    saved.splice(0, saved.length - 30);
  }

  localStorage.setItem("rcc10barbeamCalculations", JSON.stringify(saved));
  showRcc10barbeamAlert(
    rcc10barbeamLanguages[currentRcc10barbeamLanguage].saved,
    "success",
  );
}

// ========== PDF ==========

function generateRcc10barbeamPDF() {
  if (!rcc10barbeamLastResults) {
    showRcc10barbeamAlert(
      rcc10barbeamLanguages[currentRcc10barbeamLanguage].warning,
      "warning",
    );
    return;
  }

  if (typeof html2pdf === "undefined") {
    showRcc10barbeamAlert(
      rcc10barbeamLanguages[currentRcc10barbeamLanguage].pdfError,
      "error",
    );
    return;
  }

  const element = document.getElementById("calculator-card");
  if (!element) return;

  const opt = {
    margin: [0.5, 0.5, 0.5, 0.5],
    filename: `rcc10barbeam_calculation_${new Date().getTime()}.pdf`,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, logging: false },
    jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
  };

  showRcc10barbeamAlert(
    rcc10barbeamLanguages[currentRcc10barbeamLanguage].loading,
    "info",
    2000,
  );

  try {
    html2pdf().set(opt).from(element).save();
  } catch (error) {
    console.error("خطا در ساخت PDF:", error);
    showRcc10barbeamAlert(
      rcc10barbeamLanguages[currentRcc10barbeamLanguage].pdfError,
      "error",
    );
  }
}

// ========== اشتراک‌گذاری ==========

function shareRcc10barbeamResults() {
  if (!rcc10barbeamLastResults) {
    showRcc10barbeamAlert(
      rcc10barbeamLanguages[currentRcc10barbeamLanguage].warning,
      "warning",
    );
    return;
  }

  const trans = rcc10barbeamLanguages[currentRcc10barbeamLanguage];

  const beamTypeMap = {
    simplySupported: trans.simplySupported,
    cantilever: trans.cantilever,
    continuous: trans.continuous,
  };

  const barArrangementMap = {
    fiveBottomFiveTop: trans.fiveBottomFiveTop,
    sixBottomFourTop: trans.sixBottomFourTop,
    fourBottomSixTop: trans.fourBottomSixTop,
    sevenBottomThreeTop: trans.sevenBottomThreeTop,
    threeBottomSevenTop: trans.threeBottomSevenTop,
    eightBottomTwoTop: trans.eightBottomTwoTop,
    twoBottomEightTop: trans.twoBottomEightTop,
  };

  const beamType =
    document.getElementById("beamType")?.value || "simplySupported";
  const barArrangement =
    document.getElementById("barArrangement")?.value || "fiveBottomFiveTop";

  const text = `
🏗️ ${trans.appTitle} (${beamTypeMap[beamType]})
📅 ${new Date().toLocaleString()}
==================
📐 ${trans.volume}: ${rcc10barbeamLastResults.beamVolume.toFixed(3)} m³
🪨 ${trans.cementBags}: ${rcc10barbeamLastResults.cementBags.toFixed(1)} ${trans.bags}
🪨 ${trans.sandVolume}: ${rcc10barbeamLastResults.sandVolume.toFixed(3)} m³
🪨 ${trans.aggregateVolume}: ${rcc10barbeamLastResults.aggregateVolume.toFixed(3)} m³
⚙️ ${barArrangementMap[barArrangement]}
⚙️ Main Bars (${rcc10barbeamLastResults.mainBarDia}mm): ${rcc10barbeamLastResults.mainBarNos} × ${rcc10barbeamLastResults.mainBarWeight.toFixed(0)} kg
⚙️ Stirrups: ${rcc10barbeamLastResults.stirrupNos} × ${rcc10barbeamLastResults.stirrupWeight.toFixed(0)} kg
⚖️ ${trans.totalSteelWeight}: ${rcc10barbeamLastResults.totalSteelWeight.toFixed(0)} kg
==================
💰 ${trans.cementCost}: ${formatRcc10barbeamCurrency(rcc10barbeamLastResults.cementCost)}
💰 ${trans.sandCost}: ${formatRcc10barbeamCurrency(rcc10barbeamLastResults.sandCost)}
💰 ${trans.aggregateCost}: ${formatRcc10barbeamCurrency(rcc10barbeamLastResults.aggregateCost)}
💰 ${trans.steelCost}: ${formatRcc10barbeamCurrency(rcc10barbeamLastResults.steelCost)}
💰 ${trans.formworkCost}: ${formatRcc10barbeamCurrency(rcc10barbeamLastResults.formworkCost)}
💵 ${trans.totalCost}: ${formatRcc10barbeamCurrency(rcc10barbeamLastResults.totalCost)}
💵 ${trans.perCubicMeterCost}: ${formatRcc10barbeamCurrency(rcc10barbeamLastResults.perM3Cost)}
==================
📱 ${trans.appTitle}
    `;

  if (navigator.share) {
    navigator
      .share({
        title: trans.appTitle,
        text: text,
      })
      .catch(() => copyRcc10barbeamToClipboard(text));
  } else {
    copyRcc10barbeamToClipboard(text);
  }
}

function copyRcc10barbeamToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        showRcc10barbeamAlert(
          rcc10barbeamLanguages[currentRcc10barbeamLanguage].copied,
          "success",
        );
      })
      .catch(() => {
        fallbackRcc10barbeamCopy(text);
      });
  } else {
    fallbackRcc10barbeamCopy(text);
  }
}

function fallbackRcc10barbeamCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  try {
    document.execCommand("copy");
    showRcc10barbeamAlert(
      rcc10barbeamLanguages[currentRcc10barbeamLanguage].copied,
      "success",
    );
  } catch (err) {
    prompt(rcc10barbeamLanguages[currentRcc10barbeamLanguage].info, text);
  }

  document.body.removeChild(textarea);
}

// ========== مقداردهی اولیه ==========

document.addEventListener("DOMContentLoaded", function () {
  console.log("صفحه بیم ۱۰ سیخ کاملاً بارگذاری شد");

  // شروع تایمر
  updateRcc10barbeamTime();
  setInterval(updateRcc10barbeamTime, 1000);

  // تنظیم رویدادها
  setupRcc10barbeamEventListeners();

  // بارگذاری زبان ذخیره شده
  const savedLang = localStorage.getItem("preferredRcc10barbeamLanguage");
  if (savedLang && rcc10barbeamLanguages[savedLang]) {
    document.getElementById("rcc10barbeamLanguageSelect").value = savedLang;
    changeRcc10barbeamLanguage(savedLang);
  }

  // بارگذاری واحد پول ذخیره شده
  const savedCurrency = localStorage.getItem("preferredRcc10barbeamCurrency");
  if (savedCurrency) {
    document.getElementById("rcc10barbeamCurrencySelect").value = savedCurrency;
    changeRcc10barbeamCurrencyType(savedCurrency);
  }

  // به‌روزرسانی توزیع سیخها
  updateBarDistribution();

  // محاسبۀ اولیه
  setTimeout(() => {
    calculateRcc10barbeam();

    // بارگذاری آخرین محاسبه
    try {
      const saved = JSON.parse(
        localStorage.getItem("rcc10barbeamCalculations") || "[]",
      );
      if (saved.length > 0) {
        const last = saved[saved.length - 1];
        if (
          last &&
          last.currency &&
          last.currency !== currentRcc10barbeamCurrency
        ) {
          document.getElementById("rcc10barbeamCurrencySelect").value =
            last.currency;
          changeRcc10barbeamCurrencyType(last.currency);
        }
      }
    } catch (e) {
      console.error("خطا در بارگذاری تاریخچه:", e);
    }
  }, 200);
});

function setupRcc10barbeamEventListeners() {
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
        calculateRcc10barbeam();
      }
    });
  });

  // ذخیره انتخاب واحد پول
  const currencySelect = document.getElementById("rcc10barbeamCurrencySelect");
  if (currencySelect) {
    currencySelect.addEventListener("change", function () {
      localStorage.setItem("preferredRcc10barbeamCurrency", this.value);
    });
  }

  // به‌روزرسانی توزیع با تغییر چیدمان
  const barArrangementSelect = document.getElementById("barArrangement");
  if (barArrangementSelect) {
    barArrangementSelect.addEventListener("change", updateBarDistribution);
  }
}

// ========== توابع سراسری برای فراخوانی از HTML ==========
window.toggleRcc10barbeamDarkMode = toggleRcc10barbeamDarkMode;
window.updateRcc10barbeamExchangeRate = updateRcc10barbeamExchangeRate;
window.changeRcc10barbeamCurrencyType = changeRcc10barbeamCurrencyType;
window.changeRcc10barbeamLengthUnit = changeRcc10barbeamLengthUnit;
window.loadRcc10barbeamGradePreset = loadRcc10barbeamGradePreset;
window.updateBarDistribution = updateBarDistribution;
window.calculateRcc10barbeam = calculateRcc10barbeam;
window.convertRcc10barbeamVolumeUnits = convertRcc10barbeamVolumeUnits;
window.convertRcc10barbeamWeightUnits = convertRcc10barbeamWeightUnits;
window.showRcc10barbeamHistory = showRcc10barbeamHistory;
window.loadRcc10barbeamHistoryItem = loadRcc10barbeamHistoryItem;
window.saveRcc10barbeamCalculation = saveRcc10barbeamCalculation;
window.generateRcc10barbeamPDF = generateRcc10barbeamPDF;
window.shareRcc10barbeamResults = shareRcc10barbeamResults;
window.changeRcc10barbeamLanguage = changeRcc10barbeamLanguage;
