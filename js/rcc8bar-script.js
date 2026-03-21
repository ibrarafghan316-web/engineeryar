// ========== متغیرهای سراسری ==========
let currentRcc8barCurrency = "AFN";
let rcc8barExchangeRate = 85;
let rcc8barChart = null;
let rcc8barLastResults = null;

// پریست‌هایگرید کانکریت
const rcc8barGradePresets = {
  m15: { cement: 1, sand: 2, aggregate: 4, name: "M15" },
  m20: { cement: 1, sand: 1.5, aggregate: 3, name: "M20" },
  m25: { cement: 1, sand: 1, aggregate: 2, name: "M25" },
  m30: { cement: 1, sand: 0.75, aggregate: 1.5, name: "M30" },
};

// نرخ‌های تبدیل حجم
const rcc8barVolumeConversions = {
  m3: { factor: 1, name: { prs: "m³", pus: "m³", eng: "m³" } },
  ft3: { factor: 35.315, name: { prs: "ft³", pus: "ft³", eng: "ft³" } },
  yd3: { factor: 1.308, name: { prs: "yd³", pus: "yd³", eng: "yd³" } },
  brass: { factor: 0.1, name: { prs: "brass", pus: "brass", eng: "brass" } },
};

// نرخ‌های تبدیل وزن
const rcc8barWeightConversions = {
  kg: { factor: 1, name: { prs: "kg", pus: "kg", eng: "kg" } },
  lb: { factor: 2.20462, name: { prs: "lb", pus: "lb", eng: "lb" } },
  tonne: { factor: 0.001, name: { prs: "تن", pus: "ټنه", eng: "tonne" } },
  usTon: {
    factor: 0.00110231,
    name: { prs: "تن امریکایی", pus: "امریکايي ټنه", eng: "US ton" },
  },
};

// چگالی مواد (kg/m³)
const rcc8barDensities = {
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
function updateRcc8barTime() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const ampm =
    hours >= 12
      ? currentRcc8barLanguage === "eng"
        ? "PM"
        : currentRcc8barLanguage === "pus"
          ? "غ.م"
          : "ب.ظ"
      : currentRcc8barLanguage === "eng"
        ? "AM"
        : currentRcc8barLanguage === "pus"
          ? "غ.و"
          : "ق.ظ";
  const hour12 = hours % 12 || 12;
  const timeString = `${hour12}:${minutes.toString().padStart(2, "0")} ${ampm}`;
  const timeElement = document.getElementById("currentTime");
  if (timeElement) timeElement.textContent = timeString;
}

// نمایش هشدار
function showRcc8barAlert(message, type = "info", duration = 3000) {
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
function formatRcc8barCurrency(amount) {
  if (amount === undefined || amount === null) return "-";
  if (currentRcc8barCurrency === "AFN") {
    return amount.toFixed(2) + " ؋";
  } else {
    return "$" + amount.toFixed(2);
  }
}

// ========== توابع اصلی ==========

// تغییر نوع واحد پول
function changeRcc8barCurrencyType(type) {
  currentRcc8barCurrency = type;

  // به‌روزرسانی نمادها
  document
    .querySelectorAll(".currency-symbol, .currency-unit")
    .forEach((el) => {
      el.textContent = currentRcc8barCurrency === "AFN" ? "؋" : "$";
    });

  if (rcc8barLastResults) {
    calculateRcc8bar();
  }

  // ذخیره در localStorage
  localStorage.setItem("preferredRcc8barCurrency", type);
}

// حالت تاریک
function toggleRcc8barDarkMode() {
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
  if (rcc8barChart) {
    const textColor = document.body.classList.contains("dark-mode")
      ? "#fff"
      : "#333";
    rcc8barChart.options.plugins.legend.labels.color = textColor;
    rcc8barChart.options.plugins.title.color = textColor;
    rcc8barChart.update();
  }
}

// تغییر نرخ ارز
function updateRcc8barExchangeRate() {
  const rateInput = document.getElementById("exchangeRate");
  if (rateInput) {
    rcc8barExchangeRate = parseFloat(rateInput.value) || 85;
    if (rcc8barLastResults) {
      calculateRcc8bar();
    }
  }
}

// تغییر واحد طول
function changeRcc8barLengthUnit() {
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
function loadRcc8barGradePreset() {
  const grade = document.getElementById("concreteGrade").value;

  if (grade === "custom") return;

  const preset = rcc8barGradePresets[grade];
  if (!preset) return;

  document.getElementById("cementRatio").value = preset.cement;
  document.getElementById("sandRatio").value = preset.sand;
  document.getElementById("aggregateRatio").value = preset.aggregate;

  showRcc8barAlert(rcc8barLanguages[currentRcc8barLanguage].success, "success");
}

// به‌روزرسانی توزیع سیخها بر اساس چیدمان
function updateBarDistribution() {
  const arrangement = document.getElementById("barArrangement").value;
  const barDist = document.getElementById("barDistribution");

  if (arrangement === "fourEachSide") {
    barDist.textContent = "۸ عدد (۴ در هر طرف)";
  } else if (arrangement === "twoEachCorner") {
    barDist.textContent = "۸ عدد (۲ در هر گوشه)";
  } else if (arrangement === "threeEachSide") {
    barDist.textContent = "۶ عدد (۳ در هر طرف)";
  }
}

// ========== تابع اصلی محاسبه ==========

function calculateRcc8bar() {
  console.log("محاسبه ستون ۸ سیخ شروع شد...");

  // گرفتن مقادیر
  let columnSideA =
    parseFloat(document.getElementById("columnSideA")?.value) || 0;
  let columnSideB =
    parseFloat(document.getElementById("columnSideB")?.value) || 0;
  let columnHeight =
    parseFloat(document.getElementById("columnHeight")?.value) || 0;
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
    parseFloat(document.getElementById("mainBarDia")?.value) || 16;
  const stirrupDia =
    parseFloat(document.getElementById("stirrupDia")?.value) || 12.7;
  const stirrupSpacing =
    parseFloat(document.getElementById("stirrupSpacing")?.value) || 150;
  const overlap = parseFloat(document.getElementById("overlap")?.value) || 0;

  const barArrangement =
    document.getElementById("barArrangement")?.value || "fourEachSide";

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

  columnSideA = columnSideA * lengthFactor;
  columnSideB = columnSideB * lengthFactor;
  columnHeight = columnHeight * lengthFactor;
  concreteCover = concreteCover / 1000; // mm به m

  // اعتبارسنجی
  if (columnSideA <= 0 || columnSideB <= 0 || columnHeight <= 0) {
    showRcc8barAlert(rcc8barLanguages[currentRcc8barLanguage].error, "error");
    return;
  }

  if (cementRatio <= 0 || sandRatio <= 0 || aggregateRatio <= 0) {
    showRcc8barAlert(rcc8barLanguages[currentRcc8barLanguage].error, "error");
    return;
  }

  // محاسبه حجم کانکریت
  const columnVolume = columnSideA * columnSideB * columnHeight * quantity;

  // حجم خشک
  const dryVolume = columnVolume * dryVolumeFactor;

  // مجموع نسبت‌ها
  const totalRatio = cementRatio + sandRatio + aggregateRatio;

  // حجم مواد
  const cementVolume = (cementRatio / totalRatio) * dryVolume;
  const sandVolume = (sandRatio / totalRatio) * dryVolume;
  const aggregateVolume = (aggregateRatio / totalRatio) * dryVolume;

  // وزن مواد
  const cementWeight = cementVolume * rcc8barDensities.cement;
  const sandWeight = sandVolume * rcc8barDensities.sand;
  const aggregateWeight = aggregateVolume * rcc8barDensities.aggregate;
  const concreteWeight = columnVolume * rcc8barDensities.concrete;

  // تعداد بوری‌های سیمنت
  const cementBags = cementWeight / cementBagWeight;

  // مقدار آب
  const waterVolume = (cementWeight * waterCementRatio) / 1000;
  const waterWeight = waterVolume * 1000;

  // مقدارadmixture
  const admixtureWeight = (cementWeight * admixturePercent) / 100;
  const admixtureVolume = admixtureWeight / rcc8barDensities.admixture;

  // فارم ورک
  const formworkArea =
    2 * (columnSideA + columnSideB) * columnHeight * quantity;

  // ========== محاسبات فولاد ==========

  // ابعاد داخلی ستون (بعد از کسر پوشش کانکریت)
  const coreSideA = columnSideA - 2 * concreteCover;
  const coreSideB = columnSideB - 2 * concreteCover;

  // تعیین تعداد سیخها بر اساس چیدمان
  let mainBarNos = 8; // پیش‌فرض

  if (barArrangement === "fourEachSide") {
    mainBarNos = 8; // 4 در هر طرف
  } else if (barArrangement === "twoEachCorner") {
    mainBarNos = 8; // 2 در هر گوشه
  } else if (barArrangement === "threeEachSide") {
    mainBarNos = 6; // 3 در هر طرف (برای مقایسه)
  }

  // طول برش سیخ (با احتساب هم‌پوشانی)
  const mainBarCutLength = (columnHeight + overlap / 1000) * quantity;

  // وزن سیخ اصلی
  const mainBarWeight =
    mainBarCutLength *
    mainBarNos *
    steelDensityKgPerMm2PerM *
    Math.pow(mainBarDia, 2);

  // محاسبه طول خاموت
  // طول یک خاموت = 2*(a + b) + 2*hook (تقریبی 24*d)
  const stirrupPerimeter = 2 * (coreSideA + coreSideB);
  const hookLength = (24 * stirrupDia) / 1000; // طول قلاب بر حسب متر
  const stirrupLengthPerPiece = stirrupPerimeter + 2 * hookLength;

  // تعداد خاموت
  const stirrupNos = Math.ceil(columnHeight / (stirrupSpacing / 1000)) + 1;
  const totalStirrupNos = stirrupNos * quantity;

  // طول برش خاموت
  const stirrupCutLength = stirrupLengthPerPiece * totalStirrupNos;

  // وزن خاموت
  const stirrupWeight =
    stirrupCutLength * steelDensityKgPerMm2PerM * Math.pow(stirrupDia, 2);

  // وزن کل فولاد
  const totalSteelWeight = mainBarWeight + stirrupWeight;

  // حجم فولاد
  const steelVolume = totalSteelWeight / rcc8barDensities.steel;

  // ========== محاسبات قیمت ==========

  let cementCost,
    sandCost,
    aggregateCost,
    concreteCost,
    steelCost,
    formworkCost,
    totalCost;

  if (currentRcc8barCurrency === "AFN") {
    cementCost = cementBags * cementBagRate;
    sandCost = sandVolume * sandRate;
    aggregateCost = aggregateVolume * aggregateRate;
    concreteCost = columnVolume * concreteRate;
    steelCost = totalSteelWeight * steelRate;
    formworkCost = formworkArea * formworkRate;
  } else {
    cementCost = (cementBags * cementBagRate) / rcc8barExchangeRate;
    sandCost = (sandVolume * sandRate) / rcc8barExchangeRate;
    aggregateCost = (aggregateVolume * aggregateRate) / rcc8barExchangeRate;
    concreteCost = (columnVolume * concreteRate) / rcc8barExchangeRate;
    steelCost = (totalSteelWeight * steelRate) / rcc8barExchangeRate;
    formworkCost = (formworkArea * formworkRate) / rcc8barExchangeRate;
  }

  const materialsCost =
    cementCost + sandCost + aggregateCost + steelCost + formworkCost;
  const perM3Cost = columnVolume > 0 ? materialsCost / columnVolume : 0;
  totalCost = materialsCost;

  // ذخیره نتایج
  rcc8barLastResults = {
    columnVolume,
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
  };

  console.log("نتایج ستون ۸ سیخ:", rcc8barLastResults);

  // به‌روزرسانی جداول
  updateRcc8barResultsTables(rcc8barLastResults);

  // به‌روزرسانی نمودار
  setTimeout(
    () =>
      updateRcc8barChart(
        cementCost,
        sandCost,
        aggregateCost,
        steelCost,
        formworkCost,
      ),
    100,
  );

  showRcc8barAlert(rcc8barLanguages[currentRcc8barLanguage].success, "success");
}

// ========== به‌روزرسانی جداول ==========

function updateRcc8barResultsTables(results) {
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
  document.getElementById("totalSteelCost").textContent = formatRcc8barCurrency(
    results.totalSteelCost,
  );

  // جدول حجم
  document.getElementById("volume").textContent =
    results.columnVolume.toFixed(3);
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
  document.getElementById("concreteCost").textContent = formatRcc8barCurrency(
    results.concreteCost,
  );
  document.getElementById("cementCost").textContent = formatRcc8barCurrency(
    results.cementCost,
  );
  document.getElementById("sandCost").textContent = formatRcc8barCurrency(
    results.sandCost,
  );
  document.getElementById("aggregateCost").textContent = formatRcc8barCurrency(
    results.aggregateCost,
  );
  document.getElementById("steelCost").textContent = formatRcc8barCurrency(
    results.steelCost,
  );
  document.getElementById("formworkCost").textContent = formatRcc8barCurrency(
    results.formworkCost,
  );
  document.getElementById("perM3Cost").textContent = formatRcc8barCurrency(
    results.perM3Cost,
  );
  document.getElementById("totalCost").textContent = formatRcc8barCurrency(
    results.totalCost,
  );
}

// ========== نمودار ==========

function updateRcc8barChart(
  cementCost,
  sandCost,
  aggregateCost,
  steelCost,
  formworkCost,
) {
  const canvas = document.getElementById("rcc8barCostChart");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  if (rcc8barChart) {
    rcc8barChart.destroy();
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

  const trans = rcc8barLanguages[currentRcc8barLanguage];

  rcc8barChart = new Chart(ctx, {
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
            "#2980b9",
            "#3498db",
            "#e67e22",
            "#95a5a6",
            "#f1c40f",
          ],
          hoverBackgroundColor: [
            "#3498db",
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
              return `${label}: ${formatRcc8barCurrency(value)} (${percentage}%)`;
            },
          },
        },
      },
    },
  });
}

// ========== تبدیل واحدها ==========

let currentRcc8barVolumeUnit = "m3";
let currentRcc8barWeightUnit = "kg";

function convertRcc8barVolumeUnits() {
  if (!rcc8barLastResults) {
    showRcc8barAlert(
      rcc8barLanguages[currentRcc8barLanguage].warning,
      "warning",
    );
    return;
  }

  const units = ["m3", "ft3", "yd3", "brass"];
  const nextIndex =
    (units.indexOf(currentRcc8barVolumeUnit) + 1) % units.length;
  currentRcc8barVolumeUnit = units[nextIndex];

  const conv = rcc8barVolumeConversions[currentRcc8barVolumeUnit];
  const unitName = conv.name[currentRcc8barLanguage];
  const factor = conv.factor;

  const message =
    `${rcc8barLanguages[currentRcc8barLanguage].clickToConvertVolume}:\n\n` +
    `${rcc8barLanguages[currentRcc8barLanguage].volume}: ${(rcc8barLastResults.columnVolume * factor).toFixed(3)} ${unitName}\n` +
    `${rcc8barLanguages[currentRcc8barLanguage].dryVolume}: ${(rcc8barLastResults.dryVolume * factor).toFixed(3)} ${unitName}\n` +
    `${rcc8barLanguages[currentRcc8barLanguage].cementVolume}: ${(rcc8barLastResults.cementVolume * factor).toFixed(3)} ${unitName}\n` +
    `${rcc8barLanguages[currentRcc8barLanguage].sandVolume}: ${(rcc8barLastResults.sandVolume * factor).toFixed(3)} ${unitName}\n` +
    `${rcc8barLanguages[currentRcc8barLanguage].aggregateVolume}: ${(rcc8barLastResults.aggregateVolume * factor).toFixed(3)} ${unitName}`;

  showRcc8barAlert(message, "info", 5000);
}

function convertRcc8barWeightUnits() {
  if (!rcc8barLastResults) {
    showRcc8barAlert(
      rcc8barLanguages[currentRcc8barLanguage].warning,
      "warning",
    );
    return;
  }

  const units = ["kg", "lb", "tonne", "usTon"];
  const nextIndex =
    (units.indexOf(currentRcc8barWeightUnit) + 1) % units.length;
  currentRcc8barWeightUnit = units[nextIndex];

  const conv = rcc8barWeightConversions[currentRcc8barWeightUnit];
  const unitName = conv.name[currentRcc8barLanguage];
  const factor = conv.factor;

  const message =
    `${rcc8barLanguages[currentRcc8barLanguage].clickToConvertWeight}:\n\n` +
    `${rcc8barLanguages[currentRcc8barLanguage].concreteWeight}: ${(rcc8barLastResults.concreteWeight * factor).toFixed(2)} ${unitName}\n` +
    `${rcc8barLanguages[currentRcc8barLanguage].cementWeight}: ${(rcc8barLastResults.cementWeight * factor).toFixed(2)} ${unitName}\n` +
    `${rcc8barLanguages[currentRcc8barLanguage].sandWeight}: ${(rcc8barLastResults.sandWeight * factor).toFixed(2)} ${unitName}\n` +
    `${rcc8barLanguages[currentRcc8barLanguage].aggregateWeight}: ${(rcc8barLastResults.aggregateWeight * factor).toFixed(2)} ${unitName}\n` +
    `${rcc8barLanguages[currentRcc8barLanguage].steelWeight}: ${(rcc8barLastResults.totalSteelWeight * factor).toFixed(2)} ${unitName}`;

  showRcc8barAlert(message, "info", 5000);
}

// ========== تاریخچه ==========

function showRcc8barHistory() {
  const saved = JSON.parse(localStorage.getItem("rcc8barCalculations") || "[]");
  const modalBody = document.getElementById("rcc8barHistoryModalBody");
  const modalTitle = document.getElementById("historyModalTitle");

  if (!modalBody) return;

  if (modalTitle) {
    modalTitle.textContent = rcc8barLanguages[currentRcc8barLanguage].history;
  }

  if (saved.length === 0) {
    modalBody.innerHTML = `<p class="text-center text-muted my-3">${rcc8barLanguages[currentRcc8barLanguage].noHistory}</p>`;
  } else {
    let html = "";
    saved
      .slice()
      .reverse()
      .forEach((calc, index) => {
        const actualIndex = saved.length - 1 - index;
        const date = calc.date || new Date().toLocaleString();
        html += `
                <div class="history-item" onclick="loadRcc8barHistoryItem(${actualIndex})">
                    <div>
                        <small class="text-muted">${date}</small>
                        <div><strong>${calc.results?.columnVolume?.toFixed(2) || 0} m³</strong></div>
                        <div><small>Steel: ${calc.results?.totalSteelWeight?.toFixed(0) || 0} kg</small></div>
                    </div>
                    <div class="text-left">
                        <span class="badge" style="background-color: #2980b9;">${calc.currency || "AFN"}</span>
                        <div>${formatRcc8barCurrency(calc.results?.totalCost || 0)}</div>
                    </div>
                </div>
            `;
      });
    modalBody.innerHTML = html;
  }

  // نمایش مودال با Bootstrap
  try {
    const modal = new bootstrap.Modal(
      document.getElementById("rcc8barHistoryModal"),
    );
    modal.show();
  } catch (e) {
    console.error("خطا در نمایش مودال:", e);
  }
}

function loadRcc8barHistoryItem(index) {
  const saved = JSON.parse(localStorage.getItem("rcc8barCalculations") || "[]");
  const calc = saved[index];

  if (!calc || !calc.results) return;

  // بستن مودال
  try {
    const modal = bootstrap.Modal.getInstance(
      document.getElementById("rcc8barHistoryModal"),
    );
    if (modal) modal.hide();
  } catch (e) {
    console.error("خطا در بستن مودال:", e);
  }

  // تنظیم واحد پول
  if (calc.currency === "USD" && currentRcc8barCurrency === "AFN") {
    document.getElementById("rcc8barCurrencySelect").value = "USD";
    changeRcc8barCurrencyType("USD");
  } else if (calc.currency === "AFN" && currentRcc8barCurrency === "USD") {
    document.getElementById("rcc8barCurrencySelect").value = "AFN";
    changeRcc8barCurrencyType("AFN");
  }

  rcc8barLastResults = calc.results;
  updateRcc8barResultsTables(rcc8barLastResults);
  updateRcc8barChart(
    rcc8barLastResults.cementCost,
    rcc8barLastResults.sandCost,
    rcc8barLastResults.aggregateCost,
    rcc8barLastResults.steelCost,
    rcc8barLastResults.formworkCost,
  );

  showRcc8barAlert(rcc8barLanguages[currentRcc8barLanguage].loaded, "success");
}

function saveRcc8barCalculation() {
  if (!rcc8barLastResults) {
    showRcc8barAlert(
      rcc8barLanguages[currentRcc8barLanguage].warning,
      "warning",
    );
    return;
  }

  const saved = JSON.parse(localStorage.getItem("rcc8barCalculations") || "[]");
  const calculation = {
    date: new Date().toLocaleString(
      currentRcc8barLanguage === "eng" ? "en-US" : "fa-IR",
    ),
    results: { ...rcc8barLastResults },
    currency: currentRcc8barCurrency,
  };

  saved.push(calculation);

  // محدود کردن به 30 مورد آخر
  if (saved.length > 30) {
    saved.splice(0, saved.length - 30);
  }

  localStorage.setItem("rcc8barCalculations", JSON.stringify(saved));
  showRcc8barAlert(rcc8barLanguages[currentRcc8barLanguage].saved, "success");
}

// ========== PDF ==========

function generateRcc8barPDF() {
  if (!rcc8barLastResults) {
    showRcc8barAlert(
      rcc8barLanguages[currentRcc8barLanguage].warning,
      "warning",
    );
    return;
  }

  if (typeof html2pdf === "undefined") {
    showRcc8barAlert(
      rcc8barLanguages[currentRcc8barLanguage].pdfError,
      "error",
    );
    return;
  }

  const element = document.getElementById("calculator-card");
  if (!element) return;

  const opt = {
    margin: [0.5, 0.5, 0.5, 0.5],
    filename: `rcc8bar_calculation_${new Date().getTime()}.pdf`,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, logging: false },
    jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
  };

  showRcc8barAlert(
    rcc8barLanguages[currentRcc8barLanguage].loading,
    "info",
    2000,
  );

  try {
    html2pdf().set(opt).from(element).save();
  } catch (error) {
    console.error("خطا در ساخت PDF:", error);
    showRcc8barAlert(
      rcc8barLanguages[currentRcc8barLanguage].pdfError,
      "error",
    );
  }
}

// ========== اشتراک‌گذاری ==========

function shareRcc8barResults() {
  if (!rcc8barLastResults) {
    showRcc8barAlert(
      rcc8barLanguages[currentRcc8barLanguage].warning,
      "warning",
    );
    return;
  }

  const trans = rcc8barLanguages[currentRcc8barLanguage];

  const arrangementMap = {
    fourEachSide: trans.fourEachSide,
    twoEachCorner: trans.twoEachCorner,
    threeEachSide: trans.threeEachSide,
  };

  const arrangement =
    document.getElementById("barArrangement")?.value || "fourEachSide";

  const text = `
🏗️ ${trans.appTitle}
📅 ${new Date().toLocaleString()}
==================
📐 ${trans.volume}: ${rcc8barLastResults.columnVolume.toFixed(3)} m³
🪨 ${trans.cementBags}: ${rcc8barLastResults.cementBags.toFixed(1)} ${trans.bags}
🪨 ${trans.sandVolume}: ${rcc8barLastResults.sandVolume.toFixed(3)} m³
🪨 ${trans.aggregateVolume}: ${rcc8barLastResults.aggregateVolume.toFixed(3)} m³
⚙️ Main Bars (${rcc8barLastResults.mainBarDia}mm): ${rcc8barLastResults.mainBarNos} × ${rcc8barLastResults.mainBarWeight.toFixed(0)} kg
⚙️ Stirrups: ${rcc8barLastResults.stirrupNos} × ${rcc8barLastResults.stirrupWeight.toFixed(0)} kg
⚖️ ${trans.totalSteelWeight}: ${rcc8barLastResults.totalSteelWeight.toFixed(0)} kg
==================
💰 ${trans.cementCost}: ${formatRcc8barCurrency(rcc8barLastResults.cementCost)}
💰 ${trans.sandCost}: ${formatRcc8barCurrency(rcc8barLastResults.sandCost)}
💰 ${trans.aggregateCost}: ${formatRcc8barCurrency(rcc8barLastResults.aggregateCost)}
💰 ${trans.steelCost}: ${formatRcc8barCurrency(rcc8barLastResults.steelCost)}
💰 ${trans.formworkCost}: ${formatRcc8barCurrency(rcc8barLastResults.formworkCost)}
💵 ${trans.totalCost}: ${formatRcc8barCurrency(rcc8barLastResults.totalCost)}
💵 ${trans.perCubicMeterCost}: ${formatRcc8barCurrency(rcc8barLastResults.perM3Cost)}
==================
📱 ${trans.appTitle}
    `;

  if (navigator.share) {
    navigator
      .share({
        title: trans.appTitle,
        text: text,
      })
      .catch(() => copyRcc8barToClipboard(text));
  } else {
    copyRcc8barToClipboard(text);
  }
}

function copyRcc8barToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        showRcc8barAlert(
          rcc8barLanguages[currentRcc8barLanguage].copied,
          "success",
        );
      })
      .catch(() => {
        fallbackRcc8barCopy(text);
      });
  } else {
    fallbackRcc8barCopy(text);
  }
}

function fallbackRcc8barCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  try {
    document.execCommand("copy");
    showRcc8barAlert(
      rcc8barLanguages[currentRcc8barLanguage].copied,
      "success",
    );
  } catch (err) {
    prompt(rcc8barLanguages[currentRcc8barLanguage].info, text);
  }

  document.body.removeChild(textarea);
}

// ========== مقداردهی اولیه ==========

document.addEventListener("DOMContentLoaded", function () {
  console.log("صفحه ستون ۸ سیخ کاملاً بارگذاری شد");

  // شروع تایمر
  updateRcc8barTime();
  setInterval(updateRcc8barTime, 1000);

  // تنظیم رویدادها
  setupRcc8barEventListeners();

  // بارگذاری زبان ذخیره شده
  const savedLang = localStorage.getItem("preferredRcc8barLanguage");
  if (savedLang && rcc8barLanguages[savedLang]) {
    document.getElementById("rcc8barLanguageSelect").value = savedLang;
    changeRcc8barLanguage(savedLang);
  }

  // بارگذاری واحد پول ذخیره شده
  const savedCurrency = localStorage.getItem("preferredRcc8barCurrency");
  if (savedCurrency) {
    document.getElementById("rcc8barCurrencySelect").value = savedCurrency;
    changeRcc8barCurrencyType(savedCurrency);
  }

  // به‌روزرسانی توزیع سیخها
  updateBarDistribution();

  // محاسبۀ اولیه
  setTimeout(() => {
    calculateRcc8bar();

    // بارگذاری آخرین محاسبه
    try {
      const saved = JSON.parse(
        localStorage.getItem("rcc8barCalculations") || "[]",
      );
      if (saved.length > 0) {
        const last = saved[saved.length - 1];
        if (last && last.currency && last.currency !== currentRcc8barCurrency) {
          document.getElementById("rcc8barCurrencySelect").value =
            last.currency;
          changeRcc8barCurrencyType(last.currency);
        }
      }
    } catch (e) {
      console.error("خطا در بارگذاری تاریخچه:", e);
    }
  }, 200);
});

function setupRcc8barEventListeners() {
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
        calculateRcc8bar();
      }
    });
  });

  // ذخیره انتخاب واحد پول
  const currencySelect = document.getElementById("rcc8barCurrencySelect");
  if (currencySelect) {
    currencySelect.addEventListener("change", function () {
      localStorage.setItem("preferredRcc8barCurrency", this.value);
    });
  }

  // به‌روزرسانی توزیع با تغییر چیدمان
  const barArrangementSelect = document.getElementById("barArrangement");
  if (barArrangementSelect) {
    barArrangementSelect.addEventListener("change", updateBarDistribution);
  }
}

// ========== توابع سراسری برای فراخوانی از HTML ==========
window.toggleRcc8barDarkMode = toggleRcc8barDarkMode;
window.updateRcc8barExchangeRate = updateRcc8barExchangeRate;
window.changeRcc8barCurrencyType = changeRcc8barCurrencyType;
window.changeRcc8barLengthUnit = changeRcc8barLengthUnit;
window.loadRcc8barGradePreset = loadRcc8barGradePreset;
window.updateBarDistribution = updateBarDistribution;
window.calculateRcc8bar = calculateRcc8bar;
window.convertRcc8barVolumeUnits = convertRcc8barVolumeUnits;
window.convertRcc8barWeightUnits = convertRcc8barWeightUnits;
window.showRcc8barHistory = showRcc8barHistory;
window.loadRcc8barHistoryItem = loadRcc8barHistoryItem;
window.saveRcc8barCalculation = saveRcc8barCalculation;
window.generateRcc8barPDF = generateRcc8barPDF;
window.shareRcc8barResults = shareRcc8barResults;
window.changeRcc8barLanguage = changeRcc8barLanguage;
