// ========== متغیرهای سراسری ==========
let currentCubeTestCurrency = "AFN"; // برای سازگاری
let cubeTestLastResults = null;

// نرخ‌های تبدیل واحد مقاومت
const strengthConversions = {
  nmm2: { factor: 1, name: { prs: "N/mm²", pus: "N/mm²", eng: "N/mm²" } },
  mpa: { factor: 1, name: { prs: "MPa", pus: "MPa", eng: "MPa" } },
  psi: { factor: 145.038, name: { prs: "psi", pus: "psi", eng: "psi" } },
};

// استانداردهای پذیرش بر اساس گریبد کانکریت (مقادیر تقریبی بر اساس IS 456 و ACI)
const acceptanceCriteria = {
  15: { minIndividual: 13.5, minAverage: 19, description: "M15" },
  20: { minIndividual: 18, minAverage: 24, description: "M20" },
  25: { minIndividual: 22.5, minAverage: 29, description: "M25" },
  30: { minIndividual: 27, minAverage: 34, description: "M30" },
  35: { minIndividual: 31.5, minAverage: 39, description: "M35" },
  40: { minIndividual: 36, minAverage: 44, description: "M40" },
};

// ========== توابع کمکی ==========

// نمایش زمان فعلی
function updateCubeTestTime() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const ampm =
    hours >= 12
      ? currentCubeTestLanguage === "eng"
        ? "PM"
        : currentCubeTestLanguage === "pus"
          ? "غ.م"
          : "ب.ظ"
      : currentCubeTestLanguage === "eng"
        ? "AM"
        : currentCubeTestLanguage === "pus"
          ? "غ.و"
          : "ق.ظ";
  const hour12 = hours % 12 || 12;
  const timeString = `${hour12}:${minutes.toString().padStart(2, "0")} ${ampm}`;
  const timeElement = document.getElementById("currentTime");
  if (timeElement) timeElement.textContent = timeString;
}

// نمایش هشدار
function showCubeTestAlert(message, type = "info", duration = 3000) {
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
function toggleCubeTestDarkMode() {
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

// به‌روزرسانی اندازه مکعب
function updateCubeSize() {
  // این تابع برای تغییرات احتمالی
}

// ========== تابع اصلی محاسبه ==========

function calculateCubeTest() {
  console.log("محاسبه آزمایش مکعب شروع شد...");

  // گرفتن مقادیر
  const cubeSize =
    parseFloat(document.getElementById("cubeSize")?.value) || 150;
  const load1 = parseFloat(document.getElementById("load1")?.value) || 0;
  const load2 = parseFloat(document.getElementById("load2")?.value) || 0;
  const load3 = parseFloat(document.getElementById("load3")?.value) || 0;
  const targetGrade =
    parseFloat(document.getElementById("targetGrade")?.value) || 20;

  // اعتبارسنجی
  if (load1 <= 0 || load2 <= 0 || load3 <= 0) {
    showCubeTestAlert(
      cubeTestLanguages[currentCubeTestLanguage].error,
      "error",
    );
    return;
  }

  // محاسبه مساحت مقطع (بر حسب mm²)
  const area = cubeSize * cubeSize;

  // تبدیل بار از kN به N و محاسبه مقاومت فشاری
  const strength1 = (load1 * 1000) / area; // N/mm²
  const strength2 = (load2 * 1000) / area;
  const strength3 = (load3 * 1000) / area;

  // محاسبه میانگین
  const avgStrength = (strength1 + strength2 + strength3) / 3;

  // محاسبه انحراف معیار
  const squaredDiffs = [
    Math.pow(strength1 - avgStrength, 2),
    Math.pow(strength2 - avgStrength, 2),
    Math.pow(strength3 - avgStrength, 2),
  ];
  const variance = squaredDiffs.reduce((a, b) => a + b, 0) / 3;
  const stdDev = Math.sqrt(variance);

  // بررسی معیار پذیرش
  const criteria = acceptanceCriteria[targetGrade] || acceptanceCriteria[20];
  const minIndividual = criteria.minIndividual;
  const minAverage = criteria.minAverage;

  const allIndividualOk =
    strength1 >= minIndividual &&
    strength2 >= minIndividual &&
    strength3 >= minIndividual;
  const averageOk = avgStrength >= minAverage;

  let acceptance = "";
  let status = "";
  let statusClass = "";

  if (allIndividualOk && averageOk) {
    acceptance = `✓ تمام نمونه‌ها ≥ ${minIndividual} N/mm² و میانگین ≥ ${minAverage} N/mm²`;
    status = cubeTestLanguages[currentCubeTestLanguage].accepted;
    statusClass = "accepted";
  } else if (!allIndividualOk && averageOk) {
    acceptance = `⚠ یک یا دو نمونه کمتر از ${minIndividual} N/mm² ولی میانگین ≥ ${minAverage} N/mm²`;
    status = cubeTestLanguages[currentCubeTestLanguage].marginal;
    statusClass = "marginal";
  } else {
    acceptance = `✗ میانگین کمتر از ${minAverage} N/mm²`;
    status = cubeTestLanguages[currentCubeTestLanguage].rejected;
    statusClass = "rejected";
  }

  // ذخیره نتایج
  cubeTestLastResults = {
    area,
    strength1,
    strength2,
    strength3,
    avgStrength,
    stdDev,
    targetGrade,
    acceptance,
    status,
    statusClass,
  };

  console.log("نتایج آزمایش مکعب:", cubeTestLastResults);

  // به‌روزرسانی جدول
  updateCubeTestResultsTables(cubeTestLastResults);

  showCubeTestAlert(
    cubeTestLanguages[currentCubeTestLanguage].success,
    "success",
  );
}

// ========== به‌روزرسانی جدول ==========

function updateCubeTestResultsTables(results) {
  if (!results) return;

  document.getElementById("area").textContent = results.area;
  document.getElementById("strength1").textContent =
    results.strength1.toFixed(2);
  document.getElementById("strength2").textContent =
    results.strength2.toFixed(2);
  document.getElementById("strength3").textContent =
    results.strength3.toFixed(2);
  document.getElementById("avgStrength").textContent =
    results.avgStrength.toFixed(2);
  document.getElementById("stdDev").textContent = results.stdDev.toFixed(2);
  document.getElementById("acceptance").textContent = results.acceptance;

  const statusCell = document.getElementById("status");
  statusCell.textContent = results.status;
  statusCell.className = "status-cell " + results.statusClass;
}

// ========== تبدیل واحدها ==========

let currentStrengthUnit = "nmm2";

function convertCubeTestUnits() {
  if (!cubeTestLastResults) {
    showCubeTestAlert(
      cubeTestLanguages[currentCubeTestLanguage].warning,
      "warning",
    );
    return;
  }

  const units = ["nmm2", "mpa", "psi"];
  const nextIndex = (units.indexOf(currentStrengthUnit) + 1) % units.length;
  currentStrengthUnit = units[nextIndex];

  const conv = strengthConversions[currentStrengthUnit];
  const unitName = conv.name[currentCubeTestLanguage];
  const factor = conv.factor;

  // به‌روزرسانی نمایش واحد در جدول
  document.querySelectorAll(".strength-unit").forEach((el) => {
    el.textContent = unitName;
  });

  // به‌روزرسانی مقادیر مقاومت
  document.getElementById("strength1").textContent = (
    cubeTestLastResults.strength1 * factor
  ).toFixed(2);
  document.getElementById("strength2").textContent = (
    cubeTestLastResults.strength2 * factor
  ).toFixed(2);
  document.getElementById("strength3").textContent = (
    cubeTestLastResults.strength3 * factor
  ).toFixed(2);
  document.getElementById("avgStrength").textContent = (
    cubeTestLastResults.avgStrength * factor
  ).toFixed(2);
  document.getElementById("stdDev").textContent = (
    cubeTestLastResults.stdDev * factor
  ).toFixed(2);

  // به‌روزرسانی بج‌ها
  const badges = document.querySelectorAll(".unit-badge");
  badges.forEach((badge) => {
    badge.textContent = unitName;
  });

  showCubeTestAlert(
    `${cubeTestLanguages[currentCubeTestLanguage].clickToConvert}: ${unitName}`,
    "info",
    2000,
  );
}

// ========== تاریخچه ==========

function showCubeTestHistory() {
  const saved = JSON.parse(
    localStorage.getItem("cubeTestCalculations") || "[]",
  );
  const modalBody = document.getElementById("cubeTestHistoryModalBody");
  const modalTitle = document.getElementById("historyModalTitle");

  if (!modalBody) return;

  if (modalTitle) {
    modalTitle.textContent = cubeTestLanguages[currentCubeTestLanguage].history;
  }

  if (saved.length === 0) {
    modalBody.innerHTML = `<p class="text-center text-muted my-3">${cubeTestLanguages[currentCubeTestLanguage].noHistory}</p>`;
  } else {
    let html = "";
    saved
      .slice()
      .reverse()
      .forEach((calc, index) => {
        const actualIndex = saved.length - 1 - index;
        const date = calc.date || new Date().toLocaleString();
        html += `
                <div class="history-item" onclick="loadCubeTestHistoryItem(${actualIndex})">
                    <div>
                        <small class="text-muted">${date}</small>
                        <div><strong>fck = ${calc.results?.avgStrength?.toFixed(2) || 0} MPa</strong></div>
                        <div><small>${calc.results?.status || ""}</small></div>
                    </div>
                    <div class="text-left">
                        <span class="badge" style="background-color: #3498db;">${calc.id || "Cube"}</span>
                    </div>
                </div>
            `;
      });
    modalBody.innerHTML = html;
  }

  // نمایش مودال با Bootstrap
  try {
    const modal = new bootstrap.Modal(
      document.getElementById("cubeTestHistoryModal"),
    );
    modal.show();
  } catch (e) {
    console.error("خطا در نمایش مودال:", e);
  }
}

function loadCubeTestHistoryItem(index) {
  const saved = JSON.parse(
    localStorage.getItem("cubeTestCalculations") || "[]",
  );
  const calc = saved[index];

  if (!calc || !calc.results) return;

  // بستن مودال
  try {
    const modal = bootstrap.Modal.getInstance(
      document.getElementById("cubeTestHistoryModal"),
    );
    if (modal) modal.hide();
  } catch (e) {
    console.error("خطا در بستن مودال:", e);
  }

  cubeTestLastResults = calc.results;
  updateCubeTestResultsTables(cubeTestLastResults);

  showCubeTestAlert(
    cubeTestLanguages[currentCubeTestLanguage].loaded,
    "success",
  );
}

function saveCubeTestCalculation() {
  if (!cubeTestLastResults) {
    showCubeTestAlert(
      cubeTestLanguages[currentCubeTestLanguage].warning,
      "warning",
    );
    return;
  }

  const saved = JSON.parse(
    localStorage.getItem("cubeTestCalculations") || "[]",
  );
  const calculation = {
    date: new Date().toLocaleString(
      currentCubeTestLanguage === "eng" ? "en-US" : "fa-IR",
    ),
    results: { ...cubeTestLastResults },
    id: document.getElementById("cubeId")?.value || "Cube",
  };

  saved.push(calculation);

  // محدود کردن به 30 مورد آخر
  if (saved.length > 30) {
    saved.splice(0, saved.length - 30);
  }

  localStorage.setItem("cubeTestCalculations", JSON.stringify(saved));
  showCubeTestAlert(
    cubeTestLanguages[currentCubeTestLanguage].saved,
    "success",
  );
}

// ========== PDF ==========

function generateCubeTestPDF() {
  if (!cubeTestLastResults) {
    showCubeTestAlert(
      cubeTestLanguages[currentCubeTestLanguage].warning,
      "warning",
    );
    return;
  }

  if (typeof html2pdf === "undefined") {
    showCubeTestAlert(
      cubeTestLanguages[currentCubeTestLanguage].pdfError,
      "error",
    );
    return;
  }

  const element = document.getElementById("calculator-card");
  if (!element) return;

  const opt = {
    margin: [0.5, 0.5, 0.5, 0.5],
    filename: `cube_test_${document.getElementById("cubeId")?.value || "result"}_${new Date().getTime()}.pdf`,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, logging: false },
    jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
  };

  showCubeTestAlert(
    cubeTestLanguages[currentCubeTestLanguage].loading,
    "info",
    2000,
  );

  try {
    html2pdf().set(opt).from(element).save();
  } catch (error) {
    console.error("خطا در ساخت PDF:", error);
    showCubeTestAlert(
      cubeTestLanguages[currentCubeTestLanguage].pdfError,
      "error",
    );
  }
}

// ========== اشتراک‌گذاری ==========

function shareCubeTestResults() {
  if (!cubeTestLastResults) {
    showCubeTestAlert(
      cubeTestLanguages[currentCubeTestLanguage].warning,
      "warning",
    );
    return;
  }

  const trans = cubeTestLanguages[currentCubeTestLanguage];

  const text = `
🧪 ${trans.appTitle}
📅 ${new Date().toLocaleString()}
==================
🆔 ${trans.cubeId}: ${document.getElementById("cubeId")?.value}
📏 ${trans.cubeSize}: ${document.getElementById("cubeSize")?.value} mm
📊 ${trans.crossSectionArea}: ${cubeTestLastResults.area} mm²
==================
🔹 نمونه ۱: ${cubeTestLastResults.strength1.toFixed(2)} MPa
🔹 نمونه ۲: ${cubeTestLastResults.strength2.toFixed(2)} MPa
🔹 نمونه ۳: ${cubeTestLastResults.strength3.toFixed(2)} MPa
📈 ${trans.averageStrength}: ${cubeTestLastResults.avgStrength.toFixed(2)} MPa
📉 ${trans.standardDeviation}: ${cubeTestLastResults.stdDev.toFixed(2)} MPa
==================
✅ ${trans.status}: ${cubeTestLastResults.status}
📋 ${trans.acceptanceCriteria}: ${cubeTestLastResults.acceptance}
==================
📱 ${trans.appTitle}
    `;

  if (navigator.share) {
    navigator
      .share({
        title: trans.appTitle,
        text: text,
      })
      .catch(() => copyCubeTestToClipboard(text));
  } else {
    copyCubeTestToClipboard(text);
  }
}

function copyCubeTestToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        showCubeTestAlert(
          cubeTestLanguages[currentCubeTestLanguage].copied,
          "success",
        );
      })
      .catch(() => {
        fallbackCubeTestCopy(text);
      });
  } else {
    fallbackCubeTestCopy(text);
  }
}

function fallbackCubeTestCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  try {
    document.execCommand("copy");
    showCubeTestAlert(
      cubeTestLanguages[currentCubeTestLanguage].copied,
      "success",
    );
  } catch (err) {
    prompt(cubeTestLanguages[currentCubeTestLanguage].info, text);
  }

  document.body.removeChild(textarea);
}

// ========== مقداردهی اولیه ==========

document.addEventListener("DOMContentLoaded", function () {
  console.log("صفحه آزمایش مکعب کاملاً بارگذاری شد");

  // شروع تایمر
  updateCubeTestTime();
  setInterval(updateCubeTestTime, 1000);

  // تنظیم رویدادها
  setupCubeTestEventListeners();

  // بارگذاری زبان ذخیره شده
  const savedLang = localStorage.getItem("preferredCubeTestLanguage");
  if (savedLang && cubeTestLanguages[savedLang]) {
    document.getElementById("cubeTestLanguageSelect").value = savedLang;
    changeCubeTestLanguage(savedLang);
  }

  // محاسبۀ اولیه
  setTimeout(() => {
    calculateCubeTest();

    // بارگذاری آخرین محاسبه
    try {
      const saved = JSON.parse(
        localStorage.getItem("cubeTestCalculations") || "[]",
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

function setupCubeTestEventListeners() {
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
        calculateCubeTest();
      }
    });
  });
}

// ========== توابع سراسری برای فراخوانی از HTML ==========
window.toggleCubeTestDarkMode = toggleCubeTestDarkMode;
window.updateCubeSize = updateCubeSize;
window.calculateCubeTest = calculateCubeTest;
window.convertCubeTestUnits = convertCubeTestUnits;
window.showCubeTestHistory = showCubeTestHistory;
window.loadCubeTestHistoryItem = loadCubeTestHistoryItem;
window.saveCubeTestCalculation = saveCubeTestCalculation;
window.generateCubeTestPDF = generateCubeTestPDF;
window.shareCubeTestResults = shareCubeTestResults;
window.changeCubeTestLanguage = changeCubeTestLanguage;
