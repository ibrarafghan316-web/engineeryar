// ========== متغیرهای سراسری ==========
let currentRcc6barbeamCurrency = "AFN";
let rcc6barbeamExchangeRate = 85;
let rcc6barbeamChart = null;
let rcc6barbeamLastResults = null;

// پریست‌هایگرید کانکریت
const rcc6barbeamGradePresets = {
  m15: { cement: 1, sand: 2, aggregate: 4, name: "M15" },
  m20: { cement: 1, sand: 1.5, aggregate: 3, name: "M20" },
  m25: { cement: 1, sand: 1, aggregate: 2, name: "M25" },
  m30: { cement: 1, sand: 0.75, aggregate: 1.5, name: "M30" },
};

// نرخ‌های تبدیل حجم
const rcc6barbeamVolumeConversions = {
  m3: { factor: 1, name: { prs: "m³", pus: "m³", eng: "m³" } },
  ft3: { factor: 35.315, name: { prs: "ft³", pus: "ft³", eng: "ft³" } },
  yd3: { factor: 1.308, name: { prs: "yd³", pus: "yd³", eng: "yd³" } },
  brass: { factor: 0.1, name: { prs: "brass", pus: "brass", eng: "brass" } },
};

// نرخ‌های تبدیل وزن
const rcc6barbeamWeightConversions = {
  kg: { factor: 1, name: { prs: "kg", pus: "kg", eng: "kg" } },
  lb: { factor: 2.20462, name: { prs: "lb", pus: "lb", eng: "lb" } },
  tonne: { factor: 0.001, name: { prs: "تن", pus: "ټنه", eng: "tonne" } },
  usTon: {
    factor: 0.00110231,
    name: { prs: "تن امریکایی", pus: "امریکايي ټنه", eng: "US ton" },
  },
};

// چگالی مواد (kg/m³)
const rcc6barbeamDensities = {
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
function updateRcc6barbeamTime() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const ampm =
    hours >= 12
      ? currentRcc6barbeamLanguage === "eng"
        ? "PM"
        : currentRcc6barbeamLanguage === "pus"
          ? "غ.م"
          : "ب.ظ"
      : currentRcc6barbeamLanguage === "eng"
        ? "AM"
        : currentRcc6barbeamLanguage === "pus"
          ? "غ.و"
          : "ق.ظ";
  const hour12 = hours % 12 || 12;
  const timeString = `${hour12}:${minutes.toString().padStart(2, "0")} ${ampm}`;
  const timeElement = document.getElementById("currentTime");
  if (timeElement) timeElement.textContent = timeString;
}

// نمایش هشدار
function showRcc6barbeamAlert(message, type = "info", duration = 3000) {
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
function formatRcc6barbeamCurrency(amount) {
  if (amount === undefined || amount === null) return "-";
  if (currentRcc6barbeamCurrency === "AFN") {
    return amount.toFixed(2) + " ؋";
  } else {
    return "$" + amount.toFixed(2);
  }
}

// ========== توابع اصلی ==========

// تغییر نوع واحد پول
function changeRcc6barbeamCurrencyType(type) {
  currentRcc6barbeamCurrency = type;

  // به‌روزرسانی نمادها
  document
    .querySelectorAll(".currency-symbol, .currency-unit")
    .forEach((el) => {
      el.textContent = currentRcc6barbeamCurrency === "AFN" ? "؋" : "$";
    });

  if (rcc6barbeamLastResults) {
    calculateRcc6barbeam();
  }

  // ذخیره در localStorage
  localStorage.setItem("preferredRcc6barbeamCurrency", type);
}

// حالت تاریک
function toggleRcc6barbeamDarkMode() {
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
  if (rcc6barbeamChart) {
    const textColor = document.body.classList.contains("dark-mode")
      ? "#fff"
      : "#333";
    rcc6barbeamChart.options.plugins.legend.labels.color = textColor;
    rcc6barbeamChart.options.plugins.title.color = textColor;
    rcc6barbeamChart.update();
  }
}

// تغییر نرخ ارز
function updateRcc6barbeamExchangeRate() {
  const rateInput = document.getElementById("exchangeRate");
  if (rateInput) {
    rcc6barbeamExchangeRate = parseFloat(rateInput.value) || 85;
    if (rcc6barbeamLastResults) {
      calculateRcc6barbeam();
    }
  }
}

// تغییر واحد طول
function changeRcc6barbeamLengthUnit() {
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
function loadRcc6barbeamGradePreset() {
  const grade = document.getElementById("concreteGrade").value;

  if (grade === "custom") return;

  const preset = rcc6barbeamGradePresets[grade];
  if (!preset) return;

  document.getElementById("cementRatio").value = preset.cement;
  document.getElementById("sandRatio").value = preset.sand;
  document.getElementById("aggregateRatio").value = preset.aggregate;

  showRcc6barbeamAlert(
    rcc6barbeamLanguages[currentRcc6barbeamLanguage].success,
    "success",
  );
}

// ========== تابع اصلی محاسبه ==========

function calculateRcc6barbeam() {
  console.log("محاسبه بیم ۶ سیخ شروع شد...");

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
    parseFloat(document.getElementById("mainBarDia1")?.value) || 15;
  const mainBarDia2 =
    parseFloat(document.getElementById("mainBarDia2")?.value) || 15;
  const stirrupDia =
    parseFloat(document.getElementById("stirrupDia")?.value) || 12.7;
  const stirrupSpacing =
    parseFloat(document.getElementById("stirrupSpacing")?.value) || 150;
  const overlap = parseFloat(document.getElementById("overlap")?.value) || 0;

  const barArrangement =
    document.getElementById("barArrangement")?.value || "threeBottomThreeTop";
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
    showRcc6barbeamAlert(
      rcc6barbeamLanguages[currentRcc6barbeamLanguage].error,
      "error",
    );
    return;
  }

  if (cementRatio <= 0 || sandRatio <= 0 || aggregateRatio <= 0) {
    showRcc6barbeamAlert(
      rcc6barbeamLanguages[currentRcc6barbeamLanguage].error,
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
  const cementWeight = cementVolume * rcc6barbeamDensities.cement;
  const sandWeight = sandVolume * rcc6barbeamDensities.sand;
  const aggregateWeight = aggregateVolume * rcc6barbeamDensities.aggregate;
  const concreteWeight = beamVolume * rcc6barbeamDensities.concrete;

  // تعداد بوری‌های سیمنت
  const cementBags = cementWeight / cementBagWeight;

  // مقدار آب
  const waterVolume = (cementWeight * waterCementRatio) / 1000;
  const waterWeight = waterVolume * 1000;

  // مقدارadmixture
  const admixtureWeight = (cementWeight * admixturePercent) / 100;
  const admixtureVolume = admixtureWeight / rcc6barbeamDensities.admixture;

  // فارم ورک (برای بیم، سه طرف قالب بندی می‌شود)
  const formworkArea = (beamWidth + 2 * beamHeight) * beamLength * quantity;

  // ========== محاسبات فولاد با دو قطر ==========

  // ابعاد داخلی بیم (بعد از کسر پوشش کانکریت)
  const coreWidth = beamWidth - 2 * concreteCover;
  const coreHeight = beamHeight - 2 * concreteCover;

  // تعیین تعداد سیخها بر اساس چیدمان
  let mainBar1Nos = 0; // تعداد سیخ با قطر d1
  let mainBar2Nos = 0; // تعداد سیخ با قطر d2

  if (barArrangement === "threeBottomThreeTop") {
    mainBar1Nos = 3; // 3 عدد پایین با قطر d1
    mainBar2Nos = 3; // 3 عدد بالا با قطر d2
  } else if (barArrangement === "fourBottomTwoTop") {
    mainBar1Nos = 4; // 4 عدد پایین با قطر d1
    mainBar2Nos = 2; // 2 عدد بالا با قطر d2
  } else if (barArrangement === "twoBottomFourTop") {
    mainBar1Nos = 2; // 2 عدد پایین با قطر d1
    mainBar2Nos = 4; // 4 عدد بالا با قطر d2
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
  const steelVolume = totalSteelWeight / rcc6barbeamDensities.steel;

  // ========== محاسبات قیمت ==========

  let cementCost,
    sandCost,
    aggregateCost,
    concreteCost,
    steelCost,
    formworkCost,
    totalCost;

  if (currentRcc6barbeamCurrency === "AFN") {
    cementCost = cementBags * cementBagRate;
    sandCost = sandVolume * sandRate;
    aggregateCost = aggregateVolume * aggregateRate;
    concreteCost = beamVolume * concreteRate;
    steelCost = totalSteelWeight * steelRate;
    formworkCost = formworkArea * formworkRate;
  } else {
    cementCost = (cementBags * cementBagRate) / rcc6barbeamExchangeRate;
    sandCost = (sandVolume * sandRate) / rcc6barbeamExchangeRate;
    aggregateCost = (aggregateVolume * aggregateRate) / rcc6barbeamExchangeRate;
    concreteCost = (beamVolume * concreteRate) / rcc6barbeamExchangeRate;
    steelCost = (totalSteelWeight * steelRate) / rcc6barbeamExchangeRate;
    formworkCost = (formworkArea * formworkRate) / rcc6barbeamExchangeRate;
  }

  const materialsCost =
    cementCost + sandCost + aggregateCost + steelCost + formworkCost;
  const perM3Cost = beamVolume > 0 ? materialsCost / beamVolume : 0;
  totalCost = materialsCost;

  // ذخیره نتایج
  rcc6barbeamLastResults = {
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

  console.log("نتایج بیم ۶ سیخ:", rcc6barbeamLastResults);

  // به‌روزرسانی جداول
  updateRcc6barbeamResultsTables(rcc6barbeamLastResults);

  // به‌روزرسانی نمودار
  setTimeout(
    () =>
      updateRcc6barbeamChart(
        cementCost,
        sandCost,
        aggregateCost,
        steelCost,
        formworkCost,
      ),
    100,
  );

  showRcc6barbeamAlert(
    rcc6barbeamLanguages[currentRcc6barbeamLanguage].success,
    "success",
  );
}

// ========== به‌روزرسانی جداول ==========

function updateRcc6barbeamResultsTables(results) {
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
    formatRcc6barbeamCurrency(results.totalSteelCost);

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
    formatRcc6barbeamCurrency(results.concreteCost);
  document.getElementById("cementCost").textContent = formatRcc6barbeamCurrency(
    results.cementCost,
  );
  document.getElementById("sandCost").textContent = formatRcc6barbeamCurrency(
    results.sandCost,
  );
  document.getElementById("aggregateCost").textContent =
    formatRcc6barbeamCurrency(results.aggregateCost);
  document.getElementById("steelCost").textContent = formatRcc6barbeamCurrency(
    results.steelCost,
  );
  document.getElementById("formworkCost").textContent =
    formatRcc6barbeamCurrency(results.formworkCost);
  document.getElementById("perM3Cost").textContent = formatRcc6barbeamCurrency(
    results.perM3Cost,
  );
  document.getElementById("totalCost").textContent = formatRcc6barbeamCurrency(
    results.totalCost,
  );
}

// ========== نمودار ==========

function updateRcc6barbeamChart(
  cementCost,
  sandCost,
  aggregateCost,
  steelCost,
  formworkCost,
) {
  const canvas = document.getElementById("rcc6barbeamCostChart");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  if (rcc6barbeamChart) {
    rcc6barbeamChart.destroy();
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

  const trans = rcc6barbeamLanguages[currentRcc6barbeamLanguage];

  rcc6barbeamChart = new Chart(ctx, {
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
              return `${label}: ${formatRcc6barbeamCurrency(value)} (${percentage}%)`;
            },
          },
        },
      },
    },
  });
}

// ========== تبدیل واحدها ==========

let currentRcc6barbeamVolumeUnit = "m3";
let currentRcc6barbeamWeightUnit = "kg";

function convertRcc6barbeamVolumeUnits() {
  if (!rcc6barbeamLastResults) {
    showRcc6barbeamAlert(
      rcc6barbeamLanguages[currentRcc6barbeamLanguage].warning,
      "warning",
    );
    return;
  }

  const units = ["m3", "ft3", "yd3", "brass"];
  const nextIndex =
    (units.indexOf(currentRcc6barbeamVolumeUnit) + 1) % units.length;
  currentRcc6barbeamVolumeUnit = units[nextIndex];

  const conv = rcc6barbeamVolumeConversions[currentRcc6barbeamVolumeUnit];
  const unitName = conv.name[currentRcc6barbeamLanguage];
  const factor = conv.factor;

  const message =
    `${rcc6barbeamLanguages[currentRcc6barbeamLanguage].clickToConvertVolume}:\n\n` +
    `${rcc6barbeamLanguages[currentRcc6barbeamLanguage].volume}: ${(rcc6barbeamLastResults.beamVolume * factor).toFixed(3)} ${unitName}\n` +
    `${rcc6barbeamLanguages[currentRcc6barbeamLanguage].dryVolume}: ${(rcc6barbeamLastResults.dryVolume * factor).toFixed(3)} ${unitName}\n` +
    `${rcc6barbeamLanguages[currentRcc6barbeamLanguage].cementVolume}: ${(rcc6barbeamLastResults.cementVolume * factor).toFixed(3)} ${unitName}\n` +
    `${rcc6barbeamLanguages[currentRcc6barbeamLanguage].sandVolume}: ${(rcc6barbeamLastResults.sandVolume * factor).toFixed(3)} ${unitName}\n` +
    `${rcc6barbeamLanguages[currentRcc6barbeamLanguage].aggregateVolume}: ${(rcc6barbeamLastResults.aggregateVolume * factor).toFixed(3)} ${unitName}`;

  showRcc6barbeamAlert(message, "info", 5000);
}

function convertRcc6barbeamWeightUnits() {
  if (!rcc6barbeamLastResults) {
    showRcc6barbeamAlert(
      rcc6barbeamLanguages[currentRcc6barbeamLanguage].warning,
      "warning",
    );
    return;
  }

  const units = ["kg", "lb", "tonne", "usTon"];
  const nextIndex =
    (units.indexOf(currentRcc6barbeamWeightUnit) + 1) % units.length;
  currentRcc6barbeamWeightUnit = units[nextIndex];

  const conv = rcc6barbeamWeightConversions[currentRcc6barbeamWeightUnit];
  const unitName = conv.name[currentRcc6barbeamLanguage];
  const factor = conv.factor;

  const message =
    `${rcc6barbeamLanguages[currentRcc6barbeamLanguage].clickToConvertWeight}:\n\n` +
    `${rcc6barbeamLanguages[currentRcc6barbeamLanguage].concreteWeight}: ${(rcc6barbeamLastResults.concreteWeight * factor).toFixed(2)} ${unitName}\n` +
    `${rcc6barbeamLanguages[currentRcc6barbeamLanguage].cementWeight}: ${(rcc6barbeamLastResults.cementWeight * factor).toFixed(2)} ${unitName}\n` +
    `${rcc6barbeamLanguages[currentRcc6barbeamLanguage].sandWeight}: ${(rcc6barbeamLastResults.sandWeight * factor).toFixed(2)} ${unitName}\n` +
    `${rcc6barbeamLanguages[currentRcc6barbeamLanguage].aggregateWeight}: ${(rcc6barbeamLastResults.aggregateWeight * factor).toFixed(2)} ${unitName}\n` +
    `${rcc6barbeamLanguages[currentRcc6barbeamLanguage].steelWeight}: ${(rcc6barbeamLastResults.totalSteelWeight * factor).toFixed(2)} ${unitName}`;

  showRcc6barbeamAlert(message, "info", 5000);
}

// ========== تاریخچه ==========

function showRcc6barbeamHistory() {
  const saved = JSON.parse(
    localStorage.getItem("rcc6barbeamCalculations") || "[]",
  );
  const modalBody = document.getElementById("rcc6barbeamHistoryModalBody");
  const modalTitle = document.getElementById("historyModalTitle");

  if (!modalBody) return;

  if (modalTitle) {
    modalTitle.textContent =
      rcc6barbeamLanguages[currentRcc6barbeamLanguage].history;
  }

  if (saved.length === 0) {
    modalBody.innerHTML = `<p class="text-center text-muted my-3">${rcc6barbeamLanguages[currentRcc6barbeamLanguage].noHistory}</p>`;
  } else {
    let html = "";
    saved
      .slice()
      .reverse()
      .forEach((calc, index) => {
        const actualIndex = saved.length - 1 - index;
        const date = calc.date || new Date().toLocaleString();
        html += `
                <div class="history-item" onclick="loadRcc6barbeamHistoryItem(${actualIndex})">
                    <div>
                        <small class="text-muted">${date}</small>
                        <div><strong>${calc.results?.beamVolume?.toFixed(2) || 0} m³</strong></div>
                        <div><small>Steel: ${calc.results?.totalSteelWeight?.toFixed(0) || 0} kg</small></div>
                    </div>
                    <div class="text-left">
                        <span class="badge" style="background-color: #3498db;">${calc.currency || "AFN"}</span>
                        <div>${formatRcc6barbeamCurrency(calc.results?.totalCost || 0)}</div>
                    </div>
                </div>
            `;
      });
    modalBody.innerHTML = html;
  }

  // نمایش مودال با Bootstrap
  try {
    const modal = new bootstrap.Modal(
      document.getElementById("rcc6barbeamHistoryModal"),
    );
    modal.show();
  } catch (e) {
    console.error("خطا در نمایش مودال:", e);
  }
}

function loadRcc6barbeamHistoryItem(index) {
  const saved = JSON.parse(
    localStorage.getItem("rcc6barbeamCalculations") || "[]",
  );
  const calc = saved[index];

  if (!calc || !calc.results) return;

  // بستن مودال
  try {
    const modal = bootstrap.Modal.getInstance(
      document.getElementById("rcc6barbeamHistoryModal"),
    );
    if (modal) modal.hide();
  } catch (e) {
    console.error("خطا در بستن مودال:", e);
  }

  // تنظیم واحد پول
  if (calc.currency === "USD" && currentRcc6barbeamCurrency === "AFN") {
    document.getElementById("rcc6barbeamCurrencySelect").value = "USD";
    changeRcc6barbeamCurrencyType("USD");
  } else if (calc.currency === "AFN" && currentRcc6barbeamCurrency === "USD") {
    document.getElementById("rcc6barbeamCurrencySelect").value = "AFN";
    changeRcc6barbeamCurrencyType("AFN");
  }

  rcc6barbeamLastResults = calc.results;
  updateRcc6barbeamResultsTables(rcc6barbeamLastResults);
  updateRcc6barbeamChart(
    rcc6barbeamLastResults.cementCost,
    rcc6barbeamLastResults.sandCost,
    rcc6barbeamLastResults.aggregateCost,
    rcc6barbeamLastResults.steelCost,
    rcc6barbeamLastResults.formworkCost,
  );

  showRcc6barbeamAlert(
    rcc6barbeamLanguages[currentRcc6barbeamLanguage].loaded,
    "success",
  );
}

function saveRcc6barbeamCalculation() {
  if (!rcc6barbeamLastResults) {
    showRcc6barbeamAlert(
      rcc6barbeamLanguages[currentRcc6barbeamLanguage].warning,
      "warning",
    );
    return;
  }

  const saved = JSON.parse(
    localStorage.getItem("rcc6barbeamCalculations") || "[]",
  );
  const calculation = {
    date: new Date().toLocaleString(
      currentRcc6barbeamLanguage === "eng" ? "en-US" : "fa-IR",
    ),
    results: { ...rcc6barbeamLastResults },
    currency: currentRcc6barbeamCurrency,
  };

  saved.push(calculation);

  // محدود کردن به 30 مورد آخر
  if (saved.length > 30) {
    saved.splice(0, saved.length - 30);
  }

  localStorage.setItem("rcc6barbeamCalculations", JSON.stringify(saved));
  showRcc6barbeamAlert(
    rcc6barbeamLanguages[currentRcc6barbeamLanguage].saved,
    "success",
  );
}

// ========== PDF ==========

function generateRcc6barbeamPDF() {
  if (!rcc6barbeamLastResults) {
    showRcc6barbeamAlert(
      rcc6barbeamLanguages[currentRcc6barbeamLanguage].warning,
      "warning",
    );
    return;
  }

  if (typeof html2pdf === "undefined") {
    showRcc6barbeamAlert(
      rcc6barbeamLanguages[currentRcc6barbeamLanguage].pdfError,
      "error",
    );
    return;
  }

  const element = document.getElementById("calculator-card");
  if (!element) return;

  const opt = {
    margin: [0.5, 0.5, 0.5, 0.5],
    filename: `rcc6barbeam_calculation_${new Date().getTime()}.pdf`,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, logging: false },
    jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
  };

  showRcc6barbeamAlert(
    rcc6barbeamLanguages[currentRcc6barbeamLanguage].loading,
    "info",
    2000,
  );

  try {
    html2pdf().set(opt).from(element).save();
  } catch (error) {
    console.error("خطا در ساخت PDF:", error);
    showRcc6barbeamAlert(
      rcc6barbeamLanguages[currentRcc6barbeamLanguage].pdfError,
      "error",
    );
  }
}

// ========== اشتراک‌گذاری ==========

function shareRcc6barbeamResults() {
  if (!rcc6barbeamLastResults) {
    showRcc6barbeamAlert(
      rcc6barbeamLanguages[currentRcc6barbeamLanguage].warning,
      "warning",
    );
    return;
  }

  const trans = rcc6barbeamLanguages[currentRcc6barbeamLanguage];

  const beamTypeMap = {
    simplySupported: trans.simplySupported,
    cantilever: trans.cantilever,
    continuous: trans.continuous,
  };

  const barArrangementMap = {
    threeBottomThreeTop: trans.threeBottomThreeTop,
    fourBottomTwoTop: trans.fourBottomTwoTop,
    twoBottomFourTop: trans.twoBottomFourTop,
  };

  const beamType =
    document.getElementById("beamType")?.value || "simplySupported";
  const barArrangement =
    document.getElementById("barArrangement")?.value || "threeBottomThreeTop";

  const text = `
🏗️ ${trans.appTitle} (${beamTypeMap[beamType]})
📅 ${new Date().toLocaleString()}
==================
📐 ${trans.volume}: ${rcc6barbeamLastResults.beamVolume.toFixed(3)} m³
🪨 ${trans.cementBags}: ${rcc6barbeamLastResults.cementBags.toFixed(1)} ${trans.bags}
🪨 ${trans.sandVolume}: ${rcc6barbeamLastResults.sandVolume.toFixed(3)} m³
🪨 ${trans.aggregateVolume}: ${rcc6barbeamLastResults.aggregateVolume.toFixed(3)} m³
⚙️ ${barArrangementMap[barArrangement]}
⚙️ d1 (${rcc6barbeamLastResults.mainBarDia1}mm): ${rcc6barbeamLastResults.mainBar1Nos} × ${rcc6barbeamLastResults.mainBar1Weight.toFixed(0)} kg
⚙️ d2 (${rcc6barbeamLastResults.mainBarDia2}mm): ${rcc6barbeamLastResults.mainBar2Nos} × ${rcc6barbeamLastResults.mainBar2Weight.toFixed(0)} kg
⚙️ Stirrups: ${rcc6barbeamLastResults.stirrupNos} × ${rcc6barbeamLastResults.stirrupWeight.toFixed(0)} kg
⚖️ ${trans.totalSteelWeight}: ${rcc6barbeamLastResults.totalSteelWeight.toFixed(0)} kg
==================
💰 ${trans.cementCost}: ${formatRcc6barbeamCurrency(rcc6barbeamLastResults.cementCost)}
💰 ${trans.sandCost}: ${formatRcc6barbeamCurrency(rcc6barbeamLastResults.sandCost)}
💰 ${trans.aggregateCost}: ${formatRcc6barbeamCurrency(rcc6barbeamLastResults.aggregateCost)}
💰 ${trans.steelCost}: ${formatRcc6barbeamCurrency(rcc6barbeamLastResults.steelCost)}
💰 ${trans.formworkCost}: ${formatRcc6barbeamCurrency(rcc6barbeamLastResults.formworkCost)}
💵 ${trans.totalCost}: ${formatRcc6barbeamCurrency(rcc6barbeamLastResults.totalCost)}
💵 ${trans.perCubicMeterCost}: ${formatRcc6barbeamCurrency(rcc6barbeamLastResults.perM3Cost)}
==================
📱 ${trans.appTitle}
    `;

  if (navigator.share) {
    navigator
      .share({
        title: trans.appTitle,
        text: text,
      })
      .catch(() => copyRcc6barbeamToClipboard(text));
  } else {
    copyRcc6barbeamToClipboard(text);
  }
}

function copyRcc6barbeamToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        showRcc6barbeamAlert(
          rcc6barbeamLanguages[currentRcc6barbeamLanguage].copied,
          "success",
        );
      })
      .catch(() => {
        fallbackRcc6barbeamCopy(text);
      });
  } else {
    fallbackRcc6barbeamCopy(text);
  }
}

function fallbackRcc6barbeamCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  try {
    document.execCommand("copy");
    showRcc6barbeamAlert(
      rcc6barbeamLanguages[currentRcc6barbeamLanguage].copied,
      "success",
    );
  } catch (err) {
    prompt(rcc6barbeamLanguages[currentRcc6barbeamLanguage].info, text);
  }

  document.body.removeChild(textarea);
}

// ========== مقداردهی اولیه ==========

document.addEventListener("DOMContentLoaded", function () {
  console.log("صفحه بیم ۶ سیخ کاملاً بارگذاری شد");

  // شروع تایمر
  updateRcc6barbeamTime();
  setInterval(updateRcc6barbeamTime, 1000);

  // تنظیم رویدادها
  setupRcc6barbeamEventListeners();

  // بارگذاری زبان ذخیره شده
  const savedLang = localStorage.getItem("preferredRcc6barbeamLanguage");
  if (savedLang && rcc6barbeamLanguages[savedLang]) {
    document.getElementById("rcc6barbeamLanguageSelect").value = savedLang;
    changeRcc6barbeamLanguage(savedLang);
  }

  // بارگذاری واحد پول ذخیره شده
  const savedCurrency = localStorage.getItem("preferredRcc6barbeamCurrency");
  if (savedCurrency) {
    document.getElementById("rcc6barbeamCurrencySelect").value = savedCurrency;
    changeRcc6barbeamCurrencyType(savedCurrency);
  }

  // محاسبۀ اولیه
  setTimeout(() => {
    calculateRcc6barbeam();

    // بارگذاری آخرین محاسبه
    try {
      const saved = JSON.parse(
        localStorage.getItem("rcc6barbeamCalculations") || "[]",
      );
      if (saved.length > 0) {
        const last = saved[saved.length - 1];
        if (
          last &&
          last.currency &&
          last.currency !== currentRcc6barbeamCurrency
        ) {
          document.getElementById("rcc6barbeamCurrencySelect").value =
            last.currency;
          changeRcc6barbeamCurrencyType(last.currency);
        }
      }
    } catch (e) {
      console.error("خطا در بارگذاری تاریخچه:", e);
    }
  }, 200);
});

function setupRcc6barbeamEventListeners() {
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
        calculateRcc6barbeam();
      }
    });
  });

  // ذخیره انتخاب واحد پول
  const currencySelect = document.getElementById("rcc6barbeamCurrencySelect");
  if (currencySelect) {
    currencySelect.addEventListener("change", function () {
      localStorage.setItem("preferredRcc6barbeamCurrency", this.value);
    });
  }
}

// ========== توابع سراسری برای فراخوانی از HTML ==========
window.toggleRcc6barbeamDarkMode = toggleRcc6barbeamDarkMode;
window.updateRcc6barbeamExchangeRate = updateRcc6barbeamExchangeRate;
window.changeRcc6barbeamCurrencyType = changeRcc6barbeamCurrencyType;
window.changeRcc6barbeamLengthUnit = changeRcc6barbeamLengthUnit;
window.loadRcc6barbeamGradePreset = loadRcc6barbeamGradePreset;
window.calculateRcc6barbeam = calculateRcc6barbeam;
window.convertRcc6barbeamVolumeUnits = convertRcc6barbeamVolumeUnits;
window.convertRcc6barbeamWeightUnits = convertRcc6barbeamWeightUnits;
window.showRcc6barbeamHistory = showRcc6barbeamHistory;
window.loadRcc6barbeamHistoryItem = loadRcc6barbeamHistoryItem;
window.saveRcc6barbeamCalculation = saveRcc6barbeamCalculation;
window.generateRcc6barbeamPDF = generateRcc6barbeamPDF;
window.shareRcc6barbeamResults = shareRcc6barbeamResults;
window.changeRcc6barbeamLanguage = changeRcc6barbeamLanguage;
