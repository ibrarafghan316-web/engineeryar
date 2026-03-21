// ========== متغیرهای سراسری ==========
let currentFuelCurrency = 'AFN';
let fuelExchangeRate = 85;
let fuelLastResults = null;

// پریست‌های مصرف سوخت برای انواع وسیله (km/liter)
const vehicleFuelPresets = {
    car: 12,
    truck: 4,
    bus: 3,
    motorcycle: 25
};

// نرخ‌های تبدیل واحد حجم
const fuelVolumeConversions = {
    'liter': { factor: 1, name: { prs: 'لیتر', pus: 'لیتر', eng: 'liter' } },
    'ukGal': { factor: 0.219969, name: { prs: 'گالن بریتانیا', pus: 'بریتانوي ګیلن', eng: 'UK gal' } },
    'usGal': { factor: 0.264172, name: { prs: 'گالن امریکا', pus: 'امریکايي ګیلن', eng: 'US gal' } },
    'm3': { factor: 0.001, name: { prs: 'm³', pus: 'm³', eng: 'm³' } }
};

// نرخ‌های تبدیل واحد مسافت
const distanceConversions = {
    'km': { factor: 1, name: { prs: 'km', pus: 'km', eng: 'km' } },
    'mile': { factor: 0.621371, name: { prs: 'mile', pus: 'mile', eng: 'mile' } },
    'm': { factor: 1000, name: { prs: 'm', pus: 'm', eng: 'm' } }
};

// ========== توابع کمکی ==========

// نمایش زمان فعلی
function updateFuelTime() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const ampm = hours >= 12 ? 
        (currentFuelLanguage === 'eng' ? 'PM' : (currentFuelLanguage === 'pus' ? 'غ.م' : 'ب.ظ')) : 
        (currentFuelLanguage === 'eng' ? 'AM' : (currentFuelLanguage === 'pus' ? 'غ.و' : 'ق.ظ'));
    const hour12 = hours % 12 || 12;
    const timeString = `${hour12}:${minutes.toString().padStart(2, '0')} ${ampm}`;
    const timeElement = document.getElementById('currentTime');
    if (timeElement) timeElement.textContent = timeString;
}

// نمایش هشدار
function showFuelAlert(message, type = 'info', duration = 3000) {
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
function formatFuelCurrency(amount) {
    if (amount === undefined || amount === null) return '-';
    if (currentFuelCurrency === 'AFN') {
        return amount.toFixed(2) + ' ؋';
    } else {
        return '$' + amount.toFixed(2);
    }
}

// ========== توابع اصلی ==========

// تغییر نوع واحد پول
function changeFuelCurrencyType(type) {
    currentFuelCurrency = type;
    
    // به‌روزرسانی نمادها
    document.querySelectorAll('.currency-symbol, .currency-unit').forEach(el => {
        el.textContent = currentFuelCurrency === 'AFN' ? '؋' : '$';
    });
    
    if (fuelLastResults) {
        calculateFuel();
    }
    
    // ذخیره در localStorage
    localStorage.setItem('preferredFuelCurrency', type);
}

// حالت تاریک
function toggleFuelDarkMode() {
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
function updateFuelExchangeRate() {
    const rateInput = document.getElementById('exchangeRate');
    if (rateInput) {
        fuelExchangeRate = parseFloat(rateInput.value) || 85;
        if (fuelLastResults) {
            calculateFuel();
        }
    }
}

// به‌روزرسانی واحد مسافت
function updateDistanceUnit() {
    const unit = document.getElementById('distanceUnit').value;
    const display = document.getElementById('distanceUnitDisplay');
    
    if (unit === 'km') display.textContent = 'km';
    else if (unit === 'mile') display.textContent = 'mile';
    else if (unit === 'm') display.textContent = 'm';
}

// به‌روزرسانی واحد مصرف
function updateEfficiencyUnit() {
    const unit = document.getElementById('efficiencyUnit').value;
    const display = document.getElementById('efficiencyUnitDisplay');
    
    if (unit === 'kmPerLiter') display.textContent = 'km/liter';
    else if (unit === 'literPer100km') display.textContent = 'liter/100km';
    else if (unit === 'mpg') display.textContent = 'MPG';
}

// به‌روزرسانی پریست مصرف سوخت
function updateFuelEfficiencyPreset() {
    const vehicle = document.getElementById('vehicleType').value;
    const preset = vehicleFuelPresets[vehicle];
    
    // فقط در صورت وجود مقدار پیش‌فرض، فیلد را پر کن
    if (preset) {
        document.getElementById('fuelEfficiency').value = preset;
    }
}

// ========== تابع اصلی محاسبه ==========

function calculateFuel() {
    console.log('محاسبه مصرف سوخت شروع شد...');
    
    // گرفتن مقادیر
    let totalDistance = parseFloat(document.getElementById('totalDistance')?.value) || 0;
    let fuelEfficiency = parseFloat(document.getElementById('fuelEfficiency')?.value) || 0;
    let fuelPrice = parseFloat(document.getElementById('fuelPrice')?.value) || 0;
    
    const distanceUnit = document.getElementById('distanceUnit').value;
    const efficiencyUnit = document.getElementById('efficiencyUnit').value;

    // اعتبارسنجی
    if (totalDistance <= 0 || fuelEfficiency <= 0) {
        showFuelAlert(fuelLanguages[currentFuelLanguage].error, 'error');
        return;
    }

    // تبدیل مسافت به کیلومتر
    let distanceInKm = totalDistance;
    if (distanceUnit === 'mile') {
        distanceInKm = totalDistance / 0.621371;
    } else if (distanceUnit === 'm') {
        distanceInKm = totalDistance / 1000;
    }

    // محاسبه مقدار سوخت بر حسب لیتر
    let fuelLiters = 0;
    
    if (efficiencyUnit === 'kmPerLiter') {
        // مصرف بر حسب km/liter
        fuelLiters = distanceInKm / fuelEfficiency;
    } else if (efficiencyUnit === 'literPer100km') {
        // مصرف بر حسب liter/100km
        fuelLiters = (fuelEfficiency * distanceInKm) / 100;
    } else if (efficiencyUnit === 'mpg') {
        // مصرف بر حسب مایل بر گالن (MPG)
        // تبدیل MPG به liter/km
        const miles = distanceInKm * 0.621371;
        const gallons = miles / fuelEfficiency;
        fuelLiters = gallons * 3.78541; // تبدیل گالن امریکا به لیتر
    }

    // محاسبه قیمت
    let totalCost;
    if (currentFuelCurrency === 'AFN') {
        totalCost = fuelLiters * fuelPrice;
    } else {
        totalCost = (fuelLiters * fuelPrice) / fuelExchangeRate;
    }

    // ذخیره نتایج
    fuelLastResults = {
        fuelLiters,
        totalCost,
        distanceInKm,
        fuelEfficiency,
        fuelPrice
    };

    console.log('نتایج مصرف سوخت:', fuelLastResults);

    // به‌روزرسانی جدول
    updateFuelResultsTables(fuelLastResults);
    
    showFuelAlert(fuelLanguages[currentFuelLanguage].success, 'success');
}

// ========== به‌روزرسانی جدول ==========

function updateFuelResultsTables(results) {
    if (!results) return;
    
    document.getElementById('fuelAmount').textContent = results.fuelLiters.toFixed(2);
    document.getElementById('totalCost').textContent = formatFuelCurrency(results.totalCost);
}

// ========== تبدیل واحدها ==========

let currentFuelVolumeUnit = 'liter';

function convertFuelUnits() {
    if (!fuelLastResults) {
        showFuelAlert(fuelLanguages[currentFuelLanguage].warning, 'warning');
        return;
    }
    
    const units = ['liter', 'ukGal', 'usGal', 'm3'];
    const nextIndex = (units.indexOf(currentFuelVolumeUnit) + 1) % units.length;
    currentFuelVolumeUnit = units[nextIndex];
    
    const conv = fuelVolumeConversions[currentFuelVolumeUnit];
    const unitName = conv.name[currentFuelLanguage];
    const factor = conv.factor;
    
    // به‌روزرسانی نمایش واحد در جدول
    document.querySelectorAll('.volume-unit').forEach(el => {
        el.textContent = unitName;
    });
    
    // به‌روزرسانی مقدار سوخت
    document.getElementById('fuelAmount').textContent = (fuelLastResults.fuelLiters * factor).toFixed(2);
    
    // به‌روزرسانی بج‌ها
    const badges = document.querySelectorAll('.unit-badge');
    badges.forEach(badge => {
        badge.textContent = unitName;
    });
    
    showFuelAlert(`${fuelLanguages[currentFuelLanguage].clickToConvert}: ${unitName}`, 'info', 2000);
}

// ========== تاریخچه ==========

function showFuelHistory() {
    const saved = JSON.parse(localStorage.getItem('fuelCalculations') || '[]');
    const modalBody = document.getElementById('fuelHistoryModalBody');
    const modalTitle = document.getElementById('historyModalTitle');
    
    if (!modalBody) return;
    
    if (modalTitle) {
        modalTitle.textContent = fuelLanguages[currentFuelLanguage].history;
    }
    
    if (saved.length === 0) {
        modalBody.innerHTML = `<p class="text-center text-muted my-3">${fuelLanguages[currentFuelLanguage].noHistory}</p>`;
    } else {
        let html = '';
        saved.slice().reverse().forEach((calc, index) => {
            const actualIndex = saved.length - 1 - index;
            const date = calc.date || new Date().toLocaleString();
            html += `
                <div class="history-item" onclick="loadFuelHistoryItem(${actualIndex})">
                    <div>
                        <small class="text-muted">${date}</small>
                        <div><strong>${calc.results?.fuelLiters?.toFixed(2) || 0} L</strong></div>
                        <div><small>${calc.results?.distanceInKm?.toFixed(0) || 0} km</small></div>
                    </div>
                    <div class="text-left">
                        <span class="badge" style="background-color: #e67e22;">${calc.currency || 'AFN'}</span>
                        <div>${formatFuelCurrency(calc.results?.totalCost || 0)}</div>
                    </div>
                </div>
            `;
        });
        modalBody.innerHTML = html;
    }
    
    // نمایش مودال با Bootstrap
    try {
        const modal = new bootstrap.Modal(document.getElementById('fuelHistoryModal'));
        modal.show();
    } catch (e) {
        console.error('خطا در نمایش مودال:', e);
    }
}

function loadFuelHistoryItem(index) {
    const saved = JSON.parse(localStorage.getItem('fuelCalculations') || '[]');
    const calc = saved[index];
    
    if (!calc || !calc.results) return;
    
    // بستن مودال
    try {
        const modal = bootstrap.Modal.getInstance(document.getElementById('fuelHistoryModal'));
        if (modal) modal.hide();
    } catch (e) {
        console.error('خطا در بستن مودال:', e);
    }
    
    // تنظیم واحد پول
    if (calc.currency === 'USD' && currentFuelCurrency === 'AFN') {
        document.getElementById('fuelCurrencySelect').value = 'USD';
        changeFuelCurrencyType('USD');
    } else if (calc.currency === 'AFN' && currentFuelCurrency === 'USD') {
        document.getElementById('fuelCurrencySelect').value = 'AFN';
        changeFuelCurrencyType('AFN');
    }
    
    fuelLastResults = calc.results;
    updateFuelResultsTables(fuelLastResults);
    
    showFuelAlert(fuelLanguages[currentFuelLanguage].loaded, 'success');
}

function saveFuelCalculation() {
    if (!fuelLastResults) {
        showFuelAlert(fuelLanguages[currentFuelLanguage].warning, 'warning');
        return;
    }
    
    const saved = JSON.parse(localStorage.getItem('fuelCalculations') || '[]');
    const calculation = {
        date: new Date().toLocaleString(currentFuelLanguage === 'eng' ? 'en-US' : 'fa-IR'),
        results: { ...fuelLastResults },
        currency: currentFuelCurrency
    };
    
    saved.push(calculation);
    
    // محدود کردن به 30 مورد آخر
    if (saved.length > 30) {
        saved.splice(0, saved.length - 30);
    }
    
    localStorage.setItem('fuelCalculations', JSON.stringify(saved));
    showFuelAlert(fuelLanguages[currentFuelLanguage].saved, 'success');
}

// ========== PDF ==========

function generateFuelPDF() {
    if (!fuelLastResults) {
        showFuelAlert(fuelLanguages[currentFuelLanguage].warning, 'warning');
        return;
    }
    
    if (typeof html2pdf === 'undefined') {
        showFuelAlert(fuelLanguages[currentFuelLanguage].pdfError, 'error');
        return;
    }
    
    const element = document.getElementById('calculator-card');
    if (!element) return;
    
    const opt = {
        margin: [0.5, 0.5, 0.5, 0.5],
        filename: `fuel_calculation_${new Date().getTime()}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, logging: false },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    };
    
    showFuelAlert(fuelLanguages[currentFuelLanguage].loading, 'info', 2000);
    
    try {
        html2pdf().set(opt).from(element).save();
    } catch (error) {
        console.error('خطا در ساخت PDF:', error);
        showFuelAlert(fuelLanguages[currentFuelLanguage].pdfError, 'error');
    }
}

// ========== اشتراک‌گذاری ==========

function shareFuelResults() {
    if (!fuelLastResults) {
        showFuelAlert(fuelLanguages[currentFuelLanguage].warning, 'warning');
        return;
    }
    
    const trans = fuelLanguages[currentFuelLanguage];
    
    const vehicleMap = {
        'car': trans.car,
        'truck': trans.truck,
        'bus': trans.bus,
        'motorcycle': trans.motorcycle
    };
    
    const vehicleType = document.getElementById('vehicleType').value;
    
    const text = `
⛽ ${trans.appTitle} (${vehicleMap[vehicleType]})
📅 ${new Date().toLocaleString()}
==================
📏 ${trans.totalDistance}: ${fuelLastResults.distanceInKm.toFixed(0)} km
🛢️ ${trans.fuel}: ${fuelLastResults.fuelLiters.toFixed(2)} L
💰 ${trans.totalCost}: ${formatFuelCurrency(fuelLastResults.totalCost)}
==================
📱 ${trans.appTitle}
    `;
    
    if (navigator.share) {
        navigator.share({
            title: trans.appTitle,
            text: text
        }).catch(() => copyFuelToClipboard(text));
    } else {
        copyFuelToClipboard(text);
    }
}

function copyFuelToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            showFuelAlert(fuelLanguages[currentFuelLanguage].copied, 'success');
        }).catch(() => {
            fallbackFuelCopy(text);
        });
    } else {
        fallbackFuelCopy(text);
    }
}

function fallbackFuelCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    
    try {
        document.execCommand('copy');
        showFuelAlert(fuelLanguages[currentFuelLanguage].copied, 'success');
    } catch (err) {
        prompt(fuelLanguages[currentFuelLanguage].info, text);
    }
    
    document.body.removeChild(textarea);
}

// ========== مقداردهی اولیه ==========

document.addEventListener('DOMContentLoaded', function() {
    console.log('صفحه مصرف سوخت کاملاً بارگذاری شد');
    
    // شروع تایمر
    updateFuelTime();
    setInterval(updateFuelTime, 1000);
    
    // تنظیم رویدادها
    setupFuelEventListeners();
    
    // بارگذاری زبان ذخیره شده
    const savedLang = localStorage.getItem('preferredFuelLanguage');
    if (savedLang && fuelLanguages[savedLang]) {
        document.getElementById('fuelLanguageSelect').value = savedLang;
        changeFuelLanguage(savedLang);
    }
    
    // بارگذاری واحد پول ذخیره شده
    const savedCurrency = localStorage.getItem('preferredFuelCurrency');
    if (savedCurrency) {
        document.getElementById('fuelCurrencySelect').value = savedCurrency;
        changeFuelCurrencyType(savedCurrency);
    }
    
    // به‌روزرسانی واحدها
    updateDistanceUnit();
    updateEfficiencyUnit();
    
    // محاسبۀ اولیه
    setTimeout(() => {
        calculateFuel();
        
        // بارگذاری آخرین محاسبه
        try {
            const saved = JSON.parse(localStorage.getItem('fuelCalculations') || '[]');
            if (saved.length > 0) {
                const last = saved[saved.length - 1];
                if (last && last.currency && last.currency !== currentFuelCurrency) {
                    document.getElementById('fuelCurrencySelect').value = last.currency;
                    changeFuelCurrencyType(last.currency);
                }
            }
        } catch (e) {
            console.error('خطا در بارگذاری تاریخچه:', e);
        }
    }, 200);
});

function setupFuelEventListeners() {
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
                calculateFuel();
            }
        });
    });
    
    // ذخیره انتخاب واحد پول
    const currencySelect = document.getElementById('fuelCurrencySelect');
    if (currencySelect) {
        currencySelect.addEventListener('change', function() {
            localStorage.setItem('preferredFuelCurrency', this.value);
        });
    }
}

// ========== توابع سراسری برای فراخوانی از HTML ==========
window.toggleFuelDarkMode = toggleFuelDarkMode;
window.updateFuelExchangeRate = updateFuelExchangeRate;
window.changeFuelCurrencyType = changeFuelCurrencyType;
window.updateDistanceUnit = updateDistanceUnit;
window.updateEfficiencyUnit = updateEfficiencyUnit;
window.updateFuelEfficiencyPreset = updateFuelEfficiencyPreset;
window.calculateFuel = calculateFuel;
window.convertFuelUnits = convertFuelUnits;
window.showFuelHistory = showFuelHistory;
window.loadFuelHistoryItem = loadFuelHistoryItem;
window.saveFuelCalculation = saveFuelCalculation;
window.generateFuelPDF = generateFuelPDF;
window.shareFuelResults = shareFuelResults;
window.changeFuelLanguage = changeFuelLanguage;