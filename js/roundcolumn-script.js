// ========== متغیرهای سراسری ==========
let currentRoundColumnCurrency = "AFN";
let roundColumnExchangeRate = 85;
let roundColumnChart = null;
let roundColumnLastResults = null;

// پریست‌هایگرید کانکریت
const roundColumnGradePresets = {
  m15: { cement: 1, sand: 2, aggregate: 4, name: "M15" },
  m20: { cement: 1, sand: 1.5, aggregate: 3, name: "M20" },
  m25: { cement: 1, sand: 1, aggregate: 2, name: "M25" },
  m30: { cement: 1, sand: 0.75, aggregate: 1.5, name: "M30" },
};

// نرخ‌های تبدیل حجم
const roundColumnVolumeConversions = {
  m3: { factor: 1, name: { prs: "m³", pus: "m³", eng: "m³" } },
  ft3: { factor: 35.315, name: { prs: "ft³", pus: "ft³", eng: "ft³" } },
  yd3: { factor: 1.308, name: { prs: "yd³", pus: "yd³", eng: "yd³" } },
  brass: { factor: 0.1, name: { prs: "brass", pus: "brass", eng: "brass" } },
};

// نرخ‌های تبدیل وزن
const roundColumnWeightConversions = {
  kg: { factor: 1, name: { prs: "kg", pus: "kg", eng: "kg" } },
  lb: { factor: 2.20462, name: { prs: "lb", pus: "lb", eng: "lb" } },
  tonne: { factor: 0.001, name: { prs: "تن", pus: "ټنه", eng: "tonne" } },
  usTon: {
    factor: 0.00110231,
    name: { prs: "تن امریکایی", pus: "امریکايي ټنه", eng: "US ton" },
  },
};

// چگالی مواد (kg/m³)
const roundColumnDensities = {
  cement: 1440,
  sand: 1600,
  aggregate: 1550,
  concrete: 2400,
  steel: 7850,
  admixture: 1100,
};

// ========== توابع کمکی ==========

// نمایش زمان فعلی
function updateRoundColumnTime() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const ampm =
    hours >= 12
      ? currentRoundColumnLanguage === "eng"
        ? "PM"
        : currentRoundColumnLanguage === "pus"
          ? "غ.م"
          : "ب.ظ"
      : currentRoundColumnLanguage === "eng"
        ? "AM"
        : currentRoundColumnLanguage === "pus"
          ? "غ.و"
          : "ق.ظ";
  const hour12 = hours % 12 || 12;
  const timeString = `${hour12}:${minutes.toString().padStart(2, "0")} ${ampm}`;
  const timeElement = document.getElementById("currentTime");
  if (timeElement) timeElement.textContent = timeString;
}

// نمایش هشدار
function showRoundColumnAlert(message, type = "info", duration = 3000) {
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
function formatRoundColumnCurrency(amount) {
  if (amount === undefined || amount === null) return "-";
  if (currentRoundColumnCurrency === "AFN") {
    return amount.toFixed(2) + " ؋";
  } else {
    return "$" + amount.toFixed(2);
  }
}

// ========== توابع اصلی ==========

// تغییر نوع واحد پول
function changeRoundColumnCurrencyType(type) {
  currentRoundColumnCurrency = type;

  // به‌روزرسانی نمادها
  document
    .querySelectorAll(".currency-symbol, .currency-unit")
    .forEach((el) => {
      el.textContent = currentRoundColumnCurrency === "AFN" ? "؋" : "$";
    });

  if (roundColumnLastResults) {
    calculateRoundColumn();
  }

  // ذخیره در localStorage
  localStorage.setItem("preferredRoundColumnCurrency", type);
}

// حالت تاریک
function toggleRoundColumnDarkMode() {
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
  if (roundColumnChart) {
    const textColor = document.body.classList.contains("dark-mode")
      ? "#fff"
      : "#333";
    roundColumnChart.options.plugins.legend.labels.color = textColor;
    roundColumnChart.options.plugins.title.color = textColor;
    roundColumnChart.update();
  }
}

// تغییر نرخ ارز
function updateRoundColumnExchangeRate() {
  const rateInput = document.getElementById("exchangeRate");
  if (rateInput) {
    roundColumnExchangeRate = parseFloat(rateInput.value) || 85;
    if (roundColumnLastResults) {
      calculateRoundColumn();
    }
  }
}

// تغییر واحد طول
function changeRoundColumnLengthUnit() {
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
  updateColumnInfo();
}

// به‌روزرسانی اطلاعات ستون (شعاع، مساحت، محیط)
function updateColumnInfo() {
  const diameterInput = document.getElementById("columnDiameter");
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
function loadRoundColumnGradePreset() {
  const grade = document.getElementById("concreteGrade").value;

  if (grade === "custom") return;

  const preset = roundColumnGradePresets[grade];
  if (!preset) return;

  document.getElementById("cementRatio").value = preset.cement;
  document.getElementById("sandRatio").value = preset.sand;
  document.getElementById("aggregateRatio").value = preset.aggregate;

  showRoundColumnAlert(
    roundColumnLanguages[currentRoundColumnLanguage].success,
    "success",
  );
}

// ========== تابع اصلی محاسبه ==========

function calculateRoundColumn() {
  console.log("محاسبه ستون مدور شروع شد...");

  // گرفتن مقادیر
  let columnDiameter =
    parseFloat(document.getElementById("columnDiameter")?.value) || 0;
  let columnHeight =
    parseFloat(document.getElementById("columnHeight")?.value) || 0;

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
    parseFloat(document.getElementById("steelRatio")?.value) || 1.5;
  const rebarType = document.getElementById("rebarType")?.value || "lateral";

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
    columnDiameter = columnDiameter / 100;
    columnHeight = columnHeight / 100;
  } else if (unit === "ft") {
    columnDiameter = columnDiameter / 3.28084;
    columnHeight = columnHeight / 3.28084;
  }

  // اعتبارسنجی
  if (columnDiameter <= 0 || columnHeight <= 0) {
    showRoundColumnAlert(
      roundColumnLanguages[currentRoundColumnLanguage].error,
      "error",
    );
    return;
  }

  if (cementRatio <= 0 || sandRatio <= 0 || aggregateRatio <= 0) {
    showRoundColumnAlert(
      roundColumnLanguages[currentRoundColumnLanguage].error,
      "error",
    );
    return;
  }

  // محاسبه حجم ستون مدور
  const radius = columnDiameter / 2;
  const crossSectionArea = Math.PI * radius * radius;
  const circumference = Math.PI * columnDiameter;
  const columnVolume = crossSectionArea * columnHeight * quantity;

  // حجم خشک
  const dryVolume = columnVolume * dryVolumeFactor;

  // مجموع نسبت‌ها
  const totalRatio = cementRatio + sandRatio + aggregateRatio;

  // حجم مواد
  const cementVolume = (cementRatio / totalRatio) * dryVolume;
  const sandVolume = (sandRatio / totalRatio) * dryVolume;
  const aggregateVolume = (aggregateRatio / totalRatio) * dryVolume;

  // وزن مواد
  const cementWeight = cementVolume * roundColumnDensities.cement;
  const sandWeight = sandVolume * roundColumnDensities.sand;
  const aggregateWeight = aggregateVolume * roundColumnDensities.aggregate;
  const concreteWeight = columnVolume * roundColumnDensities.concrete;

  // تعداد بوری‌های سیمنت
  const cementBags = cementWeight / cementBagWeight;

  // مقدار آب
  const waterVolume = (cementWeight * waterCementRatio) / 1000; // تبدیل به m³
  const waterWeight = waterVolume * 1000; // kg

  // مقدارadmixture
  const admixtureWeight = (cementWeight * admixturePercent) / 100;
  const admixtureVolume = admixtureWeight / roundColumnDensities.admixture;

  // مقدار فولاد (بر اساس درصد وارد شده)
  // برای ستون‌های مدور، معمولاً درصد فولاد بیشتری نسبت به ستون مربعی نیاز است
  const steelWeight = concreteWeight * (steelRatio / 100);
  const steelVolume = steelWeight / roundColumnDensities.steel;

  // فارم ورک (برای ستون مدور، محیط × ارتفاع)
  const formworkArea = circumference * columnHeight * quantity;

  // محاسبه قیمت‌ها
  let cementCost,
    sandCost,
    aggregateCost,
    concreteCost,
    steelCost,
    formworkCost,
    totalCost;

  if (currentRoundColumnCurrency === "AFN") {
    cementCost = cementBags * cementBagRate;
    sandCost = sandVolume * sandRate;
    aggregateCost = aggregateVolume * aggregateRate;
    concreteCost = columnVolume * concreteRate;
    steelCost = steelWeight * steelRate;
    formworkCost = formworkArea * formworkRate;
  } else {
    cementCost = (cementBags * cementBagRate) / roundColumnExchangeRate;
    sandCost = (sandVolume * sandRate) / roundColumnExchangeRate;
    aggregateCost = (aggregateVolume * aggregateRate) / roundColumnExchangeRate;
    concreteCost = (columnVolume * concreteRate) / roundColumnExchangeRate;
    steelCost = (steelWeight * steelRate) / roundColumnExchangeRate;
    formworkCost = (formworkArea * formworkRate) / roundColumnExchangeRate;
  }

  const materialsCost =
    cementCost + sandCost + aggregateCost + steelCost + formworkCost;
  const perM3Cost = columnVolume > 0 ? materialsCost / columnVolume : 0;
  totalCost = materialsCost;

  // ذخیره نتایج
  roundColumnLastResults = {
    columnVolume,
    dryVolume,
    cementVolume,
    sandVolume,
    aggregateVolume,
    cementBags,
    waterVolume,
    waterWeight,
    formworkArea,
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
    rebarType,
    crossSectionArea,
    circumference,
    radius,
  };

  console.log("نتایج ستون مدور:", roundColumnLastResults);

  // به‌روزرسانی جداول
  updateRoundColumnResultsTables(roundColumnLastResults);

  // به‌روزرسانی اطلاعات اضافی
  document.getElementById("radius").textContent =
    `${radius.toFixed(3)} ${unit === "m" ? "m" : unit === "cm" ? "cm" : "ft"}`;
  document.getElementById("crossSectionArea").textContent =
    `${crossSectionArea.toFixed(3)} m²`;
  document.getElementById("circumference").textContent =
    `${circumference.toFixed(3)} ${unit === "m" ? "m" : unit === "cm" ? "cm" : "ft"}`;

  // به‌روزرسانی نمودار
  setTimeout(
    () =>
      updateRoundColumnChart(
        cementCost,
        sandCost,
        aggregateCost,
        steelCost,
        formworkCost,
      ),
    100,
  );

  showRoundColumnAlert(
    roundColumnLanguages[currentRoundColumnLanguage].success,
    "success",
  );
}

// ========== به‌روزرسانی جداول ==========

function updateRoundColumnResultsTables(results) {
  if (!results) return;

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
  document.getElementById("cementBags").textContent =
    results.cementBags.toFixed(1);
  document.getElementById("water").textContent = results.waterVolume.toFixed(3);
  document.getElementById("formwork").textContent =
    results.formworkArea.toFixed(2);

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
    formatRoundColumnCurrency(results.concreteCost);
  document.getElementById("cementCost").textContent = formatRoundColumnCurrency(
    results.cementCost,
  );
  document.getElementById("sandCost").textContent = formatRoundColumnCurrency(
    results.sandCost,
  );
  document.getElementById("aggregateCost").textContent =
    formatRoundColumnCurrency(results.aggregateCost);
  document.getElementById("steelCost").textContent = formatRoundColumnCurrency(
    results.steelCost,
  );
  document.getElementById("formworkCost").textContent =
    formatRoundColumnCurrency(results.formworkCost);
  document.getElementById("perM3Cost").textContent = formatRoundColumnCurrency(
    results.perM3Cost,
  );
  document.getElementById("totalCost").textContent = formatRoundColumnCurrency(
    results.totalCost,
  );
}

// ========== نمودار ==========

function updateRoundColumnChart(
  cementCost,
  sandCost,
  aggregateCost,
  steelCost,
  formworkCost,
) {
  const canvas = document.getElementById("roundColumnCostChart");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  if (roundColumnChart) {
    roundColumnChart.destroy();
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

  const trans = roundColumnLanguages[currentRoundColumnLanguage];

  roundColumnChart = new Chart(ctx, {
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
            "#e83e8c",
            "#ffc107",
            "#28a745",
            "#17a2b8",
            "#6c757d",
          ],
          hoverBackgroundColor: [
            "#f0659d",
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
              return `${label}: ${formatRoundColumnCurrency(value)} (${percentage}%)`;
            },
          },
        },
      },
    },
  });
}

// ========== تبدیل واحدها ==========

let currentRoundColumnVolumeUnit = "m3";
let currentRoundColumnWeightUnit = "kg";

function convertRoundColumnVolumeUnits() {
  if (!roundColumnLastResults) {
    showRoundColumnAlert(
      roundColumnLanguages[currentRoundColumnLanguage].warning,
      "warning",
    );
    return;
  }

  const units = ["m3", "ft3", "yd3", "brass"];
  const nextIndex =
    (units.indexOf(currentRoundColumnVolumeUnit) + 1) % units.length;
  currentRoundColumnVolumeUnit = units[nextIndex];

  const conv = roundColumnVolumeConversions[currentRoundColumnVolumeUnit];
  const unitName = conv.name[currentRoundColumnLanguage];
  const factor = conv.factor;

  const message =
    `${roundColumnLanguages[currentRoundColumnLanguage].clickToConvertVolume}:\n\n` +
    `${roundColumnLanguages[currentRoundColumnLanguage].volume}: ${(roundColumnLastResults.columnVolume * factor).toFixed(3)} ${unitName}\n` +
    `${roundColumnLanguages[currentRoundColumnLanguage].dryVolume}: ${(roundColumnLastResults.dryVolume * factor).toFixed(3)} ${unitName}\n` +
    `${roundColumnLanguages[currentRoundColumnLanguage].cementVolume}: ${(roundColumnLastResults.cementVolume * factor).toFixed(3)} ${unitName}\n` +
    `${roundColumnLanguages[currentRoundColumnLanguage].sandVolume}: ${(roundColumnLastResults.sandVolume * factor).toFixed(3)} ${unitName}\n` +
    `${roundColumnLanguages[currentRoundColumnLanguage].aggregateVolume}: ${(roundColumnLastResults.aggregateVolume * factor).toFixed(3)} ${unitName}`;

  showRoundColumnAlert(message, "info", 5000);
}

function convertRoundColumnWeightUnits() {
  if (!roundColumnLastResults) {
    showRoundColumnAlert(
      roundColumnLanguages[currentRoundColumnLanguage].warning,
      "warning",
    );
    return;
  }

  const units = ["kg", "lb", "tonne", "usTon"];
  const nextIndex =
    (units.indexOf(currentRoundColumnWeightUnit) + 1) % units.length;
  currentRoundColumnWeightUnit = units[nextIndex];

  const conv = roundColumnWeightConversions[currentRoundColumnWeightUnit];
  const unitName = conv.name[currentRoundColumnLanguage];
  const factor = conv.factor;

  const message =
    `${roundColumnLanguages[currentRoundColumnLanguage].clickToConvertWeight}:\n\n` +
    `${roundColumnLanguages[currentRoundColumnLanguage].concreteWeight}: ${(roundColumnLastResults.concreteWeight * factor).toFixed(2)} ${unitName}\n` +
    `${roundColumnLanguages[currentRoundColumnLanguage].cementWeight}: ${(roundColumnLastResults.cementWeight * factor).toFixed(2)} ${unitName}\n` +
    `${roundColumnLanguages[currentRoundColumnLanguage].sandWeight}: ${(roundColumnLastResults.sandWeight * factor).toFixed(2)} ${unitName}\n` +
    `${roundColumnLanguages[currentRoundColumnLanguage].aggregateWeight}: ${(roundColumnLastResults.aggregateWeight * factor).toFixed(2)} ${unitName}\n` +
    `${roundColumnLanguages[currentRoundColumnLanguage].steelWeight}: ${(roundColumnLastResults.steelWeight * factor).toFixed(2)} ${unitName}`;

  showRoundColumnAlert(message, "info", 5000);
}

// ========== تاریخچه ==========

function showRoundColumnHistory() {
  const saved = JSON.parse(
    localStorage.getItem("roundColumnCalculations") || "[]",
  );
  const modalBody = document.getElementById("roundColumnHistoryModalBody");
  const modalTitle = document.getElementById("historyModalTitle");

  if (!modalBody) return;

  if (modalTitle) {
    modalTitle.textContent =
      roundColumnLanguages[currentRoundColumnLanguage].history;
  }

  if (saved.length === 0) {
    modalBody.innerHTML = `<p class="text-center text-muted my-3">${roundColumnLanguages[currentRoundColumnLanguage].noHistory}</p>`;
  } else {
    let html = "";
    saved
      .slice()
      .reverse()
      .forEach((calc, index) => {
        const actualIndex = saved.length - 1 - index;
        const date = calc.date || new Date().toLocaleString();
        html += `
                <div class="history-item" onclick="loadRoundColumnHistoryItem(${actualIndex})">
                    <div>
                        <small class="text-muted">${date}</small>
                        <div><strong>${calc.results?.columnVolume?.toFixed(2) || 0} m³</strong></div>
                    </div>
                    <div class="text-left">
                        <span class="badge" style="background-color: #e83e8c;">${calc.currency || "AFN"}</span>
                        <div>${formatRoundColumnCurrency(calc.results?.totalCost || 0)}</div>
                    </div>
                </div>
            `;
      });
    modalBody.innerHTML = html;
  }

  // نمایش مودال با Bootstrap
  try {
    const modal = new bootstrap.Modal(
      document.getElementById("roundColumnHistoryModal"),
    );
    modal.show();
  } catch (e) {
    console.error("خطا در نمایش مودال:", e);
  }
}

function loadRoundColumnHistoryItem(index) {
  const saved = JSON.parse(
    localStorage.getItem("roundColumnCalculations") || "[]",
  );
  const calc = saved[index];

  if (!calc || !calc.results) return;

  // بستن مودال
  try {
    const modal = bootstrap.Modal.getInstance(
      document.getElementById("roundColumnHistoryModal"),
    );
    if (modal) modal.hide();
  } catch (e) {
    console.error("خطا در بستن مودال:", e);
  }

  // تنظیم واحد پول
  if (calc.currency === "USD" && currentRoundColumnCurrency === "AFN") {
    document.getElementById("roundColumnCurrencySelect").value = "USD";
    changeRoundColumnCurrencyType("USD");
  } else if (calc.currency === "AFN" && currentRoundColumnCurrency === "USD") {
    document.getElementById("roundColumnCurrencySelect").value = "AFN";
    changeRoundColumnCurrencyType("AFN");
  }

  roundColumnLastResults = calc.results;
  updateRoundColumnResultsTables(roundColumnLastResults);
  updateRoundColumnChart(
    roundColumnLastResults.cementCost,
    roundColumnLastResults.sandCost,
    roundColumnLastResults.aggregateCost,
    roundColumnLastResults.steelCost,
    roundColumnLastResults.formworkCost,
  );

  showRoundColumnAlert(
    roundColumnLanguages[currentRoundColumnLanguage].loaded,
    "success",
  );
}

function saveRoundColumnCalculation() {
  if (!roundColumnLastResults) {
    showRoundColumnAlert(
      roundColumnLanguages[currentRoundColumnLanguage].warning,
      "warning",
    );
    return;
  }

  const saved = JSON.parse(
    localStorage.getItem("roundColumnCalculations") || "[]",
  );
  const calculation = {
    date: new Date().toLocaleString(
      currentRoundColumnLanguage === "eng" ? "en-US" : "fa-IR",
    ),
    results: { ...roundColumnLastResults },
    currency: currentRoundColumnCurrency,
  };

  saved.push(calculation);

  // محدود کردن به 30 مورد آخر
  if (saved.length > 30) {
    saved.splice(0, saved.length - 30);
  }

  localStorage.setItem("roundColumnCalculations", JSON.stringify(saved));
  showRoundColumnAlert(
    roundColumnLanguages[currentRoundColumnLanguage].saved,
    "success",
  );
}

// ========== PDF ==========

function generateRoundColumnPDF() {
  if (!roundColumnLastResults) {
    showRoundColumnAlert(
      roundColumnLanguages[currentRoundColumnLanguage].warning,
      "warning",
    );
    return;
  }

  if (typeof html2pdf === "undefined") {
    showRoundColumnAlert(
      roundColumnLanguages[currentRoundColumnLanguage].pdfError,
      "error",
    );
    return;
  }

  const element = document.getElementById("calculator-card");
  if (!element) return;

  const opt = {
    margin: [0.5, 0.5, 0.5, 0.5],
    filename: `round_column_calculation_${new Date().getTime()}.pdf`,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, logging: false },
    jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
  };

  showRoundColumnAlert(
    roundColumnLanguages[currentRoundColumnLanguage].loading,
    "info",
    2000,
  );

  try {
    html2pdf().set(opt).from(element).save();
  } catch (error) {
    console.error("خطا در ساخت PDF:", error);
    showRoundColumnAlert(
      roundColumnLanguages[currentRoundColumnLanguage].pdfError,
      "error",
    );
  }
}

// ========== اشتراک‌گذاری ==========

function shareRoundColumnResults() {
  if (!roundColumnLastResults) {
    showRoundColumnAlert(
      roundColumnLanguages[currentRoundColumnLanguage].warning,
      "warning",
    );
    return;
  }

  const trans = roundColumnLanguages[currentRoundColumnLanguage];

  const rebarTypeText =
    roundColumnLastResults.rebarType === "lateral"
      ? trans.lateralTies
      : trans.spiralReinforcement;

  const text = `
🏗️ ${trans.appTitle}
📅 ${new Date().toLocaleString()}
==================
📐 ${trans.diameter}: ${(roundColumnLastResults.radius * 2).toFixed(3)} m
📏 ${trans.height}: ${(roundColumnLastResults.formworkArea / (roundColumnLastResults.circumference * roundColumnLastResults.quantity)).toFixed(3)} m
📊 ${trans.crossSectionArea}: ${roundColumnLastResults.crossSectionArea.toFixed(3)} m²
🔄 ${trans.circumference}: ${roundColumnLastResults.circumference.toFixed(3)} m
📦 ${trans.volume}: ${roundColumnLastResults.columnVolume.toFixed(3)} m³
🏭 ${trans.cementBags}: ${roundColumnLastResults.cementBags.toFixed(1)} ${trans.bags}
🪨 ${trans.sandVolume}: ${roundColumnLastResults.sandVolume.toFixed(3)} m³
🪨 ${trans.aggregateVolume}: ${roundColumnLastResults.aggregateVolume.toFixed(3)} m³
⚙️ ${trans.steelWeight} (${roundColumnLastResults.steelRatio}%): ${roundColumnLastResults.steelWeight.toFixed(0)} kg
⚖️ ${trans.concreteWeight}: ${roundColumnLastResults.concreteWeight.toFixed(0)} kg
📏 ${trans.formwork}: ${roundColumnLastResults.formworkArea.toFixed(2)} m²
🔩 ${trans.rebarType}: ${rebarTypeText}
==================
💰 ${trans.cementCost}: ${formatRoundColumnCurrency(roundColumnLastResults.cementCost)}
💰 ${trans.sandCost}: ${formatRoundColumnCurrency(roundColumnLastResults.sandCost)}
💰 ${trans.aggregateCost}: ${formatRoundColumnCurrency(roundColumnLastResults.aggregateCost)}
💰 ${trans.steelCost}: ${formatRoundColumnCurrency(roundColumnLastResults.steelCost)}
💰 ${trans.formworkCost}: ${formatRoundColumnCurrency(roundColumnLastResults.formworkCost)}
💵 ${trans.totalCost}: ${formatRoundColumnCurrency(roundColumnLastResults.totalCost)}
💵 ${trans.perCubicMeterCost}: ${formatRoundColumnCurrency(roundColumnLastResults.perM3Cost)}
==================
📱 ${trans.appTitle}
    `;

  if (navigator.share) {
    navigator
      .share({
        title: trans.appTitle,
        text: text,
      })
      .catch(() => copyRoundColumnToClipboard(text));
  } else {
    copyRoundColumnToClipboard(text);
  }
}

function copyRoundColumnToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        showRoundColumnAlert(
          roundColumnLanguages[currentRoundColumnLanguage].copied,
          "success",
        );
      })
      .catch(() => {
        fallbackRoundColumnCopy(text);
      });
  } else {
    fallbackRoundColumnCopy(text);
  }
}

function fallbackRoundColumnCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  try {
    document.execCommand("copy");
    showRoundColumnAlert(
      roundColumnLanguages[currentRoundColumnLanguage].copied,
      "success",
    );
  } catch (err) {
    prompt(roundColumnLanguages[currentRoundColumnLanguage].info, text);
  }

  document.body.removeChild(textarea);
}

// ========== مقداردهی اولیه ==========

document.addEventListener("DOMContentLoaded", function () {
  console.log("صفحه ستون مدور کاملاً بارگذاری شد");

  // شروع تایمر
  updateRoundColumnTime();
  setInterval(updateRoundColumnTime, 1000);

  // تنظیم رویدادها
  setupRoundColumnEventListeners();

  // بارگذاری زبان ذخیره شده
  const savedLang = localStorage.getItem("preferredRoundColumnLanguage");
  if (savedLang && roundColumnLanguages[savedLang]) {
    document.getElementById("roundColumnLanguageSelect").value = savedLang;
    changeRoundColumnLanguage(savedLang);
  }

  // بارگذاری واحد پول ذخیره شده
  const savedCurrency = localStorage.getItem("preferredRoundColumnCurrency");
  if (savedCurrency) {
    document.getElementById("roundColumnCurrencySelect").value = savedCurrency;
    changeRoundColumnCurrencyType(savedCurrency);
  }

  // به‌روزرسانی اطلاعات اولیه
  updateColumnInfo();

  // محاسبۀ اولیه
  setTimeout(() => {
    calculateRoundColumn();

    // بارگذاری آخرین محاسبه
    try {
      const saved = JSON.parse(
        localStorage.getItem("roundColumnCalculations") || "[]",
      );
      if (saved.length > 0) {
        const last = saved[saved.length - 1];
        if (
          last &&
          last.currency &&
          last.currency !== currentRoundColumnCurrency
        ) {
          document.getElementById("roundColumnCurrencySelect").value =
            last.currency;
          changeRoundColumnCurrencyType(last.currency);
        }
      }
    } catch (e) {
      console.error("خطا در بارگذاری تاریخچه:", e);
    }
  }, 200);
});

function setupRoundColumnEventListeners() {
  // اعتبارسنجی ورودی‌ها
  document.querySelectorAll('input[type="number"]').forEach((input) => {
    input.addEventListener("input", function () {
      if (this.value < 0) this.value = 0;
    });
  });

  // به‌روزرسانی اطلاعات با تغییر قطر
  document
    .getElementById("columnDiameter")
    ?.addEventListener("input", updateColumnInfo);
  document
    .getElementById("lengthUnit")
    ?.addEventListener("change", updateColumnInfo);

  // محاسبه با دکمه Enter
  document.querySelectorAll("input").forEach((input) => {
    input.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        calculateRoundColumn();
      }
    });
  });

  // ذخیره انتخاب واحد پول
  const currencySelect = document.getElementById("roundColumnCurrencySelect");
  if (currencySelect) {
    currencySelect.addEventListener("change", function () {
      localStorage.setItem("preferredRoundColumnCurrency", this.value);
    });
  }
}

// ========== توابع سراسری برای فراخوانی از HTML ==========
window.toggleRoundColumnDarkMode = toggleRoundColumnDarkMode;
window.updateRoundColumnExchangeRate = updateRoundColumnExchangeRate;
window.changeRoundColumnCurrencyType = changeRoundColumnCurrencyType;
window.changeRoundColumnLengthUnit = changeRoundColumnLengthUnit;
window.loadRoundColumnGradePreset = loadRoundColumnGradePreset;
window.calculateRoundColumn = calculateRoundColumn;
window.convertRoundColumnVolumeUnits = convertRoundColumnVolumeUnits;
window.convertRoundColumnWeightUnits = convertRoundColumnWeightUnits;
window.showRoundColumnHistory = showRoundColumnHistory;
window.loadRoundColumnHistoryItem = loadRoundColumnHistoryItem;
window.saveRoundColumnCalculation = saveRoundColumnCalculation;
window.generateRoundColumnPDF = generateRoundColumnPDF;
window.shareRoundColumnResults = shareRoundColumnResults;
window.changeRoundColumnLanguage = changeRoundColumnLanguage;
window.updateColumnInfo = updateColumnInfo;
