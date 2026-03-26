// ========== متغیرهای سراسری ==========
let currentOneWaySlabCurrency = 'AFN'; // برای سازگاری
let oneWaySlabLastResults = null;

// چگالی بتن (kN/m³)
const CONCRETE_DENSITY = 25;

// ضرایب اصلاحی برای شرایط مرزی مختلف
const momentCoefficients = {
    simply: 8,      // Mu = wL²/8
    continuous: 10, // Mu = wL²/10 (تقریبی)
    cantilever: 2   // Mu = wL²/2
};

const shearCoefficients = {
    simply: 2,      // Vu = wL/2
    continuous: 2,  // Vu = wL/2
    cantilever: 1   // Vu = wL
};

// ========== توابع کمکی ==========

// نمایش زمان فعلی
function updateOneWaySlabTime() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const ampm = hours >= 12 ? 
        (currentOneWaySlabLanguage === 'eng' ? 'PM' : (currentOneWaySlabLanguage === 'pus' ? 'غ.م' : 'ب.ظ')) : 
        (currentOneWaySlabLanguage === 'eng' ? 'AM' : (currentOneWaySlabLanguage === 'pus' ? 'غ.و' : 'ق.ظ'));
    const hour12 = hours % 12 || 12;
    const timeString = `${hour12}:${minutes.toString().padStart(2, '0')} ${ampm}`;
    const timeElement = document.getElementById('currentTime');
    if (timeElement) timeElement.textContent = timeString;
}

// نمایش هشدار
function showOneWaySlabAlert(message, type = 'info', duration = 3000) {
    const oldAlert = document.querySelector('.alert');
    if (oldAlert) oldAlert.remove();
    
    const alert = document.createElement('div');
    alert.className = `alert alert-${type} alert-dismissible fade show`;
    alert.role = 'alert';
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
function toggleOneWaySlabDarkMode() {
    document.body.classList.toggle('dark-mode');
    const icon = document.querySelector('#darkModeToggle i');
    if (icon) {
        if (document.body.classList.contains('dark-mode')) {
            icon.className = 'fas fa-sun';
        } else {
            icon.className = 'fas fa-moon';
        }
    }
}

// به‌روزرسانی مقاومت بتن
function updateConcreteStrength() {
    const grade = document.getElementById('concreteGrade').value;
    document.getElementById('fck').value = grade;
}

// به‌روزرسانی مقاومت فولاد
function updateSteelStrength() {
    const grade = document.getElementById('steelGrade').value;
    document.getElementById('fy').value = grade;
}

// ========== تابع اصلی محاسبه ==========

function calculateOneWaySlab() {
    console.log('محاسبه دال یک‌طرفه شروع شد...');
    
    // گرفتن مقادیر
    const spanLength = parseFloat(document.getElementById('spanLength')?.value) || 0;
    const slabWidth = parseFloat(document.getElementById('slabWidth')?.value) || 1;
    const slabThickness = parseFloat(document.getElementById('slabThickness')?.value) || 150;
    const fck = parseFloat(document.getElementById('fck')?.value) || 20;
    const fy = parseFloat(document.getElementById('fy')?.value) || 415;
    const cover = parseFloat(document.getElementById('concreteCover')?.value) || 20;
    const deadLoad = parseFloat(document.getElementById('deadLoad')?.value) || 1.5;
    const liveLoad = parseFloat(document.getElementById('liveLoad')?.value) || 2;
    const sdl = parseFloat(document.getElementById('sdl')?.value) || 1;
    const gammaDL = parseFloat(document.getElementById('gammaDL')?.value) || 1.5;
    const gammaLL = parseFloat(document.getElementById('gammaLL')?.value) || 1.5;
    const mainBarDia = parseFloat(document.getElementById('mainBarDia')?.value) || 12;
    const distBarDia = parseFloat(document.getElementById('distBarDia')?.value) || 10;
    const mainBarSpacing = parseFloat(document.getElementById('mainBarSpacing')?.value) || 150;
    const distBarSpacing = parseFloat(document.getElementById('distBarSpacing')?.value) || 200;
    const boundaryCondition = document.getElementById('boundaryCondition')?.value || 'simply';

    // اعتبارسنجی
    if (spanLength <= 0 || slabThickness <= 0) {
        showOneWaySlabAlert(oneWaySlabLanguages[currentOneWaySlabLanguage].error, 'error');
        return;
    }

    // تبدیل واحدها به متر و میلی‌متر
    const L = spanLength; // m
    const b = slabWidth; // m (عرض دال برای بارگیری)
    const h = slabThickness; // mm
    const d = h - cover - mainBarDia/2; // mm (عمق مؤثر)
    
    // محاسبه خود وزن دال
    const selfWeight = CONCRETE_DENSITY * h / 1000; // kN/m²
    
    // بار کل سرویس
    const totalServiceLoad = selfWeight + deadLoad + sdl + liveLoad; // kN/m²
    
    // بار نهایی طراحی
    const wu = gammaDL * (selfWeight + deadLoad + sdl) + gammaLL * liveLoad; // kN/m²
    
    // محاسبه لنگر طراحی بر اساس شرایط مرزی
    const momentCoef = momentCoefficients[boundaryCondition] || 8;
    const shearCoef = shearCoefficients[boundaryCondition] || 2;
    
    const Mu = wu * Math.pow(L, 2) / momentCoef; // kN·m (برای عرض 1 متر)
    const Vu = wu * L / shearCoef; // kN (برای عرض 1 متر)
    
    // محاسبه عمق مؤثر بر حسب متر
    const d_m = d / 1000;
    
    // محاسبه فولاد مورد نیاز
    // Mu = 0.87 * fy * Ast * (d - 0.42 * xu)
    // روش تقریبی: Ast = Mu / (0.87 * fy * 0.9 * d)
    const leverArm = 0.9; // ضریب بازوی اهرمی تقریبی
    let requiredSteel = (Mu * 1e6) / (0.87 * fy * leverArm * d); // mm²/m
    
    // حداقل و حداکثر فولاد بر اساس آیین‌نامه
    const minSteel = 0.0015 * b * 1000 * h; // حداقل 0.15% برای فولاد ملایم
    const maxSteel = 0.04 * b * 1000 * h; // حداکثر 4%
    
    // فولاد تأمین شده
    const mainBarArea = Math.PI * Math.pow(mainBarDia, 2) / 4; // mm²
    const providedSteel = (mainBarArea / mainBarSpacing) * 1000; // mm²/m
    
    const distBarArea = Math.PI * Math.pow(distBarDia, 2) / 4; // mm²
    const providedDistSteel = (distBarArea / distBarSpacing) * 1000; // mm²/m
    
    // محاسبه ظرفیت خمشی
    const steelRatio = providedSteel / (b * 1000 * d);
    const xu = (0.87 * fy * providedSteel) / (0.36 * fck * b * 1000);
    const xu_limit = 0.48 * d; // برای فولاد Fe415
    const xu_actual = Math.min(xu, xu_limit);
    const momentCapacity = 0.87 * fy * providedSteel * (d - 0.42 * xu_actual) / 1e6; // kN·m
    
    // محاسبه ظرفیت برشی
    const shearCapacity = 0.25 * Math.sqrt(fck) * b * 1000 * d / 1000; // kN (تقریبی)
    
    // کنترل خیز (نسبت span/d)
    const spanToDepthRatio = L * 1000 / d;
    const allowableRatio = 20; // برای دال‌های ساده (تقریبی)
    const deflectionCheck = spanToDepthRatio <= allowableRatio;
    
    // بررسی فاصله میلگردها
    const maxSpacing = Math.min(3 * h, 300); // حداکثر فاصله مجاز
    const mainSpacingOk = mainBarSpacing <= maxSpacing;
    const distSpacingOk = distBarSpacing <= maxSpacing;
    
    // تعیین وضعیت‌ها
    const steelRatioStatus = (steelRatio >= 0.0015 && steelRatio <= 0.04) ? 'safe' : 
                             (steelRatio < 0.0015) ? 'unsafe' : 'optimized';
    
    const momentStatus = momentCapacity >= Mu ? 'safe' : 'unsafe';
    const shearStatus = shearCapacity >= Vu ? 'safe' : 'unsafe';
    const deflectionStatus = deflectionCheck ? 'safe' : 'unsafe';
    const mainSpacingStatus = mainSpacingOk ? 'safe' : 'unsafe';
    const distSpacingStatus = distSpacingOk ? 'safe' : 'unsafe';

    // ذخیره نتایج
    oneWaySlabLastResults = {
        selfWeight,
        totalServiceLoad,
        ultimateLoad: wu,
        designMoment: Mu,
        shearForce: Vu,
        effectiveDepth: d,
        minSteel,
        maxSteel,
        requiredSteel,
        providedSteel,
        providedDistSteel,
        steelRatio,
        momentCapacity,
        shearCapacity,
        spanToDepthRatio,
        mainSpacing: mainBarSpacing,
        distSpacing: distBarSpacing,
        maxSpacing,
        steelRatioStatus,
        momentStatus,
        shearStatus,
        deflectionStatus,
        mainSpacingStatus,
        distSpacingStatus,
        spanLength: L,
        slabThickness: h,
        mainBarDia,
        distBarDia
    };

    console.log('نتایج دال یک‌طرفه:', oneWaySlabLastResults);

    // به‌روزرسانی جداول
    updateOneWaySlabResultsTables(oneWaySlabLastResults);
    
    showOneWaySlabAlert(oneWaySlabLanguages[currentOneWaySlabLanguage].success, 'success');
}

// ========== به‌روزرسانی جداول ==========

function updateOneWaySlabResultsTables(results) {
    if (!results) return;
    
    // جدول نتایج طراحی
    document.getElementById('selfWeight').textContent = results.selfWeight.toFixed(2);
    document.getElementById('totalServiceLoad').textContent = results.totalServiceLoad.toFixed(2);
    document.getElementById('ultimateLoad').textContent = results.ultimateLoad.toFixed(2);
    document.getElementById('designMoment').textContent = results.designMoment.toFixed(2);
    document.getElementById('shearForce').textContent = results.shearForce.toFixed(2);
    document.getElementById('effectiveDepth').textContent = results.effectiveDepth.toFixed(0);
    document.getElementById('minSteel').textContent = results.minSteel.toFixed(0);
    document.getElementById('maxSteel').textContent = results.maxSteel.toFixed(0);
    document.getElementById('requiredSteel').textContent = results.requiredSteel.toFixed(0);
    document.getElementById('providedSteel').textContent = results.providedSteel.toFixed(0);
    
    // جدول بررسی‌ها
    document.getElementById('steelRatio').textContent = (results.steelRatio * 100).toFixed(3) + '%';
    document.getElementById('momentCapacity').textContent = results.momentCapacity.toFixed(2);
    document.getElementById('shearCapacity').textContent = results.shearCapacity.toFixed(2);
    document.getElementById('deflection').textContent = (results.spanToDepthRatio).toFixed(1) + ' / 20';
    document.getElementById('mainSpacingCheck').textContent = results.mainSpacing + ' / ' + results.maxSpacing;
    document.getElementById('distSpacingCheck').textContent = results.distSpacing + ' / ' + results.maxSpacing;
    
    // تنظیم وضعیت‌ها
    setStatusCell('steelRatioStatus', results.steelRatioStatus);
    setStatusCell('momentStatus', results.momentStatus);
    setStatusCell('shearStatus', results.shearStatus);
    setStatusCell('deflectionStatus', results.deflectionStatus);
    setStatusCell('mainSpacingStatus', results.mainSpacingStatus);
    setStatusCell('distSpacingStatus', results.distSpacingStatus);
}

// تابع کمکی برای تنظیم وضعیت
function setStatusCell(elementId, status) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    const trans = oneWaySlabLanguages[currentOneWaySlabLanguage];
    
    switch(status) {
        case 'safe':
            element.textContent = trans.safe;
            element.className = 'status-safe';
            break;
        case 'unsafe':
            element.textContent = trans.unsafe;
            element.className = 'status-unsafe';
            break;
        case 'optimized':
            element.textContent = trans.optimized;
            element.className = 'status-optimized';
            break;
        default:
            element.textContent = '-';
    }
}

// ========== تاریخچه ==========

function showOneWaySlabHistory() {
    const saved = JSON.parse(localStorage.getItem('oneWaySlabCalculations') || '[]');
    const modalBody = document.getElementById('oneWaySlabHistoryModalBody');
    const modalTitle = document.getElementById('historyModalTitle');
    
    if (!modalBody) return;
    
    if (modalTitle) {
        modalTitle.textContent = oneWaySlabLanguages[currentOneWaySlabLanguage].history;
    }
    
    if (saved.length === 0) {
        modalBody.innerHTML = `<p class="text-center text-muted my-3">${oneWaySlabLanguages[currentOneWaySlabLanguage].noHistory}</p>`;
    } else {
        let html = '';
        saved.slice().reverse().forEach((calc, index) => {
            const actualIndex = saved.length - 1 - index;
            const date = calc.date || new Date().toLocaleString();
            html += `
                <div class="history-item" onclick="loadOneWaySlabHistoryItem(${actualIndex})">
                    <div>
                        <small class="text-muted">${date}</small>
                        <div><strong>L = ${calc.results?.spanLength?.toFixed(2) || 0} m</strong></div>
                        <div><small>Mu = ${calc.results?.designMoment?.toFixed(2) || 0} kN·m</small></div>
                    </div>
                    <div class="text-left">
                        <span class="badge" style="background-color: #3498db;">${calc.id || 'Slab'}</span>
                    </div>
                </div>
            `;
        });
        modalBody.innerHTML = html;
    }
    
    // نمایش مودال با Bootstrap
    try {
        const modal = new bootstrap.Modal(document.getElementById('oneWaySlabHistoryModal'));
        modal.show();
    } catch (e) {
        console.error('خطا در نمایش مودال:', e);
    }
}

function loadOneWaySlabHistoryItem(index) {
    const saved = JSON.parse(localStorage.getItem('oneWaySlabCalculations') || '[]');
    const calc = saved[index];
    
    if (!calc || !calc.results) return;
    
    // بستن مودال
    try {
        const modal = bootstrap.Modal.getInstance(document.getElementById('oneWaySlabHistoryModal'));
        if (modal) modal.hide();
    } catch (e) {
        console.error('خطا در بستن مودال:', e);
    }
    
    oneWaySlabLastResults = calc.results;
    updateOneWaySlabResultsTables(oneWaySlabLastResults);
    
    showOneWaySlabAlert(oneWaySlabLanguages[currentOneWaySlabLanguage].loaded, 'success');
}

function saveOneWaySlabCalculation() {
    if (!oneWaySlabLastResults) {
        showOneWaySlabAlert(oneWaySlabLanguages[currentOneWaySlabLanguage].warning, 'warning');
        return;
    }
    
    const saved = JSON.parse(localStorage.getItem('oneWaySlabCalculations') || '[]');
    const calculation = {
        date: new Date().toLocaleString(currentOneWaySlabLanguage === 'eng' ? 'en-US' : 'fa-IR'),
        results: { ...oneWaySlabLastResults },
        id: `L=${oneWaySlabLastResults.spanLength.toFixed(2)}m`
    };
    
    saved.push(calculation);
    
    // محدود کردن به 30 مورد آخر
    if (saved.length > 30) {
        saved.splice(0, saved.length - 30);
    }
    
    localStorage.setItem('oneWaySlabCalculations', JSON.stringify(saved));
    showOneWaySlabAlert(oneWaySlabLanguages[currentOneWaySlabLanguage].saved, 'success');
}

// ========== PDF ==========

function generateOneWaySlabPDF() {
    if (!oneWaySlabLastResults) {
        showOneWaySlabAlert(oneWaySlabLanguages[currentOneWaySlabLanguage].warning, 'warning');
        return;
    }
    
    if (typeof html2pdf === 'undefined') {
        showOneWaySlabAlert(oneWaySlabLanguages[currentOneWaySlabLanguage].pdfError, 'error');
        return;
    }
    
    const element = document.getElementById('calculator-card');
    if (!element) return;
    
    const opt = {
        margin: [0.5, 0.5, 0.5, 0.5],
        filename: `one_way_slab_${new Date().getTime()}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, logging: false },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    };
    
    showOneWaySlabAlert(oneWaySlabLanguages[currentOneWaySlabLanguage].loading, 'info', 2000);
    
    try {
        html2pdf().set(opt).from(element).save();
    } catch (error) {
        console.error('خطا در ساخت PDF:', error);
        showOneWaySlabAlert(oneWaySlabLanguages[currentOneWaySlabLanguage].pdfError, 'error');
    }
}

// ========== اشتراک‌گذاری ==========

function shareOneWaySlabResults() {
    if (!oneWaySlabLastResults) {
        showOneWaySlabAlert(oneWaySlabLanguages[currentOneWaySlabLanguage].warning, 'warning');
        return;
    }
    
    const trans = oneWaySlabLanguages[currentOneWaySlabLanguage];
    
    const text = `
🏗️ ${trans.appTitle}
📅 ${new Date().toLocaleString()}
==================
📏 ${trans.spanLength}: ${oneWaySlabLastResults.spanLength} m
📐 ${trans.slabThickness}: ${oneWaySlabLastResults.slabThickness} mm
⚖️ ${trans.designMoment}: ${oneWaySlabLastResults.designMoment.toFixed(2)} kN·m
✂️ ${trans.shearForce}: ${oneWaySlabLastResults.shearForce.toFixed(2)} kN
==================
🔄 ${trans.requiredSteelArea}: ${oneWaySlabLastResults.requiredSteel.toFixed(0)} mm²/m
🔄 ${trans.providedSteelArea}: ${oneWaySlabLastResults.providedSteel.toFixed(0)} mm²/m
⚙️ ${trans.mainBarDiameter}: ${oneWaySlabLastResults.mainBarDia} mm @ ${oneWaySlabLastResults.mainSpacing} mm
⚙️ ${trans.distributionBarDiameter}: ${oneWaySlabLastResults.distBarDia} mm @ ${oneWaySlabLastResults.distSpacing} mm
==================
📱 ${trans.appTitle}
    `;
    
    if (navigator.share) {
        navigator.share({
            title: trans.appTitle,
            text: text
        }).catch(() => copyOneWaySlabToClipboard(text));
    } else {
        copyOneWaySlabToClipboard(text);
    }
}

function copyOneWaySlabToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            showOneWaySlabAlert(oneWaySlabLanguages[currentOneWaySlabLanguage].copied, 'success');
        }).catch(() => {
            fallbackOneWaySlabCopy(text);
        });
    } else {
        fallbackOneWaySlabCopy(text);
    }
}

function fallbackOneWaySlabCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    
    try {
        document.execCommand('copy');
        showOneWaySlabAlert(oneWaySlabLanguages[currentOneWaySlabLanguage].copied, 'success');
    } catch (err) {
        prompt(oneWaySlabLanguages[currentOneWaySlabLanguage].info, text);
    }
    
    document.body.removeChild(textarea);
}

// ========== مقداردهی اولیه ==========

document.addEventListener('DOMContentLoaded', function() {
    console.log('صفحه دال یک‌طرفه کاملاً بارگذاری شد');
    
    // شروع تایمر
    updateOneWaySlabTime();
    setInterval(updateOneWaySlabTime, 1000);
    
    // تنظیم رویدادها
    setupOneWaySlabEventListeners();
    
    // بارگذاری زبان ذخیره شده
    const savedLang = localStorage.getItem('preferredOneWaySlabLanguage');
    if (savedLang && oneWaySlabLanguages[savedLang]) {
        document.getElementById('oneWaySlabLanguageSelect').value = savedLang;
        changeOneWaySlabLanguage(savedLang);
    }
    
    // تنظیم مقادیر اولیه
    updateConcreteStrength();
    updateSteelStrength();
    
    // محاسبۀ اولیه
    setTimeout(() => {
        calculateOneWaySlab();
        
        // بارگذاری آخرین محاسبه
        try {
            const saved = JSON.parse(localStorage.getItem('oneWaySlabCalculations') || '[]');
            if (saved.length > 0) {
                const last = saved[saved.length - 1];
                if (last && last.results) {
                    // فقط نمایش
                }
            }
        } catch (e) {
            console.error('خطا در بارگذاری تاریخچه:', e);
        }
    }, 200);
});

function setupOneWaySlabEventListeners() {
    // اعتبارسنجی ورودی‌ها
    document.querySelectorAll('input[type="number"]').forEach(input => {
        input.addEventListener('input', function() {
            if (this.value < 0) this.value = 0;
        });
    });
    
    // محاسبه با دکمه Enter
    document.querySelectorAll('input').forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                calculateOneWaySlab();
            }
        });
    });
}

// ========== توابع سراسری برای فراخوانی از HTML ==========
window.toggleOneWaySlabDarkMode = toggleOneWaySlabDarkMode;
window.updateConcreteStrength = updateConcreteStrength;
window.updateSteelStrength = updateSteelStrength;
window.calculateOneWaySlab = calculateOneWaySlab;
window.showOneWaySlabHistory = showOneWaySlabHistory;
window.loadOneWaySlabHistoryItem = loadOneWaySlabHistoryItem;
window.saveOneWaySlabCalculation = saveOneWaySlabCalculation;
window.generateOneWaySlabPDF = generateOneWaySlabPDF;
window.shareOneWaySlabResults = shareOneWaySlabResults;
window.changeOneWaySlabLanguage = changeOneWaySlabLanguage;