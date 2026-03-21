// ========== متغیرهای سراسری ==========
let currentAntiTermiteCurrency = 'AFN';
let antiTermiteExchangeRate = 85;
let antiTermiteLastResults = null;

// نرخ‌های تبدیل واحد مساحت
const antiTermiteAreaConversions = {
    'm2': { factor: 1, name: { prs: 'm²', pus: 'm²', eng: 'm²' } },
    'ft2': { factor: 10.7639, name: { prs: 'ft²', pus: 'ft²', eng: 'ft²' } },
    'yd2': { factor: 1.19599, name: { prs: 'yd²', pus: 'yd²', eng: 'yd²' } }
};

// ========== توابع کمکی ==========

// نمایش زمان فعلی
function updateAntiTermiteTime() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const ampm = hours >= 12 ? 
        (currentAntiTermiteLanguage === 'eng' ? 'PM' : (currentAntiTermiteLanguage === 'pus' ? 'غ.م' : 'ب.ظ')) : 
        (currentAntiTermiteLanguage === 'eng' ? 'AM' : (currentAntiTermiteLanguage === 'pus' ? 'غ.و' : 'ق.ظ'));
    const hour12 = hours % 12 || 12;
    const timeString = `${hour12}:${minutes.toString().padStart(2, '0')} ${ampm}`;
    const timeElement = document.getElementById('currentTime');
    if (timeElement) timeElement.textContent = timeString;
}

// نمایش هشدار
function showAntiTermiteAlert(message, type = 'info', duration = 3000) {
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
function formatAntiTermiteCurrency(amount) {
    if (amount === undefined || amount === null) return '-';
    if (currentAntiTermiteCurrency === 'AFN') {
        return amount.toFixed(2) + ' ؋';
    } else {
        return '$' + amount.toFixed(2);
    }
}

// ========== توابع اصلی ==========

// تغییر نوع واحد پول
function changeAntiTermiteCurrencyType(type) {
    currentAntiTermiteCurrency = type;
    
    // به‌روزرسانی نمادها
    document.querySelectorAll('.currency-symbol, .currency-unit').forEach(el => {
        el.textContent = currentAntiTermiteCurrency === 'AFN' ? '؋' : '$';
    });
    
    if (antiTermiteLastResults) {
        calculateAntiTermite();
    }
    
    // ذخیره در localStorage
    localStorage.setItem('preferredAntiTermiteCurrency', type);
}

// حالت تاریک
function toggleAntiTermiteDarkMode() {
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
function updateAntiTermiteExchangeRate() {
    const rateInput = document.getElementById('exchangeRate');
    if (rateInput) {
        antiTermiteExchangeRate = parseFloat(rateInput.value) || 85;
        if (antiTermiteLastResults) {
            calculateAntiTermite();
        }
    }
}

// تغییر واحد طول
function changeAntiTermiteLengthUnit() {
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

function calculateAntiTermite() {
    console.log('محاسبه ضد ترمایت شروع شد...');
    
    // گرفتن مقادیر
    let groundLength = parseFloat(document.getElementById('groundLength')?.value) || 0;
    let groundWidth = parseFloat(document.getElementById('groundWidth')?.value) || 0;
    
    const antiTermiteRate = parseFloat(document.getElementById('antiTermiteRate')?.value) || 0;
    const pricePerLiter = parseFloat(document.getElementById('pricePerLiter')?.value) || 0;
    const concentration = parseFloat(document.getElementById('concentration')?.value) || 1.0;

    // تبدیل واحد طول به متر
    const unit = document.getElementById('lengthUnit')?.value || 'm';
    
    if (unit === 'cm') {
        groundLength = groundLength / 100;
        groundWidth = groundWidth / 100;
    } else if (unit === 'ft') {
        groundLength = groundLength / 3.28084;
        groundWidth = groundWidth / 3.28084;
    }

    // اعتبارسنجی
    if (groundLength <= 0 || groundWidth <= 0) {
        showAntiTermiteAlert(antiTermiteLanguages[currentAntiTermiteLanguage].error, 'error');
        return;
    }
    
    if (antiTermiteRate <= 0) {
        showAntiTermiteAlert(antiTermiteLanguages[currentAntiTermiteLanguage].error, 'error');
        return;
    }

    // محاسبه مساحت
    const area = groundLength * groundWidth;
    
    // محاسبه مقدار ضد ترمایت (بر حسب میلی‌لیتر)
    // با در نظر گرفتن غلظت محلول
    const antiTermiteMl = area * antiTermiteRate * concentration;
    
    // تبدیل به لیتر
    const antiTermiteLiters = antiTermiteMl / 1000;
    
    // محاسبه قیمت
    let totalCost;
    if (currentAntiTermiteCurrency === 'AFN') {
        totalCost = antiTermiteLiters * pricePerLiter;
    } else {
        totalCost = (antiTermiteLiters * pricePerLiter) / antiTermiteExchangeRate;
    }

    // ذخیره نتایج
    antiTermiteLastResults = {
        area,
        antiTermiteMl,
        antiTermiteLiters,
        totalCost,
        antiTermiteRate,
        concentration
    };

    console.log('نتایج ضد ترمایت:', antiTermiteLastResults);

    // به‌روزرسانی جدول
    updateAntiTermiteResultsTables(antiTermiteLastResults);
    
    showAntiTermiteAlert(antiTermiteLanguages[currentAntiTermiteLanguage].success, 'success');
}

// ========== به‌روزرسانی جدول ==========

function updateAntiTermiteResultsTables(results) {
    if (!results) return;
    
    document.getElementById('area').textContent = results.area.toFixed(2);
    document.getElementById('antiTermite').textContent = results.antiTermiteMl.toFixed(0);
    document.getElementById('antiTermiteLiters').textContent = results.antiTermiteLiters.toFixed(2);
    document.getElementById('totalCost').textContent = formatAntiTermiteCurrency(results.totalCost);
}

// ========== تبدیل واحدها ==========

let currentAntiTermiteAreaUnit = 'm2';

function convertAntiTermiteUnits() {
    if (!antiTermiteLastResults) {
        showAntiTermiteAlert(antiTermiteLanguages[currentAntiTermiteLanguage].warning, 'warning');
        return;
    }
    
    const units = ['m2', 'ft2', 'yd2'];
    const nextIndex = (units.indexOf(currentAntiTermiteAreaUnit) + 1) % units.length;
    currentAntiTermiteAreaUnit = units[nextIndex];
    
    const conv = antiTermiteAreaConversions[currentAntiTermiteAreaUnit];
    const unitName = conv.name[currentAntiTermiteLanguage];
    const factor = conv.factor;
    
    // به‌روزرسانی نمایش واحد در جدول
    document.querySelectorAll('.area-unit').forEach(el => {
        el.textContent = unitName;
    });
    
    // به‌روزرسانی مقدار مساحت
    document.getElementById('area').textContent = (antiTermiteLastResults.area * factor).toFixed(2);
    
    // به‌روزرسانی بج‌ها
    const badges = document.querySelectorAll('.unit-badge');
    badges.forEach(badge => {
        badge.textContent = unitName;
    });
    
    showAntiTermiteAlert(`${antiTermiteLanguages[currentAntiTermiteLanguage].clickToConvert}: ${unitName}`, 'info', 2000);
}

// ========== تاریخچه ==========

function showAntiTermiteHistory() {
    const saved = JSON.parse(localStorage.getItem('antiTermiteCalculations') || '[]');
    const modalBody = document.getElementById('antiTermiteHistoryModalBody');
    const modalTitle = document.getElementById('historyModalTitle');
    
    if (!modalBody) return;
    
    if (modalTitle) {
        modalTitle.textContent = antiTermiteLanguages[currentAntiTermiteLanguage].history;
    }
    
    if (saved.length === 0) {
        modalBody.innerHTML = `<p class="text-center text-muted my-3">${antiTermiteLanguages[currentAntiTermiteLanguage].noHistory}</p>`;
    } else {
        let html = '';
        saved.slice().reverse().forEach((calc, index) => {
            const actualIndex = saved.length - 1 - index;
            const date = calc.date || new Date().toLocaleString();
            html += `
                <div class="history-item" onclick="loadAntiTermiteHistoryItem(${actualIndex})">
                    <div>
                        <small class="text-muted">${date}</small>
                        <div><strong>${calc.results?.area?.toFixed(2) || 0} m²</strong></div>
                        <div><small>${calc.results?.antiTermiteLiters?.toFixed(2) || 0} L</small></div>
                    </div>
                    <div class="text-left">
                        <span class="badge" style="background-color: #4ecdc4;">${calc.currency || 'AFN'}</span>
                        <div>${formatAntiTermiteCurrency(calc.results?.totalCost || 0)}</div>
                    </div>
                </div>
            `;
        });
        modalBody.innerHTML = html;
    }
    
    // نمایش مودال با Bootstrap
    try {
        const modal = new bootstrap.Modal(document.getElementById('antiTermiteHistoryModal'));
        modal.show();
    } catch (e) {
        console.error('خطا در نمایش مودال:', e);
    }
}

function loadAntiTermiteHistoryItem(index) {
    const saved = JSON.parse(localStorage.getItem('antiTermiteCalculations') || '[]');
    const calc = saved[index];
    
    if (!calc || !calc.results) return;
    
    // بستن مودال
    try {
        const modal = bootstrap.Modal.getInstance(document.getElementById('antiTermiteHistoryModal'));
        if (modal) modal.hide();
    } catch (e) {
        console.error('خطا در بستن مودال:', e);
    }
    
    // تنظیم واحد پول
    if (calc.currency === 'USD' && currentAntiTermiteCurrency === 'AFN') {
        document.getElementById('antiTermiteCurrencySelect').value = 'USD';
        changeAntiTermiteCurrencyType('USD');
    } else if (calc.currency === 'AFN' && currentAntiTermiteCurrency === 'USD') {
        document.getElementById('antiTermiteCurrencySelect').value = 'AFN';
        changeAntiTermiteCurrencyType('AFN');
    }
    
    antiTermiteLastResults = calc.results;
    updateAntiTermiteResultsTables(antiTermiteLastResults);
    
    showAntiTermiteAlert(antiTermiteLanguages[currentAntiTermiteLanguage].loaded, 'success');
}

function saveAntiTermiteCalculation() {
    if (!antiTermiteLastResults) {
        showAntiTermiteAlert(antiTermiteLanguages[currentAntiTermiteLanguage].warning, 'warning');
        return;
    }
    
    const saved = JSON.parse(localStorage.getItem('antiTermiteCalculations') || '[]');
    const calculation = {
        date: new Date().toLocaleString(currentAntiTermiteLanguage === 'eng' ? 'en-US' : 'fa-IR'),
        results: { ...antiTermiteLastResults },
        currency: currentAntiTermiteCurrency
    };
    
    saved.push(calculation);
    
    // محدود کردن به 30 مورد آخر
    if (saved.length > 30) {
        saved.splice(0, saved.length - 30);
    }
    
    localStorage.setItem('antiTermiteCalculations', JSON.stringify(saved));
    showAntiTermiteAlert(antiTermiteLanguages[currentAntiTermiteLanguage].saved, 'success');
}

// ========== PDF ==========

function generateAntiTermitePDF() {
    if (!antiTermiteLastResults) {
        showAntiTermiteAlert(antiTermiteLanguages[currentAntiTermiteLanguage].warning, 'warning');
        return;
    }
    
    if (typeof html2pdf === 'undefined') {
        showAntiTermiteAlert(antiTermiteLanguages[currentAntiTermiteLanguage].pdfError, 'error');
        return;
    }
    
    const element = document.getElementById('calculator-card');
    if (!element) return;
    
    const opt = {
        margin: [0.5, 0.5, 0.5, 0.5],
        filename: `anti_termite_calculation_${new Date().getTime()}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, logging: false },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    };
    
    showAntiTermiteAlert(antiTermiteLanguages[currentAntiTermiteLanguage].loading, 'info', 2000);
    
    try {
        html2pdf().set(opt).from(element).save();
    } catch (error) {
        console.error('خطا در ساخت PDF:', error);
        showAntiTermiteAlert(antiTermiteLanguages[currentAntiTermiteLanguage].pdfError, 'error');
    }
}

// ========== اشتراک‌گذاری ==========

function shareAntiTermiteResults() {
    if (!antiTermiteLastResults) {
        showAntiTermiteAlert(antiTermiteLanguages[currentAntiTermiteLanguage].warning, 'warning');
        return;
    }
    
    const trans = antiTermiteLanguages[currentAntiTermiteLanguage];
    
    const text = `
🐜 ${trans.appTitle}
📅 ${new Date().toLocaleString()}
==================
📏 ${trans.area}: ${antiTermiteLastResults.area.toFixed(2)} m²
🧪 ${trans.antiTermite}: ${antiTermiteLastResults.antiTermiteLiters.toFixed(2)} L
💰 ${trans.totalCost}: ${formatAntiTermiteCurrency(antiTermiteLastResults.totalCost)}
==================
📱 ${trans.appTitle}
    `;
    
    if (navigator.share) {
        navigator.share({
            title: trans.appTitle,
            text: text
        }).catch(() => copyAntiTermiteToClipboard(text));
    } else {
        copyAntiTermiteToClipboard(text);
    }
}

function copyAntiTermiteToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            showAntiTermiteAlert(antiTermiteLanguages[currentAntiTermiteLanguage].copied, 'success');
        }).catch(() => {
            fallbackAntiTermiteCopy(text);
        });
    } else {
        fallbackAntiTermiteCopy(text);
    }
}

function fallbackAntiTermiteCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    
    try {
        document.execCommand('copy');
        showAntiTermiteAlert(antiTermiteLanguages[currentAntiTermiteLanguage].copied, 'success');
    } catch (err) {
        prompt(antiTermiteLanguages[currentAntiTermiteLanguage].info, text);
    }
    
    document.body.removeChild(textarea);
}

// ========== مقداردهی اولیه ==========

document.addEventListener('DOMContentLoaded', function() {
    console.log('صفحه ضد ترمایت کاملاً بارگذاری شد');
    
    // شروع تایمر
    updateAntiTermiteTime();
    setInterval(updateAntiTermiteTime, 1000);
    
    // تنظیم رویدادها
    setupAntiTermiteEventListeners();
    
    // بارگذاری زبان ذخیره شده
    const savedLang = localStorage.getItem('preferredAntiTermiteLanguage');
    if (savedLang && antiTermiteLanguages[savedLang]) {
        document.getElementById('antiTermiteLanguageSelect').value = savedLang;
        changeAntiTermiteLanguage(savedLang);
    }
    
    // بارگذاری واحد پول ذخیره شده
    const savedCurrency = localStorage.getItem('preferredAntiTermiteCurrency');
    if (savedCurrency) {
        document.getElementById('antiTermiteCurrencySelect').value = savedCurrency;
        changeAntiTermiteCurrencyType(savedCurrency);
    }
    
    // محاسبۀ اولیه
    setTimeout(() => {
        calculateAntiTermite();
        
        // بارگذاری آخرین محاسبه
        try {
            const saved = JSON.parse(localStorage.getItem('antiTermiteCalculations') || '[]');
            if (saved.length > 0) {
                const last = saved[saved.length - 1];
                if (last && last.currency && last.currency !== currentAntiTermiteCurrency) {
                    document.getElementById('antiTermiteCurrencySelect').value = last.currency;
                    changeAntiTermiteCurrencyType(last.currency);
                }
            }
        } catch (e) {
            console.error('خطا در بارگذاری تاریخچه:', e);
        }
    }, 200);
});

function setupAntiTermiteEventListeners() {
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
                calculateAntiTermite();
            }
        });
    });
    
    // ذخیره انتخاب واحد پول
    const currencySelect = document.getElementById('antiTermiteCurrencySelect');
    if (currencySelect) {
        currencySelect.addEventListener('change', function() {
            localStorage.setItem('preferredAntiTermiteCurrency', this.value);
        });
    }
}

// ========== توابع سراسری برای فراخوانی از HTML ==========
window.toggleAntiTermiteDarkMode = toggleAntiTermiteDarkMode;
window.updateAntiTermiteExchangeRate = updateAntiTermiteExchangeRate;
window.changeAntiTermiteCurrencyType = changeAntiTermiteCurrencyType;
window.changeAntiTermiteLengthUnit = changeAntiTermiteLengthUnit;
window.calculateAntiTermite = calculateAntiTermite;
window.convertAntiTermiteUnits = convertAntiTermiteUnits;
window.showAntiTermiteHistory = showAntiTermiteHistory;
window.loadAntiTermiteHistoryItem = loadAntiTermiteHistoryItem;
window.saveAntiTermiteCalculation = saveAntiTermiteCalculation;
window.generateAntiTermitePDF = generateAntiTermitePDF;
window.shareAntiTermiteResults = shareAntiTermiteResults;
window.changeAntiTermiteLanguage = changeAntiTermiteLanguage;