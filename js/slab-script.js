// ========== متغیرهای سراسری ==========
let currentSlabCurrency = "AFN";
let slabExchangeRate = 85;
let slabChart = null;
let slabLastResults = null;

// پریست‌هایگرید کانکریت
const gradePresets = {
  m15: { cement: 1, sand: 2, aggregate: 4, name: "M15" },
  m20: { cement: 1, sand: 1.5, aggregate: 3, name: "M20" },
  m25: { cement: 1, sand: 1, aggregate: 2, name: "M25" },
  m30: { cement: 1, sand: 0.75, aggregate: 1.5, name: "M30" },
};

// نرخ‌های تبدیل حجم
const volumeConversions = {
  m3: { factor: 1, name: { prs: "m³", pus: "m³", eng: "m³" } },
  ft3: { factor: 35.315, name: { prs: "ft³", pus: "ft³", eng: "ft³" } },
  yd3: { factor: 1.308, name: { prs: "yd³", pus: "yd³", eng: "yd³" } },
  brass: { factor: 0.1, name: { prs: "brass", pus: "brass", eng: "brass" } },
};

// نرخ‌های تبدیل وزن
const weightConversions = {
  kg: { factor: 1, name: { prs: "kg", pus: "kg", eng: "kg" } },
  lb: { factor: 2.20462, name: { prs: "lb", pus: "lb", eng: "lb" } },
  tonne: { factor: 0.001, name: { prs: "تن", pus: "ټنه", eng: "tonne" } },
  usTon: {
    factor: 0.00110231,
    name: { prs: "تن امریکایی", pus: "امریکايي ټنه", eng: "US ton" },
  },
};

// چگالی مواد (kg/m³)
const densities = {
  cement: 1440,
  sand: 1600,
  aggregate: 1550,
  concrete: 2400,
  steel: 7850,
  admixture: 1100,
};

// ========== توابع کمکی ==========

// نمایش زمان فعلی
function updateSlabTime() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const ampm =
    hours >= 12
      ? currentSlabLanguage === "eng"
        ? "PM"
        : currentSlabLanguage === "pus"
          ? "غ.م"
          : "ب.ظ"
      : currentSlabLanguage === "eng"
        ? "AM"
        : currentSlabLanguage === "pus"
          ? "غ.و"
          : "ق.ظ";
  const hour12 = hours % 12 || 12;
  const timeString = `${hour12}:${minutes.toString().padStart(2, "0")} ${ampm}`;
  const timeElement = document.getElementById("currentTime");
  if (timeElement) timeElement.textContent = timeString;
}

// نمایش هشدار
function showSlabAlert(message, type = "info", duration = 3000) {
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
function formatSlabCurrency(amount) {
  if (amount === undefined || amount === null) return "-";
  if (currentSlabCurrency === "AFN") {
    return amount.toFixed(2) + " ؋";
  } else {
    return "$" + amount.toFixed(2);
  }
}

// ========== توابع اصلی ==========

// تغییر نوع واحد پول
function changeSlabCurrencyType(type) {
  currentSlabCurrency = type;

  // به‌روزرسانی نمادها
  document
    .querySelectorAll(".currency-symbol, .currency-unit")
    .forEach((el) => {
      el.textContent = currentSlabCurrency === "AFN" ? "؋" : "$";
    });

  if (slabLastResults) {
    calculateSlab();
  }

  // ذخیره در localStorage
  localStorage.setItem("preferredSlabCurrency", type);
}

// حالت تاریک
function toggleSlabDarkMode() {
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
  if (slabChart) {
    const textColor = document.body.classList.contains("dark-mode")
      ? "#fff"
      : "#333";
    slabChart.options.plugins.legend.labels.color = textColor;
    slabChart.options.plugins.title.color = textColor;
    slabChart.update();
  }
}

// تغییر نرخ ارز
function updateSlabExchangeRate() {
  const rateInput = document.getElementById("exchangeRate");
  if (rateInput) {
    slabExchangeRate = parseFloat(rateInput.value) || 85;
    if (slabLastResults) {
      calculateSlab();
    }
  }
}

// تغییر واحد طول
function changeSlabLengthUnit() {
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
function loadGradePreset() {
  const grade = document.getElementById("concreteGrade").value;

  if (grade === "custom") return;

  const preset = gradePresets[grade];
  if (!preset) return;

  document.getElementById("cementRatio").value = preset.cement;
  document.getElementById("sandRatio").value = preset.sand;
  document.getElementById("aggregateRatio").value = preset.aggregate;

  showSlabAlert(slabLanguages[currentSlabLanguage].success, "success");
}

// ========== تابع اصلی محاسبه ==========

function calculateSlab() {
  console.log("محاسبه سلب شروع شد...");

  // گرفتن مقادیر
  let slabLength =
    parseFloat(document.getElementById("slabLength")?.value) || 0;
  let slabWidth = parseFloat(document.getElementById("slabWidth")?.value) || 0;
  let slabThickness =
    parseFloat(document.getElementById("slabThickness")?.value) || 0;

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
  const steelRate =
    parseFloat(document.getElementById("steelRate")?.value) || 0;
  const formworkRate =
    parseFloat(document.getElementById("formworkRate")?.value) || 0;

  const subtractArea =
    parseFloat(document.getElementById("subtractArea")?.value) || 0;

  // تبدیل واحد طول به متر
  const unit = document.getElementById("lengthUnit")?.value || "m";

  if (unit === "cm") {
    slabLength = slabLength / 100;
    slabWidth = slabWidth / 100;
    slabThickness = slabThickness / 100;
  } else if (unit === "ft") {
    slabLength = slabLength / 3.28084;
    slabWidth = slabWidth / 3.28084;
    slabThickness = slabThickness / 3.28084;
  }

  // اعتبارسنجی
  if (slabLength <= 0 || slabWidth <= 0 || slabThickness <= 0) {
    showSlabAlert(slabLanguages[currentSlabLanguage].error, "error");
    return;
  }

  if (cementRatio <= 0 || sandRatio <= 0 || aggregateRatio <= 0) {
    showSlabAlert(slabLanguages[currentSlabLanguage].error, "error");
    return;
  }

  // محاسبه حجم
  const slabArea = slabLength * slabWidth;
  let slabVolume = slabArea * slabThickness * quantity;

  if (subtractArea > 0) {
    const subtractVolume = subtractArea * slabThickness;
    slabVolume = Math.max(0, slabVolume - subtractVolume);
  }

  // حجم خشک
  const dryVolume = slabVolume * dryVolumeFactor;

  // مجموع نسبت‌ها
  const totalRatio = cementRatio + sandRatio + aggregateRatio;

  // حجم مواد
  const cementVolume = (cementRatio / totalRatio) * dryVolume;
  const sandVolume = (sandRatio / totalRatio) * dryVolume;
  const aggregateVolume = (aggregateRatio / totalRatio) * dryVolume;

  // وزن مواد
  const cementWeight = cementVolume * densities.cement;
  const sandWeight = sandVolume * densities.sand;
  const aggregateWeight = aggregateVolume * densities.aggregate;
  const concreteWeight = slabVolume * densities.concrete;

  // تعداد بوری‌های سیمنت
  const cementBags = cementWeight / cementBagWeight;

  // مقدار آب
  const waterVolume = (cementWeight * waterCementRatio) / 1000; // تبدیل به m³
  const waterWeight = waterVolume * 1000; // kg

  // مقدارadmixture
  const admixtureWeight = (cementWeight * admixturePercent) / 100;
  const admixtureVolume = admixtureWeight / densities.admixture;

  // مقدار فولاد (1% تقریبی)
  const steelWeight = concreteWeight * 0.01;
  const steelVolume = steelWeight / densities.steel;

  // فارم ورک
  const formworkArea = slabArea * quantity * 2; // دو طرف سلب

  // محاسبه قیمت‌ها
  let cementCost, sandCost, aggregateCost, steelCost, formworkCost, totalCost;

  if (currentSlabCurrency === "AFN") {
    cementCost = cementBags * cementBagRate;
    sandCost = sandVolume * sandRate;
    aggregateCost = aggregateVolume * aggregateRate;
    steelCost = steelWeight * steelRate;
    formworkCost = formworkArea * formworkRate;
  } else {
    cementCost = (cementBags * cementBagRate) / slabExchangeRate;
    sandCost = (sandVolume * sandRate) / slabExchangeRate;
    aggregateCost = (aggregateVolume * aggregateRate) / slabExchangeRate;
    steelCost = (steelWeight * steelRate) / slabExchangeRate;
    formworkCost = (formworkArea * formworkRate) / slabExchangeRate;
  }

  const materialsCost =
    cementCost + sandCost + aggregateCost + steelCost + formworkCost;
  const concreteCost = cementCost + sandCost + aggregateCost;
  const perM3Cost = slabVolume > 0 ? materialsCost / slabVolume : 0;
  totalCost = materialsCost;

  // ذخیره نتایج
  slabLastResults = {
    slabVolume,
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

  console.log("نتایج سلب:", slabLastResults);

  // به‌روزرسانی جداول
  updateSlabResultsTables(slabLastResults);

  // به‌روزرسانی نمودار
  setTimeout(
    () =>
      updateSlabChart(
        cementCost,
        sandCost,
        aggregateCost,
        steelCost,
        formworkCost,
      ),
    100,
  );

  showSlabAlert(slabLanguages[currentSlabLanguage].success, "success");
}

// ========== به‌روزرسانی جداول ==========

function updateSlabResultsTables(results) {
  if (!results) return;

  // جدول حجم
  document.getElementById("volume").textContent = results.slabVolume.toFixed(3);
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
  document.getElementById("concreteCost").textContent = formatSlabCurrency(
    results.concreteCost,
  );
  document.getElementById("cementCost").textContent = formatSlabCurrency(
    results.cementCost,
  );
  document.getElementById("sandCost").textContent = formatSlabCurrency(
    results.sandCost,
  );
  document.getElementById("aggregateCost").textContent = formatSlabCurrency(
    results.aggregateCost,
  );
  document.getElementById("steelCost").textContent = formatSlabCurrency(
    results.steelCost,
  );
  document.getElementById("formworkCost").textContent = formatSlabCurrency(
    results.formworkCost,
  );
  document.getElementById("perM3Cost").textContent = formatSlabCurrency(
    results.perM3Cost,
  );
  document.getElementById("totalCost").textContent = formatSlabCurrency(
    results.totalCost,
  );
}

// ========== نمودار ==========

function updateSlabChart(
  cementCost,
  sandCost,
  aggregateCost,
  steelCost,
  formworkCost,
) {
  const canvas = document.getElementById("slabCostChart");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  if (slabChart) {
    slabChart.destroy();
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

  const trans = slabLanguages[currentSlabLanguage];

  slabChart = new Chart(ctx, {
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
              return `${label}: ${formatSlabCurrency(value)} (${percentage}%)`;
            },
          },
        },
      },
    },
  });
}

// ========== تبدیل واحدها ==========

let currentVolumeUnit = "m3";
let currentWeightUnit = "kg";

function convertSlabVolumeUnits() {
  if (!slabLastResults) {
    showSlabAlert(slabLanguages[currentSlabLanguage].warning, "warning");
    return;
  }

  const units = ["m3", "ft3", "yd3", "brass"];
  const nextIndex = (units.indexOf(currentVolumeUnit) + 1) % units.length;
  currentVolumeUnit = units[nextIndex];

  const conv = volumeConversions[currentVolumeUnit];
  const unitName = conv.name[currentSlabLanguage];
  const factor = conv.factor;

  const message =
    `${slabLanguages[currentSlabLanguage].clickToConvertVolume}:\n\n` +
    `${slabLanguages[currentSlabLanguage].volume}: ${(slabLastResults.slabVolume * factor).toFixed(3)} ${unitName}\n` +
    `${slabLanguages[currentSlabLanguage].dryVolume}: ${(slabLastResults.dryVolume * factor).toFixed(3)} ${unitName}\n` +
    `${slabLanguages[currentSlabLanguage].cementVolume}: ${(slabLastResults.cementVolume * factor).toFixed(3)} ${unitName}\n` +
    `${slabLanguages[currentSlabLanguage].sandVolume}: ${(slabLastResults.sandVolume * factor).toFixed(3)} ${unitName}\n` +
    `${slabLanguages[currentSlabLanguage].aggregateVolume}: ${(slabLastResults.aggregateVolume * factor).toFixed(3)} ${unitName}`;

  showSlabAlert(message, "info", 5000);
}

function convertSlabWeightUnits() {
  if (!slabLastResults) {
    showSlabAlert(slabLanguages[currentSlabLanguage].warning, "warning");
    return;
  }

  const units = ["kg", "lb", "tonne", "usTon"];
  const nextIndex = (units.indexOf(currentWeightUnit) + 1) % units.length;
  currentWeightUnit = units[nextIndex];

  const conv = weightConversions[currentWeightUnit];
  const unitName = conv.name[currentSlabLanguage];
  const factor = conv.factor;

  const message =
    `${slabLanguages[currentSlabLanguage].clickToConvertWeight}:\n\n` +
    `${slabLanguages[currentSlabLanguage].concreteWeight}: ${(slabLastResults.concreteWeight * factor).toFixed(2)} ${unitName}\n` +
    `${slabLanguages[currentSlabLanguage].cementWeight}: ${(slabLastResults.cementWeight * factor).toFixed(2)} ${unitName}\n` +
    `${slabLanguages[currentSlabLanguage].sandWeight}: ${(slabLastResults.sandWeight * factor).toFixed(2)} ${unitName}\n` +
    `${slabLanguages[currentSlabLanguage].aggregateWeight}: ${(slabLastResults.aggregateWeight * factor).toFixed(2)} ${unitName}\n` +
    `${slabLanguages[currentSlabLanguage].steelWeight}: ${(slabLastResults.steelWeight * factor).toFixed(2)} ${unitName}`;

  showSlabAlert(message, "info", 5000);
}

// ========== تاریخچه ==========

// ========== تاریخچه ==========

function showSlabHistory() {
  const saved = JSON.parse(localStorage.getItem("slabCalculations") || "[]");
  const modalBody = document.getElementById("slabHistoryModalBody");
  const modalTitle = document.getElementById("historyModalTitle");

  if (!modalBody) return;

  if (modalTitle) {
    modalTitle.textContent = slabLanguages[currentSlabLanguage].history;
  }

  if (saved.length === 0) {
    modalBody.innerHTML = `<p class="text-center text-muted my-3">${slabLanguages[currentSlabLanguage].noHistory}</p>`;
  } else {
    let html = "";
    saved
      .slice()
      .reverse()
      .forEach((calc, index) => {
        const actualIndex = saved.length - 1 - index;
        const date = calc.date || new Date().toLocaleString();
        html += `
                <div class="history-item" onclick="loadSlabHistoryItem(${actualIndex})">
                    <div>
                        <small class="text-muted">${date}</small>
                        <div><strong>${calc.results?.slabVolume?.toFixed(2) || 0} m³</strong></div>
                    </div>
                    <div class="text-left">
                        <span class="badge bg-primary">${calc.currency || "AFN"}</span>
                        <div>${formatSlabCurrency(calc.results?.totalCost || 0)}</div>
                    </div>
                </div>
            `;
      });
    modalBody.innerHTML = html;
  }

  // نمایش مودال با Bootstrap
  try {
    const modal = new bootstrap.Modal(
      document.getElementById("slabHistoryModal"),
    );
    modal.show();
  } catch (e) {
    console.error("خطا در نمایش مودال:", e);
  }
}

function loadSlabHistoryItem(index) {
  const saved = JSON.parse(localStorage.getItem("slabCalculations") || "[]");
  const calc = saved[index];

  if (!calc || !calc.results) return;

  // بستن مودال
  try {
    const modal = bootstrap.Modal.getInstance(
      document.getElementById("slabHistoryModal"),
    );
    if (modal) modal.hide();
  } catch (e) {
    console.error("خطا در بستن مودال:", e);
  }

  // تنظیم واحد پول
  if (calc.currency === "USD" && currentSlabCurrency === "AFN") {
    document.getElementById("slabCurrencySelect").value = "USD";
    changeSlabCurrencyType("USD");
  } else if (calc.currency === "AFN" && currentSlabCurrency === "USD") {
    document.getElementById("slabCurrencySelect").value = "AFN";
    changeSlabCurrencyType("AFN");
  }

  slabLastResults = calc.results;
  updateSlabResultsTables(slabLastResults);
  updateSlabChart(
    slabLastResults.cementCost,
    slabLastResults.sandCost,
    slabLastResults.aggregateCost,
    slabLastResults.steelCost,
    slabLastResults.formworkCost,
  );

  showSlabAlert(slabLanguages[currentSlabLanguage].loaded, "success");
}

function saveSlabCalculation() {
  if (!slabLastResults) {
    showSlabAlert(slabLanguages[currentSlabLanguage].warning, "warning");
    return;
  }

  const saved = JSON.parse(localStorage.getItem("slabCalculations") || "[]");
  const calculation = {
    date: new Date().toLocaleString(
      currentSlabLanguage === "eng" ? "en-US" : "fa-IR",
    ),
    results: { ...slabLastResults },
    currency: currentSlabCurrency,
  };

  saved.push(calculation);

  // محدود کردن به 30 مورد آخر
  if (saved.length > 30) {
    saved.splice(0, saved.length - 30);
  }

  localStorage.setItem("slabCalculations", JSON.stringify(saved));
  showSlabAlert(slabLanguages[currentSlabLanguage].saved, "success");
}
// ========== PDF ==========

function generateSlabPDF() {
  if (!slabLastResults) {
    showSlabAlert(slabLanguages[currentSlabLanguage].warning, "warning");
    return;
  }

  if (typeof html2pdf === "undefined") {
    showSlabAlert(slabLanguages[currentSlabLanguage].pdfError, "error");
    return;
  }

  const element = document.getElementById("calculator-card");
  if (!element) return;

  const opt = {
    margin: [0.5, 0.5, 0.5, 0.5],
    filename: `slab_calculation_${new Date().getTime()}.pdf`,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, logging: false },
    jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
  };

  showSlabAlert(slabLanguages[currentSlabLanguage].loading, "info", 2000);

  try {
    html2pdf().set(opt).from(element).save();
  } catch (error) {
    console.error("خطا در ساخت PDF:", error);
    showSlabAlert(slabLanguages[currentSlabLanguage].pdfError, "error");
  }
}

// ========== اشتراک‌گذاری ==========

function shareSlabResults() {
  if (!slabLastResults) {
    showSlabAlert(slabLanguages[currentSlabLanguage].warning, "warning");
    return;
  }

  const trans = slabLanguages[currentSlabLanguage];

  const text = `
🏗️ ${trans.appTitle}
📅 ${new Date().toLocaleString()}
==================
📐 ${trans.volume}: ${slabLastResults.slabVolume.toFixed(3)} m³
🏭 ${trans.cementBags}: ${slabLastResults.cementBags.toFixed(1)} ${trans.bags}
🪨 ${trans.sandVolume}: ${slabLastResults.sandVolume.toFixed(3)} m³
🪨 ${trans.aggregateVolume}: ${slabLastResults.aggregateVolume.toFixed(3)} m³
⚙️ ${trans.steelWeight}: ${slabLastResults.steelWeight.toFixed(0)} kg
⚖️ ${trans.concreteWeight}: ${slabLastResults.concreteWeight.toFixed(0)} kg
==================
💰 ${trans.cementCost}: ${formatSlabCurrency(slabLastResults.cementCost)}
💰 ${trans.sandCost}: ${formatSlabCurrency(slabLastResults.sandCost)}
💰 ${trans.aggregateCost}: ${formatSlabCurrency(slabLastResults.aggregateCost)}
💰 ${trans.steelCost}: ${formatSlabCurrency(slabLastResults.steelCost)}
💰 ${trans.formworkCost}: ${formatSlabCurrency(slabLastResults.formworkCost)}
💵 ${trans.totalCost}: ${formatSlabCurrency(slabLastResults.totalCost)}
💵 ${trans.perCubicMeterCost}: ${formatSlabCurrency(slabLastResults.perM3Cost)}
==================
📱 ${trans.appTitle}
    `;

  if (navigator.share) {
    navigator
      .share({
        title: trans.appTitle,
        text: text,
      })
      .catch(() => copySlabToClipboard(text));
  } else {
    copySlabToClipboard(text);
  }
}

function copySlabToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        showSlabAlert(slabLanguages[currentSlabLanguage].copied, "success");
      })
      .catch(() => {
        fallbackSlabCopy(text);
      });
  } else {
    fallbackSlabCopy(text);
  }
}

function fallbackSlabCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  try {
    document.execCommand("copy");
    showSlabAlert(slabLanguages[currentSlabLanguage].copied, "success");
  } catch (err) {
    prompt(slabLanguages[currentSlabLanguage].info, text);
  }

  document.body.removeChild(textarea);
}
// ========== مقداردهی اولیه ==========

document.addEventListener("DOMContentLoaded", function () {
  console.log("صفحه سلب کاملاً بارگذاری شد");

  // شروع تایمر
  updateSlabTime();
  setInterval(updateSlabTime, 1000);

  // تنظیم رویدادها
  setupSlabEventListeners();

  // بارگذاری زبان ذخیره شده
  const savedLang = localStorage.getItem("preferredSlabLanguage");
  if (savedLang && slabLanguages[savedLang]) {
    document.getElementById("slabLanguageSelect").value = savedLang;
    changeSlabLanguage(savedLang);
  }

  // بارگذاری واحد پول ذخیره شده
  const savedCurrency = localStorage.getItem("preferredSlabCurrency");
  if (savedCurrency) {
    document.getElementById("slabCurrencySelect").value = savedCurrency;
    changeSlabCurrencyType(savedCurrency);
  }

  // محاسبۀ اولیه
  setTimeout(() => {
    calculateSlab();

    // بارگذاری آخرین محاسبه
    try {
      const saved = JSON.parse(
        localStorage.getItem("slabCalculations") || "[]",
      );
      if (saved.length > 0) {
        const last = saved[saved.length - 1];
        if (last && last.currency && last.currency !== currentSlabCurrency) {
          document.getElementById("slabCurrencySelect").value = last.currency;
          changeSlabCurrencyType(last.currency);
        }
      }
    } catch (e) {
      console.error("خطا در بارگذاری تاریخچه:", e);
    }
  }, 200);
});

function setupSlabEventListeners() {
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
        calculateSlab();
      }
    });
  });

  // ذخیره انتخاب واحد پول
  const currencySelect = document.getElementById("slabCurrencySelect");
  if (currencySelect) {
    currencySelect.addEventListener("change", function () {
      localStorage.setItem("preferredSlabCurrency", this.value);
    });
  }
}

// ========== توابع سراسری برای فراخوانی از HTML ==========
window.toggleSlabDarkMode = toggleSlabDarkMode;
window.updateSlabExchangeRate = updateSlabExchangeRate;
window.changeSlabCurrencyType = changeSlabCurrencyType;
window.changeSlabLengthUnit = changeSlabLengthUnit;
window.loadGradePreset = loadGradePreset;
window.calculateSlab = calculateSlab;
window.convertSlabVolumeUnits = convertSlabVolumeUnits;
window.convertSlabWeightUnits = convertSlabWeightUnits;
window.showSlabHistory = showSlabHistory;
window.loadSlabHistoryItem = loadSlabHistoryItem;
window.saveSlabCalculation = saveSlabCalculation;
window.generateSlabPDF = generateSlabPDF;
window.shareSlabResults = shareSlabResults;
window.changeSlabLanguage = changeSlabLanguage;
