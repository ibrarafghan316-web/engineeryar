// ========== متغیرهای سراسری ==========
let currentSlopeFillingCurrency = 'AFN';
let slopeFillingExchangeRate = 85;
let slopeFillingLastResults = null;

// نرخ‌های تبدیل واحد حجم
const slopeFillingVolumeConversions = {
    'm3': { factor: 1, name: { prs: 'm³', pus: 'm³', eng: 'm³' } },
    'ft3': { factor: 35.315, name: { prs: 'ft³', pus: 'ft³', eng: 'ft³' } },
    'yd3': { factor: 1.308, name: { prs: 'yd³', pus: 'yd³', eng: 'yd³' } },
    'brass': { factor: 0.1, name: { prs: 'brass', pus: 'brass', eng: 'brass' } }
};

// ========== توابع کمکی ==========

// نمایش زمان فعلی
function updateSlopeFillingTime() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const ampm = hours >= 12 ? 
        (currentSlopeFillingLanguage === 'eng' ? 'PM' : (currentSlopeFillingLanguage === 'pus' ? 'غ.م' : 'ب.ظ')) : 
        (currentSlopeFillingLanguage === 'eng' ? 'AM' : (currentSlopeFillingLanguage === 'pus' ? 'غ.و' : 'ق.ظ'));
    const hour12 = hours % 12 || 12;
    const timeString = `${hour12}:${minutes.toString().padStart(2, '0')} ${ampm}`;
    const timeElement = document.getElementById('currentTime');
    if (timeElement) timeElement.textContent = timeString;
}

// نمایش هشدار
function showSlopeFillingAlert(message, type = 'info', duration = 3000) {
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

// فرمت قیمت
function formatSlopeFillingCurrency(amount) {
    if (amount === undefined || amount === null) return '-';
    if (currentSlopeFillingCurrency === 'AFN') {
        return amount.toFixed(2) + ' ؋';
    } else {
        return '$' + amount.toFixed(2);
    }
}

// ========== توابع اصلی ==========

// تغییر نوع واحد پول
function changeSlopeFillingCurrencyType(type) {
    currentSlopeFillingCurrency = type;
    
    // به‌روزرسانی نمادها
    document.querySelectorAll('.currency-symbol, .currency-unit').forEach(el => {
        el.textContent = currentSlopeFillingCurrency === 'AFN' ? '؋' : '$';
    });
    
    if (slopeFillingLastResults) {
        calculateSlopeFilling();
    }
    
    // ذخیره در localStorage
    localStorage.setItem('preferredSlopeFillingCurrency', type);
}

// حالت تاریک
function toggleSlopeFillingDarkMode() {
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

// تغییر نرخ ارز
function updateSlopeFillingExchangeRate() {
    const rateInput = document.getElementById('exchangeRate');
    if (rateInput) {
        slopeFillingExchangeRate = parseFloat(rateInput.value) || 85;
        if (slopeFillingLastResults) {
            calculateSlopeFilling();
        }
    }
}

// تغییر واحد طول
function changeSlopeFillingLengthUnit() {
    const unit = document.getElementById('lengthUnit');
    if (!unit) return;
    
    const unitValue = unit.value;
    const unitElements = document.querySelectorAll('.unit-length');
    
    // تغییر متن واحد
    let unitText = 'm';
    if (unitValue === 'cm') unitText = 'cm';
    else if (unitValue === 'ft') unitText = 'ft';
    
    unitElements.forEach(el => el.textContent = unitText);
    
    // به‌روزرسانی ارتفاع متوسط
    updateAverageHeight();
}

// محاسبه و نمایش ارتفاع متوسط
function updateAverageHeight() {
    const t1 = parseFloat(document.getElementById('heightT1')?.value) || 0;
    const t2 = parseFloat(document.getElementById('heightT2')?.value) || 0;
    const unit = document.getElementById('lengthUnit')?.value || 'm';
    
    let avgHeight = (t1 + t2) / 2;
    
    // تبدیل واحد برای نمایش
    let displayValue = avgHeight;
    let unitText = 'm';
    
    if (unit === 'cm') {
        displayValue = avgHeight;
        unitText = 'cm';
    } else if (unit === 'ft') {
        displayValue = avgHeight;
        unitText = 'ft';
    }
    
    document.getElementById('averageHeight').textContent = displayValue.toFixed(2) + ' ' + unitText;
}

// ========== تابع اصلی محاسبه ==========

function calculateSlopeFilling() {
    console.log('محاسبه خاکریزی شیبدار شروع شد...');
    
    // گرفتن مقادیر
    let slopeLength = parseFloat(document.getElementById('slopeLength')?.value) || 0;
    let slopeWidth = parseFloat(document.getElementById('slopeWidth')?.value) || 0;
    let heightT1 = parseFloat(document.getElementById('heightT1')?.value) || 0;
    let heightT2 = parseFloat(document.getElementById('heightT2')?.value) || 0;
    
    const quantity = parseFloat(document.getElementById('quantity')?.value) || 1;
    const tripVolume = parseFloat(document.getElementById('tripVolume')?.value) || 2;
    const ratePerM3 = parseFloat(document.getElementById('ratePerM3')?.value) || 0;

    // تبدیل واحد طول به متر
    const unit = document.getElementById('lengthUnit')?.value || 'm';
    
    if (unit === 'cm') {
        slopeLength = slopeLength / 100;
        slopeWidth = slopeWidth / 100;
        heightT1 = heightT1 / 100;
        heightT2 = heightT2 / 100;
    } else if (unit === 'ft') {
        slopeLength = slopeLength / 3.28084;
        slopeWidth = slopeWidth / 3.28084;
        heightT1 = heightT1 / 3.28084;
        heightT2 = heightT2 / 3.28084;
    }

    // اعتبارسنجی
    if (slopeLength <= 0 || slopeWidth <= 0) {
        showSlopeFillingAlert(slopeFillingLanguages[currentSlopeFillingLanguage].error, 'error');
        return;
    }
    
    if (tripVolume <= 0) {
        showSlopeFillingAlert(slopeFillingLanguages[currentSlopeFillingLanguage].error, 'error');
        return;
    }

    // محاسبه ارتفاع متوسط برای حجم منشور
    const avgHeight = (heightT1 + heightT2) / 2;
    
    // محاسبه حجم کل (منشور با مقطع ذوزنقه‌ای)
    // V = L × W × (T1 + T2)/2
    const totalVolume = slopeLength * slopeWidth * avgHeight * quantity;
    
    // محاسبه تعداد بار (گرد شده به بالا)
    const totalTrips = Math.ceil(totalVolume / tripVolume);
    
    // محاسبه قیمت
    let totalCost;
    if (currentSlopeFillingCurrency === 'AFN') {
        totalCost = totalVolume * ratePerM3;
    } else {
        totalCost = (totalVolume * ratePerM3) / slopeFillingExchangeRate;
    }

    // ذخیره نتایج
    slopeFillingLastResults = {
        totalVolume,
        totalTrips,
        totalCost,
        avgHeight,
        tripVolume,
        ratePerM3,
        slopeType: document.getElementById('slopeType')?.value || 'embankment'
    };

    console.log('نتایج خاکریزی شیبدار:', slopeFillingLastResults);

    // به‌روزرسانی جدول
    updateSlopeFillingResultsTables(slopeFillingLastResults);
    
    showSlopeFillingAlert(slopeFillingLanguages[currentSlopeFillingLanguage].success, 'success');
}

// ========== به‌روزرسانی جدول ==========

function updateSlopeFillingResultsTables(results) {
    if (!results) return;
    
    document.getElementById('volume').textContent = results.totalVolume.toFixed(3);
    document.getElementById('totalTrips').textContent = results.totalTrips;
    document.getElementById('totalCost').textContent = formatSlopeFillingCurrency(results.totalCost);
}

// ========== تبدیل واحدها ==========

let currentSlopeFillingVolumeUnit = 'm3';

function convertSlopeFillingUnits() {
    if (!slopeFillingLastResults) {
        showSlopeFillingAlert(slopeFillingLanguages[currentSlopeFillingLanguage].warning, 'warning');
        return;
    }
    
    const units = ['m3', 'ft3', 'yd3', 'brass'];
    const nextIndex = (units.indexOf(currentSlopeFillingVolumeUnit) + 1) % units.length;
    currentSlopeFillingVolumeUnit = units[nextIndex];
    
    const conv = slopeFillingVolumeConversions[currentSlopeFillingVolumeUnit];
    const unitName = conv.name[currentSlopeFillingLanguage];
    const factor = conv.factor;
    
    // به‌روزرسانی نمایش واحد در جدول
    document.querySelectorAll('.volume-unit').forEach(el => {
        el.textContent = unitName;
    });
    
    // به‌روزرسانی مقدار حجم
    document.getElementById('volume').textContent = (slopeFillingLastResults.totalVolume * factor).toFixed(3);
    
    // به‌روزرسانی بج‌ها
    const badges = document.querySelectorAll('.unit-badge');
    badges.forEach(badge => {
        badge.textContent = unitName;
    });
    
    showSlopeFillingAlert(`${slopeFillingLanguages[currentSlopeFillingLanguage].clickToConvert}: ${unitName}`, 'info', 2000);
}

// ========== تاریخچه ==========

function showSlopeFillingHistory() {
    const saved = JSON.parse(localStorage.getItem('slopeFillingCalculations') || '[]');
    const modalBody = document.getElementById('slopeFillingHistoryModalBody');
    const modalTitle = document.getElementById('historyModalTitle');
    
    if (!modalBody) return;
    
    if (modalTitle) {
        modalTitle.textContent = slopeFillingLanguages[currentSlopeFillingLanguage].history;
    }
    
    if (saved.length === 0) {
        modalBody.innerHTML = `<p class="text-center text-muted my-3">${slopeFillingLanguages[currentSlopeFillingLanguage].noHistory}</p>`;
    } else {
        let html = '';
        saved.slice().reverse().forEach((calc, index) => {
            const actualIndex = saved.length - 1 - index;
            const date = calc.date || new Date().toLocaleString();
            html += `
                <div class="history-item" onclick="loadSlopeFillingHistoryItem(${actualIndex})">
                    <div>
                        <small class="text-muted">${date}</small>
                        <div><strong>${calc.results?.totalVolume?.toFixed(2) || 0} m³</strong></div>
                        <div><small>${calc.results?.totalTrips || 0} ${slopeFillingLanguages[currentSlopeFillingLanguage].trips}</small></div>
                    </div>
                    <div class="text-left">
                        <span class="badge" style="background-color: #d2691e;">${calc.currency || 'AFN'}</span>
                        <div>${formatSlopeFillingCurrency(calc.results?.totalCost || 0)}</div>
                    </div>
                </div>
            `;
        });
        modalBody.innerHTML = html;
    }
    
    // نمایش مودال با Bootstrap
    try {
        const modal = new bootstrap.Modal(document.getElementById('slopeFillingHistoryModal'));
        modal.show();
    } catch (e) {
        console.error('خطا در نمایش مودال:', e);
    }
}

function loadSlopeFillingHistoryItem(index) {
    const saved = JSON.parse(localStorage.getItem('slopeFillingCalculations') || '[]');
    const calc = saved[index];
    
    if (!calc || !calc.results) return;
    
    // بستن مودال
    try {
        const modal = bootstrap.Modal.getInstance(document.getElementById('slopeFillingHistoryModal'));
        if (modal) modal.hide();
    } catch (e) {
        console.error('خطا در بستن مودال:', e);
    }
    
    // تنظیم واحد پول
    if (calc.currency === 'USD' && currentSlopeFillingCurrency === 'AFN') {
        document.getElementById('slopeFillingCurrencySelect').value = 'USD';
        changeSlopeFillingCurrencyType('USD');
    } else if (calc.currency === 'AFN' && currentSlopeFillingCurrency === 'USD') {
        document.getElementById('slopeFillingCurrencySelect').value = 'AFN';
        changeSlopeFillingCurrencyType('AFN');
    }
    
    slopeFillingLastResults = calc.results;
    updateSlopeFillingResultsTables(slopeFillingLastResults);
    
    showSlopeFillingAlert(slopeFillingLanguages[currentSlopeFillingLanguage].loaded, 'success');
}

function saveSlopeFillingCalculation() {
    if (!slopeFillingLastResults) {
        showSlopeFillingAlert(slopeFillingLanguages[currentSlopeFillingLanguage].warning, 'warning');
        return;
    }
    
    const saved = JSON.parse(localStorage.getItem('slopeFillingCalculations') || '[]');
    const calculation = {
        date: new Date().toLocaleString(currentSlopeFillingLanguage === 'eng' ? 'en-US' : 'fa-IR'),
        results: { ...slopeFillingLastResults },
        currency: currentSlopeFillingCurrency
    };
    
    saved.push(calculation);
    
    // محدود کردن به 30 مورد آخر
    if (saved.length > 30) {
        saved.splice(0, saved.length - 30);
    }
    
    localStorage.setItem('slopeFillingCalculations', JSON.stringify(saved));
    showSlopeFillingAlert(slopeFillingLanguages[currentSlopeFillingLanguage].saved, 'success');
}

// ========== PDF ==========

function generateSlopeFillingPDF() {
    if (!slopeFillingLastResults) {
        showSlopeFillingAlert(slopeFillingLanguages[currentSlopeFillingLanguage].warning, 'warning');
        return;
    }
    
    if (typeof html2pdf === 'undefined') {
        showSlopeFillingAlert(slopeFillingLanguages[currentSlopeFillingLanguage].pdfError, 'error');
        return;
    }
    
    const element = document.getElementById('calculator-card');
    if (!element) return;
    
    const opt = {
        margin: [0.5, 0.5, 0.5, 0.5],
        filename: `slope_filling_calculation_${new Date().getTime()}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, logging: false },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    };
    
    showSlopeFillingAlert(slopeFillingLanguages[currentSlopeFillingLanguage].loading, 'info', 2000);
    
    try {
        html2pdf().set(opt).from(element).save();
    } catch (error) {
        console.error('خطا در ساخت PDF:', error);
        showSlopeFillingAlert(slopeFillingLanguages[currentSlopeFillingLanguage].pdfError, 'error');
    }
}

// ========== اشتراک‌گذاری ==========

function shareSlopeFillingResults() {
    if (!slopeFillingLastResults) {
        showSlopeFillingAlert(slopeFillingLanguages[currentSlopeFillingLanguage].warning, 'warning');
        return;
    }
    
    const trans = slopeFillingLanguages[currentSlopeFillingLanguage];
    
    const slopeTypeText = 
        slopeFillingLastResults.slopeType === 'embankment' ? trans.embankment :
        slopeFillingLastResults.slopeType === 'cutting' ? trans.cutting : trans.sideSlope;
    
    const text = `
⛰️ ${trans.appTitle} (${slopeTypeText})
📅 ${new Date().toLocaleString()}
==================
📐 ${trans.volume}: ${slopeFillingLastResults.totalVolume.toFixed(3)} m³
🚚 ${trans.totalTrips}: ${slopeFillingLastResults.totalTrips} ${trans.trips}
💰 ${trans.totalCost}: ${formatSlopeFillingCurrency(slopeFillingLastResults.totalCost)}
==================
📱 ${trans.appTitle}
    `;
    
    if (navigator.share) {
        navigator.share({
            title: trans.appTitle,
            text: text
        }).catch(() => copySlopeFillingToClipboard(text));
    } else {
        copySlopeFillingToClipboard(text);
    }
}

function copySlopeFillingToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            showSlopeFillingAlert(slopeFillingLanguages[currentSlopeFillingLanguage].copied, 'success');
        }).catch(() => {
            fallbackSlopeFillingCopy(text);
        });
    } else {
        fallbackSlopeFillingCopy(text);
    }
}

function fallbackSlopeFillingCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    
    try {
        document.execCommand('copy');
        showSlopeFillingAlert(slopeFillingLanguages[currentSlopeFillingLanguage].copied, 'success');
    } catch (err) {
        prompt(slopeFillingLanguages[currentSlopeFillingLanguage].info, text);
    }
    
    document.body.removeChild(textarea);
}

// ========== مقداردهی اولیه ==========

document.addEventListener('DOMContentLoaded', function() {
    console.log('صفحه خاکریزی شیبدار کاملاً بارگذاری شد');
    
    // شروع تایمر
    updateSlopeFillingTime();
    setInterval(updateSlopeFillingTime, 1000);
    
    // تنظیم رویدادها
    setupSlopeFillingEventListeners();
    
    // بارگذاری زبان ذخیره شده
    const savedLang = localStorage.getItem('preferredSlopeFillingLanguage');
    if (savedLang && slopeFillingLanguages[savedLang]) {
        document.getElementById('slopeFillingLanguageSelect').value = savedLang;
        changeSlopeFillingLanguage(savedLang);
    }
    
    // بارگذاری واحد پول ذخیره شده
    const savedCurrency = localStorage.getItem('preferredSlopeFillingCurrency');
    if (savedCurrency) {
        document.getElementById('slopeFillingCurrencySelect').value = savedCurrency;
        changeSlopeFillingCurrencyType(savedCurrency);
    }
    
    // محاسبۀ اولیه ارتفاع متوسط
    updateAverageHeight();
    
    // محاسبۀ اولیه
    setTimeout(() => {
        calculateSlopeFilling();
        
        // بارگذاری آخرین محاسبه
        try {
            const saved = JSON.parse(localStorage.getItem('slopeFillingCalculations') || '[]');
            if (saved.length > 0) {
                const last = saved[saved.length - 1];
                if (last && last.currency && last.currency !== currentSlopeFillingCurrency) {
                    document.getElementById('slopeFillingCurrencySelect').value = last.currency;
                    changeSlopeFillingCurrencyType(last.currency);
                }
            }
        } catch (e) {
            console.error('خطا در بارگذاری تاریخچه:', e);
        }
    }, 200);
});

function setupSlopeFillingEventListeners() {
    // اعتبارسنجی ورودی‌ها
    document.querySelectorAll('input[type="number"]').forEach(input => {
        input.addEventListener('input', function() {
            if (this.value < 0) this.value = 0;
        });
    });
    
    // به‌روزرسانی ارتفاع متوسط با تغییر مقادیر
    document.getElementById('heightT1')?.addEventListener('input', updateAverageHeight);
    document.getElementById('heightT2')?.addEventListener('input', updateAverageHeight);
    document.getElementById('lengthUnit')?.addEventListener('change', updateAverageHeight);
    
    // محاسبه با دکمه Enter
    document.querySelectorAll('input').forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                calculateSlopeFilling();
            }
        });
    });
    
    // ذخیره انتخاب واحد پول
    const currencySelect = document.getElementById('slopeFillingCurrencySelect');
    if (currencySelect) {
        currencySelect.addEventListener('change', function() {
            localStorage.setItem('preferredSlopeFillingCurrency', this.value);
        });
    }
}

// ========== توابع سراسری برای فراخوانی از HTML ==========
window.toggleSlopeFillingDarkMode = toggleSlopeFillingDarkMode;
window.updateSlopeFillingExchangeRate = updateSlopeFillingExchangeRate;
window.changeSlopeFillingCurrencyType = changeSlopeFillingCurrencyType;
window.changeSlopeFillingLengthUnit = changeSlopeFillingLengthUnit;
window.updateAverageHeight = updateAverageHeight;
window.calculateSlopeFilling = calculateSlopeFilling;
window.convertSlopeFillingUnits = convertSlopeFillingUnits;
window.showSlopeFillingHistory = showSlopeFillingHistory;
window.loadSlopeFillingHistoryItem = loadSlopeFillingHistoryItem;
window.saveSlopeFillingCalculation = saveSlopeFillingCalculation;
window.generateSlopeFillingPDF = generateSlopeFillingPDF;
window.shareSlopeFillingResults = shareSlopeFillingResults;
window.changeSlopeFillingLanguage = changeSlopeFillingLanguage;