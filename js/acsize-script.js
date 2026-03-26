// ========== متغیرهای سراسری ==========
let currentAcSizeCurrency = "AFN";
let acSizeExchangeRate = 85;
let acSizeLastResults = null;

// نرخ‌های تبدیل واحد
const acUnitConversions = {
  btu: { factor: 1, name: { prs: "BTU/h", pus: "BTU/h", eng: "BTU/h" } },
  tons: { factor: 1 / 12000, name: { prs: "تن", pus: "ټنه", eng: "tons" } },
  watts: { factor: 0.293, name: { prs: "وات", pus: "واټ", eng: "watts" } },
};

// ========== توابع کمکی ==========

// نمایش زمان فعلی
function updateAcSizeTime() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const ampm =
    hours >= 12
      ? currentAcSizeLanguage === "eng"
        ? "PM"
        : currentAcSizeLanguage === "pus"
          ? "غ.م"
          : "ب.ظ"
      : currentAcSizeLanguage === "eng"
        ? "AM"
        : currentAcSizeLanguage === "pus"
          ? "غ.و"
          : "ق.ظ";
  const hour12 = hours % 12 || 12;
  const timeString = `${hour12}:${minutes.toString().padStart(2, "0")} ${ampm}`;
  const timeElement = document.getElementById("currentTime");
  if (timeElement) timeElement.textContent = timeString;
}

// نمایش هشدار
function showAcSizeAlert(message, type = "info", duration = 3000) {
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
function formatAcSizeCurrency(amount) {
  if (amount === undefined || amount === null) return "-";
  if (currentAcSizeCurrency === "AFN") {
    return amount.toFixed(2) + " ؋";
  } else {
    return "$" + amount.toFixed(2);
  }
}

// ========== توابع اصلی ==========

// تغییر نوع واحد پول
function changeAcSizeCurrencyType(type) {
  currentAcSizeCurrency = type;

  // به‌روزرسانی نمادها
  document
    .querySelectorAll(".currency-symbol, .currency-unit")
    .forEach((el) => {
      el.textContent = currentAcSizeCurrency === "AFN" ? "؋" : "$";
    });

  if (acSizeLastResults) {
    calculateAcSize();
  }

  // ذخیره در localStorage
  localStorage.setItem("preferredAcSizeCurrency", type);
}

// حالت تاریک
function toggleAcSizeDarkMode() {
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
function updateAcSizeExchangeRate() {
  const rateInput = document.getElementById("exchangeRate");
  if (rateInput) {
    acSizeExchangeRate = parseFloat(rateInput.value) || 85;
    if (acSizeLastResults) {
      calculateAcSize();
    }
  }
}

// تغییر واحد طول
function changeAcSizeLengthUnit() {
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

// ========== تابع اصلی محاسبه ==========

function calculateAcSize() {
  console.log("محاسبه سایز کولر شروع شد...");

  // گرفتن مقادیر
  let roomLength =
    parseFloat(document.getElementById("roomLength")?.value) || 0;
  let roomWidth = parseFloat(document.getElementById("roomWidth")?.value) || 0;
  let roomHeight =
    parseFloat(document.getElementById("roomHeight")?.value) || 0;

  const occupants =
    parseFloat(document.getElementById("occupants")?.value) || 0;
  const windows = parseFloat(document.getElementById("windows")?.value) || 0;
  const windowArea =
    parseFloat(document.getElementById("windowArea")?.value) || 0;
  const doors = parseFloat(document.getElementById("doors")?.value) || 0;
  const insulation =
    parseFloat(document.getElementById("insulation")?.value) || 1.0;
  const sunlight =
    parseFloat(document.getElementById("sunlight")?.value) || 1.0;
  const appliances =
    parseFloat(document.getElementById("appliances")?.value) || 0;
  const climate = parseFloat(document.getElementById("climate")?.value) || 1.0;

  const roomType = document.getElementById("roomType")?.value || "bedroom";

  const pricePerKwh =
    parseFloat(document.getElementById("pricePerKwh")?.value) || 0;
  const hoursPerDay =
    parseFloat(document.getElementById("hoursPerDay")?.value) || 8;
  const monthsPerYear =
    parseFloat(document.getElementById("monthsPerYear")?.value) || 6;

  // تبدیل واحد طول به متر
  const unit = document.getElementById("lengthUnit")?.value || "m";

  if (unit === "cm") {
    roomLength = roomLength / 100;
    roomWidth = roomWidth / 100;
    roomHeight = roomHeight / 100;
  } else if (unit === "ft") {
    roomLength = roomLength / 3.28084;
    roomWidth = roomWidth / 3.28084;
    roomHeight = roomHeight / 3.28084;
  }

  // اعتبارسنجی
  if (roomLength <= 0 || roomWidth <= 0 || roomHeight <= 0) {
    showAcSizeAlert(acSizeLanguages[currentAcSizeLanguage].error, "error");
    return;
  }

  // محاسبه مساحت و حجم
  const roomArea = roomLength * roomWidth;
  const roomVolume = roomArea * roomHeight;

  // محاسبه ظرفیت پایه (BTU/h)
  // 20 BTU/h به ازای هر متر مربع
  let baseCapacity = roomArea * 20;

  // اضافه کردن بار افراد (600 BTU/h هر نفر)
  baseCapacity += occupants * 600;

  // اضافه کردن بار پنجره‌ها (500 BTU/h هر پنجره متوسط)
  baseCapacity += windows * 500;

  // اضافه کردن بار مساحت پنجره (اگر بیشتر از حد معمول باشد)
  if (windowArea > 2) {
    baseCapacity += (windowArea - 2) * 250;
  }

  // اضافه کردن بار درها (200 BTU/h هر در)
  baseCapacity += doors * 200;

  // اضافه کردن بار تجهیزات الکتریکی (1 وات = 3.41 BTU/h)
  baseCapacity += appliances * 3.41;

  // اعمال ضرایب
  let finalCapacity = baseCapacity;

  // ضریب عایق‌بندی (هرچه عایق بهتر باشد، ضریب بیشتر است)
  finalCapacity = finalCapacity / insulation;

  // ضریب نور خورشید
  finalCapacity = finalCapacity * sunlight;

  // ضریب اقلیمی
  finalCapacity = finalCapacity * climate;

  // تنظیم بر اساس نوع اتاق
  if (roomType === "kitchen") {
    finalCapacity += 4000; // آشپزخانه گرمتر است
  } else if (roomType === "hall") {
    finalCapacity *= 1.2; // تالارهای بزرگ
  }

  // گرد کردن به نزدیک‌ترین 1000
  finalCapacity = Math.round(finalCapacity / 1000) * 1000;

  // محاسبه ظرفیت بر حسب تن (1 تن = 12000 BTU/h)
  const capacityTons = finalCapacity / 12000;

  // محاسبه ظرفیت بر حسب وات (1 وات = 3.41 BTU/h)
  const capacityWatts = finalCapacity / 3.41;

  // توان مصرفی تقریبی (EER حدود 10 برای کولرهای معمولی)
  const powerConsumption = capacityWatts / 10;

  // هزینه انرژی سالانه
  let energyCost = 0;
  if (pricePerKwh > 0) {
    // مصرف سالانه (کیلووات ساعت) = توان (کیلووات) × ساعت در روز × روز در سال
    const daysPerMonth = 30;
    const annualKwh =
      (powerConsumption / 1000) * hoursPerDay * daysPerMonth * monthsPerYear;
    energyCost = annualKwh * pricePerKwh;

    if (currentAcSizeCurrency !== "AFN") {
      energyCost = energyCost / acSizeExchangeRate;
    }
  }

  // تعیین نوع کولر مناسب
  let acType = "";
  if (capacityTons < 1) {
    acType = acSizeLanguages[currentAcSizeLanguage].windowUnit;
  } else if (capacityTons >= 1 && capacityTons <= 3) {
    acType = acSizeLanguages[currentAcSizeLanguage].miniSplit;
  } else if (capacityTons > 3 && capacityTons <= 5) {
    acType = acSizeLanguages[currentAcSizeLanguage].centralAC;
  } else {
    acType = acSizeLanguages[currentAcSizeLanguage].centralAC;
  }

  // ارزیابی اندازه
  let sizeAssessment = "";
  if (finalCapacity < roomArea * 15) {
    sizeAssessment = acSizeLanguages[currentAcSizeLanguage].tooSmall;
  } else if (finalCapacity > roomArea * 25) {
    sizeAssessment = acSizeLanguages[currentAcSizeLanguage].tooLarge;
  } else {
    sizeAssessment = acSizeLanguages[currentAcSizeLanguage].perfect;
  }

  // به‌روزرسانی توصیه‌ها
  document.getElementById("acTypeRecommendation").innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${acType}</span>
    `;

  document.getElementById("sizeAssessment").innerHTML = `
        <i class="fas fa-thermometer-half"></i>
        <span>${sizeAssessment}</span>
    `;

  // ذخیره نتایج
  acSizeLastResults = {
    roomArea,
    roomVolume,
    baseCapacity,
    finalCapacity,
    capacityTons,
    capacityWatts,
    powerConsumption,
    energyCost,
    acType,
    sizeAssessment,
  };

  console.log("نتایج سایز کولر:", acSizeLastResults);

  // به‌روزرسانی جدول
  updateAcSizeResultsTables(acSizeLastResults);

  showAcSizeAlert(acSizeLanguages[currentAcSizeLanguage].success, "success");
}

// ========== به‌روزرسانی جدول ==========

function updateAcSizeResultsTables(results) {
  if (!results) return;

  document.getElementById("roomArea").textContent = results.roomArea.toFixed(2);
  document.getElementById("roomVolume").textContent =
    results.roomVolume.toFixed(2);
  document.getElementById("capacityBTU").textContent = Math.round(
    results.finalCapacity,
  );
  document.getElementById("capacityTons").textContent =
    results.capacityTons.toFixed(2);
  document.getElementById("capacityWatts").textContent = Math.round(
    results.capacityWatts,
  );
  document.getElementById("powerConsumption").textContent = Math.round(
    results.powerConsumption,
  );
  document.getElementById("energyCost").textContent = formatAcSizeCurrency(
    results.energyCost,
  );
}

// ========== تبدیل واحدها ==========

let currentAcUnit = "btu";

function convertAcSizeUnits() {
  if (!acSizeLastResults) {
    showAcSizeAlert(acSizeLanguages[currentAcSizeLanguage].warning, "warning");
    return;
  }

  const units = ["btu", "tons", "watts"];
  const nextIndex = (units.indexOf(currentAcUnit) + 1) % units.length;
  currentAcUnit = units[nextIndex];

  const conv = acUnitConversions[currentAcUnit];
  const unitName = conv.name[currentAcSizeLanguage];

  let displayValue;
  if (currentAcUnit === "btu") {
    displayValue = acSizeLastResults.finalCapacity;
  } else if (currentAcUnit === "tons") {
    displayValue = acSizeLastResults.capacityTons;
  } else {
    displayValue = acSizeLastResults.capacityWatts;
  }

  // به‌روزرسانی نمایش واحد در جدول
  document
    .querySelectorAll(".btu-unit, .tons-unit, .watts-unit")
    .forEach((el) => {
      if (currentAcUnit === "btu") {
        el.textContent = unitName;
      } else if (currentAcUnit === "tons") {
        el.textContent = unitName;
      } else {
        el.textContent = unitName;
      }
    });

  // به‌روزرسانی مقادیر
  if (currentAcUnit === "btu") {
    document.getElementById("capacityBTU").textContent =
      Math.round(displayValue);
    document.getElementById("capacityTons").textContent = (
      displayValue / 12000
    ).toFixed(2);
    document.getElementById("capacityWatts").textContent = Math.round(
      displayValue / 3.41,
    );
  } else if (currentAcUnit === "tons") {
    document.getElementById("capacityBTU").textContent = Math.round(
      displayValue * 12000,
    );
    document.getElementById("capacityTons").textContent =
      displayValue.toFixed(2);
    document.getElementById("capacityWatts").textContent = Math.round(
      (displayValue * 12000) / 3.41,
    );
  } else {
    document.getElementById("capacityBTU").textContent = Math.round(
      displayValue * 3.41,
    );
    document.getElementById("capacityTons").textContent = (
      (displayValue * 3.41) /
      12000
    ).toFixed(2);
    document.getElementById("capacityWatts").textContent =
      Math.round(displayValue);
  }

  // به‌روزرسانی بج‌ها
  const badges = document.querySelectorAll(".unit-badge");
  badges.forEach((badge) => {
    badge.textContent = unitName;
  });

  showAcSizeAlert(
    `${acSizeLanguages[currentAcSizeLanguage].clickToConvert}: ${unitName}`,
    "info",
    2000,
  );
}

// ========== تاریخچه ==========

function showAcSizeHistory() {
  const saved = JSON.parse(localStorage.getItem("acSizeCalculations") || "[]");
  const modalBody = document.getElementById("acSizeHistoryModalBody");
  const modalTitle = document.getElementById("historyModalTitle");

  if (!modalBody) return;

  if (modalTitle) {
    modalTitle.textContent = acSizeLanguages[currentAcSizeLanguage].history;
  }

  if (saved.length === 0) {
    modalBody.innerHTML = `<p class="text-center text-muted my-3">${acSizeLanguages[currentAcSizeLanguage].noHistory}</p>`;
  } else {
    let html = "";
    saved
      .slice()
      .reverse()
      .forEach((calc, index) => {
        const actualIndex = saved.length - 1 - index;
        const date = calc.date || new Date().toLocaleString();
        html += `
                <div class="history-item" onclick="loadAcSizeHistoryItem(${actualIndex})">
                    <div>
                        <small class="text-muted">${date}</small>
                        <div><strong>${calc.results?.finalCapacity?.toFixed(0) || 0} BTU/h</strong></div>
                        <div><small>${calc.results?.roomArea?.toFixed(1) || 0} m²</small></div>
                    </div>
                    <div class="text-left">
                        <span class="badge" style="background-color: #00a8cc;">${calc.currency || "AFN"}</span>
                        <div>${formatAcSizeCurrency(calc.results?.energyCost || 0)}</div>
                    </div>
                </div>
            `;
      });
    modalBody.innerHTML = html;
  }

  // نمایش مودال با Bootstrap
  try {
    const modal = new bootstrap.Modal(
      document.getElementById("acSizeHistoryModal"),
    );
    modal.show();
  } catch (e) {
    console.error("خطا در نمایش مودال:", e);
  }
}

function loadAcSizeHistoryItem(index) {
  const saved = JSON.parse(localStorage.getItem("acSizeCalculations") || "[]");
  const calc = saved[index];

  if (!calc || !calc.results) return;

  // بستن مودال
  try {
    const modal = bootstrap.Modal.getInstance(
      document.getElementById("acSizeHistoryModal"),
    );
    if (modal) modal.hide();
  } catch (e) {
    console.error("خطا در بستن مودال:", e);
  }

  // تنظیم واحد پول
  if (calc.currency === "USD" && currentAcSizeCurrency === "AFN") {
    document.getElementById("acSizeCurrencySelect").value = "USD";
    changeAcSizeCurrencyType("USD");
  } else if (calc.currency === "AFN" && currentAcSizeCurrency === "USD") {
    document.getElementById("acSizeCurrencySelect").value = "AFN";
    changeAcSizeCurrencyType("AFN");
  }

  acSizeLastResults = calc.results;
  updateAcSizeResultsTables(acSizeLastResults);

  // به‌روزرسانی توصیه‌ها
  document.getElementById("acTypeRecommendation").innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${acSizeLastResults.acType}</span>
    `;

  document.getElementById("sizeAssessment").innerHTML = `
        <i class="fas fa-thermometer-half"></i>
        <span>${acSizeLastResults.sizeAssessment}</span>
    `;

  showAcSizeAlert(acSizeLanguages[currentAcSizeLanguage].loaded, "success");
}

function saveAcSizeCalculation() {
  if (!acSizeLastResults) {
    showAcSizeAlert(acSizeLanguages[currentAcSizeLanguage].warning, "warning");
    return;
  }

  const saved = JSON.parse(localStorage.getItem("acSizeCalculations") || "[]");
  const calculation = {
    date: new Date().toLocaleString(
      currentAcSizeLanguage === "eng" ? "en-US" : "fa-IR",
    ),
    results: { ...acSizeLastResults },
    currency: currentAcSizeCurrency,
  };

  saved.push(calculation);

  // محدود کردن به 30 مورد آخر
  if (saved.length > 30) {
    saved.splice(0, saved.length - 30);
  }

  localStorage.setItem("acSizeCalculations", JSON.stringify(saved));
  showAcSizeAlert(acSizeLanguages[currentAcSizeLanguage].saved, "success");
}

// ========== PDF ==========

function generateAcSizePDF() {
  if (!acSizeLastResults) {
    showAcSizeAlert(acSizeLanguages[currentAcSizeLanguage].warning, "warning");
    return;
  }

  if (typeof html2pdf === "undefined") {
    showAcSizeAlert(acSizeLanguages[currentAcSizeLanguage].pdfError, "error");
    return;
  }

  const element = document.getElementById("calculator-card");
  if (!element) return;

  const opt = {
    margin: [0.5, 0.5, 0.5, 0.5],
    filename: `ac_size_calculation_${new Date().getTime()}.pdf`,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, logging: false },
    jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
  };

  showAcSizeAlert(acSizeLanguages[currentAcSizeLanguage].loading, "info", 2000);

  try {
    html2pdf().set(opt).from(element).save();
  } catch (error) {
    console.error("خطا در ساخت PDF:", error);
    showAcSizeAlert(acSizeLanguages[currentAcSizeLanguage].pdfError, "error");
  }
}

// ========== اشتراک‌گذاری ==========

function shareAcSizeResults() {
  if (!acSizeLastResults) {
    showAcSizeAlert(acSizeLanguages[currentAcSizeLanguage].warning, "warning");
    return;
  }

  const trans = acSizeLanguages[currentAcSizeLanguage];

  const text = `
❄️ ${trans.appTitle}
📅 ${new Date().toLocaleString()}
==================
📏 ${trans.roomArea}: ${acSizeLastResults.roomArea.toFixed(2)} m²
📦 ${trans.roomVolume}: ${acSizeLastResults.roomVolume.toFixed(2)} m³
🔹 ${trans.recommendedCapacity}: ${Math.round(acSizeLastResults.finalCapacity)} BTU/h (${acSizeLastResults.capacityTons.toFixed(2)} ${trans.capacityInTons})
⚡ ${trans.requiredPower}: ${Math.round(acSizeLastResults.powerConsumption)} W
💰 ${trans.annualEnergyCost}: ${formatAcSizeCurrency(acSizeLastResults.energyCost)}
==================
🏷️ ${trans.recommendations}: ${acSizeLastResults.acType}
📊 ${acSizeLastResults.sizeAssessment}
==================
📱 ${trans.appTitle}
    `;

  if (navigator.share) {
    navigator
      .share({
        title: trans.appTitle,
        text: text,
      })
      .catch(() => copyAcSizeToClipboard(text));
  } else {
    copyAcSizeToClipboard(text);
  }
}

function copyAcSizeToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        showAcSizeAlert(
          acSizeLanguages[currentAcSizeLanguage].copied,
          "success",
        );
      })
      .catch(() => {
        fallbackAcSizeCopy(text);
      });
  } else {
    fallbackAcSizeCopy(text);
  }
}

function fallbackAcSizeCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  try {
    document.execCommand("copy");
    showAcSizeAlert(acSizeLanguages[currentAcSizeLanguage].copied, "success");
  } catch (err) {
    prompt(acSizeLanguages[currentAcSizeLanguage].info, text);
  }

  document.body.removeChild(textarea);
}

// ========== مقداردهی اولیه ==========

document.addEventListener("DOMContentLoaded", function () {
  console.log("صفحه سایز کولر کاملاً بارگذاری شد");

  // شروع تایمر
  updateAcSizeTime();
  setInterval(updateAcSizeTime, 1000);

  // تنظیم رویدادها
  setupAcSizeEventListeners();

  // بارگذاری زبان ذخیره شده
  const savedLang = localStorage.getItem("preferredAcSizeLanguage");
  if (savedLang && acSizeLanguages[savedLang]) {
    document.getElementById("acSizeLanguageSelect").value = savedLang;
    changeAcSizeLanguage(savedLang);
  }

  // بارگذاری واحد پول ذخیره شده
  const savedCurrency = localStorage.getItem("preferredAcSizeCurrency");
  if (savedCurrency) {
    document.getElementById("acSizeCurrencySelect").value = savedCurrency;
    changeAcSizeCurrencyType(savedCurrency);
  }

  // محاسبۀ اولیه
  setTimeout(() => {
    calculateAcSize();

    // بارگذاری آخرین محاسبه
    try {
      const saved = JSON.parse(
        localStorage.getItem("acSizeCalculations") || "[]",
      );
      if (saved.length > 0) {
        const last = saved[saved.length - 1];
        if (last && last.currency && last.currency !== currentAcSizeCurrency) {
          document.getElementById("acSizeCurrencySelect").value = last.currency;
          changeAcSizeCurrencyType(last.currency);
        }
      }
    } catch (e) {
      console.error("خطا در بارگذاری تاریخچه:", e);
    }
  }, 200);
});

function setupAcSizeEventListeners() {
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
        calculateAcSize();
      }
    });
  });

  // ذخیره انتخاب واحد پول
  const currencySelect = document.getElementById("acSizeCurrencySelect");
  if (currencySelect) {
    currencySelect.addEventListener("change", function () {
      localStorage.setItem("preferredAcSizeCurrency", this.value);
    });
  }
}

// ========== توابع سراسری برای فراخوانی از HTML ==========
window.toggleAcSizeDarkMode = toggleAcSizeDarkMode;
window.updateAcSizeExchangeRate = updateAcSizeExchangeRate;
window.changeAcSizeCurrencyType = changeAcSizeCurrencyType;
window.changeAcSizeLengthUnit = changeAcSizeLengthUnit;
window.calculateAcSize = calculateAcSize;
window.convertAcSizeUnits = convertAcSizeUnits;
window.showAcSizeHistory = showAcSizeHistory;
window.loadAcSizeHistoryItem = loadAcSizeHistoryItem;
window.saveAcSizeCalculation = saveAcSizeCalculation;
window.generateAcSizePDF = generateAcSizePDF;
window.shareAcSizeResults = shareAcSizeResults;
window.changeAcSizeLanguage = changeAcSizeLanguage;
