// ========== متغیرهای سراسری ==========
let currentBlocksCurrency = 'AFN';
let blocksExchangeRate = 85;
let blocksChart = null;
let blocksLastResults = null;

// پریست‌های بلاک
const blockPresets = {
    standard: { length: 0.40, width: 0.20, height: 0.20, name: { prs: 'بلاک معمولی', pus: 'عام بلاک', eng: 'Standard Block' } },
    hollow: { length: 0.40, width: 0.20, height: 0.20, name: { prs: 'بلاک توخالی', pus: 'خالي بلاک', eng: 'Hollow Block' } },
    solid: { length: 0.40, width: 0.20, height: 0.20, name: { prs: 'بلاک توپر', pus: 'ډک بلاک', eng: 'Solid Block' } },
    lightweight: { length: 0.60, width: 0.20, height: 0.25, name: { prs: 'بلاک سبک', pus: 'سپک بلاک', eng: 'Lightweight Block' } }
};

// نرخ‌های تبدیل واحد
const blocksUnitConversions = {
    'ft3': { factor: 35.315, name: { prs: 'فوت³', pus: 'فوټ³', eng: 'ft³' } },
    'yd3': { factor: 1.308, name: { prs: 'گز³', pus: 'گز³', eng: 'yd³' } },
    'brass': { factor: 0.1, name: { prs: 'براس', pus: 'براس', eng: 'brass' } }
};

// ========== توابع کمکی ==========

// نمایش زمان فعلی
function updateBlocksTime() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const ampm = hours >= 12 ? 
        (currentBlocksLanguage === 'eng' ? 'PM' : (currentBlocksLanguage === 'pus' ? 'غ.م' : 'ب.ظ')) : 
        (currentBlocksLanguage === 'eng' ? 'AM' : (currentBlocksLanguage === 'pus' ? 'غ.و' : 'ق.ظ'));
    const hour12 = hours % 12 || 12;
    const timeString = `${hour12}:${minutes.toString().padStart(2, '0')} ${ampm}`;
    const timeElement = document.getElementById('currentTime');
    if (timeElement) timeElement.textContent = timeString;
}

// نمایش هشدار
function showBlocksAlert(message, type = 'info', duration = 3000) {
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
function formatBlocksCurrency(amount) {
    if (amount === undefined || amount === null) return '-';
    if (currentBlocksCurrency === 'AFN') {
        return amount.toFixed(2) + ' ؋';
    } else {
        return '$' + amount.toFixed(2);
    }
}

// ========== توابع اصلی ==========

// تغییر نوع واحد پول (از منوی بالا)
function changeBlocksCurrencyType(type) {
    currentBlocksCurrency = type;
    
    // به‌روزرسانی نمادها
    document.querySelectorAll('.currency-symbol, .currency-unit').forEach(el => {
        el.textContent = currentBlocksCurrency === 'AFN' ? '؋' : '$';
    });
    
    if (blocksLastResults) {
        calculateBlocks();
    }
    
    // ذخیره در localStorage
    localStorage.setItem('preferredBlocksCurrency', type);
}

// حالت تاریک
function toggleBlocksDarkMode() {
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
    if (blocksChart) {
        const textColor = document.body.classList.contains('dark-mode') ? '#fff' : '#333';
        blocksChart.options.plugins.legend.labels.color = textColor;
        blocksChart.options.plugins.title.color = textColor;
        blocksChart.update();
    }
}

// تغییر نرخ ارز
function updateBlocksExchangeRate() {
    const rateInput = document.getElementById('exchangeRate');
    if (rateInput) {
        blocksExchangeRate = parseFloat(rateInput.value) || 85;
        if (blocksLastResults) {
            calculateBlocks();
        }
    }
}

// تغییر واحد طول
function changeBlocksLengthUnit() {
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

// بارگذاری پریست بلاک
function loadBlockPreset() {
    const type = document.getElementById('blockType');
    if (!type) return;
    
    const preset = blockPresets[type.value];
    if (!preset) return;
    
    const lengthInput = document.getElementById('blockLength');
    const widthInput = document.getElementById('blockWidth');
    const heightInput = document.getElementById('blockHeight');
    
    if (lengthInput) lengthInput.value = preset.length;
    if (widthInput) widthInput.value = preset.width;
    if (heightInput) heightInput.value = preset.height;
    
    showBlocksAlert(blocksLanguages[currentBlocksLanguage].success, 'success');
}

// ========== تابع اصلی محاسبه ==========

function calculateBlocks() {
    console.log('محاسبه بلاک شروع شد...');
    
    // گرفتن مقادیر
    const wallLength = parseFloat(document.getElementById('wallLength')?.value) || 0;
    const wallHeight = parseFloat(document.getElementById('wallHeight')?.value) || 0;
    const wallThickness = parseFloat(document.getElementById('wallThickness')?.value) || 0;
    
    let blockLength = parseFloat(document.getElementById('blockLength')?.value) || 0;
    let blockWidth = parseFloat(document.getElementById('blockWidth')?.value) || 0;
    let blockHeight = parseFloat(document.getElementById('blockHeight')?.value) || 0;
    
    const cementRatio = parseFloat(document.getElementById('cementRatio')?.value) || 0;
    const sandRatio = parseFloat(document.getElementById('sandRatio')?.value) || 0;
    const mortarThickMm = parseFloat(document.getElementById('mortarThick')?.value) || 0;
    const quantity = parseFloat(document.getElementById('quantity')?.value) || 1;
    const dryVolumeFactor = parseFloat(document.getElementById('dryVolume')?.value) || 1.27;
    const cementBagWeight = parseFloat(document.getElementById('cementBagWeight')?.value) || 50;
    const wastePercent = parseFloat(document.getElementById('wastePercent')?.value) || 0;
    
    const cementBagRate = parseFloat(document.getElementById('cementBagRate')?.value) || 0;
    const sandRate = parseFloat(document.getElementById('sandRate')?.value) || 0;
    const blockRate = parseFloat(document.getElementById('blockRate')?.value) || 0;
    const subtractArea = parseFloat(document.getElementById('subtractArea')?.value) || 0;

    // تبدیل واحد طول به متر
    const unit = document.getElementById('lengthUnit')?.value || 'm';
    let convertedWallLength = wallLength;
    let convertedWallHeight = wallHeight;
    let convertedWallThickness = wallThickness;
    let convertedBlockLength = blockLength;
    let convertedBlockWidth = blockWidth;
    let convertedBlockHeight = blockHeight;
    
    if (unit === 'cm') {
        convertedWallLength = wallLength / 100;
        convertedWallHeight = wallHeight / 100;
        convertedWallThickness = wallThickness / 100;
        convertedBlockLength = blockLength / 100;
        convertedBlockWidth = blockWidth / 100;
        convertedBlockHeight = blockHeight / 100;
    } else if (unit === 'ft') {
        convertedWallLength = wallLength / 3.28084;
        convertedWallHeight = wallHeight / 3.28084;
        convertedWallThickness = wallThickness / 3.28084;
        convertedBlockLength = blockLength / 3.28084;
        convertedBlockWidth = blockWidth / 3.28084;
        convertedBlockHeight = blockHeight / 3.28084;
    }

    // اعتبارسنجی
    if (convertedWallLength <= 0 || convertedWallHeight <= 0 || convertedWallThickness <= 0) {
        showBlocksAlert(blocksLanguages[currentBlocksLanguage].error, 'error');
        return;
    }
    
    if (convertedBlockLength <= 0 || convertedBlockWidth <= 0 || convertedBlockHeight <= 0) {
        showBlocksAlert(blocksLanguages[currentBlocksLanguage].error, 'error');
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

    // حجم بلاک با ملات
    const blockVolumeWithMortar = (convertedBlockLength + mortarThick) * 
                                   (convertedBlockWidth + mortarThick) * 
                                   (convertedBlockHeight + mortarThick);
    
    // تعداد بلاک با احتساب ضایعات
    let numBlocks = 0;
    if (blockVolumeWithMortar > 0) {
        numBlocks = Math.ceil(wallVolume / blockVolumeWithMortar);
        numBlocks = Math.ceil(numBlocks * (1 + wastePercent / 100));
    }

    // حجم ملات
    const blockVolumeWithoutMortar = convertedBlockLength * convertedBlockWidth * convertedBlockHeight;
    const totalBlockVolume = numBlocks * blockVolumeWithoutMortar;
    const wetMortarVolume = Math.max(0, wallVolume - totalBlockVolume);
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
    const blockDensity = 1200; // بلاک سبک‌تر از خشت
    const wallWeight = ((totalBlockVolume * blockDensity + wetMortarVolume * 2000) / 1000);

    // قیمت‌ها
    let blocksCost, cementCost, sandCost, totalCost;
    
    if (currentBlocksCurrency === 'AFN') {
        blocksCost = numBlocks * blockRate;
        cementCost = cementBags * cementBagRate;
        sandCost = sandVolume * sandRate;
    } else {
        blocksCost = (numBlocks * blockRate) / blocksExchangeRate;
        cementCost = (cementBags * cementBagRate) / blocksExchangeRate;
        sandCost = (sandVolume * sandRate) / blocksExchangeRate;
    }
    
    totalCost = blocksCost + cementCost + sandCost;

    // ذخیره نتایج
    blocksLastResults = {
        wallVolume,
        dryMortarVolume,
        cementVolume,
        sandVolume,
        numBlocks,
        blocksCost,
        cementBags,
        cementCost,
        sandCost,
        totalCost,
        wallWeight
    };

    console.log('نتایج بلاک:', blocksLastResults);

    // به‌روزرسانی جدول
    updateBlocksResultsTable(blocksLastResults);
    
    // به‌روزرسانی نمودار
    setTimeout(() => updateBlocksChart(blocksCost, cementCost, sandCost), 100);
    
    showBlocksAlert(blocksLanguages[currentBlocksLanguage].success, 'success');
}

// ========== به‌روزرسانی جدول ==========

function updateBlocksResultsTable(results) {
    if (!results) return;
    
    const wallVolumeEl = document.getElementById('wallVolume');
    const dryMortarEl = document.getElementById('dryMortar');
    const cementEl = document.getElementById('cement');
    const sandEl = document.getElementById('sand');
    const numBlocksEl = document.getElementById('numBlocks');
    const wallWeightEl = document.getElementById('wallWeight');
    const blocksCostEl = document.getElementById('blocksCost');
    const cementBagsEl = document.getElementById('cementBags');
    const cementCostEl = document.getElementById('cementCost');
    const sandCostEl = document.getElementById('sandCost');
    const totalCostEl = document.getElementById('totalCost');
    
    if (wallVolumeEl) wallVolumeEl.textContent = results.wallVolume.toFixed(3);
    if (dryMortarEl) dryMortarEl.textContent = results.dryMortarVolume.toFixed(3);
    if (cementEl) cementEl.textContent = results.cementVolume.toFixed(3);
    if (sandEl) sandEl.textContent = results.sandVolume.toFixed(3);
    if (numBlocksEl) numBlocksEl.textContent = results.numBlocks.toLocaleString();
    if (wallWeightEl) wallWeightEl.textContent = results.wallWeight.toFixed(2);
    
    if (blocksCostEl) blocksCostEl.textContent = formatBlocksCurrency(results.blocksCost);
    if (cementBagsEl) cementBagsEl.textContent = results.cementBags.toFixed(1);
    if (cementCostEl) cementCostEl.textContent = formatBlocksCurrency(results.cementCost);
    if (sandCostEl) sandCostEl.textContent = formatBlocksCurrency(results.sandCost);
    if (totalCostEl) totalCostEl.textContent = formatBlocksCurrency(results.totalCost);
}

// ========== نمودار ==========

function updateBlocksChart(blocksCost, cementCost, sandCost) {
    const canvas = document.getElementById('blocksCostChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    if (blocksChart) {
        blocksChart.destroy();
    }
    
    // اگر همه صفر باشند
    let bCost = blocksCost, cCost = cementCost, sCost = sandCost;
    if (blocksCost === 0 && cementCost === 0 && sandCost === 0) {
        bCost = 1;
        cCost = 1;
        sCost = 1;
    }
    
    const trans = blocksLanguages[currentBlocksLanguage];
    
    blocksChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: [trans.block, trans.cement, trans.sand],
            datasets: [{
                data: [bCost, cCost, sCost],
                backgroundColor: ['#28a745', '#36A2EB', '#FFCE56'],
                hoverBackgroundColor: ['#5cb85c', '#5AB0FF', '#FFD97A']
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
                            return `${label}: ${formatBlocksCurrency(value)} (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
}

// ========== تبدیل واحدها ==========

function convertBlocksUnits(unit) {
    if (!blocksLastResults) {
        showBlocksAlert(blocksLanguages[currentBlocksLanguage].warning, 'warning');
        return;
    }
    
    const conv = blocksUnitConversions[unit];
    if (!conv) return;
    
    const unitName = conv.name[currentBlocksLanguage];
    const factor = conv.factor;
    
    const message = `${blocksLanguages[currentBlocksLanguage].clickToConvert}:\n\n` +
        `${blocksLanguages[currentBlocksLanguage].wallVolume}: ${(blocksLastResults.wallVolume * factor).toFixed(3)} ${unitName}\n` +
        `${blocksLanguages[currentBlocksLanguage].dryMortar}: ${(blocksLastResults.dryMortarVolume * factor).toFixed(3)} ${unitName}\n` +
        `${blocksLanguages[currentBlocksLanguage].cement_volume}: ${(blocksLastResults.cementVolume * factor).toFixed(3)} ${unitName}\n` +
        `${blocksLanguages[currentBlocksLanguage].sand_volume}: ${(blocksLastResults.sandVolume * factor).toFixed(3)} ${unitName}`;
    
    showBlocksAlert(message, 'info', 5000);
}

// ========== تاریخچه ==========

function showBlocksHistory() {
    const saved = JSON.parse(localStorage.getItem('blocksCalculations') || '[]');
    const modalBody = document.getElementById('blocksHistoryModalBody');
    const modalTitle = document.getElementById('historyModalTitle');
    
    if (!modalBody) return;
    
    if (modalTitle) {
        modalTitle.textContent = blocksLanguages[currentBlocksLanguage].history;
    }
    
    if (saved.length === 0) {
        modalBody.innerHTML = `<p class="text-center text-muted my-3">${blocksLanguages[currentBlocksLanguage].noHistory}</p>`;
    } else {
        let html = '';
        saved.slice().reverse().forEach((calc, index) => {
            const actualIndex = saved.length - 1 - index;
            const date = calc.date || new Date().toLocaleString();
            html += `
                <div class="history-item" onclick="loadBlocksHistoryItem(${actualIndex})">
                    <div>
                        <small class="text-muted">${date}</small>
                        <div><strong>${calc.results?.numBlocks?.toLocaleString() || 0} ${blocksLanguages[currentBlocksLanguage].blocks}</strong></div>
                    </div>
                    <div class="text-left">
                        <span class="badge bg-success">${calc.currency || 'AFN'}</span>
                        <div>${formatBlocksCurrency(calc.results?.totalCost || 0)}</div>
                    </div>
                </div>
            `;
        });
        modalBody.innerHTML = html;
    }
    
    // نمایش مودال با Bootstrap
    try {
        const modal = new bootstrap.Modal(document.getElementById('blocksHistoryModal'));
        modal.show();
    } catch (e) {
        console.error('خطا در نمایش مودال:', e);
    }
}

function loadBlocksHistoryItem(index) {
    const saved = JSON.parse(localStorage.getItem('blocksCalculations') || '[]');
    const calc = saved[index];
    
    if (!calc || !calc.results) return;
    
    // بستن مودال
    try {
        const modal = bootstrap.Modal.getInstance(document.getElementById('blocksHistoryModal'));
        if (modal) modal.hide();
    } catch (e) {
        console.error('خطا در بستن مودال:', e);
    }
    
    // تنظیم واحد پول
    if (calc.currency === 'USD' && currentBlocksCurrency === 'AFN') {
        document.getElementById('blocksCurrencySelect').value = 'USD';
        changeBlocksCurrencyType('USD');
    } else if (calc.currency === 'AFN' && currentBlocksCurrency === 'USD') {
        document.getElementById('blocksCurrencySelect').value = 'AFN';
        changeBlocksCurrencyType('AFN');
    }
    
    blocksLastResults = calc.results;
    updateBlocksResultsTable(blocksLastResults);
    updateBlocksChart(blocksLastResults.blocksCost, blocksLastResults.cementCost, blocksLastResults.sandCost);
    
    showBlocksAlert(blocksLanguages[currentBlocksLanguage].loaded, 'success');
}

function saveBlocksCalculation() {
    if (!blocksLastResults) {
        showBlocksAlert(blocksLanguages[currentBlocksLanguage].warning, 'warning');
        return;
    }
    
    const saved = JSON.parse(localStorage.getItem('blocksCalculations') || '[]');
    const calculation = {
        date: new Date().toLocaleString(currentBlocksLanguage === 'eng' ? 'en-US' : 'fa-IR'),
        results: { ...blocksLastResults },
        currency: currentBlocksCurrency
    };
    
    saved.push(calculation);
    
    // محدود کردن به 30 مورد آخر
    if (saved.length > 30) {
        saved.splice(0, saved.length - 30);
    }
    
    localStorage.setItem('blocksCalculations', JSON.stringify(saved));
    showBlocksAlert(blocksLanguages[currentBlocksLanguage].saved, 'success');
}

// ========== PDF ==========

function generateBlocksPDF() {
    if (!blocksLastResults) {
        showBlocksAlert(blocksLanguages[currentBlocksLanguage].warning, 'warning');
        return;
    }
    
    if (typeof html2pdf === 'undefined') {
        showBlocksAlert(blocksLanguages[currentBlocksLanguage].pdfError, 'error');
        return;
    }
    
    const element = document.getElementById('calculator-card');
    if (!element) return;
    
    const opt = {
        margin: [0.5, 0.5, 0.5, 0.5],
        filename: `blocks_calculation_${new Date().getTime()}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, logging: false },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    };
    
    showBlocksAlert(blocksLanguages[currentBlocksLanguage].loading, 'info', 2000);
    
    try {
        html2pdf().set(opt).from(element).save();
    } catch (error) {
        console.error('خطا در ساخت PDF:', error);
        showBlocksAlert(blocksLanguages[currentBlocksLanguage].pdfError, 'error');
    }
}

// ========== اشتراک‌گذاری ==========

function shareBlocksResults() {
    if (!blocksLastResults) {
        showBlocksAlert(blocksLanguages[currentBlocksLanguage].warning, 'warning');
        return;
    }
    
    const trans = blocksLanguages[currentBlocksLanguage];
    
    const text = `
🏗️ ${trans.appTitle}
📅 ${new Date().toLocaleString()}
==================
📐 ${trans.wallVolume}: ${blocksLastResults.wallVolume.toFixed(3)} m³
🧱 ${trans.numberOfBlocks}: ${blocksLastResults.numBlocks.toLocaleString()} ${trans.blocks}
🏭 ${trans.cementBags}: ${blocksLastResults.cementBags.toFixed(1)} ${trans.bags}
🪨 ${trans.sand_volume}: ${blocksLastResults.sandVolume.toFixed(3)} m³
⚖️ ${trans.wallWeight}: ${blocksLastResults.wallWeight.toFixed(2)} ${trans.ton}
==================
💰 ${trans.blocksCost}: ${formatBlocksCurrency(blocksLastResults.blocksCost)}
💰 ${trans.cementCost}: ${formatBlocksCurrency(blocksLastResults.cementCost)}
💰 ${trans.sandCost}: ${formatBlocksCurrency(blocksLastResults.sandCost)}
💵 ${trans.totalCost}: ${formatBlocksCurrency(blocksLastResults.totalCost)}
==================
📱 ${trans.appTitle}
    `;
    
    if (navigator.share) {
        navigator.share({
            title: trans.appTitle,
            text: text
        }).catch(() => copyBlocksToClipboard(text));
    } else {
        copyBlocksToClipboard(text);
    }
}

function copyBlocksToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            showBlocksAlert(blocksLanguages[currentBlocksLanguage].copied, 'success');
        }).catch(() => {
            fallbackBlocksCopy(text);
        });
    } else {
        fallbackBlocksCopy(text);
    }
}

function fallbackBlocksCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    
    try {
        document.execCommand('copy');
        showBlocksAlert(blocksLanguages[currentBlocksLanguage].copied, 'success');
    } catch (err) {
        prompt(blocksLanguages[currentBlocksLanguage].info, text);
    }
    
    document.body.removeChild(textarea);
}

// ========== مقداردهی اولیه ==========

document.addEventListener('DOMContentLoaded', function() {
    console.log('صفحه بلاک کاملاً بارگذاری شد');
    
    // شروع تایمر
    updateBlocksTime();
    setInterval(updateBlocksTime, 1000);
    
    // تنظیم رویدادها
    setupBlocksEventListeners();
    
    // بارگذاری زبان ذخیره شده
    const savedLang = localStorage.getItem('preferredBlocksLanguage');
    if (savedLang && blocksLanguages[savedLang]) {
        document.getElementById('blocksLanguageSelect').value = savedLang;
        changeBlocksLanguage(savedLang);
    }
    
    // بارگذاری واحد پول ذخیره شده
    const savedCurrency = localStorage.getItem('preferredBlocksCurrency');
    if (savedCurrency) {
        document.getElementById('blocksCurrencySelect').value = savedCurrency;
        changeBlocksCurrencyType(savedCurrency);
    }
    
    // محاسبۀ اولیه
    setTimeout(() => {
        calculateBlocks();
        
        // بارگذاری آخرین محاسبه
        try {
            const saved = JSON.parse(localStorage.getItem('blocksCalculations') || '[]');
            if (saved.length > 0) {
                const last = saved[saved.length - 1];
                if (last && last.currency && last.currency !== currentBlocksCurrency) {
                    document.getElementById('blocksCurrencySelect').value = last.currency;
                    changeBlocksCurrencyType(last.currency);
                }
            }
        } catch (e) {
            console.error('خطا در بارگذاری تاریخچه:', e);
        }
    }, 200);
});

function setupBlocksEventListeners() {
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
                calculateBlocks();
            }
        });
    });
    
    // ذخیره انتخاب واحد پول
    const currencySelect = document.getElementById('blocksCurrencySelect');
    if (currencySelect) {
        currencySelect.addEventListener('change', function() {
            localStorage.setItem('preferredBlocksCurrency', this.value);
        });
    }
}

// ========== توابع سراسری برای فراخوانی از HTML ==========
window.toggleBlocksDarkMode = toggleBlocksDarkMode;
window.updateBlocksExchangeRate = updateBlocksExchangeRate;
window.changeBlocksCurrencyType = changeBlocksCurrencyType;
window.changeBlocksLengthUnit = changeBlocksLengthUnit;
window.loadBlockPreset = loadBlockPreset;
window.calculateBlocks = calculateBlocks;
window.convertBlocksUnits = convertBlocksUnits;
window.showBlocksHistory = showBlocksHistory;
window.loadBlocksHistoryItem = loadBlocksHistoryItem;
window.saveBlocksCalculation = saveBlocksCalculation;
window.generateBlocksPDF = generateBlocksPDF;
window.shareBlocksResults = shareBlocksResults;
window.changeBlocksLanguage = changeBlocksLanguage;