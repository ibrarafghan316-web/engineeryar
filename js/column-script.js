// ========== متغیرهای سراسری ==========
let currentColumnCurrency = "AFN";
let columnExchangeRate = 85;
let columnChart = null;
let columnLastResults = null;
let currentColumnType = "square";

// پریست‌هایگرید کانکریت
const columnGradePresets = {
  m15: { cement: 1, sand: 2, aggregate: 4, name: "M15" },
  m20: { cement: 1, sand: 1.5, aggregate: 3, name: "M20" },
  m25: { cement: 1, sand: 1, aggregate: 2, name: "M25" },
  m30: { cement: 1, sand: 0.75, aggregate: 1.5, name: "M30" },
};

// نرخ‌های تبدیل حجم
const columnVolumeConversions = {
  m3: { factor: 1, name: { prs: "m³", pus: "m³", eng: "m³" } },
  ft3: { factor: 35.315, name: { prs: "ft³", pus: "ft³", eng: "ft³" } },
  yd3: { factor: 1.308, name: { prs: "yd³", pus: "yd³", eng: "yd³" } },
  brass: { factor: 0.1, name: { prs: "brass", pus: "brass", eng: "brass" } },
};

// نرخ‌های تبدیل وزن
const columnWeightConversions = {
  kg: { factor: 1, name: { prs: "kg", pus: "kg", eng: "kg" } },
  lb: { factor: 2.20462, name: { prs: "lb", pus: "lb", eng: "lb" } },
  tonne: { factor: 0.001, name: { prs: "تن", pus: "ټنه", eng: "tonne" } },
  usTon: {
    factor: 0.00110231,
    name: { prs: "تن امریکایی", pus: "امریکايي ټنه", eng: "US ton" },
  },
};

// چگالی مواد (kg/m³)
const columnDensities = {
  cement: 1440,
  sand: 1600,
  aggregate: 1550,
  concrete: 2400,
  steel: 7850,
  admixture: 1100,
};

// ========== توابع کمکی ==========

// نمایش زمان فعلی
function updateColumnTime() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const ampm =
    hours >= 12
      ? currentColumnLanguage === "eng"
        ? "PM"
        : currentColumnLanguage === "pus"
          ? "غ.م"
          : "ب.ظ"
      : currentColumnLanguage === "eng"
        ? "AM"
        : currentColumnLanguage === "pus"
          ? "غ.و"
          : "ق.ظ";
  const hour12 = hours % 12 || 12;
  const timeString = `${hour12}:${minutes.toString().padStart(2, "0")} ${ampm}`;
  const timeElement = document.getElementById("currentTime");
  if (timeElement) timeElement.textContent = timeString;
}

// نمایش هشدار
function showColumnAlert(message, type = "info", duration = 3000) {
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
function formatColumnCurrency(amount) {
  if (amount === undefined || amount === null) return "-";
  if (currentColumnCurrency === "AFN") {
    return amount.toFixed(2) + " ؋";
  } else {
    return "$" + amount.toFixed(2);
  }
}

// ========== توابع اصلی ==========

// تغییر نوع واحد پول
function changeColumnCurrencyType(type) {
  currentColumnCurrency = type;

  // به‌روزرسانی نمادها
  document
    .querySelectorAll(".currency-symbol, .currency-unit")
    .forEach((el) => {
      el.textContent = currentColumnCurrency === "AFN" ? "؋" : "$";
    });

  if (columnLastResults) {
    calculateColumn();
  }

  // ذخیره در localStorage
  localStorage.setItem("preferredColumnCurrency", type);
}

// حالت تاریک
function toggleColumnDarkMode() {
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
  if (columnChart) {
    const textColor = document.body.classList.contains("dark-mode")
      ? "#fff"
      : "#333";
    columnChart.options.plugins.legend.labels.color = textColor;
    columnChart.options.plugins.title.color = textColor;
    columnChart.update();
  }
}

// تغییر نرخ ارز
function updateColumnExchangeRate() {
  const rateInput = document.getElementById("exchangeRate");
  if (rateInput) {
    columnExchangeRate = parseFloat(rateInput.value) || 85;
    if (columnLastResults) {
      calculateColumn();
    }
  }
}

// تغییر واحد طول
function changeColumnLengthUnit() {
  const unit = document.getElementById("lengthUnit");
  if (!unit) return;

  const unitValue = unit.value;
  const unitElements = document.querySelectorAll(".unit-length");

  // تغییر متن واحد
  let unitText = "m";
  if (unitValue === "cm") unitText = "cm";
  else if (unitValue === "ft") unitText = "ft";

  unitElements.forEach((el) => (el.textContent = unitText));
}

// تغییر نوع ستون
function changeColumnType() {
  const type = document.getElementById("columnType").value;
  currentColumnType = type;

  const sideBContainer = document.getElementById("sideBContainer");
  const sideALabel = document.getElementById("sideALabel");
  const sideBLabel = document.getElementById("sideBLabel");

  if (type === "square") {
    sideBContainer.style.display = "block";
    sideALabel.textContent = columnLanguages[currentColumnLanguage].sideA;
    sideBLabel.textContent = columnLanguages[currentColumnLanguage].sideB;
    document.getElementById("columnSideB").value =
      document.getElementById("columnSideA").value;
    document.getElementById("columnSideB").disabled = true;
  } else if (type === "rectangular") {
    sideBContainer.style.display = "block";
    sideALabel.textContent = columnLanguages[currentColumnLanguage].sideA;
    sideBLabel.textContent = columnLanguages[currentColumnLanguage].sideB;
    document.getElementById("columnSideB").disabled = false;
  } else if (type === "circular") {
    sideBContainer.style.display = "none";
    sideALabel.textContent =
      columnLanguages[currentColumnLanguage].sideA + " (قطر)";
  }
}

// بارگذاری پریستگرید
function loadColumnGradePreset() {
  const grade = document.getElementById("concreteGrade").value;

  if (grade === "custom") return;

  const preset = columnGradePresets[grade];
  if (!preset) return;

  document.getElementById("cementRatio").value = preset.cement;
  document.getElementById("sandRatio").value = preset.sand;
  document.getElementById("aggregateRatio").value = preset.aggregate;

  showColumnAlert(columnLanguages[currentColumnLanguage].success, "success");
}

// ========== تابع اصلی محاسبه ==========

function calculateColumn() {
  console.log("محاسبه ستون شروع شد...");

  // گرفتن مقادیر
  let columnSideA =
    parseFloat(document.getElementById("columnSideA")?.value) || 0;
  let columnSideB =
    parseFloat(document.getElementById("columnSideB")?.value) || 0;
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
    columnSideA = columnSideA / 100;
    columnSideB = columnSideB / 100;
    columnHeight = columnHeight / 100;
  } else if (unit === "ft") {
    columnSideA = columnSideA / 3.28084;
    columnSideB = columnSideB / 3.28084;
    columnHeight = columnHeight / 3.28084;
  }

  // اعتبارسنجی
  if (columnHeight <= 0) {
    showColumnAlert(columnLanguages[currentColumnLanguage].error, "error");
    return;
  }

  if (cementRatio <= 0 || sandRatio <= 0 || aggregateRatio <= 0) {
    showColumnAlert(columnLanguages[currentColumnLanguage].error, "error");
    return;
  }

  // محاسبه مساحت مقطع و حجم بر اساس نوع ستون
  let crossSectionArea = 0;
  let columnVolume = 0;
  let perimeter = 0;

  if (currentColumnType === "square") {
    if (columnSideA <= 0) {
      showColumnAlert(columnLanguages[currentColumnLanguage].error, "error");
      return;
    }
    crossSectionArea = columnSideA * columnSideA;
    perimeter = 4 * columnSideA;
  } else if (currentColumnType === "rectangular") {
    if (columnSideA <= 0 || columnSideB <= 0) {
      showColumnAlert(columnLanguages[currentColumnLanguage].error, "error");
      return;
    }
    crossSectionArea = columnSideA * columnSideB;
    perimeter = 2 * (columnSideA + columnSideB);
  } else if (currentColumnType === "circular") {
    if (columnSideA <= 0) {
      showColumnAlert(columnLanguages[currentColumnLanguage].error, "error");
      return;
    }
    const radius = columnSideA / 2;
    crossSectionArea = Math.PI * radius * radius;
    perimeter = Math.PI * columnSideA;
  }

  columnVolume = crossSectionArea * columnHeight * quantity;

  // حجم خشک
  const dryVolume = columnVolume * dryVolumeFactor;

  // مجموع نسبت‌ها
  const totalRatio = cementRatio + sandRatio + aggregateRatio;

  // حجم مواد
  const cementVolume = (cementRatio / totalRatio) * dryVolume;
  const sandVolume = (sandRatio / totalRatio) * dryVolume;
  const aggregateVolume = (aggregateRatio / totalRatio) * dryVolume;

  // وزن مواد
  const cementWeight = cementVolume * columnDensities.cement;
  const sandWeight = sandVolume * columnDensities.sand;
  const aggregateWeight = aggregateVolume * columnDensities.aggregate;
  const concreteWeight = columnVolume * columnDensities.concrete;

  // تعداد بوری‌های سیمنت
  const cementBags = cementWeight / cementBagWeight;

  // مقدار آب
  const waterVolume = (cementWeight * waterCementRatio) / 1000; // تبدیل به m³
  const waterWeight = waterVolume * 1000; // kg

  // مقدارadmixture
  const admixtureWeight = (cementWeight * admixturePercent) / 100;
  const admixtureVolume = admixtureWeight / columnDensities.admixture;

  // مقدار فولاد (1% تقریبی)
  const steelWeight = concreteWeight * 0.01;
  const steelVolume = steelWeight / columnDensities.steel;

  // فارم ورک
  const formworkArea = perimeter * columnHeight * quantity;

  // محاسبه قیمت‌ها
  let cementCost,
    sandCost,
    aggregateCost,
    concreteCost,
    steelCost,
    formworkCost,
    totalCost;

  if (currentColumnCurrency === "AFN") {
    cementCost = cementBags * cementBagRate;
    sandCost = sandVolume * sandRate;
    aggregateCost = aggregateVolume * aggregateRate;
    concreteCost = columnVolume * concreteRate;
    steelCost = steelWeight * steelRate;
    formworkCost = formworkArea * formworkRate;
  } else {
    cementCost = (cementBags * cementBagRate) / columnExchangeRate;
    sandCost = (sandVolume * sandRate) / columnExchangeRate;
    aggregateCost = (aggregateVolume * aggregateRate) / columnExchangeRate;
    concreteCost = (columnVolume * concreteRate) / columnExchangeRate;
    steelCost = (steelWeight * steelRate) / columnExchangeRate;
    formworkCost = (formworkArea * formworkRate) / columnExchangeRate;
  }

  const materialsCost =
    cementCost + sandCost + aggregateCost + steelCost + formworkCost;
  const perM3Cost = columnVolume > 0 ? materialsCost / columnVolume : 0;
  totalCost = materialsCost;

  // ذخیره نتایج
  columnLastResults = {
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
  };

  console.log("نتایج ستون:", columnLastResults);

  // به‌روزرسانی جداول
  updateColumnResultsTables(columnLastResults);

  // به‌روزرسانی نمودار
  setTimeout(
    () =>
      updateColumnChart(
        cementCost,
        sandCost,
        aggregateCost,
        steelCost,
        formworkCost,
      ),
    100,
  );

  showColumnAlert(columnLanguages[currentColumnLanguage].success, "success");
}

// ========== به‌روزرسانی جداول ==========

function updateColumnResultsTables(results) {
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
  document.getElementById("concreteCost").textContent = formatColumnCurrency(
    results.concreteCost,
  );
  document.getElementById("cementCost").textContent = formatColumnCurrency(
    results.cementCost,
  );
  document.getElementById("sandCost").textContent = formatColumnCurrency(
    results.sandCost,
  );
  document.getElementById("aggregateCost").textContent = formatColumnCurrency(
    results.aggregateCost,
  );
  document.getElementById("steelCost").textContent = formatColumnCurrency(
    results.steelCost,
  );
  document.getElementById("formworkCost").textContent = formatColumnCurrency(
    results.formworkCost,
  );
  document.getElementById("perM3Cost").textContent = formatColumnCurrency(
    results.perM3Cost,
  );
  document.getElementById("totalCost").textContent = formatColumnCurrency(
    results.totalCost,
  );
}

// ========== نمودار ==========

function updateColumnChart(
  cementCost,
  sandCost,
  aggregateCost,
  steelCost,
  formworkCost,
) {
  const canvas = document.getElementById("columnCostChart");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  if (columnChart) {
    columnChart.destroy();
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

  const trans = columnLanguages[currentColumnLanguage];

  columnChart = new Chart(ctx, {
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
            "#dc3545",
            "#ffc107",
            "#28a745",
            "#17a2b8",
            "#6c757d",
          ],
          hoverBackgroundColor: [
            "#e4606d",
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
              return `${label}: ${formatColumnCurrency(value)} (${percentage}%)`;
            },
          },
        },
      },
    },
  });
}

// ========== تبدیل واحدها ==========

let currentColumnVolumeUnit = "m3";
let currentColumnWeightUnit = "kg";

function convertColumnVolumeUnits() {
  if (!columnLastResults) {
    showColumnAlert(columnLanguages[currentColumnLanguage].warning, "warning");
    return;
  }

  const units = ["m3", "ft3", "yd3", "brass"];
  const nextIndex = (units.indexOf(currentColumnVolumeUnit) + 1) % units.length;
  currentColumnVolumeUnit = units[nextIndex];

  const conv = columnVolumeConversions[currentColumnVolumeUnit];
  const unitName = conv.name[currentColumnLanguage];
  const factor = conv.factor;

  const message =
    `${columnLanguages[currentColumnLanguage].clickToConvertVolume}:\n\n` +
    `${columnLanguages[currentColumnLanguage].volume}: ${(columnLastResults.columnVolume * factor).toFixed(3)} ${unitName}\n` +
    `${columnLanguages[currentColumnLanguage].dryVolume}: ${(columnLastResults.dryVolume * factor).toFixed(3)} ${unitName}\n` +
    `${columnLanguages[currentColumnLanguage].cementVolume}: ${(columnLastResults.cementVolume * factor).toFixed(3)} ${unitName}\n` +
    `${columnLanguages[currentColumnLanguage].sandVolume}: ${(columnLastResults.sandVolume * factor).toFixed(3)} ${unitName}\n` +
    `${columnLanguages[currentColumnLanguage].aggregateVolume}: ${(columnLastResults.aggregateVolume * factor).toFixed(3)} ${unitName}`;

  showColumnAlert(message, "info", 5000);
}

function convertColumnWeightUnits() {
  if (!columnLastResults) {
    showColumnAlert(columnLanguages[currentColumnLanguage].warning, "warning");
    return;
  }

  const units = ["kg", "lb", "tonne", "usTon"];
  const nextIndex = (units.indexOf(currentColumnWeightUnit) + 1) % units.length;
  currentColumnWeightUnit = units[nextIndex];

  const conv = columnWeightConversions[currentColumnWeightUnit];
  const unitName = conv.name[currentColumnLanguage];
  const factor = conv.factor;

  const message =
    `${columnLanguages[currentColumnLanguage].clickToConvertWeight}:\n\n` +
    `${columnLanguages[currentColumnLanguage].concreteWeight}: ${(columnLastResults.concreteWeight * factor).toFixed(2)} ${unitName}\n` +
    `${columnLanguages[currentColumnLanguage].cementWeight}: ${(columnLastResults.cementWeight * factor).toFixed(2)} ${unitName}\n` +
    `${columnLanguages[currentColumnLanguage].sandWeight}: ${(columnLastResults.sandWeight * factor).toFixed(2)} ${unitName}\n` +
    `${columnLanguages[currentColumnLanguage].aggregateWeight}: ${(columnLastResults.aggregateWeight * factor).toFixed(2)} ${unitName}\n` +
    `${columnLanguages[currentColumnLanguage].steelWeight}: ${(columnLastResults.steelWeight * factor).toFixed(2)} ${unitName}`;

  showColumnAlert(message, "info", 5000);
}
// ========== تاریخچه ==========

function showColumnHistory() {
  const saved = JSON.parse(localStorage.getItem("columnCalculations") || "[]");
  const modalBody = document.getElementById("columnHistoryModalBody");
  const modalTitle = document.getElementById("historyModalTitle");

  if (!modalBody) return;

  if (modalTitle) {
    modalTitle.textContent = columnLanguages[currentColumnLanguage].history;
  }

  if (saved.length === 0) {
    modalBody.innerHTML = `<p class="text-center text-muted my-3">${columnLanguages[currentColumnLanguage].noHistory}</p>`;
  } else {
    let html = "";
    saved
      .slice()
      .reverse()
      .forEach((calc, index) => {
        const actualIndex = saved.length - 1 - index;
        const date = calc.date || new Date().toLocaleString();
        html += `
                <div class="history-item" onclick="loadColumnHistoryItem(${actualIndex})">
                    <div>
                        <small class="text-muted">${date}</small>
                        <div><strong>${calc.results?.columnVolume?.toFixed(2) || 0} m³</strong></div>
                    </div>
                    <div class="text-left">
                        <span class="badge bg-danger">${calc.currency || "AFN"}</span>
                        <div>${formatColumnCurrency(calc.results?.totalCost || 0)}</div>
                    </div>
                </div>
            `;
      });
    modalBody.innerHTML = html;
  }

  // نمایش مودال با Bootstrap
  try {
    const modal = new bootstrap.Modal(
      document.getElementById("columnHistoryModal"),
    );
    modal.show();
  } catch (e) {
    console.error("خطا در نمایش مودال:", e);
  }
}

function loadColumnHistoryItem(index) {
  const saved = JSON.parse(localStorage.getItem("columnCalculations") || "[]");
  const calc = saved[index];

  if (!calc || !calc.results) return;

  // بستن مودال
  try {
    const modal = bootstrap.Modal.getInstance(
      document.getElementById("columnHistoryModal"),
    );
    if (modal) modal.hide();
  } catch (e) {
    console.error("خطا در بستن مودال:", e);
  }

  // تنظیم واحد پول
  if (calc.currency === "USD" && currentColumnCurrency === "AFN") {
    document.getElementById("columnCurrencySelect").value = "USD";
    changeColumnCurrencyType("USD");
  } else if (calc.currency === "AFN" && currentColumnCurrency === "USD") {
    document.getElementById("columnCurrencySelect").value = "AFN";
    changeColumnCurrencyType("AFN");
  }

  columnLastResults = calc.results;
  updateColumnResultsTables(columnLastResults);
  updateColumnChart(
    columnLastResults.cementCost,
    columnLastResults.sandCost,
    columnLastResults.aggregateCost,
    columnLastResults.steelCost,
    columnLastResults.formworkCost,
  );

  showColumnAlert(columnLanguages[currentColumnLanguage].loaded, "success");
}

function saveColumnCalculation() {
  if (!columnLastResults) {
    showColumnAlert(columnLanguages[currentColumnLanguage].warning, "warning");
    return;
  }

  const saved = JSON.parse(localStorage.getItem("columnCalculations") || "[]");
  const calculation = {
    date: new Date().toLocaleString(
      currentColumnLanguage === "eng" ? "en-US" : "fa-IR",
    ),
    results: { ...columnLastResults },
    currency: currentColumnCurrency,
  };

  saved.push(calculation);

  // محدود کردن به 30 مورد آخر
  if (saved.length > 30) {
    saved.splice(0, saved.length - 30);
  }

  localStorage.setItem("columnCalculations", JSON.stringify(saved));
  showColumnAlert(columnLanguages[currentColumnLanguage].saved, "success");
}

// ========== PDF ==========

function generateColumnPDF() {
  if (!columnLastResults) {
    showColumnAlert(columnLanguages[currentColumnLanguage].warning, "warning");
    return;
  }

  if (typeof html2pdf === "undefined") {
    showColumnAlert(columnLanguages[currentColumnLanguage].pdfError, "error");
    return;
  }

  const element = document.getElementById("calculator-card");
  if (!element) return;

  const opt = {
    margin: [0.5, 0.5, 0.5, 0.5],
    filename: `column_calculation_${new Date().getTime()}.pdf`,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, logging: false },
    jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
  };

  showColumnAlert(columnLanguages[currentColumnLanguage].loading, "info", 2000);

  try {
    html2pdf().set(opt).from(element).save();
  } catch (error) {
    console.error("خطا در ساخت PDF:", error);
    showColumnAlert(columnLanguages[currentColumnLanguage].pdfError, "error");
  }
}

// ========== اشتراک‌گذاری ==========

function shareColumnResults() {
  if (!columnLastResults) {
    showColumnAlert(columnLanguages[currentColumnLanguage].warning, "warning");
    return;
  }

  const trans = columnLanguages[currentColumnLanguage];

  const columnTypeText =
    currentColumnType === "square"
      ? trans.squareColumn
      : currentColumnType === "rectangular"
        ? trans.rectangularColumn
        : trans.circularColumn;

  const text = `
🏗️ ${trans.appTitle} (${columnTypeText})
📅 ${new Date().toLocaleString()}
==================
📐 ${trans.volume}: ${columnLastResults.columnVolume.toFixed(3)} m³
🏭 ${trans.cementBags}: ${columnLastResults.cementBags.toFixed(1)} ${trans.bags}
🪨 ${trans.sandVolume}: ${columnLastResults.sandVolume.toFixed(3)} m³
🪨 ${trans.aggregateVolume}: ${columnLastResults.aggregateVolume.toFixed(3)} m³
⚙️ ${trans.steelWeight}: ${columnLastResults.steelWeight.toFixed(0)} kg
⚖️ ${trans.concreteWeight}: ${columnLastResults.concreteWeight.toFixed(0)} kg
📏 ${trans.formwork}: ${columnLastResults.formworkArea.toFixed(2)} m²
==================
💰 ${trans.cementCost}: ${formatColumnCurrency(columnLastResults.cementCost)}
💰 ${trans.sandCost}: ${formatColumnCurrency(columnLastResults.sandCost)}
💰 ${trans.aggregateCost}: ${formatColumnCurrency(columnLastResults.aggregateCost)}
💰 ${trans.steelCost}: ${formatColumnCurrency(columnLastResults.steelCost)}
💰 ${trans.formworkCost}: ${formatColumnCurrency(columnLastResults.formworkCost)}
💵 ${trans.totalCost}: ${formatColumnCurrency(columnLastResults.totalCost)}
💵 ${trans.perCubicMeterCost}: ${formatColumnCurrency(columnLastResults.perM3Cost)}
==================
📱 ${trans.appTitle}
    `;

  if (navigator.share) {
    navigator
      .share({
        title: trans.appTitle,
        text: text,
      })
      .catch(() => copyColumnToClipboard(text));
  } else {
    copyColumnToClipboard(text);
  }
}

function copyColumnToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        showColumnAlert(
          columnLanguages[currentColumnLanguage].copied,
          "success",
        );
      })
      .catch(() => {
        fallbackColumnCopy(text);
      });
  } else {
    fallbackColumnCopy(text);
  }
}

function fallbackColumnCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  try {
    document.execCommand("copy");
    showColumnAlert(columnLanguages[currentColumnLanguage].copied, "success");
  } catch (err) {
    prompt(columnLanguages[currentColumnLanguage].info, text);
  }

  document.body.removeChild(textarea);
}

// ========== مقداردهی اولیه ==========

document.addEventListener("DOMContentLoaded", function () {
  console.log("صفحه ستون کاملاً بارگذاری شد");

  // شروع تایمر
  updateColumnTime();
  setInterval(updateColumnTime, 1000);

  // تنظیم رویدادها
  setupColumnEventListeners();

  // بارگذاری زبان ذخیره شده
  const savedLang = localStorage.getItem("preferredColumnLanguage");
  if (savedLang && columnLanguages[savedLang]) {
    document.getElementById("columnLanguageSelect").value = savedLang;
    changeColumnLanguage(savedLang);
  }

  // بارگذاری واحد پول ذخیره شده
  const savedCurrency = localStorage.getItem("preferredColumnCurrency");
  if (savedCurrency) {
    document.getElementById("columnCurrencySelect").value = savedCurrency;
    changeColumnCurrencyType(savedCurrency);
  }

  // تنظیم نوع ستون
  changeColumnType();

  // محاسبۀ اولیه
  setTimeout(() => {
    calculateColumn();

    // بارگذاری آخرین محاسبه
    try {
      const saved = JSON.parse(
        localStorage.getItem("columnCalculations") || "[]",
      );
      if (saved.length > 0) {
        const last = saved[saved.length - 1];
        if (last && last.currency && last.currency !== currentColumnCurrency) {
          document.getElementById("columnCurrencySelect").value = last.currency;
          changeColumnCurrencyType(last.currency);
        }
      }
    } catch (e) {
      console.error("خطا در بارگذاری تاریخچه:", e);
    }
  }, 200);
});

function setupColumnEventListeners() {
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
        calculateColumn();
      }
    });
  });

  // همگام‌سازی اضلاع در ستون مربعی
  document
    .getElementById("columnSideA")
    ?.addEventListener("input", function () {
      if (currentColumnType === "square") {
        document.getElementById("columnSideB").value = this.value;
      }
    });

  // ذخیره انتخاب واحد پول
  const currencySelect = document.getElementById("columnCurrencySelect");
  if (currencySelect) {
    currencySelect.addEventListener("change", function () {
      localStorage.setItem("preferredColumnCurrency", this.value);
    });
  }
}

// ========== توابع سراسری برای فراخوانی از HTML ==========
window.toggleColumnDarkMode = toggleColumnDarkMode;
window.updateColumnExchangeRate = updateColumnExchangeRate;
window.changeColumnCurrencyType = changeColumnCurrencyType;
window.changeColumnLengthUnit = changeColumnLengthUnit;
window.changeColumnType = changeColumnType;
window.loadColumnGradePreset = loadColumnGradePreset;
window.calculateColumn = calculateColumn;
window.convertColumnVolumeUnits = convertColumnVolumeUnits;
window.convertColumnWeightUnits = convertColumnWeightUnits;
window.showColumnHistory = showColumnHistory;
window.loadColumnHistoryItem = loadColumnHistoryItem;
window.saveColumnCalculation = saveColumnCalculation;
window.generateColumnPDF = generateColumnPDF;
window.shareColumnResults = shareColumnResults;
window.changeColumnLanguage = changeColumnLanguage;
