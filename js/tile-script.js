// ========== متغیرهای سراسری ==========
let currentTileCurrency = 'AFN';
let tileExchangeRate = 85;
let tileLastResults = null;

// پریست‌های سایز تایل (بر حسب متر)
const tileSizePresets = {
    '30x30': { length: 0.3, width: 0.3, name: '30×30 cm' },
    '40x40': { length: 0.4, width: 0.4, name: '40×40 cm' },
    '50x50': { length: 0.5, width: 0.5, name: '50×50 cm' },
    '60x60': { length: 0.6, width: 0.6, name: '60×60 cm' },
    '30x60': { length: 0.3, width: 0.6, name: '30×60 cm' },
    '20x100': { length: 0.2, width: 1.0, name: '20×100 cm' }
};

// نرخ‌های تبدیل واحد مساحت
const tileAreaConversions = {
    'm2': { factor: 1, name: { prs: 'm²', pus: 'm²', eng: 'm²' } },
    'cm2': { factor: 10000, name: { prs: 'cm²', pus: 'cm²', eng: 'cm²' } },
    'mm2': { factor: 1000000, name: { prs: 'mm²', pus: 'mm²', eng: 'mm²' } },
    'ft2': { factor: 10.7639, name: { prs: 'ft²', pus: 'ft²', eng: 'ft²' } }
};

// ========== توابع کمکی ==========

// نمایش زمان فعلی
function updateTileTime() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const ampm = hours >= 12 ? 
        (currentTileLanguage === 'eng' ? 'PM' : (currentTileLanguage === 'pus' ? 'غ.م' : 'ب.ظ')) : 
        (currentTileLanguage === 'eng' ? 'AM' : (currentTileLanguage === 'pus' ? 'غ.و' : 'ق.ظ'));
    const hour12 = hours % 12 || 12;
    const timeString = `${hour12}:${minutes.toString().padStart(2, '0')} ${ampm}`;
    const timeElement = document.getElementById('currentTime');
    if (timeElement) timeElement.textContent = timeString;
}

// نمایش هشدار
function showTileAlert(message, type = 'info', duration = 3000) {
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
function formatTileCurrency(amount) {
    if (amount === undefined || amount === null) return '-';
    if (currentTileCurrency === 'AFN') {
        return amount.toFixed(2) + ' ؋';
    } else {
        return '$' + amount.toFixed(2);
    }
}

// ========== توابع اصلی ==========

// تغییر نوع واحد پول
function changeTileCurrencyType(type) {
    currentTileCurrency = type;
    
    // به‌روزرسانی نمادها
    document.querySelectorAll('.currency-symbol, .currency-unit').forEach(el => {
        el.textContent = currentTileCurrency === 'AFN' ? '؋' : '$';
    });
    
    if (tileLastResults) {
        calculateTile();
    }
    
    // ذخیره در localStorage
    localStorage.setItem('preferredTileCurrency', type);
}

// حالت تاریک
function toggleTileDarkMode() {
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
function updateTileExchangeRate() {
    const rateInput = document.getElementById('exchangeRate');
    if (rateInput) {
        tileExchangeRate = parseFloat(rateInput.value) || 85;
        if (tileLastResults) {
            calculateTile();
        }
    }
}

// تغییر واحد طول
function changeTileLengthUnit() {
    const unit = document.getElementById('lengthUnit');
    if (!unit) return;
    
    const unitValue = unit.value;
    const unitElements = document.querySelectorAll('.unit-length');
    
    // تغییر متن واحد
    let unitText = 'm';
    if (unitValue === 'cm') unitText = 'cm';
    else if (unitValue === 'mm') unitText = 'mm';
    else if (unitValue === 'ft') unitText = 'ft';
    
    unitElements.forEach(el => el.textContent = unitText);
}

// ========== تابع اصلی محاسبه ==========

function calculateTile() {
    console.log('محاسبه تایل شروع شد...');
    
    // گرفتن مقادیر
    let floorLength = parseFloat(document.getElementById('floorLength')?.value) || 0;
    let floorWidth = parseFloat(document.getElementById('floorWidth')?.value) || 0;
    let tileLength = parseFloat(document.getElementById('tileLength')?.value) || 0;
    let tileWidth = parseFloat(document.getElementById('tileWidth')?.value) || 0;
    
    const quantity = parseFloat(document.getElementById('quantity')?.value) || 1;
    const wastePercent = parseFloat(document.getElementById('wastePercent')?.value) || 0;
    const tilerRate = parseFloat(document.getElementById('tilerRate')?.value) || 0;
    const tilesPerBox = parseFloat(document.getElementById('tilesPerBox')?.value) || 10;

    // تبدیل واحد طول به متر
    const unit = document.getElementById('lengthUnit')?.value || 'm';
    
    if (unit === 'cm') {
        floorLength = floorLength / 100;
        floorWidth = floorWidth / 100;
        tileLength = tileLength / 100;
        tileWidth = tileWidth / 100;
    } else if (unit === 'mm') {
        floorLength = floorLength / 1000;
        floorWidth = floorWidth / 1000;
        tileLength = tileLength / 1000;
        tileWidth = tileWidth / 1000;
    } else if (unit === 'ft') {
        floorLength = floorLength / 3.28084;
        floorWidth = floorWidth / 3.28084;
        tileLength = tileLength / 3.28084;
        tileWidth = tileWidth / 3.28084;
    }

    // اعتبارسنجی
    if (floorLength <= 0 || floorWidth <= 0) {
        showTileAlert(tileLanguages[currentTileLanguage].error, 'error');
        return;
    }
    
    if (tileLength <= 0 || tileWidth <= 0) {
        showTileAlert(tileLanguages[currentTileLanguage].error, 'error');
        return;
    }

    // محاسبه مساحت کف
    const floorArea = floorLength * floorWidth * quantity;
    
    // محاسبه مساحت تایل
    const tileArea = tileLength * tileWidth;
    
    // محاسبه تعداد تایل مورد نیاز
    const tilesNeeded = Math.ceil(floorArea / tileArea);
    
    // محاسبه تعداد تایل با احتساب ضایعات
    const tilesWithWaste = Math.ceil(tilesNeeded * (1 + wastePercent / 100));
    
    // محاسبه تعداد باکس‌ها
    const boxesNeeded = Math.ceil(tilesWithWaste / tilesPerBox);
    
    // محاسبه قیمت نصب
    let installationCost;
    if (currentTileCurrency === 'AFN') {
        installationCost = floorArea * tilerRate;
    } else {
        installationCost = (floorArea * tilerRate) / tileExchangeRate;
    }

    // ذخیره نتایج
    tileLastResults = {
        floorArea,
        tileArea,
        tilesNeeded,
        tilesWithWaste,
        boxesNeeded,
        installationCost,
        wastePercent,
        tilesPerBox
    };

    console.log('نتایج تایل:', tileLastResults);

    // به‌روزرسانی جدول
    updateTileResultsTables(tileLastResults);
    
    showTileAlert(tileLanguages[currentTileLanguage].success, 'success');
}

// ========== به‌روزرسانی جدول ==========

function updateTileResultsTables(results) {
    if (!results) return;
    
    document.getElementById('floorArea').textContent = results.floorArea.toFixed(2);
    document.getElementById('tileArea').textContent = results.tileArea.toFixed(4);
    document.getElementById('tilesNeeded').textContent = results.tilesNeeded;
    document.getElementById('tilesWithWaste').textContent = results.tilesWithWaste;
    document.getElementById('boxesNeeded').textContent = results.boxesNeeded;
    document.getElementById('installationCost').textContent = formatTileCurrency(results.installationCost);
}

// ========== تبدیل واحدها ==========

let currentTileAreaUnit = 'm2';

function convertTileUnits() {
    if (!tileLastResults) {
        showTileAlert(tileLanguages[currentTileLanguage].warning, 'warning');
        return;
    }
    
    const units = ['m2', 'cm2', 'mm2', 'ft2'];
    const nextIndex = (units.indexOf(currentTileAreaUnit) + 1) % units.length;
    currentTileAreaUnit = units[nextIndex];
    
    const conv = tileAreaConversions[currentTileAreaUnit];
    const unitName = conv.name[currentTileLanguage];
    const factor = conv.factor;
    
    // به‌روزرسانی نمایش واحد
    document.querySelectorAll('.area-unit').forEach(el => {
        el.textContent = unitName;
    });
    
    // به‌روزرسانی مقادیر
    document.getElementById('floorArea').textContent = (tileLastResults.floorArea * factor).toFixed(2);
    document.getElementById('tileArea').textContent = (tileLastResults.tileArea * factor).toFixed(2);
    
    // به‌روزرسانی بج‌ها
    const badges = document.querySelectorAll('.unit-badge');
    badges.forEach(badge => {
        badge.textContent = unitName;
    });
    
    showTileAlert(`${tileLanguages[currentTileLanguage].clickToConvert}: ${unitName}`, 'info', 2000);
}

// ========== تاریخچه ==========

function showTileHistory() {
    const saved = JSON.parse(localStorage.getItem('tileCalculations') || '[]');
    const modalBody = document.getElementById('tileHistoryModalBody');
    const modalTitle = document.getElementById('historyModalTitle');
    
    if (!modalBody) return;
    
    if (modalTitle) {
        modalTitle.textContent = tileLanguages[currentTileLanguage].history;
    }
    
    if (saved.length === 0) {
        modalBody.innerHTML = `<p class="text-center text-muted my-3">${tileLanguages[currentTileLanguage].noHistory}</p>`;
    } else {
        let html = '';
        saved.slice().reverse().forEach((calc, index) => {
            const actualIndex = saved.length - 1 - index;
            const date = calc.date || new Date().toLocaleString();
            html += `
                <div class="history-item" onclick="loadTileHistoryItem(${actualIndex})">
                    <div>
                        <small class="text-muted">${date}</small>
                        <div><strong>${calc.results?.floorArea?.toFixed(2) || 0} m²</strong></div>
                        <div><small>${calc.results?.tilesNeeded || 0} ${tileLanguages[currentTileLanguage].pieces}</small></div>
                    </div>
                    <div class="text-left">
                        <span class="badge" style="background-color: #e74c3c;">${calc.currency || 'AFN'}</span>
                        <div>${formatTileCurrency(calc.results?.installationCost || 0)}</div>
                    </div>
                </div>
            `;
        });
        modalBody.innerHTML = html;
    }
    
    // نمایش مودال با Bootstrap
    try {
        const modal = new bootstrap.Modal(document.getElementById('tileHistoryModal'));
        modal.show();
    } catch (e) {
        console.error('خطا در نمایش مودال:', e);
    }
}

function loadTileHistoryItem(index) {
    const saved = JSON.parse(localStorage.getItem('tileCalculations') || '[]');
    const calc = saved[index];
    
    if (!calc || !calc.results) return;
    
    // بستن مودال
    try {
        const modal = bootstrap.Modal.getInstance(document.getElementById('tileHistoryModal'));
        if (modal) modal.hide();
    } catch (e) {
        console.error('خطا در بستن مودال:', e);
    }
    
    // تنظیم واحد پول
    if (calc.currency === 'USD' && currentTileCurrency === 'AFN') {
        document.getElementById('tileCurrencySelect').value = 'USD';
        changeTileCurrencyType('USD');
    } else if (calc.currency === 'AFN' && currentTileCurrency === 'USD') {
        document.getElementById('tileCurrencySelect').value = 'AFN';
        changeTileCurrencyType('AFN');
    }
    
    tileLastResults = calc.results;
    updateTileResultsTables(tileLastResults);
    
    showTileAlert(tileLanguages[currentTileLanguage].loaded, 'success');
}

function saveTileCalculation() {
    if (!tileLastResults) {
        showTileAlert(tileLanguages[currentTileLanguage].warning, 'warning');
        return;
    }
    
    const saved = JSON.parse(localStorage.getItem('tileCalculations') || '[]');
    const calculation = {
        date: new Date().toLocaleString(currentTileLanguage === 'eng' ? 'en-US' : 'fa-IR'),
        results: { ...tileLastResults },
        currency: currentTileCurrency
    };
    
    saved.push(calculation);
    
    // محدود کردن به 30 مورد آخر
    if (saved.length > 30) {
        saved.splice(0, saved.length - 30);
    }
    
    localStorage.setItem('tileCalculations', JSON.stringify(saved));
    showTileAlert(tileLanguages[currentTileLanguage].saved, 'success');
}

// ========== PDF ==========

function generateTilePDF() {
    if (!tileLastResults) {
        showTileAlert(tileLanguages[currentTileLanguage].warning, 'warning');
        return;
    }
    
    if (typeof html2pdf === 'undefined') {
        showTileAlert(tileLanguages[currentTileLanguage].pdfError, 'error');
        return;
    }
    
    const element = document.getElementById('calculator-card');
    if (!element) return;
    
    const opt = {
        margin: [0.5, 0.5, 0.5, 0.5],
        filename: `tile_calculation_${new Date().getTime()}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, logging: false },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    };
    
    showTileAlert(tileLanguages[currentTileLanguage].loading, 'info', 2000);
    
    try {
        html2pdf().set(opt).from(element).save();
    } catch (error) {
        console.error('خطا در ساخت PDF:', error);
        showTileAlert(tileLanguages[currentTileLanguage].pdfError, 'error');
    }
}

// ========== اشتراک‌گذاری ==========

function shareTileResults() {
    if (!tileLastResults) {
        showTileAlert(tileLanguages[currentTileLanguage].warning, 'warning');
        return;
    }
    
    const trans = tileLanguages[currentTileLanguage];
    
    const text = `
🧱 ${trans.appTitle}
📅 ${new Date().toLocaleString()}
==================
📏 ${trans.floorArea}: ${tileLastResults.floorArea.toFixed(2)} m²
🧩 ${trans.tileArea}: ${tileLastResults.tileArea.toFixed(4)} m²
🔢 ${trans.tilesNeeded}: ${tileLastResults.tilesNeeded} ${trans.pieces}
🔄 ${trans.tilesWithWaste}: ${tileLastResults.tilesWithWaste} ${trans.pieces} (${tileLastResults.wastePercent}% ${trans.wastePercent})
📦 ${trans.boxesNeeded}: ${tileLastResults.boxesNeeded} ${trans.boxes}
💰 ${trans.installationCost}: ${formatTileCurrency(tileLastResults.installationCost)}
==================
📱 ${trans.appTitle}
    `;
    
    if (navigator.share) {
        navigator.share({
            title: trans.appTitle,
            text: text
        }).catch(() => copyTileToClipboard(text));
    } else {
        copyTileToClipboard(text);
    }
}

function copyTileToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            showTileAlert(tileLanguages[currentTileLanguage].copied, 'success');
        }).catch(() => {
            fallbackTileCopy(text);
        });
    } else {
        fallbackTileCopy(text);
    }
}

function fallbackTileCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    
    try {
        document.execCommand('copy');
        showTileAlert(tileLanguages[currentTileLanguage].copied, 'success');
    } catch (err) {
        prompt(tileLanguages[currentTileLanguage].info, text);
    }
    
    document.body.removeChild(textarea);
}

// ========== مقداردهی اولیه ==========

document.addEventListener('DOMContentLoaded', function() {
    console.log('صفحه تایل کاملاً بارگذاری شد');
    
    // شروع تایمر
    updateTileTime();
    setInterval(updateTileTime, 1000);
    
    // تنظیم رویدادها
    setupTileEventListeners();
    
    // بارگذاری زبان ذخیره شده
    const savedLang = localStorage.getItem('preferredTileLanguage');
    if (savedLang && tileLanguages[savedLang]) {
        document.getElementById('tileLanguageSelect').value = savedLang;
        changeTileLanguage(savedLang);
    }
    
    // بارگذاری واحد پول ذخیره شده
    const savedCurrency = localStorage.getItem('preferredTileCurrency');
    if (savedCurrency) {
        document.getElementById('tileCurrencySelect').value = savedCurrency;
        changeTileCurrencyType(savedCurrency);
    }
    
    // محاسبۀ اولیه
    setTimeout(() => {
        calculateTile();
        
        // بارگذاری آخرین محاسبه
        try {
            const saved = JSON.parse(localStorage.getItem('tileCalculations') || '[]');
            if (saved.length > 0) {
                const last = saved[saved.length - 1];
                if (last && last.currency && last.currency !== currentTileCurrency) {
                    document.getElementById('tileCurrencySelect').value = last.currency;
                    changeTileCurrencyType(last.currency);
                }
            }
        } catch (e) {
            console.error('خطا در بارگذاری تاریخچه:', e);
        }
    }, 200);
});

function setupTileEventListeners() {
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
                calculateTile();
            }
        });
    });
    
    // ذخیره انتخاب واحد پول
    const currencySelect = document.getElementById('tileCurrencySelect');
    if (currencySelect) {
        currencySelect.addEventListener('change', function() {
            localStorage.setItem('preferredTileCurrency', this.value);
        });
    }
}

// ========== توابع سراسری برای فراخوانی از HTML ==========
window.toggleTileDarkMode = toggleTileDarkMode;
window.updateTileExchangeRate = updateTileExchangeRate;
window.changeTileCurrencyType = changeTileCurrencyType;
window.changeTileLengthUnit = changeTileLengthUnit;
window.calculateTile = calculateTile;
window.convertTileUnits = convertTileUnits;
window.showTileHistory = showTileHistory;
window.loadTileHistoryItem = loadTileHistoryItem;
window.saveTileCalculation = saveTileCalculation;
window.generateTilePDF = generateTilePDF;
window.shareTileResults = shareTileResults;
window.changeTileLanguage = changeTileLanguage;