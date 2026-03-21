// ========== متغیرهای سراسری ==========
let currentTwoWaySlabCurrency = "AFN"; // برای سازگاری
let twoWaySlabLastResults = null;

// چگالی بتن (kN/m³)
const CONCRETE_DENSITY = 25;

// ضرایب لنگر برای دال دوطرفه با شرایط مرزی مختلف
// بر اساس آیین‌نامه ACI (مقادیر تقریبی برای Ly/Lx مختلف)
const momentCoefficients = {
  simply: {
    interior: {
      1.0: { ax: 0.036, ay: 0.036 },
      1.1: { ax: 0.04, ay: 0.032 },
      1.2: { ax: 0.044, ay: 0.028 },
      1.3: { ax: 0.048, ay: 0.024 },
      1.4: { ax: 0.052, ay: 0.021 },
      1.5: { ax: 0.055, ay: 0.018 },
      1.6: { ax: 0.058, ay: 0.015 },
      1.7: { ax: 0.06, ay: 0.013 },
      1.8: { ax: 0.062, ay: 0.011 },
      1.9: { ax: 0.064, ay: 0.009 },
      2.0: { ax: 0.065, ay: 0.008 },
    },
    edge: {
      1.0: { ax: 0.045, ay: 0.045 },
      1.1: { ax: 0.049, ay: 0.04 },
      1.2: { ax: 0.053, ay: 0.035 },
      1.3: { ax: 0.057, ay: 0.03 },
      1.4: { ax: 0.06, ay: 0.026 },
      1.5: { ax: 0.063, ay: 0.023 },
      1.6: { ax: 0.065, ay: 0.02 },
      1.7: { ax: 0.067, ay: 0.017 },
      1.8: { ax: 0.069, ay: 0.015 },
      1.9: { ax: 0.07, ay: 0.013 },
      2.0: { ax: 0.071, ay: 0.011 },
    },
    corner: {
      1.0: { ax: 0.054, ay: 0.054 },
      1.1: { ax: 0.058, ay: 0.048 },
      1.2: { ax: 0.062, ay: 0.042 },
      1.3: { ax: 0.065, ay: 0.037 },
      1.4: { ax: 0.068, ay: 0.032 },
      1.5: { ax: 0.07, ay: 0.028 },
      1.6: { ax: 0.072, ay: 0.024 },
      1.7: { ax: 0.074, ay: 0.021 },
      1.8: { ax: 0.075, ay: 0.018 },
      1.9: { ax: 0.076, ay: 0.016 },
      2.0: { ax: 0.077, ay: 0.014 },
    },
  },
};

// ========== توابع کمکی ==========

// نمایش زمان فعلی
function updateTwoWaySlabTime() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const ampm =
    hours >= 12
      ? currentTwoWaySlabLanguage === "eng"
        ? "PM"
        : currentTwoWaySlabLanguage === "pus"
          ? "غ.م"
          : "ب.ظ"
      : currentTwoWaySlabLanguage === "eng"
        ? "AM"
        : currentTwoWaySlabLanguage === "pus"
          ? "غ.و"
          : "ق.ظ";
  const hour12 = hours % 12 || 12;
  const timeString = `${hour12}:${minutes.toString().padStart(2, "0")} ${ampm}`;
  const timeElement = document.getElementById("currentTime");
  if (timeElement) timeElement.textContent = timeString;
}

// نمایش هشدار
function showTwoWaySlabAlert(message, type = "info", duration = 3000) {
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
function toggleTwoWaySlabDarkMode() {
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

// به‌روزرسانی مقاومت بتن
function updateTwoWayConcreteStrength() {
  const grade = document.getElementById("concreteGrade").value;
  document.getElementById("fck").value = grade;
}

// به‌روزرسانی مقاومت فولاد
function updateTwoWaySteelStrength() {
  const grade = document.getElementById("steelGrade").value;
  document.getElementById("fy").value = grade;
}

// پیدا کردن نزدیک‌ترین نسبت ابعاد در جدول ضرایب
function findClosestRatio(ratio) {
  const ratios = [1.0, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2.0];
  return ratios.reduce((prev, curr) =>
    Math.abs(curr - ratio) < Math.abs(prev - ratio) ? curr : prev,
  );
}

// استخراج ضرایب لنگر بر اساس شرایط
function getMomentCoefficients(ratio, boundary, panel) {
  const closestRatio = findClosestRatio(ratio);
  const coeffs =
    momentCoefficients.simply[panel][closestRatio] ||
    momentCoefficients.simply.interior[1.5];
  return coeffs;
}

// ========== تابع اصلی محاسبه ==========

function calculateTwoWaySlab() {
  console.log("محاسبه دال دو‌طرفه شروع شد...");

  // گرفتن مقادیر
  const spanLx = parseFloat(document.getElementById("spanLx")?.value) || 0;
  const spanLy = parseFloat(document.getElementById("spanLy")?.value) || 0;
  const slabThickness =
    parseFloat(document.getElementById("slabThickness")?.value) || 150;
  const fck = parseFloat(document.getElementById("fck")?.value) || 20;
  const fy = parseFloat(document.getElementById("fy")?.value) || 415;
  const cover =
    parseFloat(document.getElementById("concreteCover")?.value) || 20;
  const deadLoad =
    parseFloat(document.getElementById("deadLoad")?.value) || 1.5;
  const liveLoad = parseFloat(document.getElementById("liveLoad")?.value) || 2;
  const sdl = parseFloat(document.getElementById("sdl")?.value) || 1;
  const gammaDL = parseFloat(document.getElementById("gammaDL")?.value) || 1.5;
  const gammaLL = parseFloat(document.getElementById("gammaLL")?.value) || 1.5;
  const mainBarDia =
    parseFloat(document.getElementById("mainBarDia")?.value) || 12;
  const distBarDia =
    parseFloat(document.getElementById("distBarDia")?.value) || 10;
  const mainBarSpacingLx =
    parseFloat(document.getElementById("mainBarSpacingLx")?.value) || 150;
  const mainBarSpacingLy =
    parseFloat(document.getElementById("mainBarSpacingLy")?.value) || 150;
  const boundaryCondition =
    document.getElementById("boundaryCondition")?.value || "simply";
  const panelType = document.getElementById("panelType")?.value || "interior";

  // اعتبارسنجی
  if (spanLx <= 0 || spanLy <= 0 || slabThickness <= 0) {
    showTwoWaySlabAlert(
      twoWaySlabLanguages[currentTwoWaySlabLanguage].error,
      "error",
    );
    return;
  }

  // محاسبه نسبت ابعاد
  const aspectRatio = spanLy / spanLx;
  document.getElementById("aspectRatio").textContent = aspectRatio.toFixed(2);
  document.getElementById("ratioDisplay").textContent = aspectRatio.toFixed(2);

  // بدست آوردن ضرایب لنگر
  const coeffs = getMomentCoefficients(
    aspectRatio,
    boundaryCondition,
    panelType,
  );
  const alphaX = coeffs.ax;
  const alphaY = coeffs.ay;

  document.getElementById("alphaX").textContent = alphaX.toFixed(3);
  document.getElementById("alphaY").textContent = alphaY.toFixed(3);

  // محاسبه خود وزن دال
  const selfWeight = (CONCRETE_DENSITY * slabThickness) / 1000; // kN/m²

  // بار کل سرویس
  const totalServiceLoad = selfWeight + deadLoad + sdl + liveLoad; // kN/m²

  // بار نهایی طراحی
  const wu = gammaDL * (selfWeight + deadLoad + sdl) + gammaLL * liveLoad; // kN/m²

  // محاسبه لنگرها (برای عرض 1 متر)
  const momentLx = alphaX * wu * Math.pow(spanLx, 2); // kN·m/m
  const momentLy = alphaY * wu * Math.pow(spanLx, 2); // kN·m/m

  // عمق مؤثر (میانگین برای دو جهت)
  const d = slabThickness - cover - mainBarDia; // mm

  // محاسبه فولاد مورد نیاز
  const leverArm = 0.9; // ضریب بازوی اهرمی تقریبی
  const requiredSteelLx = (momentLx * 1e6) / (0.87 * fy * leverArm * d); // mm²/m
  const requiredSteelLy = (momentLy * 1e6) / (0.87 * fy * leverArm * d); // mm²/m

  // حداقل فولاد
  const minSteel = 0.0015 * 1000 * slabThickness; // mm²/m (حداقل 0.15%)

  // فولاد تأمین شده
  const mainBarArea = (Math.PI * Math.pow(mainBarDia, 2)) / 4; // mm²
  const providedSteelLx = (mainBarArea / mainBarSpacingLx) * 1000; // mm²/m
  const providedSteelLy = (mainBarArea / mainBarSpacingLy) * 1000; // mm²/m

  // محاسبه ظرفیت خمشی
  const xuLx = (0.87 * fy * providedSteelLx) / (0.36 * fck * 1000);
  const xu_limit = 0.48 * d;
  const xu_actual_Lx = Math.min(xuLx, xu_limit);
  const momentCapacityLx =
    (0.87 * fy * providedSteelLx * (d - 0.42 * xu_actual_Lx)) / 1e6; // kN·m/m

  const xuLy = (0.87 * fy * providedSteelLy) / (0.36 * fck * 1000);
  const xu_actual_Ly = Math.min(xuLy, xu_limit);
  const momentCapacityLy =
    (0.87 * fy * providedSteelLy * (d - 0.42 * xu_actual_Ly)) / 1e6; // kN·m/m

  // محاسبه ظرفیت برشی
  const shearCapacity = (0.25 * Math.sqrt(fck) * 1000 * d) / 1000; // kN/m

  // کنترل خیز (نسبت Lx/d)
  const deflectionRatio = (spanLx * 1000) / d;
  const allowableRatio = 20; // برای دال‌های دوطرفه (تقریبی)
  const deflectionOk = deflectionRatio <= allowableRatio;

  // تعیین وضعیت‌ها
  const statusLx = momentCapacityLx >= momentLx ? "safe" : "unsafe";
  const statusLy = momentCapacityLy >= momentLy ? "safe" : "unsafe";

  // ذخیره نتایج
  twoWaySlabLastResults = {
    aspectRatio,
    alphaX,
    alphaY,
    selfWeight,
    totalServiceLoad,
    ultimateLoad: wu,
    momentLx,
    momentLy,
    effectiveDepth: d,
    minSteel,
    requiredSteelLx,
    requiredSteelLy,
    providedSteelLx,
    providedSteelLy,
    momentCapacityLx,
    momentCapacityLy,
    shearCapacity,
    deflectionRatio,
    deflectionOk,
    statusLx,
    statusLy,
    spanLx,
    spanLy,
    slabThickness,
    mainBarDia,
    mainBarSpacingLx,
    mainBarSpacingLy,
  };

  console.log("نتایج دال دو‌طرفه:", twoWaySlabLastResults);

  // به‌روزرسانی جداول
  updateTwoWaySlabResultsTables(twoWaySlabLastResults);

  showTwoWaySlabAlert(
    twoWaySlabLanguages[currentTwoWaySlabLanguage].success,
    "success",
  );
}

// ========== به‌روزرسانی جداول ==========

function updateTwoWaySlabResultsTables(results) {
  if (!results) return;

  // جدول نتایج طراحی
  document.getElementById("aspectRatio").textContent =
    results.aspectRatio.toFixed(2);
  document.getElementById("alphaX").textContent = results.alphaX.toFixed(3);
  document.getElementById("alphaY").textContent = results.alphaY.toFixed(3);
  document.getElementById("selfWeight").textContent =
    results.selfWeight.toFixed(2);
  document.getElementById("totalServiceLoad").textContent =
    results.totalServiceLoad.toFixed(2);
  document.getElementById("ultimateLoad").textContent =
    results.ultimateLoad.toFixed(2);
  document.getElementById("momentLx").textContent = results.momentLx.toFixed(2);
  document.getElementById("momentLy").textContent = results.momentLy.toFixed(2);
  document.getElementById("effectiveDepth").textContent =
    results.effectiveDepth.toFixed(0);
  document.getElementById("minSteel").textContent = results.minSteel.toFixed(0);

  // جدول نتایج آرماتور
  document.getElementById("requiredSteelLx").textContent =
    results.requiredSteelLx.toFixed(0);
  document.getElementById("providedSteelLx").textContent =
    results.providedSteelLx.toFixed(0);
  document.getElementById("requiredSteelLy").textContent =
    results.requiredSteelLy.toFixed(0);
  document.getElementById("providedSteelLy").textContent =
    results.providedSteelLy.toFixed(0);
  document.getElementById("momentCapacityLx").textContent =
    results.momentCapacityLx.toFixed(2);
  document.getElementById("momentCapacityLy").textContent =
    results.momentCapacityLy.toFixed(2);
  document.getElementById("shearCapacity").textContent =
    results.shearCapacity.toFixed(2);
  document.getElementById("deflectionRatio").textContent =
    results.deflectionRatio.toFixed(1) + " / 20";

  // تنظیم وضعیت‌ها
  setStatusCell("statusLx", results.statusLx);
  setStatusCell("statusLy", results.statusLy);
}

// تابع کمکی برای تنظیم وضعیت
function setStatusCell(elementId, status) {
  const element = document.getElementById(elementId);
  if (!element) return;

  const trans = twoWaySlabLanguages[currentTwoWaySlabLanguage];

  switch (status) {
    case "safe":
      element.textContent = trans.safe;
      element.className = "status-safe";
      break;
    case "unsafe":
      element.textContent = trans.unsafe;
      element.className = "status-unsafe";
      break;
    default:
      element.textContent = "-";
  }
}
// ========== تاریخچه ==========

function showTwoWaySlabHistory() {
  const saved = JSON.parse(
    localStorage.getItem("twoWaySlabCalculations") || "[]",
  );
  const modalBody = document.getElementById("twoWaySlabHistoryModalBody");
  const modalTitle = document.getElementById("historyModalTitle");

  if (!modalBody) return;

  if (modalTitle) {
    modalTitle.textContent =
      twoWaySlabLanguages[currentTwoWaySlabLanguage].history;
  }

  if (saved.length === 0) {
    modalBody.innerHTML = `<p class="text-center text-muted my-3">${twoWaySlabLanguages[currentTwoWaySlabLanguage].noHistory}</p>`;
  } else {
    let html = "";
    saved
      .slice()
      .reverse()
      .forEach((calc, index) => {
        const actualIndex = saved.length - 1 - index;
        const date = calc.date || new Date().toLocaleString();
        html += `
                <div class="history-item" onclick="loadTwoWaySlabHistoryItem(${actualIndex})">
                    <div>
                        <small class="text-muted">${date}</small>
                        <div><strong>Lx/Ly = ${calc.results?.aspectRatio?.toFixed(2) || 0}</strong></div>
                        <div><small>Mx = ${calc.results?.momentLx?.toFixed(2) || 0} kN·m</small></div>
                    </div>
                    <div class="text-left">
                        <span class="badge" style="background-color: #16a085;">${calc.id || "2W Slab"}</span>
                    </div>
                </div>
            `;
      });
    modalBody.innerHTML = html;
  }

  // نمایش مودال با Bootstrap
  try {
    const modal = new bootstrap.Modal(
      document.getElementById("twoWaySlabHistoryModal"),
    );
    modal.show();
  } catch (e) {
    console.error("خطا در نمایش مودال:", e);
  }
}

function loadTwoWaySlabHistoryItem(index) {
  const saved = JSON.parse(
    localStorage.getItem("twoWaySlabCalculations") || "[]",
  );
  const calc = saved[index];

  if (!calc || !calc.results) return;

  // بستن مودال
  try {
    const modal = bootstrap.Modal.getInstance(
      document.getElementById("twoWaySlabHistoryModal"),
    );
    if (modal) modal.hide();
  } catch (e) {
    console.error("خطا در بستن مودال:", e);
  }

  twoWaySlabLastResults = calc.results;
  updateTwoWaySlabResultsTables(twoWaySlabLastResults);

  // به‌روزرسانی مقادیر نمایشی اضافی
  document.getElementById("aspectRatio").textContent =
    twoWaySlabLastResults.aspectRatio.toFixed(2);
  document.getElementById("alphaX").textContent =
    twoWaySlabLastResults.alphaX.toFixed(3);
  document.getElementById("alphaY").textContent =
    twoWaySlabLastResults.alphaY.toFixed(3);
  document.getElementById("ratioDisplay").textContent =
    twoWaySlabLastResults.aspectRatio.toFixed(2);

  showTwoWaySlabAlert(
    twoWaySlabLanguages[currentTwoWaySlabLanguage].loaded,
    "success",
  );
}

function saveTwoWaySlabCalculation() {
  if (!twoWaySlabLastResults) {
    showTwoWaySlabAlert(
      twoWaySlabLanguages[currentTwoWaySlabLanguage].warning,
      "warning",
    );
    return;
  }

  const saved = JSON.parse(
    localStorage.getItem("twoWaySlabCalculations") || "[]",
  );
  const calculation = {
    date: new Date().toLocaleString(
      currentTwoWaySlabLanguage === "eng" ? "en-US" : "fa-IR",
    ),
    results: { ...twoWaySlabLastResults },
    id: `Lx=${twoWaySlabLastResults.spanLx.toFixed(2)}m`,
  };

  saved.push(calculation);

  // محدود کردن به 30 مورد آخر
  if (saved.length > 30) {
    saved.splice(0, saved.length - 30);
  }

  localStorage.setItem("twoWaySlabCalculations", JSON.stringify(saved));
  showTwoWaySlabAlert(
    twoWaySlabLanguages[currentTwoWaySlabLanguage].saved,
    "success",
  );
}

// ========== PDF ==========

function generateTwoWaySlabPDF() {
  if (!twoWaySlabLastResults) {
    showTwoWaySlabAlert(
      twoWaySlabLanguages[currentTwoWaySlabLanguage].warning,
      "warning",
    );
    return;
  }

  if (typeof html2pdf === "undefined") {
    showTwoWaySlabAlert(
      twoWaySlabLanguages[currentTwoWaySlabLanguage].pdfError,
      "error",
    );
    return;
  }

  const element = document.getElementById("calculator-card");
  if (!element) return;

  const opt = {
    margin: [0.5, 0.5, 0.5, 0.5],
    filename: `two_way_slab_${new Date().getTime()}.pdf`,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, logging: false },
    jsPDF: { unit: "in", format: "a4", orientation: "landscape" },
  };

  showTwoWaySlabAlert(
    twoWaySlabLanguages[currentTwoWaySlabLanguage].loading,
    "info",
    2000,
  );

  try {
    html2pdf().set(opt).from(element).save();
  } catch (error) {
    console.error("خطا در ساخت PDF:", error);
    showTwoWaySlabAlert(
      twoWaySlabLanguages[currentTwoWaySlabLanguage].pdfError,
      "error",
    );
  }
}

// ========== اشتراک‌گذاری ==========

function shareTwoWaySlabResults() {
  if (!twoWaySlabLastResults) {
    showTwoWaySlabAlert(
      twoWaySlabLanguages[currentTwoWaySlabLanguage].warning,
      "warning",
    );
    return;
  }

  const trans = twoWaySlabLanguages[currentTwoWaySlabLanguage];

  const text = `
🏗️ ${trans.appTitle}
📅 ${new Date().toLocaleString()}
==================
📏 ${trans.spanLx}: ${twoWaySlabLastResults.spanLx} m
📏 ${trans.spanLy}: ${twoWaySlabLastResults.spanLy} m
📐 ${trans.aspectRatio}: ${twoWaySlabLastResults.aspectRatio.toFixed(2)}
==================
⚖️ ${trans.momentLx}: ${twoWaySlabLastResults.momentLx.toFixed(2)} kN·m/m
⚖️ ${trans.momentLy}: ${twoWaySlabLastResults.momentLy.toFixed(2)} kN·m/m
🔄 ${trans.requiredSteelLx}: ${twoWaySlabLastResults.requiredSteelLx.toFixed(0)} mm²/m
🔄 ${trans.requiredSteelLy}: ${twoWaySlabLastResults.requiredSteelLy.toFixed(0)} mm²/m
==================
📱 ${trans.appTitle}
    `;

  if (navigator.share) {
    navigator
      .share({
        title: trans.appTitle,
        text: text,
      })
      .catch(() => copyTwoWaySlabToClipboard(text));
  } else {
    copyTwoWaySlabToClipboard(text);
  }
}

function copyTwoWaySlabToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        showTwoWaySlabAlert(
          twoWaySlabLanguages[currentTwoWaySlabLanguage].copied,
          "success",
        );
      })
      .catch(() => {
        fallbackTwoWaySlabCopy(text);
      });
  } else {
    fallbackTwoWaySlabCopy(text);
  }
}

function fallbackTwoWaySlabCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  try {
    document.execCommand("copy");
    showTwoWaySlabAlert(
      twoWaySlabLanguages[currentTwoWaySlabLanguage].copied,
      "success",
    );
  } catch (err) {
    prompt(twoWaySlabLanguages[currentTwoWaySlabLanguage].info, text);
  }

  document.body.removeChild(textarea);
}

// ========== مقداردهی اولیه ==========

document.addEventListener("DOMContentLoaded", function () {
  console.log("صفحه دال دو‌طرفه کاملاً بارگذاری شد");

  // شروع تایمر
  updateTwoWaySlabTime();
  setInterval(updateTwoWaySlabTime, 1000);

  // تنظیم رویدادها
  setupTwoWaySlabEventListeners();

  // بارگذاری زبان ذخیره شده
  const savedLang = localStorage.getItem("preferredTwoWaySlabLanguage");
  if (savedLang && twoWaySlabLanguages[savedLang]) {
    document.getElementById("twoWaySlabLanguageSelect").value = savedLang;
    changeTwoWaySlabLanguage(savedLang);
  }

  // تنظیم مقادیر اولیه
  updateTwoWayConcreteStrength();
  updateTwoWaySteelStrength();

  // محاسبۀ اولیه
  setTimeout(() => {
    calculateTwoWaySlab();

    // بارگذاری آخرین محاسبه
    try {
      const saved = JSON.parse(
        localStorage.getItem("twoWaySlabCalculations") || "[]",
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

function setupTwoWaySlabEventListeners() {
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
        calculateTwoWaySlab();
      }
    });
  });

  // به‌روزرسانی نسبت ابعاد با تغییر مقادیر
  document
    .getElementById("spanLx")
    ?.addEventListener("input", updateAspectRatio);
  document
    .getElementById("spanLy")
    ?.addEventListener("input", updateAspectRatio);
}

function updateAspectRatio() {
  const lx = parseFloat(document.getElementById("spanLx")?.value) || 0;
  const ly = parseFloat(document.getElementById("spanLy")?.value) || 0;

  if (lx > 0 && ly > 0) {
    const ratio = ly / lx;
    document.getElementById("ratioDisplay").textContent = ratio.toFixed(2);
  }
}

// ========== توابع سراسری برای فراخوانی از HTML ==========
window.toggleTwoWaySlabDarkMode = toggleTwoWaySlabDarkMode;
window.updateTwoWayConcreteStrength = updateTwoWayConcreteStrength;
window.updateTwoWaySteelStrength = updateTwoWaySteelStrength;
window.calculateTwoWaySlab = calculateTwoWaySlab;
window.showTwoWaySlabHistory = showTwoWaySlabHistory;
window.loadTwoWaySlabHistoryItem = loadTwoWaySlabHistoryItem;
window.saveTwoWaySlabCalculation = saveTwoWaySlabCalculation;
window.generateTwoWaySlabPDF = generateTwoWaySlabPDF;
window.shareTwoWaySlabResults = shareTwoWaySlabResults;
window.changeTwoWaySlabLanguage = changeTwoWaySlabLanguage;
window.updateAspectRatio = updateAspectRatio;
