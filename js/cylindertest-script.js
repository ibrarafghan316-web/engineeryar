// ========== متغیرهای سراسری ==========
let currentCylinderTestCurrency = "AFN"; // برای سازگاری
let cylinderTestLastResults = null;

// نرخ‌های تبدیل واحد مقاومت
const cylinderStrengthConversions = {
  mpa: { factor: 1, name: { prs: "MPa", pus: "MPa", eng: "MPa" } },
  nmm2: { factor: 1, name: { prs: "N/mm²", pus: "N/mm²", eng: "N/mm²" } },
  psi: { factor: 145.038, name: { prs: "psi", pus: "psi", eng: "psi" } },
};

// استانداردهای پذیرش برای استوانه (تبدیل شده از استاندارد مکعب)
// مقاومت استوانه تقریباً ۸۰٪ مقاومت مکعب است
const cylinderAcceptanceCriteria = {
  15: { minIndividual: 10.8, minAverage: 15.2, description: "M15" },
  20: { minIndividual: 14.4, minAverage: 19.2, description: "M20" },
  25: { minIndividual: 18.0, minAverage: 23.2, description: "M25" },
  30: { minIndividual: 21.6, minAverage: 27.2, description: "M30" },
  35: { minIndividual: 25.2, minAverage: 31.2, description: "M35" },
  40: { minIndividual: 28.8, minAverage: 35.2, description: "M40" },
};

// ضریب تصحیح بر اساس نسبت L/D (بر اساس ASTM C42)
const correctionFactors = {
  1.5: 0.96,
  1.75: 0.98,
  2.0: 1.0,
  2.25: 1.02,
  2.5: 1.04,
};

// ========== توابع کمکی ==========

// نمایش زمان فعلی
function updateCylinderTestTime() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const ampm =
    hours >= 12
      ? currentCylinderTestLanguage === "eng"
        ? "PM"
        : currentCylinderTestLanguage === "pus"
          ? "غ.م"
          : "ب.ظ"
      : currentCylinderTestLanguage === "eng"
        ? "AM"
        : currentCylinderTestLanguage === "pus"
          ? "غ.و"
          : "ق.ظ";
  const hour12 = hours % 12 || 12;
  const timeString = `${hour12}:${minutes.toString().padStart(2, "0")} ${ampm}`;
  const timeElement = document.getElementById("currentTime");
  if (timeElement) timeElement.textContent = timeString;
}

// نمایش هشدار
function showCylinderTestAlert(message, type = "info", duration = 3000) {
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
function toggleCylinderTestDarkMode() {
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

// به‌روزرسانی تعداد نمونه‌ها
function updateSpecimenInputs() {
  const numSpecimens = parseInt(document.getElementById("numSpecimens").value);

  // نمایش/مخفی کردن نمونه سوم
  const specimen3 = document.getElementById("specimen3");
  const strength3Row = document.getElementById("strength3Row");

  if (numSpecimens >= 3) {
    specimen3.style.display = "block";
    strength3Row.style.display = "table-row";
  } else {
    specimen3.style.display = "none";
    strength3Row.style.display = "none";
  }
}

// محاسبه ضریب تصحیح بر اساس نسبت L/D
function getCorrectionFactor(L, D) {
  const ratio = L / D;

  // گرد کردن به نزدیک‌ترین مقدار موجود
  if (ratio < 1.5) return 0.96;
  if (ratio >= 1.5 && ratio < 1.75) return 0.96;
  if (ratio >= 1.75 && ratio < 2.0) return 0.98;
  if (ratio >= 2.0 && ratio < 2.25) return 1.0;
  if (ratio >= 2.25 && ratio < 2.5) return 1.02;
  if (ratio >= 2.5) return 1.04;

  return 1.0;
}

// ========== تابع اصلی محاسبه ==========

function calculateCylinderTest() {
  console.log("محاسبه آزمایش استوانه شروع شد...");

  // گرفتن مقادیر
  const diameter =
    parseFloat(document.getElementById("cylinderDiameter")?.value) || 150;
  const height =
    parseFloat(document.getElementById("cylinderHeight")?.value) || 300;
  const load1 = parseFloat(document.getElementById("load1")?.value) || 0;
  const load2 = parseFloat(document.getElementById("load2")?.value) || 0;
  const load3 = parseFloat(document.getElementById("load3")?.value) || 0;
  const targetGrade =
    parseFloat(document.getElementById("targetGrade")?.value) || 20;
  const numSpecimens = parseInt(document.getElementById("numSpecimens").value);

  // اعتبارسنجی
  if (load1 <= 0 || load2 <= 0 || (numSpecimens >= 3 && load3 <= 0)) {
    showCylinderTestAlert(
      cylinderTestLanguages[currentCylinderTestLanguage].error,
      "error",
    );
    return;
  }

  // محاسبه مساحت مقطع (بر حسب mm²)
  const radius = diameter / 2;
  const area = Math.PI * radius * radius;

  // محاسبه نسبت L/D و ضریب تصحیح
  const aspectRatio = height / diameter;
  const correctionFactor = getCorrectionFactor(height, diameter);

  // تبدیل بار از kN به N و محاسبه مقاومت فشاری
  const strength1 = (load1 * 1000) / area; // N/mm²
  const strength2 = (load2 * 1000) / area;
  let strength3 = 0;
  if (numSpecimens >= 3) {
    strength3 = (load3 * 1000) / area;
  }

  // اعمال ضریب تصحیح
  const correctedStrength1 = strength1 * correctionFactor;
  const correctedStrength2 = strength2 * correctionFactor;
  const correctedStrength3 = strength3 * correctionFactor;

  // محاسبه میانگین مقاومت تصحیح شده
  let strengths = [correctedStrength1, correctedStrength2];
  if (numSpecimens >= 3) {
    strengths.push(correctedStrength3);
  }
  const avgStrength = strengths.reduce((a, b) => a + b, 0) / strengths.length;

  // محاسبه انحراف معیار
  const squaredDiffs = strengths.map((s) => Math.pow(s - avgStrength, 2));
  const variance = squaredDiffs.reduce((a, b) => a + b, 0) / strengths.length;
  const stdDev = Math.sqrt(variance);

  // محاسبه مقاومت معادل مکعب (ضریب ۱.۲۵)
  const cubeStrength = avgStrength * 1.25;

  // بررسی معیار پذیرش
  const criteria =
    cylinderAcceptanceCriteria[targetGrade] || cylinderAcceptanceCriteria[20];
  const minIndividual = criteria.minIndividual;
  const minAverage = criteria.minAverage;

  const allIndividualOk = strengths.every((s) => s >= minIndividual);
  const averageOk = avgStrength >= minAverage;

  let acceptance = "";
  let status = "";
  let statusClass = "";

  if (allIndividualOk && averageOk) {
    acceptance = `✓ تمام نمونه‌ها ≥ ${minIndividual.toFixed(1)} MPa و میانگین ≥ ${minAverage} MPa`;
    status = cylinderTestLanguages[currentCylinderTestLanguage].accepted;
    statusClass = "accepted";
  } else if (!allIndividualOk && averageOk) {
    acceptance = `⚠ یک یا دو نمونه کمتر از ${minIndividual.toFixed(1)} MPa ولی میانگین ≥ ${minAverage} MPa`;
    status = cylinderTestLanguages[currentCylinderTestLanguage].marginal;
    statusClass = "marginal";
  } else {
    acceptance = `✗ میانگین کمتر از ${minAverage} MPa`;
    status = cylinderTestLanguages[currentCylinderTestLanguage].rejected;
    statusClass = "rejected";
  }

  // به‌روزرسانی نمایش نسبت L/D و ضریب تصحیح
  document.getElementById("aspectRatioDisplay").textContent =
    aspectRatio.toFixed(2);
  document.getElementById("correctionFactorDisplay").textContent =
    correctionFactor.toFixed(2);

  // ذخیره نتایج
  cylinderTestLastResults = {
    area: Math.round(area),
    strength1,
    strength2,
    strength3,
    correctedStrength1,
    correctedStrength2,
    correctedStrength3,
    avgStrength,
    stdDev,
    cubeStrength,
    targetGrade,
    acceptance,
    status,
    statusClass,
    aspectRatio,
    correctionFactor,
    numSpecimens,
  };

  console.log("نتایج آزمایش استوانه:", cylinderTestLastResults);

  // به‌روزرسانی جدول
  updateCylinderTestResultsTables(cylinderTestLastResults);

  showCylinderTestAlert(
    cylinderTestLanguages[currentCylinderTestLanguage].success,
    "success",
  );
}

// ========== به‌روزرسانی جدول ==========

function updateCylinderTestResultsTables(results) {
  if (!results) return;

  document.getElementById("area").textContent = results.area;
  document.getElementById("strength1").textContent =
    results.strength1.toFixed(2);
  document.getElementById("strength2").textContent =
    results.strength2.toFixed(2);

  if (results.numSpecimens >= 3) {
    document.getElementById("strength3").textContent =
      results.strength3.toFixed(2);
  }

  document.getElementById("correctedStrength").textContent =
    results.avgStrength.toFixed(2);
  document.getElementById("avgStrength").textContent =
    results.avgStrength.toFixed(2);
  document.getElementById("stdDev").textContent = results.stdDev.toFixed(2);
  document.getElementById("cubeStrength").textContent =
    results.cubeStrength.toFixed(2);
  document.getElementById("acceptance").textContent = results.acceptance;

  const statusCell = document.getElementById("status");
  statusCell.textContent = results.status;
  statusCell.className = "status-cell " + results.statusClass;
}

// ========== تبدیل واحدها ==========

let currentCylinderStrengthUnit = "mpa";

function convertCylinderTestUnits() {
  if (!cylinderTestLastResults) {
    showCylinderTestAlert(
      cylinderTestLanguages[currentCylinderTestLanguage].warning,
      "warning",
    );
    return;
  }

  const units = ["mpa", "nmm2", "psi"];
  const nextIndex =
    (units.indexOf(currentCylinderStrengthUnit) + 1) % units.length;
  currentCylinderStrengthUnit = units[nextIndex];

  const conv = cylinderStrengthConversions[currentCylinderStrengthUnit];
  const unitName = conv.name[currentCylinderTestLanguage];
  const factor = conv.factor;

  // به‌روزرسانی نمایش واحد در جدول
  document.querySelectorAll(".strength-unit").forEach((el) => {
    el.textContent = unitName;
  });

  // به‌روزرسانی مقادیر مقاومت
  document.getElementById("strength1").textContent = (
    cylinderTestLastResults.strength1 * factor
  ).toFixed(2);
  document.getElementById("strength2").textContent = (
    cylinderTestLastResults.strength2 * factor
  ).toFixed(2);

  if (cylinderTestLastResults.numSpecimens >= 3) {
    document.getElementById("strength3").textContent = (
      cylinderTestLastResults.strength3 * factor
    ).toFixed(2);
  }

  document.getElementById("correctedStrength").textContent = (
    cylinderTestLastResults.avgStrength * factor
  ).toFixed(2);
  document.getElementById("avgStrength").textContent = (
    cylinderTestLastResults.avgStrength * factor
  ).toFixed(2);
  document.getElementById("stdDev").textContent = (
    cylinderTestLastResults.stdDev * factor
  ).toFixed(2);
  document.getElementById("cubeStrength").textContent = (
    cylinderTestLastResults.cubeStrength * factor
  ).toFixed(2);

  // به‌روزرسانی بج‌ها
  const badges = document.querySelectorAll(".unit-badge");
  badges.forEach((badge) => {
    badge.textContent = unitName;
  });

  showCylinderTestAlert(
    `${cylinderTestLanguages[currentCylinderTestLanguage].clickToConvert}: ${unitName}`,
    "info",
    2000,
  );
}

// ========== تاریخچه ==========

function showCylinderTestHistory() {
  const saved = JSON.parse(
    localStorage.getItem("cylinderTestCalculations") || "[]",
  );
  const modalBody = document.getElementById("cylinderTestHistoryModalBody");
  const modalTitle = document.getElementById("historyModalTitle");

  if (!modalBody) return;

  if (modalTitle) {
    modalTitle.textContent =
      cylinderTestLanguages[currentCylinderTestLanguage].history;
  }

  if (saved.length === 0) {
    modalBody.innerHTML = `<p class="text-center text-muted my-3">${cylinderTestLanguages[currentCylinderTestLanguage].noHistory}</p>`;
  } else {
    let html = "";
    saved
      .slice()
      .reverse()
      .forEach((calc, index) => {
        const actualIndex = saved.length - 1 - index;
        const date = calc.date || new Date().toLocaleString();
        html += `
                <div class="history-item" onclick="loadCylinderTestHistoryItem(${actualIndex})">
                    <div>
                        <small class="text-muted">${date}</small>
                        <div><strong>fc = ${calc.results?.avgStrength?.toFixed(2) || 0} MPa</strong></div>
                        <div><small>${calc.results?.status || ""}</small></div>
                    </div>
                    <div class="text-left">
                        <span class="badge" style="background-color: #9b59b6;">${calc.id || "Cyl"}</span>
                    </div>
                </div>
            `;
      });
    modalBody.innerHTML = html;
  }

  // نمایش مودال با Bootstrap
  try {
    const modal = new bootstrap.Modal(
      document.getElementById("cylinderTestHistoryModal"),
    );
    modal.show();
  } catch (e) {
    console.error("خطا در نمایش مودال:", e);
  }
}

function loadCylinderTestHistoryItem(index) {
  const saved = JSON.parse(
    localStorage.getItem("cylinderTestCalculations") || "[]",
  );
  const calc = saved[index];

  if (!calc || !calc.results) return;

  // بستن مودال
  try {
    const modal = bootstrap.Modal.getInstance(
      document.getElementById("cylinderTestHistoryModal"),
    );
    if (modal) modal.hide();
  } catch (e) {
    console.error("خطا در بستن مودال:", e);
  }

  cylinderTestLastResults = calc.results;
  updateCylinderTestResultsTables(cylinderTestLastResults);

  showCylinderTestAlert(
    cylinderTestLanguages[currentCylinderTestLanguage].loaded,
    "success",
  );
}

function saveCylinderTestCalculation() {
  if (!cylinderTestLastResults) {
    showCylinderTestAlert(
      cylinderTestLanguages[currentCylinderTestLanguage].warning,
      "warning",
    );
    return;
  }

  const saved = JSON.parse(
    localStorage.getItem("cylinderTestCalculations") || "[]",
  );
  const calculation = {
    date: new Date().toLocaleString(
      currentCylinderTestLanguage === "eng" ? "en-US" : "fa-IR",
    ),
    results: { ...cylinderTestLastResults },
    id: document.getElementById("cylinderId")?.value || "Cylinder",
  };

  saved.push(calculation);

  // محدود کردن به 30 مورد آخر
  if (saved.length > 30) {
    saved.splice(0, saved.length - 30);
  }

  localStorage.setItem("cylinderTestCalculations", JSON.stringify(saved));
  showCylinderTestAlert(
    cylinderTestLanguages[currentCylinderTestLanguage].saved,
    "success",
  );
}

// ========== PDF ==========

function generateCylinderTestPDF() {
  if (!cylinderTestLastResults) {
    showCylinderTestAlert(
      cylinderTestLanguages[currentCylinderTestLanguage].warning,
      "warning",
    );
    return;
  }

  if (typeof html2pdf === "undefined") {
    showCylinderTestAlert(
      cylinderTestLanguages[currentCylinderTestLanguage].pdfError,
      "error",
    );
    return;
  }

  const element = document.getElementById("calculator-card");
  if (!element) return;

  const opt = {
    margin: [0.5, 0.5, 0.5, 0.5],
    filename: `cylinder_test_${document.getElementById("cylinderId")?.value || "result"}_${new Date().getTime()}.pdf`,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, logging: false },
    jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
  };

  showCylinderTestAlert(
    cylinderTestLanguages[currentCylinderTestLanguage].loading,
    "info",
    2000,
  );

  try {
    html2pdf().set(opt).from(element).save();
  } catch (error) {
    console.error("خطا در ساخت PDF:", error);
    showCylinderTestAlert(
      cylinderTestLanguages[currentCylinderTestLanguage].pdfError,
      "error",
    );
  }
}

// ========== اشتراک‌گذاری ==========

function shareCylinderTestResults() {
  if (!cylinderTestLastResults) {
    showCylinderTestAlert(
      cylinderTestLanguages[currentCylinderTestLanguage].warning,
      "warning",
    );
    return;
  }

  const trans = cylinderTestLanguages[currentCylinderTestLanguage];

  let specimensText = `🔹 نمونه ۱: ${cylinderTestLastResults.strength1.toFixed(2)} MPa\n`;
  specimensText += `🔹 نمونه ۲: ${cylinderTestLastResults.strength2.toFixed(2)} MPa\n`;

  if (cylinderTestLastResults.numSpecimens >= 3) {
    specimensText += `🔹 نمونه ۳: ${cylinderTestLastResults.strength3.toFixed(2)} MPa\n`;
  }

  const text = `
🧪 ${trans.appTitle}
📅 ${new Date().toLocaleString()}
==================
🆔 ${trans.cylinderId}: ${document.getElementById("cylinderId")?.value}
📏 ${trans.cylinderDiameter}: ${document.getElementById("cylinderDiameter")?.value} mm
📏 ${trans.cylinderHeight}: ${document.getElementById("cylinderHeight")?.value} mm
📊 ${trans.crossSectionArea}: ${cylinderTestLastResults.area} mm²
==================
${specimensText}
📈 ${trans.averageStrength}: ${cylinderTestLastResults.avgStrength.toFixed(2)} MPa
📉 ${trans.standardDeviation}: ${cylinderTestLastResults.stdDev.toFixed(2)} MPa
🔄 ${trans.equivalentCubeStrength}: ${cylinderTestLastResults.cubeStrength.toFixed(2)} MPa
==================
✅ ${trans.status}: ${cylinderTestLastResults.status}
📋 ${trans.acceptanceCriteria}: ${cylinderTestLastResults.acceptance}
==================
📱 ${trans.appTitle}
    `;

  if (navigator.share) {
    navigator
      .share({
        title: trans.appTitle,
        text: text,
      })
      .catch(() => copyCylinderTestToClipboard(text));
  } else {
    copyCylinderTestToClipboard(text);
  }
}

function copyCylinderTestToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        showCylinderTestAlert(
          cylinderTestLanguages[currentCylinderTestLanguage].copied,
          "success",
        );
      })
      .catch(() => {
        fallbackCylinderTestCopy(text);
      });
  } else {
    fallbackCylinderTestCopy(text);
  }
}

function fallbackCylinderTestCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  try {
    document.execCommand("copy");
    showCylinderTestAlert(
      cylinderTestLanguages[currentCylinderTestLanguage].copied,
      "success",
    );
  } catch (err) {
    prompt(cylinderTestLanguages[currentCylinderTestLanguage].info, text);
  }

  document.body.removeChild(textarea);
}

// ========== مقداردهی اولیه ==========

document.addEventListener("DOMContentLoaded", function () {
  console.log("صفحه آزمایش استوانه کاملاً بارگذاری شد");

  // شروع تایمر
  updateCylinderTestTime();
  setInterval(updateCylinderTestTime, 1000);

  // تنظیم رویدادها
  setupCylinderTestEventListeners();

  // بارگذاری زبان ذخیره شده
  const savedLang = localStorage.getItem("preferredCylinderTestLanguage");
  if (savedLang && cylinderTestLanguages[savedLang]) {
    document.getElementById("cylinderTestLanguageSelect").value = savedLang;
    changeCylinderTestLanguage(savedLang);
  }

  // تنظیم اولیه
  updateSpecimenInputs();

  // محاسبۀ اولیه
  setTimeout(() => {
    calculateCylinderTest();

    // بارگذاری آخرین محاسبه
    try {
      const saved = JSON.parse(
        localStorage.getItem("cylinderTestCalculations") || "[]",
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

function setupCylinderTestEventListeners() {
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
        calculateCylinderTest();
      }
    });
  });
}

// ========== توابع سراسری برای فراخوانی از HTML ==========
window.toggleCylinderTestDarkMode = toggleCylinderTestDarkMode;
window.updateSpecimenInputs = updateSpecimenInputs;
window.calculateCylinderTest = calculateCylinderTest;
window.convertCylinderTestUnits = convertCylinderTestUnits;
window.showCylinderTestHistory = showCylinderTestHistory;
window.loadCylinderTestHistoryItem = loadCylinderTestHistoryItem;
window.saveCylinderTestCalculation = saveCylinderTestCalculation;
window.generateCylinderTestPDF = generateCylinderTestPDF;
window.shareCylinderTestResults = shareCylinderTestResults;
window.changeCylinderTestLanguage = changeCylinderTestLanguage;
