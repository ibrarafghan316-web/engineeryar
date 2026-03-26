// ========== متغیرهای سراسری ==========
let currentBedFillingCurrency = 'AFN';
let bedFillingExchangeRate = 85;
let bedFillingLastResults = null;

// نرخ‌های تبدیل واحد حجم
const bedFillingVolumeConversions = {
    'm3': { factor: 1, name: { prs: 'm³', pus: 'm³', eng: 'm³' } },
    'ft3': { factor: 35.315, name: { prs: 'ft³', pus: 'ft³', eng: 'ft³' } },
    'yd3': { factor: 1.308, name: { prs: 'yd³', pus: 'yd³', eng: 'yd³' } },
    'brass': { factor: 0.1, name: { prs: 'brass', pus: 'brass', eng: 'brass' } }
};

// ========== توابع کمکی ==========

// نمایش زمان فعلی
function updateBedFillingTime() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const ampm = hours >= 12 ? 
        (currentBedFillingLanguage === 'eng' ? 'PM' : (currentBedFillingLanguage === 'pus' ? 'غ.م' : 'ب.ظ')) : 
        (currentBedFillingLanguage === 'eng' ? 'AM' : (currentBedFillingLanguage === 'pus' ? 'غ.و' : 'ق.ظ'));
    const hour12 = hours % 12 || 12;
    const timeString = `${hour12}:${minutes.toString().padStart(2, '0')} ${ampm}`;
    const timeElement = document.getElementById('currentTime');
    if (timeElement) timeElement.textContent = timeString;
}

// نمایش هشدار
function showBedFillingAlert(message, type = 'info', duration = 3000) {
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
function formatBedFillingCurrency(amount) {
    if (amount === undefined || amount === null) return '-';
    if (currentBedFillingCurrency === 'AFN') {
        return amount.toFixed(2) + ' ؋';
    } else {
        return '$' + amount.toFixed(2);
    }
}

// ========== توابع اصلی ==========

// تغییر نوع واحد پول
function changeBedFillingCurrencyType(type) {
    currentBedFillingCurrency = type;
    
    // به‌روزرسانی نمادها
    document.querySelectorAll('.currency-symbol, .currency-unit').forEach(el => {
        el.textContent = currentBedFillingCurrency === 'AFN' ? '؋' : '$';
    });
    
    if (bedFillingLastResults) {
        calculateBedFilling();
    }
    
    // ذخیره در localStorage
    localStorage.setItem('preferredBedFillingCurrency', type);
}

// حالت تاریک
function toggleBedFillingDarkMode() {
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
function updateBedFillingExchangeRate() {
    const rateInput = document.getElementById('exchangeRate');
    if (rateInput) {
        bedFillingExchangeRate = parseFloat(rateInput.value) || 85;
        if (bedFillingLastResults) {
            calculateBedFilling();
        }
    }
}

// تغییر واحد طول
function changeBedFillingLengthUnit() {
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

// ========== تابع اصلی محاسبه ==========

function calculateBedFilling() {
    console.log('محاسبه خاکریزی بستر شروع شد...');
    
    // گرفتن مقادیر
    let bedLength = parseFloat(document.getElementById('bedLength')?.value) || 0;
    let bedWidth = parseFloat(document.getElementById('bedWidth')?.value) || 0;
    let bedDepth = parseFloat(document.getElementById('bedDepth')?.value) || 0;
    
    const quantity = parseFloat(document.getElementById('quantity')?.value) || 1;
    const tripVolume = parseFloat(document.getElementById('tripVolume')?.value) || 2;
    const ratePerM3 = parseFloat(document.getElementById('ratePerM3')?.value) || 0;

    // تبدیل واحد طول به متر
    const unit = document.getElementById('lengthUnit')?.value || 'm';
    
    if (unit === 'cm') {
        bedLength = bedLength / 100;
        bedWidth = bedWidth / 100;
        bedDepth = bedDepth / 100;
    } else if (unit === 'ft') {
        bedLength = bedLength / 3.28084;
        bedWidth = bedWidth / 3.28084;
        bedDepth = bedDepth / 3.28084;
    }

    // اعتبارسنجی
    if (bedLength <= 0 || bedWidth <= 0 || bedDepth <= 0) {
        showBedFillingAlert(bedFillingLanguages[currentBedFillingLanguage].error, 'error');
        return;
    }
    
    if (tripVolume <= 0) {
        showBedFillingAlert(bedFillingLanguages[currentBedFillingLanguage].error, 'error');
        return;
    }

    // محاسبه حجم کل
    const totalVolume = bedLength * bedWidth * bedDepth * quantity;
    
    // محاسبه تعداد بار (گرد شده به بالا)
    const totalTrips = Math.ceil(totalVolume / tripVolume);
    
    // محاسبه قیمت
    let totalCost;
    if (currentBedFillingCurrency === 'AFN') {
        totalCost = totalVolume * ratePerM3;
    } else {
        totalCost = (totalVolume * ratePerM3) / bedFillingExchangeRate;
    }

    // ذخیره نتایج
    bedFillingLastResults = {
        totalVolume,
        totalTrips,
        totalCost,
        tripVolume,
        ratePerM3
    };

    console.log('نتایج خاکریزی بستر:', bedFillingLastResults);

    // به‌روزرسانی جدول
    updateBedFillingResultsTables(bedFillingLastResults);
    
    showBedFillingAlert(bedFillingLanguages[currentBedFillingLanguage].success, 'success');
}

// ========== به‌روزرسانی جدول ==========

function updateBedFillingResultsTables(results) {
    if (!results) return;
    
    document.getElementById('volume').textContent = results.totalVolume.toFixed(3);
    document.getElementById('totalTrips').textContent = results.totalTrips;
    document.getElementById('totalCost').textContent = formatBedFillingCurrency(results.totalCost);
}

// ========== تبدیل واحدها ==========

let currentBedFillingVolumeUnit = 'm3';

function convertBedFillingUnits() {
    if (!bedFillingLastResults) {
        showBedFillingAlert(bedFillingLanguages[currentBedFillingLanguage].warning, 'warning');
        return;
    }
    
    const units = ['m3', 'ft3', 'yd3', 'brass'];
    const nextIndex = (units.indexOf(currentBedFillingVolumeUnit) + 1) % units.length;
    currentBedFillingVolumeUnit = units[nextIndex];
    
    const conv = bedFillingVolumeConversions[currentBedFillingVolumeUnit];
    const unitName = conv.name[currentBedFillingLanguage];
    const factor = conv.factor;
    
    // به‌روزرسانی نمایش واحد در جدول
    document.querySelectorAll('.volume-unit').forEach(el => {
        el.textContent = unitName;
    });
    
    // به‌روزرسانی مقدار حجم
    document.getElementById('volume').textContent = (bedFillingLastResults.totalVolume * factor).toFixed(3);
    
    // به‌روزرسانی بج‌ها
    const badges = document.querySelectorAll('.unit-badge');
    badges.forEach(badge => {
        badge.textContent = unitName;
    });
    
    showBedFillingAlert(`${bedFillingLanguages[currentBedFillingLanguage].clickToConvert}: ${unitName}`, 'info', 2000);
}

// ========== تاریخچه ==========

function showBedFillingHistory() {
    const saved = JSON.parse(localStorage.getItem('bedFillingCalculations') || '[]');
    const modalBody = document.getElementById('bedFillingHistoryModalBody');
    const modalTitle = document.getElementById('historyModalTitle');
    
    if (!modalBody) return;
    
    if (modalTitle) {
        modalTitle.textContent = bedFillingLanguages[currentBedFillingLanguage].history;
    }
    
    if (saved.length === 0) {
        modalBody.innerHTML = `<p class="text-center text-muted my-3">${bedFillingLanguages[currentBedFillingLanguage].noHistory}</p>`;
    } else {
        let html = '';
        saved.slice().reverse().forEach((calc, index) => {
            const actualIndex = saved.length - 1 - index;
            const date = calc.date || new Date().toLocaleString();
            html += `
                <div class="history-item" onclick="loadBedFillingHistoryItem(${actualIndex})">
                    <div>
                        <small class="text-muted">${date}</small>
                        <div><strong>${calc.results?.totalVolume?.toFixed(2) || 0} m³</strong></div>
                        <div><small>${calc.results?.totalTrips || 0} ${bedFillingLanguages[currentBedFillingLanguage].trips}</small></div>
                    </div>
                    <div class="text-left">
                        <span class="badge" style="background-color: #8B4513;">${calc.currency || 'AFN'}</span>
                        <div>${formatBedFillingCurrency(calc.results?.totalCost || 0)}</div>
                    </div>
                </div>
            `;
        });
        modalBody.innerHTML = html;
    }
    
    // نمایش مودال با Bootstrap
    try {
        const modal = new bootstrap.Modal(document.getElementById('bedFillingHistoryModal'));
        modal.show();
    } catch (e) {
        console.error('خطا در نمایش مودال:', e);
    }
}

function loadBedFillingHistoryItem(index) {
    const saved = JSON.parse(localStorage.getItem('bedFillingCalculations') || '[]');
    const calc = saved[index];
    
    if (!calc || !calc.results) return;
    
    // بستن مودال
    try {
        const modal = bootstrap.Modal.getInstance(document.getElementById('bedFillingHistoryModal'));
        if (modal) modal.hide();
    } catch (e) {
        console.error('خطا در بستن مودال:', e);
    }
    
    // تنظیم واحد پول
    if (calc.currency === 'USD' && currentBedFillingCurrency === 'AFN') {
        document.getElementById('bedFillingCurrencySelect').value = 'USD';
        changeBedFillingCurrencyType('USD');
    } else if (calc.currency === 'AFN' && currentBedFillingCurrency === 'USD') {
        document.getElementById('bedFillingCurrencySelect').value = 'AFN';
        changeBedFillingCurrencyType('AFN');
    }
    
    bedFillingLastResults = calc.results;
    updateBedFillingResultsTables(bedFillingLastResults);
    
    showBedFillingAlert(bedFillingLanguages[currentBedFillingLanguage].loaded, 'success');
}

function saveBedFillingCalculation() {
    if (!bedFillingLastResults) {
        showBedFillingAlert(bedFillingLanguages[currentBedFillingLanguage].warning, 'warning');
        return;
    }
    
    const saved = JSON.parse(localStorage.getItem('bedFillingCalculations') || '[]');
    const calculation = {
        date: new Date().toLocaleString(currentBedFillingLanguage === 'eng' ? 'en-US' : 'fa-IR'),
        results: { ...bedFillingLastResults },
        currency: currentBedFillingCurrency
    };
    
    saved.push(calculation);
    
    // محدود کردن به 30 مورد آخر
    if (saved.length > 30) {
        saved.splice(0, saved.length - 30);
    }
    
    localStorage.setItem('bedFillingCalculations', JSON.stringify(saved));
    showBedFillingAlert(bedFillingLanguages[currentBedFillingLanguage].saved, 'success');
}

// ========== PDF ==========

function generateBedFillingPDF() {
    if (!bedFillingLastResults) {
        showBedFillingAlert(bedFillingLanguages[currentBedFillingLanguage].warning, 'warning');
        return;
    }
    
    if (typeof html2pdf === 'undefined') {
        showBedFillingAlert(bedFillingLanguages[currentBedFillingLanguage].pdfError, 'error');
        return;
    }
    
    const element = document.getElementById('calculator-card');
    if (!element) return;
    
    const opt = {
        margin: [0.5, 0.5, 0.5, 0.5],
        filename: `bed_filling_calculation_${new Date().getTime()}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, logging: false },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    };
    
    showBedFillingAlert(bedFillingLanguages[currentBedFillingLanguage].loading, 'info', 2000);
    
    try {
        html2pdf().set(opt).from(element).save();
    } catch (error) {
        console.error('خطا در ساخت PDF:', error);
        showBedFillingAlert(bedFillingLanguages[currentBedFillingLanguage].pdfError, 'error');
    }
}

// ========== اشتراک‌گذاری ==========

function shareBedFillingResults() {
    if (!bedFillingLastResults) {
        showBedFillingAlert(bedFillingLanguages[currentBedFillingLanguage].warning, 'warning');
        return;
    }
    
    const trans = bedFillingLanguages[currentBedFillingLanguage];
    
    const text = `
🪨 ${trans.appTitle}
📅 ${new Date().toLocaleString()}
==================
📐 ${trans.volume}: ${bedFillingLastResults.totalVolume.toFixed(3)} m³
🚚 ${trans.totalTrips}: ${bedFillingLastResults.totalTrips} ${trans.trips}
💰 ${trans.totalCost}: ${formatBedFillingCurrency(bedFillingLastResults.totalCost)}
==================
📱 ${trans.appTitle}
    `;
    
    if (navigator.share) {
        navigator.share({
            title: trans.appTitle,
            text: text
        }).catch(() => copyBedFillingToClipboard(text));
    } else {
        copyBedFillingToClipboard(text);
    }
}

function copyBedFillingToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            showBedFillingAlert(bedFillingLanguages[currentBedFillingLanguage].copied, 'success');
        }).catch(() => {
            fallbackBedFillingCopy(text);
        });
    } else {
        fallbackBedFillingCopy(text);
    }
}

function fallbackBedFillingCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    
    try {
        document.execCommand('copy');
        showBedFillingAlert(bedFillingLanguages[currentBedFillingLanguage].copied, 'success');
    } catch (err) {
        prompt(bedFillingLanguages[currentBedFillingLanguage].info, text);
    }
    
    document.body.removeChild(textarea);
}

// ========== مقداردهی اولیه ==========

document.addEventListener('DOMContentLoaded', function() {
    console.log('صفحه خاکریزی بستر کاملاً بارگذاری شد');
    
    // شروع تایمر
    updateBedFillingTime();
    setInterval(updateBedFillingTime, 1000);
    
    // تنظیم رویدادها
    setupBedFillingEventListeners();
    
    // بارگذاری زبان ذخیره شده
    const savedLang = localStorage.getItem('preferredBedFillingLanguage');
    if (savedLang && bedFillingLanguages[savedLang]) {
        document.getElementById('bedFillingLanguageSelect').value = savedLang;
        changeBedFillingLanguage(savedLang);
    }
    
    // بارگذاری واحد پول ذخیره شده
    const savedCurrency = localStorage.getItem('preferredBedFillingCurrency');
    if (savedCurrency) {
        document.getElementById('bedFillingCurrencySelect').value = savedCurrency;
        changeBedFillingCurrencyType(savedCurrency);
    }
    
    // محاسبۀ اولیه
    setTimeout(() => {
        calculateBedFilling();
        
        // بارگذاری آخرین محاسبه
        try {
            const saved = JSON.parse(localStorage.getItem('bedFillingCalculations') || '[]');
            if (saved.length > 0) {
                const last = saved[saved.length - 1];
                if (last && last.currency && last.currency !== currentBedFillingCurrency) {
                    document.getElementById('bedFillingCurrencySelect').value = last.currency;
                    changeBedFillingCurrencyType(last.currency);
                }
            }
        } catch (e) {
            console.error('خطا در بارگذاری تاریخچه:', e);
        }
    }, 200);
});

function setupBedFillingEventListeners() {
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
                calculateBedFilling();
            }
        });
    });
    
    // ذخیره انتخاب واحد پول
    const currencySelect = document.getElementById('bedFillingCurrencySelect');
    if (currencySelect) {
        currencySelect.addEventListener('change', function() {
            localStorage.setItem('preferredBedFillingCurrency', this.value);
        });
    }
}

// ========== توابع سراسری برای فراخوانی از HTML ==========
window.toggleBedFillingDarkMode = toggleBedFillingDarkMode;
window.updateBedFillingExchangeRate = updateBedFillingExchangeRate;
window.changeBedFillingCurrencyType = changeBedFillingCurrencyType;
window.changeBedFillingLengthUnit = changeBedFillingLengthUnit;
window.calculateBedFilling = calculateBedFilling;
window.convertBedFillingUnits = convertBedFillingUnits;
window.showBedFillingHistory = showBedFillingHistory;
window.loadBedFillingHistoryItem = loadBedFillingHistoryItem;
window.saveBedFillingCalculation = saveBedFillingCalculation;
window.generateBedFillingPDF = generateBedFillingPDF;
window.shareBedFillingResults = shareBedFillingResults;
window.changeBedFillingLanguage = changeBedFillingLanguage;