// ========== متغیرهای سراسری ==========
let currentPipeCalvertCurrency = "AFN";
let pipeCalvertExchangeRate = 85;
let pipeCalvertChart = null;
let pipeCalvertLastResults = null;
let currentCalvertType = "circular";

// چگالی مواد (kg/m³)
const pipeCalvertDensities = {
  concrete: 2400,
  steel: 7850,
  pvc: 1400,
  hdpe: 950,
  water: 1000,
};

// ضریب مانینگ برای انواع پایپ
const manningCoefficients = {
  concrete: 0.013,
  steel: 0.012,
  pvc: 0.009,
  hdpe: 0.009,
  corrugated: 0.024,
};

// نرخ‌های تبدیل حجم
const pipeCalvertVolumeConversions = {
  m3: { factor: 1, name: { prs: "m³", pus: "m³", eng: "m³" } },
  ft3: { factor: 35.315, name: { prs: "ft³", pus: "ft³", eng: "ft³" } },
  yd3: { factor: 1.308, name: { prs: "yd³", pus: "yd³", eng: "yd³" } },
  brass: { factor: 0.1, name: { prs: "brass", pus: "brass", eng: "brass" } },
};

// نرخ‌های تبدیل وزن
const pipeCalvertWeightConversions = {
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
function updatePipeCalvertTime() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const ampm =
    hours >= 12
      ? currentPipeCalvertLanguage === "eng"
        ? "PM"
        : currentPipeCalvertLanguage === "pus"
          ? "غ.م"
          : "ب.ظ"
      : currentPipeCalvertLanguage === "eng"
        ? "AM"
        : currentPipeCalvertLanguage === "pus"
          ? "غ.و"
          : "ق.ظ";
  const hour12 = hours % 12 || 12;
  const timeString = `${hour12}:${minutes.toString().padStart(2, "0")} ${ampm}`;
  const timeElement = document.getElementById("currentTime");
  if (timeElement) timeElement.textContent = timeString;
}

// نمایش هشدار
function showPipeCalvertAlert(message, type = "info", duration = 3000) {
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
function formatPipeCalvertCurrency(amount) {
  if (amount === undefined || amount === null) return "-";
  if (currentPipeCalvertCurrency === "AFN") {
    return amount.toFixed(2) + " ؋";
  } else {
    return "$" + amount.toFixed(2);
  }
}

// ========== توابع اصلی ==========

// تغییر نوع واحد پول
function changePipeCalvertCurrencyType(type) {
  currentPipeCalvertCurrency = type;

  // به‌روزرسانی نمادها
  document
    .querySelectorAll(".currency-symbol, .currency-unit")
    .forEach((el) => {
      el.textContent = currentPipeCalvertCurrency === "AFN" ? "؋" : "$";
    });

  if (pipeCalvertLastResults) {
    calculatePipeCalvert();
  }

  // ذخیره در localStorage
  localStorage.setItem("preferredPipeCalvertCurrency", type);
}

// حالت تاریک
function togglePipeCalvertDarkMode() {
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
  if (pipeCalvertChart) {
    const textColor = document.body.classList.contains("dark-mode")
      ? "#fff"
      : "#333";
    pipeCalvertChart.options.plugins.legend.labels.color = textColor;
    pipeCalvertChart.options.plugins.title.color = textColor;
    pipeCalvertChart.update();
  }
}

// تغییر نرخ ارز
function updatePipeCalvertExchangeRate() {
  const rateInput = document.getElementById("exchangeRate");
  if (rateInput) {
    pipeCalvertExchangeRate = parseFloat(rateInput.value) || 85;
    if (pipeCalvertLastResults) {
      calculatePipeCalvert();
    }
  }
}

// تغییر واحد طول
function changePipeCalvertLengthUnit() {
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

// تغییر نوع کالورت
function changeCalvertType() {
  const type = document.getElementById("calvertType").value;
  currentCalvertType = type;

  const widthContainer = document.getElementById("widthContainer");
  const heightContainer = document.getElementById("heightContainer");
  const diameterLabel = document.getElementById("diameterLabel");

  if (type === "circular") {
    widthContainer.style.display = "none";
    heightContainer.style.display = "none";
    diameterLabel.textContent =
      pipeCalvertLanguages[currentPipeCalvertLanguage].diameter;
  } else if (type === "box") {
    widthContainer.style.display = "block";
    heightContainer.style.display = "block";
    diameterLabel.textContent =
      pipeCalvertLanguages[currentPipeCalvertLanguage].width || "عرض";
  } else if (type === "arch") {
    widthContainer.style.display = "block";
    heightContainer.style.display = "block";
    diameterLabel.textContent =
      pipeCalvertLanguages[currentPipeCalvertLanguage].width || "عرض";
  }
}

// ========== تابع اصلی محاسبه ==========

function calculatePipeCalvert() {
  console.log("محاسبه پایپ کالورت شروع شد...");

  // گرفتن مقادیر
  let pipeDiameter =
    parseFloat(document.getElementById("pipeDiameter")?.value) || 0;
  let pipeWidth = parseFloat(document.getElementById("pipeWidth")?.value) || 0;
  let pipeHeight =
    parseFloat(document.getElementById("pipeHeight")?.value) || 0;
  let pipeLength =
    parseFloat(document.getElementById("pipeLength")?.value) || 0;
  let wallThickness =
    parseFloat(document.getElementById("wallThickness")?.value) || 0;

  let slope = parseFloat(document.getElementById("slope")?.value) || 0;
  let manningN =
    parseFloat(document.getElementById("manningN")?.value) || 0.013;
  let flowRate = parseFloat(document.getElementById("flowRate")?.value) || 0;
  let flowVelocity =
    parseFloat(document.getElementById("flowVelocity")?.value) || 0;

  let excavationDepth =
    parseFloat(document.getElementById("excavationDepth")?.value) || 0;
  let trenchWidth =
    parseFloat(document.getElementById("trenchWidth")?.value) || 0;
  let fillHeight =
    parseFloat(document.getElementById("fillHeight")?.value) || 0;
  let concreteCover =
    parseFloat(document.getElementById("concreteCover")?.value) || 0;

  const pipeType = document.getElementById("pipeType")?.value || "concrete";
  const soilType = document.getElementById("soilType")?.value || "sand";
  const calvertType =
    document.getElementById("calvertType")?.value || "circular";

  const pipeRate = parseFloat(document.getElementById("pipeRate")?.value) || 0;
  const excavationRate =
    parseFloat(document.getElementById("excavationRate")?.value) || 0;
  const backfillRate =
    parseFloat(document.getElementById("backfillRate")?.value) || 0;
  const concreteRate =
    parseFloat(document.getElementById("concreteRate")?.value) || 0;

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

  pipeDiameter = pipeDiameter * lengthFactor;
  pipeWidth = pipeWidth * lengthFactor;
  pipeHeight = pipeHeight * lengthFactor;
  pipeLength = pipeLength * lengthFactor;
  wallThickness = wallThickness * lengthFactor;
  excavationDepth = excavationDepth * lengthFactor;
  trenchWidth = trenchWidth * lengthFactor;
  fillHeight = fillHeight * lengthFactor;
  concreteCover = concreteCover * lengthFactor;

  // اعتبارسنجی
  if (pipeLength <= 0) {
    showPipeCalvertAlert(
      pipeCalvertLanguages[currentPipeCalvertLanguage].error,
      "error",
    );
    return;
  }

  // محاسبه بر اساس نوع کالورت
  let innerArea = 0;
  let innerPerimeter = 0;
  let outerDiameter = 0;
  let outerWidth = 0;
  let outerHeight = 0;

  if (calvertType === "circular") {
    if (pipeDiameter <= 0) {
      showPipeCalvertAlert(
        pipeCalvertLanguages[currentPipeCalvertLanguage].error,
        "error",
      );
      return;
    }
    const radius = pipeDiameter / 2;
    innerArea = Math.PI * Math.pow(radius, 2);
    innerPerimeter = Math.PI * pipeDiameter;
    outerDiameter = pipeDiameter + 2 * wallThickness;
  } else if (calvertType === "box" || calvertType === "arch") {
    if (pipeWidth <= 0 || pipeHeight <= 0) {
      showPipeCalvertAlert(
        pipeCalvertLanguages[currentPipeCalvertLanguage].error,
        "error",
      );
      return;
    }
    innerArea = pipeWidth * pipeHeight;
    innerPerimeter = 2 * (pipeWidth + pipeHeight);
    outerWidth = pipeWidth + 2 * wallThickness;
    outerHeight = pipeHeight + 2 * wallThickness;
  }

  // حجم پایپ (مواد مصرفی)
  let pipeVolume = 0;
  if (calvertType === "circular") {
    const outerRadius = outerDiameter / 2;
    const innerRadius = pipeDiameter / 2;
    const outerArea = Math.PI * Math.pow(outerRadius, 2);
    const innerArea_calc = Math.PI * Math.pow(innerRadius, 2);
    pipeVolume = (outerArea - innerArea_calc) * pipeLength;
  } else {
    const outerArea = outerWidth * outerHeight;
    pipeVolume = (outerArea - innerArea) * pipeLength;
  }

  // وزن پایپ
  const pipeDensity = pipeCalvertDensities[pipeType] || 2400;
  const pipeWeight = pipeVolume * pipeDensity;

  // حجم آب داخل پایپ
  const waterVolume = innerArea * pipeLength;
  const waterWeight = waterVolume * 1000; // چگالی آب 1000 kg/m³

  // حجم خاکبرداری (با فرض مقطع مستطیلی)
  const excavationVolume = trenchWidth * excavationDepth * pipeLength;

  // حجم خاکریزی (حجم خاکبرداری منهای حجم پایپ و فضای خالی)
  // برای سادگی، فرض می‌کنیم 80% فضای خالی پر می‌شود
  const backfillVolume = excavationVolume - pipeVolume * 0.8;

  // حجم کانکریت (در صورت وجود)
  const concreteVolume =
    concreteCover > 0 ? trenchWidth * concreteCover * pipeLength : 0;

  // محاسبات هیدرولیکی (فرمول مانینگ)
  // Q = (1/n) * A * R^(2/3) * S^(1/2)
  const hydraulicRadius = innerArea / innerPerimeter;
  const flowCapacity =
    (1 / manningN) *
    innerArea *
    Math.pow(hydraulicRadius, 2 / 3) *
    Math.sqrt(slope);

  // سرعت جریان (اگر دبی وارد شده باشد)
  let calculatedVelocity = 0;
  if (flowRate > 0) {
    calculatedVelocity = flowRate / innerArea;
  } else if (flowVelocity > 0) {
    calculatedVelocity = flowVelocity;
  } else {
    calculatedVelocity = flowCapacity / innerArea;
  }

  // زمان عبور آب از طول پایپ
  const flowTime = pipeLength / calculatedVelocity;

  // محاسبه قیمت‌ها
  let pipeCost, excavationCost, backfillCost, concreteCost, totalCost;

  if (currentPipeCalvertCurrency === "AFN") {
    pipeCost = pipeLength * pipeRate;
    excavationCost = excavationVolume * excavationRate;
    backfillCost = backfillVolume * backfillRate;
    concreteCost = concreteVolume * concreteRate;
  } else {
    pipeCost = (pipeLength * pipeRate) / pipeCalvertExchangeRate;
    excavationCost =
      (excavationVolume * excavationRate) / pipeCalvertExchangeRate;
    backfillCost = (backfillVolume * backfillRate) / pipeCalvertExchangeRate;
    concreteCost = (concreteVolume * concreteRate) / pipeCalvertExchangeRate;
  }

  totalCost = pipeCost + excavationCost + backfillCost + concreteCost;

  // ذخیره نتایج
  pipeCalvertLastResults = {
    excavationVolume,
    backfillVolume,
    concreteVolume,
    pipeVolume,
    flowArea: innerArea,
    wettedPerimeter: innerPerimeter,
    hydraulicRadius,
    flowCapacity,
    flowVelocity: calculatedVelocity,
    flowTime,
    pipeWeight,
    waterWeight,
    totalWeight: pipeWeight + waterWeight,
    pipeCost,
    excavationCost,
    backfillCost,
    concreteCost,
    totalCost,
    calvertType,
  };

  console.log("نتایج پایپ کالورت:", pipeCalvertLastResults);

  // به‌روزرسانی جداول
  updatePipeCalvertResultsTables(pipeCalvertLastResults);

  // به‌روزرسانی نمودار
  setTimeout(
    () =>
      updatePipeCalvertChart(
        pipeCost,
        excavationCost,
        backfillCost,
        concreteCost,
      ),
    100,
  );

  showPipeCalvertAlert(
    pipeCalvertLanguages[currentPipeCalvertLanguage].success,
    "success",
  );
}

// ========== به‌روزرسانی جداول ==========

function updatePipeCalvertResultsTables(results) {
  if (!results) return;

  // جدول حجم
  document.getElementById("excavationVolume").textContent =
    results.excavationVolume.toFixed(3);
  document.getElementById("backfillVolume").textContent =
    results.backfillVolume.toFixed(3);
  document.getElementById("concreteVolume").textContent =
    results.concreteVolume.toFixed(3);
  document.getElementById("pipeVolume").textContent =
    results.pipeVolume.toFixed(3);
  document.getElementById("flowArea").textContent = results.flowArea.toFixed(3);
  document.getElementById("wettedPerimeter").textContent =
    results.wettedPerimeter.toFixed(3);
  document.getElementById("hydraulicRadius").textContent =
    results.hydraulicRadius.toFixed(3);

  // جدول جریان
  document.getElementById("flowCapacity").textContent =
    results.flowCapacity.toFixed(3);
  document.getElementById("flowVelocityResult").textContent =
    results.flowVelocity.toFixed(2);
  document.getElementById("flowTime").textContent = results.flowTime.toFixed(1);

  // جدول وزن و قیمت
  document.getElementById("pipeWeight").textContent =
    results.pipeWeight.toFixed(0);
  document.getElementById("waterWeight").textContent =
    results.waterWeight.toFixed(0);
  document.getElementById("totalWeight").textContent =
    results.totalWeight.toFixed(0);
  document.getElementById("pipeCost").textContent = formatPipeCalvertCurrency(
    results.pipeCost,
  );
  document.getElementById("excavationCost").textContent =
    formatPipeCalvertCurrency(results.excavationCost);
  document.getElementById("backfillCost").textContent =
    formatPipeCalvertCurrency(results.backfillCost);
  document.getElementById("concreteCost").textContent =
    formatPipeCalvertCurrency(results.concreteCost);
  document.getElementById("totalCost").textContent = formatPipeCalvertCurrency(
    results.totalCost,
  );
}

// ========== نمودار ==========

function updatePipeCalvertChart(
  pipeCost,
  excavationCost,
  backfillCost,
  concreteCost,
) {
  const canvas = document.getElementById("pipeCalvertCostChart");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  if (pipeCalvertChart) {
    pipeCalvertChart.destroy();
  }

  // اگر همه صفر باشند
  let pCost = pipeCost,
    eCost = excavationCost,
    bCost = backfillCost,
    cCost = concreteCost;
  if (
    pipeCost === 0 &&
    excavationCost === 0 &&
    backfillCost === 0 &&
    concreteCost === 0
  ) {
    pCost = 1;
    eCost = 1;
    bCost = 1;
    cCost = 1;
  }

  const trans = pipeCalvertLanguages[currentPipeCalvertLanguage];

  pipeCalvertChart = new Chart(ctx, {
    type: "pie",
    data: {
      labels: [
        trans.pipeCost,
        trans.excavationCost,
        trans.backfillCost,
        trans.concreteCost,
      ],
      datasets: [
        {
          data: [pCost, eCost, bCost, cCost],
          backgroundColor: ["#1e90ff", "#ff6b6b", "#4ecdc4", "#ffe66d"],
          hoverBackgroundColor: ["#4aa3ff", "#ff8c8c", "#7adbd3", "#ffed8d"],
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
              return `${label}: ${formatPipeCalvertCurrency(value)} (${percentage}%)`;
            },
          },
        },
      },
    },
  });
}

// ========== تبدیل واحدها ==========

let currentPipeCalvertVolumeUnit = "m3";
let currentPipeCalvertWeightUnit = "kg";

function convertPipeCalvertVolumeUnits() {
  if (!pipeCalvertLastResults) {
    showPipeCalvertAlert(
      pipeCalvertLanguages[currentPipeCalvertLanguage].warning,
      "warning",
    );
    return;
  }

  const units = ["m3", "ft3", "yd3", "brass"];
  const nextIndex =
    (units.indexOf(currentPipeCalvertVolumeUnit) + 1) % units.length;
  currentPipeCalvertVolumeUnit = units[nextIndex];

  const conv = pipeCalvertVolumeConversions[currentPipeCalvertVolumeUnit];
  const unitName = conv.name[currentPipeCalvertLanguage];
  const factor = conv.factor;

  const message =
    `${pipeCalvertLanguages[currentPipeCalvertLanguage].clickToConvertVolume}:\n\n` +
    `${pipeCalvertLanguages[currentPipeCalvertLanguage].excavationVolume}: ${(pipeCalvertLastResults.excavationVolume * factor).toFixed(3)} ${unitName}\n` +
    `${pipeCalvertLanguages[currentPipeCalvertLanguage].backfillVolume}: ${(pipeCalvertLastResults.backfillVolume * factor).toFixed(3)} ${unitName}\n` +
    `${pipeCalvertLanguages[currentPipeCalvertLanguage].concreteVolume}: ${(pipeCalvertLastResults.concreteVolume * factor).toFixed(3)} ${unitName}\n` +
    `${pipeCalvertLanguages[currentPipeCalvertLanguage].pipeVolume}: ${(pipeCalvertLastResults.pipeVolume * factor).toFixed(3)} ${unitName}`;

  showPipeCalvertAlert(message, "info", 5000);
}

function convertPipeCalvertWeightUnits() {
  if (!pipeCalvertLastResults) {
    showPipeCalvertAlert(
      pipeCalvertLanguages[currentPipeCalvertLanguage].warning,
      "warning",
    );
    return;
  }

  const units = ["kg", "lb", "tonne", "usTon"];
  const nextIndex =
    (units.indexOf(currentPipeCalvertWeightUnit) + 1) % units.length;
  currentPipeCalvertWeightUnit = units[nextIndex];

  const conv = pipeCalvertWeightConversions[currentPipeCalvertWeightUnit];
  const unitName = conv.name[currentPipeCalvertLanguage];
  const factor = conv.factor;

  const message =
    `${pipeCalvertLanguages[currentPipeCalvertLanguage].clickToConvertWeight}:\n\n` +
    `${pipeCalvertLanguages[currentPipeCalvertLanguage].pipeWeight}: ${(pipeCalvertLastResults.pipeWeight * factor).toFixed(2)} ${unitName}\n` +
    `${pipeCalvertLanguages[currentPipeCalvertLanguage].waterWeight}: ${(pipeCalvertLastResults.waterWeight * factor).toFixed(2)} ${unitName}\n` +
    `${pipeCalvertLanguages[currentPipeCalvertLanguage].totalWeight}: ${(pipeCalvertLastResults.totalWeight * factor).toFixed(2)} ${unitName}`;

  showPipeCalvertAlert(message, "info", 5000);
}

// ========== تاریخچه ==========

function showPipeCalvertHistory() {
  const saved = JSON.parse(
    localStorage.getItem("pipeCalvertCalculations") || "[]",
  );
  const modalBody = document.getElementById("pipeCalvertHistoryModalBody");
  const modalTitle = document.getElementById("historyModalTitle");

  if (!modalBody) return;

  if (modalTitle) {
    modalTitle.textContent =
      pipeCalvertLanguages[currentPipeCalvertLanguage].history;
  }

  if (saved.length === 0) {
    modalBody.innerHTML = `<p class="text-center text-muted my-3">${pipeCalvertLanguages[currentPipeCalvertLanguage].noHistory}</p>`;
  } else {
    let html = "";
    saved
      .slice()
      .reverse()
      .forEach((calc, index) => {
        const actualIndex = saved.length - 1 - index;
        const date = calc.date || new Date().toLocaleString();
        html += `
                <div class="history-item" onclick="loadPipeCalvertHistoryItem(${actualIndex})">
                    <div>
                        <small class="text-muted">${date}</small>
                        <div><strong>${calc.results?.flowCapacity?.toFixed(2) || 0} m³/s</strong></div>
                        <div><small>Pipe: ${calc.results?.pipeVolume?.toFixed(2) || 0} m³</small></div>
                    </div>
                    <div class="text-left">
                        <span class="badge" style="background-color: #1e90ff;">${calc.currency || "AFN"}</span>
                        <div>${formatPipeCalvertCurrency(calc.results?.totalCost || 0)}</div>
                    </div>
                </div>
            `;
      });
    modalBody.innerHTML = html;
  }

  // نمایش مودال با Bootstrap
  try {
    const modal = new bootstrap.Modal(
      document.getElementById("pipeCalvertHistoryModal"),
    );
    modal.show();
  } catch (e) {
    console.error("خطا در نمایش مودال:", e);
  }
}

function loadPipeCalvertHistoryItem(index) {
  const saved = JSON.parse(
    localStorage.getItem("pipeCalvertCalculations") || "[]",
  );
  const calc = saved[index];

  if (!calc || !calc.results) return;

  // بستن مودال
  try {
    const modal = bootstrap.Modal.getInstance(
      document.getElementById("pipeCalvertHistoryModal"),
    );
    if (modal) modal.hide();
  } catch (e) {
    console.error("خطا در بستن مودال:", e);
  }

  // تنظیم واحد پول
  if (calc.currency === "USD" && currentPipeCalvertCurrency === "AFN") {
    document.getElementById("pipeCalvertCurrencySelect").value = "USD";
    changePipeCalvertCurrencyType("USD");
  } else if (calc.currency === "AFN" && currentPipeCalvertCurrency === "USD") {
    document.getElementById("pipeCalvertCurrencySelect").value = "AFN";
    changePipeCalvertCurrencyType("AFN");
  }

  pipeCalvertLastResults = calc.results;
  updatePipeCalvertResultsTables(pipeCalvertLastResults);
  updatePipeCalvertChart(
    pipeCalvertLastResults.pipeCost,
    pipeCalvertLastResults.excavationCost,
    pipeCalvertLastResults.backfillCost,
    pipeCalvertLastResults.concreteCost,
  );

  showPipeCalvertAlert(
    pipeCalvertLanguages[currentPipeCalvertLanguage].loaded,
    "success",
  );
}

function savePipeCalvertCalculation() {
  if (!pipeCalvertLastResults) {
    showPipeCalvertAlert(
      pipeCalvertLanguages[currentPipeCalvertLanguage].warning,
      "warning",
    );
    return;
  }

  const saved = JSON.parse(
    localStorage.getItem("pipeCalvertCalculations") || "[]",
  );
  const calculation = {
    date: new Date().toLocaleString(
      currentPipeCalvertLanguage === "eng" ? "en-US" : "fa-IR",
    ),
    results: { ...pipeCalvertLastResults },
    currency: currentPipeCalvertCurrency,
  };

  saved.push(calculation);

  // محدود کردن به 30 مورد آخر
  if (saved.length > 30) {
    saved.splice(0, saved.length - 30);
  }

  localStorage.setItem("pipeCalvertCalculations", JSON.stringify(saved));
  showPipeCalvertAlert(
    pipeCalvertLanguages[currentPipeCalvertLanguage].saved,
    "success",
  );
}

// ========== PDF ==========

function generatePipeCalvertPDF() {
  if (!pipeCalvertLastResults) {
    showPipeCalvertAlert(
      pipeCalvertLanguages[currentPipeCalvertLanguage].warning,
      "warning",
    );
    return;
  }

  if (typeof html2pdf === "undefined") {
    showPipeCalvertAlert(
      pipeCalvertLanguages[currentPipeCalvertLanguage].pdfError,
      "error",
    );
    return;
  }

  const element = document.getElementById("calculator-card");
  if (!element) return;

  const opt = {
    margin: [0.5, 0.5, 0.5, 0.5],
    filename: `pipecalvert_calculation_${new Date().getTime()}.pdf`,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, logging: false },
    jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
  };

  showPipeCalvertAlert(
    pipeCalvertLanguages[currentPipeCalvertLanguage].loading,
    "info",
    2000,
  );

  try {
    html2pdf().set(opt).from(element).save();
  } catch (error) {
    console.error("خطا در ساخت PDF:", error);
    showPipeCalvertAlert(
      pipeCalvertLanguages[currentPipeCalvertLanguage].pdfError,
      "error",
    );
  }
}

// ========== اشتراک‌گذاری ==========

function sharePipeCalvertResults() {
  if (!pipeCalvertLastResults) {
    showPipeCalvertAlert(
      pipeCalvertLanguages[currentPipeCalvertLanguage].warning,
      "warning",
    );
    return;
  }

  const trans = pipeCalvertLanguages[currentPipeCalvertLanguage];

  const text = `
🌊 ${trans.appTitle}
📅 ${new Date().toLocaleString()}
==================
📐 ${trans.flowCapacity}: ${pipeCalvertLastResults.flowCapacity.toFixed(3)} m³/s
🚰 ${trans.flowVelocity}: ${pipeCalvertLastResults.flowVelocity.toFixed(2)} m/s
📦 ${trans.excavationVolume}: ${pipeCalvertLastResults.excavationVolume.toFixed(3)} m³
🔄 ${trans.backfillVolume}: ${pipeCalvertLastResults.backfillVolume.toFixed(3)} m³
⚙️ ${trans.pipeWeight}: ${pipeCalvertLastResults.pipeWeight.toFixed(0)} kg
💧 ${trans.waterWeight}: ${pipeCalvertLastResults.waterWeight.toFixed(0)} kg
==================
💰 ${trans.pipeCost}: ${formatPipeCalvertCurrency(pipeCalvertLastResults.pipeCost)}
💰 ${trans.excavationCost}: ${formatPipeCalvertCurrency(pipeCalvertLastResults.excavationCost)}
💰 ${trans.backfillCost}: ${formatPipeCalvertCurrency(pipeCalvertLastResults.backfillCost)}
💰 ${trans.concreteCost}: ${formatPipeCalvertCurrency(pipeCalvertLastResults.concreteCost)}
💵 ${trans.totalCost}: ${formatPipeCalvertCurrency(pipeCalvertLastResults.totalCost)}
==================
📱 ${trans.appTitle}
    `;

  if (navigator.share) {
    navigator
      .share({
        title: trans.appTitle,
        text: text,
      })
      .catch(() => copyPipeCalvertToClipboard(text));
  } else {
    copyPipeCalvertToClipboard(text);
  }
}

function copyPipeCalvertToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        showPipeCalvertAlert(
          pipeCalvertLanguages[currentPipeCalvertLanguage].copied,
          "success",
        );
      })
      .catch(() => {
        fallbackPipeCalvertCopy(text);
      });
  } else {
    fallbackPipeCalvertCopy(text);
  }
}

function fallbackPipeCalvertCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  try {
    document.execCommand("copy");
    showPipeCalvertAlert(
      pipeCalvertLanguages[currentPipeCalvertLanguage].copied,
      "success",
    );
  } catch (err) {
    prompt(pipeCalvertLanguages[currentPipeCalvertLanguage].info, text);
  }

  document.body.removeChild(textarea);
}

// ========== مقداردهی اولیه ==========

document.addEventListener("DOMContentLoaded", function () {
  console.log("صفحه پایپ کالورت کاملاً بارگذاری شد");

  // شروع تایمر
  updatePipeCalvertTime();
  setInterval(updatePipeCalvertTime, 1000);

  // تنظیم رویدادها
  setupPipeCalvertEventListeners();

  // بارگذاری زبان ذخیره شده
  const savedLang = localStorage.getItem("preferredPipeCalvertLanguage");
  if (savedLang && pipeCalvertLanguages[savedLang]) {
    document.getElementById("pipeCalvertLanguageSelect").value = savedLang;
    changePipeCalvertLanguage(savedLang);
  }

  // بارگذاری واحد پول ذخیره شده
  const savedCurrency = localStorage.getItem("preferredPipeCalvertCurrency");
  if (savedCurrency) {
    document.getElementById("pipeCalvertCurrencySelect").value = savedCurrency;
    changePipeCalvertCurrencyType(savedCurrency);
  }

  // تنظیم نوع کالورت
  changeCalvertType();

  // محاسبۀ اولیه
  setTimeout(() => {
    calculatePipeCalvert();

    // بارگذاری آخرین محاسبه
    try {
      const saved = JSON.parse(
        localStorage.getItem("pipeCalvertCalculations") || "[]",
      );
      if (saved.length > 0) {
        const last = saved[saved.length - 1];
        if (
          last &&
          last.currency &&
          last.currency !== currentPipeCalvertCurrency
        ) {
          document.getElementById("pipeCalvertCurrencySelect").value =
            last.currency;
          changePipeCalvertCurrencyType(last.currency);
        }
      }
    } catch (e) {
      console.error("خطا در بارگذاری تاریخچه:", e);
    }
  }, 200);
});

function setupPipeCalvertEventListeners() {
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
        calculatePipeCalvert();
      }
    });
  });

  // ذخیره انتخاب واحد پول
  const currencySelect = document.getElementById("pipeCalvertCurrencySelect");
  if (currencySelect) {
    currencySelect.addEventListener("change", function () {
      localStorage.setItem("preferredPipeCalvertCurrency", this.value);
    });
  }
}

// ========== توابع سراسری برای فراخوانی از HTML ==========
window.togglePipeCalvertDarkMode = togglePipeCalvertDarkMode;
window.updatePipeCalvertExchangeRate = updatePipeCalvertExchangeRate;
window.changePipeCalvertCurrencyType = changePipeCalvertCurrencyType;
window.changePipeCalvertLengthUnit = changePipeCalvertLengthUnit;
window.changeCalvertType = changeCalvertType;
window.calculatePipeCalvert = calculatePipeCalvert;
window.convertPipeCalvertVolumeUnits = convertPipeCalvertVolumeUnits;
window.convertPipeCalvertWeightUnits = convertPipeCalvertWeightUnits;
window.showPipeCalvertHistory = showPipeCalvertHistory;
window.loadPipeCalvertHistoryItem = loadPipeCalvertHistoryItem;
window.savePipeCalvertCalculation = savePipeCalvertCalculation;
window.generatePipeCalvertPDF = generatePipeCalvertPDF;
window.sharePipeCalvertResults = sharePipeCalvertResults;
window.changePipeCalvertLanguage = changePipeCalvertLanguage;
