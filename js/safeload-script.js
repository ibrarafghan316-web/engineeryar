// ========== متغیرهای سراسری ==========
let currentSafeLoadCurrency = "AFN"; // برای سازگاری
let safeLoadLastResults = null;
let currentStructureType = "slab";

// نرخ‌های تبدیل واحد وزن
const safeLoadWeightConversions = {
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
function updateSafeLoadTime() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const ampm =
    hours >= 12
      ? currentSafeLoadLanguage === "eng"
        ? "PM"
        : currentSafeLoadLanguage === "pus"
          ? "غ.م"
          : "ب.ظ"
      : currentSafeLoadLanguage === "eng"
        ? "AM"
        : currentSafeLoadLanguage === "pus"
          ? "غ.و"
          : "ق.ظ";
  const hour12 = hours % 12 || 12;
  const timeString = `${hour12}:${minutes.toString().padStart(2, "0")} ${ampm}`;
  const timeElement = document.getElementById("currentTime");
  if (timeElement) timeElement.textContent = timeString;
}

// نمایش هشدار
function showSafeLoadAlert(message, type = "info", duration = 3000) {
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

// فرمت اعداد
function formatSafeLoadNumber(num) {
  return num?.toFixed(2) || "-";
}

// ========== توابع اصلی ==========

// حالت تاریک
function toggleSafeLoadDarkMode() {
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

// تغییر نوع سازه
function changeStructureType(type) {
  currentStructureType = type;

  // مخفی کردن همه بخش‌های ابعاد
  document.getElementById("slabDimensions").style.display = "none";
  document.getElementById("columnDimensions").style.display = "none";
  document.getElementById("beamDimensions").style.display = "none";
  document.getElementById("foundationDimensions").style.display = "none";

  // نمایش بخش مربوطه
  document.getElementById(type + "Dimensions").style.display = "block";

  // به‌روزرسانی کلاس active برای دکمه‌ها
  document.querySelectorAll(".structure-btn").forEach((btn) => {
    btn.classList.remove("active");
  });
  document.getElementById(type + "Btn").classList.add("active");

  // به‌روزرسانی عنوان بخش
  updateSectionTitles(safeLoadLanguages[currentSafeLoadLanguage]);

  // محاسبۀ مجدد
  calculateSafeLoad();
}

// تغییر واحد طول
function changeSafeLoadLengthUnit() {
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

// به‌روزرسانی فیلدهای ستون بر اساس نوع
function updateColumnFields() {
  const columnType = document.getElementById("columnType").value;
  const sideContainer = document.getElementById("columnSideContainer");
  const diameterContainer = document.getElementById("columnDiameterContainer");

  if (columnType === "square") {
    sideContainer.style.display = "block";
    diameterContainer.style.display = "none";
  } else {
    sideContainer.style.display = "none";
    diameterContainer.style.display = "block";
  }
}

// ========== تابع اصلی محاسبه ==========

function calculateSafeLoad() {
  console.log("محاسبه بار مطمئن شروع شد...");

  // گرفتن مقادیر عمومی
  const steelPercentage =
    parseFloat(document.getElementById("steelPercentage")?.value) || 0;
  const quantity = parseFloat(document.getElementById("quantity")?.value) || 1;
  const concreteDensity =
    parseFloat(document.getElementById("concreteDensity")?.value) || 2400;
  const steelDensity =
    parseFloat(document.getElementById("steelDensity")?.value) || 7850;

  const unit = document.getElementById("lengthUnit")?.value || "m";

  let volume = 0;
  let description = "";

  // محاسبه حجم بر اساس نوع سازه
  if (currentStructureType === "slab") {
    // سلب
    let length = parseFloat(document.getElementById("slabLength")?.value) || 0;
    let width = parseFloat(document.getElementById("slabWidth")?.value) || 0;
    let thickness =
      parseFloat(document.getElementById("slabThickness")?.value) || 0;

    if (unit === "cm") {
      length = length / 100;
      width = width / 100;
      thickness = thickness / 100;
    } else if (unit === "ft") {
      length = length / 3.28084;
      width = width / 3.28084;
      thickness = thickness / 3.28084;
    }

    volume = length * width * thickness * quantity;
    description = "Slab";
  } else if (currentStructureType === "column") {
    // ستون
    const columnType = document.getElementById("columnType").value;
    let height =
      parseFloat(document.getElementById("columnHeight")?.value) || 0;

    if (unit === "cm") height = height / 100;
    else if (unit === "ft") height = height / 3.28084;

    if (columnType === "square") {
      // ستون مربعی
      let side = parseFloat(document.getElementById("columnSide")?.value) || 0;
      if (unit === "cm") side = side / 100;
      else if (unit === "ft") side = side / 3.28084;

      volume = side * side * height * quantity;
      description = "Square Column";
    } else {
      // ستون مدور
      let diameter =
        parseFloat(document.getElementById("columnDiameter")?.value) || 0;
      if (unit === "cm") diameter = diameter / 100;
      else if (unit === "ft") diameter = diameter / 3.28084;

      const radius = diameter / 2;
      volume = Math.PI * radius * radius * height * quantity;
      description = "Circular Column";
    }
  } else if (currentStructureType === "beam") {
    // بیم
    let length = parseFloat(document.getElementById("beamLength")?.value) || 0;
    let width = parseFloat(document.getElementById("beamWidth")?.value) || 0;
    let height = parseFloat(document.getElementById("beamHeight")?.value) || 0;

    if (unit === "cm") {
      length = length / 100;
      width = width / 100;
      height = height / 100;
    } else if (unit === "ft") {
      length = length / 3.28084;
      width = width / 3.28084;
      height = height / 3.28084;
    }

    volume = length * width * height * quantity;
    description = "Beam";
  } else if (currentStructureType === "foundation") {
    // تهداب
    const foundationType = document.getElementById("foundationType").value;
    let length =
      parseFloat(document.getElementById("foundationLength")?.value) || 0;
    let width =
      parseFloat(document.getElementById("foundationWidth")?.value) || 0;
    let depth =
      parseFloat(document.getElementById("foundationDepth")?.value) || 0;

    if (unit === "cm") {
      length = length / 100;
      width = width / 100;
      depth = depth / 100;
    } else if (unit === "ft") {
      length = length / 3.28084;
      width = width / 3.28084;
      depth = depth / 3.28084;
    }

    if (foundationType === "strip") {
      // تهداب نواری
      volume = length * width * depth * quantity;
      description = "Strip Foundation";
    } else {
      // تهداب منفرد (مربعی)
      volume = length * width * depth * quantity;
      description = "Isolated Foundation";
    }
  }

  // اعتبارسنجی
  if (volume <= 0) {
    showSafeLoadAlert(
      safeLoadLanguages[currentSafeLoadLanguage].error,
      "error",
    );
    return;
  }

  // محاسبه وزن کانکریت
  const concreteWeight = volume * concreteDensity;

  // محاسبه وزن فولاد (بر اساس درصد حجمی)
  const steelVolume = volume * (steelPercentage / 100);
  const steelWeight = steelVolume * steelDensity;

  // بار کل
  const totalLoad = concreteWeight + steelWeight;

  // ذخیره نتایج
  safeLoadLastResults = {
    volume,
    concreteWeight,
    steelWeight,
    totalLoad,
    steelPercentage,
    structureType: currentStructureType,
    description,
  };

  console.log("نتایج بار مطمئن:", safeLoadLastResults);

  // به‌روزرسانی جدول
  updateSafeLoadResultsTables(safeLoadLastResults);

  showSafeLoadAlert(
    safeLoadLanguages[currentSafeLoadLanguage].success,
    "success",
  );
}

// ========== به‌روزرسانی جدول ==========

function updateSafeLoadResultsTables(results) {
  if (!results) return;

  document.getElementById("concreteWeight").textContent =
    results.concreteWeight.toFixed(0);
  document.getElementById("steelWeight").textContent =
    results.steelWeight.toFixed(0);
  document.getElementById("totalLoad").textContent =
    results.totalLoad.toFixed(0);
}

// ========== تبدیل واحدها ==========

let currentSafeLoadWeightUnit = "kg";

function convertSafeLoadUnits() {
  if (!safeLoadLastResults) {
    showSafeLoadAlert(
      safeLoadLanguages[currentSafeLoadLanguage].warning,
      "warning",
    );
    return;
  }

  const units = ["kg", "lb", "tonne", "usTon"];
  const nextIndex =
    (units.indexOf(currentSafeLoadWeightUnit) + 1) % units.length;
  currentSafeLoadWeightUnit = units[nextIndex];

  const conv = safeLoadWeightConversions[currentSafeLoadWeightUnit];
  const unitName = conv.name[currentSafeLoadLanguage];
  const factor = conv.factor;

  // به‌روزرسانی نمایش واحد در جدول
  document.querySelectorAll(".weight-unit").forEach((el) => {
    el.textContent = unitName;
  });

  // به‌روزرسانی مقادیر وزن
  document.getElementById("concreteWeight").textContent = (
    safeLoadLastResults.concreteWeight * factor
  ).toFixed(2);
  document.getElementById("steelWeight").textContent = (
    safeLoadLastResults.steelWeight * factor
  ).toFixed(2);
  document.getElementById("totalLoad").textContent = (
    safeLoadLastResults.totalLoad * factor
  ).toFixed(2);

  // به‌روزرسانی بج‌ها
  const badges = document.querySelectorAll(".unit-badge");
  badges.forEach((badge) => {
    badge.textContent = unitName;
  });

  showSafeLoadAlert(
    `${safeLoadLanguages[currentSafeLoadLanguage].clickToConvert}: ${unitName}`,
    "info",
    2000,
  );
}

// ========== تاریخچه ==========

function showSafeLoadHistory() {
  const saved = JSON.parse(
    localStorage.getItem("safeLoadCalculations") || "[]",
  );
  const modalBody = document.getElementById("safeLoadHistoryModalBody");
  const modalTitle = document.getElementById("historyModalTitle");

  if (!modalBody) return;

  if (modalTitle) {
    modalTitle.textContent = safeLoadLanguages[currentSafeLoadLanguage].history;
  }

  if (saved.length === 0) {
    modalBody.innerHTML = `<p class="text-center text-muted my-3">${safeLoadLanguages[currentSafeLoadLanguage].noHistory}</p>`;
  } else {
    let html = "";
    saved
      .slice()
      .reverse()
      .forEach((calc, index) => {
        const actualIndex = saved.length - 1 - index;
        const date = calc.date || new Date().toLocaleString();
        html += `
                <div class="history-item" onclick="loadSafeLoadHistoryItem(${actualIndex})">
                    <div>
                        <small class="text-muted">${date}</small>
                        <div><strong>${(calc.results?.totalLoad / 1000)?.toFixed(2) || 0} tonnes</strong></div>
                        <div><small>${calc.results?.description || ""}</small></div>
                    </div>
                    <div class="text-left">
                        <span class="badge" style="background-color: #2c3e50;">${calc.type || "Load"}</span>
                    </div>
                </div>
            `;
      });
    modalBody.innerHTML = html;
  }

  // نمایش مودال با Bootstrap
  try {
    const modal = new bootstrap.Modal(
      document.getElementById("safeLoadHistoryModal"),
    );
    modal.show();
  } catch (e) {
    console.error("خطا در نمایش مودال:", e);
  }
}

function loadSafeLoadHistoryItem(index) {
  const saved = JSON.parse(
    localStorage.getItem("safeLoadCalculations") || "[]",
  );
  const calc = saved[index];

  if (!calc || !calc.results) return;

  // بستن مودال
  try {
    const modal = bootstrap.Modal.getInstance(
      document.getElementById("safeLoadHistoryModal"),
    );
    if (modal) modal.hide();
  } catch (e) {
    console.error("خطا در بستن مودال:", e);
  }

  safeLoadLastResults = calc.results;
  updateSafeLoadResultsTables(safeLoadLastResults);

  showSafeLoadAlert(
    safeLoadLanguages[currentSafeLoadLanguage].loaded,
    "success",
  );
}

function saveSafeLoadCalculation() {
  if (!safeLoadLastResults) {
    showSafeLoadAlert(
      safeLoadLanguages[currentSafeLoadLanguage].warning,
      "warning",
    );
    return;
  }

  const saved = JSON.parse(
    localStorage.getItem("safeLoadCalculations") || "[]",
  );
  const calculation = {
    date: new Date().toLocaleString(
      currentSafeLoadLanguage === "eng" ? "en-US" : "fa-IR",
    ),
    results: { ...safeLoadLastResults },
    type: currentStructureType,
  };

  saved.push(calculation);

  // محدود کردن به 30 مورد آخر
  if (saved.length > 30) {
    saved.splice(0, saved.length - 30);
  }

  localStorage.setItem("safeLoadCalculations", JSON.stringify(saved));
  showSafeLoadAlert(
    safeLoadLanguages[currentSafeLoadLanguage].saved,
    "success",
  );
}

// ========== PDF ==========

function generateSafeLoadPDF() {
  if (!safeLoadLastResults) {
    showSafeLoadAlert(
      safeLoadLanguages[currentSafeLoadLanguage].warning,
      "warning",
    );
    return;
  }

  if (typeof html2pdf === "undefined") {
    showSafeLoadAlert(
      safeLoadLanguages[currentSafeLoadLanguage].pdfError,
      "error",
    );
    return;
  }

  const element = document.getElementById("calculator-card");
  if (!element) return;

  const opt = {
    margin: [0.5, 0.5, 0.5, 0.5],
    filename: `safe_load_calculation_${new Date().getTime()}.pdf`,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, logging: false },
    jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
  };

  showSafeLoadAlert(
    safeLoadLanguages[currentSafeLoadLanguage].loading,
    "info",
    2000,
  );

  try {
    html2pdf().set(opt).from(element).save();
  } catch (error) {
    console.error("خطا در ساخت PDF:", error);
    showSafeLoadAlert(
      safeLoadLanguages[currentSafeLoadLanguage].pdfError,
      "error",
    );
  }
}

// ========== اشتراک‌گذاری ==========

function shareSafeLoadResults() {
  if (!safeLoadLastResults) {
    showSafeLoadAlert(
      safeLoadLanguages[currentSafeLoadLanguage].warning,
      "warning",
    );
    return;
  }

  const trans = safeLoadLanguages[currentSafeLoadLanguage];

  const structureMap = {
    slab: trans.slab,
    column: trans.column,
    beam: trans.beam,
    foundation: trans.foundation,
  };

  const text = `
🏗️ ${trans.appTitle} (${structureMap[currentStructureType]})
📅 ${new Date().toLocaleString()}
==================
🪨 ${trans.concrete}: ${safeLoadLastResults.concreteWeight.toFixed(0)} kg
⚙️ ${trans.steel}: ${safeLoadLastResults.steelWeight.toFixed(0)} kg
⚖️ ${trans.totalLoad}: ${safeLoadLastResults.totalLoad.toFixed(0)} kg
==================
📱 ${trans.appTitle}
    `;

  if (navigator.share) {
    navigator
      .share({
        title: trans.appTitle,
        text: text,
      })
      .catch(() => copySafeLoadToClipboard(text));
  } else {
    copySafeLoadToClipboard(text);
  }
}

function copySafeLoadToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        showSafeLoadAlert(
          safeLoadLanguages[currentSafeLoadLanguage].copied,
          "success",
        );
      })
      .catch(() => {
        fallbackSafeLoadCopy(text);
      });
  } else {
    fallbackSafeLoadCopy(text);
  }
}

function fallbackSafeLoadCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  try {
    document.execCommand("copy");
    showSafeLoadAlert(
      safeLoadLanguages[currentSafeLoadLanguage].copied,
      "success",
    );
  } catch (err) {
    prompt(safeLoadLanguages[currentSafeLoadLanguage].info, text);
  }

  document.body.removeChild(textarea);
}

// ========== مقداردهی اولیه ==========

document.addEventListener("DOMContentLoaded", function () {
  console.log("صفحه بار مطمئن کاملاً بارگذاری شد");

  // شروع تایمر
  updateSafeLoadTime();
  setInterval(updateSafeLoadTime, 1000);

  // تنظیم رویدادها
  setupSafeLoadEventListeners();

  // بارگذاری زبان ذخیره شده
  const savedLang = localStorage.getItem("preferredSafeLoadLanguage");
  if (savedLang && safeLoadLanguages[savedLang]) {
    document.getElementById("safeLoadLanguageSelect").value = savedLang;
    changeSafeLoadLanguage(savedLang);
  }

  // تنظیم نوع سازه پیش‌فرض
  changeStructureType("slab");

  // محاسبۀ اولیه
  setTimeout(() => {
    calculateSafeLoad();

    // بارگذاری آخرین محاسبه
    try {
      const saved = JSON.parse(
        localStorage.getItem("safeLoadCalculations") || "[]",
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

function setupSafeLoadEventListeners() {
  // اعتبارسنجی ورودی‌ها
  document.querySelectorAll('input[type="number"]').forEach((input) => {
    input.addEventListener("input", function () {
      if (this.value < 0) this.value = 0;
    });
  });

  // تغییر نوع ستون
  document
    .getElementById("columnType")
    ?.addEventListener("change", updateColumnFields);

  // محاسبه با دکمه Enter
  document.querySelectorAll("input").forEach((input) => {
    input.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        calculateSafeLoad();
      }
    });
  });
}

// ========== توابع سراسری برای فراخوانی از HTML ==========
window.toggleSafeLoadDarkMode = toggleSafeLoadDarkMode;
window.changeSafeLoadLengthUnit = changeSafeLoadLengthUnit;
window.changeStructureType = changeStructureType;
window.updateColumnFields = updateColumnFields;
window.calculateSafeLoad = calculateSafeLoad;
window.convertSafeLoadUnits = convertSafeLoadUnits;
window.showSafeLoadHistory = showSafeLoadHistory;
window.loadSafeLoadHistoryItem = loadSafeLoadHistoryItem;
window.safeLoadCalculations = safeLoadCalculations;
window.generateSafeLoadPDF = generateSafeLoadPDF;
window.shareSafeLoadResults = shareSafeLoadResults;
window.changeSafeLoadLengthUnit = changeSafeLoadLengthUnit;
