// ========== متغیرهای سراسری ==========
let currentCircleFoundationCurrency = "AFN";
let circleFoundationExchangeRate = 85;
let circleFoundationChart = null;
let circleFoundationLastResults = null;
let currentFoundationType = "footing";

// پریست‌هایگرید کانکریت
const circleFoundationGradePresets = {
  m15: { cement: 1, sand: 2, aggregate: 4, name: "M15" },
  m20: { cement: 1, sand: 1.5, aggregate: 3, name: "M20" },
  m25: { cement: 1, sand: 1, aggregate: 2, name: "M25" },
  m30: { cement: 1, sand: 0.75, aggregate: 1.5, name: "M30" },
};

// نرخ‌های تبدیل حجم
const circleFoundationVolumeConversions = {
  m3: { factor: 1, name: { prs: "m³", pus: "m³", eng: "m³" } },
  ft3: { factor: 35.315, name: { prs: "ft³", pus: "ft³", eng: "ft³" } },
  yd3: { factor: 1.308, name: { prs: "yd³", pus: "yd³", eng: "yd³" } },
  brass: { factor: 0.1, name: { prs: "brass", pus: "brass", eng: "brass" } },
};

// نرخ‌های تبدیل وزن
const circleFoundationWeightConversions = {
  kg: { factor: 1, name: { prs: "kg", pus: "kg", eng: "kg" } },
  lb: { factor: 2.20462, name: { prs: "lb", pus: "lb", eng: "lb" } },
  tonne: { factor: 0.001, name: { prs: "تن", pus: "ټنه", eng: "tonne" } },
  usTon: {
    factor: 0.00110231,
    name: { prs: "تن امریکایی", pus: "امریکايي ټنه", eng: "US ton" },
  },
};

// چگالی مواد (kg/m³)
const circleFoundationDensities = {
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
function updateCircleFoundationTime() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const ampm =
    hours >= 12
      ? currentCircleFoundationLanguage === "eng"
        ? "PM"
        : currentCircleFoundationLanguage === "pus"
          ? "غ.م"
          : "ب.ظ"
      : currentCircleFoundationLanguage === "eng"
        ? "AM"
        : currentCircleFoundationLanguage === "pus"
          ? "غ.و"
          : "ق.ظ";
  const hour12 = hours % 12 || 12;
  const timeString = `${hour12}:${minutes.toString().padStart(2, "0")} ${ampm}`;
  const timeElement = document.getElementById("currentTime");
  if (timeElement) timeElement.textContent = timeString;
}

// نمایش هشدار
function showCircleFoundationAlert(message, type = "info", duration = 3000) {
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
function formatCircleFoundationCurrency(amount) {
  if (amount === undefined || amount === null) return "-";
  if (currentCircleFoundationCurrency === "AFN") {
    return amount.toFixed(2) + " ؋";
  } else {
    return "$" + amount.toFixed(2);
  }
}

// ========== توابع اصلی ==========

// تغییر نوع واحد پول
function changeCircleFoundationCurrencyType(type) {
  currentCircleFoundationCurrency = type;

  // به‌روزرسانی نمادها
  document
    .querySelectorAll(".currency-symbol, .currency-unit")
    .forEach((el) => {
      el.textContent = currentCircleFoundationCurrency === "AFN" ? "؋" : "$";
    });

  if (circleFoundationLastResults) {
    calculateCircleFoundation();
  }

  // ذخیره در localStorage
  localStorage.setItem("preferredCircleFoundationCurrency", type);
}

// حالت تاریک
function toggleCircleFoundationDarkMode() {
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
  if (circleFoundationChart) {
    const textColor = document.body.classList.contains("dark-mode")
      ? "#fff"
      : "#333";
    circleFoundationChart.options.plugins.legend.labels.color = textColor;
    circleFoundationChart.options.plugins.title.color = textColor;
    circleFoundationChart.update();
  }
}

// تغییر نرخ ارز
function updateCircleFoundationExchangeRate() {
  const rateInput = document.getElementById("exchangeRate");
  if (rateInput) {
    circleFoundationExchangeRate = parseFloat(rateInput.value) || 85;
    if (circleFoundationLastResults) {
      calculateCircleFoundation();
    }
  }
}

// تغییر واحد طول
function changeCircleFoundationLengthUnit() {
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
  updateCircleFoundationInfo();
}

// تغییر نوع تهداب
function changeFoundationType() {
  const type = document.getElementById("foundationType").value;
  currentFoundationType = type;
}

// به‌روزرسانی اطلاعات تهداب (شعاع، مساحت، محیط)
function updateCircleFoundationInfo() {
  const diameterInput = document.getElementById("foundationDiameter");
  const lengthUnit = document.getElementById("lengthUnit")?.value || "m";

  if (!diameterInput) return;

  let diameter = parseFloat(diameterInput.value) || 0;

  // اگر واحد سانتیمتر یا فوت است، برای نمایش به متر تبدیل می‌کنیم
  if (lengthUnit === "cm") {
    diameter = diameter / 100;
  } else if (lengthUnit === "ft") {
    diameter = diameter / 3.28084;
  }

  const radius = diameter / 2;
  const area = Math.PI * radius * radius;
  const circumference = Math.PI * diameter;

  const unitText = lengthUnit === "m" ? "m" : lengthUnit === "cm" ? "cm" : "ft";

  document.getElementById("radius").textContent =
    `${radius.toFixed(3)} ${unitText}`;
  document.getElementById("crossSectionArea").textContent =
    `${area.toFixed(3)} m²`;
  document.getElementById("circumference").textContent =
    `${circumference.toFixed(3)} ${unitText}`;
}

// بارگذاری پریستگرید
function loadCircleFoundationGradePreset() {
  const grade = document.getElementById("concreteGrade").value;

  if (grade === "custom") return;

  const preset = circleFoundationGradePresets[grade];
  if (!preset) return;

  document.getElementById("cementRatio").value = preset.cement;
  document.getElementById("sandRatio").value = preset.sand;
  document.getElementById("aggregateRatio").value = preset.aggregate;

  showCircleFoundationAlert(
    circleFoundationLanguages[currentCircleFoundationLanguage].success,
    "success",
  );
}

// ========== تابع اصلی محاسبه ==========

function calculateCircleFoundation() {
  console.log("محاسبه تهداب مدور شروع شد...");

  // گرفتن مقادیر
  let foundationDiameter =
    parseFloat(document.getElementById("foundationDiameter")?.value) || 0;
  let foundationHeight =
    parseFloat(document.getElementById("foundationHeight")?.value) || 0;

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
    foundationDiameter = foundationDiameter / 100;
    foundationHeight = foundationHeight / 100;
  } else if (unit === "ft") {
    foundationDiameter = foundationDiameter / 3.28084;
    foundationHeight = foundationHeight / 3.28084;
  }

  // اعتبارسنجی
  if (foundationDiameter <= 0 || foundationHeight <= 0) {
    showCircleFoundationAlert(
      circleFoundationLanguages[currentCircleFoundationLanguage].error,
      "error",
    );
    return;
  }

  if (cementRatio <= 0 || sandRatio <= 0 || aggregateRatio <= 0) {
    showCircleFoundationAlert(
      circleFoundationLanguages[currentCircleFoundationLanguage].error,
      "error",
    );
    return;
  }

  // محاسبه حجم تهداب مدور
  const radius = foundationDiameter / 2;
  const crossSectionArea = Math.PI * radius * radius;
  const circumference = Math.PI * foundationDiameter;
  const foundationVolume = crossSectionArea * foundationHeight * quantity;

  // حجم خشک
  const dryVolume = foundationVolume * dryVolumeFactor;

  // مجموع نسبت‌ها
  const totalRatio = cementRatio + sandRatio + aggregateRatio;

  // حجم مواد
  const cementVolume = (cementRatio / totalRatio) * dryVolume;
  const sandVolume = (sandRatio / totalRatio) * dryVolume;
  const aggregateVolume = (aggregateRatio / totalRatio) * dryVolume;

  // وزن مواد
  const cementWeight = cementVolume * circleFoundationDensities.cement;
  const sandWeight = sandVolume * circleFoundationDensities.sand;
  const aggregateWeight = aggregateVolume * circleFoundationDensities.aggregate;
  const concreteWeight = foundationVolume * circleFoundationDensities.concrete;

  // تعداد بوری‌های سیمنت
  const cementBags = cementWeight / cementBagWeight;

  // مقدار آب
  const waterVolume = (cementWeight * waterCementRatio) / 1000; // تبدیل به m³
  const waterWeight = waterVolume * 1000; // kg

  // مقدارadmixture
  const admixtureWeight = (cementWeight * admixturePercent) / 100;
  const admixtureVolume = admixtureWeight / circleFoundationDensities.admixture;

  // مقدار فولاد (بر اساس درصد وارد شده)
  const steelWeight = concreteWeight * (steelRatio / 100);
  const steelVolume = steelWeight / circleFoundationDensities.steel;

  // فارم ورک (برای تهداب مدور، محیط × ارتفاع)
  const formworkArea = circumference * foundationHeight * quantity;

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

  if (currentCircleFoundationCurrency === "AFN") {
    cementCost = cementBags * cementBagRate;
    sandCost = sandVolume * sandRate;
    aggregateCost = aggregateVolume * aggregateRate;
    concreteCost = foundationVolume * concreteRate;
    steelCost = steelWeight * steelRate;
    formworkCost = formworkArea * formworkRate;
  } else {
    cementCost = (cementBags * cementBagRate) / circleFoundationExchangeRate;
    sandCost = (sandVolume * sandRate) / circleFoundationExchangeRate;
    aggregateCost =
      (aggregateVolume * aggregateRate) / circleFoundationExchangeRate;
    concreteCost =
      (foundationVolume * concreteRate) / circleFoundationExchangeRate;
    steelCost = (steelWeight * steelRate) / circleFoundationExchangeRate;
    formworkCost = (formworkArea * formworkRate) / circleFoundationExchangeRate;
  }

  const materialsCost =
    cementCost + sandCost + aggregateCost + steelCost + formworkCost;
  const perM3Cost = foundationVolume > 0 ? materialsCost / foundationVolume : 0;
  totalCost = materialsCost;

  // ذخیره نتایج
  circleFoundationLastResults = {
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
    circumference,
    radius,
    excavationFactor,
  };

  console.log("نتایج تهداب مدور:", circleFoundationLastResults);

  // به‌روزرسانی جداول
  updateCircleFoundationResultsTables(circleFoundationLastResults);

  // به‌روزرسانی اطلاعات اضافی
  document.getElementById("radius").textContent =
    `${radius.toFixed(3)} ${unit === "m" ? "m" : unit === "cm" ? "cm" : "ft"}`;
  document.getElementById("crossSectionArea").textContent =
    `${crossSectionArea.toFixed(3)} m²`;
  document.getElementById("circumference").textContent =
    `${circumference.toFixed(3)} ${unit === "m" ? "m" : unit === "cm" ? "cm" : "ft"}`;
  document.getElementById("excavationFactor").textContent =
    excavationFactor.toFixed(2);

  // به‌روزرسانی نمودار
  setTimeout(
    () =>
      updateCircleFoundationChart(
        cementCost,
        sandCost,
        aggregateCost,
        steelCost,
        formworkCost,
      ),
    100,
  );

  showCircleFoundationAlert(
    circleFoundationLanguages[currentCircleFoundationLanguage].success,
    "success",
  );
}

// ========== به‌روزرسانی جداول ==========

function updateCircleFoundationResultsTables(results) {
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
    formatCircleFoundationCurrency(results.concreteCost);
  document.getElementById("cementCost").textContent =
    formatCircleFoundationCurrency(results.cementCost);
  document.getElementById("sandCost").textContent =
    formatCircleFoundationCurrency(results.sandCost);
  document.getElementById("aggregateCost").textContent =
    formatCircleFoundationCurrency(results.aggregateCost);
  document.getElementById("steelCost").textContent =
    formatCircleFoundationCurrency(results.steelCost);
  document.getElementById("formworkCost").textContent =
    formatCircleFoundationCurrency(results.formworkCost);
  document.getElementById("perM3Cost").textContent =
    formatCircleFoundationCurrency(results.perM3Cost);
  document.getElementById("totalCost").textContent =
    formatCircleFoundationCurrency(results.totalCost);
}

// ========== نمودار ==========

function updateCircleFoundationChart(
  cementCost,
  sandCost,
  aggregateCost,
  steelCost,
  formworkCost,
) {
  const canvas = document.getElementById("circleFoundationCostChart");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  if (circleFoundationChart) {
    circleFoundationChart.destroy();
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

  const trans = circleFoundationLanguages[currentCircleFoundationLanguage];

  circleFoundationChart = new Chart(ctx, {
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
            "#20c997",
            "#ffc107",
            "#28a745",
            "#17a2b8",
            "#6c757d",
          ],
          hoverBackgroundColor: [
            "#5cd6b0",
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
              return `${label}: ${formatCircleFoundationCurrency(value)} (${percentage}%)`;
            },
          },
        },
      },
    },
  });
}

// ========== تبدیل واحدها ==========

let currentCircleFoundationVolumeUnit = "m3";
let currentCircleFoundationWeightUnit = "kg";

function convertCircleFoundationVolumeUnits() {
  if (!circleFoundationLastResults) {
    showCircleFoundationAlert(
      circleFoundationLanguages[currentCircleFoundationLanguage].warning,
      "warning",
    );
    return;
  }

  const units = ["m3", "ft3", "yd3", "brass"];
  const nextIndex =
    (units.indexOf(currentCircleFoundationVolumeUnit) + 1) % units.length;
  currentCircleFoundationVolumeUnit = units[nextIndex];

  const conv =
    circleFoundationVolumeConversions[currentCircleFoundationVolumeUnit];
  const unitName = conv.name[currentCircleFoundationLanguage];
  const factor = conv.factor;

  const message =
    `${circleFoundationLanguages[currentCircleFoundationLanguage].clickToConvertVolume}:\n\n` +
    `${circleFoundationLanguages[currentCircleFoundationLanguage].volume}: ${(circleFoundationLastResults.foundationVolume * factor).toFixed(3)} ${unitName}\n` +
    `${circleFoundationLanguages[currentCircleFoundationLanguage].dryVolume}: ${(circleFoundationLastResults.dryVolume * factor).toFixed(3)} ${unitName}\n` +
    `${circleFoundationLanguages[currentCircleFoundationLanguage].cementVolume}: ${(circleFoundationLastResults.cementVolume * factor).toFixed(3)} ${unitName}\n` +
    `${circleFoundationLanguages[currentCircleFoundationLanguage].sandVolume}: ${(circleFoundationLastResults.sandVolume * factor).toFixed(3)} ${unitName}\n` +
    `${circleFoundationLanguages[currentCircleFoundationLanguage].aggregateVolume}: ${(circleFoundationLastResults.aggregateVolume * factor).toFixed(3)} ${unitName}\n` +
    `${circleFoundationLanguages[currentCircleFoundationLanguage].excavationVolume}: ${(circleFoundationLastResults.excavationVolume * factor).toFixed(3)} ${unitName}\n` +
    `${circleFoundationLanguages[currentCircleFoundationLanguage].backfillVolume}: ${(circleFoundationLastResults.backfillVolume * factor).toFixed(3)} ${unitName}`;

  showCircleFoundationAlert(message, "info", 5000);
}

function convertCircleFoundationWeightUnits() {
  if (!circleFoundationLastResults) {
    showCircleFoundationAlert(
      circleFoundationLanguages[currentCircleFoundationLanguage].warning,
      "warning",
    );
    return;
  }

  const units = ["kg", "lb", "tonne", "usTon"];
  const nextIndex =
    (units.indexOf(currentCircleFoundationWeightUnit) + 1) % units.length;
  currentCircleFoundationWeightUnit = units[nextIndex];

  const conv =
    circleFoundationWeightConversions[currentCircleFoundationWeightUnit];
  const unitName = conv.name[currentCircleFoundationLanguage];
  const factor = conv.factor;

  const message =
    `${circleFoundationLanguages[currentCircleFoundationLanguage].clickToConvertWeight}:\n\n` +
    `${circleFoundationLanguages[currentCircleFoundationLanguage].concreteWeight}: ${(circleFoundationLastResults.concreteWeight * factor).toFixed(2)} ${unitName}\n` +
    `${circleFoundationLanguages[currentCircleFoundationLanguage].cementWeight}: ${(circleFoundationLastResults.cementWeight * factor).toFixed(2)} ${unitName}\n` +
    `${circleFoundationLanguages[currentCircleFoundationLanguage].sandWeight}: ${(circleFoundationLastResults.sandWeight * factor).toFixed(2)} ${unitName}\n` +
    `${circleFoundationLanguages[currentCircleFoundationLanguage].aggregateWeight}: ${(circleFoundationLastResults.aggregateWeight * factor).toFixed(2)} ${unitName}\n` +
    `${circleFoundationLanguages[currentCircleFoundationLanguage].steelWeight}: ${(circleFoundationLastResults.steelWeight * factor).toFixed(2)} ${unitName}`;

  showCircleFoundationAlert(message, "info", 5000);
}

// ========== تاریخچه ==========

function showCircleFoundationHistory() {
  const saved = JSON.parse(
    localStorage.getItem("circleFoundationCalculations") || "[]",
  );
  const modalBody = document.getElementById("circleFoundationHistoryModalBody");
  const modalTitle = document.getElementById("historyModalTitle");

  if (!modalBody) return;

  if (modalTitle) {
    modalTitle.textContent =
      circleFoundationLanguages[currentCircleFoundationLanguage].history;
  }

  if (saved.length === 0) {
    modalBody.innerHTML = `<p class="text-center text-muted my-3">${circleFoundationLanguages[currentCircleFoundationLanguage].noHistory}</p>`;
  } else {
    let html = "";
    saved
      .slice()
      .reverse()
      .forEach((calc, index) => {
        const actualIndex = saved.length - 1 - index;
        const date = calc.date || new Date().toLocaleString();
        html += `
                <div class="history-item" onclick="loadCircleFoundationHistoryItem(${actualIndex})">
                    <div>
                        <small class="text-muted">${date}</small>
                        <div><strong>${calc.results?.foundationVolume?.toFixed(2) || 0} m³</strong></div>
                    </div>
                    <div class="text-left">
                        <span class="badge" style="background-color: #20c997;">${calc.currency || "AFN"}</span>
                        <div>${formatCircleFoundationCurrency(calc.results?.totalCost || 0)}</div>
                    </div>
                </div>
            `;
      });
    modalBody.innerHTML = html;
  }

  // نمایش مودال با Bootstrap
  try {
    const modal = new bootstrap.Modal(
      document.getElementById("circleFoundationHistoryModal"),
    );
    modal.show();
  } catch (e) {
    console.error("خطا در نمایش مودال:", e);
  }
}

function loadCircleFoundationHistoryItem(index) {
  const saved = JSON.parse(
    localStorage.getItem("circleFoundationCalculations") || "[]",
  );
  const calc = saved[index];

  if (!calc || !calc.results) return;

  // بستن مودال
  try {
    const modal = bootstrap.Modal.getInstance(
      document.getElementById("circleFoundationHistoryModal"),
    );
    if (modal) modal.hide();
  } catch (e) {
    console.error("خطا در بستن مودال:", e);
  }

  // تنظیم واحد پول
  if (calc.currency === "USD" && currentCircleFoundationCurrency === "AFN") {
    document.getElementById("circleFoundationCurrencySelect").value = "USD";
    changeCircleFoundationCurrencyType("USD");
  } else if (
    calc.currency === "AFN" &&
    currentCircleFoundationCurrency === "USD"
  ) {
    document.getElementById("circleFoundationCurrencySelect").value = "AFN";
    changeCircleFoundationCurrencyType("AFN");
  }

  circleFoundationLastResults = calc.results;
  updateCircleFoundationResultsTables(circleFoundationLastResults);
  updateCircleFoundationChart(
    circleFoundationLastResults.cementCost,
    circleFoundationLastResults.sandCost,
    circleFoundationLastResults.aggregateCost,
    circleFoundationLastResults.steelCost,
    circleFoundationLastResults.formworkCost,
  );

  showCircleFoundationAlert(
    circleFoundationLanguages[currentCircleFoundationLanguage].loaded,
    "success",
  );
}

function saveCircleFoundationCalculation() {
  if (!circleFoundationLastResults) {
    showCircleFoundationAlert(
      circleFoundationLanguages[currentCircleFoundationLanguage].warning,
      "warning",
    );
    return;
  }

  const saved = JSON.parse(
    localStorage.getItem("circleFoundationCalculations") || "[]",
  );
  const calculation = {
    date: new Date().toLocaleString(
      currentCircleFoundationLanguage === "eng" ? "en-US" : "fa-IR",
    ),
    results: { ...circleFoundationLastResults },
    currency: currentCircleFoundationCurrency,
  };

  saved.push(calculation);

  // محدود کردن به 30 مورد آخر
  if (saved.length > 30) {
    saved.splice(0, saved.length - 30);
  }

  localStorage.setItem("circleFoundationCalculations", JSON.stringify(saved));
  showCircleFoundationAlert(
    circleFoundationLanguages[currentCircleFoundationLanguage].saved,
    "success",
  );
}
// ========== PDF ==========

function generateCircleFoundationPDF() {
  if (!circleFoundationLastResults) {
    showCircleFoundationAlert(
      circleFoundationLanguages[currentCircleFoundationLanguage].warning,
      "warning",
    );
    return;
  }

  if (typeof html2pdf === "undefined") {
    showCircleFoundationAlert(
      circleFoundationLanguages[currentCircleFoundationLanguage].pdfError,
      "error",
    );
    return;
  }

  const element = document.getElementById("calculator-card");
  if (!element) return;

  const opt = {
    margin: [0.5, 0.5, 0.5, 0.5],
    filename: `circle_foundation_calculation_${new Date().getTime()}.pdf`,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, logging: false },
    jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
  };

  showCircleFoundationAlert(
    circleFoundationLanguages[currentCircleFoundationLanguage].loading,
    "info",
    2000,
  );

  try {
    html2pdf().set(opt).from(element).save();
  } catch (error) {
    console.error("خطا در ساخت PDF:", error);
    showCircleFoundationAlert(
      circleFoundationLanguages[currentCircleFoundationLanguage].pdfError,
      "error",
    );
  }
}

// ========== اشتراک‌گذاری ==========

function shareCircleFoundationResults() {
  if (!circleFoundationLastResults) {
    showCircleFoundationAlert(
      circleFoundationLanguages[currentCircleFoundationLanguage].warning,
      "warning",
    );
    return;
  }

  const trans = circleFoundationLanguages[currentCircleFoundationLanguage];

  const foundationTypeText =
    currentFoundationType === "footing"
      ? trans.circularFooting
      : currentFoundationType === "raft"
        ? trans.circularRaft
        : trans.circularPile;

  const text = `
🏗️ ${trans.appTitle} (${foundationTypeText})
📅 ${new Date().toLocaleString()}
==================
📐 ${trans.diameter}: ${(circleFoundationLastResults.radius * 2).toFixed(3)} m
📏 ${trans.height}: ${(circleFoundationLastResults.formworkArea / (circleFoundationLastResults.circumference * circleFoundationLastResults.quantity)).toFixed(3)} m
📊 ${trans.crossSectionArea}: ${circleFoundationLastResults.crossSectionArea.toFixed(3)} m²
🔄 ${trans.circumference}: ${circleFoundationLastResults.circumference.toFixed(3)} m
📦 ${trans.volume}: ${circleFoundationLastResults.foundationVolume.toFixed(3)} m³
🏭 ${trans.cementBags}: ${circleFoundationLastResults.cementBags.toFixed(1)} ${trans.bags}
🪨 ${trans.sandVolume}: ${circleFoundationLastResults.sandVolume.toFixed(3)} m³
🪨 ${trans.aggregateVolume}: ${circleFoundationLastResults.aggregateVolume.toFixed(3)} m³
⚙️ ${trans.steelWeight} (${circleFoundationLastResults.steelRatio}%): ${circleFoundationLastResults.steelWeight.toFixed(0)} kg
⚖️ ${trans.concreteWeight}: ${circleFoundationLastResults.concreteWeight.toFixed(0)} kg
📏 ${trans.formwork}: ${circleFoundationLastResults.formworkArea.toFixed(2)} m²
🕳️ ${trans.excavationVolume}: ${circleFoundationLastResults.excavationVolume.toFixed(3)} m³
🏞️ ${trans.backfillVolume}: ${circleFoundationLastResults.backfillVolume.toFixed(3)} m³
==================
💰 ${trans.cementCost}: ${formatCircleFoundationCurrency(circleFoundationLastResults.cementCost)}
💰 ${trans.sandCost}: ${formatCircleFoundationCurrency(circleFoundationLastResults.sandCost)}
💰 ${trans.aggregateCost}: ${formatCircleFoundationCurrency(circleFoundationLastResults.aggregateCost)}
💰 ${trans.steelCost}: ${formatCircleFoundationCurrency(circleFoundationLastResults.steelCost)}
💰 ${trans.formworkCost}: ${formatCircleFoundationCurrency(circleFoundationLastResults.formworkCost)}
💵 ${trans.totalCost}: ${formatCircleFoundationCurrency(circleFoundationLastResults.totalCost)}
💵 ${trans.perCubicMeterCost}: ${formatCircleFoundationCurrency(circleFoundationLastResults.perM3Cost)}
==================
📱 ${trans.appTitle}
    `;

  if (navigator.share) {
    navigator
      .share({
        title: trans.appTitle,
        text: text,
      })
      .catch(() => copyCircleFoundationToClipboard(text));
  } else {
    copyCircleFoundationToClipboard(text);
  }
}

function copyCircleFoundationToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        showCircleFoundationAlert(
          circleFoundationLanguages[currentCircleFoundationLanguage].copied,
          "success",
        );
      })
      .catch(() => {
        fallbackCircleFoundationCopy(text);
      });
  } else {
    fallbackCircleFoundationCopy(text);
  }
}

function fallbackCircleFoundationCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  try {
    document.execCommand("copy");
    showCircleFoundationAlert(
      circleFoundationLanguages[currentCircleFoundationLanguage].copied,
      "success",
    );
  } catch (err) {
    prompt(
      circleFoundationLanguages[currentCircleFoundationLanguage].info,
      text,
    );
  }

  document.body.removeChild(textarea);
}

// ========== مقداردهی اولیه ==========

document.addEventListener("DOMContentLoaded", function () {
  console.log("صفحه تهداب مدور کاملاً بارگذاری شد");

  // شروع تایمر
  updateCircleFoundationTime();
  setInterval(updateCircleFoundationTime, 1000);

  // تنظیم رویدادها
  setupCircleFoundationEventListeners();

  // بارگذاری زبان ذخیره شده
  const savedLang = localStorage.getItem("preferredCircleFoundationLanguage");
  if (savedLang && circleFoundationLanguages[savedLang]) {
    document.getElementById("circleFoundationLanguageSelect").value = savedLang;
    changeCircleFoundationLanguage(savedLang);
  }

  // بارگذاری واحد پول ذخیره شده
  const savedCurrency = localStorage.getItem(
    "preferredCircleFoundationCurrency",
  );
  if (savedCurrency) {
    document.getElementById("circleFoundationCurrencySelect").value =
      savedCurrency;
    changeCircleFoundationCurrencyType(savedCurrency);
  }

  // به‌روزرسانی اطلاعات اولیه
  updateCircleFoundationInfo();

  // محاسبۀ اولیه
  setTimeout(() => {
    calculateCircleFoundation();

    // بارگذاری آخرین محاسبه
    try {
      const saved = JSON.parse(
        localStorage.getItem("circleFoundationCalculations") || "[]",
      );
      if (saved.length > 0) {
        const last = saved[saved.length - 1];
        if (
          last &&
          last.currency &&
          last.currency !== currentCircleFoundationCurrency
        ) {
          document.getElementById("circleFoundationCurrencySelect").value =
            last.currency;
          changeCircleFoundationCurrencyType(last.currency);
        }
      }
    } catch (e) {
      console.error("خطا در بارگذاری تاریخچه:", e);
    }
  }, 200);
});

function setupCircleFoundationEventListeners() {
  // اعتبارسنجی ورودی‌ها
  document.querySelectorAll('input[type="number"]').forEach((input) => {
    input.addEventListener("input", function () {
      if (this.value < 0) this.value = 0;
    });
  });

  // به‌روزرسانی اطلاعات با تغییر قطر
  document
    .getElementById("foundationDiameter")
    ?.addEventListener("input", updateCircleFoundationInfo);
  document
    .getElementById("lengthUnit")
    ?.addEventListener("change", updateCircleFoundationInfo);
  document
    .getElementById("foundationType")
    ?.addEventListener("change", changeFoundationType);

  // محاسبه با دکمه Enter
  document.querySelectorAll("input").forEach((input) => {
    input.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        calculateCircleFoundation();
      }
    });
  });

  // ذخیره انتخاب واحد پول
  const currencySelect = document.getElementById(
    "circleFoundationCurrencySelect",
  );
  if (currencySelect) {
    currencySelect.addEventListener("change", function () {
      localStorage.setItem("preferredCircleFoundationCurrency", this.value);
    });
  }
}

// ========== توابع سراسری برای فراخوانی از HTML ==========
window.toggleCircleFoundationDarkMode = toggleCircleFoundationDarkMode;
window.updateCircleFoundationExchangeRate = updateCircleFoundationExchangeRate;
window.changeCircleFoundationCurrencyType = changeCircleFoundationCurrencyType;
window.changeCircleFoundationLengthUnit = changeCircleFoundationLengthUnit;
window.changeFoundationType = changeFoundationType;
window.loadCircleFoundationGradePreset = loadCircleFoundationGradePreset;
window.calculateCircleFoundation = calculateCircleFoundation;
window.convertCircleFoundationVolumeUnits = convertCircleFoundationVolumeUnits;
window.convertCircleFoundationWeightUnits = convertCircleFoundationWeightUnits;
window.showCircleFoundationHistory = showCircleFoundationHistory;
window.loadCircleFoundationHistoryItem = loadCircleFoundationHistoryItem;
window.saveCircleFoundationCalculation = saveCircleFoundationCalculation;
window.generateCircleFoundationPDF = generateCircleFoundationPDF;
window.shareCircleFoundationResults = shareCircleFoundationResults;
window.changeCircleFoundationLanguage = changeCircleFoundationLanguage;
window.updateCircleFoundationInfo = updateCircleFoundationInfo;
