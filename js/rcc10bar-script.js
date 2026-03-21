// ========== متغیرهای سراسری ==========
let currentRcc10barCurrency = "AFN";
let rcc10barExchangeRate = 85;
let rcc10barChart = null;
let rcc10barLastResults = null;

// پریست‌هایگرید کانکریت
const rcc10barGradePresets = {
  m15: { cement: 1, sand: 2, aggregate: 4, name: "M15" },
  m20: { cement: 1, sand: 1.5, aggregate: 3, name: "M20" },
  m25: { cement: 1, sand: 1, aggregate: 2, name: "M25" },
  m30: { cement: 1, sand: 0.75, aggregate: 1.5, name: "M30" },
};

// نرخ‌های تبدیل حجم
const rcc10barVolumeConversions = {
  m3: { factor: 1, name: { prs: "m³", pus: "m³", eng: "m³" } },
  ft3: { factor: 35.315, name: { prs: "ft³", pus: "ft³", eng: "ft³" } },
  yd3: { factor: 1.308, name: { prs: "yd³", pus: "yd³", eng: "yd³" } },
  brass: { factor: 0.1, name: { prs: "brass", pus: "brass", eng: "brass" } },
};

// نرخ‌های تبدیل وزن
const rcc10barWeightConversions = {
  kg: { factor: 1, name: { prs: "kg", pus: "kg", eng: "kg" } },
  lb: { factor: 2.20462, name: { prs: "lb", pus: "lb", eng: "lb" } },
  tonne: { factor: 0.001, name: { prs: "تن", pus: "ټنه", eng: "tonne" } },
  usTon: {
    factor: 0.00110231,
    name: { prs: "تن امریکایی", pus: "امریکايي ټنه", eng: "US ton" },
  },
};

// چگالی مواد (kg/m³)
const rcc10barDensities = {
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
function updateRcc10barTime() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const ampm =
    hours >= 12
      ? currentRcc10barLanguage === "eng"
        ? "PM"
        : currentRcc10barLanguage === "pus"
          ? "غ.م"
          : "ب.ظ"
      : currentRcc10barLanguage === "eng"
        ? "AM"
        : currentRcc10barLanguage === "pus"
          ? "غ.و"
          : "ق.ظ";
  const hour12 = hours % 12 || 12;
  const timeString = `${hour12}:${minutes.toString().padStart(2, "0")} ${ampm}`;
  const timeElement = document.getElementById("currentTime");
  if (timeElement) timeElement.textContent = timeString;
}

// نمایش هشدار
function showRcc10barAlert(message, type = "info", duration = 3000) {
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
function formatRcc10barCurrency(amount) {
  if (amount === undefined || amount === null) return "-";
  if (currentRcc10barCurrency === "AFN") {
    return amount.toFixed(2) + " ؋";
  } else {
    return "$" + amount.toFixed(2);
  }
}

// ========== توابع اصلی ==========

// تغییر نوع واحد پول
function changeRcc10barCurrencyType(type) {
  currentRcc10barCurrency = type;

  // به‌روزرسانی نمادها
  document
    .querySelectorAll(".currency-symbol, .currency-unit")
    .forEach((el) => {
      el.textContent = currentRcc10barCurrency === "AFN" ? "؋" : "$";
    });

  if (rcc10barLastResults) {
    calculateRcc10bar();
  }

  // ذخیره در localStorage
  localStorage.setItem("preferredRcc10barCurrency", type);
}

// حالت تاریک
function toggleRcc10barDarkMode() {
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
  if (rcc10barChart) {
    const textColor = document.body.classList.contains("dark-mode")
      ? "#fff"
      : "#333";
    rcc10barChart.options.plugins.legend.labels.color = textColor;
    rcc10barChart.options.plugins.title.color = textColor;
    rcc10barChart.update();
  }
}

// تغییر نرخ ارز
function updateRcc10barExchangeRate() {
  const rateInput = document.getElementById("exchangeRate");
  if (rateInput) {
    rcc10barExchangeRate = parseFloat(rateInput.value) || 85;
    if (rcc10barLastResults) {
      calculateRcc10bar();
    }
  }
}

// تغییر واحد طول
function changeRcc10barLengthUnit() {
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
function loadRcc10barGradePreset() {
  const grade = document.getElementById("concreteGrade").value;

  if (grade === "custom") return;

  const preset = rcc10barGradePresets[grade];
  if (!preset) return;

  document.getElementById("cementRatio").value = preset.cement;
  document.getElementById("sandRatio").value = preset.sand;
  document.getElementById("aggregateRatio").value = preset.aggregate;

  showRcc10barAlert(
    rcc10barLanguages[currentRcc10barLanguage].success,
    "success",
  );
}

// به‌روزرسانی توزیع سیخها بر اساس چیدمان
function updateBarDistribution() {
  const arrangement = document.getElementById("barArrangement").value;
  const barDist = document.getElementById("barDistribution");
  const trans = rcc10barLanguages[currentRcc10barLanguage];

  if (arrangement === "fiveEachSide") {
    barDist.textContent = "۱۰ عدد (۵ در هر طرف)";
  } else if (arrangement === "threeEachCorner") {
    barDist.textContent = "۱۲ عدد (۳ در هر گوشه)";
  } else if (arrangement === "fourCornerSixMid") {
    barDist.textContent = "۴ گوشه + ۶ وسط = ۱۰ عدد";
  } else if (arrangement === "fiveCornerFiveMid") {
    barDist.textContent = "۵ گوشه + ۵ وسط = ۱۰ عدد";
  }
}

// ========== تابع اصلی محاسبه ==========

function calculateRcc10bar() {
  console.log("محاسبه ستون ۱۰ سیخ شروع شد...");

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
    parseFloat(document.getElementById("mainBarDia")?.value) || 22;
  const stirrupDia =
    parseFloat(document.getElementById("stirrupDia")?.value) || 12.7;
  const stirrupSpacing =
    parseFloat(document.getElementById("stirrupSpacing")?.value) || 150;
  const overlap = parseFloat(document.getElementById("overlap")?.value) || 0;

  const barArrangement =
    document.getElementById("barArrangement")?.value || "fiveEachSide";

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
    showRcc10barAlert(
      rcc10barLanguages[currentRcc10barLanguage].error,
      "error",
    );
    return;
  }

  if (cementRatio <= 0 || sandRatio <= 0 || aggregateRatio <= 0) {
    showRcc10barAlert(
      rcc10barLanguages[currentRcc10barLanguage].error,
      "error",
    );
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
  const cementWeight = cementVolume * rcc10barDensities.cement;
  const sandWeight = sandVolume * rcc10barDensities.sand;
  const aggregateWeight = aggregateVolume * rcc10barDensities.aggregate;
  const concreteWeight = columnVolume * rcc10barDensities.concrete;

  // تعداد بوری‌های سیمنت
  const cementBags = cementWeight / cementBagWeight;

  // مقدار آب
  const waterVolume = (cementWeight * waterCementRatio) / 1000;
  const waterWeight = waterVolume * 1000;

  // مقدارadmixture
  const admixtureWeight = (cementWeight * admixturePercent) / 100;
  const admixtureVolume = admixtureWeight / rcc10barDensities.admixture;

  // فارم ورک
  const formworkArea =
    2 * (columnSideA + columnSideB) * columnHeight * quantity;

  // ========== محاسبات فولاد ==========

  // ابعاد داخلی ستون (بعد از کسر پوشش کانکریت)
  const coreSideA = columnSideA - 2 * concreteCover;
  const coreSideB = columnSideB - 2 * concreteCover;

  // تعیین تعداد سیخها بر اساس چیدمان
  let mainBarNos = 10; // پیش‌فرض

  if (barArrangement === "fiveEachSide") {
    mainBarNos = 10; // 5 در هر طرف
  } else if (barArrangement === "threeEachCorner") {
    mainBarNos = 12; // 3 در هر گوشه (برای ستون مستطیلی، 4 گوشه = 12 سیخ)
  } else if (barArrangement === "fourCornerSixMid") {
    mainBarNos = 10; // 4 گوشه + 6 وسط
  } else if (barArrangement === "fiveCornerFiveMid") {
    mainBarNos = 10; // 5 گوشه + 5 وسط (چیدمان خاص)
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
  const steelVolume = totalSteelWeight / rcc10barDensities.steel;

  // ========== محاسبات قیمت ==========

  let cementCost,
    sandCost,
    aggregateCost,
    concreteCost,
    steelCost,
    formworkCost,
    totalCost;

  if (currentRcc10barCurrency === "AFN") {
    cementCost = cementBags * cementBagRate;
    sandCost = sandVolume * sandRate;
    aggregateCost = aggregateVolume * aggregateRate;
    concreteCost = columnVolume * concreteRate;
    steelCost = totalSteelWeight * steelRate;
    formworkCost = formworkArea * formworkRate;
  } else {
    cementCost = (cementBags * cementBagRate) / rcc10barExchangeRate;
    sandCost = (sandVolume * sandRate) / rcc10barExchangeRate;
    aggregateCost = (aggregateVolume * aggregateRate) / rcc10barExchangeRate;
    concreteCost = (columnVolume * concreteRate) / rcc10barExchangeRate;
    steelCost = (totalSteelWeight * steelRate) / rcc10barExchangeRate;
    formworkCost = (formworkArea * formworkRate) / rcc10barExchangeRate;
  }

  const materialsCost =
    cementCost + sandCost + aggregateCost + steelCost + formworkCost;
  const perM3Cost = columnVolume > 0 ? materialsCost / columnVolume : 0;
  totalCost = materialsCost;

  // ذخیره نتایج
  rcc10barLastResults = {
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

  console.log("نتایج ستون ۱۰ سیخ:", rcc10barLastResults);

  // به‌روزرسانی جداول
  updateRcc10barResultsTables(rcc10barLastResults);

  // به‌روزرسانی نمودار
  setTimeout(
    () =>
      updateRcc10barChart(
        cementCost,
        sandCost,
        aggregateCost,
        steelCost,
        formworkCost,
      ),
    100,
  );

  showRcc10barAlert(
    rcc10barLanguages[currentRcc10barLanguage].success,
    "success",
  );
}

// ========== به‌روزرسانی جداول ==========

function updateRcc10barResultsTables(results) {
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
    formatRcc10barCurrency(results.totalSteelCost);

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
  document.getElementById("concreteCost").textContent = formatRcc10barCurrency(
    results.concreteCost,
  );
  document.getElementById("cementCost").textContent = formatRcc10barCurrency(
    results.cementCost,
  );
  document.getElementById("sandCost").textContent = formatRcc10barCurrency(
    results.sandCost,
  );
  document.getElementById("aggregateCost").textContent = formatRcc10barCurrency(
    results.aggregateCost,
  );
  document.getElementById("steelCost").textContent = formatRcc10barCurrency(
    results.steelCost,
  );
  document.getElementById("formworkCost").textContent = formatRcc10barCurrency(
    results.formworkCost,
  );
  document.getElementById("perM3Cost").textContent = formatRcc10barCurrency(
    results.perM3Cost,
  );
  document.getElementById("totalCost").textContent = formatRcc10barCurrency(
    results.totalCost,
  );
}

// ========== نمودار ==========

function updateRcc10barChart(
  cementCost,
  sandCost,
  aggregateCost,
  steelCost,
  formworkCost,
) {
  const canvas = document.getElementById("rcc10barCostChart");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  if (rcc10barChart) {
    rcc10barChart.destroy();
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

  const trans = rcc10barLanguages[currentRcc10barLanguage];

  rcc10barChart = new Chart(ctx, {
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
              return `${label}: ${formatRcc10barCurrency(value)} (${percentage}%)`;
            },
          },
        },
      },
    },
  });
}

// ========== تبدیل واحدها ==========

let currentRcc10barVolumeUnit = "m3";
let currentRcc10barWeightUnit = "kg";

function convertRcc10barVolumeUnits() {
  if (!rcc10barLastResults) {
    showRcc10barAlert(
      rcc10barLanguages[currentRcc10barLanguage].warning,
      "warning",
    );
    return;
  }

  const units = ["m3", "ft3", "yd3", "brass"];
  const nextIndex =
    (units.indexOf(currentRcc10barVolumeUnit) + 1) % units.length;
  currentRcc10barVolumeUnit = units[nextIndex];

  const conv = rcc10barVolumeConversions[currentRcc10barVolumeUnit];
  const unitName = conv.name[currentRcc10barLanguage];
  const factor = conv.factor;

  const message =
    `${rcc10barLanguages[currentRcc10barLanguage].clickToConvertVolume}:\n\n` +
    `${rcc10barLanguages[currentRcc10barLanguage].volume}: ${(rcc10barLastResults.columnVolume * factor).toFixed(3)} ${unitName}\n` +
    `${rcc10barLanguages[currentRcc10barLanguage].dryVolume}: ${(rcc10barLastResults.dryVolume * factor).toFixed(3)} ${unitName}\n` +
    `${rcc10barLanguages[currentRcc10barLanguage].cementVolume}: ${(rcc10barLastResults.cementVolume * factor).toFixed(3)} ${unitName}\n` +
    `${rcc10barLanguages[currentRcc10barLanguage].sandVolume}: ${(rcc10barLastResults.sandVolume * factor).toFixed(3)} ${unitName}\n` +
    `${rcc10barLanguages[currentRcc10barLanguage].aggregateVolume}: ${(rcc10barLastResults.aggregateVolume * factor).toFixed(3)} ${unitName}`;

  showRcc10barAlert(message, "info", 5000);
}

function convertRcc10barWeightUnits() {
  if (!rcc10barLastResults) {
    showRcc10barAlert(
      rcc10barLanguages[currentRcc10barLanguage].warning,
      "warning",
    );
    return;
  }

  const units = ["kg", "lb", "tonne", "usTon"];
  const nextIndex =
    (units.indexOf(currentRcc10barWeightUnit) + 1) % units.length;
  currentRcc10barWeightUnit = units[nextIndex];

  const conv = rcc10barWeightConversions[currentRcc10barWeightUnit];
  const unitName = conv.name[currentRcc10barLanguage];
  const factor = conv.factor;

  const message =
    `${rcc10barLanguages[currentRcc10barLanguage].clickToConvertWeight}:\n\n` +
    `${rcc10barLanguages[currentRcc10barLanguage].concreteWeight}: ${(rcc10barLastResults.concreteWeight * factor).toFixed(2)} ${unitName}\n` +
    `${rcc10barLanguages[currentRcc10barLanguage].cementWeight}: ${(rcc10barLastResults.cementWeight * factor).toFixed(2)} ${unitName}\n` +
    `${rcc10barLanguages[currentRcc10barLanguage].sandWeight}: ${(rcc10barLastResults.sandWeight * factor).toFixed(2)} ${unitName}\n` +
    `${rcc10barLanguages[currentRcc10barLanguage].aggregateWeight}: ${(rcc10barLastResults.aggregateWeight * factor).toFixed(2)} ${unitName}\n` +
    `${rcc10barLanguages[currentRcc10barLanguage].steelWeight}: ${(rcc10barLastResults.totalSteelWeight * factor).toFixed(2)} ${unitName}`;

  showRcc10barAlert(message, "info", 5000);
}

// ========== تاریخچه ==========

function showRcc10barHistory() {
  const saved = JSON.parse(
    localStorage.getItem("rcc10barCalculations") || "[]",
  );
  const modalBody = document.getElementById("rcc10barHistoryModalBody");
  const modalTitle = document.getElementById("historyModalTitle");

  if (!modalBody) return;

  if (modalTitle) {
    modalTitle.textContent = rcc10barLanguages[currentRcc10barLanguage].history;
  }

  if (saved.length === 0) {
    modalBody.innerHTML = `<p class="text-center text-muted my-3">${rcc10barLanguages[currentRcc10barLanguage].noHistory}</p>`;
  } else {
    let html = "";
    saved
      .slice()
      .reverse()
      .forEach((calc, index) => {
        const actualIndex = saved.length - 1 - index;
        const date = calc.date || new Date().toLocaleString();
        html += `
                <div class="history-item" onclick="loadRcc10barHistoryItem(${actualIndex})">
                    <div>
                        <small class="text-muted">${date}</small>
                        <div><strong>${calc.results?.columnVolume?.toFixed(2) || 0} m³</strong></div>
                        <div><small>Steel: ${calc.results?.totalSteelWeight?.toFixed(0) || 0} kg</small></div>
                    </div>
                    <div class="text-left">
                        <span class="badge" style="background-color: #d35400;">${calc.currency || "AFN"}</span>
                        <div>${formatRcc10barCurrency(calc.results?.totalCost || 0)}</div>
                    </div>
                </div>
            `;
      });
    modalBody.innerHTML = html;
  }

  // نمایش مودال با Bootstrap
  try {
    const modal = new bootstrap.Modal(
      document.getElementById("rcc10barHistoryModal"),
    );
    modal.show();
  } catch (e) {
    console.error("خطا در نمایش مودال:", e);
  }
}

function loadRcc10barHistoryItem(index) {
  const saved = JSON.parse(
    localStorage.getItem("rcc10barCalculations") || "[]",
  );
  const calc = saved[index];

  if (!calc || !calc.results) return;

  // بستن مودال
  try {
    const modal = bootstrap.Modal.getInstance(
      document.getElementById("rcc10barHistoryModal"),
    );
    if (modal) modal.hide();
  } catch (e) {
    console.error("خطا در بستن مودال:", e);
  }

  // تنظیم واحد پول
  if (calc.currency === "USD" && currentRcc10barCurrency === "AFN") {
    document.getElementById("rcc10barCurrencySelect").value = "USD";
    changeRcc10barCurrencyType("USD");
  } else if (calc.currency === "AFN" && currentRcc10barCurrency === "USD") {
    document.getElementById("rcc10barCurrencySelect").value = "AFN";
    changeRcc10barCurrencyType("AFN");
  }

  rcc10barLastResults = calc.results;
  updateRcc10barResultsTables(rcc10barLastResults);
  updateRcc10barChart(
    rcc10barLastResults.cementCost,
    rcc10barLastResults.sandCost,
    rcc10barLastResults.aggregateCost,
    rcc10barLastResults.steelCost,
    rcc10barLastResults.formworkCost,
  );

  showRcc10barAlert(
    rcc10barLanguages[currentRcc10barLanguage].loaded,
    "success",
  );
}

function saveRcc10barCalculation() {
  if (!rcc10barLastResults) {
    showRcc10barAlert(
      rcc10barLanguages[currentRcc10barLanguage].warning,
      "warning",
    );
    return;
  }

  const saved = JSON.parse(
    localStorage.getItem("rcc10barCalculations") || "[]",
  );
  const calculation = {
    date: new Date().toLocaleString(
      currentRcc10barLanguage === "eng" ? "en-US" : "fa-IR",
    ),
    results: { ...rcc10barLastResults },
    currency: currentRcc10barCurrency,
  };

  saved.push(calculation);

  // محدود کردن به 30 مورد آخر
  if (saved.length > 30) {
    saved.splice(0, saved.length - 30);
  }

  localStorage.setItem("rcc10barCalculations", JSON.stringify(saved));
  showRcc10barAlert(
    rcc10barLanguages[currentRcc10barLanguage].saved,
    "success",
  );
}

// ========== PDF ==========

function generateRcc10barPDF() {
  if (!rcc10barLastResults) {
    showRcc10barAlert(
      rcc10barLanguages[currentRcc10barLanguage].warning,
      "warning",
    );
    return;
  }

  if (typeof html2pdf === "undefined") {
    showRcc10barAlert(
      rcc10barLanguages[currentRcc10barLanguage].pdfError,
      "error",
    );
    return;
  }

  const element = document.getElementById("calculator-card");
  if (!element) return;

  const opt = {
    margin: [0.5, 0.5, 0.5, 0.5],
    filename: `rcc10bar_calculation_${new Date().getTime()}.pdf`,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, logging: false },
    jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
  };

  showRcc10barAlert(
    rcc10barLanguages[currentRcc10barLanguage].loading,
    "info",
    2000,
  );

  try {
    html2pdf().set(opt).from(element).save();
  } catch (error) {
    console.error("خطا در ساخت PDF:", error);
    showRcc10barAlert(
      rcc10barLanguages[currentRcc10barLanguage].pdfError,
      "error",
    );
  }
}

// ========== اشتراک‌گذاری ==========

function shareRcc10barResults() {
  if (!rcc10barLastResults) {
    showRcc10barAlert(
      rcc10barLanguages[currentRcc10barLanguage].warning,
      "warning",
    );
    return;
  }

  const trans = rcc10barLanguages[currentRcc10barLanguage];

  const arrangementMap = {
    fiveEachSide: trans.fiveEachSide,
    threeEachCorner: trans.threeEachCorner,
    fourCornerSixMid: trans.fourCornerSixMid,
    fiveCornerFiveMid: trans.fiveCornerFiveMid,
  };

  const arrangement =
    document.getElementById("barArrangement")?.value || "fiveEachSide";

  const text = `
🏗️ ${trans.appTitle}
📅 ${new Date().toLocaleString()}
==================
📐 ${trans.volume}: ${rcc10barLastResults.columnVolume.toFixed(3)} m³
🪨 ${trans.cementBags}: ${rcc10barLastResults.cementBags.toFixed(1)} ${trans.bags}
🪨 ${trans.sandVolume}: ${rcc10barLastResults.sandVolume.toFixed(3)} m³
🪨 ${trans.aggregateVolume}: ${rcc10barLastResults.aggregateVolume.toFixed(3)} m³
⚙️ Main Bars (${rcc10barLastResults.mainBarDia}mm): ${rcc10barLastResults.mainBarNos} × ${rcc10barLastResults.mainBarWeight.toFixed(0)} kg
⚙️ Stirrups: ${rcc10barLastResults.stirrupNos} × ${rcc10barLastResults.stirrupWeight.toFixed(0)} kg
⚖️ ${trans.totalSteelWeight}: ${rcc10barLastResults.totalSteelWeight.toFixed(0)} kg
==================
💰 ${trans.cementCost}: ${formatRcc10barCurrency(rcc10barLastResults.cementCost)}
💰 ${trans.sandCost}: ${formatRcc10barCurrency(rcc10barLastResults.sandCost)}
💰 ${trans.aggregateCost}: ${formatRcc10barCurrency(rcc10barLastResults.aggregateCost)}
💰 ${trans.steelCost}: ${formatRcc10barCurrency(rcc10barLastResults.steelCost)}
💰 ${trans.formworkCost}: ${formatRcc10barCurrency(rcc10barLastResults.formworkCost)}
💵 ${trans.totalCost}: ${formatRcc10barCurrency(rcc10barLastResults.totalCost)}
💵 ${trans.perCubicMeterCost}: ${formatRcc10barCurrency(rcc10barLastResults.perM3Cost)}
==================
📱 ${trans.appTitle}
    `;

  if (navigator.share) {
    navigator
      .share({
        title: trans.appTitle,
        text: text,
      })
      .catch(() => copyRcc10barToClipboard(text));
  } else {
    copyRcc10barToClipboard(text);
  }
}

function copyRcc10barToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        showRcc10barAlert(
          rcc10barLanguages[currentRcc10barLanguage].copied,
          "success",
        );
      })
      .catch(() => {
        fallbackRcc10barCopy(text);
      });
  } else {
    fallbackRcc10barCopy(text);
  }
}

function fallbackRcc10barCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  try {
    document.execCommand("copy");
    showRcc10barAlert(
      rcc10barLanguages[currentRcc10barLanguage].copied,
      "success",
    );
  } catch (err) {
    prompt(rcc10barLanguages[currentRcc10barLanguage].info, text);
  }

  document.body.removeChild(textarea);
}

// ========== مقداردهی اولیه ==========

document.addEventListener("DOMContentLoaded", function () {
  console.log("صفحه ستون ۱۰ سیخ کاملاً بارگذاری شد");

  // شروع تایمر
  updateRcc10barTime();
  setInterval(updateRcc10barTime, 1000);

  // تنظیم رویدادها
  setupRcc10barEventListeners();

  // بارگذاری زبان ذخیره شده
  const savedLang = localStorage.getItem("preferredRcc10barLanguage");
  if (savedLang && rcc10barLanguages[savedLang]) {
    document.getElementById("rcc10barLanguageSelect").value = savedLang;
    changeRcc10barLanguage(savedLang);
  }

  // بارگذاری واحد پول ذخیره شده
  const savedCurrency = localStorage.getItem("preferredRcc10barCurrency");
  if (savedCurrency) {
    document.getElementById("rcc10barCurrencySelect").value = savedCurrency;
    changeRcc10barCurrencyType(savedCurrency);
  }

  // به‌روزرسانی توزیع سیخها
  updateBarDistribution();

  // محاسبۀ اولیه
  setTimeout(() => {
    calculateRcc10bar();

    // بارگذاری آخرین محاسبه
    try {
      const saved = JSON.parse(
        localStorage.getItem("rcc10barCalculations") || "[]",
      );
      if (saved.length > 0) {
        const last = saved[saved.length - 1];
        if (
          last &&
          last.currency &&
          last.currency !== currentRcc10barCurrency
        ) {
          document.getElementById("rcc10barCurrencySelect").value =
            last.currency;
          changeRcc10barCurrencyType(last.currency);
        }
      }
    } catch (e) {
      console.error("خطا در بارگذاری تاریخچه:", e);
    }
  }, 200);
});

function setupRcc10barEventListeners() {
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
        calculateRcc10bar();
      }
    });
  });

  // ذخیره انتخاب واحد پول
  const currencySelect = document.getElementById("rcc10barCurrencySelect");
  if (currencySelect) {
    currencySelect.addEventListener("change", function () {
      localStorage.setItem("preferredRcc10barCurrency", this.value);
    });
  }

  // به‌روزرسانی توزیع با تغییر چیدمان
  const barArrangementSelect = document.getElementById("barArrangement");
  if (barArrangementSelect) {
    barArrangementSelect.addEventListener("change", updateBarDistribution);
  }
}

// ========== توابع سراسری برای فراخوانی از HTML ==========
window.toggleRcc10barDarkMode = toggleRcc10barDarkMode;
window.updateRcc10barExchangeRate = updateRcc10barExchangeRate;
window.changeRcc10barCurrencyType = changeRcc10barCurrencyType;
window.changeRcc10barLengthUnit = changeRcc10barLengthUnit;
window.loadRcc10barGradePreset = loadRcc10barGradePreset;
window.updateBarDistribution = updateBarDistribution;
window.calculateRcc10bar = calculateRcc10bar;
window.convertRcc10barVolumeUnits = convertRcc10barVolumeUnits;
window.convertRcc10barWeightUnits = convertRcc10barWeightUnits;
window.showRcc10barHistory = showRcc10barHistory;
window.loadRcc10barHistoryItem = loadRcc10barHistoryItem;
window.saveRcc10barCalculation = saveRcc10barCalculation;
window.generateRcc10barPDF = generateRcc10barPDF;
window.shareRcc10barResults = shareRcc10barResults;
window.changeRcc10barLanguage = changeRcc10barLanguage;
