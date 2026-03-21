// ========== متغیرهای سراسری ==========
let currentCurrency = 'AFN';
let exchangeRate = 85;
let chart = null;
let lastResults = null;

// پریست‌های خشت
const brickPresets = {
    standard: { length: 0.22, width: 0.11, height: 0.07, name: { prs: 'خشت معمولی', pus: 'عام خښته', eng: 'Standard Brick' } },
    perforated: { length: 0.24, width: 0.12, height: 0.08, name: { prs: 'خشت سوراخدار', pus: 'سوری لرونکې خښته', eng: 'Perforated Brick' } },
    fire: { length: 0.23, width: 0.11, height: 0.06, name: { prs: 'خشت نسوز', pus: 'د اور ضد خښته', eng: 'Fire Brick' } },
    block: { length: 0.40, width: 0.20, height: 0.20, name: { prs: 'بلوک سیمنتی', pus: 'سیمنټي بلاک', eng: 'Cement Block' } }
};

// نرخ‌های تبدیل واحد
const unitConversions = {
    'ft3': { factor: 35.315, name: { prs: 'فوت³', pus: 'فوټ³', eng: 'ft³' } },
    'yd3': { factor: 1.308, name: { prs: 'گز³', pus: 'گز³', eng: 'yd³' } },
    'brass': { factor: 0.1, name: { prs: 'براس', pus: 'براس', eng: 'brass' } }
};

// ========== توابع کمکی ==========

// نمایش زمان فعلی
function updateTime() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const ampm = hours >= 12 ? 
        (currentLanguage === 'eng' ? 'PM' : (currentLanguage === 'pus' ? 'غ.م' : 'ب.ظ')) : 
        (currentLanguage === 'eng' ? 'AM' : (currentLanguage === 'pus' ? 'غ.و' : 'ق.ظ'));
    const hour12 = hours % 12 || 12;
    const timeString = `${hour12}:${minutes.toString().padStart(2, '0')} ${ampm}`;
    const timeElement = document.getElementById('currentTime');
    if (timeElement) timeElement.textContent = timeString;
}

// نمایش هشدار
function showAlert(message, type = 'info', duration = 3000) {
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
function formatCurrency(amount) {
    if (amount === undefined || amount === null) return '-';
    if (currentCurrency === 'AFN') {
        return amount.toFixed(2) + ' ؋';
    } else {
        return '$' + amount.toFixed(2);
    }
}

// ========== توابع اصلی ==========

// تغییر نوع واحد پول (از منوی بالا)
function changeCurrencyType(type) {
    currentCurrency = type;
    
    // به‌روزرسانی نمادها
    document.querySelectorAll('.currency-symbol, .currency-unit').forEach(el => {
        el.textContent = currentCurrency === 'AFN' ? '؋' : '$';
    });
    
    if (lastResults) {
        calculateBricks();
    }
}

// حالت تاریک
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const icon = document.querySelector('#darkModeToggle i');
    if (icon) {
        if (document.body.classList.contains('dark-mode')) {
            icon.className = 'fas fa-sun';
        } else {
            icon.className = 'fas fa-moon';
        }
    }
    
    // به‌روزرسانی نمودار
    if (chart) {
        const textColor = document.body.classList.contains('dark-mode') ? '#fff' : '#333';
        chart.options.plugins.legend.labels.color = textColor;
        chart.options.plugins.title.color = textColor;
        chart.update();
    }
}

// تغییر نرخ ارز
function updateExchangeRate() {
    const rateInput = document.getElementById('exchangeRate');
    if (rateInput) {
        exchangeRate = parseFloat(rateInput.value) || 85;
        if (lastResults) {
            calculateBricks();
        }
    }
}

// تغییر واحد طول
function changeLengthUnit() {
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

// بارگذاری پریست خشت
function loadBrickPreset() {
    const type = document.getElementById('brickType');
    if (!type) return;
    
    const preset = brickPresets[type.value];
    if (!preset) return;
    
    const lengthInput = document.getElementById('brickLength');
    const widthInput = document.getElementById('brickWidth');
    const heightInput = document.getElementById('brickHeight');
    
    if (lengthInput) lengthInput.value = preset.length;
    if (widthInput) widthInput.value = preset.width;
    if (heightInput) heightInput.value = preset.height;
    
    showAlert(languages[currentLanguage].success, 'success');
}

// ========== تابع اصلی محاسبه ==========

function calculateBricks() {
    console.log('محاسبه شروع شد...');
    
    // گرفتن مقادیر
    const wallLength = parseFloat(document.getElementById('wallLength')?.value) || 0;
    const wallHeight = parseFloat(document.getElementById('wallHeight')?.value) || 0;
    const wallThickness = parseFloat(document.getElementById('wallThickness')?.value) || 0;
    
    let brickLength = parseFloat(document.getElementById('brickLength')?.value) || 0;
    let brickWidth = parseFloat(document.getElementById('brickWidth')?.value) || 0;
    let brickHeight = parseFloat(document.getElementById('brickHeight')?.value) || 0;
    
    const cementRatio = parseFloat(document.getElementById('cementRatio')?.value) || 0;
    const sandRatio = parseFloat(document.getElementById('sandRatio')?.value) || 0;
    const mortarThickMm = parseFloat(document.getElementById('mortarThick')?.value) || 0;
    const quantity = parseFloat(document.getElementById('quantity')?.value) || 1;
    const dryVolumeFactor = parseFloat(document.getElementById('dryVolume')?.value) || 1.27;
    const cementBagWeight = parseFloat(document.getElementById('cementBagWeight')?.value) || 50;
    const wastePercent = parseFloat(document.getElementById('wastePercent')?.value) || 0;
    
    const cementBagRate = parseFloat(document.getElementById('cementBagRate')?.value) || 0;
    const sandRate = parseFloat(document.getElementById('sandRate')?.value) || 0;
    const brickRate = parseFloat(document.getElementById('brickRate')?.value) || 0;
    const subtractArea = parseFloat(document.getElementById('subtractArea')?.value) || 0;

    // تبدیل واحد طول به متر
    const unit = document.getElementById('lengthUnit')?.value || 'm';
    let convertedWallLength = wallLength;
    let convertedWallHeight = wallHeight;
    let convertedWallThickness = wallThickness;
    let convertedBrickLength = brickLength;
    let convertedBrickWidth = brickWidth;
    let convertedBrickHeight = brickHeight;
    
    if (unit === 'cm') {
        convertedWallLength = wallLength / 100;
        convertedWallHeight = wallHeight / 100;
        convertedWallThickness = wallThickness / 100;
        convertedBrickLength = brickLength / 100;
        convertedBrickWidth = brickWidth / 100;
        convertedBrickHeight = brickHeight / 100;
    } else if (unit === 'ft') {
        convertedWallLength = wallLength / 3.28084;
        convertedWallHeight = wallHeight / 3.28084;
        convertedWallThickness = wallThickness / 3.28084;
        convertedBrickLength = brickLength / 3.28084;
        convertedBrickWidth = brickWidth / 3.28084;
        convertedBrickHeight = brickHeight / 3.28084;
    }

    // اعتبارسنجی
    if (convertedWallLength <= 0 || convertedWallHeight <= 0 || convertedWallThickness <= 0) {
        showAlert(languages[currentLanguage].error, 'error');
        return;
    }
    
    if (convertedBrickLength <= 0 || convertedBrickWidth <= 0 || convertedBrickHeight <= 0) {
        showAlert(languages[currentLanguage].error, 'error');
        return;
    }

    // تبدیل ضخامت ملات به متر
    const mortarThick = mortarThickMm / 1000;

    // حجم دیوار
    let wallVolume = convertedWallLength * convertedWallHeight * convertedWallThickness * quantity;
    
    if (subtractArea > 0) {
        const subtractVolume = subtractArea * convertedWallThickness;
        wallVolume = Math.max(0, wallVolume - subtractVolume);
    }

    // حجم خشت با ملات
    const brickVolumeWithMortar = (convertedBrickLength + mortarThick) * 
                                   (convertedBrickWidth + mortarThick) * 
                                   (convertedBrickHeight + mortarThick);
    
    // تعداد خشت با احتساب ضایعات
    let numBricks = 0;
    if (brickVolumeWithMortar > 0) {
        numBricks = Math.ceil(wallVolume / brickVolumeWithMortar);
        numBricks = Math.ceil(numBricks * (1 + wastePercent / 100));
    }

    // حجم ملات
    const brickVolumeWithoutMortar = convertedBrickLength * convertedBrickWidth * convertedBrickHeight;
    const totalBrickVolume = numBricks * brickVolumeWithoutMortar;
    const wetMortarVolume = Math.max(0, wallVolume - totalBrickVolume);
    const dryMortarVolume = wetMortarVolume * dryVolumeFactor;

    // سیمنت و ریگ
    const totalRatio = cementRatio + sandRatio;
    let cementVolume = 0, sandVolume = 0;
    if (totalRatio > 0) {
        cementVolume = (cementRatio / totalRatio) * dryMortarVolume;
        sandVolume = (sandRatio / totalRatio) * dryMortarVolume;
    }

    // بوری‌های سیمنت
    const cementDensity = 1440;
    const cementWeight = cementVolume * cementDensity;
    const cementBags = cementWeight / cementBagWeight;

    // وزن دیوار (تقریبی)
    const brickDensity = 1800;
    const wallWeight = ((totalBrickVolume * brickDensity + wetMortarVolume * 2300) / 1000);

    // قیمت‌ها
    let bricksCost, cementCost, sandCost, totalCost;
    
    if (currentCurrency === 'AFN') {
        bricksCost = numBricks * brickRate;
        cementCost = cementBags * cementBagRate;
        sandCost = sandVolume * sandRate;
    } else {
        bricksCost = (numBricks * brickRate) / exchangeRate;
        cementCost = (cementBags * cementBagRate) / exchangeRate;
        sandCost = (sandVolume * sandRate) / exchangeRate;
    }
    
    totalCost = bricksCost + cementCost + sandCost;

    // ذخیره نتایج
    lastResults = {
        wallVolume,
        dryMortarVolume,
        cementVolume,
        sandVolume,
        numBricks,
        bricksCost,
        cementBags,
        cementCost,
        sandCost,
        totalCost,
        wallWeight
    };

    console.log('نتایج:', lastResults);

    // به‌روزرسانی جدول
    updateResultsTable(lastResults);
    
    // به‌روزرسانی نمودار
    setTimeout(() => updateChart(bricksCost, cementCost, sandCost), 100);
    
    showAlert(languages[currentLanguage].success, 'success');
}

// ========== به‌روزرسانی جدول ==========

function updateResultsTable(results) {
    if (!results) return;
    
    const wallVolumeEl = document.getElementById('wallVolume');
    const dryMortarEl = document.getElementById('dryMortar');
    const cementEl = document.getElementById('cement');
    const sandEl = document.getElementById('sand');
    const numBricksEl = document.getElementById('numBricks');
    const wallWeightEl = document.getElementById('wallWeight');
    const bricksCostEl = document.getElementById('bricksCost');
    const cementBagsEl = document.getElementById('cementBags');
    const cementCostEl = document.getElementById('cementCost');
    const sandCostEl = document.getElementById('sandCost');
    const totalCostEl = document.getElementById('totalCost');
    
    if (wallVolumeEl) wallVolumeEl.textContent = results.wallVolume.toFixed(3);
    if (dryMortarEl) dryMortarEl.textContent = results.dryMortarVolume.toFixed(3);
    if (cementEl) cementEl.textContent = results.cementVolume.toFixed(3);
    if (sandEl) sandEl.textContent = results.sandVolume.toFixed(3);
    if (numBricksEl) numBricksEl.textContent = results.numBricks.toLocaleString();
    if (wallWeightEl) wallWeightEl.textContent = results.wallWeight.toFixed(2);
    
    if (bricksCostEl) bricksCostEl.textContent = formatCurrency(results.bricksCost);
    if (cementBagsEl) cementBagsEl.textContent = results.cementBags.toFixed(1);
    if (cementCostEl) cementCostEl.textContent = formatCurrency(results.cementCost);
    if (sandCostEl) sandCostEl.textContent = formatCurrency(results.sandCost);
    if (totalCostEl) totalCostEl.textContent = formatCurrency(results.totalCost);
}

// ========== نمودار ==========

function updateChart(bricksCost, cementCost, sandCost) {
    const canvas = document.getElementById('costChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    if (chart) {
        chart.destroy();
    }
    
    // اگر همه صفر باشند
    let bCost = bricksCost, cCost = cementCost, sCost = sandCost;
    if (bricksCost === 0 && cementCost === 0 && sandCost === 0) {
        bCost = 1;
        cCost = 1;
        sCost = 1;
    }
    
    const trans = languages[currentLanguage];
    
    chart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: [trans.brick, trans.cement, trans.sand],
            datasets: [{
                data: [bCost, cCost, sCost],
                backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56'],
                hoverBackgroundColor: ['#FF84A0', '#5AB0FF', '#FFD97A']
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: document.body.classList.contains('dark-mode') ? '#fff' : '#333',
                        font: {
                            size: 12
                        }
                    }
                },
                title: {
                    display: true,
                    text: trans.chartTitle,
                    color: document.body.classList.contains('dark-mode') ? '#fff' : '#333',
                    font: {
                        size: 14,
                        weight: 'bold'
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = context.raw || 0;
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((value / total) * 100).toFixed(1);
                            return `${label}: ${formatCurrency(value)} (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
}

// ========== تبدیل واحدها ==========

function convertUnits(unit) {
    if (!lastResults) {
        showAlert(languages[currentLanguage].warning, 'warning');
        return;
    }
    
    const conv = unitConversions[unit];
    if (!conv) return;
    
    const unitName = conv.name[currentLanguage];
    const factor = conv.factor;
    
    const message = `${languages[currentLanguage].clickToConvert}:\n\n` +
        `${languages[currentLanguage].wallVolume}: ${(lastResults.wallVolume * factor).toFixed(3)} ${unitName}\n` +
        `${languages[currentLanguage].dryMortar}: ${(lastResults.dryMortarVolume * factor).toFixed(3)} ${unitName}\n` +
        `${languages[currentLanguage].cement_volume}: ${(lastResults.cementVolume * factor).toFixed(3)} ${unitName}\n` +
        `${languages[currentLanguage].sand_volume}: ${(lastResults.sandVolume * factor).toFixed(3)} ${unitName}`;
    
    showAlert(message, 'info', 5000);
}

// ========== تاریخچه ==========

function showHistory() {
    const saved = JSON.parse(localStorage.getItem('brickCalculations') || '[]');
    const modalBody = document.getElementById('historyModalBody');
    const modalTitle = document.getElementById('historyModalTitle');
    
    if (!modalBody) return;
    
    if (modalTitle) {
        modalTitle.textContent = languages[currentLanguage].history;
    }
    
    if (saved.length === 0) {
        modalBody.innerHTML = `<p class="text-center text-muted my-3">${languages[currentLanguage].noHistory}</p>`;
    } else {
        let html = '';
        saved.slice().reverse().forEach((calc, index) => {
            const actualIndex = saved.length - 1 - index;
            const date = calc.date || new Date().toLocaleString();
            html += `
                <div class="history-item" onclick="loadHistoryItem(${actualIndex})">
                    <div>
                        <small class="text-muted">${date}</small>
                        <div><strong>${calc.results?.numBricks?.toLocaleString() || 0} ${languages[currentLanguage].bricks}</strong></div>
                    </div>
                    <div class="text-left">
                        <span class="badge bg-primary">${calc.currency || 'AFN'}</span>
                        <div>${formatCurrency(calc.results?.totalCost || 0)}</div>
                    </div>
                </div>
            `;
        });
        modalBody.innerHTML = html;
    }
    
    // نمایش مودال با Bootstrap
    try {
        const modal = new bootstrap.Modal(document.getElementById('historyModal'));
        modal.show();
    } catch (e) {
        console.error('خطا در نمایش مودال:', e);
    }
}

function loadHistoryItem(index) {
    const saved = JSON.parse(localStorage.getItem('brickCalculations') || '[]');
    const calc = saved[index];
    
    if (!calc || !calc.results) return;
    
    // بستن مودال
    try {
        const modal = bootstrap.Modal.getInstance(document.getElementById('historyModal'));
        if (modal) modal.hide();
    } catch (e) {
        console.error('خطا در بستن مودال:', e);
    }
    
    // تنظیم واحد پول
    if (calc.currency === 'USD' && currentCurrency === 'AFN') {
        document.getElementById('currencySelect').value = 'USD';
        changeCurrencyType('USD');
    } else if (calc.currency === 'AFN' && currentCurrency === 'USD') {
        document.getElementById('currencySelect').value = 'AFN';
        changeCurrencyType('AFN');
    }
    
    lastResults = calc.results;
    updateResultsTable(lastResults);
    updateChart(lastResults.bricksCost, lastResults.cementCost, lastResults.sandCost);
    
    showAlert(languages[currentLanguage].loaded, 'success');
}

function saveCalculation() {
    if (!lastResults) {
        showAlert(languages[currentLanguage].warning, 'warning');
        return;
    }
    
    const saved = JSON.parse(localStorage.getItem('brickCalculations') || '[]');
    const calculation = {
        date: new Date().toLocaleString(currentLanguage === 'eng' ? 'en-US' : 'fa-IR'),
        results: { ...lastResults },
        currency: currentCurrency
    };
    
    saved.push(calculation);
    
    // محدود کردن به 30 مورد آخر
    if (saved.length > 30) {
        saved.splice(0, saved.length - 30);
    }
    
    localStorage.setItem('brickCalculations', JSON.stringify(saved));
    showAlert(languages[currentLanguage].saved, 'success');
}

// ========== PDF ==========

function generatePDF() {
    if (!lastResults) {
        showAlert(languages[currentLanguage].warning, 'warning');
        return;
    }
    
    if (typeof html2pdf === 'undefined') {
        showAlert(languages[currentLanguage].pdfError, 'error');
        return;
    }
    
    const element = document.getElementById('calculator-card');
    if (!element) return;
    
    const opt = {
        margin: [0.5, 0.5, 0.5, 0.5],
        filename: `brick_calculation_${new Date().getTime()}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, logging: false },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    };
    
    showAlert(languages[currentLanguage].loading, 'info', 2000);
    
    try {
        html2pdf().set(opt).from(element).save();
    } catch (error) {
        console.error('خطا در ساخت PDF:', error);
        showAlert(languages[currentLanguage].pdfError, 'error');
    }
}

// ========== اشتراک‌گذاری ==========

function shareResults() {
    if (!lastResults) {
        showAlert(languages[currentLanguage].warning, 'warning');
        return;
    }
    
    const trans = languages[currentLanguage];
    
    const text = `
🏗️ ${trans.appTitle}
📅 ${new Date().toLocaleString()}
==================
📐 ${trans.wallVolume}: ${lastResults.wallVolume.toFixed(3)} m³
🧱 ${trans.numberOfBricks}: ${lastResults.numBricks.toLocaleString()} ${trans.bricks}
🏭 ${trans.cementBags}: ${lastResults.cementBags.toFixed(1)} ${trans.bags}
🪨 ${trans.sand_volume}: ${lastResults.sandVolume.toFixed(3)} m³
⚖️ ${trans.wallWeight}: ${lastResults.wallWeight.toFixed(2)} ${trans.ton}
==================
💰 ${trans.bricksCost}: ${formatCurrency(lastResults.bricksCost)}
💰 ${trans.cementCost}: ${formatCurrency(lastResults.cementCost)}
💰 ${trans.sandCost}: ${formatCurrency(lastResults.sandCost)}
💵 ${trans.totalCost}: ${formatCurrency(lastResults.totalCost)}
==================
📱 ${trans.appTitle}
    `;
    
    if (navigator.share) {
        navigator.share({
            title: trans.appTitle,
            text: text
        }).catch(() => copyToClipboard(text));
    } else {
        copyToClipboard(text);
    }
}

function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            showAlert(languages[currentLanguage].copied, 'success');
        }).catch(() => {
            fallbackCopy(text);
        });
    } else {
        fallbackCopy(text);
    }
}

function fallbackCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    
    try {
        document.execCommand('copy');
        showAlert(languages[currentLanguage].copied, 'success');
    } catch (err) {
        prompt(languages[currentLanguage].info, text);
    }
    
    document.body.removeChild(textarea);
}

// ========== مقداردهی اولیه ==========

document.addEventListener('DOMContentLoaded', function() {
    console.log('صفحه کاملاً بارگذاری شد');
    
    // شروع تایمر
    updateTime();
    setInterval(updateTime, 1000);
    
    // تنظیم رویدادها
    setupEventListeners();
    
    // بارگذاری زبان ذخیره شده
    const savedLang = localStorage.getItem('preferredLanguage');
    if (savedLang && languages[savedLang]) {
        document.getElementById('languageSelect').value = savedLang;
        changeLanguage(savedLang);
    }
    
    // بارگذاری واحد پول ذخیره شده
    const savedCurrency = localStorage.getItem('preferredCurrency');
    if (savedCurrency) {
        document.getElementById('currencySelect').value = savedCurrency;
        changeCurrencyType(savedCurrency);
    }
    
    // محاسبۀ اولیه
    setTimeout(() => {
        calculateBricks();
        
        // بارگذاری آخرین محاسبه
        try {
            const saved = JSON.parse(localStorage.getItem('brickCalculations') || '[]');
            if (saved.length > 0) {
                const last = saved[saved.length - 1];
                if (last && last.currency && last.currency !== currentCurrency) {
                    document.getElementById('currencySelect').value = last.currency;
                    changeCurrencyType(last.currency);
                }
            }
        } catch (e) {
            console.error('خطا در بارگذاری تاریخچه:', e);
        }
    }, 200);
});

function setupEventListeners() {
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
                calculateBricks();
            }
        });
    });
    
    // ذخیره انتخاب واحد پول
    const currencySelect = document.getElementById('currencySelect');
    if (currencySelect) {
        currencySelect.addEventListener('change', function() {
            localStorage.setItem('preferredCurrency', this.value);
        });
    }
}

// ========== توابع سراسری برای فراخوانی از HTML ==========
window.toggleDarkMode = toggleDarkMode;
window.updateExchangeRate = updateExchangeRate;
window.changeCurrencyType = changeCurrencyType;
window.changeLengthUnit = changeLengthUnit;
window.loadBrickPreset = loadBrickPreset;
window.calculateBricks = calculateBricks;
window.convertUnits = convertUnits;
window.showHistory = showHistory;
window.loadHistoryItem = loadHistoryItem;
window.saveCalculation = saveCalculation;
window.generatePDF = generatePDF;
window.shareResults = shareResults;
window.changeLanguage = changeLanguage;