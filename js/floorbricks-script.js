// ========== متغیرهای سراسری ==========
let currentFloorBricksCurrency = 'AFN';
let floorBricksExchangeRate = 85;
let floorBricksLastResults = null;

// پریست‌های سایز خشت (بر حسب متر)
const brickSizePresets = {
    'clay': { length: 0.2, width: 0.1, name: { prs: 'خشت رسی', pus: 'خټینه خښته', eng: 'Clay Brick' } },
    'cement': { length: 0.2, width: 0.1, name: { prs: 'خشت سیمنتی', pus: 'سیمنټي خښته', eng: 'Cement Brick' } },
    'paver': { length: 0.2, width: 0.2, name: { prs: 'خشت موزائیکی', pus: 'موزاییکي خښته', eng: 'Paver Brick' } },
    'interlocking': { length: 0.25, width: 0.125, name: { prs: 'خشت قفل‌شونده', pus: 'قفلېدونکې خښته', eng: 'Interlocking Brick' } }
};

// نرخ‌های تبدیل واحد مساحت
const floorBricksAreaConversions = {
    'm2': { factor: 1, name: { prs: 'm²', pus: 'm²', eng: 'm²' } },
    'ft2': { factor: 10.7639, name: { prs: 'ft²', pus: 'ft²', eng: 'ft²' } },
    'yd2': { factor: 1.19599, name: { prs: 'yd²', pus: 'yd²', eng: 'yd²' } }
};

// ========== توابع کمکی ==========

// نمایش زمان فعلی
function updateFloorBricksTime() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const ampm = hours >= 12 ? 
        (currentFloorBricksLanguage === 'eng' ? 'PM' : (currentFloorBricksLanguage === 'pus' ? 'غ.م' : 'ب.ظ')) : 
        (currentFloorBricksLanguage === 'eng' ? 'AM' : (currentFloorBricksLanguage === 'pus' ? 'غ.و' : 'ق.ظ'));
    const hour12 = hours % 12 || 12;
    const timeString = `${hour12}:${minutes.toString().padStart(2, '0')} ${ampm}`;
    const timeElement = document.getElementById('currentTime');
    if (timeElement) timeElement.textContent = timeString;
}

// نمایش هشدار
function showFloorBricksAlert(message, type = 'info', duration = 3000) {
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
function formatFloorBricksCurrency(amount) {
    if (amount === undefined || amount === null) return '-';
    if (currentFloorBricksCurrency === 'AFN') {
        return amount.toFixed(2) + ' ؋';
    } else {
        return '$' + amount.toFixed(2);
    }
}

// ========== توابع اصلی ==========

// تغییر نوع واحد پول
function changeFloorBricksCurrencyType(type) {
    currentFloorBricksCurrency = type;
    
    // به‌روزرسانی نمادها
    document.querySelectorAll('.currency-symbol, .currency-unit').forEach(el => {
        el.textContent = currentFloorBricksCurrency === 'AFN' ? '؋' : '$';
    });
    
    if (floorBricksLastResults) {
        calculateFloorBricks();
    }
    
    // ذخیره در localStorage
    localStorage.setItem('preferredFloorBricksCurrency', type);
}

// حالت تاریک
function toggleFloorBricksDarkMode() {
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
function updateFloorBricksExchangeRate() {
    const rateInput = document.getElementById('exchangeRate');
    if (rateInput) {
        floorBricksExchangeRate = parseFloat(rateInput.value) || 85;
        if (floorBricksLastResults) {
            calculateFloorBricks();
        }
    }
}

// تغییر واحد طول
function changeFloorBricksLengthUnit() {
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

// بارگذاری پریست نوع خشت
function loadBrickPreset() {
    const type = document.getElementById('brickType').value;
    const preset = brickSizePresets[type];
    
    if (preset) {
        document.getElementById('brickLength').value = preset.length;
        document.getElementById('brickWidth').value = preset.width;
    }
}

// ========== تابع اصلی محاسبه ==========

function calculateFloorBricks() {
    console.log('محاسبه خشت کف شروع شد...');
    
    // گرفتن مقادیر
    let floorLength = parseFloat(document.getElementById('floorLength')?.value) || 0;
    let floorWidth = parseFloat(document.getElementById('floorWidth')?.value) || 0;
    let brickLength = parseFloat(document.getElementById('brickLength')?.value) || 0;
    let brickWidth = parseFloat(document.getElementById('brickWidth')?.value) || 0;
    
    const quantity = parseFloat(document.getElementById('quantity')?.value) || 1;
    const wastePercent = parseFloat(document.getElementById('wastePercent')?.value) || 0;
    const brickRate = parseFloat(document.getElementById('brickRate')?.value) || 0;

    // تبدیل واحد طول به متر
    const unit = document.getElementById('lengthUnit')?.value || 'm';
    
    if (unit === 'cm') {
        floorLength = floorLength / 100;
        floorWidth = floorWidth / 100;
        brickLength = brickLength / 100;
        brickWidth = brickWidth / 100;
    } else if (unit === 'ft') {
        floorLength = floorLength / 3.28084;
        floorWidth = floorWidth / 3.28084;
        brickLength = brickLength / 3.28084;
        brickWidth = brickWidth / 3.28084;
    }

    // اعتبارسنجی
    if (floorLength <= 0 || floorWidth <= 0) {
        showFloorBricksAlert(floorBricksLanguages[currentFloorBricksLanguage].error, 'error');
        return;
    }
    
    if (brickLength <= 0 || brickWidth <= 0) {
        showFloorBricksAlert(floorBricksLanguages[currentFloorBricksLanguage].error, 'error');
        return;
    }

    // محاسبه مساحت کف
    const floorArea = floorLength * floorWidth * quantity;
    
    // محاسبه مساحت یک خشت
    const brickArea = brickLength * brickWidth;
    
    // محاسبه تعداد خشت مورد نیاز (بدون ضایعات)
    const bricksNeeded = Math.ceil(floorArea / brickArea);
    
    // محاسبه تعداد خشت با احتساب ضایعات
    const bricksWithWaste = Math.ceil(bricksNeeded * (1 + wastePercent / 100));
    
    // محاسبه قیمت
    let bricksCost;
    if (currentFloorBricksCurrency === 'AFN') {
        bricksCost = floorArea * brickRate;
    } else {
        bricksCost = (floorArea * brickRate) / floorBricksExchangeRate;
    }

    // ذخیره نتایج
    floorBricksLastResults = {
        floorArea,
        brickArea,
        bricksNeeded,
        bricksWithWaste,
        bricksCost,
        wastePercent
    };

    console.log('نتایج خشت کف:', floorBricksLastResults);

    // به‌روزرسانی جدول اول
    updateFloorBricksResultsTables(floorBricksLastResults);
    
    // به‌روزرسانی جدول دوم (تبدیل واحدها)
    updateFloorBricksConversionTable(floorBricksLastResults);
    
    showFloorBricksAlert(floorBricksLanguages[currentFloorBricksLanguage].success, 'success');
}

// ========== به‌روزرسانی جدول اول ==========

function updateFloorBricksResultsTables(results) {
    if (!results) return;
    
    document.getElementById('area').textContent = results.floorArea.toFixed(2);
    document.getElementById('numberOfBricks').textContent = results.bricksWithWaste;
    document.getElementById('bricksCost').textContent = formatFloorBricksCurrency(results.bricksCost);
}

// ========== به‌روزرسانی جدول تبدیل واحدها ==========

function updateFloorBricksConversionTable(results) {
    if (!results) return;
    
    const areaInM2 = results.floorArea;
    const areaInFt2 = areaInM2 * 10.7639;
    const areaInYd2 = areaInM2 * 1.19599;
    
    document.getElementById('areaFt').textContent = areaInFt2.toFixed(2);
    document.getElementById('areaYd').textContent = areaInYd2.toFixed(2);
    document.getElementById('areaM').textContent = areaInM2.toFixed(2);
}

// ========== تبدیل واحدها ==========

let currentFloorBricksDisplayUnit = 'm2';

function convertFloorBricksUnits() {
    if (!floorBricksLastResults) {
        showFloorBricksAlert(floorBricksLanguages[currentFloorBricksLanguage].warning, 'warning');
        return;
    }
    
    const units = ['ft2', 'yd2', 'm2'];
    const nextIndex = (units.indexOf(currentFloorBricksDisplayUnit) + 1) % units.length;
    currentFloorBricksDisplayUnit = units[nextIndex];
    
    const conv = floorBricksAreaConversions[currentFloorBricksDisplayUnit];
    const unitName = conv.name[currentFloorBricksLanguage];
    const factor = conv.factor;
    
    // به‌روزرسانی نمایش واحد در جدول اول
    document.querySelectorAll('.area-unit').forEach(el => {
        el.textContent = unitName;
    });
    
    // به‌روزرسانی مقادیر در جدول اول
    document.getElementById('area').textContent = (floorBricksLastResults.floorArea * factor).toFixed(2);
    
    // به‌روزرسانی بج‌ها
    const badges = document.querySelectorAll('.unit-badge');
    badges.forEach(badge => {
        badge.textContent = unitName;
    });
    
    // به‌روزرسانی عنوان ستون‌ها در جدول دوم
    const unitFt = document.getElementById('unitFt');
    const unitYd = document.getElementById('unitYd');
    const unitM = document.getElementById('unitM');
    
    if (unitFt && unitYd && unitM) {
        unitFt.textContent = floorBricksAreaConversions['ft2'].name[currentFloorBricksLanguage];
        unitYd.textContent = floorBricksAreaConversions['yd2'].name[currentFloorBricksLanguage];
        unitM.textContent = floorBricksAreaConversions['m2'].name[currentFloorBricksLanguage];
    }
    
    showFloorBricksAlert(`${floorBricksLanguages[currentFloorBricksLanguage].clickToConvert}: ${unitName}`, 'info', 2000);
}

// ========== تاریخچه ==========

function showFloorBricksHistory() {
    const saved = JSON.parse(localStorage.getItem('floorBricksCalculations') || '[]');
    const modalBody = document.getElementById('floorBricksHistoryModalBody');
    const modalTitle = document.getElementById('historyModalTitle');
    
    if (!modalBody) return;
    
    if (modalTitle) {
        modalTitle.textContent = floorBricksLanguages[currentFloorBricksLanguage].history;
    }
    
    if (saved.length === 0) {
        modalBody.innerHTML = `<p class="text-center text-muted my-3">${floorBricksLanguages[currentFloorBricksLanguage].noHistory}</p>`;
    } else {
        let html = '';
        saved.slice().reverse().forEach((calc, index) => {
            const actualIndex = saved.length - 1 - index;
            const date = calc.date || new Date().toLocaleString();
            html += `
                <div class="history-item" onclick="loadFloorBricksHistoryItem(${actualIndex})">
                    <div>
                        <small class="text-muted">${date}</small>
                        <div><strong>${calc.results?.floorArea?.toFixed(2) || 0} m²</strong></div>
                        <div><small>${calc.results?.bricksWithWaste || 0} ${floorBricksLanguages[currentFloorBricksLanguage].bricks}</small></div>
                    </div>
                    <div class="text-left">
                        <span class="badge" style="background-color: #d4ac0d;">${calc.currency || 'AFN'}</span>
                        <div>${formatFloorBricksCurrency(calc.results?.bricksCost || 0)}</div>
                    </div>
                </div>
            `;
        });
        modalBody.innerHTML = html;
    }
    
    // نمایش مودال با Bootstrap
    try {
        const modal = new bootstrap.Modal(document.getElementById('floorBricksHistoryModal'));
        modal.show();
    } catch (e) {
        console.error('خطا در نمایش مودال:', e);
    }
}

function loadFloorBricksHistoryItem(index) {
    const saved = JSON.parse(localStorage.getItem('floorBricksCalculations') || '[]');
    const calc = saved[index];
    
    if (!calc || !calc.results) return;
    
    // بستن مودال
    try {
        const modal = bootstrap.Modal.getInstance(document.getElementById('floorBricksHistoryModal'));
        if (modal) modal.hide();
    } catch (e) {
        console.error('خطا در بستن مودال:', e);
    }
    
    // تنظیم واحد پول
    if (calc.currency === 'USD' && currentFloorBricksCurrency === 'AFN') {
        document.getElementById('floorBricksCurrencySelect').value = 'USD';
        changeFloorBricksCurrencyType('USD');
    } else if (calc.currency === 'AFN' && currentFloorBricksCurrency === 'USD') {
        document.getElementById('floorBricksCurrencySelect').value = 'AFN';
        changeFloorBricksCurrencyType('AFN');
    }
    
    floorBricksLastResults = calc.results;
    updateFloorBricksResultsTables(floorBricksLastResults);
    updateFloorBricksConversionTable(floorBricksLastResults);
    
    showFloorBricksAlert(floorBricksLanguages[currentFloorBricksLanguage].loaded, 'success');
}

function saveFloorBricksCalculation() {
    if (!floorBricksLastResults) {
        showFloorBricksAlert(floorBricksLanguages[currentFloorBricksLanguage].warning, 'warning');
        return;
    }
    
    const saved = JSON.parse(localStorage.getItem('floorBricksCalculations') || '[]');
    const calculation = {
        date: new Date().toLocaleString(currentFloorBricksLanguage === 'eng' ? 'en-US' : 'fa-IR'),
        results: { ...floorBricksLastResults },
        currency: currentFloorBricksCurrency
    };
    
    saved.push(calculation);
    
    // محدود کردن به 30 مورد آخر
    if (saved.length > 30) {
        saved.splice(0, saved.length - 30);
    }
    
    localStorage.setItem('floorBricksCalculations', JSON.stringify(saved));
    showFloorBricksAlert(floorBricksLanguages[currentFloorBricksLanguage].saved, 'success');
}

// ========== PDF ==========

function generateFloorBricksPDF() {
    if (!floorBricksLastResults) {
        showFloorBricksAlert(floorBricksLanguages[currentFloorBricksLanguage].warning, 'warning');
        return;
    }
    
    if (typeof html2pdf === 'undefined') {
        showFloorBricksAlert(floorBricksLanguages[currentFloorBricksLanguage].pdfError, 'error');
        return;
    }
    
    const element = document.getElementById('calculator-card');
    if (!element) return;
    
    const opt = {
        margin: [0.5, 0.5, 0.5, 0.5],
        filename: `floor_bricks_calculation_${new Date().getTime()}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, logging: false },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    };
    
    showFloorBricksAlert(floorBricksLanguages[currentFloorBricksLanguage].loading, 'info', 2000);
    
    try {
        html2pdf().set(opt).from(element).save();
    } catch (error) {
        console.error('خطا در ساخت PDF:', error);
        showFloorBricksAlert(floorBricksLanguages[currentFloorBricksLanguage].pdfError, 'error');
    }
}

// ========== اشتراک‌گذاری ==========

function shareFloorBricksResults() {
    if (!floorBricksLastResults) {
        showFloorBricksAlert(floorBricksLanguages[currentFloorBricksLanguage].warning, 'warning');
        return;
    }
    
    const trans = floorBricksLanguages[currentFloorBricksLanguage];
    
    const text = `
🧱 ${trans.appTitle}
📅 ${new Date().toLocaleString()}
==================
📏 ${trans.area}: ${floorBricksLastResults.floorArea.toFixed(2)} m²
🔢 ${trans.numberOfBricks}: ${floorBricksLastResults.bricksWithWaste} ${trans.bricks} (${floorBricksLastResults.wastePercent}% ${trans.wastePercent})
💰 ${trans.bricksCost}: ${formatFloorBricksCurrency(floorBricksLastResults.bricksCost)}
==================
📱 ${trans.appTitle}
    `;
    
    if (navigator.share) {
        navigator.share({
            title: trans.appTitle,
            text: text
        }).catch(() => copyFloorBricksToClipboard(text));
    } else {
        copyFloorBricksToClipboard(text);
    }
}

function copyFloorBricksToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            showFloorBricksAlert(floorBricksLanguages[currentFloorBricksLanguage].copied, 'success');
        }).catch(() => {
            fallbackFloorBricksCopy(text);
        });
    } else {
        fallbackFloorBricksCopy(text);
    }
}

function fallbackFloorBricksCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    
    try {
        document.execCommand('copy');
        showFloorBricksAlert(floorBricksLanguages[currentFloorBricksLanguage].copied, 'success');
    } catch (err) {
        prompt(floorBricksLanguages[currentFloorBricksLanguage].info, text);
    }
    
    document.body.removeChild(textarea);
}

// ========== مقداردهی اولیه ==========

document.addEventListener('DOMContentLoaded', function() {
    console.log('صفحه خشت کف کاملاً بارگذاری شد');
    
    // شروع تایمر
    updateFloorBricksTime();
    setInterval(updateFloorBricksTime, 1000);
    
    // تنظیم رویدادها
    setupFloorBricksEventListeners();
    
    // بارگذاری زبان ذخیره شده
    const savedLang = localStorage.getItem('preferredFloorBricksLanguage');
    if (savedLang && floorBricksLanguages[savedLang]) {
        document.getElementById('floorBricksLanguageSelect').value = savedLang;
        changeFloorBricksLanguage(savedLang);
    }
    
    // بارگذاری واحد پول ذخیره شده
    const savedCurrency = localStorage.getItem('preferredFloorBricksCurrency');
    if (savedCurrency) {
        document.getElementById('floorBricksCurrencySelect').value = savedCurrency;
        changeFloorBricksCurrencyType(savedCurrency);
    }
    
    // بارگذاری پریست نوع خشت
    loadBrickPreset();
    
    // محاسبۀ اولیه
    setTimeout(() => {
        calculateFloorBricks();
        
        // بارگذاری آخرین محاسبه
        try {
            const saved = JSON.parse(localStorage.getItem('floorBricksCalculations') || '[]');
            if (saved.length > 0) {
                const last = saved[saved.length - 1];
                if (last && last.currency && last.currency !== currentFloorBricksCurrency) {
                    document.getElementById('floorBricksCurrencySelect').value = last.currency;
                    changeFloorBricksCurrencyType(last.currency);
                }
            }
        } catch (e) {
            console.error('خطا در بارگذاری تاریخچه:', e);
        }
    }, 200);
});

function setupFloorBricksEventListeners() {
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
                calculateFloorBricks();
            }
        });
    });
    
    // ذخیره انتخاب واحد پول
    const currencySelect = document.getElementById('floorBricksCurrencySelect');
    if (currencySelect) {
        currencySelect.addEventListener('change', function() {
            localStorage.setItem('preferredFloorBricksCurrency', this.value);
        });
    }
    
    // تغییر پریست با انتخاب نوع خشت
    const brickTypeSelect = document.getElementById('brickType');
    if (brickTypeSelect) {
        brickTypeSelect.addEventListener('change', loadBrickPreset);
    }
}

// ========== توابع سراسری برای فراخوانی از HTML ==========
window.toggleFloorBricksDarkMode = toggleFloorBricksDarkMode;
window.updateFloorBricksExchangeRate = updateFloorBricksExchangeRate;
window.changeFloorBricksCurrencyType = changeFloorBricksCurrencyType;
window.changeFloorBricksLengthUnit = changeFloorBricksLengthUnit;
window.loadBrickPreset = loadBrickPreset;
window.calculateFloorBricks = calculateFloorBricks;
window.convertFloorBricksUnits = convertFloorBricksUnits;
window.showFloorBricksHistory = showFloorBricksHistory;
window.loadFloorBricksHistoryItem = loadFloorBricksHistoryItem;
window.saveFloorBricksCalculation = saveFloorBricksCalculation;
window.generateFloorBricksPDF = generateFloorBricksPDF;
window.shareFloorBricksResults = shareFloorBricksResults;
window.changeFloorBricksLanguage = changeFloorBricksLanguage;
