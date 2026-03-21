// ========== متغیرهای سراسری ==========
let currentDepthCurrency = "AFN"; // برای سازگاری
let depthLastResults = null;

// پریست‌های خاک (بر اساس نوع خاک)
const soilPresets = {
  softClay: {
    bearing: 80,
    unitWeight: 16,
    angle: 0,
    cohesion: 30,
    name: { prs: "خاک رس نرم", pus: "نرمه خټه", eng: "Soft Clay" },
  },
  stiffClay: {
    bearing: 200,
    unitWeight: 18,
    angle: 5,
    cohesion: 80,
    name: { prs: "خاک رس سخت", pus: "سخته خټه", eng: "Stiff Clay" },
  },
  looseSand: {
    bearing: 120,
    unitWeight: 15,
    angle: 30,
    cohesion: 0,
    name: { prs: "شن سست", pus: "سست شګه", eng: "Loose Sand" },
  },
  denseSand: {
    bearing: 300,
    unitWeight: 19,
    angle: 38,
    cohesion: 0,
    name: { prs: "شن متراکم", pus: "ګڼه شګه", eng: "Dense Sand" },
  },
  gravel: {
    bearing: 400,
    unitWeight: 20,
    angle: 40,
    cohesion: 0,
    name: { prs: "جغل", pus: "جغل", eng: "Gravel" },
  },
  rock: {
    bearing: 1000,
    unitWeight: 24,
    angle: 45,
    cohesion: 100,
    name: { prs: "سنگ", pus: "ډبره", eng: "Rock" },
  },
};

// نرخ‌های تبدیل واحد طول
const depthConversions = {
  m: { factor: 1, name: { prs: "m", pus: "m", eng: "m" } },
  cm: { factor: 100, name: { prs: "cm", pus: "cm", eng: "cm" } },
  ft: { factor: 3.28084, name: { prs: "ft", pus: "ft", eng: "ft" } },
};

// ========== توابع کمکی ==========

// نمایش زمان فعلی
function updateDepthTime() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const ampm =
    hours >= 12
      ? currentDepthLanguage === "eng"
        ? "PM"
        : currentDepthLanguage === "pus"
          ? "غ.م"
          : "ب.ظ"
      : currentDepthLanguage === "eng"
        ? "AM"
        : currentDepthLanguage === "pus"
          ? "غ.و"
          : "ق.ظ";
  const hour12 = hours % 12 || 12;
  const timeString = `${hour12}:${minutes.toString().padStart(2, "0")} ${ampm}`;
  const timeElement = document.getElementById("currentTime");
  if (timeElement) timeElement.textContent = timeString;
}

// نمایش هشدار
function showDepthAlert(message, type = "info", duration = 3000) {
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

// ========== توابع اصلی ==========

// حالت تاریک
function toggleDepthDarkMode() {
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

// تغییر واحد طول
function changeDepthLengthUnit() {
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

// به‌روزرسانی پریست خاک
function updateSoilPreset() {
  const soilType = document.getElementById("soilType").value;
  const preset = soilPresets[soilType];

  if (preset) {
    document.getElementById("bearingCapacity").value = preset.bearing;
    document.getElementById("unitWeight").value = preset.unitWeight;
    document.getElementById("angleOfRepose").value = preset.angle;
    document.getElementById("cohesion").value = preset.cohesion;
  }
}

// به‌روزرسانی نوع پی
function updateFoundationType() {
  // این تابع برای تغییرات احتمالی در آینده
}

// به‌روزرسانی فرمول
function updateFormula() {
  // این تابع برای تغییرات احتمالی در آینده
}

// ========== تابع اصلی محاسبه ==========

function calculateDepth() {
  console.log("محاسبه عمق تهداب شروع شد...");

  // گرفتن مقادیر
  let bearingCapacity =
    parseFloat(document.getElementById("bearingCapacity")?.value) || 0;
  let unitWeight =
    parseFloat(document.getElementById("unitWeight")?.value) || 0;
  let angleOfRepose =
    parseFloat(document.getElementById("angleOfRepose")?.value) || 0;
  let cohesion = parseFloat(document.getElementById("cohesion")?.value) || 0;
  let surcharge = parseFloat(document.getElementById("surcharge")?.value) || 0;
  let columnLoad =
    parseFloat(document.getElementById("columnLoad")?.value) || 0;
  let columnSize =
    parseFloat(document.getElementById("columnSize")?.value) || 0;
  let footingWidth =
    parseFloat(document.getElementById("footingWidth")?.value) || 0;
  let safetyFactor =
    parseFloat(document.getElementById("safetyFactor")?.value) || 3;
  let waterTableDepth =
    parseFloat(document.getElementById("waterTableDepth")?.value) || 5;

  const formulaType =
    document.getElementById("formulaType")?.value || "rankine";
  const foundationType =
    document.getElementById("foundationType")?.value || "isolated";

  // تبدیل واحد طول به متر
  const unit = document.getElementById("lengthUnit")?.value || "m";

  if (unit === "cm") {
    columnSize = columnSize / 100;
    footingWidth = footingWidth / 100;
    waterTableDepth = waterTableDepth / 100;
  } else if (unit === "ft") {
    columnSize = columnSize / 3.28084;
    footingWidth = footingWidth / 3.28084;
    waterTableDepth = waterTableDepth / 3.28084;
  }

  // اعتبارسنجی
  if (bearingCapacity <= 0 || unitWeight <= 0 || columnLoad <= 0) {
    showDepthAlert(depthLanguages[currentDepthLanguage].error, "error");
    return;
  }

  // محاسبه ظرفیت باربری مجاز
  const safeBearingCapacity = bearingCapacity / safetyFactor;

  // محاسبه مساحت پی مورد نیاز
  let footingArea = columnLoad / safeBearingCapacity;

  // اگر عرض پی داده شده، از آن استفاده کن
  if (footingWidth > 0) {
    footingArea = footingWidth * footingWidth; // برای سادگی، پی مربع فرض می‌شود
  }

  // محاسبه عمق تهداب بر اساس فرمول رانکین
  let minDepth = 0;
  let recommendedDepth = 0;
  let settlement = 0;

  if (formulaType === "rankine") {
    // فرمول رانکین: Df = (q/γ) × [(1-sinφ)/(1+sinφ)]²
    const phi = (angleOfRepose * Math.PI) / 180; // تبدیل به رادیان
    const sinPhi = Math.sin(phi);

    // ضریب فشار فعال رانکین
    const ka = Math.pow((1 - sinPhi) / (1 + sinPhi), 2);

    // عمق حداقل
    minDepth = (bearingCapacity / unitWeight) * ka;

    // عمق توصیه شده با در نظر گرفتن بار اضافی و سطح آب
    let depthFactor = 1.0;

    // تأثیر سطح آب زیرزمینی
    if (waterTableDepth < minDepth) {
      depthFactor *= 1.2; // افزایش 20 درصدی عمق
    }

    // تأثیر چسبندگی خاک
    if (cohesion > 0) {
      depthFactor *= 0.9; // کاهش 10 درصدی عمق (چسبندگی کمک می‌کند)
    }

    recommendedDepth = (minDepth * depthFactor * safetyFactor) / 2;

    // نشست تقریبی (فرمول ساده شده)
    settlement = columnLoad / footingArea / 1000; // میلی‌متر
  } else if (formulaType === "terzaghi") {
    // فرمول ساده شده ترزاقی
    minDepth = (bearingCapacity / unitWeight) * 0.5;
    recommendedDepth = (minDepth * safetyFactor) / 1.5;
    settlement = columnLoad / footingArea / 800;
  } else {
    // فرمول ساده شده مایرهوف
    minDepth = (bearingCapacity / unitWeight) * 0.4;
    recommendedDepth = (minDepth * safetyFactor) / 1.8;
    settlement = columnLoad / footingArea / 1200;
  }

  // حداقل عمق توصیه شده (حداقل 0.5 متر)
  recommendedDepth = Math.max(recommendedDepth, 0.5);

  // ذخیره نتایج
  depthLastResults = {
    minDepth,
    recommendedDepth,
    safeBearingCapacity,
    footingArea,
    settlement,
    formulaType,
    foundationType,
  };

  console.log("نتایج عمق تهداب:", depthLastResults);

  // به‌روزرسانی جدول
  updateDepthResultsTables(depthLastResults);

  showDepthAlert(depthLanguages[currentDepthLanguage].success, "success");
}

// ========== به‌روزرسانی جدول ==========

function updateDepthResultsTables(results) {
  if (!results) return;

  document.getElementById("minimumDepth").textContent =
    results.minDepth.toFixed(2);
  document.getElementById("recommendedDepth").textContent =
    results.recommendedDepth.toFixed(2);
  document.getElementById("safeBearingCapacity").textContent =
    results.safeBearingCapacity.toFixed(0);
  document.getElementById("footingArea").textContent =
    results.footingArea.toFixed(2);
  document.getElementById("settlement").textContent =
    results.settlement.toFixed(1);
}

// ========== تبدیل واحدها ==========

let currentDepthUnit = "m";

function convertDepthUnits() {
  if (!depthLastResults) {
    showDepthAlert(depthLanguages[currentDepthLanguage].warning, "warning");
    return;
  }

  const units = ["m", "cm", "ft"];
  const nextIndex = (units.indexOf(currentDepthUnit) + 1) % units.length;
  currentDepthUnit = units[nextIndex];

  const conv = depthConversions[currentDepthUnit];
  const unitName = conv.name[currentDepthLanguage];
  const factor = conv.factor;

  // به‌روزرسانی نمایش واحد در جدول
  document.querySelectorAll(".depth-unit").forEach((el) => {
    el.textContent = unitName;
  });

  // به‌روزرسانی مقادیر عمق
  document.getElementById("minimumDepth").textContent = (
    depthLastResults.minDepth * factor
  ).toFixed(2);
  document.getElementById("recommendedDepth").textContent = (
    depthLastResults.recommendedDepth * factor
  ).toFixed(2);

  // به‌روزرسانی بج‌ها
  const badges = document.querySelectorAll(".unit-badge");
  badges.forEach((badge) => {
    badge.textContent = unitName;
  });

  showDepthAlert(
    `${depthLanguages[currentDepthLanguage].clickToConvert}: ${unitName}`,
    "info",
    2000,
  );
}

// ========== تاریخچه ==========

function showDepthHistory() {
  const saved = JSON.parse(localStorage.getItem("depthCalculations") || "[]");
  const modalBody = document.getElementById("depthHistoryModalBody");
  const modalTitle = document.getElementById("historyModalTitle");

  if (!modalBody) return;

  if (modalTitle) {
    modalTitle.textContent = depthLanguages[currentDepthLanguage].history;
  }

  if (saved.length === 0) {
    modalBody.innerHTML = `<p class="text-center text-muted my-3">${depthLanguages[currentDepthLanguage].noHistory}</p>`;
  } else {
    let html = "";
    saved
      .slice()
      .reverse()
      .forEach((calc, index) => {
        const actualIndex = saved.length - 1 - index;
        const date = calc.date || new Date().toLocaleString();
        html += `
                <div class="history-item" onclick="loadDepthHistoryItem(${actualIndex})">
                    <div>
                        <small class="text-muted">${date}</small>
                        <div><strong>Df = ${calc.results?.recommendedDepth?.toFixed(2) || 0} m</strong></div>
                        <div><small>Qa = ${calc.results?.safeBearingCapacity?.toFixed(0) || 0} kPa</small></div>
                    </div>
                    <div class="text-left">
                        <span class="badge" style="background-color: #8B4513;">${calc.formula || "R"}</span>
                    </div>
                </div>
            `;
      });
    modalBody.innerHTML = html;
  }

  // نمایش مودال با Bootstrap
  try {
    const modal = new bootstrap.Modal(
      document.getElementById("depthHistoryModal"),
    );
    modal.show();
  } catch (e) {
    console.error("خطا در نمایش مودال:", e);
  }
}

function loadDepthHistoryItem(index) {
  const saved = JSON.parse(localStorage.getItem("depthCalculations") || "[]");
  const calc = saved[index];

  if (!calc || !calc.results) return;

  // بستن مودال
  try {
    const modal = bootstrap.Modal.getInstance(
      document.getElementById("depthHistoryModal"),
    );
    if (modal) modal.hide();
  } catch (e) {
    console.error("خطا در بستن مودال:", e);
  }

  depthLastResults = calc.results;
  updateDepthResultsTables(depthLastResults);

  showDepthAlert(depthLanguages[currentDepthLanguage].loaded, "success");
}

function saveDepthCalculation() {
  if (!depthLastResults) {
    showDepthAlert(depthLanguages[currentDepthLanguage].warning, "warning");
    return;
  }

  const saved = JSON.parse(localStorage.getItem("depthCalculations") || "[]");
  const calculation = {
    date: new Date().toLocaleString(
      currentDepthLanguage === "eng" ? "en-US" : "fa-IR",
    ),
    results: { ...depthLastResults },
    formula: document.getElementById("formulaType")?.value || "rankine",
  };

  saved.push(calculation);

  // محدود کردن به 30 مورد آخر
  if (saved.length > 30) {
    saved.splice(0, saved.length - 30);
  }

  localStorage.setItem("depthCalculations", JSON.stringify(saved));
  showDepthAlert(depthLanguages[currentDepthLanguage].saved, "success");
}

// ========== PDF ==========

function generateDepthPDF() {
  if (!depthLastResults) {
    showDepthAlert(depthLanguages[currentDepthLanguage].warning, "warning");
    return;
  }

  if (typeof html2pdf === "undefined") {
    showDepthAlert(depthLanguages[currentDepthLanguage].pdfError, "error");
    return;
  }

  const element = document.getElementById("calculator-card");
  if (!element) return;

  const opt = {
    margin: [0.5, 0.5, 0.5, 0.5],
    filename: `depth_calculation_${new Date().getTime()}.pdf`,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, logging: false },
    jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
  };

  showDepthAlert(depthLanguages[currentDepthLanguage].loading, "info", 2000);

  try {
    html2pdf().set(opt).from(element).save();
  } catch (error) {
    console.error("خطا در ساخت PDF:", error);
    showDepthAlert(depthLanguages[currentDepthLanguage].pdfError, "error");
  }
}

// ========== اشتراک‌گذاری ==========

function shareDepthResults() {
  if (!depthLastResults) {
    showDepthAlert(depthLanguages[currentDepthLanguage].warning, "warning");
    return;
  }

  const trans = depthLanguages[currentDepthLanguage];

  const formulaMap = {
    rankine: "Rankine",
    terzaghi: "Terzaghi",
    meyerhof: "Meyerhof",
  };

  const text = `
🏗️ ${trans.appTitle} (${formulaMap[depthLastResults.formulaType]})
📅 ${new Date().toLocaleString()}
==================
📏 ${trans.minimumDepth}: ${depthLastResults.minDepth.toFixed(2)} m
📐 ${trans.recommendedDepth}: ${depthLastResults.recommendedDepth.toFixed(2)} m
⚖️ ${trans.safeBearingCapacity}: ${depthLastResults.safeBearingCapacity.toFixed(0)} kPa
📊 ${trans.footingArea}: ${depthLastResults.footingArea.toFixed(2)} m²
📉 ${trans.settlement}: ${depthLastResults.settlement.toFixed(1)} mm
==================
📱 ${trans.appTitle}
    `;

  if (navigator.share) {
    navigator
      .share({
        title: trans.appTitle,
        text: text,
      })
      .catch(() => copyDepthToClipboard(text));
  } else {
    copyDepthToClipboard(text);
  }
}

function copyDepthToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        showDepthAlert(depthLanguages[currentDepthLanguage].copied, "success");
      })
      .catch(() => {
        fallbackDepthCopy(text);
      });
  } else {
    fallbackDepthCopy(text);
  }
}

function fallbackDepthCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  try {
    document.execCommand("copy");
    showDepthAlert(depthLanguages[currentDepthLanguage].copied, "success");
  } catch (err) {
    prompt(depthLanguages[currentDepthLanguage].info, text);
  }

  document.body.removeChild(textarea);
}

// ========== مقداردهی اولیه ==========

document.addEventListener("DOMContentLoaded", function () {
  console.log("صفحه عمق تهداب کاملاً بارگذاری شد");

  // شروع تایمر
  updateDepthTime();
  setInterval(updateDepthTime, 1000);

  // تنظیم رویدادها
  setupDepthEventListeners();

  // بارگذاری زبان ذخیره شده
  const savedLang = localStorage.getItem("preferredDepthLanguage");
  if (savedLang && depthLanguages[savedLang]) {
    document.getElementById("depthLanguageSelect").value = savedLang;
    changeDepthLanguage(savedLang);
  }

  // محاسبۀ اولیه
  setTimeout(() => {
    calculateDepth();

    // بارگذاری آخرین محاسبه
    try {
      const saved = JSON.parse(
        localStorage.getItem("depthCalculations") || "[]",
      );
      if (saved.length > 0) {
        const last = saved[saved.length - 1];
        if (last && last.results) {
          // فقط نمایش
        }
      }
    } catch (e) {
      console.error("خطا در بارگذاری تاریخچه:", e);
    }
  }, 200);
});

function setupDepthEventListeners() {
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
        calculateDepth();
      }
    });
  });
}

// ========== توابع سراسری برای فراخوانی از HTML ==========
window.toggleDepthDarkMode = toggleDepthDarkMode;
window.changeDepthLengthUnit = changeDepthLengthUnit;
window.updateSoilPreset = updateSoilPreset;
window.updateFoundationType = updateFoundationType;
window.updateFormula = updateFormula;
window.calculateDepth = calculateDepth;
window.convertDepthUnits = convertDepthUnits;
window.showDepthHistory = showDepthHistory;
window.loadDepthHistoryItem = loadDepthHistoryItem;
window.saveDepthCalculation = saveDepthCalculation;
window.generateDepthPDF = generateDepthPDF;
window.shareDepthResults = shareDepthResults;
window.changeDepthLanguage = changeDepthLanguage;
