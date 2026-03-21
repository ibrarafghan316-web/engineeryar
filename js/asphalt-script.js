// ========== متغیرهای سراسری ==========
let currentAsphaltCurrency = 'AFN';
let asphaltExchangeRate = 85;
let asphaltLastResults = null;

// چگالی انواع اسفالت (kg/m³)
const asphaltDensities = {
    dense: 2350,    // اسفالت متراکم
    open: 2100,     // اسفالت باز
    stone: 2500,    // اسفالت ماستیک سنگی
    porous: 1900    // اسفالت متخلخل
};

// نرخ‌های تبدیل واحد حجم
const asphaltVolumeConversions = {
    'm3': { factor: 1, name: { prs: 'm³', pus: 'm³', eng: 'm³' } },
    'ft3': { factor: 35.315, name: { prs: 'ft³', pus: 'ft³', eng: 'ft³' } },
    'yd3': { factor: 1.308, name: { prs: 'yd³', pus: 'yd³', eng: 'yd³' } },
    'brass': { factor: 0.1, name: { prs: 'brass', pus: 'brass', eng: 'brass' } }
};

// ========== توابع کمکی ==========

// نمایش زمان فعلی
function updateAsphaltTime() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const ampm = hours >= 12 ? 
        (currentAsphaltLanguage === 'eng' ? 'PM' : (currentAsphaltLanguage === 'pus' ? 'غ.م' : 'ب.ظ')) : 
        (currentAsphaltLanguage === 'eng' ? 'AM' : (currentAsphaltLanguage === 'pus' ? 'غ.و' : 'ق.ظ'));
    const hour12 = hours % 12 || 12;
    const timeString = `${hour12}:${minutes.toString().padStart(2, '0')} ${ampm}`;
    const timeElement = document.getElementById('currentTime');
    if (timeElement) timeElement.textContent = timeString;
}

// نمایش هشدار
function showAsphaltAlert(message, type = 'info', duration = 3000) {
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
function formatAsphaltCurrency(amount) {
    if (amount === undefined || amount === null) return '-';
    if (currentAsphaltCurrency === 'AFN') {
        return amount.toFixed(2) + ' ؋';
    } else {
        return '$' + amount.toFixed(2);
    }
}

// ========== توابع اصلی ==========

// تغییر نوع واحد پول
function changeAsphaltCurrencyType(type) {
    currentAsphaltCurrency = type;
    
    // به‌روزرسانی نمادها
    document.querySelectorAll('.currency-symbol, .currency-unit').forEach(el => {
        el.textContent = currentAsphaltCurrency === 'AFN' ? '؋' : '$';
    });
    
    if (asphaltLastResults) {
        calculateAsphalt();
    }
    
    // ذخیره در localStorage
    localStorage.setItem('preferredAsphaltCurrency', type);
}

// حالت تاریک
function toggleAsphaltDarkMode() {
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
function updateAsphaltExchangeRate() {
    const rateInput = document.getElementById('exchangeRate');
    if (rateInput) {
        asphaltExchangeRate = parseFloat(rateInput.value) || 85;
        if (asphaltLastResults) {
            calculateAsphalt();
        }
    }
}

// تغییر واحد طول
function changeAsphaltLengthUnit() {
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

// به‌روزرسانی چگالی بر اساس نوع اسفالت
function updateAsphaltDensity() {
    const type = document.getElementById('asphaltType').value;
    const density = asphaltDensities[type] || 2350;
    
    document.getElementById('asphaltDensity').value = density;
    
    // به‌روزرسانی نمایش
    const densityDisplay = document.getElementById('densityDisplay');
    if (densityDisplay) {
        densityDisplay.textContent = density + ' kg/m³';
    }
}

// ========== تابع اصلی محاسبه ==========

function calculateAsphalt() {
    console.log('محاسبه اسفالت شروع شد...');
    
    // گرفتن مقادیر
    let roadLength = parseFloat(document.getElementById('roadLength')?.value) || 0;
    let roadWidth = parseFloat(document.getElementById('roadWidth')?.value) || 0;
    let roadThickness = parseFloat(document.getElementById('roadThickness')?.value) || 0;
    
    const quantity = parseFloat(document.getElementById('quantity')?.value) || 1;
    const wastePercent = parseFloat(document.getElementById('wastePercent')?.value) || 0;
    const asphaltRate = parseFloat(document.getElementById('asphaltRate')?.value) || 0;
    
    const asphaltType = document.getElementById('asphaltType')?.value || 'dense';
    const density = asphaltDensities[asphaltType] || 2350;

    // تبدیل واحد طول به متر
    const unit = document.getElementById('lengthUnit')?.value || 'm';
    
    if (unit === 'cm') {
        roadLength = roadLength / 100;
        roadWidth = roadWidth / 100;
        roadThickness = roadThickness / 100;
    } else if (unit === 'ft') {
        roadLength = roadLength / 3.28084;
        roadWidth = roadWidth / 3.28084;
        roadThickness = roadThickness / 3.28084;
    }

    // اعتبارسنجی
    if (roadLength <= 0 || roadWidth <= 0 || roadThickness <= 0) {
        showAsphaltAlert(asphaltLanguages[currentAsphaltLanguage].error, 'error');
        return;
    }

    // محاسبه حجم
    const volume = roadLength * roadWidth * roadThickness * quantity;
    
    // محاسبه وزن اسفالت با احتساب ضایعات
    const asphaltWeight = volume * density * (1 + wastePercent / 100);
    
    // محاسبه قیمت
    let asphaltCost;
    if (currentAsphaltCurrency === 'AFN') {
        asphaltCost = asphaltWeight * asphaltRate;
    } else {
        asphaltCost = (asphaltWeight * asphaltRate) / asphaltExchangeRate;
    }

    // ذخیره نتایج
    asphaltLastResults = {
        volume,
        asphaltWeight,
        asphaltCost,
        wastePercent,
        density,
        asphaltType
    };

    console.log('نتایج اسفالت:', asphaltLastResults);

    // به‌روزرسانی جدول
    updateAsphaltResultsTables(asphaltLastResults);
    
    showAsphaltAlert(asphaltLanguages[currentAsphaltLanguage].success, 'success');
}

// ========== به‌روزرسانی جدول ==========

function updateAsphaltResultsTables(results) {
    if (!results) return;
    
    document.getElementById('volume').textContent = results.volume.toFixed(3);
    document.getElementById('asphalt').textContent = results.asphaltWeight.toFixed(0);
    document.getElementById('asphaltCost').textContent = formatAsphaltCurrency(results.asphaltCost);
}

// ========== تبدیل واحدها ==========

let currentAsphaltVolumeUnit = 'm3';

function convertAsphaltUnits() {
    if (!asphaltLastResults) {
        showAsphaltAlert(asphaltLanguages[currentAsphaltLanguage].warning, 'warning');
        return;
    }
    
    const units = ['m3', 'ft3', 'yd3', 'brass'];
    const nextIndex = (units.indexOf(currentAsphaltVolumeUnit) + 1) % units.length;
    currentAsphaltVolumeUnit = units[nextIndex];
    
    const conv = asphaltVolumeConversions[currentAsphaltVolumeUnit];
    const unitName = conv.name[currentAsphaltLanguage];
    const factor = conv.factor;
    
    // به‌روزرسانی نمایش واحد در جدول
    document.querySelectorAll('.volume-unit').forEach(el => {
        el.textContent = unitName;
    });
    
    // به‌روزرسانی مقدار حجم
    document.getElementById('volume').textContent = (asphaltLastResults.volume * factor).toFixed(3);
    
    // به‌روزرسانی بج‌ها
    const badges = document.querySelectorAll('.unit-badge');
    badges.forEach(badge => {
        badge.textContent = unitName;
    });
    
    showAsphaltAlert(`${asphaltLanguages[currentAsphaltLanguage].clickToConvert}: ${unitName}`, 'info', 2000);
}

// ========== تاریخچه ==========

function showAsphaltHistory() {
    const saved = JSON.parse(localStorage.getItem('asphaltCalculations') || '[]');
    const modalBody = document.getElementById('asphaltHistoryModalBody');
    const modalTitle = document.getElementById('historyModalTitle');
    
    if (!modalBody) return;
    
    if (modalTitle) {
        modalTitle.textContent = asphaltLanguages[currentAsphaltLanguage].history;
    }
    
    if (saved.length === 0) {
        modalBody.innerHTML = `<p class="text-center text-muted my-3">${asphaltLanguages[currentAsphaltLanguage].noHistory}</p>`;
    } else {
        let html = '';
        saved.slice().reverse().forEach((calc, index) => {
            const actualIndex = saved.length - 1 - index;
            const date = calc.date || new Date().toLocaleString();
            html += `
                <div class="history-item" onclick="loadAsphaltHistoryItem(${actualIndex})">
                    <div>
                        <small class="text-muted">${date}</small>
                        <div><strong>${calc.results?.volume?.toFixed(2) || 0} m³</strong></div>
                        <div><small>${(calc.results?.asphaltWeight / 1000)?.toFixed(1) || 0} tonnes</small></div>
                    </div>
                    <div class="text-left">
                        <span class="badge" style="background-color: #2c3e50;">${calc.currency || 'AFN'}</span>
                        <div>${formatAsphaltCurrency(calc.results?.asphaltCost || 0)}</div>
                    </div>
                </div>
            `;
        });
        modalBody.innerHTML = html;
    }
    
    // نمایش مودال با Bootstrap
    try {
        const modal = new bootstrap.Modal(document.getElementById('asphaltHistoryModal'));
        modal.show();
    } catch (e) {
        console.error('خطا در نمایش مودال:', e);
    }
}

function loadAsphaltHistoryItem(index) {
    const saved = JSON.parse(localStorage.getItem('asphaltCalculations') || '[]');
    const calc = saved[index];
    
    if (!calc || !calc.results) return;
    
    // بستن مودال
    try {
        const modal = bootstrap.Modal.getInstance(document.getElementById('asphaltHistoryModal'));
        if (modal) modal.hide();
    } catch (e) {
        console.error('خطا در بستن مودال:', e);
    }
    
    // تنظیم واحد پول
    if (calc.currency === 'USD' && currentAsphaltCurrency === 'AFN') {
        document.getElementById('asphaltCurrencySelect').value = 'USD';
        changeAsphaltCurrencyType('USD');
    } else if (calc.currency === 'AFN' && currentAsphaltCurrency === 'USD') {
        document.getElementById('asphaltCurrencySelect').value = 'AFN';
        changeAsphaltCurrencyType('AFN');
    }
    
    asphaltLastResults = calc.results;
    updateAsphaltResultsTables(asphaltLastResults);
    
    showAsphaltAlert(asphaltLanguages[currentAsphaltLanguage].loaded, 'success');
}

function saveAsphaltCalculation() {
    if (!asphaltLastResults) {
        showAsphaltAlert(asphaltLanguages[currentAsphaltLanguage].warning, 'warning');
        return;
    }
    
    const saved = JSON.parse(localStorage.getItem('asphaltCalculations') || '[]');
    const calculation = {
        date: new Date().toLocaleString(currentAsphaltLanguage === 'eng' ? 'en-US' : 'fa-IR'),
        results: { ...asphaltLastResults },
        currency: currentAsphaltCurrency
    };
    
    saved.push(calculation);
    
    // محدود کردن به 30 مورد آخر
    if (saved.length > 30) {
        saved.splice(0, saved.length - 30);
    }
    
    localStorage.setItem('asphaltCalculations', JSON.stringify(saved));
    showAsphaltAlert(asphaltLanguages[currentAsphaltLanguage].saved, 'success');
}

// ========== PDF ==========

function generateAsphaltPDF() {
    if (!asphaltLastResults) {
        showAsphaltAlert(asphaltLanguages[currentAsphaltLanguage].warning, 'warning');
        return;
    }
    
    if (typeof html2pdf === 'undefined') {
        showAsphaltAlert(asphaltLanguages[currentAsphaltLanguage].pdfError, 'error');
        return;
    }
    
    const element = document.getElementById('calculator-card');
    if (!element) return;
    
    const opt = {
        margin: [0.5, 0.5, 0.5, 0.5],
        filename: `asphalt_calculation_${new Date().getTime()}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, logging: false },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    };
    
    showAsphaltAlert(asphaltLanguages[currentAsphaltLanguage].loading, 'info', 2000);
    
    try {
        html2pdf().set(opt).from(element).save();
    } catch (error) {
        console.error('خطا در ساخت PDF:', error);
        showAsphaltAlert(asphaltLanguages[currentAsphaltLanguage].pdfError, 'error');
    }
}

// ========== اشتراک‌گذاری ==========

function shareAsphaltResults() {
    if (!asphaltLastResults) {
        showAsphaltAlert(asphaltLanguages[currentAsphaltLanguage].warning, 'warning');
        return;
    }
    
    const trans = asphaltLanguages[currentAsphaltLanguage];
    
    const text = `
🛣️ ${trans.appTitle}
📅 ${new Date().toLocaleString()}
==================
📐 ${trans.volume}: ${asphaltLastResults.volume.toFixed(3)} m³
⚖️ ${trans.asphalt}: ${(asphaltLastResults.asphaltWeight / 1000).toFixed(2)} tonnes (${asphaltLastResults.asphaltWeight.toFixed(0)} kg)
💰 ${trans.asphaltCost}: ${formatAsphaltCurrency(asphaltLastResults.asphaltCost)}
==================
📱 ${trans.appTitle}
    `;
    
    if (navigator.share) {
        navigator.share({
            title: trans.appTitle,
            text: text
        }).catch(() => copyAsphaltToClipboard(text));
    } else {
        copyAsphaltToClipboard(text);
    }
}

function copyAsphaltToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            showAsphaltAlert(asphaltLanguages[currentAsphaltLanguage].copied, 'success');
        }).catch(() => {
            fallbackAsphaltCopy(text);
        });
    } else {
        fallbackAsphaltCopy(text);
    }
}

function fallbackAsphaltCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    
    try {
        document.execCommand('copy');
        showAsphaltAlert(asphaltLanguages[currentAsphaltLanguage].copied, 'success');
    } catch (err) {
        prompt(asphaltLanguages[currentAsphaltLanguage].info, text);
    }
    
    document.body.removeChild(textarea);
}

// ========== مقداردهی اولیه ==========

document.addEventListener('DOMContentLoaded', function() {
    console.log('صفحه اسفالت کاملاً بارگذاری شد');
    
    // شروع تایمر
    updateAsphaltTime();
    setInterval(updateAsphaltTime, 1000);
    
    // تنظیم رویدادها
    setupAsphaltEventListeners();
    
    // بارگذاری زبان ذخیره شده
    const savedLang = localStorage.getItem('preferredAsphaltLanguage');
    if (savedLang && asphaltLanguages[savedLang]) {
        document.getElementById('asphaltLanguageSelect').value = savedLang;
        changeAsphaltLanguage(savedLang);
    }
    
    // بارگذاری واحد پول ذخیره شده
    const savedCurrency = localStorage.getItem('preferredAsphaltCurrency');
    if (savedCurrency) {
        document.getElementById('asphaltCurrencySelect').value = savedCurrency;
        changeAsphaltCurrencyType(savedCurrency);
    }
    
    // تنظیم چگالی اولیه
    updateAsphaltDensity();
    
    // محاسبۀ اولیه
    setTimeout(() => {
        calculateAsphalt();
        
        // بارگذاری آخرین محاسبه
        try {
            const saved = JSON.parse(localStorage.getItem('asphaltCalculations') || '[]');
            if (saved.length > 0) {
                const last = saved[saved.length - 1];
                if (last && last.currency && last.currency !== currentAsphaltCurrency) {
                    document.getElementById('asphaltCurrencySelect').value = last.currency;
                    changeAsphaltCurrencyType(last.currency);
                }
            }
        } catch (e) {
            console.error('خطا در بارگذاری تاریخچه:', e);
        }
    }, 200);
});

function setupAsphaltEventListeners() {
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
                calculateAsphalt();
            }
        });
    });
    
    // ذخیره انتخاب واحد پول
    const currencySelect = document.getElementById('asphaltCurrencySelect');
    if (currencySelect) {
        currencySelect.addEventListener('change', function() {
            localStorage.setItem('preferredAsphaltCurrency', this.value);
        });
    }
    
    // تغییر چگالی با انتخاب نوع اسفالت
    const asphaltTypeSelect = document.getElementById('asphaltType');
    if (asphaltTypeSelect) {
        asphaltTypeSelect.addEventListener('change', updateAsphaltDensity);
    }
}

// ========== توابع سراسری برای فراخوانی از HTML ==========
window.toggleAsphaltDarkMode = toggleAsphaltDarkMode;
window.updateAsphaltExchangeRate = updateAsphaltExchangeRate;
window.changeAsphaltCurrencyType = changeAsphaltCurrencyType;
window.changeAsphaltLengthUnit = changeAsphaltLengthUnit;
window.updateAsphaltDensity = updateAsphaltDensity;
window.calculateAsphalt = calculateAsphalt;
window.convertAsphaltUnits = convertAsphaltUnits;
window.showAsphaltHistory = showAsphaltHistory;
window.loadAsphaltHistoryItem = loadAsphaltHistoryItem;
window.saveAsphaltCalculation = saveAsphaltCalculation;
window.generateAsphaltPDF = generateAsphaltPDF;
window.shareAsphaltResults = shareAsphaltResults;
window.changeAsphaltLanguage = changeAsphaltLanguage;