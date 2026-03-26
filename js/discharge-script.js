// ========== متغیرهای سراسری ==========
let currentDischargeCurrency = 'AFN'; // برای سازگاری
let dischargeLastResults = null;
let currentChannelType = 'rectangular';
let currentMethod = 'manning';

// نرخ‌های تبدیل واحد دبی
const dischargeConversions = {
    'm3s': { factor: 1, name: { prs: 'm³/s', pus: 'm³/s', eng: 'm³/s' } },
    'cfs': { factor: 35.315, name: { prs: 'ft³/s', pus: 'ft³/s', eng: 'ft³/s' } },
    'lps': { factor: 1000, name: { prs: 'L/s', pus: 'L/s', eng: 'L/s' } },
    'gpm': { factor: 15850.3, name: { prs: 'gal/min', pus: 'gal/min', eng: 'gal/min' } }
};

// ========== توابع کمکی ==========

// نمایش زمان فعلی
function updateDischargeTime() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const ampm = hours >= 12 ? 
        (currentDischargeLanguage === 'eng' ? 'PM' : (currentDischargeLanguage === 'pus' ? 'غ.م' : 'ب.ظ')) : 
        (currentDischargeLanguage === 'eng' ? 'AM' : (currentDischargeLanguage === 'pus' ? 'غ.و' : 'ق.ظ'));
    const hour12 = hours % 12 || 12;
    const timeString = `${hour12}:${minutes.toString().padStart(2, '0')} ${ampm}`;
    const timeElement = document.getElementById('currentTime');
    if (timeElement) timeElement.textContent = timeString;
}

// نمایش هشدار
function showDischargeAlert(message, type = 'info', duration = 3000) {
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
function toggleDischargeDarkMode() {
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

// تغییر واحد طول
function changeDischargeLengthUnit() {
    const unit = document.getElementById('lengthUnit');
    if (!unit) return;
    
    const unitValue = unit.value;
    const unitElements = document.querySelectorAll('.unit-length');
    
    // تغییر متن واحد
    let unitText = 'm';
    if (unitValue === 'cm') unitText = 'cm';
    else if (unitValue === 'ft') unitText = 'ft';
    
    unitElements.forEach(el => el.textContent = unitText);
}

// تغییر نوع کانال
function changeChannelType() {
    const type = document.getElementById('channelType').value;
    currentChannelType = type;
    
    // مخفی کردن همه بخش‌ها
    document.getElementById('rectangularDimensions').style.display = 'none';
    document.getElementById('trapezoidalDimensions').style.display = 'none';
    document.getElementById('triangularDimensions').style.display = 'none';
    document.getElementById('circularDimensions').style.display = 'none';
    
    // نمایش بخش مربوطه
    document.getElementById(type + 'Dimensions').style.display = 'block';
}

// تغییر روش محاسبه
function changeCalculationMethod() {
    const method = document.getElementById('calculationMethod').value;
    currentMethod = method;
    
    // مخفی کردن همه بخش‌ها
    document.getElementById('velocityMethod').style.display = 'none';
    document.getElementById('manningMethod').style.display = 'none';
    
    // نمایش بخش مربوطه
    document.getElementById(method + 'Method').style.display = 'block';
}

// به‌روزرسانی ضریب مانینگ
function updateManningN() {
    const preset = document.getElementById('manningPreset').value;
    if (preset !== 'custom') {
        document.getElementById('manningN').value = preset;
    }
}

// محاسبه عمق نسبی برای کانال دایره‌ای
function updateDepthRatio() {
    const diameter = parseFloat(document.getElementById('circDiameter')?.value) || 1;
    const depth = parseFloat(document.getElementById('circDepth')?.value) || 0.5;
    const ratio = depth / diameter;
    document.getElementById('depthRatio').textContent = ratio.toFixed(2);
}

// ========== توابع محاسباتی هیدرولیک ==========

// محاسبه مساحت جریان برای انواع کانال
function calculateFlowArea() {
    let area = 0;
    let topWidth = 0;
    let wettedPerimeter = 0;
    
    const unit = document.getElementById('lengthUnit')?.value || 'm';
    let lengthFactor = 1;
    if (unit === 'cm') lengthFactor = 0.01;
    else if (unit === 'ft') lengthFactor = 1 / 3.28084;
    
    if (currentChannelType === 'rectangular') {
        let width = parseFloat(document.getElementById('rectWidth')?.value) || 0;
        let depth = parseFloat(document.getElementById('rectDepth')?.value) || 0;
        
        width = width * lengthFactor;
        depth = depth * lengthFactor;
        
        area = width * depth;
        topWidth = width;
        wettedPerimeter = width + 2 * depth;
        
    } else if (currentChannelType === 'trapezoidal') {
        let bottomWidth = parseFloat(document.getElementById('trapBottomWidth')?.value) || 0;
        let depth = parseFloat(document.getElementById('trapDepth')?.value) || 0;
        let sideSlope = parseFloat(document.getElementById('trapSideSlope')?.value) || 0;
        
        bottomWidth = bottomWidth * lengthFactor;
        depth = depth * lengthFactor;
        
        // برای ذوزنقه، عرض سطح = b + 2*z*d
        topWidth = bottomWidth + 2 * sideSlope * depth;
        area = (bottomWidth + topWidth) / 2 * depth;
        wettedPerimeter = bottomWidth + 2 * depth * Math.sqrt(1 + sideSlope * sideSlope);
        
    } else if (currentChannelType === 'triangular') {
        let depth = parseFloat(document.getElementById('triDepth')?.value) || 0;
        let sideSlope = parseFloat(document.getElementById('triSideSlope')?.value) || 0;
        
        depth = depth * lengthFactor;
        
        // برای مثلث، عرض سطح = 2*z*d
        topWidth = 2 * sideSlope * depth;
        area = sideSlope * depth * depth;
        wettedPerimeter = 2 * depth * Math.sqrt(1 + sideSlope * sideSlope);
        
    } else if (currentChannelType === 'circular') {
        let diameter = parseFloat(document.getElementById('circDiameter')?.value) || 0;
        let depth = parseFloat(document.getElementById('circDepth')?.value) || 0;
        
        diameter = diameter * lengthFactor;
        depth = depth * lengthFactor;
        
        const radius = diameter / 2;
        const dRatio = depth / diameter;
        
        if (dRatio <= 0 || dRatio >= 1) {
            return { area: 0, topWidth: 0, wettedPerimeter: 0 };
        }
        
        // محاسبات برای لوله دایره‌ای نیمه‌پر
        const theta = 2 * Math.acos(1 - 2 * dRatio); // زاویه بر حسب رادیان
        area = (radius * radius / 2) * (theta - Math.sin(theta));
        topWidth = 2 * radius * Math.sin(theta / 2);
        wettedPerimeter = radius * theta;
    }
    
    return { area, topWidth, wettedPerimeter };
}

// محاسبه سرعت با فرمول مانینگ
function calculateVelocityManning(area, wettedPerimeter) {
    if (area <= 0 || wettedPerimeter <= 0) return 0;
    
    const slope = parseFloat(document.getElementById('channelSlope')?.value) || 0;
    const manningN = parseFloat(document.getElementById('manningN')?.value) || 0.014;
    
    const hydraulicRadius = area / wettedPerimeter;
    // فرمول مانینگ: V = (1/n) * R^(2/3) * S^(1/2)
    const velocity = (1 / manningN) * Math.pow(hydraulicRadius, 2/3) * Math.sqrt(slope);
    
    return velocity;
}

// ========== تابع اصلی محاسبه ==========

function calculateDischarge() {
    console.log('محاسبه دبی شروع شد...');
    
    // محاسبه مساحت جریان و پارامترهای هیدرولیکی
    const flowParams = calculateFlowArea();
    const area = flowParams.area;
    const topWidth = flowParams.topWidth;
    const wettedPerimeter = flowParams.wettedPerimeter;
    
    // اعتبارسنجی
    if (area <= 0) {
        showDischargeAlert(dischargeLanguages[currentDischargeLanguage].error, 'error');
        return;
    }
    
    // محاسبه سرعت و دبی بر اساس روش انتخاب شده
    let velocity = 0;
    let discharge = 0;
    
    if (currentMethod === 'velocity') {
        velocity = parseFloat(document.getElementById('flowVelocity')?.value) || 0;
        discharge = area * velocity;
    } else {
        // روش مانینگ
        velocity = calculateVelocityManning(area, wettedPerimeter);
        discharge = area * velocity;
    }
    
    // محاسبه شعاع هیدرولیکی
    const hydraulicRadius = wettedPerimeter > 0 ? area / wettedPerimeter : 0;

    // ذخیره نتایج
    dischargeLastResults = {
        area,
        velocity,
        discharge,
        wettedPerimeter,
        hydraulicRadius,
        topWidth,
        channelType: currentChannelType,
        method: currentMethod
    };

    console.log('نتایج دبی:', dischargeLastResults);

    // به‌روزرسانی جدول
    updateDischargeResultsTables(dischargeLastResults);
    
    // به‌روزرسانی اطلاعات اضافی
    document.getElementById('wettedPerimeter').textContent = wettedPerimeter.toFixed(3) + ' m';
    document.getElementById('hydraulicRadius').textContent = hydraulicRadius.toFixed(3) + ' m';
    document.getElementById('topWidth').textContent = topWidth.toFixed(3) + ' m';
    
    showDischargeAlert(dischargeLanguages[currentDischargeLanguage].success, 'success');
}

// ========== به‌روزرسانی جدول ==========

function updateDischargeResultsTables(results) {
    if (!results) return;
    
    document.getElementById('flowArea').textContent = results.area.toFixed(3);
    document.getElementById('flowVelocityResult').textContent = results.velocity.toFixed(3);
    document.getElementById('discharge').textContent = results.discharge.toFixed(3);
}

// ========== تبدیل واحدها ==========

let currentDischargeUnit = 'm3s';

function convertDischargeUnits() {
    if (!dischargeLastResults) {
        showDischargeAlert(dischargeLanguages[currentDischargeLanguage].warning, 'warning');
        return;
    }
    
    const units = ['m3s', 'cfs', 'lps', 'gpm'];
    const nextIndex = (units.indexOf(currentDischargeUnit) + 1) % units.length;
    currentDischargeUnit = units[nextIndex];
    
    const conv = dischargeConversions[currentDischargeUnit];
    const unitName = conv.name[currentDischargeLanguage];
    const factor = conv.factor;
    
    // به‌روزرسانی نمایش واحد در جدول
    document.querySelectorAll('.discharge-unit').forEach(el => {
        el.textContent = unitName;
    });
    
    // به‌روزرسانی مقدار دبی
    document.getElementById('discharge').textContent = (dischargeLastResults.discharge * factor).toFixed(2);
    
    // به‌روزرسانی بج‌ها
    const badges = document.querySelectorAll('.unit-badge');
    badges.forEach(badge => {
        badge.textContent = unitName;
    });
    
    showDischargeAlert(`${dischargeLanguages[currentDischargeLanguage].clickToConvert}: ${unitName}`, 'info', 2000);
}

// ========== تاریخچه ==========

function showDischargeHistory() {
    const saved = JSON.parse(localStorage.getItem('dischargeCalculations') || '[]');
    const modalBody = document.getElementById('dischargeHistoryModalBody');
    const modalTitle = document.getElementById('historyModalTitle');
    
    if (!modalBody) return;
    
    if (modalTitle) {
        modalTitle.textContent = dischargeLanguages[currentDischargeLanguage].history;
    }
    
    if (saved.length === 0) {
        modalBody.innerHTML = `<p class="text-center text-muted my-3">${dischargeLanguages[currentDischargeLanguage].noHistory}</p>`;
    } else {
        let html = '';
        saved.slice().reverse().forEach((calc, index) => {
            const actualIndex = saved.length - 1 - index;
            const date = calc.date || new Date().toLocaleString();
            html += `
                <div class="history-item" onclick="loadDischargeHistoryItem(${actualIndex})">
                    <div>
                        <small class="text-muted">${date}</small>
                        <div><strong>${calc.results?.discharge?.toFixed(2) || 0} m³/s</strong></div>
                        <div><small>Area: ${calc.results?.area?.toFixed(2) || 0} m²</small></div>
                    </div>
                    <div class="text-left">
                        <span class="badge" style="background-color: #3498db;">${calc.type || 'Q'}</span>
                    </div>
                </div>
            `;
        });
        modalBody.innerHTML = html;
    }
    
    // نمایش مودال با Bootstrap
    try {
        const modal = new bootstrap.Modal(document.getElementById('dischargeHistoryModal'));
        modal.show();
    } catch (e) {
        console.error('خطا در نمایش مودال:', e);
    }
}

function loadDischargeHistoryItem(index) {
    const saved = JSON.parse(localStorage.getItem('dischargeCalculations') || '[]');
    const calc = saved[index];
    
    if (!calc || !calc.results) return;
    
    // بستن مودال
    try {
        const modal = bootstrap.Modal.getInstance(document.getElementById('dischargeHistoryModal'));
        if (modal) modal.hide();
    } catch (e) {
        console.error('خطا در بستن مودال:', e);
    }
    
    dischargeLastResults = calc.results;
    updateDischargeResultsTables(dischargeLastResults);
    
    showDischargeAlert(dischargeLanguages[currentDischargeLanguage].loaded, 'success');
}

function saveDischargeCalculation() {
    if (!dischargeLastResults) {
        showDischargeAlert(dischargeLanguages[currentDischargeLanguage].warning, 'warning');
        return;
    }
    
    const saved = JSON.parse(localStorage.getItem('dischargeCalculations') || '[]');
    const calculation = {
        date: new Date().toLocaleString(currentDischargeLanguage === 'eng' ? 'en-US' : 'fa-IR'),
        results: { ...dischargeLastResults },
        type: currentChannelType
    };
    
    saved.push(calculation);
    
    // محدود کردن به 30 مورد آخر
    if (saved.length > 30) {
        saved.splice(0, saved.length - 30);
    }
    
    localStorage.setItem('dischargeCalculations', JSON.stringify(saved));
    showDischargeAlert(dischargeLanguages[currentDischargeLanguage].saved, 'success');
}

// ========== PDF ==========

function generateDischargePDF() {
    if (!dischargeLastResults) {
        showDischargeAlert(dischargeLanguages[currentDischargeLanguage].warning, 'warning');
        return;
    }
    
    if (typeof html2pdf === 'undefined') {
        showDischargeAlert(dischargeLanguages[currentDischargeLanguage].pdfError, 'error');
        return;
    }
    
    const element = document.getElementById('calculator-card');
    if (!element) return;
    
    const opt = {
        margin: [0.5, 0.5, 0.5, 0.5],
        filename: `discharge_calculation_${new Date().getTime()}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, logging: false },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    };
    
    showDischargeAlert(dischargeLanguages[currentDischargeLanguage].loading, 'info', 2000);
    
    try {
        html2pdf().set(opt).from(element).save();
    } catch (error) {
        console.error('خطا در ساخت PDF:', error);
        showDischargeAlert(dischargeLanguages[currentDischargeLanguage].pdfError, 'error');
    }
}

// ========== اشتراک‌گذاری ==========

function shareDischargeResults() {
    if (!dischargeLastResults) {
        showDischargeAlert(dischargeLanguages[currentDischargeLanguage].warning, 'warning');
        return;
    }
    
    const trans = dischargeLanguages[currentDischargeLanguage];
    
    const channelTypeMap = {
        'rectangular': trans.rectangular,
        'trapezoidal': trans.trapezoidal,
        'triangular': trans.triangular,
        'circular': trans.circular
    };
    
    const text = `
💧 ${trans.appTitle} (${channelTypeMap[currentChannelType]})
📅 ${new Date().toLocaleString()}
==================
📐 ${trans.flowArea}: ${dischargeLastResults.area.toFixed(3)} m²
⚡ ${trans.flowVelocity}: ${dischargeLastResults.velocity.toFixed(3)} m/s
📊 ${trans.flowDischarge}: ${dischargeLastResults.discharge.toFixed(3)} m³/s
==================
📱 ${trans.appTitle}
    `;
    
    if (navigator.share) {
        navigator.share({
            title: trans.appTitle,
            text: text
        }).catch(() => copyDischargeToClipboard(text));
    } else {
        copyDischargeToClipboard(text);
    }
}

function copyDischargeToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            showDischargeAlert(dischargeLanguages[currentDischargeLanguage].copied, 'success');
        }).catch(() => {
            fallbackDischargeCopy(text);
        });
    } else {
        fallbackDischargeCopy(text);
    }
}

function fallbackDischargeCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    
    try {
        document.execCommand('copy');
        showDischargeAlert(dischargeLanguages[currentDischargeLanguage].copied, 'success');
    } catch (err) {
        prompt(dischargeLanguages[currentDischargeLanguage].info, text);
    }
    
    document.body.removeChild(textarea);
}

// ========== مقداردهی اولیه ==========

document.addEventListener('DOMContentLoaded', function() {
    console.log('صفحه دبی کاملاً بارگذاری شد');
    
    // شروع تایمر
    updateDischargeTime();
    setInterval(updateDischargeTime, 1000);
    
    // تنظیم رویدادها
    setupDischargeEventListeners();
    
    // بارگذاری زبان ذخیره شده
    const savedLang = localStorage.getItem('preferredDischargeLanguage');
    if (savedLang && dischargeLanguages[savedLang]) {
        document.getElementById('dischargeLanguageSelect').value = savedLang;
        changeDischargeLanguage(savedLang);
    }
    
    // تنظیم اولیه
    changeChannelType();
    changeCalculationMethod();
    
    // محاسبۀ اولیه
    setTimeout(() => {
        calculateDischarge();
        
        // بارگذاری آخرین محاسبه
        try {
            const saved = JSON.parse(localStorage.getItem('dischargeCalculations') || '[]');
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

function setupDischargeEventListeners() {
    // اعتبارسنجی ورودی‌ها
    document.querySelectorAll('input[type="number"]').forEach(input => {
        input.addEventListener('input', function() {
            if (this.value < 0) this.value = 0;
        });
    });
    
    // به‌روزرسانی عمق نسبی برای کانال دایره‌ای
    document.getElementById('circDiameter')?.addEventListener('input', updateDepthRatio);
    document.getElementById('circDepth')?.addEventListener('input', updateDepthRatio);
    
    // محاسبه با دکمه Enter
    document.querySelectorAll('input').forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                calculateDischarge();
            }
        });
    });
}

// ========== توابع سراسری برای فراخوانی از HTML ==========
window.toggleDischargeDarkMode = toggleDischargeDarkMode;
window.changeDischargeLengthUnit = changeDischargeLengthUnit;
window.changeChannelType = changeChannelType;
window.changeCalculationMethod = changeCalculationMethod;
window.updateManningN = updateManningN;
window.updateDepthRatio = updateDepthRatio;
window.calculateDischarge = calculateDischarge;
window.convertDischargeUnits = convertDischargeUnits;
window.showDischargeHistory = showDischargeHistory;
window.loadDischargeHistoryItem = loadDischargeHistoryItem;
window.saveDischargeCalculation = saveDischargeCalculation;
window.generateDischargePDF = generateDischargePDF;
window.shareDischargeResults = shareDischargeResults;
window.changeDischargeLanguage = changeDischargeLanguage;