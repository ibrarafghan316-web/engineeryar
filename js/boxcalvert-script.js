// ========== متغیرهای سراسری ==========
let currentBoxCalvertCurrency = "AFN";
let boxCalvertExchangeRate = 85;
let boxCalvertChart = null;
let boxCalvertLastResults = null;

// چگالی مواد (kg/m³)
const boxCalvertDensities = {
  concrete: 2400,
  steel: 7850,
  water: 1000,
};

// نرخ‌های تبدیل حجم
const boxCalvertVolumeConversions = {
  m3: { factor: 1, name: { prs: "m³", pus: "m³", eng: "m³" } },
  ft3: { factor: 35.315, name: { prs: "ft³", pus: "ft³", eng: "ft³" } },
  yd3: { factor: 1.308, name: { prs: "yd³", pus: "yd³", eng: "yd³" } },
  brass: { factor: 0.1, name: { prs: "brass", pus: "brass", eng: "brass" } },
};

// نرخ‌های تبدیل وزن
const boxCalvertWeightConversions = {
  kg: { factor: 1, name: { prs: "kg", pus: "kg", eng: "kg" } },
  lb: { factor: 2.20462, name: { prs: "lb", pus: "lb", eng: "lb" } },
  tonne: { factor: 0.001, name: { prs: "تن", pus: "ټنه", eng: "tonne" } },
  usTon: {
    factor: 0.00110231,
    name: { prs: "تن امریکایی", pus: "امریکايي ټنه", eng: "US ton" },
  },
};

// ========== توابع کمکی ==========

// نمایش زمان فعلی
function updateBoxCalvertTime() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const ampm =
    hours >= 12
      ? currentBoxCalvertLanguage === "eng"
        ? "PM"
        : currentBoxCalvertLanguage === "pus"
          ? "غ.م"
          : "ب.ظ"
      : currentBoxCalvertLanguage === "eng"
        ? "AM"
        : currentBoxCalvertLanguage === "pus"
          ? "غ.و"
          : "ق.ظ";
  const hour12 = hours % 12 || 12;
  const timeString = `${hour12}:${minutes.toString().padStart(2, "0")} ${ampm}`;
  const timeElement = document.getElementById("currentTime");
  if (timeElement) timeElement.textContent = timeString;
}

// نمایش هشدار
function showBoxCalvertAlert(message, type = "info", duration = 3000) {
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
function formatBoxCalvertCurrency(amount) {
  if (amount === undefined || amount === null) return "-";
  if (currentBoxCalvertCurrency === "AFN") {
    return amount.toFixed(2) + " ؋";
  } else {
    return "$" + amount.toFixed(2);
  }
}

// ========== توابع اصلی ==========

// تغییر نوع واحد پول
function changeBoxCalvertCurrencyType(type) {
  currentBoxCalvertCurrency = type;

  // به‌روزرسانی نمادها
  document
    .querySelectorAll(".currency-symbol, .currency-unit")
    .forEach((el) => {
      el.textContent = currentBoxCalvertCurrency === "AFN" ? "؋" : "$";
    });

  if (boxCalvertLastResults) {
    calculateBoxCalvert();
  }

  // ذخیره در localStorage
  localStorage.setItem("preferredBoxCalvertCurrency", type);
}

// حالت تاریک
function toggleBoxCalvertDarkMode() {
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
  if (boxCalvertChart) {
    const textColor = document.body.classList.contains("dark-mode")
      ? "#fff"
      : "#333";
    boxCalvertChart.options.plugins.legend.labels.color = textColor;
    boxCalvertChart.options.plugins.title.color = textColor;
    boxCalvertChart.update();
  }
}

// تغییر نرخ ارز
function updateBoxCalvertExchangeRate() {
  const rateInput = document.getElementById("exchangeRate");
  if (rateInput) {
    boxCalvertExchangeRate = parseFloat(rateInput.value) || 85;
    if (boxCalvertLastResults) {
      calculateBoxCalvert();
    }
  }
}

// تغییر واحد طول
function changeBoxCalvertLengthUnit() {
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

// به‌روزرسانی ابعاد بر اساس نوع باکس
function updateBoxDimensions() {
  const boxType = document.getElementById("boxType").value;
  let cells = 1;

  if (boxType === "single") cells = 1;
  else if (boxType === "double") cells = 2;
  else if (boxType === "triple") cells = 3;

  document.getElementById("numberOfCells").value = cells;
}

// ========== تابع اصلی محاسبه ==========

function calculateBoxCalvert() {
  console.log("محاسبه باکس کالورت شروع شد...");

  // گرفتن مقادیر
  let clearSpan = parseFloat(document.getElementById("clearSpan")?.value) || 0;
  let clearHeight =
    parseFloat(document.getElementById("clearHeight")?.value) || 0;
  let boxLength = parseFloat(document.getElementById("boxLength")?.value) || 0;

  let topSlabThickness =
    parseFloat(document.getElementById("topSlabThickness")?.value) || 0;
  let bottomSlabThickness =
    parseFloat(document.getElementById("bottomSlabThickness")?.value) || 0;
  let wallThickness =
    parseFloat(document.getElementById("wallThickness")?.value) || 0;
  let concreteCoverRebar =
    parseFloat(document.getElementById("concreteCoverRebar")?.value) || 0;

  let mainBarDia =
    parseFloat(document.getElementById("mainBarDia")?.value) || 0;
  let distributionBarDia =
    parseFloat(document.getElementById("distributionBarDia")?.value) || 0;
  let barSpacing =
    parseFloat(document.getElementById("barSpacing")?.value) || 150;

  let slope = parseFloat(document.getElementById("slope")?.value) || 0;
  let manningN =
    parseFloat(document.getElementById("manningN")?.value) || 0.013;
  let flowRate = parseFloat(document.getElementById("flowRate")?.value) || 0;
  let flowVelocity =
    parseFloat(document.getElementById("flowVelocity")?.value) || 0;

  let excavationDepth =
    parseFloat(document.getElementById("excavationDepth")?.value) || 0;
  let excavationWidth =
    parseFloat(document.getElementById("excavationWidth")?.value) || 0;
  let fillHeight =
    parseFloat(document.getElementById("fillHeight")?.value) || 0;
  let concreteCover =
    parseFloat(document.getElementById("concreteCover")?.value) || 0;

  const boxType = document.getElementById("boxType")?.value || "single";
  const cells =
    parseFloat(document.getElementById("numberOfCells")?.value) || 1;

  const concreteRate =
    parseFloat(document.getElementById("concreteRate")?.value) || 0;
  const steelRate =
    parseFloat(document.getElementById("steelRate")?.value) || 0;
  const excavationRate =
    parseFloat(document.getElementById("excavationRate")?.value) || 0;
  const backfillRate =
    parseFloat(document.getElementById("backfillRate")?.value) || 0;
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

  clearSpan = clearSpan * lengthFactor;
  clearHeight = clearHeight * lengthFactor;
  boxLength = boxLength * lengthFactor;
  topSlabThickness = topSlabThickness * lengthFactor;
  bottomSlabThickness = bottomSlabThickness * lengthFactor;
  wallThickness = wallThickness * lengthFactor;
  concreteCoverRebar = concreteCoverRebar * lengthFactor;
  excavationDepth = excavationDepth * lengthFactor;
  excavationWidth = excavationWidth * lengthFactor;
  fillHeight = fillHeight * lengthFactor;
  concreteCover = concreteCover * lengthFactor;

  // تبدیل قطر سیخ به متر
  mainBarDia = mainBarDia / 1000;
  distributionBarDia = distributionBarDia / 1000;
  barSpacing = barSpacing / 1000;

  // اعتبارسنجی
  if (clearSpan <= 0 || clearHeight <= 0 || boxLength <= 0) {
    showBoxCalvertAlert(
      boxCalvertLanguages[currentBoxCalvertLanguage].error,
      "error",
    );
    return;
  }

  // محاسبه ابعاد خارجی
  const totalWidth = cells * clearSpan + (cells + 1) * wallThickness;
  const totalHeight = clearHeight + topSlabThickness + bottomSlabThickness;

  // محاسبه حجم کانکریت
  // حجم سقف
  const topSlabVolume = totalWidth * topSlabThickness * boxLength;

  // حجم کف
  const bottomSlabVolume = totalWidth * bottomSlabThickness * boxLength;

  // حجم دیوارهای جانبی
  const wallsVolume =
    2 * (clearHeight * wallThickness * boxLength) * cells +
    (cells - 1) * (clearHeight * wallThickness * boxLength);

  const concreteVolume = topSlabVolume + bottomSlabVolume + wallsVolume;

  // محاسبه مساحت سطح خارجی (برای قالب‌بندی)
  const surfaceArea =
    2 *
    (totalWidth * totalHeight +
      totalWidth * boxLength +
      totalHeight * boxLength);

  // محاسبه مساحت جریان
  const flowArea = cells * clearSpan * clearHeight;

  // محیط خیس شده (برای یک سلول)
  const wettedPerimeterPerCell = 2 * clearHeight + clearSpan;
  const wettedPerimeter = cells * wettedPerimeterPerCell;

  // شعاع هیدرولیکی
  const hydraulicRadius = flowArea / wettedPerimeter;

  // محاسبه ظرفیت جریان (فرمول مانینگ)
  const flowCapacity =
    (1 / manningN) *
    flowArea *
    Math.pow(hydraulicRadius, 2 / 3) *
    Math.sqrt(slope);

  // سرعت جریان
  let calculatedVelocity = 0;
  if (flowRate > 0) {
    calculatedVelocity = flowRate / flowArea;
  } else if (flowVelocity > 0) {
    calculatedVelocity = flowVelocity;
  } else {
    calculatedVelocity = flowCapacity / flowArea;
  }

  // زمان عبور آب از طول باکس
  const flowTime = boxLength / calculatedVelocity;

  // محاسبه حجم آب داخل باکس
  const waterVolume = flowArea * boxLength;
  const waterWeight = waterVolume * 1000; // چگالی آب 1000 kg/m³

  // محاسبه حجم خاکبرداری و خاکریزی
  const excavationVolume = excavationWidth * excavationDepth * boxLength;
  const backfillVolume = excavationVolume - concreteVolume * 0.9; // تقریبی

  // محاسبه وزن کانکریت
  const concreteWeight = concreteVolume * boxCalvertDensities.concrete;

  // محاسبه آرماتور (تقریبی - 1% حجم کانکریت)
  const steelVolume = concreteVolume * 0.01;
  const steelWeight = steelVolume * boxCalvertDensities.steel;

  // محاسبۀ دقیق‌تر آرماتور (بر اساس تعداد سیخها)
  // این یک محاسبۀ ساده است - در واقعیت پیچیده‌تر است
  const mainSteelWeight = steelWeight * 0.6; // 60% آرماتور اصلی
  const distributionSteelWeight = steelWeight * 0.4; // 40% آرماتور توزیع

  const totalSteelWeight = mainSteelWeight + distributionSteelWeight;
  const steelPercentage = (totalSteelWeight / concreteWeight) * 100;

  // وزن کل سازه
  const totalWeight = concreteWeight + totalSteelWeight;

  // محاسبه قیمت‌ها
  let concreteCost,
    steelCost,
    excavationCost,
    backfillCost,
    formworkCost,
    totalCost;

  if (currentBoxCalvertCurrency === "AFN") {
    concreteCost = concreteVolume * concreteRate;
    steelCost = totalSteelWeight * steelRate;
    excavationCost = excavationVolume * excavationRate;
    backfillCost = backfillVolume * backfillRate;
    formworkCost = surfaceArea * formworkRate;
  } else {
    concreteCost = (concreteVolume * concreteRate) / boxCalvertExchangeRate;
    steelCost = (totalSteelWeight * steelRate) / boxCalvertExchangeRate;
    excavationCost =
      (excavationVolume * excavationRate) / boxCalvertExchangeRate;
    backfillCost = (backfillVolume * backfillRate) / boxCalvertExchangeRate;
    formworkCost = (surfaceArea * formworkRate) / boxCalvertExchangeRate;
  }

  totalCost =
    concreteCost + steelCost + excavationCost + backfillCost + formworkCost;

  // ذخیره نتایج
  boxCalvertLastResults = {
    concreteVolume,
    topSlabVolume,
    bottomSlabVolume,
    wallsVolume,
    excavationVolume,
    backfillVolume,
    flowArea,
    wettedPerimeter,
    hydraulicRadius,
    surfaceArea,
    flowCapacity,
    flowVelocity: calculatedVelocity,
    flowTime,
    concreteWeight,
    reinforcementWeight: totalSteelWeight,
    totalWeight,
    waterWeight,
    mainSteelWeight,
    distributionSteelWeight,
    totalSteelWeight,
    steelPercentage,
    concreteCost,
    steelCost,
    excavationCost,
    backfillCost,
    formworkCost,
    totalCost,
    cells,
  };

  console.log("نتایج باکس کالورت:", boxCalvertLastResults);

  // به‌روزرسانی جداول
  updateBoxCalvertResultsTables(boxCalvertLastResults);

  // به‌روزرسانی نمودار
  setTimeout(
    () =>
      updateBoxCalvertChart(
        concreteCost,
        steelCost,
        formworkCost,
        excavationCost,
        backfillCost,
      ),
    100,
  );

  showBoxCalvertAlert(
    boxCalvertLanguages[currentBoxCalvertLanguage].success,
    "success",
  );
}

// ========== به‌روزرسانی جداول ==========

function updateBoxCalvertResultsTables(results) {
  if (!results) return;

  // جدول حجم
  document.getElementById("concreteVolume").textContent =
    results.concreteVolume.toFixed(3);
  document.getElementById("topSlabVolume").textContent =
    results.topSlabVolume.toFixed(3);
  document.getElementById("bottomSlabVolume").textContent =
    results.bottomSlabVolume.toFixed(3);
  document.getElementById("wallsVolume").textContent =
    results.wallsVolume.toFixed(3);
  document.getElementById("excavationVolume").textContent =
    results.excavationVolume.toFixed(3);
  document.getElementById("backfillVolume").textContent =
    results.backfillVolume.toFixed(3);

  // جدول مساحت و جریان
  document.getElementById("flowArea").textContent = results.flowArea.toFixed(3);
  document.getElementById("wettedPerimeter").textContent =
    results.wettedPerimeter.toFixed(3);
  document.getElementById("hydraulicRadius").textContent =
    results.hydraulicRadius.toFixed(3);
  document.getElementById("surfaceArea").textContent =
    results.surfaceArea.toFixed(2);
  document.getElementById("flowCapacity").textContent =
    results.flowCapacity.toFixed(3);
  document.getElementById("flowVelocityResult").textContent =
    results.flowVelocity.toFixed(2);
  document.getElementById("flowTime").textContent = results.flowTime.toFixed(1);

  // جدول وزن و آرماتور
  document.getElementById("concreteWeight").textContent =
    results.concreteWeight.toFixed(0);
  document.getElementById("reinforcementWeight").textContent =
    results.reinforcementWeight.toFixed(0);
  document.getElementById("totalWeight").textContent =
    results.totalWeight.toFixed(0);
  document.getElementById("waterWeight").textContent =
    results.waterWeight.toFixed(0);
  document.getElementById("mainSteelWeight").textContent =
    results.mainSteelWeight.toFixed(0);
  document.getElementById("distributionSteelWeight").textContent =
    results.distributionSteelWeight.toFixed(0);
  document.getElementById("totalSteelWeight").textContent =
    results.totalSteelWeight.toFixed(0);
  document.getElementById("steelPercentage").textContent =
    results.steelPercentage.toFixed(2);

  // جدول قیمت
  document.getElementById("concreteCost").textContent =
    formatBoxCalvertCurrency(results.concreteCost);
  document.getElementById("steelCost").textContent = formatBoxCalvertCurrency(
    results.steelCost,
  );
  document.getElementById("excavationCost").textContent =
    formatBoxCalvertCurrency(results.excavationCost);
  document.getElementById("backfillCost").textContent =
    formatBoxCalvertCurrency(results.backfillCost);
  document.getElementById("formworkCost").textContent =
    formatBoxCalvertCurrency(results.formworkCost);
  document.getElementById("totalCost").textContent = formatBoxCalvertCurrency(
    results.totalCost,
  );
}

// ========== نمودار ==========

function updateBoxCalvertChart(
  concreteCost,
  steelCost,
  formworkCost,
  excavationCost,
  backfillCost,
) {
  const canvas = document.getElementById("boxCalvertCostChart");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  if (boxCalvertChart) {
    boxCalvertChart.destroy();
  }

  // اگر همه صفر باشند
  let cCost = concreteCost,
    sCost = steelCost,
    fCost = formworkCost,
    eCost = excavationCost,
    bCost = backfillCost;
  if (
    concreteCost === 0 &&
    steelCost === 0 &&
    formworkCost === 0 &&
    excavationCost === 0 &&
    backfillCost === 0
  ) {
    cCost = 1;
    sCost = 1;
    fCost = 1;
    eCost = 1;
    bCost = 1;
  }

  const trans = boxCalvertLanguages[currentBoxCalvertLanguage];

  boxCalvertChart = new Chart(ctx, {
    type: "pie",
    data: {
      labels: [
        trans.concrete,
        trans.steel,
        trans.formwork,
        trans.excavation,
        trans.backfill,
      ],
      datasets: [
        {
          data: [cCost, sCost, fCost, eCost, bCost],
          backgroundColor: [
            "#2c3e50",
            "#3498db",
            "#e67e22",
            "#95a5a6",
            "#f1c40f",
          ],
          hoverBackgroundColor: [
            "#34495e",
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
              return `${label}: ${formatBoxCalvertCurrency(value)} (${percentage}%)`;
            },
          },
        },
      },
    },
  });
}

// ========== تبدیل واحدها ==========

let currentBoxCalvertVolumeUnit = "m3";
let currentBoxCalvertWeightUnit = "kg";

function convertBoxCalvertVolumeUnits() {
  if (!boxCalvertLastResults) {
    showBoxCalvertAlert(
      boxCalvertLanguages[currentBoxCalvertLanguage].warning,
      "warning",
    );
    return;
  }

  const units = ["m3", "ft3", "yd3", "brass"];
  const nextIndex =
    (units.indexOf(currentBoxCalvertVolumeUnit) + 1) % units.length;
  currentBoxCalvertVolumeUnit = units[nextIndex];

  const conv = boxCalvertVolumeConversions[currentBoxCalvertVolumeUnit];
  const unitName = conv.name[currentBoxCalvertLanguage];
  const factor = conv.factor;

  const message =
    `${boxCalvertLanguages[currentBoxCalvertLanguage].clickToConvertVolume}:\n\n` +
    `${boxCalvertLanguages[currentBoxCalvertLanguage].concreteVolume}: ${(boxCalvertLastResults.concreteVolume * factor).toFixed(3)} ${unitName}\n` +
    `${boxCalvertLanguages[currentBoxCalvertLanguage].excavationVolume}: ${(boxCalvertLastResults.excavationVolume * factor).toFixed(3)} ${unitName}\n` +
    `${boxCalvertLanguages[currentBoxCalvertLanguage].backfillVolume}: ${(boxCalvertLastResults.backfillVolume * factor).toFixed(3)} ${unitName}`;

  showBoxCalvertAlert(message, "info", 5000);
}

function convertBoxCalvertWeightUnits() {
  if (!boxCalvertLastResults) {
    showBoxCalvertAlert(
      boxCalvertLanguages[currentBoxCalvertLanguage].warning,
      "warning",
    );
    return;
  }

  const units = ["kg", "lb", "tonne", "usTon"];
  const nextIndex =
    (units.indexOf(currentBoxCalvertWeightUnit) + 1) % units.length;
  currentBoxCalvertWeightUnit = units[nextIndex];

  const conv = boxCalvertWeightConversions[currentBoxCalvertWeightUnit];
  const unitName = conv.name[currentBoxCalvertLanguage];
  const factor = conv.factor;

  const message =
    `${boxCalvertLanguages[currentBoxCalvertLanguage].clickToConvertWeight}:\n\n` +
    `${boxCalvertLanguages[currentBoxCalvertLanguage].concreteWeight}: ${(boxCalvertLastResults.concreteWeight * factor).toFixed(2)} ${unitName}\n` +
    `${boxCalvertLanguages[currentBoxCalvertLanguage].reinforcementWeight}: ${(boxCalvertLastResults.reinforcementWeight * factor).toFixed(2)} ${unitName}\n` +
    `${boxCalvertLanguages[currentBoxCalvertLanguage].totalWeight}: ${(boxCalvertLastResults.totalWeight * factor).toFixed(2)} ${unitName}`;

  showBoxCalvertAlert(message, "info", 5000);
}

// ========== تاریخچه ==========

function showBoxCalvertHistory() {
  const saved = JSON.parse(
    localStorage.getItem("boxCalvertCalculations") || "[]",
  );
  const modalBody = document.getElementById("boxCalvertHistoryModalBody");
  const modalTitle = document.getElementById("historyModalTitle");

  if (!modalBody) return;

  if (modalTitle) {
    modalTitle.textContent =
      boxCalvertLanguages[currentBoxCalvertLanguage].history;
  }

  if (saved.length === 0) {
    modalBody.innerHTML = `<p class="text-center text-muted my-3">${boxCalvertLanguages[currentBoxCalvertLanguage].noHistory}</p>`;
  } else {
    let html = "";
    saved
      .slice()
      .reverse()
      .forEach((calc, index) => {
        const actualIndex = saved.length - 1 - index;
        const date = calc.date || new Date().toLocaleString();
        html += `
                <div class="history-item" onclick="loadBoxCalvertHistoryItem(${actualIndex})">
                    <div>
                        <small class="text-muted">${date}</small>
                        <div><strong>${calc.results?.concreteVolume?.toFixed(2) || 0} m³</strong></div>
                        <div><small>Cells: ${calc.results?.cells || 1}</small></div>
                    </div>
                    <div class="text-left">
                        <span class="badge" style="background-color: #2c3e50;">${calc.currency || "AFN"}</span>
                        <div>${formatBoxCalvertCurrency(calc.results?.totalCost || 0)}</div>
                    </div>
                </div>
            `;
      });
    modalBody.innerHTML = html;
  }

  // نمایش مودال با Bootstrap
  try {
    const modal = new bootstrap.Modal(
      document.getElementById("boxCalvertHistoryModal"),
    );
    modal.show();
  } catch (e) {
    console.error("خطا در نمایش مودال:", e);
  }
}

function loadBoxCalvertHistoryItem(index) {
  const saved = JSON.parse(
    localStorage.getItem("boxCalvertCalculations") || "[]",
  );
  const calc = saved[index];

  if (!calc || !calc.results) return;

  // بستن مودال
  try {
    const modal = bootstrap.Modal.getInstance(
      document.getElementById("boxCalvertHistoryModal"),
    );
    if (modal) modal.hide();
  } catch (e) {
    console.error("خطا در بستن مودال:", e);
  }

  // تنظیم واحد پول
  if (calc.currency === "USD" && currentBoxCalvertCurrency === "AFN") {
    document.getElementById("boxCalvertCurrencySelect").value = "USD";
    changeBoxCalvertCurrencyType("USD");
  } else if (calc.currency === "AFN" && currentBoxCalvertCurrency === "USD") {
    document.getElementById("boxCalvertCurrencySelect").value = "AFN";
    changeBoxCalvertCurrencyType("AFN");
  }

  boxCalvertLastResults = calc.results;
  updateBoxCalvertResultsTables(boxCalvertLastResults);
  updateBoxCalvertChart(
    boxCalvertLastResults.concreteCost,
    boxCalvertLastResults.steelCost,
    boxCalvertLastResults.formworkCost,
    boxCalvertLastResults.excavationCost,
    boxCalvertLastResults.backfillCost,
  );

  showBoxCalvertAlert(
    boxCalvertLanguages[currentBoxCalvertLanguage].loaded,
    "success",
  );
}

function saveBoxCalvertCalculation() {
  if (!boxCalvertLastResults) {
    showBoxCalvertAlert(
      boxCalvertLanguages[currentBoxCalvertLanguage].warning,
      "warning",
    );
    return;
  }

  const saved = JSON.parse(
    localStorage.getItem("boxCalvertCalculations") || "[]",
  );
  const calculation = {
    date: new Date().toLocaleString(
      currentBoxCalvertLanguage === "eng" ? "en-US" : "fa-IR",
    ),
    results: { ...boxCalvertLastResults },
    currency: currentBoxCalvertCurrency,
  };

  saved.push(calculation);

  // محدود کردن به 30 مورد آخر
  if (saved.length > 30) {
    saved.splice(0, saved.length - 30);
  }

  localStorage.setItem("boxCalvertCalculations", JSON.stringify(saved));
  showBoxCalvertAlert(
    boxCalvertLanguages[currentBoxCalvertLanguage].saved,
    "success",
  );
}

// ========== PDF ==========

function generateBoxCalvertPDF() {
  if (!boxCalvertLastResults) {
    showBoxCalvertAlert(
      boxCalvertLanguages[currentBoxCalvertLanguage].warning,
      "warning",
    );
    return;
  }

  if (typeof html2pdf === "undefined") {
    showBoxCalvertAlert(
      boxCalvertLanguages[currentBoxCalvertLanguage].pdfError,
      "error",
    );
    return;
  }

  const element = document.getElementById("calculator-card");
  if (!element) return;

  const opt = {
    margin: [0.5, 0.5, 0.5, 0.5],
    filename: `boxcalvert_calculation_${new Date().getTime()}.pdf`,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, logging: false },
    jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
  };

  showBoxCalvertAlert(
    boxCalvertLanguages[currentBoxCalvertLanguage].loading,
    "info",
    2000,
  );

  try {
    html2pdf().set(opt).from(element).save();
  } catch (error) {
    console.error("خطا در ساخت PDF:", error);
    showBoxCalvertAlert(
      boxCalvertLanguages[currentBoxCalvertLanguage].pdfError,
      "error",
    );
  }
}

// ========== اشتراک‌گذاری ==========

function shareBoxCalvertResults() {
  if (!boxCalvertLastResults) {
    showBoxCalvertAlert(
      boxCalvertLanguages[currentBoxCalvertLanguage].warning,
      "warning",
    );
    return;
  }

  const trans = boxCalvertLanguages[currentBoxCalvertLanguage];

  const boxTypeMap = {
    single: trans.singleCell,
    double: trans.doubleCell,
    triple: trans.tripleCell,
  };

  const boxType = document.getElementById("boxType")?.value || "single";

  const text = `
📦 ${trans.appTitle} (${boxTypeMap[boxType]})
📅 ${new Date().toLocaleString()}
==================
📐 ${trans.concreteVolume}: ${boxCalvertLastResults.concreteVolume.toFixed(3)} m³
🌊 ${trans.flowCapacity}: ${boxCalvertLastResults.flowCapacity.toFixed(3)} m³/s
🚰 ${trans.flowVelocity}: ${boxCalvertLastResults.flowVelocity.toFixed(2)} m/s
🪨 ${trans.excavationVolume}: ${boxCalvertLastResults.excavationVolume.toFixed(3)} m³
🔄 ${trans.backfillVolume}: ${boxCalvertLastResults.backfillVolume.toFixed(3)} m³
⚙️ ${trans.reinforcementWeight}: ${boxCalvertLastResults.reinforcementWeight.toFixed(0)} kg
⚖️ ${trans.totalWeight}: ${boxCalvertLastResults.totalWeight.toFixed(0)} kg
==================
💰 ${trans.concreteCost}: ${formatBoxCalvertCurrency(boxCalvertLastResults.concreteCost)}
💰 ${trans.steelCost}: ${formatBoxCalvertCurrency(boxCalvertLastResults.steelCost)}
💰 ${trans.formworkCost}: ${formatBoxCalvertCurrency(boxCalvertLastResults.formworkCost)}
💰 ${trans.excavationCost}: ${formatBoxCalvertCurrency(boxCalvertLastResults.excavationCost)}
💰 ${trans.backfillCost}: ${formatBoxCalvertCurrency(boxCalvertLastResults.backfillCost)}
💵 ${trans.totalCost}: ${formatBoxCalvertCurrency(boxCalvertLastResults.totalCost)}
==================
📱 ${trans.appTitle}
    `;

  if (navigator.share) {
    navigator
      .share({
        title: trans.appTitle,
        text: text,
      })
      .catch(() => copyBoxCalvertToClipboard(text));
  } else {
    copyBoxCalvertToClipboard(text);
  }
}

function copyBoxCalvertToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        showBoxCalvertAlert(
          boxCalvertLanguages[currentBoxCalvertLanguage].copied,
          "success",
        );
      })
      .catch(() => {
        fallbackBoxCalvertCopy(text);
      });
  } else {
    fallbackBoxCalvertCopy(text);
  }
}

function fallbackBoxCalvertCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  try {
    document.execCommand("copy");
    showBoxCalvertAlert(
      boxCalvertLanguages[currentBoxCalvertLanguage].copied,
      "success",
    );
  } catch (err) {
    prompt(boxCalvertLanguages[currentBoxCalvertLanguage].info, text);
  }

  document.body.removeChild(textarea);
}

// ========== مقداردهی اولیه ==========

document.addEventListener("DOMContentLoaded", function () {
  console.log("صفحه باکس کالورت کاملاً بارگذاری شد");

  // شروع تایمر
  updateBoxCalvertTime();
  setInterval(updateBoxCalvertTime, 1000);

  // تنظیم رویدادها
  setupBoxCalvertEventListeners();

  // بارگذاری زبان ذخیره شده
  const savedLang = localStorage.getItem("preferredBoxCalvertLanguage");
  if (savedLang && boxCalvertLanguages[savedLang]) {
    document.getElementById("boxCalvertLanguageSelect").value = savedLang;
    changeBoxCalvertLanguage(savedLang);
  }

  // بارگذاری واحد پول ذخیره شده
  const savedCurrency = localStorage.getItem("preferredBoxCalvertCurrency");
  if (savedCurrency) {
    document.getElementById("boxCalvertCurrencySelect").value = savedCurrency;
    changeBoxCalvertCurrencyType(savedCurrency);
  }

  // تنظیم اولیه ابعاد
  updateBoxDimensions();

  // محاسبۀ اولیه
  setTimeout(() => {
    calculateBoxCalvert();

    // بارگذاری آخرین محاسبه
    try {
      const saved = JSON.parse(
        localStorage.getItem("boxCalvertCalculations") || "[]",
      );
      if (saved.length > 0) {
        const last = saved[saved.length - 1];
        if (
          last &&
          last.currency &&
          last.currency !== currentBoxCalvertCurrency
        ) {
          document.getElementById("boxCalvertCurrencySelect").value =
            last.currency;
          changeBoxCalvertCurrencyType(last.currency);
        }
      }
    } catch (e) {
      console.error("خطا در بارگذاری تاریخچه:", e);
    }
  }, 200);
});

function setupBoxCalvertEventListeners() {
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
        calculateBoxCalvert();
      }
    });
  });

  // ذخیره انتخاب واحد پول
  const currencySelect = document.getElementById("boxCalvertCurrencySelect");
  if (currencySelect) {
    currencySelect.addEventListener("change", function () {
      localStorage.setItem("preferredBoxCalvertCurrency", this.value);
    });
  }

  // تغییر ابعاد با تغییر نوع باکس
  const boxTypeSelect = document.getElementById("boxType");
  if (boxTypeSelect) {
    boxTypeSelect.addEventListener("change", updateBoxDimensions);
  }
}

// ========== توابع سراسری برای فراخوانی از HTML ==========
window.toggleBoxCalvertDarkMode = toggleBoxCalvertDarkMode;
window.updateBoxCalvertExchangeRate = updateBoxCalvertExchangeRate;
window.changeBoxCalvertCurrencyType = changeBoxCalvertCurrencyType;
window.changeBoxCalvertLengthUnit = changeBoxCalvertLengthUnit;
window.updateBoxDimensions = updateBoxDimensions;
window.calculateBoxCalvert = calculateBoxCalvert;
window.convertBoxCalvertVolumeUnits = convertBoxCalvertVolumeUnits;
window.convertBoxCalvertWeightUnits = convertBoxCalvertWeightUnits;
window.showBoxCalvertHistory = showBoxCalvertHistory;
window.loadBoxCalvertHistoryItem = loadBoxCalvertHistoryItem;
window.saveBoxCalvertCalculation = saveBoxCalvertCalculation;
window.generateBoxCalvertPDF = generateBoxCalvertPDF;
window.shareBoxCalvertResults = shareBoxCalvertResults;
window.changeBoxCalvertLanguage = changeBoxCalvertLanguage;
