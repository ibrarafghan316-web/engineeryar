// ========== متغیرهای سراسری ==========
let currentBeamCurrency = "AFN";
let beamExchangeRate = 85;
let beamChart = null;
let beamLastResults = null;

// پریست‌هایگرید کانکریت
const beamGradePresets = {
  m15: { cement: 1, sand: 2, aggregate: 4, name: "M15" },
  m20: { cement: 1, sand: 1.5, aggregate: 3, name: "M20" },
  m25: { cement: 1, sand: 1, aggregate: 2, name: "M25" },
  m30: { cement: 1, sand: 0.75, aggregate: 1.5, name: "M30" },
};

// نرخ‌های تبدیل حجم
const beamVolumeConversions = {
  m3: { factor: 1, name: { prs: "m³", pus: "m³", eng: "m³" } },
  ft3: { factor: 35.315, name: { prs: "ft³", pus: "ft³", eng: "ft³" } },
  yd3: { factor: 1.308, name: { prs: "yd³", pus: "yd³", eng: "yd³" } },
  brass: { factor: 0.1, name: { prs: "brass", pus: "brass", eng: "brass" } },
};

// نرخ‌های تبدیل وزن
const beamWeightConversions = {
  kg: { factor: 1, name: { prs: "kg", pus: "kg", eng: "kg" } },
  lb: { factor: 2.20462, name: { prs: "lb", pus: "lb", eng: "lb" } },
  tonne: { factor: 0.001, name: { prs: "تن", pus: "ټنه", eng: "tonne" } },
  usTon: {
    factor: 0.00110231,
    name: { prs: "تن امریکایی", pus: "امریکايي ټنه", eng: "US ton" },
  },
};

// چگالی مواد (kg/m³)
const beamDensities = {
  cement: 1440,
  sand: 1600,
  aggregate: 1550,
  concrete: 2400,
  steel: 7850,
  admixture: 1100,
};

// ========== توابع کمکی ==========

// نمایش زمان فعلی
function updateBeamTime() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const ampm =
    hours >= 12
      ? currentBeamLanguage === "eng"
        ? "PM"
        : currentBeamLanguage === "pus"
          ? "غ.م"
          : "ب.ظ"
      : currentBeamLanguage === "eng"
        ? "AM"
        : currentBeamLanguage === "pus"
          ? "غ.و"
          : "ق.ظ";
  const hour12 = hours % 12 || 12;
  const timeString = `${hour12}:${minutes.toString().padStart(2, "0")} ${ampm}`;
  const timeElement = document.getElementById("currentTime");
  if (timeElement) timeElement.textContent = timeString;
}

// نمایش هشدار
function showBeamAlert(message, type = "info", duration = 3000) {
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
function formatBeamCurrency(amount) {
  if (amount === undefined || amount === null) return "-";
  if (currentBeamCurrency === "AFN") {
    return amount.toFixed(2) + " ؋";
  } else {
    return "$" + amount.toFixed(2);
  }
}

// ========== توابع اصلی ==========

// تغییر نوع واحد پول
function changeBeamCurrencyType(type) {
  currentBeamCurrency = type;

  // به‌روزرسانی نمادها
  document
    .querySelectorAll(".currency-symbol, .currency-unit")
    .forEach((el) => {
      el.textContent = currentBeamCurrency === "AFN" ? "؋" : "$";
    });

  if (beamLastResults) {
    calculateBeam();
  }

  // ذخیره در localStorage
  localStorage.setItem("preferredBeamCurrency", type);
}

// حالت تاریک
function toggleBeamDarkMode() {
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
  if (beamChart) {
    const textColor = document.body.classList.contains("dark-mode")
      ? "#fff"
      : "#333";
    beamChart.options.plugins.legend.labels.color = textColor;
    beamChart.options.plugins.title.color = textColor;
    beamChart.update();
  }
}

// تغییر نرخ ارز
function updateBeamExchangeRate() {
  const rateInput = document.getElementById("exchangeRate");
  if (rateInput) {
    beamExchangeRate = parseFloat(rateInput.value) || 85;
    if (beamLastResults) {
      calculateBeam();
    }
  }
}

// تغییر واحد طول
function changeBeamLengthUnit() {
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

// بارگذاری پریستگرید
function loadBeamGradePreset() {
  const grade = document.getElementById("concreteGrade").value;

  if (grade === "custom") return;

  const preset = beamGradePresets[grade];
  if (!preset) return;

  document.getElementById("cementRatio").value = preset.cement;
  document.getElementById("sandRatio").value = preset.sand;
  document.getElementById("aggregateRatio").value = preset.aggregate;

  showBeamAlert(beamLanguages[currentBeamLanguage].success, "success");
}

// ========== تابع اصلی محاسبه ==========

function calculateBeam() {
  console.log("محاسبه بیم شروع شد...");

  // گرفتن مقادیر
  let beamLength =
    parseFloat(document.getElementById("beamLength")?.value) || 0;
  let beamWidth = parseFloat(document.getElementById("beamWidth")?.value) || 0;
  let beamHeight =
    parseFloat(document.getElementById("beamHeight")?.value) || 0;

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
    beamLength = beamLength / 100;
    beamWidth = beamWidth / 100;
    beamHeight = beamHeight / 100;
  } else if (unit === "ft") {
    beamLength = beamLength / 3.28084;
    beamWidth = beamWidth / 3.28084;
    beamHeight = beamHeight / 3.28084;
  }

  // اعتبارسنجی
  if (beamLength <= 0 || beamWidth <= 0 || beamHeight <= 0) {
    showBeamAlert(beamLanguages[currentBeamLanguage].error, "error");
    return;
  }

  if (cementRatio <= 0 || sandRatio <= 0 || aggregateRatio <= 0) {
    showBeamAlert(beamLanguages[currentBeamLanguage].error, "error");
    return;
  }

  // محاسبه حجم بیم
  const beamVolume = beamLength * beamWidth * beamHeight * quantity;

  // حجم خشک
  const dryVolume = beamVolume * dryVolumeFactor;

  // مجموع نسبت‌ها
  const totalRatio = cementRatio + sandRatio + aggregateRatio;

  // حجم مواد
  const cementVolume = (cementRatio / totalRatio) * dryVolume;
  const sandVolume = (sandRatio / totalRatio) * dryVolume;
  const aggregateVolume = (aggregateRatio / totalRatio) * dryVolume;

  // وزن مواد
  const cementWeight = cementVolume * beamDensities.cement;
  const sandWeight = sandVolume * beamDensities.sand;
  const aggregateWeight = aggregateVolume * beamDensities.aggregate;
  const concreteWeight = beamVolume * beamDensities.concrete;

  // تعداد بوری‌های سیمنت
  const cementBags = cementWeight / cementBagWeight;

  // مقدار آب
  const waterVolume = (cementWeight * waterCementRatio) / 1000; // تبدیل به m³
  const waterWeight = waterVolume * 1000; // kg

  // مقدارadmixture
  const admixtureWeight = (cementWeight * admixturePercent) / 100;
  const admixtureVolume = admixtureWeight / beamDensities.admixture;

  // مقدار فولاد (بر اساس درصد وارد شده)
  const steelWeight = concreteWeight * (steelRatio / 100);
  const steelVolume = steelWeight / beamDensities.steel;

  // فارم ورک (برای بیم، سه طرف قالب بندی می‌شود)
  const formworkArea = (beamWidth + 2 * beamHeight) * beamLength * quantity;

  // محاسبه قیمت‌ها
  let cementCost,
    sandCost,
    aggregateCost,
    concreteCost,
    steelCost,
    formworkCost,
    totalCost;

  if (currentBeamCurrency === "AFN") {
    cementCost = cementBags * cementBagRate;
    sandCost = sandVolume * sandRate;
    aggregateCost = aggregateVolume * aggregateRate;
    concreteCost = beamVolume * concreteRate;
    steelCost = steelWeight * steelRate;
    formworkCost = formworkArea * formworkRate;
  } else {
    cementCost = (cementBags * cementBagRate) / beamExchangeRate;
    sandCost = (sandVolume * sandRate) / beamExchangeRate;
    aggregateCost = (aggregateVolume * aggregateRate) / beamExchangeRate;
    concreteCost = (beamVolume * concreteRate) / beamExchangeRate;
    steelCost = (steelWeight * steelRate) / beamExchangeRate;
    formworkCost = (formworkArea * formworkRate) / beamExchangeRate;
  }

  const materialsCost =
    cementCost + sandCost + aggregateCost + steelCost + formworkCost;
  const perM3Cost = beamVolume > 0 ? materialsCost / beamVolume : 0;
  totalCost = materialsCost;

  // ذخیره نتایج
  beamLastResults = {
    beamVolume,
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
  };

  console.log("نتایج بیم:", beamLastResults);

  // به‌روزرسانی جداول
  updateBeamResultsTables(beamLastResults);

  // به‌روزرسانی نمودار
  setTimeout(
    () =>
      updateBeamChart(
        cementCost,
        sandCost,
        aggregateCost,
        steelCost,
        formworkCost,
      ),
    100,
  );

  showBeamAlert(beamLanguages[currentBeamLanguage].success, "success");
}

// ========== به‌روزرسانی جداول ==========

function updateBeamResultsTables(results) {
  if (!results) return;

  // جدول حجم
  document.getElementById("volume").textContent = results.beamVolume.toFixed(3);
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
  document.getElementById("concreteCost").textContent = formatBeamCurrency(
    results.concreteCost,
  );
  document.getElementById("cementCost").textContent = formatBeamCurrency(
    results.cementCost,
  );
  document.getElementById("sandCost").textContent = formatBeamCurrency(
    results.sandCost,
  );
  document.getElementById("aggregateCost").textContent = formatBeamCurrency(
    results.aggregateCost,
  );
  document.getElementById("steelCost").textContent = formatBeamCurrency(
    results.steelCost,
  );
  document.getElementById("formworkCost").textContent = formatBeamCurrency(
    results.formworkCost,
  );
  document.getElementById("perM3Cost").textContent = formatBeamCurrency(
    results.perM3Cost,
  );
  document.getElementById("totalCost").textContent = formatBeamCurrency(
    results.totalCost,
  );
}

// ========== نمودار ==========

function updateBeamChart(
  cementCost,
  sandCost,
  aggregateCost,
  steelCost,
  formworkCost,
) {
  const canvas = document.getElementById("beamCostChart");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  if (beamChart) {
    beamChart.destroy();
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

  const trans = beamLanguages[currentBeamLanguage];

  beamChart = new Chart(ctx, {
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
              return `${label}: ${formatBeamCurrency(value)} (${percentage}%)`;
            },
          },
        },
      },
    },
  });
}

// ========== تبدیل واحدها ==========

let currentBeamVolumeUnit = "m3";
let currentBeamWeightUnit = "kg";

function convertBeamVolumeUnits() {
  if (!beamLastResults) {
    showBeamAlert(beamLanguages[currentBeamLanguage].warning, "warning");
    return;
  }

  const units = ["m3", "ft3", "yd3", "brass"];
  const nextIndex = (units.indexOf(currentBeamVolumeUnit) + 1) % units.length;
  currentBeamVolumeUnit = units[nextIndex];

  const conv = beamVolumeConversions[currentBeamVolumeUnit];
  const unitName = conv.name[currentBeamLanguage];
  const factor = conv.factor;

  const message =
    `${beamLanguages[currentBeamLanguage].clickToConvertVolume}:\n\n` +
    `${beamLanguages[currentBeamLanguage].volume}: ${(beamLastResults.beamVolume * factor).toFixed(3)} ${unitName}\n` +
    `${beamLanguages[currentBeamLanguage].dryVolume}: ${(beamLastResults.dryVolume * factor).toFixed(3)} ${unitName}\n` +
    `${beamLanguages[currentBeamLanguage].cementVolume}: ${(beamLastResults.cementVolume * factor).toFixed(3)} ${unitName}\n` +
    `${beamLanguages[currentBeamLanguage].sandVolume}: ${(beamLastResults.sandVolume * factor).toFixed(3)} ${unitName}\n` +
    `${beamLanguages[currentBeamLanguage].aggregateVolume}: ${(beamLastResults.aggregateVolume * factor).toFixed(3)} ${unitName}`;

  showBeamAlert(message, "info", 5000);
}

function convertBeamWeightUnits() {
  if (!beamLastResults) {
    showBeamAlert(beamLanguages[currentBeamLanguage].warning, "warning");
    return;
  }

  const units = ["kg", "lb", "tonne", "usTon"];
  const nextIndex = (units.indexOf(currentBeamWeightUnit) + 1) % units.length;
  currentBeamWeightUnit = units[nextIndex];

  const conv = beamWeightConversions[currentBeamWeightUnit];
  const unitName = conv.name[currentBeamLanguage];
  const factor = conv.factor;

  const message =
    `${beamLanguages[currentBeamLanguage].clickToConvertWeight}:\n\n` +
    `${beamLanguages[currentBeamLanguage].concreteWeight}: ${(beamLastResults.concreteWeight * factor).toFixed(2)} ${unitName}\n` +
    `${beamLanguages[currentBeamLanguage].cementWeight}: ${(beamLastResults.cementWeight * factor).toFixed(2)} ${unitName}\n` +
    `${beamLanguages[currentBeamLanguage].sandWeight}: ${(beamLastResults.sandWeight * factor).toFixed(2)} ${unitName}\n` +
    `${beamLanguages[currentBeamLanguage].aggregateWeight}: ${(beamLastResults.aggregateWeight * factor).toFixed(2)} ${unitName}\n` +
    `${beamLanguages[currentBeamLanguage].steelWeight}: ${(beamLastResults.steelWeight * factor).toFixed(2)} ${unitName}`;

  showBeamAlert(message, "info", 5000);
}

// ========== تاریخچه ==========

// ========== تاریخچه ==========

function showBeamHistory() {
  const saved = JSON.parse(localStorage.getItem("beamCalculations") || "[]");
  const modalBody = document.getElementById("beamHistoryModalBody");
  const modalTitle = document.getElementById("historyModalTitle");

  if (!modalBody) return;

  if (modalTitle) {
    modalTitle.textContent = beamLanguages[currentBeamLanguage].history;
  }

  if (saved.length === 0) {
    modalBody.innerHTML = `<p class="text-center text-muted my-3">${beamLanguages[currentBeamLanguage].noHistory}</p>`;
  } else {
    let html = "";
    saved
      .slice()
      .reverse()
      .forEach((calc, index) => {
        const actualIndex = saved.length - 1 - index;
        const date = calc.date || new Date().toLocaleString();
        html += `
                <div class="history-item" onclick="loadBeamHistoryItem(${actualIndex})">
                    <div>
                        <small class="text-muted">${date}</small>
                        <div><strong>${calc.results?.beamVolume?.toFixed(2) || 0} m³</strong></div>
                    </div>
                    <div class="text-left">
                        <span class="badge" style="background-color: #fd7e14;">${calc.currency || "AFN"}</span>
                        <div>${formatBeamCurrency(calc.results?.totalCost || 0)}</div>
                    </div>
                </div>
            `;
      });
    modalBody.innerHTML = html;
  }

  // نمایش مودال با Bootstrap
  try {
    const modal = new bootstrap.Modal(
      document.getElementById("beamHistoryModal"),
    );
    modal.show();
  } catch (e) {
    console.error("خطا در نمایش مودال:", e);
  }
}

function loadBeamHistoryItem(index) {
  const saved = JSON.parse(localStorage.getItem("beamCalculations") || "[]");
  const calc = saved[index];

  if (!calc || !calc.results) return;

  // بستن مودال
  try {
    const modal = bootstrap.Modal.getInstance(
      document.getElementById("beamHistoryModal"),
    );
    if (modal) modal.hide();
  } catch (e) {
    console.error("خطا در بستن مودال:", e);
  }

  // تنظیم واحد پول
  if (calc.currency === "USD" && currentBeamCurrency === "AFN") {
    document.getElementById("beamCurrencySelect").value = "USD";
    changeBeamCurrencyType("USD");
  } else if (calc.currency === "AFN" && currentBeamCurrency === "USD") {
    document.getElementById("beamCurrencySelect").value = "AFN";
    changeBeamCurrencyType("AFN");
  }

  beamLastResults = calc.results;
  updateBeamResultsTables(beamLastResults);
  updateBeamChart(
    beamLastResults.cementCost,
    beamLastResults.sandCost,
    beamLastResults.aggregateCost,
    beamLastResults.steelCost,
    beamLastResults.formworkCost,
  );

  showBeamAlert(beamLanguages[currentBeamLanguage].loaded, "success");
}

function saveBeamCalculation() {
  if (!beamLastResults) {
    showBeamAlert(beamLanguages[currentBeamLanguage].warning, "warning");
    return;
  }

  const saved = JSON.parse(localStorage.getItem("beamCalculations") || "[]");
  const calculation = {
    date: new Date().toLocaleString(
      currentBeamLanguage === "eng" ? "en-US" : "fa-IR",
    ),
    results: { ...beamLastResults },
    currency: currentBeamCurrency,
  };

  saved.push(calculation);

  // محدود کردن به 30 مورد آخر
  if (saved.length > 30) {
    saved.splice(0, saved.length - 30);
  }

  localStorage.setItem("beamCalculations", JSON.stringify(saved));
  showBeamAlert(beamLanguages[currentBeamLanguage].saved, "success");
}

// ========== PDF ==========

function generateBeamPDF() {
  if (!beamLastResults) {
    showBeamAlert(beamLanguages[currentBeamLanguage].warning, "warning");
    return;
  }

  if (typeof html2pdf === "undefined") {
    showBeamAlert(beamLanguages[currentBeamLanguage].pdfError, "error");
    return;
  }

  const element = document.getElementById("calculator-card");
  if (!element) return;

  const opt = {
    margin: [0.5, 0.5, 0.5, 0.5],
    filename: `beam_calculation_${new Date().getTime()}.pdf`,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, logging: false },
    jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
  };

  showBeamAlert(beamLanguages[currentBeamLanguage].loading, "info", 2000);

  try {
    html2pdf().set(opt).from(element).save();
  } catch (error) {
    console.error("خطا در ساخت PDF:", error);
    showBeamAlert(beamLanguages[currentBeamLanguage].pdfError, "error");
  }
}

// ========== اشتراک‌گذاری ==========

function shareBeamResults() {
  if (!beamLastResults) {
    showBeamAlert(beamLanguages[currentBeamLanguage].warning, "warning");
    return;
  }

  const trans = beamLanguages[currentBeamLanguage];

  const text = `
🏗️ ${trans.appTitle}
📅 ${new Date().toLocaleString()}
==================
📐 ${trans.volume}: ${beamLastResults.beamVolume.toFixed(3)} m³
🏭 ${trans.cementBags}: ${beamLastResults.cementBags.toFixed(1)} ${trans.bags}
🪨 ${trans.sandVolume}: ${beamLastResults.sandVolume.toFixed(3)} m³
🪨 ${trans.aggregateVolume}: ${beamLastResults.aggregateVolume.toFixed(3)} m³
⚙️ ${trans.steelWeight} (${beamLastResults.steelRatio}%): ${beamLastResults.steelWeight.toFixed(0)} kg
⚖️ ${trans.concreteWeight}: ${beamLastResults.concreteWeight.toFixed(0)} kg
📏 ${trans.formwork}: ${beamLastResults.formworkArea.toFixed(2)} m²
==================
💰 ${trans.cementCost}: ${formatBeamCurrency(beamLastResults.cementCost)}
💰 ${trans.sandCost}: ${formatBeamCurrency(beamLastResults.sandCost)}
💰 ${trans.aggregateCost}: ${formatBeamCurrency(beamLastResults.aggregateCost)}
💰 ${trans.steelCost}: ${formatBeamCurrency(beamLastResults.steelCost)}
💰 ${trans.formworkCost}: ${formatBeamCurrency(beamLastResults.formworkCost)}
💵 ${trans.totalCost}: ${formatBeamCurrency(beamLastResults.totalCost)}
💵 ${trans.perCubicMeterCost}: ${formatBeamCurrency(beamLastResults.perM3Cost)}
==================
📱 ${trans.appTitle}
    `;

  if (navigator.share) {
    navigator
      .share({
        title: trans.appTitle,
        text: text,
      })
      .catch(() => copyBeamToClipboard(text));
  } else {
    copyBeamToClipboard(text);
  }
}

function copyBeamToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        showBeamAlert(beamLanguages[currentBeamLanguage].copied, "success");
      })
      .catch(() => {
        fallbackBeamCopy(text);
      });
  } else {
    fallbackBeamCopy(text);
  }
}

function fallbackBeamCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  try {
    document.execCommand("copy");
    showBeamAlert(beamLanguages[currentBeamLanguage].copied, "success");
  } catch (err) {
    prompt(beamLanguages[currentBeamLanguage].info, text);
  }

  document.body.removeChild(textarea);
}

// ========== مقداردهی اولیه ==========

document.addEventListener("DOMContentLoaded", function () {
  console.log("صفحه بیم کاملاً بارگذاری شد");

  // شروع تایمر
  updateBeamTime();
  setInterval(updateBeamTime, 1000);

  // تنظیم رویدادها
  setupBeamEventListeners();

  // بارگذاری زبان ذخیره شده
  const savedLang = localStorage.getItem("preferredBeamLanguage");
  if (savedLang && beamLanguages[savedLang]) {
    document.getElementById("beamLanguageSelect").value = savedLang;
    changeBeamLanguage(savedLang);
  }

  // بارگذاری واحد پول ذخیره شده
  const savedCurrency = localStorage.getItem("preferredBeamCurrency");
  if (savedCurrency) {
    document.getElementById("beamCurrencySelect").value = savedCurrency;
    changeBeamCurrencyType(savedCurrency);
  }

  // محاسبۀ اولیه
  setTimeout(() => {
    calculateBeam();

    // بارگذاری آخرین محاسبه
    try {
      const saved = JSON.parse(
        localStorage.getItem("beamCalculations") || "[]",
      );
      if (saved.length > 0) {
        const last = saved[saved.length - 1];
        if (last && last.currency && last.currency !== currentBeamCurrency) {
          document.getElementById("beamCurrencySelect").value = last.currency;
          changeBeamCurrencyType(last.currency);
        }
      }
    } catch (e) {
      console.error("خطا در بارگذاری تاریخچه:", e);
    }
  }, 200);
});

function setupBeamEventListeners() {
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
        calculateBeam();
      }
    });
  });

  // ذخیره انتخاب واحد پول
  const currencySelect = document.getElementById("beamCurrencySelect");
  if (currencySelect) {
    currencySelect.addEventListener("change", function () {
      localStorage.setItem("preferredBeamCurrency", this.value);
    });
  }
}
// ========== توابع سراسری برای فراخوانی از HTML ==========
window.toggleBeamDarkMode = toggleBeamDarkMode;
window.updateBeamExchangeRate = updateBeamExchangeRate;
window.changeBeamCurrencyType = changeBeamCurrencyType;
window.changeBeamLengthUnit = changeBeamLengthUnit;
window.loadBeamGradePreset = loadBeamGradePreset;
window.calculateBeam = calculateBeam;
window.convertBeamVolumeUnits = convertBeamVolumeUnits;
window.convertBeamWeightUnits = convertBeamWeightUnits;
window.showBeamHistory = showBeamHistory;
window.loadBeamHistoryItem = loadBeamHistoryItem;
window.saveBeamCalculation = saveBeamCalculation;
window.generateBeamPDF = generateBeamPDF;
window.shareBeamResults = shareBeamResults;
window.changeBeamLanguage = changeBeamLanguage;
