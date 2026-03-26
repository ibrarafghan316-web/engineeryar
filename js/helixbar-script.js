// ========== متغیرهای سراسری ==========
let currentHelixBarCurrency = "AFN"; // برای سازگاری
let helixBarLastResults = null;

// نرخ‌های تبدیل واحد طول
const helixBarLengthConversions = {
  m: { factor: 1, name: { prs: "m", pus: "m", eng: "m" } },
  ft: { factor: 3.28084, name: { prs: "ft", pus: "ft", eng: "ft" } },
  yd: { factor: 1.09361, name: { prs: "yd", pus: "yd", eng: "yd" } },
  cm: { factor: 100, name: { prs: "cm", pus: "cm", eng: "cm" } },
  mm: { factor: 1000, name: { prs: "mm", pus: "mm", eng: "mm" } },
};

// ========== توابع کمکی ==========

// نمایش زمان فعلی
function updateHelixBarTime() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const ampm =
    hours >= 12
      ? currentHelixBarLanguage === "eng"
        ? "PM"
        : currentHelixBarLanguage === "pus"
          ? "غ.م"
          : "ب.ظ"
      : currentHelixBarLanguage === "eng"
        ? "AM"
        : currentHelixBarLanguage === "pus"
          ? "غ.و"
          : "ق.ظ";
  const hour12 = hours % 12 || 12;
  const timeString = `${hour12}:${minutes.toString().padStart(2, "0")} ${ampm}`;
  const timeElement = document.getElementById("currentTime");
  if (timeElement) timeElement.textContent = timeString;
}

// نمایش هشدار
function showHelixBarAlert(message, type = "info", duration = 3000) {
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
function toggleHelixBarDarkMode() {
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
function changeHelixBarLengthUnit() {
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

  // به‌روزرسانی اطلاعات اضافی
  updateHelixInfo();
}

// به‌روزرسانی اطلاعات حلزون (تعداد حلقه‌ها و طول هر حلقه)
function updateHelixInfo() {
  const height = parseFloat(document.getElementById("helixHeight")?.value) || 0;
  const pitch = parseFloat(document.getElementById("helixPitch")?.value) || 0.1;
  const diameter =
    parseFloat(document.getElementById("helixDiameter")?.value) || 0;
  const unit = document.getElementById("lengthUnit")?.value || "m";

  if (height > 0 && pitch > 0) {
    // محاسبه تعداد حلقه‌ها
    const turns = Math.ceil(height / pitch);
    document.getElementById("numberOfTurns").textContent = turns;

    // محاسبه طول هر حلقه (تقریبی)
    if (diameter > 0) {
      // تبدیل به متر برای محاسبه
      let d = diameter;
      if (unit === "cm") d = d / 100;
      else if (unit === "mm") d = d / 1000;
      else if (unit === "ft") d = d / 3.28084;

      let p = pitch;
      if (unit === "cm") p = p / 100;
      else if (unit === "mm") p = p / 1000;
      else if (unit === "ft") p = p / 3.28084;

      const lengthPerTurn = Math.sqrt(
        Math.pow(Math.PI * d, 2) + Math.pow(p, 2),
      );

      // تبدیل به واحد اصلی
      let displayLength = lengthPerTurn;
      let unitText = "m";
      if (unit === "cm") {
        displayLength = lengthPerTurn * 100;
        unitText = "cm";
      } else if (unit === "mm") {
        displayLength = lengthPerTurn * 1000;
        unitText = "mm";
      } else if (unit === "ft") {
        displayLength = lengthPerTurn * 3.28084;
        unitText = "ft";
      }

      document.getElementById("lengthPerTurn").textContent =
        displayLength.toFixed(2) + " " + unitText;
    }
  }
}

// ========== تابع اصلی محاسبه ==========

function calculateHelixBar() {
  console.log("محاسبه سیخ حلزونی شروع شد...");

  // گرفتن مقادیر
  let height = parseFloat(document.getElementById("helixHeight")?.value) || 0;
  let diameter =
    parseFloat(document.getElementById("helixDiameter")?.value) || 0;
  let pitch = parseFloat(document.getElementById("helixPitch")?.value) || 0;
  let barDiameter =
    parseFloat(document.getElementById("barDiameter")?.value) || 0;

  // اعتبارسنجی
  if (height <= 0 || diameter <= 0 || pitch <= 0) {
    showHelixBarAlert(
      helixBarLanguages[currentHelixBarLanguage].error,
      "error",
    );
    return;
  }

  // تبدیل واحد به متر برای محاسبه
  const unit = document.getElementById("lengthUnit")?.value || "m";

  if (unit === "cm") {
    height = height / 100;
    diameter = diameter / 100;
    pitch = pitch / 100;
    // قطر سیخ معمولاً بر حسب mm است
    barDiameter = barDiameter / 1000;
  } else if (unit === "mm") {
    height = height / 1000;
    diameter = diameter / 1000;
    pitch = pitch / 1000;
    barDiameter = barDiameter / 1000;
  } else if (unit === "ft") {
    height = height / 3.28084;
    diameter = diameter / 3.28084;
    pitch = pitch / 3.28084;
    barDiameter = barDiameter / 1000;
  } else {
    // متر
    barDiameter = barDiameter / 1000;
  }

  // محاسبه تعداد حلقه‌ها (n)
  // با توجه به اینکه گام فاصله بین مرکز دو حلقه است، تعداد حلقه‌ها = ارتفاع / گام
  // برای پوشش کامل ارتفاع، یک حلقه اضافه می‌کنیم
  const numberOfTurns = Math.ceil(height / pitch);

  // محاسبه طول یک حلقه
  // L_per_turn = √[(πD)² + p²]
  const circumference = Math.PI * diameter;
  const lengthPerTurn = Math.sqrt(
    Math.pow(circumference, 2) + Math.pow(pitch, 2),
  );

  // محاسبه طول کل (بدون در نظر گرفتن قطر سیخ)
  let totalLength = lengthPerTurn * numberOfTurns;

  // اضافه کردن طول اضافی برای خم‌ها و هم‌پوشانی (تقریبی)
  // معمولاً 10% اضافه در نظر گرفته می‌شود
  const overlapFactor = 1.1;
  totalLength = totalLength * overlapFactor;

  // اضافه کردن قطر سیخ برای محاسبۀ دقیق‌تر
  // در حلزون، قطر سیخ روی طول تأثیر می‌گذارد
  totalLength = totalLength + numberOfTurns * barDiameter * Math.PI;

  // ذخیره نتایج (بر حسب متر)
  helixBarLastResults = {
    totalLength,
    numberOfTurns,
    lengthPerTurn,
    height,
    diameter,
    pitch,
    barDiameter,
  };

  console.log("نتایج سیخ حلزونی:", helixBarLastResults);

  // به‌روزرسانی اطلاعات اضافی
  document.getElementById("numberOfTurns").textContent = numberOfTurns;

  // به‌روزرسانی طول هر حلقه
  let displayLengthPerTurn = lengthPerTurn;
  let unitText = "m";
  if (unit === "cm") {
    displayLengthPerTurn = lengthPerTurn * 100;
    unitText = "cm";
  } else if (unit === "mm") {
    displayLengthPerTurn = lengthPerTurn * 1000;
    unitText = "mm";
  } else if (unit === "ft") {
    displayLengthPerTurn = lengthPerTurn * 3.28084;
    unitText = "ft";
  }
  document.getElementById("lengthPerTurn").textContent =
    displayLengthPerTurn.toFixed(2) + " " + unitText;

  // به‌روزرسانی جدول
  updateHelixBarResultsTables(helixBarLastResults);

  showHelixBarAlert(
    helixBarLanguages[currentHelixBarLanguage].success,
    "success",
  );
}

// ========== به‌روزرسانی جدول ==========

function updateHelixBarResultsTables(results) {
  if (!results) return;

  const unit = document.getElementById("lengthUnit")?.value || "m";
  let displayLength = results.totalLength;

  if (unit === "cm") {
    displayLength = results.totalLength * 100;
  } else if (unit === "mm") {
    displayLength = results.totalLength * 1000;
  } else if (unit === "ft") {
    displayLength = results.totalLength * 3.28084;
  }

  document.getElementById("cuttingLength").textContent =
    displayLength.toFixed(2);
}

// ========== تبدیل واحدها ==========

let currentHelixBarLengthUnit = "m";

function convertHelixBarUnits() {
  if (!helixBarLastResults) {
    showHelixBarAlert(
      helixBarLanguages[currentHelixBarLanguage].warning,
      "warning",
    );
    return;
  }

  const units = ["ft", "yd", "m"];
  const nextIndex =
    (units.indexOf(currentHelixBarLengthUnit) + 1) % units.length;
  currentHelixBarLengthUnit = units[nextIndex];

  const conv = helixBarLengthConversions[currentHelixBarLengthUnit];
  const unitName = conv.name[currentHelixBarLanguage];
  const factor = conv.factor;

  // به‌روزرسانی نمایش واحد در جدول
  document.querySelectorAll(".length-unit").forEach((el) => {
    el.textContent = unitName;
  });

  // به‌روزرسانی مقدار طول
  document.getElementById("cuttingLength").textContent = (
    helixBarLastResults.totalLength * factor
  ).toFixed(2);

  // به‌روزرسانی بج‌ها
  const badges = document.querySelectorAll(".unit-badge");
  badges.forEach((badge) => {
    badge.textContent = unitName;
  });

  showHelixBarAlert(
    `${helixBarLanguages[currentHelixBarLanguage].clickToConvert}: ${unitName}`,
    "info",
    2000,
  );
}

// ========== تاریخچه ==========

function showHelixBarHistory() {
  const saved = JSON.parse(
    localStorage.getItem("helixBarCalculations") || "[]",
  );
  const modalBody = document.getElementById("helixBarHistoryModalBody");
  const modalTitle = document.getElementById("historyModalTitle");

  if (!modalBody) return;

  if (modalTitle) {
    modalTitle.textContent = helixBarLanguages[currentHelixBarLanguage].history;
  }

  if (saved.length === 0) {
    modalBody.innerHTML = `<p class="text-center text-muted my-3">${helixBarLanguages[currentHelixBarLanguage].noHistory}</p>`;
  } else {
    let html = "";
    saved
      .slice()
      .reverse()
      .forEach((calc, index) => {
        const actualIndex = saved.length - 1 - index;
        const date = calc.date || new Date().toLocaleString();
        html += `
                <div class="history-item" onclick="loadHelixBarHistoryItem(${actualIndex})">
                    <div>
                        <small class="text-muted">${date}</small>
                        <div><strong>${calc.results?.totalLength?.toFixed(2) || 0} m</strong></div>
                        <div><small>${calc.results?.numberOfTurns || 0} turns</small></div>
                    </div>
                    <div class="text-left">
                        <span class="badge" style="background-color: #b87333;">${calc.type || "H"}</span>
                    </div>
                </div>
            `;
      });
    modalBody.innerHTML = html;
  }

  // نمایش مودال با Bootstrap
  try {
    const modal = new bootstrap.Modal(
      document.getElementById("helixBarHistoryModal"),
    );
    modal.show();
  } catch (e) {
    console.error("خطا در نمایش مودال:", e);
  }
}

function loadHelixBarHistoryItem(index) {
  const saved = JSON.parse(
    localStorage.getItem("helixBarCalculations") || "[]",
  );
  const calc = saved[index];

  if (!calc || !calc.results) return;

  // بستن مودال
  try {
    const modal = bootstrap.Modal.getInstance(
      document.getElementById("helixBarHistoryModal"),
    );
    if (modal) modal.hide();
  } catch (e) {
    console.error("خطا در بستن مودال:", e);
  }

  helixBarLastResults = calc.results;
  updateHelixBarResultsTables(helixBarLastResults);

  // به‌روزرسانی اطلاعات اضافی
  document.getElementById("numberOfTurns").textContent =
    helixBarLastResults.numberOfTurns;

  showHelixBarAlert(
    helixBarLanguages[currentHelixBarLanguage].loaded,
    "success",
  );
}

function saveHelixBarCalculation() {
  if (!helixBarLastResults) {
    showHelixBarAlert(
      helixBarLanguages[currentHelixBarLanguage].warning,
      "warning",
    );
    return;
  }

  const saved = JSON.parse(
    localStorage.getItem("helixBarCalculations") || "[]",
  );
  const calculation = {
    date: new Date().toLocaleString(
      currentHelixBarLanguage === "eng" ? "en-US" : "fa-IR",
    ),
    results: { ...helixBarLastResults },
    type: document.getElementById("helixType")?.value || "spiral",
  };

  saved.push(calculation);

  // محدود کردن به 30 مورد آخر
  if (saved.length > 30) {
    saved.splice(0, saved.length - 30);
  }

  localStorage.setItem("helixBarCalculations", JSON.stringify(saved));
  showHelixBarAlert(
    helixBarLanguages[currentHelixBarLanguage].saved,
    "success",
  );
}

// ========== PDF ==========

function generateHelixBarPDF() {
  if (!helixBarLastResults) {
    showHelixBarAlert(
      helixBarLanguages[currentHelixBarLanguage].warning,
      "warning",
    );
    return;
  }

  if (typeof html2pdf === "undefined") {
    showHelixBarAlert(
      helixBarLanguages[currentHelixBarLanguage].pdfError,
      "error",
    );
    return;
  }

  const element = document.getElementById("calculator-card");
  if (!element) return;

  const opt = {
    margin: [0.5, 0.5, 0.5, 0.5],
    filename: `helix_bar_calculation_${new Date().getTime()}.pdf`,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, logging: false },
    jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
  };

  showHelixBarAlert(
    helixBarLanguages[currentHelixBarLanguage].loading,
    "info",
    2000,
  );

  try {
    html2pdf().set(opt).from(element).save();
  } catch (error) {
    console.error("خطا در ساخت PDF:", error);
    showHelixBarAlert(
      helixBarLanguages[currentHelixBarLanguage].pdfError,
      "error",
    );
  }
}

// ========== اشتراک‌گذاری ==========

function shareHelixBarResults() {
  if (!helixBarLastResults) {
    showHelixBarAlert(
      helixBarLanguages[currentHelixBarLanguage].warning,
      "warning",
    );
    return;
  }

  const trans = helixBarLanguages[currentHelixBarLanguage];

  const text = `
🔄 ${trans.appTitle}
📅 ${new Date().toLocaleString()}
==================
📐 ${trans.height}: ${helixBarLastResults.height.toFixed(2)} m
⭕ ${trans.diameter}: ${helixBarLastResults.diameter.toFixed(2)} m
📏 ${trans.pitch}: ${helixBarLastResults.pitch.toFixed(2)} m
🔄 ${trans.numberOfTurns}: ${helixBarLastResults.numberOfTurns}
📊 ${trans.cuttingLength}: ${helixBarLastResults.totalLength.toFixed(2)} m
==================
📱 ${trans.appTitle}
    `;

  if (navigator.share) {
    navigator
      .share({
        title: trans.appTitle,
        text: text,
      })
      .catch(() => copyHelixBarToClipboard(text));
  } else {
    copyHelixBarToClipboard(text);
  }
}

function copyHelixBarToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        showHelixBarAlert(
          helixBarLanguages[currentHelixBarLanguage].copied,
          "success",
        );
      })
      .catch(() => {
        fallbackHelixBarCopy(text);
      });
  } else {
    fallbackHelixBarCopy(text);
  }
}

function fallbackHelixBarCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  try {
    document.execCommand("copy");
    showHelixBarAlert(
      helixBarLanguages[currentHelixBarLanguage].copied,
      "success",
    );
  } catch (err) {
    prompt(helixBarLanguages[currentHelixBarLanguage].info, text);
  }

  document.body.removeChild(textarea);
}

// ========== مقداردهی اولیه ==========

document.addEventListener("DOMContentLoaded", function () {
  console.log("صفحه سیخ حلزونی کاملاً بارگذاری شد");

  // شروع تایمر
  updateHelixBarTime();
  setInterval(updateHelixBarTime, 1000);

  // تنظیم رویدادها
  setupHelixBarEventListeners();

  // بارگذاری زبان ذخیره شده
  const savedLang = localStorage.getItem("preferredHelixBarLanguage");
  if (savedLang && helixBarLanguages[savedLang]) {
    document.getElementById("helixBarLanguageSelect").value = savedLang;
    changeHelixBarLanguage(savedLang);
  }

  // به‌روزرسانی اطلاعات اولیه
  updateHelixInfo();

  // محاسبۀ اولیه
  setTimeout(() => {
    calculateHelixBar();

    // بارگذاری آخرین محاسبه
    try {
      const saved = JSON.parse(
        localStorage.getItem("helixBarCalculations") || "[]",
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

function setupHelixBarEventListeners() {
  // اعتبارسنجی ورودی‌ها
  document.querySelectorAll('input[type="number"]').forEach((input) => {
    input.addEventListener("input", function () {
      if (this.value < 0) this.value = 0;
    });
  });

  // به‌روزرسانی اطلاعات با تغییر مقادیر
  document
    .getElementById("helixHeight")
    ?.addEventListener("input", updateHelixInfo);
  document
    .getElementById("helixPitch")
    ?.addEventListener("input", updateHelixInfo);
  document
    .getElementById("helixDiameter")
    ?.addEventListener("input", updateHelixInfo);
  document
    .getElementById("lengthUnit")
    ?.addEventListener("change", updateHelixInfo);

  // محاسبه با دکمه Enter
  document.querySelectorAll("input").forEach((input) => {
    input.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        calculateHelixBar();
      }
    });
  });
}

// ========== توابع سراسری برای فراخوانی از HTML ==========
window.toggleHelixBarDarkMode = toggleHelixBarDarkMode;
window.changeHelixBarLengthUnit = changeHelixBarLengthUnit;
window.updateHelixInfo = updateHelixInfo;
window.calculateHelixBar = calculateHelixBar;
window.convertHelixBarUnits = convertHelixBarUnits;
window.showHelixBarHistory = showHelixBarHistory;
window.loadHelixBarHistoryItem = loadHelixBarHistoryItem;
window.saveHelixBarCalculation = saveHelixBarCalculation;
window.generateHelixBarPDF = generateHelixBarPDF;
window.shareHelixBarResults = shareHelixBarResults;
window.changeHelixBarLanguage = changeHelixBarLanguage;
