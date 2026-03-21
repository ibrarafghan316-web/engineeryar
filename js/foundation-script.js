// ========== متغیرهای سراسری ==========
let currentFoundationCurrency = "AFN";
let foundationExchangeRate = 85;
let foundationChart = null;
let foundationLastResults = null;
let currentFoundationType = "isolated";

// پریست‌هایگرید کانکریت
const foundationGradePresets = {
  m15: { cement: 1, sand: 2, aggregate: 4, name: "M15" },
  m20: { cement: 1, sand: 1.5, aggregate: 3, name: "M20" },
  m25: { cement: 1, sand: 1, aggregate: 2, name: "M25" },
  m30: { cement: 1, sand: 0.75, aggregate: 1.5, name: "M30" },
};

// نرخ‌های تبدیل حجم
const foundationVolumeConversions = {
  m3: { factor: 1, name: { prs: "m³", pus: "m³", eng: "m³" } },
  ft3: { factor: 35.315, name: { prs: "ft³", pus: "ft³", eng: "ft³" } },
  yd3: { factor: 1.308, name: { prs: "yd³", pus: "yd³", eng: "yd³" } },
  brass: { factor: 0.1, name: { prs: "brass", pus: "brass", eng: "brass" } },
};

// نرخ‌های تبدیل وزن
const foundationWeightConversions = {
  kg: { factor: 1, name: { prs: "kg", pus: "kg", eng: "kg" } },
  lb: { factor: 2.20462, name: { prs: "lb", pus: "lb", eng: "lb" } },
  tonne: { factor: 0.001, name: { prs: "تن", pus: "ټنه", eng: "tonne" } },
  usTon: {
    factor: 0.00110231,
    name: { prs: "تن امریکایی", pus: "امریکايي ټنه", eng: "US ton" },
  },
};

// چگالی مواد (kg/m³)
const foundationDensities = {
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
function updateFoundationTime() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const ampm =
    hours >= 12
      ? currentFoundationLanguage === "eng"
        ? "PM"
        : currentFoundationLanguage === "pus"
          ? "غ.م"
          : "ب.ظ"
      : currentFoundationLanguage === "eng"
        ? "AM"
        : currentFoundationLanguage === "pus"
          ? "غ.و"
          : "ق.ظ";
  const hour12 = hours % 12 || 12;
  const timeString = `${hour12}:${minutes.toString().padStart(2, "0")} ${ampm}`;
  const timeElement = document.getElementById("currentTime");
  if (timeElement) timeElement.textContent = timeString;
}

// نمایش هشدار
function showFoundationAlert(message, type = "info", duration = 3000) {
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
function formatFoundationCurrency(amount) {
  if (amount === undefined || amount === null) return "-";
  if (currentFoundationCurrency === "AFN") {
    return amount.toFixed(2) + " ؋";
  } else {
    return "$" + amount.toFixed(2);
  }
}

// ========== توابع اصلی ==========

// تغییر نوع واحد پول
function changeFoundationCurrencyType(type) {
  currentFoundationCurrency = type;

  // به‌روزرسانی نمادها
  document
    .querySelectorAll(".currency-symbol, .currency-unit")
    .forEach((el) => {
      el.textContent = currentFoundationCurrency === "AFN" ? "؋" : "$";
    });

  if (foundationLastResults) {
    calculateFoundation();
  }

  // ذخیره در localStorage
  localStorage.setItem("preferredFoundationCurrency", type);
}

// حالت تاریک
function toggleFoundationDarkMode() {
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
  if (foundationChart) {
    const textColor = document.body.classList.contains("dark-mode")
      ? "#fff"
      : "#333";
    foundationChart.options.plugins.legend.labels.color = textColor;
    foundationChart.options.plugins.title.color = textColor;
    foundationChart.update();
  }
}

// تغییر نرخ ارز
function updateFoundationExchangeRate() {
  const rateInput = document.getElementById("exchangeRate");
  if (rateInput) {
    foundationExchangeRate = parseFloat(rateInput.value) || 85;
    if (foundationLastResults) {
      calculateFoundation();
    }
  }
}

// تغییر واحد طول
function changeFoundationLengthUnit() {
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

// تغییر نوع تهداب
function changeFoundationType() {
  const type = document.getElementById("foundationType").value;
  currentFoundationType = type;

  const widthContainer = document.getElementById("widthContainer");
  const diameterContainer = document.getElementById("diameterContainer");
  const lengthLabel = document.getElementById("lengthLabel");
  const widthLabel = document.getElementById("widthLabel");

  if (type === "isolated" || type === "strip" || type === "raft") {
    // تهداب مستطیلی
    widthContainer.style.display = "block";
    diameterContainer.style.display = "none";
    lengthLabel.textContent =
      foundationLanguages[currentFoundationLanguage].length;
    widthLabel.textContent =
      foundationLanguages[currentFoundationLanguage].width;
  } else if (type === "pile") {
    // تهداب شمعی (دایره‌ای)
    widthContainer.style.display = "none";
    diameterContainer.style.display = "block";
    lengthLabel.textContent =
      foundationLanguages[currentFoundationLanguage].length;
  }
}

// بارگذاری پریستگرید
function loadFoundationGradePreset() {
  const grade = document.getElementById("concreteGrade").value;

  if (grade === "custom") return;

  const preset = foundationGradePresets[grade];
  if (!preset) return;

  document.getElementById("cementRatio").value = preset.cement;
  document.getElementById("sandRatio").value = preset.sand;
  document.getElementById("aggregateRatio").value = preset.aggregate;

  showFoundationAlert(
    foundationLanguages[currentFoundationLanguage].success,
    "success",
  );
}

// ========== تابع اصلی محاسبه ==========

function calculateFoundation() {
  console.log("محاسبه تهداب شروع شد...");

  // گرفتن مقادیر
  let foundationLength =
    parseFloat(document.getElementById("foundationLength")?.value) || 0;
  let foundationWidth =
    parseFloat(document.getElementById("foundationWidth")?.value) || 0;
  let foundationDepth =
    parseFloat(document.getElementById("foundationDepth")?.value) || 0;
  let foundationDiameter =
    parseFloat(document.getElementById("foundationDiameter")?.value) || 0;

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
    foundationDiameter = foundationDiameter / 100;
  } else if (unit === "ft") {
    foundationLength = foundationLength / 3.28084;
    foundationWidth = foundationWidth / 3.28084;
    foundationDepth = foundationDepth / 3.28084;
    foundationDiameter = foundationDiameter / 3.28084;
  }

  // اعتبارسنجی
  if (foundationDepth <= 0) {
    showFoundationAlert(
      foundationLanguages[currentFoundationLanguage].error,
      "error",
    );
    return;
  }

  if (cementRatio <= 0 || sandRatio <= 0 || aggregateRatio <= 0) {
    showFoundationAlert(
      foundationLanguages[currentFoundationLanguage].error,
      "error",
    );
    return;
  }

  // محاسبه حجم تهداب بر اساس نوع
  let foundationVolume = 0;
  let crossSectionArea = 0;
  let perimeter = 0;

  if (
    currentFoundationType === "isolated" ||
    currentFoundationType === "strip" ||
    currentFoundationType === "raft"
  ) {
    // تهداب مستطیلی
    if (foundationLength <= 0 || foundationWidth <= 0) {
      showFoundationAlert(
        foundationLanguages[currentFoundationLanguage].error,
        "error",
      );
      return;
    }
    crossSectionArea = foundationLength * foundationWidth;
    perimeter = 2 * (foundationLength + foundationWidth);
  } else if (currentFoundationType === "pile") {
    // تهداب شمعی (دایره‌ای)
    if (foundationDiameter <= 0 || foundationLength <= 0) {
      showFoundationAlert(
        foundationLanguages[currentFoundationLanguage].error,
        "error",
      );
      return;
    }
    const radius = foundationDiameter / 2;
    crossSectionArea = Math.PI * radius * radius;
    perimeter = Math.PI * foundationDiameter;
    foundationLength = foundationLength; // طول شمع
  }

  foundationVolume = crossSectionArea * foundationDepth * quantity;

  // حجم خشک
  const dryVolume = foundationVolume * dryVolumeFactor;

  // مجموع نسبت‌ها
  const totalRatio = cementRatio + sandRatio + aggregateRatio;

  // حجم مواد
  const cementVolume = (cementRatio / totalRatio) * dryVolume;
  const sandVolume = (sandRatio / totalRatio) * dryVolume;
  const aggregateVolume = (aggregateRatio / totalRatio) * dryVolume;

  // وزن مواد
  const cementWeight = cementVolume * foundationDensities.cement;
  const sandWeight = sandVolume * foundationDensities.sand;
  const aggregateWeight = aggregateVolume * foundationDensities.aggregate;
  const concreteWeight = foundationVolume * foundationDensities.concrete;

  // تعداد بوری‌های سیمنت
  const cementBags = cementWeight / cementBagWeight;

  // مقدار آب
  const waterVolume = (cementWeight * waterCementRatio) / 1000; // تبدیل به m³
  const waterWeight = waterVolume * 1000; // kg

  // مقدارadmixture
  const admixtureWeight = (cementWeight * admixturePercent) / 100;
  const admixtureVolume = admixtureWeight / foundationDensities.admixture;

  // مقدار فولاد (بر اساس درصد وارد شده)
  const steelWeight = concreteWeight * (steelRatio / 100);
  const steelVolume = steelWeight / foundationDensities.steel;

  // فارم ورک (برای تهداب، اطراف قالب بندی می‌شود)
  const formworkArea = perimeter * foundationDepth * quantity;

  // حجم خاکبرداری (تخمینی با ۱۰٪ اضافه برای فضای کار)
  const excavationVolume = foundationVolume * 1.1;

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

  if (currentFoundationCurrency === "AFN") {
    cementCost = cementBags * cementBagRate;
    sandCost = sandVolume * sandRate;
    aggregateCost = aggregateVolume * aggregateRate;
    concreteCost = foundationVolume * concreteRate;
    steelCost = steelWeight * steelRate;
    formworkCost = formworkArea * formworkRate;
  } else {
    cementCost = (cementBags * cementBagRate) / foundationExchangeRate;
    sandCost = (sandVolume * sandRate) / foundationExchangeRate;
    aggregateCost = (aggregateVolume * aggregateRate) / foundationExchangeRate;
    concreteCost = (foundationVolume * concreteRate) / foundationExchangeRate;
    steelCost = (steelWeight * steelRate) / foundationExchangeRate;
    formworkCost = (formworkArea * formworkRate) / foundationExchangeRate;
  }

  const materialsCost =
    cementCost + sandCost + aggregateCost + steelCost + formworkCost;
  const perM3Cost = foundationVolume > 0 ? materialsCost / foundationVolume : 0;
  totalCost = materialsCost;

  // ذخیره نتایج
  foundationLastResults = {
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
  };

  console.log("نتایج تهداب:", foundationLastResults);

  // به‌روزرسانی جداول
  updateFoundationResultsTables(foundationLastResults);

  // به‌روزرسانی نمودار
  setTimeout(
    () =>
      updateFoundationChart(
        cementCost,
        sandCost,
        aggregateCost,
        steelCost,
        formworkCost,
      ),
    100,
  );

  showFoundationAlert(
    foundationLanguages[currentFoundationLanguage].success,
    "success",
  );
}

// ========== به‌روزرسانی جداول ==========

function updateFoundationResultsTables(results) {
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
    formatFoundationCurrency(results.concreteCost);
  document.getElementById("cementCost").textContent = formatFoundationCurrency(
    results.cementCost,
  );
  document.getElementById("sandCost").textContent = formatFoundationCurrency(
    results.sandCost,
  );
  document.getElementById("aggregateCost").textContent =
    formatFoundationCurrency(results.aggregateCost);
  document.getElementById("steelCost").textContent = formatFoundationCurrency(
    results.steelCost,
  );
  document.getElementById("formworkCost").textContent =
    formatFoundationCurrency(results.formworkCost);
  document.getElementById("perM3Cost").textContent = formatFoundationCurrency(
    results.perM3Cost,
  );
  document.getElementById("totalCost").textContent = formatFoundationCurrency(
    results.totalCost,
  );
}

// ========== نمودار ==========

function updateFoundationChart(
  cementCost,
  sandCost,
  aggregateCost,
  steelCost,
  formworkCost,
) {
  const canvas = document.getElementById("foundationCostChart");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  if (foundationChart) {
    foundationChart.destroy();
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

  const trans = foundationLanguages[currentFoundationLanguage];

  foundationChart = new Chart(ctx, {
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
            "#7952b3",
            "#ffc107",
            "#28a745",
            "#17a2b8",
            "#6c757d",
          ],
          hoverBackgroundColor: [
            "#9b7acc",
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
              return `${label}: ${formatFoundationCurrency(value)} (${percentage}%)`;
            },
          },
        },
      },
    },
  });
}

// ========== تبدیل واحدها ==========

// ========== تبدیل واحدها ==========

let currentFoundationVolumeUnit = "m3";
let currentFoundationWeightUnit = "kg";

function convertFoundationVolumeUnits() {
  if (!foundationLastResults) {
    showFoundationAlert(
      foundationLanguages[currentFoundationLanguage].warning,
      "warning",
    );
    return;
  }

  const units = ["m3", "ft3", "yd3", "brass"];
  const nextIndex =
    (units.indexOf(currentFoundationVolumeUnit) + 1) % units.length;
  currentFoundationVolumeUnit = units[nextIndex];

  const conv = foundationVolumeConversions[currentFoundationVolumeUnit];
  const unitName = conv.name[currentFoundationLanguage];
  const factor = conv.factor;

  const message =
    `${foundationLanguages[currentFoundationLanguage].clickToConvertVolume}:\n\n` +
    `${foundationLanguages[currentFoundationLanguage].volume}: ${(foundationLastResults.foundationVolume * factor).toFixed(3)} ${unitName}\n` +
    `${foundationLanguages[currentFoundationLanguage].dryVolume}: ${(foundationLastResults.dryVolume * factor).toFixed(3)} ${unitName}\n` +
    `${foundationLanguages[currentFoundationLanguage].cementVolume}: ${(foundationLastResults.cementVolume * factor).toFixed(3)} ${unitName}\n` +
    `${foundationLanguages[currentFoundationLanguage].sandVolume}: ${(foundationLastResults.sandVolume * factor).toFixed(3)} ${unitName}\n` +
    `${foundationLanguages[currentFoundationLanguage].aggregateVolume}: ${(foundationLastResults.aggregateVolume * factor).toFixed(3)} ${unitName}\n` +
    `${foundationLanguages[currentFoundationLanguage].excavationVolume}: ${(foundationLastResults.excavationVolume * factor).toFixed(3)} ${unitName}\n` +
    `${foundationLanguages[currentFoundationLanguage].backfillVolume}: ${(foundationLastResults.backfillVolume * factor).toFixed(3)} ${unitName}`;

  showFoundationAlert(message, "info", 5000);
}

function convertFoundationWeightUnits() {
  if (!foundationLastResults) {
    showFoundationAlert(
      foundationLanguages[currentFoundationLanguage].warning,
      "warning",
    );
    return;
  }

  const units = ["kg", "lb", "tonne", "usTon"];
  const nextIndex =
    (units.indexOf(currentFoundationWeightUnit) + 1) % units.length;
  currentFoundationWeightUnit = units[nextIndex];

  const conv = foundationWeightConversions[currentFoundationWeightUnit];
  const unitName = conv.name[currentFoundationLanguage];
  const factor = conv.factor;

  const message =
    `${foundationLanguages[currentFoundationLanguage].clickToConvertWeight}:\n\n` +
    `${foundationLanguages[currentFoundationLanguage].concreteWeight}: ${(foundationLastResults.concreteWeight * factor).toFixed(2)} ${unitName}\n` +
    `${foundationLanguages[currentFoundationLanguage].cementWeight}: ${(foundationLastResults.cementWeight * factor).toFixed(2)} ${unitName}\n` +
    `${foundationLanguages[currentFoundationLanguage].sandWeight}: ${(foundationLastResults.sandWeight * factor).toFixed(2)} ${unitName}\n` +
    `${foundationLanguages[currentFoundationLanguage].aggregateWeight}: ${(foundationLastResults.aggregateWeight * factor).toFixed(2)} ${unitName}\n` +
    `${foundationLanguages[currentFoundationLanguage].steelWeight}: ${(foundationLastResults.steelWeight * factor).toFixed(2)} ${unitName}`;

  showFoundationAlert(message, "info", 5000);
}

// ========== تاریخچه ==========

function showFoundationHistory() {
  const saved = JSON.parse(
    localStorage.getItem("foundationCalculations") || "[]",
  );
  const modalBody = document.getElementById("foundationHistoryModalBody");
  const modalTitle = document.getElementById("historyModalTitle");

  if (!modalBody) return;

  if (modalTitle) {
    modalTitle.textContent =
      foundationLanguages[currentFoundationLanguage].history;
  }

  if (saved.length === 0) {
    modalBody.innerHTML = `<p class="text-center text-muted my-3">${foundationLanguages[currentFoundationLanguage].noHistory}</p>`;
  } else {
    let html = "";
    saved
      .slice()
      .reverse()
      .forEach((calc, index) => {
        const actualIndex = saved.length - 1 - index;
        const date = calc.date || new Date().toLocaleString();
        html += `
                <div class="history-item" onclick="loadFoundationHistoryItem(${actualIndex})">
                    <div>
                        <small class="text-muted">${date}</small>
                        <div><strong>${calc.results?.foundationVolume?.toFixed(2) || 0} m³</strong></div>
                    </div>
                    <div class="text-left">
                        <span class="badge" style="background-color: #7952b3;">${calc.currency || "AFN"}</span>
                        <div>${formatFoundationCurrency(calc.results?.totalCost || 0)}</div>
                    </div>
                </div>
            `;
      });
    modalBody.innerHTML = html;
  }

  // نمایش مودال با Bootstrap
  try {
    const modal = new bootstrap.Modal(
      document.getElementById("foundationHistoryModal"),
    );
    modal.show();
  } catch (e) {
    console.error("خطا در نمایش مودال:", e);
  }
}

function loadFoundationHistoryItem(index) {
  const saved = JSON.parse(
    localStorage.getItem("foundationCalculations") || "[]",
  );
  const calc = saved[index];

  if (!calc || !calc.results) return;

  // بستن مودال
  try {
    const modal = bootstrap.Modal.getInstance(
      document.getElementById("foundationHistoryModal"),
    );
    if (modal) modal.hide();
  } catch (e) {
    console.error("خطا در بستن مودال:", e);
  }

  // تنظیم واحد پول
  if (calc.currency === "USD" && currentFoundationCurrency === "AFN") {
    document.getElementById("foundationCurrencySelect").value = "USD";
    changeFoundationCurrencyType("USD");
  } else if (calc.currency === "AFN" && currentFoundationCurrency === "USD") {
    document.getElementById("foundationCurrencySelect").value = "AFN";
    changeFoundationCurrencyType("AFN");
  }

  foundationLastResults = calc.results;
  updateFoundationResultsTables(foundationLastResults);
  updateFoundationChart(
    foundationLastResults.cementCost,
    foundationLastResults.sandCost,
    foundationLastResults.aggregateCost,
    foundationLastResults.steelCost,
    foundationLastResults.formworkCost,
  );

  showFoundationAlert(
    foundationLanguages[currentFoundationLanguage].loaded,
    "success",
  );
}

function saveFoundationCalculation() {
  if (!foundationLastResults) {
    showFoundationAlert(
      foundationLanguages[currentFoundationLanguage].warning,
      "warning",
    );
    return;
  }

  const saved = JSON.parse(
    localStorage.getItem("foundationCalculations") || "[]",
  );
  const calculation = {
    date: new Date().toLocaleString(
      currentFoundationLanguage === "eng" ? "en-US" : "fa-IR",
    ),
    results: { ...foundationLastResults },
    currency: currentFoundationCurrency,
  };

  saved.push(calculation);

  // محدود کردن به 30 مورد آخر
  if (saved.length > 30) {
    saved.splice(0, saved.length - 30);
  }

  localStorage.setItem("foundationCalculations", JSON.stringify(saved));
  showFoundationAlert(
    foundationLanguages[currentFoundationLanguage].saved,
    "success",
  );
}
// ========== PDF ==========

function generateFoundationPDF() {
  if (!foundationLastResults) {
    showFoundationAlert(
      foundationLanguages[currentFoundationLanguage].warning,
      "warning",
    );
    return;
  }

  if (typeof html2pdf === "undefined") {
    showFoundationAlert(
      foundationLanguages[currentFoundationLanguage].pdfError,
      "error",
    );
    return;
  }

  const element = document.getElementById("calculator-card");
  if (!element) return;

  const opt = {
    margin: [0.5, 0.5, 0.5, 0.5],
    filename: `foundation_calculation_${new Date().getTime()}.pdf`,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, logging: false },
    jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
  };

  showFoundationAlert(
    foundationLanguages[currentFoundationLanguage].loading,
    "info",
    2000,
  );

  try {
    html2pdf().set(opt).from(element).save();
  } catch (error) {
    console.error("خطا در ساخت PDF:", error);
    showFoundationAlert(
      foundationLanguages[currentFoundationLanguage].pdfError,
      "error",
    );
  }
}

// ========== اشتراک‌گذاری ==========

function shareFoundationResults() {
  if (!foundationLastResults) {
    showFoundationAlert(
      foundationLanguages[currentFoundationLanguage].warning,
      "warning",
    );
    return;
  }

  const trans = foundationLanguages[currentFoundationLanguage];

  const foundationTypeText =
    currentFoundationType === "isolated"
      ? trans.isolatedFooting
      : currentFoundationType === "strip"
        ? trans.stripFooting
        : currentFoundationType === "raft"
          ? trans.raftFoundation
          : trans.pileFoundation;

  const text = `
🏗️ ${trans.appTitle} (${foundationTypeText})
📅 ${new Date().toLocaleString()}
==================
📐 ${trans.volume}: ${foundationLastResults.foundationVolume.toFixed(3)} m³
🏭 ${trans.cementBags}: ${foundationLastResults.cementBags.toFixed(1)} ${trans.bags}
🪨 ${trans.sandVolume}: ${foundationLastResults.sandVolume.toFixed(3)} m³
🪨 ${trans.aggregateVolume}: ${foundationLastResults.aggregateVolume.toFixed(3)} m³
⚙️ ${trans.steelWeight} (${foundationLastResults.steelRatio}%): ${foundationLastResults.steelWeight.toFixed(0)} kg
⚖️ ${trans.concreteWeight}: ${foundationLastResults.concreteWeight.toFixed(0)} kg
📏 ${trans.formwork}: ${foundationLastResults.formworkArea.toFixed(2)} m²
🕳️ ${trans.excavationVolume}: ${foundationLastResults.excavationVolume.toFixed(3)} m³
🏞️ ${trans.backfillVolume}: ${foundationLastResults.backfillVolume.toFixed(3)} m³
==================
💰 ${trans.cementCost}: ${formatFoundationCurrency(foundationLastResults.cementCost)}
💰 ${trans.sandCost}: ${formatFoundationCurrency(foundationLastResults.sandCost)}
💰 ${trans.aggregateCost}: ${formatFoundationCurrency(foundationLastResults.aggregateCost)}
💰 ${trans.steelCost}: ${formatFoundationCurrency(foundationLastResults.steelCost)}
💰 ${trans.formworkCost}: ${formatFoundationCurrency(foundationLastResults.formworkCost)}
💵 ${trans.totalCost}: ${formatFoundationCurrency(foundationLastResults.totalCost)}
💵 ${trans.perCubicMeterCost}: ${formatFoundationCurrency(foundationLastResults.perM3Cost)}
==================
📱 ${trans.appTitle}
    `;

  if (navigator.share) {
    navigator
      .share({
        title: trans.appTitle,
        text: text,
      })
      .catch(() => copyFoundationToClipboard(text));
  } else {
    copyFoundationToClipboard(text);
  }
}

function copyFoundationToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        showFoundationAlert(
          foundationLanguages[currentFoundationLanguage].copied,
          "success",
        );
      })
      .catch(() => {
        fallbackFoundationCopy(text);
      });
  } else {
    fallbackFoundationCopy(text);
  }
}

function fallbackFoundationCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  try {
    document.execCommand("copy");
    showFoundationAlert(
      foundationLanguages[currentFoundationLanguage].copied,
      "success",
    );
  } catch (err) {
    prompt(foundationLanguages[currentFoundationLanguage].info, text);
  }

  document.body.removeChild(textarea);
}

// ========== مقداردهی اولیه ==========

document.addEventListener("DOMContentLoaded", function () {
  console.log("صفحه تهداب کاملاً بارگذاری شد");

  // شروع تایمر
  updateFoundationTime();
  setInterval(updateFoundationTime, 1000);

  // تنظیم رویدادها
  setupFoundationEventListeners();

  // بارگذاری زبان ذخیره شده
  const savedLang = localStorage.getItem("preferredFoundationLanguage");
  if (savedLang && foundationLanguages[savedLang]) {
    document.getElementById("foundationLanguageSelect").value = savedLang;
    changeFoundationLanguage(savedLang);
  }

  // بارگذاری واحد پول ذخیره شده
  const savedCurrency = localStorage.getItem("preferredFoundationCurrency");
  if (savedCurrency) {
    document.getElementById("foundationCurrencySelect").value = savedCurrency;
    changeFoundationCurrencyType(savedCurrency);
  }

  // تنظیم نوع تهداب
  changeFoundationType();

  // محاسبۀ اولیه
  setTimeout(() => {
    calculateFoundation();

    // بارگذاری آخرین محاسبه
    try {
      const saved = JSON.parse(
        localStorage.getItem("foundationCalculations") || "[]",
      );
      if (saved.length > 0) {
        const last = saved[saved.length - 1];
        if (
          last &&
          last.currency &&
          last.currency !== currentFoundationCurrency
        ) {
          document.getElementById("foundationCurrencySelect").value =
            last.currency;
          changeFoundationCurrencyType(last.currency);
        }
      }
    } catch (e) {
      console.error("خطا در بارگذاری تاریخچه:", e);
    }
  }, 200);
});

function setupFoundationEventListeners() {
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
        calculateFoundation();
      }
    });
  });

  // ذخیره انتخاب واحد پول
  const currencySelect = document.getElementById("foundationCurrencySelect");
  if (currencySelect) {
    currencySelect.addEventListener("change", function () {
      localStorage.setItem("preferredFoundationCurrency", this.value);
    });
  }
}

// ========== توابع سراسری برای فراخوانی از HTML ==========
window.toggleFoundationDarkMode = toggleFoundationDarkMode;
window.updateFoundationExchangeRate = updateFoundationExchangeRate;
window.changeFoundationCurrencyType = changeFoundationCurrencyType;
window.changeFoundationLengthUnit = changeFoundationLengthUnit;
window.changeFoundationType = changeFoundationType;
window.loadFoundationGradePreset = loadFoundationGradePreset;
window.calculateFoundation = calculateFoundation;
window.convertFoundationVolumeUnits = convertFoundationVolumeUnits;
window.convertFoundationWeightUnits = convertFoundationWeightUnits;
window.showFoundationHistory = showFoundationHistory;
window.loadFoundationHistoryItem = loadFoundationHistoryItem;
window.saveFoundationCalculation = saveFoundationCalculation;
window.generateFoundationPDF = generateFoundationPDF;
window.shareFoundationResults = shareFoundationResults;
window.changeFoundationLanguage = changeFoundationLanguage;
