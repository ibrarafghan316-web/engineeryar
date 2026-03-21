// ========== متغیرهای سراسری ==========
let currentExcavationCurrency = 'AFN';
let excavationExchangeRate = 85;
let excavationLastResults = null;

// نرخ‌های تبدیل واحد حجم
const excavationVolumeConversions = {
    'm3': { factor: 1, name: { prs: 'm³', pus: 'm³', eng: 'm³' } },
    'ft3': { factor: 35.315, name: { prs: 'ft³', pus: 'ft³', eng: 'ft³' } },
    'yd3': { factor: 1.308, name: { prs: 'yd³', pus: 'yd³', eng: 'yd³' } },
    'brass': { factor: 0.1, name: { prs: 'brass', pus: 'brass', eng: 'brass' } }
};

// ========== توابع کمکی ==========

// نمایش زمان فعلی
function updateExcavationTime() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const ampm = hours >= 12 ? 
        (currentExcavationLanguage === 'eng' ? 'PM' : (currentExcavationLanguage === 'pus' ? 'غ.م' : 'ب.ظ')) : 
        (currentExcavationLanguage === 'eng' ? 'AM' : (currentExcavationLanguage === 'pus' ? 'غ.و' : 'ق.ظ'));
    const hour12 = hours % 12 || 12;
    const timeString = `${hour12}:${minutes.toString().padStart(2, '0')} ${ampm}`;
    const timeElement = document.getElementById('currentTime');
    if (timeElement) timeElement.textContent = timeString;
}

// نمایش هشدار
function showExcavationAlert(message, type = 'info', duration = 3000) {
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
function formatExcavationCurrency(amount) {
    if (amount === undefined || amount === null) return '-';
    if (currentExcavationCurrency === 'AFN') {
        return amount.toFixed(2) + ' ؋';
    } else {
        return '$' + amount.toFixed(2);
    }
}

// ========== توابع اصلی ==========

// تغییر نوع واحد پول
function changeExcavationCurrencyType(type) {
    currentExcavationCurrency = type;
    
    // به‌روزرسانی نمادها
    document.querySelectorAll('.currency-symbol, .currency-unit').forEach(el => {
        el.textContent = currentExcavationCurrency === 'AFN' ? '؋' : '$';
    });
    
    if (excavationLastResults) {
        calculateExcavation();
    }
    
    // ذخیره در localStorage
    localStorage.setItem('preferredExcavationCurrency', type);
}

// حالت تاریک
function toggleExcavationDarkMode() {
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
function updateExcavationExchangeRate() {
    const rateInput = document.getElementById('exchangeRate');
    if (rateInput) {
        excavationExchangeRate = parseFloat(rateInput.value) || 85;
        if (excavationLastResults) {
            calculateExcavation();
        }
    }
}

// تغییر واحد طول
function changeExcavationLengthUnit() {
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

function calculateExcavation() {
    console.log('محاسبه خاکبرداری بستر شروع شد...');
    
    // گرفتن مقادیر
    let excavationLength = parseFloat(document.getElementById('excavationLength')?.value) || 0;
    let excavationWidth = parseFloat(document.getElementById('excavationWidth')?.value) || 0;
    let excavationDepth = parseFloat(document.getElementById('excavationDepth')?.value) || 0;
    
    const quantity = parseFloat(document.getElementById('quantity')?.value) || 1;
    const tripVolume = parseFloat(document.getElementById('tripVolume')?.value) || 2;
    const ratePerM3 = parseFloat(document.getElementById('ratePerM3')?.value) || 0;

    // تبدیل واحد طول به متر
    const unit = document.getElementById('lengthUnit')?.value || 'm';
    
    if (unit === 'cm') {
        excavationLength = excavationLength / 100;
        excavationWidth = excavationWidth / 100;
        excavationDepth = excavationDepth / 100;
    } else if (unit === 'ft') {
        excavationLength = excavationLength / 3.28084;
        excavationWidth = excavationWidth / 3.28084;
        excavationDepth = excavationDepth / 3.28084;
    }

    // اعتبارسنجی
    if (excavationLength <= 0 || excavationWidth <= 0 || excavationDepth <= 0) {
        showExcavationAlert(excavationLanguages[currentExcavationLanguage].error, 'error');
        return;
    }
    
    if (tripVolume <= 0) {
        showExcavationAlert(excavationLanguages[currentExcavationLanguage].error, 'error');
        return;
    }

    // محاسبه حجم کل خاکبرداری
    const totalVolume = excavationLength * excavationWidth * excavationDepth * quantity;
    
    // محاسبه تعداد بار (گرد شده به بالا)
    const totalTrips = Math.ceil(totalVolume / tripVolume);
    
    // محاسبه قیمت
    let totalCost;
    if (currentExcavationCurrency === 'AFN') {
        totalCost = totalVolume * ratePerM3;
    } else {
        totalCost = (totalVolume * ratePerM3) / excavationExchangeRate;
    }

    // ذخیره نتایج
    excavationLastResults = {
        totalVolume,
        totalTrips,
        totalCost,
        tripVolume,
        ratePerM3
    };

    console.log('نتایج خاکبرداری بستر:', excavationLastResults);

    // به‌روزرسانی جدول
    updateExcavationResultsTables(excavationLastResults);
    
    showExcavationAlert(excavationLanguages[currentExcavationLanguage].success, 'success');
}

// ========== به‌روزرسانی جدول ==========

function updateExcavationResultsTables(results) {
    if (!results) return;
    
    document.getElementById('volume').textContent = results.totalVolume.toFixed(3);
    document.getElementById('totalTrips').textContent = results.totalTrips;
    document.getElementById('totalCost').textContent = formatExcavationCurrency(results.totalCost);
}

// ========== تبدیل واحدها ==========

let currentExcavationVolumeUnit = 'm3';

function convertExcavationUnits() {
    if (!excavationLastResults) {
        showExcavationAlert(excavationLanguages[currentExcavationLanguage].warning, 'warning');
        return;
    }
    
    const units = ['m3', 'ft3', 'yd3', 'brass'];
    const nextIndex = (units.indexOf(currentExcavationVolumeUnit) + 1) % units.length;
    currentExcavationVolumeUnit = units[nextIndex];
    
    const conv = excavationVolumeConversions[currentExcavationVolumeUnit];
    const unitName = conv.name[currentExcavationLanguage];
    const factor = conv.factor;
    
    // به‌روزرسانی نمایش واحد در جدول
    document.querySelectorAll('.volume-unit').forEach(el => {
        el.textContent = unitName;
    });
    
    // به‌روزرسانی مقدار حجم
    document.getElementById('volume').textContent = (excavationLastResults.totalVolume * factor).toFixed(3);
    
    // به‌روزرسانی بج‌ها
    const badges = document.querySelectorAll('.unit-badge');
    badges.forEach(badge => {
        badge.textContent = unitName;
    });
    
    showExcavationAlert(`${excavationLanguages[currentExcavationLanguage].clickToConvert}: ${unitName}`, 'info', 2000);
}

// ========== تاریخچه ==========

function showExcavationHistory() {
    const saved = JSON.parse(localStorage.getItem('excavationCalculations') || '[]');
    const modalBody = document.getElementById('excavationHistoryModalBody');
    const modalTitle = document.getElementById('historyModalTitle');
    
    if (!modalBody) return;
    
    if (modalTitle) {
        modalTitle.textContent = excavationLanguages[currentExcavationLanguage].history;
    }
    
    if (saved.length === 0) {
        modalBody.innerHTML = `<p class="text-center text-muted my-3">${excavationLanguages[currentExcavationLanguage].noHistory}</p>`;
    } else {
        let html = '';
        saved.slice().reverse().forEach((calc, index) => {
            const actualIndex = saved.length - 1 - index;
            const date = calc.date || new Date().toLocaleString();
            html += `
                <div class="history-item" onclick="loadExcavationHistoryItem(${actualIndex})">
                    <div>
                        <small class="text-muted">${date}</small>
                        <div><strong>${calc.results?.totalVolume?.toFixed(2) || 0} m³</strong></div>
                        <div><small>${calc.results?.totalTrips || 0} ${excavationLanguages[currentExcavationLanguage].trips}</small></div>
                    </div>
                    <div class="text-left">
                        <span class="badge" style="background-color: #6c5b7b;">${calc.currency || 'AFN'}</span>
                        <div>${formatExcavationCurrency(calc.results?.totalCost || 0)}</div>
                    </div>
                </div>
            `;
        });
        modalBody.innerHTML = html;
    }
    
    // نمایش مودال با Bootstrap
    try {
        const modal = new bootstrap.Modal(document.getElementById('excavationHistoryModal'));
        modal.show();
    } catch (e) {
        console.error('خطا در نمایش مودال:', e);
    }
}

function loadExcavationHistoryItem(index) {
    const saved = JSON.parse(localStorage.getItem('excavationCalculations') || '[]');
    const calc = saved[index];
    
    if (!calc || !calc.results) return;
    
    // بستن مودال
    try {
        const modal = bootstrap.Modal.getInstance(document.getElementById('excavationHistoryModal'));
        if (modal) modal.hide();
    } catch (e) {
        console.error('خطا در بستن مودال:', e);
    }
    
    // تنظیم واحد پول
    if (calc.currency === 'USD' && currentExcavationCurrency === 'AFN') {
        document.getElementById('excavationCurrencySelect').value = 'USD';
        changeExcavationCurrencyType('USD');
    } else if (calc.currency === 'AFN' && currentExcavationCurrency === 'USD') {
        document.getElementById('excavationCurrencySelect').value = 'AFN';
        changeExcavationCurrencyType('AFN');
    }
    
    excavationLastResults = calc.results;
    updateExcavationResultsTables(excavationLastResults);
    
    showExcavationAlert(excavationLanguages[currentExcavationLanguage].loaded, 'success');
}

function saveExcavationCalculation() {
    if (!excavationLastResults) {
        showExcavationAlert(excavationLanguages[currentExcavationLanguage].warning, 'warning');
        return;
    }
    
    const saved = JSON.parse(localStorage.getItem('excavationCalculations') || '[]');
    const calculation = {
        date: new Date().toLocaleString(currentExcavationLanguage === 'eng' ? 'en-US' : 'fa-IR'),
        results: { ...excavationLastResults },
        currency: currentExcavationCurrency
    };
    
    saved.push(calculation);
    
    // محدود کردن به 30 مورد آخر
    if (saved.length > 30) {
        saved.splice(0, saved.length - 30);
    }
    
    localStorage.setItem('excavationCalculations', JSON.stringify(saved));
    showExcavationAlert(excavationLanguages[currentExcavationLanguage].saved, 'success');
}

// ========== PDF ==========

function generateExcavationPDF() {
    if (!excavationLastResults) {
        showExcavationAlert(excavationLanguages[currentExcavationLanguage].warning, 'warning');
        return;
    }
    
    if (typeof html2pdf === 'undefined') {
        showExcavationAlert(excavationLanguages[currentExcavationLanguage].pdfError, 'error');
        return;
    }
    
    const element = document.getElementById('calculator-card');
    if (!element) return;
    
    const opt = {
        margin: [0.5, 0.5, 0.5, 0.5],
        filename: `excavation_calculation_${new Date().getTime()}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, logging: false },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    };
    
    showExcavationAlert(excavationLanguages[currentExcavationLanguage].loading, 'info', 2000);
    
    try {
        html2pdf().set(opt).from(element).save();
    } catch (error) {
        console.error('خطا در ساخت PDF:', error);
        showExcavationAlert(excavationLanguages[currentExcavationLanguage].pdfError, 'error');
    }
}

// ========== اشتراک‌گذاری ==========

function shareExcavationResults() {
    if (!excavationLastResults) {
        showExcavationAlert(excavationLanguages[currentExcavationLanguage].warning, 'warning');
        return;
    }
    
    const trans = excavationLanguages[currentExcavationLanguage];
    
    const text = `
🪨 ${trans.appTitle}
📅 ${new Date().toLocaleString()}
==================
📐 ${trans.volume}: ${excavationLastResults.totalVolume.toFixed(3)} m³
🚚 ${trans.totalTrips}: ${excavationLastResults.totalTrips} ${trans.trips}
💰 ${trans.totalCost}: ${formatExcavationCurrency(excavationLastResults.totalCost)}
==================
📱 ${trans.appTitle}
    `;
    
    if (navigator.share) {
        navigator.share({
            title: trans.appTitle,
            text: text
        }).catch(() => copyExcavationToClipboard(text));
    } else {
        copyExcavationToClipboard(text);
    }
}

function copyExcavationToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            showExcavationAlert(excavationLanguages[currentExcavationLanguage].copied, 'success');
        }).catch(() => {
            fallbackExcavationCopy(text);
        });
    } else {
        fallbackExcavationCopy(text);
    }
}

function fallbackExcavationCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    
    try {
        document.execCommand('copy');
        showExcavationAlert(excavationLanguages[currentExcavationLanguage].copied, 'success');
    } catch (err) {
        prompt(excavationLanguages[currentExcavationLanguage].info, text);
    }
    
    document.body.removeChild(textarea);
}

// ========== مقداردهی اولیه ==========

document.addEventListener('DOMContentLoaded', function() {
    console.log('صفحه خاکبرداری بستر کاملاً بارگذاری شد');
    
    // شروع تایمر
    updateExcavationTime();
    setInterval(updateExcavationTime, 1000);
    
    // تنظیم رویدادها
    setupExcavationEventListeners();
    
    // بارگذاری زبان ذخیره شده
    const savedLang = localStorage.getItem('preferredExcavationLanguage');
    if (savedLang && excavationLanguages[savedLang]) {
        document.getElementById('excavationLanguageSelect').value = savedLang;
        changeExcavationLanguage(savedLang);
    }
    
    // بارگذاری واحد پول ذخیره شده
    const savedCurrency = localStorage.getItem('preferredExcavationCurrency');
    if (savedCurrency) {
        document.getElementById('excavationCurrencySelect').value = savedCurrency;
        changeExcavationCurrencyType(savedCurrency);
    }
    
    // محاسبۀ اولیه
    setTimeout(() => {
        calculateExcavation();
        
        // بارگذاری آخرین محاسبه
        try {
            const saved = JSON.parse(localStorage.getItem('excavationCalculations') || '[]');
            if (saved.length > 0) {
                const last = saved[saved.length - 1];
                if (last && last.currency && last.currency !== currentExcavationCurrency) {
                    document.getElementById('excavationCurrencySelect').value = last.currency;
                    changeExcavationCurrencyType(last.currency);
                }
            }
        } catch (e) {
            console.error('خطا در بارگذاری تاریخچه:', e);
        }
    }, 200);
});

function setupExcavationEventListeners() {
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
                calculateExcavation();
            }
        });
    });
    
    // ذخیره انتخاب واحد پول
    const currencySelect = document.getElementById('excavationCurrencySelect');
    if (currencySelect) {
        currencySelect.addEventListener('change', function() {
            localStorage.setItem('preferredExcavationCurrency', this.value);
        });
    }
}

// ========== توابع سراسری برای فراخوانی از HTML ==========
window.toggleExcavationDarkMode = toggleExcavationDarkMode;
window.updateExcavationExchangeRate = updateExcavationExchangeRate;
window.changeExcavationCurrencyType = changeExcavationCurrencyType;
window.changeExcavationLengthUnit = changeExcavationLengthUnit;
window.calculateExcavation = calculateExcavation;
window.convertExcavationUnits = convertExcavationUnits;
window.showExcavationHistory = showExcavationHistory;
window.loadExcavationHistoryItem = loadExcavationHistoryItem;
window.saveExcavationCalculation = saveExcavationCalculation;
window.generateExcavationPDF = generateExcavationPDF;
window.shareExcavationResults = shareExcavationResults;
window.changeExcavationLanguage = changeExcavationLanguage;