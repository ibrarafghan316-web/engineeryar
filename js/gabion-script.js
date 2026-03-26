// ========== متغیرهای سراسری ==========
let currentGabionCurrency = 'AFN';
let gabionExchangeRate = 85;
let gabionLastResults = null;
let currentGabionType = 'box';

// نرخ‌های تبدیل حجم
const gabionVolumeConversions = {
    'm3': { factor: 1, name: { prs: 'm³', pus: 'm³', eng: 'm³' } },
    'ft3': { factor: 35.315, name: { prs: 'ft³', pus: 'ft³', eng: 'ft³' } },
    'yd3': { factor: 1.308, name: { prs: 'yd³', pus: 'yd³', eng: 'yd³' } },
    'brass': { factor: 0.1, name: { prs: 'brass', pus: 'brass', eng: 'brass' } }
};

// ========== توابع کمکی ==========

// نمایش زمان فعلی
function updateGabionTime() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const ampm = hours >= 12 ? 
        (currentGabionLanguage === 'eng' ? 'PM' : (currentGabionLanguage === 'pus' ? 'غ.م' : 'ب.ظ')) : 
        (currentGabionLanguage === 'eng' ? 'AM' : (currentGabionLanguage === 'pus' ? 'غ.و' : 'ق.ظ'));
    const hour12 = hours % 12 || 12;
    const timeString = `${hour12}:${minutes.toString().padStart(2, '0')} ${ampm}`;
    const timeElement = document.getElementById('currentTime');
    if (timeElement) timeElement.textContent = timeString;
}

// نمایش هشدار
function showGabionAlert(message, type = 'info', duration = 3000) {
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
function formatGabionCurrency(amount) {
    if (amount === undefined || amount === null) return '-';
    if (currentGabionCurrency === 'AFN') {
        return amount.toFixed(2) + ' ؋';
    } else {
        return '$' + amount.toFixed(2);
    }
}

// ========== توابع اصلی ==========

// تغییر نوع واحد پول
function changeGabionCurrencyType(type) {
    currentGabionCurrency = type;
    
    // به‌روزرسانی نمادها
    document.querySelectorAll('.currency-symbol, .currency-unit').forEach(el => {
        el.textContent = currentGabionCurrency === 'AFN' ? '؋' : '$';
    });
    
    if (gabionLastResults) {
        calculateGabion();
    }
    
    // ذخیره در localStorage
    localStorage.setItem('preferredGabionCurrency', type);
}

// حالت تاریک
function toggleGabionDarkMode() {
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
function updateGabionExchangeRate() {
    const rateInput = document.getElementById('exchangeRate');
    if (rateInput) {
        gabionExchangeRate = parseFloat(rateInput.value) || 85;
        if (gabionLastResults) {
            calculateGabion();
        }
    }
}

// تغییر واحد طول
function changeGabionLengthUnit() {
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

// تغییر نوع گابیون
function changeGabionType() {
    const type = document.getElementById('gabionType').value;
    currentGabionType = type;
    
    // تغییر عنوان بر اساس نوع
    const wallDimensionsTitle = document.getElementById('wallDimensionsTitle');
    if (type === 'box') {
        wallDimensionsTitle.innerHTML = '<i class="fas fa-arrows-alt-h me-2"></i> ' + gabionLanguages[currentGabionLanguage].wallDimensions;
    } else if (type === 'mattress') {
        wallDimensionsTitle.innerHTML = '<i class="fas fa-arrows-alt-h me-2"></i> ' + gabionLanguages[currentGabionLanguage].mattressGabion + ' ' + gabionLanguages[currentGabionLanguage].dimensions;
    } else if (type === 'wall') {
        wallDimensionsTitle.innerHTML = '<i class="fas fa-arrows-alt-h me-2"></i> ' + gabionLanguages[currentGabionLanguage].gabionWall + ' ' + gabionLanguages[currentGabionLanguage].dimensions;
    }
}

// ========== تابع اصلی محاسبه ==========

function calculateGabion() {
    console.log('محاسبه دیوار گابیون شروع شد...');
    
    // گرفتن مقادیر دیوار
    let wallLength = parseFloat(document.getElementById('wallLength')?.value) || 0;
    let wallHeight = parseFloat(document.getElementById('wallHeight')?.value) || 0;
    let wallThickness = parseFloat(document.getElementById('wallThickness')?.value) || 0;
    let wallWidth = parseFloat(document.getElementById('wallWidth')?.value) || 0;
    
    // گرفتن مقادیر باکس
    let boxLength = parseFloat(document.getElementById('boxLength')?.value) || 0;
    let boxWidth = parseFloat(document.getElementById('boxWidth')?.value) || 0;
    let boxHeight = parseFloat(document.getElementById('boxHeight')?.value) || 0;
    
    const quantity = parseFloat(document.getElementById('quantity')?.value) || 1;
    
    const stoneRate = parseFloat(document.getElementById('stoneRate')?.value) || 0;
    const wireRate = parseFloat(document.getElementById('wireRate')?.value) || 0;

    // تبدیل واحد طول به متر
    const unit = document.getElementById('lengthUnit')?.value || 'm';
    
    if (unit === 'cm') {
        wallLength = wallLength / 100;
        wallHeight = wallHeight / 100;
        wallThickness = wallThickness / 100;
        wallWidth = wallWidth / 100;
        boxLength = boxLength / 100;
        boxWidth = boxWidth / 100;
        boxHeight = boxHeight / 100;
    } else if (unit === 'ft') {
        wallLength = wallLength / 3.28084;
        wallHeight = wallHeight / 3.28084;
        wallThickness = wallThickness / 3.28084;
        wallWidth = wallWidth / 3.28084;
        boxLength = boxLength / 3.28084;
        boxWidth = boxWidth / 3.28084;
        boxHeight = boxHeight / 3.28084;
    }

    // اعتبارسنجی
    if (wallLength <= 0 || wallHeight <= 0) {
        showGabionAlert(gabionLanguages[currentGabionLanguage].error, 'error');
        return;
    }
    
    if (boxLength <= 0 || boxWidth <= 0 || boxHeight <= 0) {
        showGabionAlert(gabionLanguages[currentGabionLanguage].error, 'error');
        return;
    }

    // محاسبه حجم دیوار گابیون
    // برای دیوار گابیون، معمولاً از ضخامت یا عرض استفاده می‌شود
    let wallVolume = 0;
    
    if (wallThickness > 0) {
        // اگر ضخامت وارد شده باشد
        wallVolume = wallLength * wallHeight * wallThickness * quantity;
    } else if (wallWidth > 0) {
        // اگر عرض وارد شده باشد
        wallVolume = wallLength * wallHeight * wallWidth * quantity;
    } else {
        // اگر هیچکدام وارد نشده باشد، از هر دو استفاده می‌کنیم
        wallVolume = wallLength * wallHeight * quantity;
    }

    // حجم یک باکس گابیون
    const boxVolume = boxLength * boxWidth * boxHeight;
    
    // محاسبه تعداد باکس‌ها
    const boxCount = Math.ceil(wallVolume / boxVolume);
    
    // محاسبه مساحت تار گابیون
    // برای هر باکس، مساحت سطوح = 2*(L*W + L*H + W*H)
    const boxSurfaceArea = 2 * (boxLength * boxWidth + boxLength * boxHeight + boxWidth * boxHeight);
    const totalWireArea = boxSurfaceArea * boxCount;
    
    // محاسبه قیمت‌ها
    let stoneCost, wireCost, totalCost;
    
    if (currentGabionCurrency === 'AFN') {
        stoneCost = wallVolume * stoneRate;
        wireCost = totalWireArea * wireRate;
    } else {
        stoneCost = (wallVolume * stoneRate) / gabionExchangeRate;
        wireCost = (totalWireArea * wireRate) / gabionExchangeRate;
    }
    
    totalCost = stoneCost + wireCost;

    // ذخیره نتایج
    gabionLastResults = {
        wallVolume,
        boxVolume,
        boxCount,
        totalWireArea,
        stoneCost,
        wireCost,
        totalCost
    };

    console.log('نتایج گابیون:', gabionLastResults);

    // به‌روزرسانی جداول
    updateGabionResultsTables(gabionLastResults);
    
    showGabionAlert(gabionLanguages[currentGabionLanguage].success, 'success');
}

// ========== به‌روزرسانی جداول ==========

function updateGabionResultsTables(results) {
    if (!results) return;
    
    document.getElementById('stoneVolume').textContent = results.wallVolume.toFixed(3);
    document.getElementById('wireArea').textContent = results.totalWireArea.toFixed(2);
    document.getElementById('boxCount').textContent = results.boxCount;
    document.getElementById('stoneCost').textContent = formatGabionCurrency(results.stoneCost);
    document.getElementById('wireCost').textContent = formatGabionCurrency(results.wireCost);
    document.getElementById('totalCost').textContent = formatGabionCurrency(results.totalCost);
}

// ========== تبدیل واحدها ==========

let currentGabionVolumeUnit = 'm3';

function convertGabionVolumeUnits() {
    if (!gabionLastResults) {
        showGabionAlert(gabionLanguages[currentGabionLanguage].warning, 'warning');
        return;
    }
    
    const units = ['m3', 'ft3', 'yd3', 'brass'];
    const nextIndex = (units.indexOf(currentGabionVolumeUnit) + 1) % units.length;
    currentGabionVolumeUnit = units[nextIndex];
    
    const conv = gabionVolumeConversions[currentGabionVolumeUnit];
    const unitName = conv.name[currentGabionLanguage];
    const factor = conv.factor;
    
    const message = `${gabionLanguages[currentGabionLanguage].clickToConvertVolume}:\n\n` +
        `${gabionLanguages[currentGabionLanguage].stoneVolume}: ${(gabionLastResults.wallVolume * factor).toFixed(3)} ${unitName}\n` +
        `حجم باکس: ${(gabionLastResults.boxVolume * factor).toFixed(3)} ${unitName}`;
    
    showGabionAlert(message, 'info', 5000);
}

// ========== تاریخچه ==========

function showGabionHistory() {
    const saved = JSON.parse(localStorage.getItem('gabionCalculations') || '[]');
    const modalBody = document.getElementById('gabionHistoryModalBody');
    const modalTitle = document.getElementById('historyModalTitle');
    
    if (!modalBody) return;
    
    if (modalTitle) {
        modalTitle.textContent = gabionLanguages[currentGabionLanguage].history;
    }
    
    if (saved.length === 0) {
        modalBody.innerHTML = `<p class="text-center text-muted my-3">${gabionLanguages[currentGabionLanguage].noHistory}</p>`;
    } else {
        let html = '';
        saved.slice().reverse().forEach((calc, index) => {
            const actualIndex = saved.length - 1 - index;
            const date = calc.date || new Date().toLocaleString();
            html += `
                <div class="history-item" onclick="loadGabionHistoryItem(${actualIndex})">
                    <div>
                        <small class="text-muted">${date}</small>
                        <div><strong>${calc.results?.boxCount || 0} ${gabionLanguages[currentGabionLanguage].boxes}</strong></div>
                        <div><small>${calc.results?.wallVolume?.toFixed(2) || 0} m³</small></div>
                    </div>
                    <div class="text-left">
                        <span class="badge" style="background-color: #6c757d;">${calc.currency || 'AFN'}</span>
                        <div>${formatGabionCurrency(calc.results?.totalCost || 0)}</div>
                    </div>
                </div>
            `;
        });
        modalBody.innerHTML = html;
    }
    
    // نمایش مودال با Bootstrap
    try {
        const modal = new bootstrap.Modal(document.getElementById('gabionHistoryModal'));
        modal.show();
    } catch (e) {
        console.error('خطا در نمایش مودال:', e);
    }
}

function loadGabionHistoryItem(index) {
    const saved = JSON.parse(localStorage.getItem('gabionCalculations') || '[]');
    const calc = saved[index];
    
    if (!calc || !calc.results) return;
    
    // بستن مودال
    try {
        const modal = bootstrap.Modal.getInstance(document.getElementById('gabionHistoryModal'));
        if (modal) modal.hide();
    } catch (e) {
        console.error('خطا در بستن مودال:', e);
    }
    
    // تنظیم واحد پول
    if (calc.currency === 'USD' && currentGabionCurrency === 'AFN') {
        document.getElementById('gabionCurrencySelect').value = 'USD';
        changeGabionCurrencyType('USD');
    } else if (calc.currency === 'AFN' && currentGabionCurrency === 'USD') {
        document.getElementById('gabionCurrencySelect').value = 'AFN';
        changeGabionCurrencyType('AFN');
    }
    
    gabionLastResults = calc.results;
    updateGabionResultsTables(gabionLastResults);
    
    showGabionAlert(gabionLanguages[currentGabionLanguage].loaded, 'success');
}

function saveGabionCalculation() {
    if (!gabionLastResults) {
        showGabionAlert(gabionLanguages[currentGabionLanguage].warning, 'warning');
        return;
    }
    
    const saved = JSON.parse(localStorage.getItem('gabionCalculations') || '[]');
    const calculation = {
        date: new Date().toLocaleString(currentGabionLanguage === 'eng' ? 'en-US' : 'fa-IR'),
        results: { ...gabionLastResults },
        currency: currentGabionCurrency
    };
    
    saved.push(calculation);
    
    // محدود کردن به 30 مورد آخر
    if (saved.length > 30) {
        saved.splice(0, saved.length - 30);
    }
    
    localStorage.setItem('gabionCalculations', JSON.stringify(saved));
    showGabionAlert(gabionLanguages[currentGabionLanguage].saved, 'success');
}

// ========== PDF ==========

function generateGabionPDF() {
    if (!gabionLastResults) {
        showGabionAlert(gabionLanguages[currentGabionLanguage].warning, 'warning');
        return;
    }
    
    if (typeof html2pdf === 'undefined') {
        showGabionAlert(gabionLanguages[currentGabionLanguage].pdfError, 'error');
        return;
    }
    
    const element = document.getElementById('calculator-card');
    if (!element) return;
    
    const opt = {
        margin: [0.5, 0.5, 0.5, 0.5],
        filename: `gabion_calculation_${new Date().getTime()}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, logging: false },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    };
    
    showGabionAlert(gabionLanguages[currentGabionLanguage].loading, 'info', 2000);
    
    try {
        html2pdf().set(opt).from(element).save();
    } catch (error) {
        console.error('خطا در ساخت PDF:', error);
        showGabionAlert(gabionLanguages[currentGabionLanguage].pdfError, 'error');
    }
}

// ========== اشتراک‌گذاری ==========

function shareGabionResults() {
    if (!gabionLastResults) {
        showGabionAlert(gabionLanguages[currentGabionLanguage].warning, 'warning');
        return;
    }
    
    const trans = gabionLanguages[currentGabionLanguage];
    
    const gabionTypeText = 
        currentGabionType === 'box' ? trans.boxGabion :
        currentGabionType === 'mattress' ? trans.mattressGabion :
        trans.gabionWall;
    
    const text = `
🏗️ ${trans.appTitle} (${gabionTypeText})
📅 ${new Date().toLocaleString()}
==================
🪨 ${trans.stoneVolume}: ${gabionLastResults.wallVolume.toFixed(3)} m³
📦 ${trans.boxCount}: ${gabionLastResults.boxCount} ${trans.boxes}
🔗 ${trans.wireArea}: ${gabionLastResults.totalWireArea.toFixed(2)} m²
==================
💰 ${trans.stoneCost}: ${formatGabionCurrency(gabionLastResults.stoneCost)}
💰 ${trans.wireCost}: ${formatGabionCurrency(gabionLastResults.wireCost)}
💵 ${trans.totalCost}: ${formatGabionCurrency(gabionLastResults.totalCost)}
==================
📱 ${trans.appTitle}
    `;
    
    if (navigator.share) {
        navigator.share({
            title: trans.appTitle,
            text: text
        }).catch(() => copyGabionToClipboard(text));
    } else {
        copyGabionToClipboard(text);
    }
}

function copyGabionToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            showGabionAlert(gabionLanguages[currentGabionLanguage].copied, 'success');
        }).catch(() => {
            fallbackGabionCopy(text);
        });
    } else {
        fallbackGabionCopy(text);
    }
}

function fallbackGabionCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    
    try {
        document.execCommand('copy');
        showGabionAlert(gabionLanguages[currentGabionLanguage].copied, 'success');
    } catch (err) {
        prompt(gabionLanguages[currentGabionLanguage].info, text);
    }
    
    document.body.removeChild(textarea);
}

// ========== مقداردهی اولیه ==========

document.addEventListener('DOMContentLoaded', function() {
    console.log('صفحه گابیون کاملاً بارگذاری شد');
    
    // شروع تایمر
    updateGabionTime();
    setInterval(updateGabionTime, 1000);
    
    // تنظیم رویدادها
    setupGabionEventListeners();
    
    // بارگذاری زبان ذخیره شده
    const savedLang = localStorage.getItem('preferredGabionLanguage');
    if (savedLang && gabionLanguages[savedLang]) {
        document.getElementById('gabionLanguageSelect').value = savedLang;
        changeGabionLanguage(savedLang);
    }
    
    // بارگذاری واحد پول ذخیره شده
    const savedCurrency = localStorage.getItem('preferredGabionCurrency');
    if (savedCurrency) {
        document.getElementById('gabionCurrencySelect').value = savedCurrency;
        changeGabionCurrencyType(savedCurrency);
    }
    
    // محاسبۀ اولیه
    setTimeout(() => {
        calculateGabion();
        
        // بارگذاری آخرین محاسبه
        try {
            const saved = JSON.parse(localStorage.getItem('gabionCalculations') || '[]');
            if (saved.length > 0) {
                const last = saved[saved.length - 1];
                if (last && last.currency && last.currency !== currentGabionCurrency) {
                    document.getElementById('gabionCurrencySelect').value = last.currency;
                    changeGabionCurrencyType(last.currency);
                }
            }
        } catch (e) {
            console.error('خطا در بارگذاری تاریخچه:', e);
        }
    }, 200);
});

function setupGabionEventListeners() {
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
                calculateGabion();
            }
        });
    });
    
    // ذخیره انتخاب واحد پول
    const currencySelect = document.getElementById('gabionCurrencySelect');
    if (currencySelect) {
        currencySelect.addEventListener('change', function() {
            localStorage.setItem('preferredGabionCurrency', this.value);
        });
    }
}

// ========== توابع سراسری برای فراخوانی از HTML ==========
window.toggleGabionDarkMode = toggleGabionDarkMode;
window.updateGabionExchangeRate = updateGabionExchangeRate;
window.changeGabionCurrencyType = changeGabionCurrencyType;
window.changeGabionLengthUnit = changeGabionLengthUnit;
window.changeGabionType = changeGabionType;
window.calculateGabion = calculateGabion;
window.convertGabionVolumeUnits = convertGabionVolumeUnits;
window.showGabionHistory = showGabionHistory;
window.loadGabionHistoryItem = loadGabionHistoryItem;
window.saveGabionCalculation = saveGabionCalculation;
window.generateGabionPDF = generateGabionPDF;
window.shareGabionResults = shareGabionResults;
window.changeGabionLanguage = changeGabionLanguage;