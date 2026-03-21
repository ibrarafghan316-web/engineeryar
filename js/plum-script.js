// ========== متغیرهای سراسری ==========
let currentPlumCurrency = "AFN";
let plumExchangeRate = 85;
let plumLastResults = null;

// پریست‌هایگرید کانکریت
const plumGradePresets = {
  m10: { cement: 1, sand: 3, aggregate: 6, name: "M10" },
  m15: { cement: 1, sand: 2, aggregate: 4, name: "M15" },
  m20: { cement: 1, sand: 1.5, aggregate: 3, name: "M20" },
  m25: { cement: 1, sand: 1, aggregate: 2, name: "M25" },
};

// چگالی انواع سنگ (kg/m³)
const stoneDensities = {
  granite: 2700,
  basalt: 2900,
  limestone: 2500,
  quartzite: 2650,
};

// نرخ‌های تبدیل حجم
const plumVolumeConversions = {
  m3: { factor: 1, name: { prs: "m³", pus: "m³", eng: "m³" } },
  ft3: { factor: 35.315, name: { prs: "ft³", pus: "ft³", eng: "ft³" } },
  yd3: { factor: 1.308, name: { prs: "yd³", pus: "yd³", eng: "yd³" } },
  brass: { factor: 0.1, name: { prs: "brass", pus: "brass", eng: "brass" } },
};

// نرخ‌های تبدیل وزن
const plumWeightConversions = {
  kg: { factor: 1, name: { prs: "kg", pus: "kg", eng: "kg" } },
  tonne: { factor: 0.001, name: { prs: "تن", pus: "ټنه", eng: "tonne" } },
  lb: { factor: 2.20462, name: { prs: "lb", pus: "lb", eng: "lb" } },
};

// چگالی مواد (kg/m³)
const plumDensities = {
  cement: 1440,
  sand: 1600,
  aggregate: 1550,
  concrete: 2400,
};

// ========== توابع کمکی ==========

// نمایش زمان فعلی
function updatePlumTime() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const ampm =
    hours >= 12
      ? currentPlumLanguage === "eng"
        ? "PM"
        : currentPlumLanguage === "pus"
          ? "غ.م"
          : "ب.ظ"
      : currentPlumLanguage === "eng"
        ? "AM"
        : currentPlumLanguage === "pus"
          ? "غ.و"
          : "ق.ظ";
  const hour12 = hours % 12 || 12;
  const timeString = `${hour12}:${minutes.toString().padStart(2, "0")} ${ampm}`;
  const timeElement = document.getElementById("currentTime");
  if (timeElement) timeElement.textContent = timeString;
}

// نمایش هشدار
function showPlumAlert(message, type = "info", duration = 3000) {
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
function formatPlumCurrency(amount) {
  if (amount === undefined || amount === null) return "-";
  if (currentPlumCurrency === "AFN") {
    return amount.toFixed(2) + " ؋";
  } else {
    return "$" + amount.toFixed(2);
  }
}

// ========== توابع اصلی ==========

// تغییر نوع واحد پول
function changePlumCurrencyType(type) {
  currentPlumCurrency = type;

  // به‌روزرسانی نمادها
  document
    .querySelectorAll(".currency-symbol, .currency-unit")
    .forEach((el) => {
      el.textContent = currentPlumCurrency === "AFN" ? "؋" : "$";
    });

  if (plumLastResults) {
    calculatePlum();
  }

  // ذخیره در localStorage
  localStorage.setItem("preferredPlumCurrency", type);
}

// حالت تاریک
function togglePlumDarkMode() {
  document.body.classList.toggle("dark-mode");
  const icon = document.querySelector("#darkModeToggle i");
  if (icon) {
    if (document.body.classList.contains("dark-mode")) {
      icon.className = "fas fa-sun";
    } else {
      icon.className = "fas fa-moon";
    }
  }
}

// تغییر نرخ ارز
function updatePlumExchangeRate() {
  const rateInput = document.getElementById("exchangeRate");
  if (rateInput) {
    plumExchangeRate = parseFloat(rateInput.value) || 85;
    if (plumLastResults) {
      calculatePlum();
    }
  }
}

// تغییر واحد طول
function changePlumLengthUnit() {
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

// به‌روزرسانی چگالی سنگ
function updatePlumDensity() {
  const type = document.getElementById("plumType").value;
  const density = stoneDensities[type] || 2650;
  document.getElementById("plumDensity").value = density;
}

// بارگذاری پریستگرید
function loadGradePreset() {
  const grade = document.getElementById("concreteGrade").value;

  if (grade === "custom") return;

  const preset = plumGradePresets[grade];
  if (!preset) return;

  document.getElementById("cementRatio").value = preset.cement;
  document.getElementById("sandRatio").value = preset.sand;
  document.getElementById("aggregateRatio").value = preset.aggregate;

  showPlumAlert(plumLanguages[currentPlumLanguage].success, "success");
}

// ========== تابع اصلی محاسبه ==========

function calculatePlum() {
  console.log("محاسبه پلم کانکریت شروع شد...");

  // گرفتن مقادیر
  let foundationLength =
    parseFloat(document.getElementById("foundationLength")?.value) || 0;
  let foundationWidth =
    parseFloat(document.getElementById("foundationWidth")?.value) || 0;
  let foundationDepth =
    parseFloat(document.getElementById("foundationDepth")?.value) || 0;

  const quantity = parseFloat(document.getElementById("quantity")?.value) || 1;
  const plumPercentage =
    parseFloat(document.getElementById("plumPercentage")?.value) || 35;
  const plumSize =
    parseFloat(document.getElementById("plumSize")?.value) || 200;
  const plumDensity =
    parseFloat(document.getElementById("plumDensity")?.value) || 2650;
  const plumSpacing =
    parseFloat(document.getElementById("plumSpacing")?.value) || 150;

  const cementRatio =
    parseFloat(document.getElementById("cementRatio")?.value) || 0;
  const sandRatio =
    parseFloat(document.getElementById("sandRatio")?.value) || 0;
  const aggregateRatio =
    parseFloat(document.getElementById("aggregateRatio")?.value) || 0;

  const dryVolumeFactor =
    parseFloat(document.getElementById("dryVolume")?.value) || 1.52;
  const cementBagWeight =
    parseFloat(document.getElementById("cementBagWeight")?.value) || 50;
  const waterCementRatio =
    parseFloat(document.getElementById("waterCementRatio")?.value) || 0.6;

  const cementBagRate =
    parseFloat(document.getElementById("cementBagRate")?.value) || 0;
  const sandRate = parseFloat(document.getElementById("sandRate")?.value) || 0;
  const aggregateRate =
    parseFloat(document.getElementById("aggregateRate")?.value) || 0;
  const plumRate = parseFloat(document.getElementById("plumRate")?.value) || 0;
  const concreteRate =
    parseFloat(document.getElementById("concreteRate")?.value) || 0;

  // تبدیل واحد طول به متر
  const unit = document.getElementById("lengthUnit")?.value || "m";

  if (unit === "cm") {
    foundationLength = foundationLength / 100;
    foundationWidth = foundationWidth / 100;
    foundationDepth = foundationDepth / 100;
  } else if (unit === "ft") {
    foundationLength = foundationLength / 3.28084;
    foundationWidth = foundationWidth / 3.28084;
    foundationDepth = foundationDepth / 3.28084;
  }

  // اعتبارسنجی
  if (foundationLength <= 0 || foundationWidth <= 0 || foundationDepth <= 0) {
    showPlumAlert(plumLanguages[currentPlumLanguage].error, "error");
    return;
  }

  if (cementRatio <= 0 || sandRatio <= 0 || aggregateRatio <= 0) {
    showPlumAlert(plumLanguages[currentPlumLanguage].error, "error");
    return;
  }

  // محاسبه حجم کل
  const totalVolume =
    foundationLength * foundationWidth * foundationDepth * quantity;

  // حجم سنگ (پلم)
  const plumVolume = totalVolume * (plumPercentage / 100);

  // حجم کانکریت
  const concreteVolume = totalVolume - plumVolume;

  // حجم خشک کانکریت
  const dryConcreteVolume = concreteVolume * dryVolumeFactor;

  // مجموع نسبت‌ها
  const totalRatio = cementRatio + sandRatio + aggregateRatio;

  // حجم مواد
  const cementVolume = (cementRatio / totalRatio) * dryConcreteVolume;
  const sandVolume = (sandRatio / totalRatio) * dryConcreteVolume;
  const aggregateVolume = (aggregateRatio / totalRatio) * dryConcreteVolume;

  // وزن مواد
  const cementWeight = cementVolume * plumDensities.cement;
  const sandWeight = sandVolume * plumDensities.sand;
  const aggregateWeight = aggregateVolume * plumDensities.aggregate;
  const concreteWeight = concreteVolume * plumDensities.concrete;
  const plumWeight = plumVolume * plumDensity;
  const totalWeight = concreteWeight + plumWeight;

  // تعداد بوری‌های سیمنت
  const cementBags = cementWeight / cementBagWeight;

  // تعداد سنگ‌ها (تقریبی)
  const plumSizeM = plumSize / 1000; // mm به m
  const singlePlumVolume = plumSizeM * plumSizeM * plumSizeM; // حجم تقریبی یک سنگ مکعبی
  const numberOfPlums = Math.ceil(plumVolume / singlePlumVolume);

  // محاسبه قیمت‌ها
  let cementCost,
    sandCost,
    aggregateCost,
    plumMaterialCost,
    concreteMaterialCost,
    totalCost;

  if (currentPlumCurrency === "AFN") {
    cementCost = cementBags * cementBagRate;
    sandCost = sandVolume * sandRate;
    aggregateCost = aggregateVolume * aggregateRate;
    plumMaterialCost = (plumWeight / 1000) * plumRate; // قیمت بر حسب تن
    concreteMaterialCost = concreteVolume * concreteRate;
  } else {
    cementCost = (cementBags * cementBagRate) / plumExchangeRate;
    sandCost = (sandVolume * sandRate) / plumExchangeRate;
    aggregateCost = (aggregateVolume * aggregateRate) / plumExchangeRate;
    plumMaterialCost = ((plumWeight / 1000) * plumRate) / plumExchangeRate;
    concreteMaterialCost = (concreteVolume * concreteRate) / plumExchangeRate;
  }

  totalCost =
    cementCost +
    sandCost +
    aggregateCost +
    plumMaterialCost +
    concreteMaterialCost;

  // ذخیره نتایج
  plumLastResults = {
    totalVolume,
    plumVolume,
    concreteVolume,
    dryConcreteVolume,
    cementVolume,
    sandVolume,
    aggregateVolume,
    cementBags,
    numberOfPlums,
    concreteWeight,
    cementWeight,
    sandWeight,
    aggregateWeight,
    plumWeight,
    totalWeight,
    concreteCost: concreteMaterialCost,
    cementCost,
    sandCost,
    aggregateCost,
    plumCost: plumMaterialCost,
    totalCost,
  };

  console.log("نتایج پلم کانکریت:", plumLastResults);

  // به‌روزرسانی جداول
  updatePlumResultsTables(plumLastResults);

  showPlumAlert(plumLanguages[currentPlumLanguage].success, "success");
}

// ========== به‌روزرسانی جداول ==========

function updatePlumResultsTables(results) {
  if (!results) return;

  // جدول حجم
  document.getElementById("totalVolume").textContent =
    results.totalVolume.toFixed(3);
  document.getElementById("plumVolume").textContent =
    results.plumVolume.toFixed(3);
  document.getElementById("concreteVolume").textContent =
    results.concreteVolume.toFixed(3);
  document.getElementById("dryConcreteVolume").textContent =
    results.dryConcreteVolume.toFixed(3);
  document.getElementById("cementVolume").textContent =
    results.cementVolume.toFixed(3);
  document.getElementById("sandVolume").textContent =
    results.sandVolume.toFixed(3);
  document.getElementById("aggregateVolume").textContent =
    results.aggregateVolume.toFixed(3);
  document.getElementById("cementBags").textContent =
    results.cementBags.toFixed(1);
  document.getElementById("numberOfPlums").textContent = results.numberOfPlums;

  // جدول وزن
  document.getElementById("concreteWeight").textContent =
    results.concreteWeight.toFixed(0);
  document.getElementById("cementWeight").textContent =
    results.cementWeight.toFixed(0);
  document.getElementById("sandWeight").textContent =
    results.sandWeight.toFixed(0);
  document.getElementById("aggregateWeight").textContent =
    results.aggregateWeight.toFixed(0);
  document.getElementById("plumWeight").textContent =
    results.plumWeight.toFixed(0);
  document.getElementById("totalWeight").textContent =
    results.totalWeight.toFixed(0);

  // جدول قیمت
  document.getElementById("concreteCost").textContent = formatPlumCurrency(
    results.concreteCost,
  );
  document.getElementById("cementCost").textContent = formatPlumCurrency(
    results.cementCost,
  );
  document.getElementById("sandCost").textContent = formatPlumCurrency(
    results.sandCost,
  );
  document.getElementById("aggregateCost").textContent = formatPlumCurrency(
    results.aggregateCost,
  );
  document.getElementById("plumCost").textContent = formatPlumCurrency(
    results.plumCost,
  );
  document.getElementById("totalCost").textContent = formatPlumCurrency(
    results.totalCost,
  );
}

// ========== تبدیل واحدها ==========

let currentPlumVolumeUnit = "m3";
let currentPlumWeightUnit = "kg";

function convertPlumVolumeUnits() {
  if (!plumLastResults) {
    showPlumAlert(plumLanguages[currentPlumLanguage].warning, "warning");
    return;
  }

  const units = ["m3", "ft3", "yd3", "brass"];
  const nextIndex = (units.indexOf(currentPlumVolumeUnit) + 1) % units.length;
  currentPlumVolumeUnit = units[nextIndex];

  const conv = plumVolumeConversions[currentPlumVolumeUnit];
  const unitName = conv.name[currentPlumLanguage];
  const factor = conv.factor;

  const message =
    `${plumLanguages[currentPlumLanguage].clickToConvertVolume}:\n\n` +
    `${plumLanguages[currentPlumLanguage].totalVolume}: ${(plumLastResults.totalVolume * factor).toFixed(3)} ${unitName}\n` +
    `${plumLanguages[currentPlumLanguage].plumVolume}: ${(plumLastResults.plumVolume * factor).toFixed(3)} ${unitName}\n` +
    `${plumLanguages[currentPlumLanguage].concreteVolume}: ${(plumLastResults.concreteVolume * factor).toFixed(3)} ${unitName}\n` +
    `${plumLanguages[currentPlumLanguage].cementVolume}: ${(plumLastResults.cementVolume * factor).toFixed(3)} ${unitName}\n` +
    `${plumLanguages[currentPlumLanguage].sandVolume}: ${(plumLastResults.sandVolume * factor).toFixed(3)} ${unitName}\n` +
    `${plumLanguages[currentPlumLanguage].aggregateVolume}: ${(plumLastResults.aggregateVolume * factor).toFixed(3)} ${unitName}`;

  showPlumAlert(message, "info", 5000);
}

function convertPlumWeightUnits() {
  if (!plumLastResults) {
    showPlumAlert(plumLanguages[currentPlumLanguage].warning, "warning");
    return;
  }

  const units = ["kg", "tonne", "lb"];
  const nextIndex = (units.indexOf(currentPlumWeightUnit) + 1) % units.length;
  currentPlumWeightUnit = units[nextIndex];

  const conv = plumWeightConversions[currentPlumWeightUnit];
  const unitName = conv.name[currentPlumLanguage];
  const factor = conv.factor;

  const message =
    `${plumLanguages[currentPlumLanguage].clickToConvertWeight}:\n\n` +
    `${plumLanguages[currentPlumLanguage].concreteWeight}: ${(plumLastResults.concreteWeight * factor).toFixed(2)} ${unitName}\n` +
    `${plumLanguages[currentPlumLanguage].cementWeight}: ${(plumLastResults.cementWeight * factor).toFixed(2)} ${unitName}\n` +
    `${plumLanguages[currentPlumLanguage].sandWeight}: ${(plumLastResults.sandWeight * factor).toFixed(2)} ${unitName}\n` +
    `${plumLanguages[currentPlumLanguage].aggregateWeight}: ${(plumLastResults.aggregateWeight * factor).toFixed(2)} ${unitName}\n` +
    `${plumLanguages[currentPlumLanguage].plumWeight}: ${(plumLastResults.plumWeight * factor).toFixed(2)} ${unitName}\n` +
    `${plumLanguages[currentPlumLanguage].totalWeight}: ${(plumLastResults.totalWeight * factor).toFixed(2)} ${unitName}`;

  showPlumAlert(message, "info", 5000);
}

// ========== تاریخچه ==========

function showPlumHistory() {
  const saved = JSON.parse(localStorage.getItem("plumCalculations") || "[]");
  const modalBody = document.getElementById("plumHistoryModalBody");
  const modalTitle = document.getElementById("historyModalTitle");

  if (!modalBody) return;

  if (modalTitle) {
    modalTitle.textContent = plumLanguages[currentPlumLanguage].history;
  }

  if (saved.length === 0) {
    modalBody.innerHTML = `<p class="text-center text-muted my-3">${plumLanguages[currentPlumLanguage].noHistory}</p>`;
  } else {
    let html = "";
    saved
      .slice()
      .reverse()
      .forEach((calc, index) => {
        const actualIndex = saved.length - 1 - index;
        const date = calc.date || new Date().toLocaleString();
        html += `
                <div class="history-item" onclick="loadPlumHistoryItem(${actualIndex})">
                    <div>
                        <small class="text-muted">${date}</small>
                        <div><strong>${calc.results?.totalVolume?.toFixed(2) || 0} m³</strong></div>
                        <div><small>Plum: ${calc.results?.plumPercentage || 35}%</small></div>
                    </div>
                    <div class="text-left">
                        <span class="badge" style="background-color: #7f8c8d;">${calc.currency || "AFN"}</span>
                        <div>${formatPlumCurrency(calc.results?.totalCost || 0)}</div>
                    </div>
                </div>
            `;
      });
    modalBody.innerHTML = html;
  }

  // نمایش مودال با Bootstrap
  try {
    const modal = new bootstrap.Modal(
      document.getElementById("plumHistoryModal"),
    );
    modal.show();
  } catch (e) {
    console.error("خطا در نمایش مودال:", e);
  }
}

function loadPlumHistoryItem(index) {
  const saved = JSON.parse(localStorage.getItem("plumCalculations") || "[]");
  const calc = saved[index];

  if (!calc || !calc.results) return;

  // بستن مودال
  try {
    const modal = bootstrap.Modal.getInstance(
      document.getElementById("plumHistoryModal"),
    );
    if (modal) modal.hide();
  } catch (e) {
    console.error("خطا در بستن مودال:", e);
  }

  // تنظیم واحد پول
  if (calc.currency === "USD" && currentPlumCurrency === "AFN") {
    document.getElementById("plumCurrencySelect").value = "USD";
    changePlumCurrencyType("USD");
  } else if (calc.currency === "AFN" && currentPlumCurrency === "USD") {
    document.getElementById("plumCurrencySelect").value = "AFN";
    changePlumCurrencyType("AFN");
  }

  plumLastResults = calc.results;
  updatePlumResultsTables(plumLastResults);

  showPlumAlert(plumLanguages[currentPlumLanguage].loaded, "success");
}

function savePlumCalculation() {
  if (!plumLastResults) {
    showPlumAlert(plumLanguages[currentPlumLanguage].warning, "warning");
    return;
  }

  const saved = JSON.parse(localStorage.getItem("plumCalculations") || "[]");
  const calculation = {
    date: new Date().toLocaleString(
      currentPlumLanguage === "eng" ? "en-US" : "fa-IR",
    ),
    results: { ...plumLastResults },
    currency: currentPlumCurrency,
    plumPercentage: document.getElementById("plumPercentage")?.value || 35,
  };

  saved.push(calculation);

  // محدود کردن به 30 مورد آخر
  if (saved.length > 30) {
    saved.splice(0, saved.length - 30);
  }

  localStorage.setItem("plumCalculations", JSON.stringify(saved));
  showPlumAlert(plumLanguages[currentPlumLanguage].saved, "success");
}

// ========== PDF ==========

function generatePlumPDF() {
  if (!plumLastResults) {
    showPlumAlert(plumLanguages[currentPlumLanguage].warning, "warning");
    return;
  }

  if (typeof html2pdf === "undefined") {
    showPlumAlert(plumLanguages[currentPlumLanguage].pdfError, "error");
    return;
  }

  const element = document.getElementById("calculator-card");
  if (!element) return;

  const opt = {
    margin: [0.5, 0.5, 0.5, 0.5],
    filename: `plum_concrete_calculation_${new Date().getTime()}.pdf`,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, logging: false },
    jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
  };

  showPlumAlert(plumLanguages[currentPlumLanguage].loading, "info", 2000);

  try {
    html2pdf().set(opt).from(element).save();
  } catch (error) {
    console.error("خطا در ساخت PDF:", error);
    showPlumAlert(plumLanguages[currentPlumLanguage].pdfError, "error");
  }
}

// ========== اشتراک‌گذاری ==========

function sharePlumResults() {
  if (!plumLastResults) {
    showPlumAlert(plumLanguages[currentPlumLanguage].warning, "warning");
    return;
  }

  const trans = plumLanguages[currentPlumLanguage];

  const text = `
🪨 ${trans.appTitle}
📅 ${new Date().toLocaleString()}
==================
📦 ${trans.totalVolume}: ${plumLastResults.totalVolume.toFixed(3)} m³
🪨 ${trans.plumVolume}: ${plumLastResults.plumVolume.toFixed(3)} m³
🧱 ${trans.concreteVolume}: ${plumLastResults.concreteVolume.toFixed(3)} m³
🏭 ${trans.cementBags}: ${plumLastResults.cementBags.toFixed(1)} ${trans.bags}
⚖️ ${trans.totalWeight}: ${(plumLastResults.totalWeight / 1000).toFixed(2)} tonnes
==================
💰 ${trans.cementCost}: ${formatPlumCurrency(plumLastResults.cementCost)}
💰 ${trans.sandCost}: ${formatPlumCurrency(plumLastResults.sandCost)}
💰 ${trans.aggregateCost}: ${formatPlumCurrency(plumLastResults.aggregateCost)}
💰 ${trans.plumCost}: ${formatPlumCurrency(plumLastResults.plumCost)}
💰 ${trans.concreteCost}: ${formatPlumCurrency(plumLastResults.concreteCost)}
💵 ${trans.totalCost}: ${formatPlumCurrency(plumLastResults.totalCost)}
==================
📱 ${trans.appTitle}
    `;

  if (navigator.share) {
    navigator
      .share({
        title: trans.appTitle,
        text: text,
      })
      .catch(() => copyPlumToClipboard(text));
  } else {
    copyPlumToClipboard(text);
  }
}

function copyPlumToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        showPlumAlert(plumLanguages[currentPlumLanguage].copied, "success");
      })
      .catch(() => {
        fallbackPlumCopy(text);
      });
  } else {
    fallbackPlumCopy(text);
  }
}

function fallbackPlumCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  try {
    document.execCommand("copy");
    showPlumAlert(plumLanguages[currentPlumLanguage].copied, "success");
  } catch (err) {
    prompt(plumLanguages[currentPlumLanguage].info, text);
  }

  document.body.removeChild(textarea);
}

// ========== مقداردهی اولیه ==========

document.addEventListener("DOMContentLoaded", function () {
  console.log("صفحه پلم کانکریت کاملاً بارگذاری شد");

  // شروع تایمر
  updatePlumTime();
  setInterval(updatePlumTime, 1000);

  // تنظیم رویدادها
  setupPlumEventListeners();

  // بارگذاری زبان ذخیره شده
  const savedLang = localStorage.getItem("preferredPlumLanguage");
  if (savedLang && plumLanguages[savedLang]) {
    document.getElementById("plumLanguageSelect").value = savedLang;
    changePlumLanguage(savedLang);
  }

  // بارگذاری واحد پول ذخیره شده
  const savedCurrency = localStorage.getItem("preferredPlumCurrency");
  if (savedCurrency) {
    document.getElementById("plumCurrencySelect").value = savedCurrency;
    changePlumCurrencyType(savedCurrency);
  }

  // تنظیم چگالی اولیه
  updatePlumDensity();

  // محاسبۀ اولیه
  setTimeout(() => {
    calculatePlum();

    // بارگذاری آخرین محاسبه
    try {
      const saved = JSON.parse(
        localStorage.getItem("plumCalculations") || "[]",
      );
      if (saved.length > 0) {
        const last = saved[saved.length - 1];
        if (last && last.currency && last.currency !== currentPlumCurrency) {
          document.getElementById("plumCurrencySelect").value = last.currency;
          changePlumCurrencyType(last.currency);
        }
      }
    } catch (e) {
      console.error("خطا در بارگذاری تاریخچه:", e);
    }
  }, 200);
});

function setupPlumEventListeners() {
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
        calculatePlum();
      }
    });
  });

  // ذخیره انتخاب واحد پول
  const currencySelect = document.getElementById("plumCurrencySelect");
  if (currencySelect) {
    currencySelect.addEventListener("change", function () {
      localStorage.setItem("preferredPlumCurrency", this.value);
    });
  }

  // تغییر چگالی با انتخاب نوع سنگ
  const plumTypeSelect = document.getElementById("plumType");
  if (plumTypeSelect) {
    plumTypeSelect.addEventListener("change", updatePlumDensity);
  }
}

// ========== توابع سراسری برای فراخوانی از HTML ==========
window.togglePlumDarkMode = togglePlumDarkMode;
window.updatePlumExchangeRate = updatePlumExchangeRate;
window.changePlumCurrencyType = changePlumCurrencyType;
window.changePlumLengthUnit = changePlumLengthUnit;
window.updatePlumDensity = updatePlumDensity;
window.loadGradePreset = loadGradePreset;
window.calculatePlum = calculatePlum;
window.convertPlumVolumeUnits = convertPlumVolumeUnits;
window.convertPlumWeightUnits = convertPlumWeightUnits;
window.showPlumHistory = showPlumHistory;
window.loadPlumHistoryItem = loadPlumHistoryItem;
window.savePlumCalculation = savePlumCalculation;
window.generatePlumPDF = generatePlumPDF;
window.sharePlumResults = sharePlumResults;
window.changePlumLanguage = changePlumLanguage;
