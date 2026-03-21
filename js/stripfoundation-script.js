// ========== متغیرهای سراسری ==========
let currentStripFoundationCurrency = "AFN";
let stripFoundationExchangeRate = 85;
let stripFoundationChart = null;
let stripFoundationLastResults = null;
let currentFoundationType = "strip";

// پریست‌هایگرید کانکریت
const stripFoundationGradePresets = {
  m15: { cement: 1, sand: 2, aggregate: 4, name: "M15" },
  m20: { cement: 1, sand: 1.5, aggregate: 3, name: "M20" },
  m25: { cement: 1, sand: 1, aggregate: 2, name: "M25" },
  m30: { cement: 1, sand: 0.75, aggregate: 1.5, name: "M30" },
};

// نرخ‌های تبدیل حجم
const stripFoundationVolumeConversions = {
  m3: { factor: 1, name: { prs: "m³", pus: "m³", eng: "m³" } },
  ft3: { factor: 35.315, name: { prs: "ft³", pus: "ft³", eng: "ft³" } },
  yd3: { factor: 1.308, name: { prs: "yd³", pus: "yd³", eng: "yd³" } },
  brass: { factor: 0.1, name: { prs: "brass", pus: "brass", eng: "brass" } },
};

// نرخ‌های تبدیل وزن
const stripFoundationWeightConversions = {
  kg: { factor: 1, name: { prs: "kg", pus: "kg", eng: "kg" } },
  lb: { factor: 2.20462, name: { prs: "lb", pus: "lb", eng: "lb" } },
  tonne: { factor: 0.001, name: { prs: "تن", pus: "ټنه", eng: "tonne" } },
  usTon: {
    factor: 0.00110231,
    name: { prs: "تن امریکایی", pus: "امریکايي ټنه", eng: "US ton" },
  },
};

// چگالی مواد (kg/m³)
const stripFoundationDensities = {
  cement: 1440,
  sand: 1600,
  aggregate: 1550,
  concrete: 2400,
  steel: 7850,
  admixture: 1100,
  soil: 1800,
};

// ========== توابع کمکی ==========

// نمایش زمان فعلی
function updateStripFoundationTime() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const ampm =
    hours >= 12
      ? currentStripFoundationLanguage === "eng"
        ? "PM"
        : currentStripFoundationLanguage === "pus"
          ? "غ.م"
          : "ب.ظ"
      : currentStripFoundationLanguage === "eng"
        ? "AM"
        : currentStripFoundationLanguage === "pus"
          ? "غ.و"
          : "ق.ظ";
  const hour12 = hours % 12 || 12;
  const timeString = `${hour12}:${minutes.toString().padStart(2, "0")} ${ampm}`;
  const timeElement = document.getElementById("currentTime");
  if (timeElement) timeElement.textContent = timeString;
}

// نمایش هشدار
function showStripFoundationAlert(message, type = "info", duration = 3000) {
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
function formatStripFoundationCurrency(amount) {
  if (amount === undefined || amount === null) return "-";
  if (currentStripFoundationCurrency === "AFN") {
    return amount.toFixed(2) + " ؋";
  } else {
    return "$" + amount.toFixed(2);
  }
}

// ========== توابع اصلی ==========

// تغییر نوع واحد پول
function changeStripFoundationCurrencyType(type) {
  currentStripFoundationCurrency = type;

  // به‌روزرسانی نمادها
  document
    .querySelectorAll(".currency-symbol, .currency-unit")
    .forEach((el) => {
      el.textContent = currentStripFoundationCurrency === "AFN" ? "؋" : "$";
    });

  if (stripFoundationLastResults) {
    calculateStripFoundation();
  }

  // ذخیره در localStorage
  localStorage.setItem("preferredStripFoundationCurrency", type);
}

// حالت تاریک
function toggleStripFoundationDarkMode() {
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
  if (stripFoundationChart) {
    const textColor = document.body.classList.contains("dark-mode")
      ? "#fff"
      : "#333";
    stripFoundationChart.options.plugins.legend.labels.color = textColor;
    stripFoundationChart.options.plugins.title.color = textColor;
    stripFoundationChart.update();
  }
}

// تغییر نرخ ارز
function updateStripFoundationExchangeRate() {
  const rateInput = document.getElementById("exchangeRate");
  if (rateInput) {
    stripFoundationExchangeRate = parseFloat(rateInput.value) || 85;
    if (stripFoundationLastResults) {
      calculateStripFoundation();
    }
  }
}

// تغییر واحد طول
function changeStripFoundationLengthUnit() {
  const unit = document.getElementById("lengthUnit");
  if (!unit) return;

  const unitValue = unit.value;
  const unitElements = document.querySelectorAll(".unit-length");

  // تغییر متن واحد
  let unitText = "m";
  if (unitValue === "cm") unitText = "cm";
  else if (unitValue === "ft") unitText = "ft";

  unitElements.forEach((el) => (el.textContent = unitText));

  // به‌روزرسانی اطلاعات اضافی
  updateStripFoundationInfo();
}

// تغییر نوع تهداب
function changeFoundationType() {
  const type = document.getElementById("foundationType").value;
  currentFoundationType = type;
}

// به‌روزرسانی اطلاعات تهداب (مساحت مقطع، محیط)
function updateStripFoundationInfo() {
  const widthInput = document.getElementById("foundationWidth");
  const depthInput = document.getElementById("foundationDepth");
  const lengthInput = document.getElementById("foundationLength");
  const lengthUnit = document.getElementById("lengthUnit")?.value || "m";

  if (!widthInput || !depthInput || !lengthInput) return;

  let width = parseFloat(widthInput.value) || 0;
  let depth = parseFloat(depthInput.value) || 0;
  let length = parseFloat(lengthInput.value) || 0;

  // اگر واحد سانتیمتر یا فوت است، برای نمایش به متر تبدیل می‌کنیم
  if (lengthUnit === "cm") {
    width = width / 100;
    depth = depth / 100;
    length = length / 100;
  } else if (lengthUnit === "ft") {
    width = width / 3.28084;
    depth = depth / 3.28084;
    length = length / 3.28084;
  }

  const crossSectionArea = width * depth;
  const perimeter = 2 * (width + depth);

  document.getElementById("crossSectionArea").textContent =
    `${crossSectionArea.toFixed(3)} m²`;
  document.getElementById("perimeter").textContent =
    `${perimeter.toFixed(3)} m`;
}

// بارگذاری پریستگرید
function loadStripFoundationGradePreset() {
  const grade = document.getElementById("concreteGrade").value;

  if (grade === "custom") return;

  const preset = stripFoundationGradePresets[grade];
  if (!preset) return;

  document.getElementById("cementRatio").value = preset.cement;
  document.getElementById("sandRatio").value = preset.sand;
  document.getElementById("aggregateRatio").value = preset.aggregate;

  showStripFoundationAlert(
    stripFoundationLanguages[currentStripFoundationLanguage].success,
    "success",
  );
}

// ========== تابع اصلی محاسبه ==========

function calculateStripFoundation() {
  console.log("محاسبه تهداب نواری شروع شد...");

  // گرفتن مقادیر
  let foundationLength =
    parseFloat(document.getElementById("foundationLength")?.value) || 0;
  let foundationWidth =
    parseFloat(document.getElementById("foundationWidth")?.value) || 0;
  let foundationDepth =
    parseFloat(document.getElementById("foundationDepth")?.value) || 0;
  let foundationThickness =
    parseFloat(document.getElementById("foundationThickness")?.value) || 0;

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
  const steelRatio =
    parseFloat(document.getElementById("steelRatio")?.value) || 1.0;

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

  if (unit === "cm") {
    foundationLength = foundationLength / 100;
    foundationWidth = foundationWidth / 100;
    foundationDepth = foundationDepth / 100;
    foundationThickness = foundationThickness / 100;
  } else if (unit === "ft") {
    foundationLength = foundationLength / 3.28084;
    foundationWidth = foundationWidth / 3.28084;
    foundationDepth = foundationDepth / 3.28084;
    foundationThickness = foundationThickness / 3.28084;
  }

  // اعتبارسنجی
  if (foundationLength <= 0 || foundationWidth <= 0 || foundationDepth <= 0) {
    showStripFoundationAlert(
      stripFoundationLanguages[currentStripFoundationLanguage].error,
      "error",
    );
    return;
  }

  if (cementRatio <= 0 || sandRatio <= 0 || aggregateRatio <= 0) {
    showStripFoundationAlert(
      stripFoundationLanguages[currentStripFoundationLanguage].error,
      "error",
    );
    return;
  }

  // محاسبه حجم تهداب نواری
  const crossSectionArea = foundationWidth * foundationDepth;
  const perimeter = 2 * (foundationWidth + foundationDepth);
  const foundationVolume = crossSectionArea * foundationLength * quantity;

  // حجم خشک
  const dryVolume = foundationVolume * dryVolumeFactor;

  // مجموع نسبت‌ها
  const totalRatio = cementRatio + sandRatio + aggregateRatio;

  // حجم مواد
  const cementVolume = (cementRatio / totalRatio) * dryVolume;
  const sandVolume = (sandRatio / totalRatio) * dryVolume;
  const aggregateVolume = (aggregateRatio / totalRatio) * dryVolume;

  // وزن مواد
  const cementWeight = cementVolume * stripFoundationDensities.cement;
  const sandWeight = sandVolume * stripFoundationDensities.sand;
  const aggregateWeight = aggregateVolume * stripFoundationDensities.aggregate;
  const concreteWeight = foundationVolume * stripFoundationDensities.concrete;

  // تعداد بوری‌های سیمنت
  const cementBags = cementWeight / cementBagWeight;

  // مقدار آب
  const waterVolume = (cementWeight * waterCementRatio) / 1000; // تبدیل به m³
  const waterWeight = waterVolume * 1000; // kg

  // مقدارadmixture
  const admixtureWeight = (cementWeight * admixturePercent) / 100;
  const admixtureVolume = admixtureWeight / stripFoundationDensities.admixture;

  // مقدار فولاد (بر اساس درصد وارد شده)
  const steelWeight = concreteWeight * (steelRatio / 100);
  const steelVolume = steelWeight / stripFoundationDensities.steel;

  // فارم ورک (برای تهداب نواری، اطراف قالب بندی می‌شود)
  const formworkArea = perimeter * foundationLength * quantity;

  // حجم خاکبرداری (با ۱۰٪ اضافه برای فضای کار)
  const excavationFactor = 1.1;
  const excavationVolume = foundationVolume * excavationFactor;

  // حجم خاکریزی (حجم خاکبرداری منهای حجم تهداب)
  const backfillVolume = excavationVolume - foundationVolume;

  // محاسبه قیمت‌ها
  let cementCost,
    sandCost,
    aggregateCost,
    concreteCost,
    steelCost,
    formworkCost,
    totalCost;

  if (currentStripFoundationCurrency === "AFN") {
    cementCost = cementBags * cementBagRate;
    sandCost = sandVolume * sandRate;
    aggregateCost = aggregateVolume * aggregateRate;
    concreteCost = foundationVolume * concreteRate;
    steelCost = steelWeight * steelRate;
    formworkCost = formworkArea * formworkRate;
  } else {
    cementCost = (cementBags * cementBagRate) / stripFoundationExchangeRate;
    sandCost = (sandVolume * sandRate) / stripFoundationExchangeRate;
    aggregateCost =
      (aggregateVolume * aggregateRate) / stripFoundationExchangeRate;
    concreteCost =
      (foundationVolume * concreteRate) / stripFoundationExchangeRate;
    steelCost = (steelWeight * steelRate) / stripFoundationExchangeRate;
    formworkCost = (formworkArea * formworkRate) / stripFoundationExchangeRate;
  }

  const materialsCost =
    cementCost + sandCost + aggregateCost + steelCost + formworkCost;
  const perM3Cost = foundationVolume > 0 ? materialsCost / foundationVolume : 0;
  totalCost = materialsCost;

  // ذخیره نتایج
  stripFoundationLastResults = {
    foundationVolume,
    dryVolume,
    cementVolume,
    sandVolume,
    aggregateVolume,
    cementBags,
    waterVolume,
    waterWeight,
    formworkArea,
    excavationVolume,
    backfillVolume,
    concreteWeight,
    cementWeight,
    sandWeight,
    aggregateWeight,
    steelWeight,
    admixtureWeight,
    concreteCost,
    cementCost,
    sandCost,
    aggregateCost,
    steelCost,
    formworkCost,
    perM3Cost,
    totalCost,
    steelRatio,
    crossSectionArea,
    perimeter,
    excavationFactor,
  };

  console.log("نتایج تهداب نواری:", stripFoundationLastResults);

  // به‌روزرسانی جداول
  updateStripFoundationResultsTables(stripFoundationLastResults);

  // به‌روزرسانی اطلاعات اضافی
  document.getElementById("crossSectionArea").textContent =
    `${crossSectionArea.toFixed(3)} m²`;
  document.getElementById("perimeter").textContent =
    `${perimeter.toFixed(3)} m`;
  document.getElementById("excavationFactor").textContent =
    excavationFactor.toFixed(2);

  // به‌روزرسانی نمودار
  setTimeout(
    () =>
      updateStripFoundationChart(
        cementCost,
        sandCost,
        aggregateCost,
        steelCost,
        formworkCost,
      ),
    100,
  );

  showStripFoundationAlert(
    stripFoundationLanguages[currentStripFoundationLanguage].success,
    "success",
  );
}

// ========== به‌روزرسانی جداول ==========

function updateStripFoundationResultsTables(results) {
  if (!results) return;

  // جدول حجم
  document.getElementById("volume").textContent =
    results.foundationVolume.toFixed(3);
  document.getElementById("dryVolumeResult").textContent =
    results.dryVolume.toFixed(3);
  document.getElementById("cementVolume").textContent =
    results.cementVolume.toFixed(3);
  document.getElementById("sandVolume").textContent =
    results.sandVolume.toFixed(3);
  document.getElementById("aggregateVolume").textContent =
    results.aggregateVolume.toFixed(3);
  document.getElementById("cementBags").textContent =
    results.cementBags.toFixed(1);
  document.getElementById("water").textContent = results.waterVolume.toFixed(3);
  document.getElementById("formwork").textContent =
    results.formworkArea.toFixed(2);
  document.getElementById("excavationVolume").textContent =
    results.excavationVolume.toFixed(3);
  document.getElementById("backfillVolume").textContent =
    results.backfillVolume.toFixed(3);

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
    results.steelWeight.toFixed(0);
  document.getElementById("admixtureWeight").textContent =
    results.admixtureWeight.toFixed(2);

  // جدول قیمت
  document.getElementById("concreteCost").textContent =
    formatStripFoundationCurrency(results.concreteCost);
  document.getElementById("cementCost").textContent =
    formatStripFoundationCurrency(results.cementCost);
  document.getElementById("sandCost").textContent =
    formatStripFoundationCurrency(results.sandCost);
  document.getElementById("aggregateCost").textContent =
    formatStripFoundationCurrency(results.aggregateCost);
  document.getElementById("steelCost").textContent =
    formatStripFoundationCurrency(results.steelCost);
  document.getElementById("formworkCost").textContent =
    formatStripFoundationCurrency(results.formworkCost);
  document.getElementById("perM3Cost").textContent =
    formatStripFoundationCurrency(results.perM3Cost);
  document.getElementById("totalCost").textContent =
    formatStripFoundationCurrency(results.totalCost);
}

// ========== نمودار ==========

function updateStripFoundationChart(
  cementCost,
  sandCost,
  aggregateCost,
  steelCost,
  formworkCost,
) {
  const canvas = document.getElementById("stripFoundationCostChart");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  if (stripFoundationChart) {
    stripFoundationChart.destroy();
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

  const trans = stripFoundationLanguages[currentStripFoundationLanguage];

  stripFoundationChart = new Chart(ctx, {
    type: "pie",
    data: {
      labels: [
        trans.cement,
        trans.sand,
        trans.aggregate,
        trans.steelCost || "Steel",
        trans.formworkCost || "Formwork",
      ],
      datasets: [
        {
          data: [cCost, sCost, aCost, stCost, fCost],
          backgroundColor: [
            "#fd7e14",
            "#ffc107",
            "#28a745",
            "#17a2b8",
            "#6c757d",
          ],
          hoverBackgroundColor: [
            "#fe9442",
            "#ffdb6d",
            "#5cb85c",
            "#5bc0de",
            "#8c959e",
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
              return `${label}: ${formatStripFoundationCurrency(value)} (${percentage}%)`;
            },
          },
        },
      },
    },
  });
}

// ========== تبدیل واحدها ==========

let currentStripFoundationVolumeUnit = "m3";
let currentStripFoundationWeightUnit = "kg";

function convertStripFoundationVolumeUnits() {
  if (!stripFoundationLastResults) {
    showStripFoundationAlert(
      stripFoundationLanguages[currentStripFoundationLanguage].warning,
      "warning",
    );
    return;
  }

  const units = ["m3", "ft3", "yd3", "brass"];
  const nextIndex =
    (units.indexOf(currentStripFoundationVolumeUnit) + 1) % units.length;
  currentStripFoundationVolumeUnit = units[nextIndex];

  const conv =
    stripFoundationVolumeConversions[currentStripFoundationVolumeUnit];
  const unitName = conv.name[currentStripFoundationLanguage];
  const factor = conv.factor;

  const message =
    `${stripFoundationLanguages[currentStripFoundationLanguage].clickToConvertVolume}:\n\n` +
    `${stripFoundationLanguages[currentStripFoundationLanguage].volume}: ${(stripFoundationLastResults.foundationVolume * factor).toFixed(3)} ${unitName}\n` +
    `${stripFoundationLanguages[currentStripFoundationLanguage].dryVolume}: ${(stripFoundationLastResults.dryVolume * factor).toFixed(3)} ${unitName}\n` +
    `${stripFoundationLanguages[currentStripFoundationLanguage].cementVolume}: ${(stripFoundationLastResults.cementVolume * factor).toFixed(3)} ${unitName}\n` +
    `${stripFoundationLanguages[currentStripFoundationLanguage].sandVolume}: ${(stripFoundationLastResults.sandVolume * factor).toFixed(3)} ${unitName}\n` +
    `${stripFoundationLanguages[currentStripFoundationLanguage].aggregateVolume}: ${(stripFoundationLastResults.aggregateVolume * factor).toFixed(3)} ${unitName}\n` +
    `${stripFoundationLanguages[currentStripFoundationLanguage].excavationVolume}: ${(stripFoundationLastResults.excavationVolume * factor).toFixed(3)} ${unitName}\n` +
    `${stripFoundationLanguages[currentStripFoundationLanguage].backfillVolume}: ${(stripFoundationLastResults.backfillVolume * factor).toFixed(3)} ${unitName}`;

  showStripFoundationAlert(message, "info", 5000);
}

function convertStripFoundationWeightUnits() {
  if (!stripFoundationLastResults) {
    showStripFoundationAlert(
      stripFoundationLanguages[currentStripFoundationLanguage].warning,
      "warning",
    );
    return;
  }

  const units = ["kg", "lb", "tonne", "usTon"];
  const nextIndex =
    (units.indexOf(currentStripFoundationWeightUnit) + 1) % units.length;
  currentStripFoundationWeightUnit = units[nextIndex];

  const conv =
    stripFoundationWeightConversions[currentStripFoundationWeightUnit];
  const unitName = conv.name[currentStripFoundationLanguage];
  const factor = conv.factor;

  const message =
    `${stripFoundationLanguages[currentStripFoundationLanguage].clickToConvertWeight}:\n\n` +
    `${stripFoundationLanguages[currentStripFoundationLanguage].concreteWeight}: ${(stripFoundationLastResults.concreteWeight * factor).toFixed(2)} ${unitName}\n` +
    `${stripFoundationLanguages[currentStripFoundationLanguage].cementWeight}: ${(stripFoundationLastResults.cementWeight * factor).toFixed(2)} ${unitName}\n` +
    `${stripFoundationLanguages[currentStripFoundationLanguage].sandWeight}: ${(stripFoundationLastResults.sandWeight * factor).toFixed(2)} ${unitName}\n` +
    `${stripFoundationLanguages[currentStripFoundationLanguage].aggregateWeight}: ${(stripFoundationLastResults.aggregateWeight * factor).toFixed(2)} ${unitName}\n` +
    `${stripFoundationLanguages[currentStripFoundationLanguage].steelWeight}: ${(stripFoundationLastResults.steelWeight * factor).toFixed(2)} ${unitName}`;

  showStripFoundationAlert(message, "info", 5000);
}

// ========== تاریخچه ==========

function showStripFoundationHistory() {
  const saved = JSON.parse(
    localStorage.getItem("stripFoundationCalculations") || "[]",
  );
  const modalBody = document.getElementById("stripFoundationHistoryModalBody");
  const modalTitle = document.getElementById("historyModalTitle");

  if (!modalBody) return;

  if (modalTitle) {
    modalTitle.textContent =
      stripFoundationLanguages[currentStripFoundationLanguage].history;
  }

  if (saved.length === 0) {
    modalBody.innerHTML = `<p class="text-center text-muted my-3">${stripFoundationLanguages[currentStripFoundationLanguage].noHistory}</p>`;
  } else {
    let html = "";
    saved
      .slice()
      .reverse()
      .forEach((calc, index) => {
        const actualIndex = saved.length - 1 - index;
        const date = calc.date || new Date().toLocaleString();
        html += `
                <div class="history-item" onclick="loadStripFoundationHistoryItem(${actualIndex})">
                    <div>
                        <small class="text-muted">${date}</small>
                        <div><strong>${calc.results?.foundationVolume?.toFixed(2) || 0} m³</strong></div>
                    </div>
                    <div class="text-left">
                        <span class="badge" style="background-color: #fd7e14;">${calc.currency || "AFN"}</span>
                        <div>${formatStripFoundationCurrency(calc.results?.totalCost || 0)}</div>
                    </div>
                </div>
            `;
      });
    modalBody.innerHTML = html;
  }

  // نمایش مودال با Bootstrap
  try {
    const modal = new bootstrap.Modal(
      document.getElementById("stripFoundationHistoryModal"),
    );
    modal.show();
  } catch (e) {
    console.error("خطا در نمایش مودال:", e);
  }
}

function loadStripFoundationHistoryItem(index) {
  const saved = JSON.parse(
    localStorage.getItem("stripFoundationCalculations") || "[]",
  );
  const calc = saved[index];

  if (!calc || !calc.results) return;

  // بستن مودال
  try {
    const modal = bootstrap.Modal.getInstance(
      document.getElementById("stripFoundationHistoryModal"),
    );
    if (modal) modal.hide();
  } catch (e) {
    console.error("خطا در بستن مودال:", e);
  }

  // تنظیم واحد پول
  if (calc.currency === "USD" && currentStripFoundationCurrency === "AFN") {
    document.getElementById("stripFoundationCurrencySelect").value = "USD";
    changeStripFoundationCurrencyType("USD");
  } else if (
    calc.currency === "AFN" &&
    currentStripFoundationCurrency === "USD"
  ) {
    document.getElementById("stripFoundationCurrencySelect").value = "AFN";
    changeStripFoundationCurrencyType("AFN");
  }

  stripFoundationLastResults = calc.results;
  updateStripFoundationResultsTables(stripFoundationLastResults);
  updateStripFoundationChart(
    stripFoundationLastResults.cementCost,
    stripFoundationLastResults.sandCost,
    stripFoundationLastResults.aggregateCost,
    stripFoundationLastResults.steelCost,
    stripFoundationLastResults.formworkCost,
  );

  showStripFoundationAlert(
    stripFoundationLanguages[currentStripFoundationLanguage].loaded,
    "success",
  );
}

function saveStripFoundationCalculation() {
  if (!stripFoundationLastResults) {
    showStripFoundationAlert(
      stripFoundationLanguages[currentStripFoundationLanguage].warning,
      "warning",
    );
    return;
  }

  const saved = JSON.parse(
    localStorage.getItem("stripFoundationCalculations") || "[]",
  );
  const calculation = {
    date: new Date().toLocaleString(
      currentStripFoundationLanguage === "eng" ? "en-US" : "fa-IR",
    ),
    results: { ...stripFoundationLastResults },
    currency: currentStripFoundationCurrency,
  };

  saved.push(calculation);

  // محدود کردن به 30 مورد آخر
  if (saved.length > 30) {
    saved.splice(0, saved.length - 30);
  }

  localStorage.setItem("stripFoundationCalculations", JSON.stringify(saved));
  showStripFoundationAlert(
    stripFoundationLanguages[currentStripFoundationLanguage].saved,
    "success",
  );
}

// ========== PDF ==========

function generateStripFoundationPDF() {
  if (!stripFoundationLastResults) {
    showStripFoundationAlert(
      stripFoundationLanguages[currentStripFoundationLanguage].warning,
      "warning",
    );
    return;
  }

  if (typeof html2pdf === "undefined") {
    showStripFoundationAlert(
      stripFoundationLanguages[currentStripFoundationLanguage].pdfError,
      "error",
    );
    return;
  }

  const element = document.getElementById("calculator-card");
  if (!element) return;

  const opt = {
    margin: [0.5, 0.5, 0.5, 0.5],
    filename: `strip_foundation_calculation_${new Date().getTime()}.pdf`,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, logging: false },
    jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
  };

  showStripFoundationAlert(
    stripFoundationLanguages[currentStripFoundationLanguage].loading,
    "info",
    2000,
  );

  try {
    html2pdf().set(opt).from(element).save();
  } catch (error) {
    console.error("خطا در ساخت PDF:", error);
    showStripFoundationAlert(
      stripFoundationLanguages[currentStripFoundationLanguage].pdfError,
      "error",
    );
  }
}

// ========== اشتراک‌گذاری ==========

function shareStripFoundationResults() {
  if (!stripFoundationLastResults) {
    showStripFoundationAlert(
      stripFoundationLanguages[currentStripFoundationLanguage].warning,
      "warning",
    );
    return;
  }

  const trans = stripFoundationLanguages[currentStripFoundationLanguage];

  const foundationTypeText =
    currentFoundationType === "strip"
      ? trans.stripFooting
      : trans.continuousFooting;

  const text = `
🏗️ ${trans.appTitle} (${foundationTypeText})
📅 ${new Date().toLocaleString()}
==================
📐 ${trans.length}: ${(stripFoundationLastResults.formworkArea / (stripFoundationLastResults.perimeter * stripFoundationLastResults.quantity)).toFixed(3)} m
📏 ${trans.width}: ${(stripFoundationLastResults.crossSectionArea / (stripFoundationLastResults.foundationVolume / stripFoundationLastResults.quantity / stripFoundationLastResults.perimeter)).toFixed(3)} m
📊 ${trans.crossSectionArea}: ${stripFoundationLastResults.crossSectionArea.toFixed(3)} m²
🔄 ${trans.perimeter}: ${stripFoundationLastResults.perimeter.toFixed(3)} m
📦 ${trans.volume}: ${stripFoundationLastResults.foundationVolume.toFixed(3)} m³
🏭 ${trans.cementBags}: ${stripFoundationLastResults.cementBags.toFixed(1)} ${trans.bags}
🪨 ${trans.sandVolume}: ${stripFoundationLastResults.sandVolume.toFixed(3)} m³
🪨 ${trans.aggregateVolume}: ${stripFoundationLastResults.aggregateVolume.toFixed(3)} m³
⚙️ ${trans.steelWeight} (${stripFoundationLastResults.steelRatio}%): ${stripFoundationLastResults.steelWeight.toFixed(0)} kg
⚖️ ${trans.concreteWeight}: ${stripFoundationLastResults.concreteWeight.toFixed(0)} kg
📏 ${trans.formwork}: ${stripFoundationLastResults.formworkArea.toFixed(2)} m²
🕳️ ${trans.excavationVolume}: ${stripFoundationLastResults.excavationVolume.toFixed(3)} m³
🏞️ ${trans.backfillVolume}: ${stripFoundationLastResults.backfillVolume.toFixed(3)} m³
==================
💰 ${trans.cementCost}: ${formatStripFoundationCurrency(stripFoundationLastResults.cementCost)}
💰 ${trans.sandCost}: ${formatStripFoundationCurrency(stripFoundationLastResults.sandCost)}
💰 ${trans.aggregateCost}: ${formatStripFoundationCurrency(stripFoundationLastResults.aggregateCost)}
💰 ${trans.steelCost}: ${formatStripFoundationCurrency(stripFoundationLastResults.steelCost)}
💰 ${trans.formworkCost}: ${formatStripFoundationCurrency(stripFoundationLastResults.formworkCost)}
💵 ${trans.totalCost}: ${formatStripFoundationCurrency(stripFoundationLastResults.totalCost)}
💵 ${trans.perCubicMeterCost}: ${formatStripFoundationCurrency(stripFoundationLastResults.perM3Cost)}
==================
📱 ${trans.appTitle}
    `;

  if (navigator.share) {
    navigator
      .share({
        title: trans.appTitle,
        text: text,
      })
      .catch(() => copyStripFoundationToClipboard(text));
  } else {
    copyStripFoundationToClipboard(text);
  }
}

function copyStripFoundationToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        showStripFoundationAlert(
          stripFoundationLanguages[currentStripFoundationLanguage].copied,
          "success",
        );
      })
      .catch(() => {
        fallbackStripFoundationCopy(text);
      });
  } else {
    fallbackStripFoundationCopy(text);
  }
}

function fallbackStripFoundationCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  try {
    document.execCommand("copy");
    showStripFoundationAlert(
      stripFoundationLanguages[currentStripFoundationLanguage].copied,
      "success",
    );
  } catch (err) {
    prompt(stripFoundationLanguages[currentStripFoundationLanguage].info, text);
  }

  document.body.removeChild(textarea);
}

// ========== مقداردهی اولیه ==========

document.addEventListener("DOMContentLoaded", function () {
  console.log("صفحه تهداب نواری کاملاً بارگذاری شد");

  // شروع تایمر
  updateStripFoundationTime();
  setInterval(updateStripFoundationTime, 1000);

  // تنظیم رویدادها
  setupStripFoundationEventListeners();

  // بارگذاری زبان ذخیره شده
  const savedLang = localStorage.getItem("preferredStripFoundationLanguage");
  if (savedLang && stripFoundationLanguages[savedLang]) {
    document.getElementById("stripFoundationLanguageSelect").value = savedLang;
    changeStripFoundationLanguage(savedLang);
  }

  // بارگذاری واحد پول ذخیره شده
  const savedCurrency = localStorage.getItem(
    "preferredStripFoundationCurrency",
  );
  if (savedCurrency) {
    document.getElementById("stripFoundationCurrencySelect").value =
      savedCurrency;
    changeStripFoundationCurrencyType(savedCurrency);
  }

  // به‌روزرسانی اطلاعات اولیه
  updateStripFoundationInfo();

  // محاسبۀ اولیه
  setTimeout(() => {
    calculateStripFoundation();

    // بارگذاری آخرین محاسبه
    try {
      const saved = JSON.parse(
        localStorage.getItem("stripFoundationCalculations") || "[]",
      );
      if (saved.length > 0) {
        const last = saved[saved.length - 1];
        if (
          last &&
          last.currency &&
          last.currency !== currentStripFoundationCurrency
        ) {
          document.getElementById("stripFoundationCurrencySelect").value =
            last.currency;
          changeStripFoundationCurrencyType(last.currency);
        }
      }
    } catch (e) {
      console.error("خطا در بارگذاری تاریخچه:", e);
    }
  }, 200);
});

function setupStripFoundationEventListeners() {
  // اعتبارسنجی ورودی‌ها
  document.querySelectorAll('input[type="number"]').forEach((input) => {
    input.addEventListener("input", function () {
      if (this.value < 0) this.value = 0;
    });
  });

  // به‌روزرسانی اطلاعات با تغییر ابعاد
  document
    .getElementById("foundationWidth")
    ?.addEventListener("input", updateStripFoundationInfo);
  document
    .getElementById("foundationDepth")
    ?.addEventListener("input", updateStripFoundationInfo);
  document
    .getElementById("foundationLength")
    ?.addEventListener("input", updateStripFoundationInfo);
  document
    .getElementById("lengthUnit")
    ?.addEventListener("change", updateStripFoundationInfo);
  document
    .getElementById("foundationType")
    ?.addEventListener("change", changeFoundationType);

  // محاسبه با دکمه Enter
  document.querySelectorAll("input").forEach((input) => {
    input.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        calculateStripFoundation();
      }
    });
  });

  // ذخیره انتخاب واحد پول
  const currencySelect = document.getElementById(
    "stripFoundationCurrencySelect",
  );
  if (currencySelect) {
    currencySelect.addEventListener("change", function () {
      localStorage.setItem("preferredStripFoundationCurrency", this.value);
    });
  }
}

// ========== توابع سراسری برای فراخوانی از HTML ==========
window.toggleStripFoundationDarkMode = toggleStripFoundationDarkMode;
window.updateStripFoundationExchangeRate = updateStripFoundationExchangeRate;
window.changeStripFoundationCurrencyType = changeStripFoundationCurrencyType;
window.changeStripFoundationLengthUnit = changeStripFoundationLengthUnit;
window.changeFoundationType = changeFoundationType;
window.loadStripFoundationGradePreset = loadStripFoundationGradePreset;
window.calculateStripFoundation = calculateStripFoundation;
window.convertStripFoundationVolumeUnits = convertStripFoundationVolumeUnits;
window.convertStripFoundationWeightUnits = convertStripFoundationWeightUnits;
window.showStripFoundationHistory = showStripFoundationHistory;
window.loadStripFoundationHistoryItem = loadStripFoundationHistoryItem;
window.saveStripFoundationCalculation = saveStripFoundationCalculation;
window.generateStripFoundationPDF = generateStripFoundationPDF;
window.shareStripFoundationResults = shareStripFoundationResults;
window.changeStripFoundationLanguage = changeStripFoundationLanguage;
window.updateStripFoundationInfo = updateStripFoundationInfo;
