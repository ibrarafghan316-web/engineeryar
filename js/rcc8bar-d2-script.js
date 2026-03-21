// ========== متغیرهای سراسری ==========
let currentRcc8bard2Currency = "AFN";
let rcc8bard2ExchangeRate = 85;
let rcc8bard2Chart = null;
let rcc8bard2LastResults = null;

// پریست‌هایگرید کانکریت
const rcc8bard2GradePresets = {
  m15: { cement: 1, sand: 2, aggregate: 4, name: "M15" },
  m20: { cement: 1, sand: 1.5, aggregate: 3, name: "M20" },
  m25: { cement: 1, sand: 1, aggregate: 2, name: "M25" },
  m30: { cement: 1, sand: 0.75, aggregate: 1.5, name: "M30" },
};

// نرخ‌های تبدیل حجم
const rcc8bard2VolumeConversions = {
  m3: { factor: 1, name: { prs: "m³", pus: "m³", eng: "m³" } },
  ft3: { factor: 35.315, name: { prs: "ft³", pus: "ft³", eng: "ft³" } },
  yd3: { factor: 1.308, name: { prs: "yd³", pus: "yd³", eng: "yd³" } },
  brass: { factor: 0.1, name: { prs: "brass", pus: "brass", eng: "brass" } },
};

// نرخ‌های تبدیل وزن
const rcc8bard2WeightConversions = {
  kg: { factor: 1, name: { prs: "kg", pus: "kg", eng: "kg" } },
  lb: { factor: 2.20462, name: { prs: "lb", pus: "lb", eng: "lb" } },
  tonne: { factor: 0.001, name: { prs: "تن", pus: "ټنه", eng: "tonne" } },
  usTon: {
    factor: 0.00110231,
    name: { prs: "تن امریکایی", pus: "امریکايي ټنه", eng: "US ton" },
  },
};

// چگالی مواد (kg/m³)
const rcc8bard2Densities = {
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
function updateRcc8bard2Time() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const ampm =
    hours >= 12
      ? currentRcc8bard2Language === "eng"
        ? "PM"
        : currentRcc8bard2Language === "pus"
          ? "غ.م"
          : "ب.ظ"
      : currentRcc8bard2Language === "eng"
        ? "AM"
        : currentRcc8bard2Language === "pus"
          ? "غ.و"
          : "ق.ظ";
  const hour12 = hours % 12 || 12;
  const timeString = `${hour12}:${minutes.toString().padStart(2, "0")} ${ampm}`;
  const timeElement = document.getElementById("currentTime");
  if (timeElement) timeElement.textContent = timeString;
}

// نمایش هشدار
function showRcc8bard2Alert(message, type = "info", duration = 3000) {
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
function formatRcc8bard2Currency(amount) {
  if (amount === undefined || amount === null) return "-";
  if (currentRcc8bard2Currency === "AFN") {
    return amount.toFixed(2) + " ؋";
  } else {
    return "$" + amount.toFixed(2);
  }
}

// ========== توابع اصلی ==========

// تغییر نوع واحد پول
function changeRcc8bard2CurrencyType(type) {
  currentRcc8bard2Currency = type;

  // به‌روزرسانی نمادها
  document
    .querySelectorAll(".currency-symbol, .currency-unit")
    .forEach((el) => {
      el.textContent = currentRcc8bard2Currency === "AFN" ? "؋" : "$";
    });

  if (rcc8bard2LastResults) {
    calculateRcc8bard2();
  }

  // ذخیره در localStorage
  localStorage.setItem("preferredRcc8bard2Currency", type);
}

// حالت تاریک
function toggleRcc8bard2DarkMode() {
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
  if (rcc8bard2Chart) {
    const textColor = document.body.classList.contains("dark-mode")
      ? "#fff"
      : "#333";
    rcc8bard2Chart.options.plugins.legend.labels.color = textColor;
    rcc8bard2Chart.options.plugins.title.color = textColor;
    rcc8bard2Chart.update();
  }
}

// تغییر نرخ ارز
function updateRcc8bard2ExchangeRate() {
  const rateInput = document.getElementById("exchangeRate");
  if (rateInput) {
    rcc8bard2ExchangeRate = parseFloat(rateInput.value) || 85;
    if (rcc8bard2LastResults) {
      calculateRcc8bard2();
    }
  }
}

// تغییر واحد طول
function changeRcc8bard2LengthUnit() {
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
function loadRcc8bard2GradePreset() {
  const grade = document.getElementById("concreteGrade").value;

  if (grade === "custom") return;

  const preset = rcc8bard2GradePresets[grade];
  if (!preset) return;

  document.getElementById("cementRatio").value = preset.cement;
  document.getElementById("sandRatio").value = preset.sand;
  document.getElementById("aggregateRatio").value = preset.aggregate;

  showRcc8bard2Alert(
    rcc8bard2Languages[currentRcc8bard2Language].success,
    "success",
  );
}

// به‌روزرسانی توزیع سیخها بر اساس چیدمان
function updateBarDistribution() {
  const arrangement = document.getElementById("barArrangement").value;
  const d1Dist = document.getElementById("d1Distribution");
  const d2Dist = document.getElementById("d2Distribution");

  if (arrangement === "fourEachSide") {
    d1Dist.textContent = "۸ عدد (۴ در هر طرف)";
    d2Dist.textContent = "۰ عدد";
  } else if (arrangement === "twoEachCorner") {
    d1Dist.textContent = "۸ عدد (۲ در هر گوشه)";
    d2Dist.textContent = "۰ عدد";
  } else if (arrangement === "cornerAndSide") {
    d1Dist.textContent = "۴ عدد (گوشه‌ها)";
    d2Dist.textContent = "۴ عدد (وسط اضلاع)";
  } else if (arrangement === "sixCornerTwoMid") {
    d1Dist.textContent = "۶ عدد (گوشه‌ها)";
    d2Dist.textContent = "۲ عدد (وسط اضلاع)";
  }
}

// ========== تابع اصلی محاسبه ==========

function calculateRcc8bard2() {
  console.log("محاسبه ستون ۸ سیخ با دو قطر شروع شد...");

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

  const mainBarDia1 =
    parseFloat(document.getElementById("mainBarDia1")?.value) || 20;
  const mainBarDia2 =
    parseFloat(document.getElementById("mainBarDia2")?.value) || 16;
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
    showRcc8bard2Alert(
      rcc8bard2Languages[currentRcc8bard2Language].error,
      "error",
    );
    return;
  }

  if (cementRatio <= 0 || sandRatio <= 0 || aggregateRatio <= 0) {
    showRcc8bard2Alert(
      rcc8bard2Languages[currentRcc8bard2Language].error,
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
  const cementWeight = cementVolume * rcc8bard2Densities.cement;
  const sandWeight = sandVolume * rcc8bard2Densities.sand;
  const aggregateWeight = aggregateVolume * rcc8bard2Densities.aggregate;
  const concreteWeight = columnVolume * rcc8bard2Densities.concrete;

  // تعداد بوری‌های سیمنت
  const cementBags = cementWeight / cementBagWeight;

  // مقدار آب
  const waterVolume = (cementWeight * waterCementRatio) / 1000;
  const waterWeight = waterVolume * 1000;

  // مقدارadmixture
  const admixtureWeight = (cementWeight * admixturePercent) / 100;
  const admixtureVolume = admixtureWeight / rcc8bard2Densities.admixture;

  // فارم ورک
  const formworkArea =
    2 * (columnSideA + columnSideB) * columnHeight * quantity;

  // ========== محاسبات فولاد با دو قطر ==========

  // ابعاد داخلی ستون (بعد از کسر پوشش کانکریت)
  const coreSideA = columnSideA - 2 * concreteCover;
  const coreSideB = columnSideB - 2 * concreteCover;

  // تعیین تعداد سیخها بر اساس چیدمان
  let mainBar1Nos = 0; // تعداد سیخ با قطر d1
  let mainBar2Nos = 0; // تعداد سیخ با قطر d2

  if (barArrangement === "fourEachSide") {
    mainBar1Nos = 8; // 8 عدد با قطر d1
    mainBar2Nos = 0;
  } else if (barArrangement === "twoEachCorner") {
    mainBar1Nos = 8; // 8 عدد با قطر d1
    mainBar2Nos = 0;
  } else if (barArrangement === "cornerAndSide") {
    mainBar1Nos = 4; // 4 عدد در گوشه‌ها با قطر d1
    mainBar2Nos = 4; // 4 عدد در وسط اضلاع با قطر d2
  } else if (barArrangement === "sixCornerTwoMid") {
    mainBar1Nos = 6; // 6 عدد در گوشه‌ها با قطر d1
    mainBar2Nos = 2; // 2 عدد در وسط اضلاع با قطر d2
  }

  // طول برش سیخ (با احتساب هم‌پوشانی)
  const mainBarCutLength = (columnHeight + overlap / 1000) * quantity;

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
  const totalSteelWeight = mainBar1Weight + mainBar2Weight + stirrupWeight;

  // حجم فولاد
  const steelVolume = totalSteelWeight / rcc8bard2Densities.steel;

  // ========== محاسبات قیمت ==========

  let cementCost,
    sandCost,
    aggregateCost,
    concreteCost,
    steelCost,
    formworkCost,
    totalCost;

  if (currentRcc8bard2Currency === "AFN") {
    cementCost = cementBags * cementBagRate;
    sandCost = sandVolume * sandRate;
    aggregateCost = aggregateVolume * aggregateRate;
    concreteCost = columnVolume * concreteRate;
    steelCost = totalSteelWeight * steelRate;
    formworkCost = formworkArea * formworkRate;
  } else {
    cementCost = (cementBags * cementBagRate) / rcc8bard2ExchangeRate;
    sandCost = (sandVolume * sandRate) / rcc8bard2ExchangeRate;
    aggregateCost = (aggregateVolume * aggregateRate) / rcc8bard2ExchangeRate;
    concreteCost = (columnVolume * concreteRate) / rcc8bard2ExchangeRate;
    steelCost = (totalSteelWeight * steelRate) / rcc8bard2ExchangeRate;
    formworkCost = (formworkArea * formworkRate) / rcc8bard2ExchangeRate;
  }

  const materialsCost =
    cementCost + sandCost + aggregateCost + steelCost + formworkCost;
  const perM3Cost = columnVolume > 0 ? materialsCost / columnVolume : 0;
  totalCost = materialsCost;

  // ذخیره نتایج
  rcc8bard2LastResults = {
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
    mainBar1CutLength: mainBarCutLength,
    mainBar1Nos,
    mainBar1Weight,
    mainBar2CutLength: mainBarCutLength,
    mainBar2Nos,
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
  };

  console.log("نتایج ستون ۸ سیخ با دو قطر:", rcc8bard2LastResults);

  // به‌روزرسانی جداول
  updateRcc8bard2ResultsTables(rcc8bard2LastResults);

  // به‌روزرسانی نمودار
  setTimeout(
    () =>
      updateRcc8bard2Chart(
        cementCost,
        sandCost,
        aggregateCost,
        steelCost,
        formworkCost,
      ),
    100,
  );

  showRcc8bard2Alert(
    rcc8bard2Languages[currentRcc8bard2Language].success,
    "success",
  );
}

// ========== به‌روزرسانی جداول ==========

function updateRcc8bard2ResultsTables(results) {
  if (!results) return;

  // جدول فولاد
  document.getElementById("steelVolume").textContent =
    results.steelVolume.toFixed(3);
  document.getElementById("mainBar1CutLength").textContent =
    results.mainBar1CutLength.toFixed(2);
  document.getElementById("mainBar1Nos").textContent = results.mainBar1Nos;
  document.getElementById("mainBar1Weight").textContent =
    results.mainBar1Weight.toFixed(0);
  document.getElementById("mainBar2CutLength").textContent =
    results.mainBar2CutLength.toFixed(2);
  document.getElementById("mainBar2Nos").textContent = results.mainBar2Nos;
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
    formatRcc8bard2Currency(results.totalSteelCost);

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
  document.getElementById("concreteCost").textContent = formatRcc8bard2Currency(
    results.concreteCost,
  );
  document.getElementById("cementCost").textContent = formatRcc8bard2Currency(
    results.cementCost,
  );
  document.getElementById("sandCost").textContent = formatRcc8bard2Currency(
    results.sandCost,
  );
  document.getElementById("aggregateCost").textContent =
    formatRcc8bard2Currency(results.aggregateCost);
  document.getElementById("steelCost").textContent = formatRcc8bard2Currency(
    results.steelCost,
  );
  document.getElementById("formworkCost").textContent = formatRcc8bard2Currency(
    results.formworkCost,
  );
  document.getElementById("perM3Cost").textContent = formatRcc8bard2Currency(
    results.perM3Cost,
  );
  document.getElementById("totalCost").textContent = formatRcc8bard2Currency(
    results.totalCost,
  );
}

// ========== نمودار ==========

function updateRcc8bard2Chart(
  cementCost,
  sandCost,
  aggregateCost,
  steelCost,
  formworkCost,
) {
  const canvas = document.getElementById("rcc8bard2CostChart");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  if (rcc8bard2Chart) {
    rcc8bard2Chart.destroy();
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

  const trans = rcc8bard2Languages[currentRcc8bard2Language];

  rcc8bard2Chart = new Chart(ctx, {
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
            "#c0392b",
            "#3498db",
            "#e67e22",
            "#95a5a6",
            "#f1c40f",
          ],
          hoverBackgroundColor: [
            "#cd6155",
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
              return `${label}: ${formatRcc8bard2Currency(value)} (${percentage}%)`;
            },
          },
        },
      },
    },
  });
}

// ========== تبدیل واحدها ==========

let currentRcc8bard2VolumeUnit = "m3";
let currentRcc8bard2WeightUnit = "kg";

function convertRcc8bard2VolumeUnits() {
  if (!rcc8bard2LastResults) {
    showRcc8bard2Alert(
      rcc8bard2Languages[currentRcc8bard2Language].warning,
      "warning",
    );
    return;
  }

  const units = ["m3", "ft3", "yd3", "brass"];
  const nextIndex =
    (units.indexOf(currentRcc8bard2VolumeUnit) + 1) % units.length;
  currentRcc8bard2VolumeUnit = units[nextIndex];

  const conv = rcc8bard2VolumeConversions[currentRcc8bard2VolumeUnit];
  const unitName = conv.name[currentRcc8bard2Language];
  const factor = conv.factor;

  const message =
    `${rcc8bard2Languages[currentRcc8bard2Language].clickToConvertVolume}:\n\n` +
    `${rcc8bard2Languages[currentRcc8bard2Language].volume}: ${(rcc8bard2LastResults.columnVolume * factor).toFixed(3)} ${unitName}\n` +
    `${rcc8bard2Languages[currentRcc8bard2Language].dryVolume}: ${(rcc8bard2LastResults.dryVolume * factor).toFixed(3)} ${unitName}\n` +
    `${rcc8bard2Languages[currentRcc8bard2Language].cementVolume}: ${(rcc8bard2LastResults.cementVolume * factor).toFixed(3)} ${unitName}\n` +
    `${rcc8bard2Languages[currentRcc8bard2Language].sandVolume}: ${(rcc8bard2LastResults.sandVolume * factor).toFixed(3)} ${unitName}\n` +
    `${rcc8bard2Languages[currentRcc8bard2Language].aggregateVolume}: ${(rcc8bard2LastResults.aggregateVolume * factor).toFixed(3)} ${unitName}`;

  showRcc8bard2Alert(message, "info", 5000);
}

function convertRcc8bard2WeightUnits() {
  if (!rcc8bard2LastResults) {
    showRcc8bard2Alert(
      rcc8bard2Languages[currentRcc8bard2Language].warning,
      "warning",
    );
    return;
  }

  const units = ["kg", "lb", "tonne", "usTon"];
  const nextIndex =
    (units.indexOf(currentRcc8bard2WeightUnit) + 1) % units.length;
  currentRcc8bard2WeightUnit = units[nextIndex];

  const conv = rcc8bard2WeightConversions[currentRcc8bard2WeightUnit];
  const unitName = conv.name[currentRcc8bard2Language];
  const factor = conv.factor;

  const message =
    `${rcc8bard2Languages[currentRcc8bard2Language].clickToConvertWeight}:\n\n` +
    `${rcc8bard2Languages[currentRcc8bard2Language].concreteWeight}: ${(rcc8bard2LastResults.concreteWeight * factor).toFixed(2)} ${unitName}\n` +
    `${rcc8bard2Languages[currentRcc8bard2Language].cementWeight}: ${(rcc8bard2LastResults.cementWeight * factor).toFixed(2)} ${unitName}\n` +
    `${rcc8bard2Languages[currentRcc8bard2Language].sandWeight}: ${(rcc8bard2LastResults.sandWeight * factor).toFixed(2)} ${unitName}\n` +
    `${rcc8bard2Languages[currentRcc8bard2Language].aggregateWeight}: ${(rcc8bard2LastResults.aggregateWeight * factor).toFixed(2)} ${unitName}\n` +
    `${rcc8bard2Languages[currentRcc8bard2Language].steelWeight}: ${(rcc8bard2LastResults.totalSteelWeight * factor).toFixed(2)} ${unitName}`;

  showRcc8bard2Alert(message, "info", 5000);
}

// ========== تاریخچه ==========

function showRcc8bard2History() {
  const saved = JSON.parse(
    localStorage.getItem("rcc8bard2Calculations") || "[]",
  );
  const modalBody = document.getElementById("rcc8bard2HistoryModalBody");
  const modalTitle = document.getElementById("historyModalTitle");

  if (!modalBody) return;

  if (modalTitle) {
    modalTitle.textContent =
      rcc8bard2Languages[currentRcc8bard2Language].history;
  }

  if (saved.length === 0) {
    modalBody.innerHTML = `<p class="text-center text-muted my-3">${rcc8bard2Languages[currentRcc8bard2Language].noHistory}</p>`;
  } else {
    let html = "";
    saved
      .slice()
      .reverse()
      .forEach((calc, index) => {
        const actualIndex = saved.length - 1 - index;
        const date = calc.date || new Date().toLocaleString();
        html += `
                <div class="history-item" onclick="loadRcc8bard2HistoryItem(${actualIndex})">
                    <div>
                        <small class="text-muted">${date}</small>
                        <div><strong>${calc.results?.columnVolume?.toFixed(2) || 0} m³</strong></div>
                        <div><small>Steel: ${calc.results?.totalSteelWeight?.toFixed(0) || 0} kg</small></div>
                    </div>
                    <div class="text-left">
                        <span class="badge" style="background-color: #c0392b;">${calc.currency || "AFN"}</span>
                        <div>${formatRcc8bard2Currency(calc.results?.totalCost || 0)}</div>
                    </div>
                </div>
            `;
      });
    modalBody.innerHTML = html;
  }

  // نمایش مودال با Bootstrap
  try {
    const modal = new bootstrap.Modal(
      document.getElementById("rcc8bard2HistoryModal"),
    );
    modal.show();
  } catch (e) {
    console.error("خطا در نمایش مودال:", e);
  }
}

function loadRcc8bard2HistoryItem(index) {
  const saved = JSON.parse(
    localStorage.getItem("rcc8bard2Calculations") || "[]",
  );
  const calc = saved[index];

  if (!calc || !calc.results) return;

  // بستن مودال
  try {
    const modal = bootstrap.Modal.getInstance(
      document.getElementById("rcc8bard2HistoryModal"),
    );
    if (modal) modal.hide();
  } catch (e) {
    console.error("خطا در بستن مودال:", e);
  }

  // تنظیم واحد پول
  if (calc.currency === "USD" && currentRcc8bard2Currency === "AFN") {
    document.getElementById("rcc8bard2CurrencySelect").value = "USD";
    changeRcc8bard2CurrencyType("USD");
  } else if (calc.currency === "AFN" && currentRcc8bard2Currency === "USD") {
    document.getElementById("rcc8bard2CurrencySelect").value = "AFN";
    changeRcc8bard2CurrencyType("AFN");
  }

  rcc8bard2LastResults = calc.results;
  updateRcc8bard2ResultsTables(rcc8bard2LastResults);
  updateRcc8bard2Chart(
    rcc8bard2LastResults.cementCost,
    rcc8bard2LastResults.sandCost,
    rcc8bard2LastResults.aggregateCost,
    rcc8bard2LastResults.steelCost,
    rcc8bard2LastResults.formworkCost,
  );

  showRcc8bard2Alert(
    rcc8bard2Languages[currentRcc8bard2Language].loaded,
    "success",
  );
}

function saveRcc8bard2Calculation() {
  if (!rcc8bard2LastResults) {
    showRcc8bard2Alert(
      rcc8bard2Languages[currentRcc8bard2Language].warning,
      "warning",
    );
    return;
  }

  const saved = JSON.parse(
    localStorage.getItem("rcc8bard2Calculations") || "[]",
  );
  const calculation = {
    date: new Date().toLocaleString(
      currentRcc8bard2Language === "eng" ? "en-US" : "fa-IR",
    ),
    results: { ...rcc8bard2LastResults },
    currency: currentRcc8bard2Currency,
  };

  saved.push(calculation);

  // محدود کردن به 30 مورد آخر
  if (saved.length > 30) {
    saved.splice(0, saved.length - 30);
  }

  localStorage.setItem("rcc8bard2Calculations", JSON.stringify(saved));
  showRcc8bard2Alert(
    rcc8bard2Languages[currentRcc8bard2Language].saved,
    "success",
  );
}

// ========== PDF ==========

function generateRcc8bard2PDF() {
  if (!rcc8bard2LastResults) {
    showRcc8bard2Alert(
      rcc8bard2Languages[currentRcc8bard2Language].warning,
      "warning",
    );
    return;
  }

  if (typeof html2pdf === "undefined") {
    showRcc8bard2Alert(
      rcc8bard2Languages[currentRcc8bard2Language].pdfError,
      "error",
    );
    return;
  }

  const element = document.getElementById("calculator-card");
  if (!element) return;

  const opt = {
    margin: [0.5, 0.5, 0.5, 0.5],
    filename: `rcc8bard2_calculation_${new Date().getTime()}.pdf`,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, logging: false },
    jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
  };

  showRcc8bard2Alert(
    rcc8bard2Languages[currentRcc8bard2Language].loading,
    "info",
    2000,
  );

  try {
    html2pdf().set(opt).from(element).save();
  } catch (error) {
    console.error("خطا در ساخت PDF:", error);
    showRcc8bard2Alert(
      rcc8bard2Languages[currentRcc8bard2Language].pdfError,
      "error",
    );
  }
}

// ========== اشتراک‌گذاری ==========

function shareRcc8bard2Results() {
  if (!rcc8bard2LastResults) {
    showRcc8bard2Alert(
      rcc8bard2Languages[currentRcc8bard2Language].warning,
      "warning",
    );
    return;
  }

  const trans = rcc8bard2Languages[currentRcc8bard2Language];

  const arrangementMap = {
    fourEachSide: trans.fourEachSide,
    twoEachCorner: trans.twoEachCorner,
    cornerAndSide: trans.cornerAndSide,
    sixCornerTwoMid: trans.sixCornerTwoMid,
  };

  const arrangement =
    document.getElementById("barArrangement")?.value || "fourEachSide";

  const text = `
🏗️ ${trans.appTitle}
📅 ${new Date().toLocaleString()}
==================
📐 ${trans.volume}: ${rcc8bard2LastResults.columnVolume.toFixed(3)} m³
🪨 ${trans.cementBags}: ${rcc8bard2LastResults.cementBags.toFixed(1)} ${trans.bags}
🪨 ${trans.sandVolume}: ${rcc8bard2LastResults.sandVolume.toFixed(3)} m³
🪨 ${trans.aggregateVolume}: ${rcc8bard2LastResults.aggregateVolume.toFixed(3)} m³
⚙️ d1 (${rcc8bard2LastResults.mainBarDia1}mm): ${rcc8bard2LastResults.mainBar1Nos} × ${rcc8bard2LastResults.mainBar1Weight.toFixed(0)} kg
⚙️ d2 (${rcc8bard2LastResults.mainBarDia2}mm): ${rcc8bard2LastResults.mainBar2Nos} × ${rcc8bard2LastResults.mainBar2Weight.toFixed(0)} kg
⚙️ Stirrups: ${rcc8bard2LastResults.stirrupNos} × ${rcc8bard2LastResults.stirrupWeight.toFixed(0)} kg
⚖️ ${trans.totalSteelWeight}: ${rcc8bard2LastResults.totalSteelWeight.toFixed(0)} kg
==================
💰 ${trans.cementCost}: ${formatRcc8bard2Currency(rcc8bard2LastResults.cementCost)}
💰 ${trans.sandCost}: ${formatRcc8bard2Currency(rcc8bard2LastResults.sandCost)}
💰 ${trans.aggregateCost}: ${formatRcc8bard2Currency(rcc8bard2LastResults.aggregateCost)}
💰 ${trans.steelCost}: ${formatRcc8bard2Currency(rcc8bard2LastResults.steelCost)}
💰 ${trans.formworkCost}: ${formatRcc8bard2Currency(rcc8bard2LastResults.formworkCost)}
💵 ${trans.totalCost}: ${formatRcc8bard2Currency(rcc8bard2LastResults.totalCost)}
💵 ${trans.perCubicMeterCost}: ${formatRcc8bard2Currency(rcc8bard2LastResults.perM3Cost)}
==================
📱 ${trans.appTitle}
    `;

  if (navigator.share) {
    navigator
      .share({
        title: trans.appTitle,
        text: text,
      })
      .catch(() => copyRcc8bard2ToClipboard(text));
  } else {
    copyRcc8bard2ToClipboard(text);
  }
}

function copyRcc8bard2ToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        showRcc8bard2Alert(
          rcc8bard2Languages[currentRcc8bard2Language].copied,
          "success",
        );
      })
      .catch(() => {
        fallbackRcc8bard2Copy(text);
      });
  } else {
    fallbackRcc8bard2Copy(text);
  }
}

function fallbackRcc8bard2Copy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  try {
    document.execCommand("copy");
    showRcc8bard2Alert(
      rcc8bard2Languages[currentRcc8bard2Language].copied,
      "success",
    );
  } catch (err) {
    prompt(rcc8bard2Languages[currentRcc8bard2Language].info, text);
  }

  document.body.removeChild(textarea);
}

// ========== مقداردهی اولیه ==========

document.addEventListener("DOMContentLoaded", function () {
  console.log("صفحه ستون ۸ سیخ با دو قطر کاملاً بارگذاری شد");

  // شروع تایمر
  updateRcc8bard2Time();
  setInterval(updateRcc8bard2Time, 1000);

  // تنظیم رویدادها
  setupRcc8bard2EventListeners();

  // بارگذاری زبان ذخیره شده
  const savedLang = localStorage.getItem("preferredRcc8bard2Language");
  if (savedLang && rcc8bard2Languages[savedLang]) {
    document.getElementById("rcc8bard2LanguageSelect").value = savedLang;
    changeRcc8bard2Language(savedLang);
  }

  // بارگذاری واحد پول ذخیره شده
  const savedCurrency = localStorage.getItem("preferredRcc8bard2Currency");
  if (savedCurrency) {
    document.getElementById("rcc8bard2CurrencySelect").value = savedCurrency;
    changeRcc8bard2CurrencyType(savedCurrency);
  }

  // به‌روزرسانی توزیع سیخها
  updateBarDistribution();

  // محاسبۀ اولیه
  setTimeout(() => {
    calculateRcc8bard2();

    // بارگذاری آخرین محاسبه
    try {
      const saved = JSON.parse(
        localStorage.getItem("rcc8bard2Calculations") || "[]",
      );
      if (saved.length > 0) {
        const last = saved[saved.length - 1];
        if (
          last &&
          last.currency &&
          last.currency !== currentRcc8bard2Currency
        ) {
          document.getElementById("rcc8bard2CurrencySelect").value =
            last.currency;
          changeRcc8bard2CurrencyType(last.currency);
        }
      }
    } catch (e) {
      console.error("خطا در بارگذاری تاریخچه:", e);
    }
  }, 200);
});

function setupRcc8bard2EventListeners() {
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
        calculateRcc8bard2();
      }
    });
  });

  // ذخیره انتخاب واحد پول
  const currencySelect = document.getElementById("rcc8bard2CurrencySelect");
  if (currencySelect) {
    currencySelect.addEventListener("change", function () {
      localStorage.setItem("preferredRcc8bard2Currency", this.value);
    });
  }

  // به‌روزرسانی توزیع با تغییر چیدمان
  const barArrangementSelect = document.getElementById("barArrangement");
  if (barArrangementSelect) {
    barArrangementSelect.addEventListener("change", updateBarDistribution);
  }
}

// ========== توابع سراسری برای فراخوانی از HTML ==========
window.toggleRcc8bard2DarkMode = toggleRcc8bard2DarkMode;
window.updateRcc8bard2ExchangeRate = updateRcc8bard2ExchangeRate;
window.changeRcc8bard2CurrencyType = changeRcc8bard2CurrencyType;
window.changeRcc8bard2LengthUnit = changeRcc8bard2LengthUnit;
window.loadRcc8bard2GradePreset = loadRcc8bard2GradePreset;
window.updateBarDistribution = updateBarDistribution;
window.calculateRcc8bard2 = calculateRcc8bard2;
window.convertRcc8bard2VolumeUnits = convertRcc8bard2VolumeUnits;
window.convertRcc8bard2WeightUnits = convertRcc8bard2WeightUnits;
window.showRcc8bard2History = showRcc8bard2History;
window.loadRcc8bard2HistoryItem = loadRcc8bard2HistoryItem;
window.saveRcc8bard2Calculation = saveRcc8bard2Calculation;
window.generateRcc8bard2PDF = generateRcc8bard2PDF;
window.shareRcc8bard2Results = shareRcc8bard2Results;
window.changeRcc8bard2Language = changeRcc8bard2Language;
