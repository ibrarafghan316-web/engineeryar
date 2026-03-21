// ========== متغیرهای سراسری ==========
let currentFormWorkCurrency = "AFN";
let formWorkExchangeRate = 85;
let formWorkLastResults = null;

// نرخ‌های تبدیل واحد مساحت
const formWorkAreaConversions = {
  m2: { factor: 1, name: { prs: "m²", pus: "m²", eng: "m²" } },
  ft2: { factor: 10.7639, name: { prs: "ft²", pus: "ft²", eng: "ft²" } },
  yd2: { factor: 1.19599, name: { prs: "yd²", pus: "yd²", eng: "yd²" } },
};

// توضیحات انواع قالب‌بندی
const formworkDescriptions = {
  wall: {
    prs: "قالب دیوار: مساحت یک طرف دیوار محاسبه می‌شود",
    pus: "دیوال قالب: د دیوال یو اړخ ساحه محاسبه کیږي",
    eng: "Wall Formwork: Area of one side of the wall is calculated",
  },
  column: {
    prs: "قالب ستون: مساحت چهار طرف ستون محاسبه می‌شود",
    pus: "ستون قالب: د ستون څلور اړخونه ساحه محاسبه کیږي",
    eng: "Column Formwork: Area of all four sides of the column is calculated",
  },
  beam: {
    prs: "قالب بیم: مساحت سه طرف بیم محاسبه می‌شود",
    pus: "بیم قالب: د بیم درې اړخونه ساحه محاسبه کیږي",
    eng: "Beam Formwork: Area of three sides of the beam is calculated",
  },
  slab: {
    prs: "قالب سقف: مساحت سطح زیرین سقف محاسبه می‌شود",
    pus: "چت قالب: د چت لاندینۍ سطحه ساحه محاسبه کیږي",
    eng: "Slab Formwork: Area of the underside of the slab is calculated",
  },
  foundation: {
    prs: "قالب تهداب: مساحت اطراف تهداب محاسبه می‌شود",
    pus: "تهداب قالب: د تهداب شاوخوا ساحه محاسبه کیږي",
    eng: "Foundation Formwork: Area of the sides of the foundation is calculated",
  },
};

// ========== توابع کمکی ==========

// نمایش زمان فعلی
function updateFormWorkTime() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const ampm =
    hours >= 12
      ? currentFormWorkLanguage === "eng"
        ? "PM"
        : currentFormWorkLanguage === "pus"
          ? "غ.م"
          : "ب.ظ"
      : currentFormWorkLanguage === "eng"
        ? "AM"
        : currentFormWorkLanguage === "pus"
          ? "غ.و"
          : "ق.ظ";
  const hour12 = hours % 12 || 12;
  const timeString = `${hour12}:${minutes.toString().padStart(2, "0")} ${ampm}`;
  const timeElement = document.getElementById("currentTime");
  if (timeElement) timeElement.textContent = timeString;
}

// نمایش هشدار
function showFormWorkAlert(message, type = "info", duration = 3000) {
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
function formatFormWorkCurrency(amount) {
  if (amount === undefined || amount === null) return "-";
  if (currentFormWorkCurrency === "AFN") {
    return amount.toFixed(2) + " ؋";
  } else {
    return "$" + amount.toFixed(2);
  }
}

// ========== توابع اصلی ==========

// تغییر نوع واحد پول
function changeFormWorkCurrencyType(type) {
  currentFormWorkCurrency = type;

  // به‌روزرسانی نمادها
  document
    .querySelectorAll(".currency-symbol, .currency-unit")
    .forEach((el) => {
      el.textContent = currentFormWorkCurrency === "AFN" ? "؋" : "$";
    });

  if (formWorkLastResults) {
    calculateFormWork();
  }

  // ذخیره در localStorage
  localStorage.setItem("preferredFormWorkCurrency", type);
}

// حالت تاریک
function toggleFormWorkDarkMode() {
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
function updateFormWorkExchangeRate() {
  const rateInput = document.getElementById("exchangeRate");
  if (rateInput) {
    formWorkExchangeRate = parseFloat(rateInput.value) || 85;
    if (formWorkLastResults) {
      calculateFormWork();
    }
  }
}

// تغییر واحد طول
function changeFormWorkLengthUnit() {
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

// به‌روزرسانی توضیح نوع قالب‌بندی
function updateFormWorkDescription() {
  const type = document.getElementById("formworkType").value;
  const description = formworkDescriptions[type][currentFormWorkLanguage];
  document.getElementById("formworkDescriptionText").textContent = description;
}

// ========== تابع اصلی محاسبه ==========

function calculateFormWork() {
  console.log("محاسبه فارم ورک شروع شد...");

  // گرفتن مقادیر
  let formworkLength =
    parseFloat(document.getElementById("formworkLength")?.value) || 0;
  let formworkHeight =
    parseFloat(document.getElementById("formworkHeight")?.value) || 0;

  const quantity = parseFloat(document.getElementById("quantity")?.value) || 1;
  const formworkRate =
    parseFloat(document.getElementById("formworkRate")?.value) || 0;

  const formworkType = document.getElementById("formworkType")?.value || "wall";

  // تبدیل واحد طول به متر
  const unit = document.getElementById("lengthUnit")?.value || "m";

  if (unit === "cm") {
    formworkLength = formworkLength / 100;
    formworkHeight = formworkHeight / 100;
  } else if (unit === "ft") {
    formworkLength = formworkLength / 3.28084;
    formworkHeight = formworkHeight / 3.28084;
  }

  // اعتبارسنجی
  if (formworkLength <= 0 || formworkHeight <= 0) {
    showFormWorkAlert(
      formWorkLanguages[currentFormWorkLanguage].error,
      "error",
    );
    return;
  }

  // محاسبه مساحت بر اساس نوع قالب
  let areaPerUnit = 0;

  switch (formworkType) {
    case "wall": // دیوار - یک طرف
      areaPerUnit = formworkLength * formworkHeight;
      break;
    case "column": // ستون - چهار طرف
      areaPerUnit = 4 * formworkLength * formworkHeight;
      break;
    case "beam": // بیم - سه طرف
      areaPerUnit = 3 * formworkLength * formworkHeight;
      break;
    case "slab": // سقف - یک طرف (سطح زیرین)
      areaPerUnit = formworkLength * formworkHeight;
      break;
    case "foundation": // تهداب - دو طرف (طول و عرض)
      areaPerUnit = 2 * (formworkLength + formworkHeight) * formworkHeight;
      break;
    default:
      areaPerUnit = formworkLength * formworkHeight;
  }

  const totalArea = areaPerUnit * quantity;

  // محاسبه قیمت
  let totalCost;
  if (currentFormWorkCurrency === "AFN") {
    totalCost = totalArea * formworkRate;
  } else {
    totalCost = (totalArea * formworkRate) / formWorkExchangeRate;
  }

  // ذخیره نتایج
  formWorkLastResults = {
    totalArea,
    totalCost,
    formworkType,
    formworkLength,
    formworkHeight,
    quantity,
    formworkRate,
  };

  console.log("نتایج فارم ورک:", formWorkLastResults);

  // به‌روزرسانی جدول
  updateFormWorkResultsTables(formWorkLastResults);

  showFormWorkAlert(
    formWorkLanguages[currentFormWorkLanguage].success,
    "success",
  );
}

// ========== به‌روزرسانی جدول ==========

function updateFormWorkResultsTables(results) {
  if (!results) return;

  document.getElementById("area").textContent = results.totalArea.toFixed(2);
  document.getElementById("totalCost").textContent = formatFormWorkCurrency(
    results.totalCost,
  );
}

// ========== تبدیل واحدها ==========

let currentFormWorkAreaUnit = "m2";

function convertFormWorkUnits() {
  if (!formWorkLastResults) {
    showFormWorkAlert(
      formWorkLanguages[currentFormWorkLanguage].warning,
      "warning",
    );
    return;
  }

  const units = ["m2", "ft2", "yd2"];
  const nextIndex = (units.indexOf(currentFormWorkAreaUnit) + 1) % units.length;
  currentFormWorkAreaUnit = units[nextIndex];

  const conv = formWorkAreaConversions[currentFormWorkAreaUnit];
  const unitName = conv.name[currentFormWorkLanguage];
  const factor = conv.factor;

  // به‌روزرسانی نمایش واحد در جدول
  document.querySelectorAll(".area-unit").forEach((el) => {
    el.textContent = unitName;
  });

  // به‌روزرسانی مقدار مساحت
  document.getElementById("area").textContent = (
    formWorkLastResults.totalArea * factor
  ).toFixed(2);

  // به‌روزرسانی بج‌ها
  const badges = document.querySelectorAll(".unit-badge");
  badges.forEach((badge) => {
    badge.textContent = unitName;
  });

  showFormWorkAlert(
    `${formWorkLanguages[currentFormWorkLanguage].clickToConvert}: ${unitName}`,
    "info",
    2000,
  );
}

// ========== تاریخچه ==========

function showFormWorkHistory() {
  const saved = JSON.parse(
    localStorage.getItem("formWorkCalculations") || "[]",
  );
  const modalBody = document.getElementById("formWorkHistoryModalBody");
  const modalTitle = document.getElementById("historyModalTitle");

  if (!modalBody) return;

  if (modalTitle) {
    modalTitle.textContent = formWorkLanguages[currentFormWorkLanguage].history;
  }

  if (saved.length === 0) {
    modalBody.innerHTML = `<p class="text-center text-muted my-3">${formWorkLanguages[currentFormWorkLanguage].noHistory}</p>`;
  } else {
    let html = "";
    saved
      .slice()
      .reverse()
      .forEach((calc, index) => {
        const actualIndex = saved.length - 1 - index;
        const date = calc.date || new Date().toLocaleString();
        const typeMap = {
          wall: "دیوار",
          column: "ستون",
          beam: "بیم",
          slab: "سقف",
          foundation: "تهداب",
        };
        html += `
                <div class="history-item" onclick="loadFormWorkHistoryItem(${actualIndex})">
                    <div>
                        <small class="text-muted">${date}</small>
                        <div><strong>${calc.results?.totalArea?.toFixed(2) || 0} m²</strong></div>
                        <div><small>${typeMap[calc.results?.formworkType] || calc.results?.formworkType}</small></div>
                    </div>
                    <div class="text-left">
                        <span class="badge" style="background-color: #6c757d;">${calc.currency || "AFN"}</span>
                        <div>${formatFormWorkCurrency(calc.results?.totalCost || 0)}</div>
                    </div>
                </div>
            `;
      });
    modalBody.innerHTML = html;
  }

  // نمایش مودال با Bootstrap
  try {
    const modal = new bootstrap.Modal(
      document.getElementById("formWorkHistoryModal"),
    );
    modal.show();
  } catch (e) {
    console.error("خطا در نمایش مودال:", e);
  }
}

function loadFormWorkHistoryItem(index) {
  const saved = JSON.parse(
    localStorage.getItem("formWorkCalculations") || "[]",
  );
  const calc = saved[index];

  if (!calc || !calc.results) return;

  // بستن مودال
  try {
    const modal = bootstrap.Modal.getInstance(
      document.getElementById("formWorkHistoryModal"),
    );
    if (modal) modal.hide();
  } catch (e) {
    console.error("خطا در بستن مودال:", e);
  }

  // تنظیم واحد پول
  if (calc.currency === "USD" && currentFormWorkCurrency === "AFN") {
    document.getElementById("formWorkCurrencySelect").value = "USD";
    changeFormWorkCurrencyType("USD");
  } else if (calc.currency === "AFN" && currentFormWorkCurrency === "USD") {
    document.getElementById("formWorkCurrencySelect").value = "AFN";
    changeFormWorkCurrencyType("AFN");
  }

  formWorkLastResults = calc.results;
  updateFormWorkResultsTables(formWorkLastResults);

  showFormWorkAlert(
    formWorkLanguages[currentFormWorkLanguage].loaded,
    "success",
  );
}

function saveFormWorkCalculation() {
  if (!formWorkLastResults) {
    showFormWorkAlert(
      formWorkLanguages[currentFormWorkLanguage].warning,
      "warning",
    );
    return;
  }

  const saved = JSON.parse(
    localStorage.getItem("formWorkCalculations") || "[]",
  );
  const calculation = {
    date: new Date().toLocaleString(
      currentFormWorkLanguage === "eng" ? "en-US" : "fa-IR",
    ),
    results: { ...formWorkLastResults },
    currency: currentFormWorkCurrency,
  };

  saved.push(calculation);

  // محدود کردن به 30 مورد آخر
  if (saved.length > 30) {
    saved.splice(0, saved.length - 30);
  }

  localStorage.setItem("formWorkCalculations", JSON.stringify(saved));
  showFormWorkAlert(
    formWorkLanguages[currentFormWorkLanguage].saved,
    "success",
  );
}

// ========== PDF ==========

function generateFormWorkPDF() {
  if (!formWorkLastResults) {
    showFormWorkAlert(
      formWorkLanguages[currentFormWorkLanguage].warning,
      "warning",
    );
    return;
  }

  if (typeof html2pdf === "undefined") {
    showFormWorkAlert(
      formWorkLanguages[currentFormWorkLanguage].pdfError,
      "error",
    );
    return;
  }

  const element = document.getElementById("calculator-card");
  if (!element) return;

  const opt = {
    margin: [0.5, 0.5, 0.5, 0.5],
    filename: `formwork_calculation_${new Date().getTime()}.pdf`,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, logging: false },
    jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
  };

  showFormWorkAlert(
    formWorkLanguages[currentFormWorkLanguage].loading,
    "info",
    2000,
  );

  try {
    html2pdf().set(opt).from(element).save();
  } catch (error) {
    console.error("خطا در ساخت PDF:", error);
    showFormWorkAlert(
      formWorkLanguages[currentFormWorkLanguage].pdfError,
      "error",
    );
  }
}

// ========== اشتراک‌گذاری ==========

function shareFormWorkResults() {
  if (!formWorkLastResults) {
    showFormWorkAlert(
      formWorkLanguages[currentFormWorkLanguage].warning,
      "warning",
    );
    return;
  }

  const trans = formWorkLanguages[currentFormWorkLanguage];

  const typeMap = {
    wall: trans.wallFormwork,
    column: trans.columnFormwork,
    beam: trans.beamFormwork,
    slab: trans.slabFormwork,
    foundation: trans.foundationFormwork,
  };

  const text = `
🪚 ${trans.appTitle} (${typeMap[formWorkLastResults.formworkType]})
📅 ${new Date().toLocaleString()}
==================
📏 ${trans.area}: ${formWorkLastResults.totalArea.toFixed(2)} m²
💰 ${trans.totalCost}: ${formatFormWorkCurrency(formWorkLastResults.totalCost)}
==================
📱 ${trans.appTitle}
    `;

  if (navigator.share) {
    navigator
      .share({
        title: trans.appTitle,
        text: text,
      })
      .catch(() => copyFormWorkToClipboard(text));
  } else {
    copyFormWorkToClipboard(text);
  }
}

function copyFormWorkToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        showFormWorkAlert(
          formWorkLanguages[currentFormWorkLanguage].copied,
          "success",
        );
      })
      .catch(() => {
        fallbackFormWorkCopy(text);
      });
  } else {
    fallbackFormWorkCopy(text);
  }
}

function fallbackFormWorkCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  try {
    document.execCommand("copy");
    showFormWorkAlert(
      formWorkLanguages[currentFormWorkLanguage].copied,
      "success",
    );
  } catch (err) {
    prompt(formWorkLanguages[currentFormWorkLanguage].info, text);
  }

  document.body.removeChild(textarea);
}

// ========== مقداردهی اولیه ==========

document.addEventListener("DOMContentLoaded", function () {
  console.log("صفحه فارم ورک کاملاً بارگذاری شد");

  // شروع تایمر
  updateFormWorkTime();
  setInterval(updateFormWorkTime, 1000);

  // تنظیم رویدادها
  setupFormWorkEventListeners();

  // بارگذاری زبان ذخیره شده
  const savedLang = localStorage.getItem("preferredFormWorkLanguage");
  if (savedLang && formWorkLanguages[savedLang]) {
    document.getElementById("formWorkLanguageSelect").value = savedLang;
    changeFormWorkLanguage(savedLang);
  }

  // بارگذاری واحد پول ذخیره شده
  const savedCurrency = localStorage.getItem("preferredFormWorkCurrency");
  if (savedCurrency) {
    document.getElementById("formWorkCurrencySelect").value = savedCurrency;
    changeFormWorkCurrencyType(savedCurrency);
  }

  // تنظیم توضیح اولیه
  updateFormWorkDescription();

  // محاسبۀ اولیه
  setTimeout(() => {
    calculateFormWork();

    // بارگذاری آخرین محاسبه
    try {
      const saved = JSON.parse(
        localStorage.getItem("formWorkCalculations") || "[]",
      );
      if (saved.length > 0) {
        const last = saved[saved.length - 1];
        if (
          last &&
          last.currency &&
          last.currency !== currentFormWorkCurrency
        ) {
          document.getElementById("formWorkCurrencySelect").value =
            last.currency;
          changeFormWorkCurrencyType(last.currency);
        }
      }
    } catch (e) {
      console.error("خطا در بارگذاری تاریخچه:", e);
    }
  }, 200);
});

function setupFormWorkEventListeners() {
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
        calculateFormWork();
      }
    });
  });

  // ذخیره انتخاب واحد پول
  const currencySelect = document.getElementById("formWorkCurrencySelect");
  if (currencySelect) {
    currencySelect.addEventListener("change", function () {
      localStorage.setItem("preferredFormWorkCurrency", this.value);
    });
  }

  // به‌روزرسانی توضیح با تغییر نوع قالب
  const formworkTypeSelect = document.getElementById("formworkType");
  if (formworkTypeSelect) {
    formworkTypeSelect.addEventListener("change", updateFormWorkDescription);
  }
}

// ========== توابع سراسری برای فراخوانی از HTML ==========
window.toggleFormWorkDarkMode = toggleFormWorkDarkMode;
window.updateFormWorkExchangeRate = updateFormWorkExchangeRate;
window.changeFormWorkCurrencyType = changeFormWorkCurrencyType;
window.changeFormWorkLengthUnit = changeFormWorkLengthUnit;
window.updateFormWorkDescription = updateFormWorkDescription;
window.calculateFormWork = calculateFormWork;
window.convertFormWorkUnits = convertFormWorkUnits;
window.showFormWorkHistory = showFormWorkHistory;
window.loadFormWorkHistoryItem = loadFormWorkHistoryItem;
window.saveFormWorkCalculation = saveFormWorkCalculation;
window.generateFormWorkPDF = generateFormWorkPDF;
window.shareFormWorkResults = shareFormWorkResults;
window.changeFormWorkLanguage = changeFormWorkLanguage;
