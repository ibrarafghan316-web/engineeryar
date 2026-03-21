// ========== متغیرهای سراسری ==========
let currentPlasterCurrency = 'AFN';
let plasterExchangeRate = 85;
let plasterChart = null;
let plasterLastResults = null;

// نرخ‌های تبدیل حجم
const plasterVolumeConversions = {
    'm3': { factor: 1, name: { prs: 'm³', pus: 'm³', eng: 'm³' } },
    'ft3': { factor: 35.315, name: { prs: 'ft³', pus: 'ft³', eng: 'ft³' } },
    'yd3': { factor: 1.308, name: { prs: 'yd³', pus: 'yd³', eng: 'yd³' } },
    'brass': { factor: 0.1, name: { prs: 'brass', pus: 'brass', eng: 'brass' } }
};

// چگالی مواد (kg/m³)
const plasterDensities = {
    cement: 1440,
    sand: 1600,
    mortar: 2000 // ملات تقریبی
};

// ========== توابع کمکی ==========

// نمایش زمان فعلی
function updatePlasterTime() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const ampm = hours >= 12 ? 
        (currentPlasterLanguage === 'eng' ? 'PM' : (currentPlasterLanguage === 'pus' ? 'غ.م' : 'ب.ظ')) : 
        (currentPlasterLanguage === 'eng' ? 'AM' : (currentPlasterLanguage === 'pus' ? 'غ.و' : 'ق.ظ'));
    const hour12 = hours % 12 || 12;
    const timeString = `${hour12}:${minutes.toString().padStart(2, '0')} ${ampm}`;
    const timeElement = document.getElementById('currentTime');
    if (timeElement) timeElement.textContent = timeString;
}

// نمایش هشدار
function showPlasterAlert(message, type = 'info', duration = 3000) {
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
function formatPlasterCurrency(amount) {
    if (amount === undefined || amount === null) return '-';
    if (currentPlasterCurrency === 'AFN') {
        return amount.toFixed(2) + ' ؋';
    } else {
        return '$' + amount.toFixed(2);
    }
}

// ========== توابع اصلی ==========

// تغییر نوع واحد پول
function changePlasterCurrencyType(type) {
    currentPlasterCurrency = type;
    
    // به‌روزرسانی نمادها
    document.querySelectorAll('.currency-symbol, .currency-unit').forEach(el => {
        el.textContent = currentPlasterCurrency === 'AFN' ? '؋' : '$';
    });
    
    if (plasterLastResults) {
        calculatePlaster();
    }
    
    // ذخیره در localStorage
    localStorage.setItem('preferredPlasterCurrency', type);
}

// حالت تاریک
function togglePlasterDarkMode() {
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
    if (plasterChart) {
        const textColor = document.body.classList.contains('dark-mode') ? '#fff' : '#333';
        plasterChart.options.plugins.legend.labels.color = textColor;
        plasterChart.options.plugins.title.color = textColor;
        plasterChart.update();
    }
}

// تغییر نرخ ارز
function updatePlasterExchangeRate() {
    const rateInput = document.getElementById('exchangeRate');
    if (rateInput) {
        plasterExchangeRate = parseFloat(rateInput.value) || 85;
        if (plasterLastResults) {
            calculatePlaster();
        }
    }
}

// تغییر واحد طول
function changePlasterLengthUnit() {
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

function calculatePlaster() {
    console.log('محاسبه پلاستر شروع شد...');
    
    // گرفتن مقادیر
    let wallLength = parseFloat(document.getElementById('wallLength')?.value) || 0;
    let wallHeight = parseFloat(document.getElementById('wallHeight')?.value) || 0;
    let plasterThickness = parseFloat(document.getElementById('plasterThickness')?.value) || 0;
    
    const cementRatio = parseFloat(document.getElementById('cementRatio')?.value) || 0;
    const sandRatio = parseFloat(document.getElementById('sandRatio')?.value) || 0;
    const wastePercent = parseFloat(document.getElementById('wastePercent')?.value) || 0;
    const quantity = parseFloat(document.getElementById('quantity')?.value) || 1;
    const dryVolumeFactor = parseFloat(document.getElementById('dryVolume')?.value) || 1.27;
    const cementBagWeight = parseFloat(document.getElementById('cementBagWeight')?.value) || 50;
    
    const cementBagRate = parseFloat(document.getElementById('cementBagRate')?.value) || 0;
    const sandRate = parseFloat(document.getElementById('sandRate')?.value) || 0;
    const plasterRate = parseFloat(document.getElementById('plasterRate')?.value) || 0;
    const subtractArea = parseFloat(document.getElementById('subtractArea')?.value) || 0;
    
    const plasterSides = parseInt(document.getElementById('plasterSides')?.value) || 1;

    // تبدیل واحد طول به متر
    const unit = document.getElementById('lengthUnit')?.value || 'm';
    
    if (unit === 'cm') {
        wallLength = wallLength / 100;
        wallHeight = wallHeight / 100;
        plasterThickness = plasterThickness / 100;
    } else if (unit === 'ft') {
        wallLength = wallLength / 3.28084;
        wallHeight = wallHeight / 3.28084;
        plasterThickness = plasterThickness / 3.28084;
    }

    // اعتبارسنجی
    if (wallLength <= 0 || wallHeight <= 0 || plasterThickness <= 0) {
        showPlasterAlert(plasterLanguages[currentPlasterLanguage].error, 'error');
        return;
    }
    
    if (cementRatio <= 0 || sandRatio <= 0) {
        showPlasterAlert(plasterLanguages[currentPlasterLanguage].error, 'error');
        return;
    }

    // محاسبه مساحت دیوار
    let wallArea = wallLength * wallHeight;
    
    // کم کردن مساحت در و پنجره
    wallArea = Math.max(0, wallArea - subtractArea);
    
    // مساحت نهایی پلاستر با در نظر گرفتن تعداد طرف
    const plasterArea = wallArea * plasterSides * quantity;
    
    // حجم ملات (حجم مرطوب)
    const mortarVolume = plasterArea * plasterThickness;
    
    // حجم خشک ملات با در نظر گرفتن ضایعات
    const dryMortarVolume = mortarVolume * dryVolumeFactor * (1 + wastePercent / 100);
    
    // مجموع نسبت‌ها
    const totalRatio = cementRatio + sandRatio;
    
    // حجم مواد
    const cementVolume = (cementRatio / totalRatio) * dryMortarVolume;
    const sandVolume = (sandRatio / totalRatio) * dryMortarVolume;
    
    // وزن مواد
    const cementWeight = cementVolume * plasterDensities.cement;
    
    // تعداد بوری‌های سیمنت
    const cementBags = cementWeight / cementBagWeight;
    
    // محاسبه قیمت‌ها
    let cementCost, sandCost, plasterWorkCost, totalCost;
    
    if (currentPlasterCurrency === 'AFN') {
        cementCost = cementBags * cementBagRate;
        sandCost = sandVolume * sandRate;
        plasterWorkCost = plasterArea * plasterRate;
    } else {
        cementCost = (cementBags * cementBagRate) / plasterExchangeRate;
        sandCost = (sandVolume * sandRate) / plasterExchangeRate;
        plasterWorkCost = (plasterArea * plasterRate) / plasterExchangeRate;
    }
    
    totalCost = cementCost + sandCost + plasterWorkCost;

    // ذخیره نتایج
    plasterLastResults = {
        mortarVolume,
        dryMortarVolume,
        cementVolume,
        sandVolume,
        plasterArea,
        cementBags,
        cementCost,
        sandCost,
        plasterWorkCost,
        totalCost
    };

    console.log('نتایج پلاستر:', plasterLastResults);

    // به‌روزرسانی جداول
    updatePlasterResultsTables(plasterLastResults);
    
    // به‌روزرسانی نمودار
    setTimeout(() => updatePlasterChart(cementCost, sandCost, plasterWorkCost), 100);
    
    showPlasterAlert(plasterLanguages[currentPlasterLanguage].success, 'success');
}

// ========== به‌روزرسانی جداول ==========

function updatePlasterResultsTables(results) {
    if (!results) return;
    
    // جدول حجم
    document.getElementById('mortarVolume').textContent = results.mortarVolume.toFixed(3);
    document.getElementById('dryMortar').textContent = results.dryMortarVolume.toFixed(3);
    document.getElementById('cementVolume').textContent = results.cementVolume.toFixed(3);
    document.getElementById('sandVolume').textContent = results.sandVolume.toFixed(3);
    document.getElementById('plasterArea').textContent = results.plasterArea.toFixed(2);
    document.getElementById('cementBags').textContent = results.cementBags.toFixed(1);
    
    // جدول قیمت
    document.getElementById('cementCost').textContent = formatPlasterCurrency(results.cementCost);
    document.getElementById('sandCost').textContent = formatPlasterCurrency(results.sandCost);
    document.getElementById('plasterCost').textContent = formatPlasterCurrency(results.plasterWorkCost);
    document.getElementById('totalCost').textContent = formatPlasterCurrency(results.totalCost);
}

// ========== نمودار ==========

function updatePlasterChart(cementCost, sandCost, plasterWorkCost) {
    const canvas = document.getElementById('plasterCostChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    if (plasterChart) {
        plasterChart.destroy();
    }
    
    // اگر همه صفر باشند
    let cCost = cementCost, sCost = sandCost, pCost = plasterWorkCost;
    if (cementCost === 0 && sandCost === 0 && plasterWorkCost === 0) {
        cCost = 1;
        sCost = 1;
        pCost = 1;
    }
    
    const trans = plasterLanguages[currentPlasterLanguage];
    
    plasterChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: [trans.cement, trans.sand, trans.plasterCost || 'Plaster'],
            datasets: [{
                data: [cCost, sCost, pCost],
                backgroundColor: ['#f39c12', '#3498db', '#2ecc71'],
                hoverBackgroundColor: ['#f5b041', '#5dade2', '#58d68d']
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
                            size: 11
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
                            return `${label}: ${formatPlasterCurrency(value)} (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
}

// ========== تبدیل واحدها ==========

let currentPlasterVolumeUnit = 'm3';

function convertPlasterUnits() {
    if (!plasterLastResults) {
        showPlasterAlert(plasterLanguages[currentPlasterLanguage].warning, 'warning');
        return;
    }
    
    const units = ['m3', 'ft3', 'yd3', 'brass'];
    const nextIndex = (units.indexOf(currentPlasterVolumeUnit) + 1) % units.length;
    currentPlasterVolumeUnit = units[nextIndex];
    
    const conv = plasterVolumeConversions[currentPlasterVolumeUnit];
    const unitName = conv.name[currentPlasterLanguage];
    const factor = conv.factor;
    
    const message = `${plasterLanguages[currentPlasterLanguage].clickToConvert}:\n\n` +
        `${plasterLanguages[currentPlasterLanguage].mortarVolume}: ${(plasterLastResults.mortarVolume * factor).toFixed(3)} ${unitName}\n` +
        `${plasterLanguages[currentPlasterLanguage].dryMortar}: ${(plasterLastResults.dryMortarVolume * factor).toFixed(3)} ${unitName}\n` +
        `${plasterLanguages[currentPlasterLanguage].cementVolume}: ${(plasterLastResults.cementVolume * factor).toFixed(3)} ${unitName}\n` +
        `${plasterLanguages[currentPlasterLanguage].sandVolume}: ${(plasterLastResults.sandVolume * factor).toFixed(3)} ${unitName}`;
    
    showPlasterAlert(message, 'info', 5000);
}

// ========== تاریخچه ==========

function showPlasterHistory() {
    const saved = JSON.parse(localStorage.getItem('plasterCalculations') || '[]');
    const modalBody = document.getElementById('plasterHistoryModalBody');
    const modalTitle = document.getElementById('historyModalTitle');
    
    if (!modalBody) return;
    
    if (modalTitle) {
        modalTitle.textContent = plasterLanguages[currentPlasterLanguage].history;
    }
    
    if (saved.length === 0) {
        modalBody.innerHTML = `<p class="text-center text-muted my-3">${plasterLanguages[currentPlasterLanguage].noHistory}</p>`;
    } else {
        let html = '';
        saved.slice().reverse().forEach((calc, index) => {
            const actualIndex = saved.length - 1 - index;
            const date = calc.date || new Date().toLocaleString();
            html += `
                <div class="history-item" onclick="loadPlasterHistoryItem(${actualIndex})">
                    <div>
                        <small class="text-muted">${date}</small>
                        <div><strong>${calc.results?.plasterArea?.toFixed(2) || 0} m²</strong></div>
                        <div><small>${calc.results?.cementBags?.toFixed(1) || 0} ${plasterLanguages[currentPlasterLanguage].bags}</small></div>
                    </div>
                    <div class="text-left">
                        <span class="badge" style="background-color: #f39c12;">${calc.currency || 'AFN'}</span>
                        <div>${formatPlasterCurrency(calc.results?.totalCost || 0)}</div>
                    </div>
                </div>
            `;
        });
        modalBody.innerHTML = html;
    }
    
    // نمایش مودال با Bootstrap
    try {
        const modal = new bootstrap.Modal(document.getElementById('plasterHistoryModal'));
        modal.show();
    } catch (e) {
        console.error('خطا در نمایش مودال:', e);
    }
}

function loadPlasterHistoryItem(index) {
    const saved = JSON.parse(localStorage.getItem('plasterCalculations') || '[]');
    const calc = saved[index];
    
    if (!calc || !calc.results) return;
    
    // بستن مودال
    try {
        const modal = bootstrap.Modal.getInstance(document.getElementById('plasterHistoryModal'));
        if (modal) modal.hide();
    } catch (e) {
        console.error('خطا در بستن مودال:', e);
    }
    
    // تنظیم واحد پول
    if (calc.currency === 'USD' && currentPlasterCurrency === 'AFN') {
        document.getElementById('plasterCurrencySelect').value = 'USD';
        changePlasterCurrencyType('USD');
    } else if (calc.currency === 'AFN' && currentPlasterCurrency === 'USD') {
        document.getElementById('plasterCurrencySelect').value = 'AFN';
        changePlasterCurrencyType('AFN');
    }
    
    plasterLastResults = calc.results;
    updatePlasterResultsTables(plasterLastResults);
    updatePlasterChart(
        plasterLastResults.cementCost, 
        plasterLastResults.sandCost, 
        plasterLastResults.plasterWorkCost
    );
    
    showPlasterAlert(plasterLanguages[currentPlasterLanguage].loaded, 'success');
}

function savePlasterCalculation() {
    if (!plasterLastResults) {
        showPlasterAlert(plasterLanguages[currentPlasterLanguage].warning, 'warning');
        return;
    }
    
    const saved = JSON.parse(localStorage.getItem('plasterCalculations') || '[]');
    const calculation = {
        date: new Date().toLocaleString(currentPlasterLanguage === 'eng' ? 'en-US' : 'fa-IR'),
        results: { ...plasterLastResults },
        currency: currentPlasterCurrency
    };
    
    saved.push(calculation);
    
    // محدود کردن به 30 مورد آخر
    if (saved.length > 30) {
        saved.splice(0, saved.length - 30);
    }
    
    localStorage.setItem('plasterCalculations', JSON.stringify(saved));
    showPlasterAlert(plasterLanguages[currentPlasterLanguage].saved, 'success');
}

// ========== PDF ==========

function generatePlasterPDF() {
    if (!plasterLastResults) {
        showPlasterAlert(plasterLanguages[currentPlasterLanguage].warning, 'warning');
        return;
    }
    
    if (typeof html2pdf === 'undefined') {
        showPlasterAlert(plasterLanguages[currentPlasterLanguage].pdfError, 'error');
        return;
    }
    
    const element = document.getElementById('calculator-card');
    if (!element) return;
    
    const opt = {
        margin: [0.5, 0.5, 0.5, 0.5],
        filename: `plaster_calculation_${new Date().getTime()}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, logging: false },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    };
    
    showPlasterAlert(plasterLanguages[currentPlasterLanguage].loading, 'info', 2000);
    
    try {
        html2pdf().set(opt).from(element).save();
    } catch (error) {
        console.error('خطا در ساخت PDF:', error);
        showPlasterAlert(plasterLanguages[currentPlasterLanguage].pdfError, 'error');
    }
}
// ========== اشتراک‌گذاری ==========

function sharePlasterResults() {
    if (!plasterLastResults) {
        showPlasterAlert(plasterLanguages[currentPlasterLanguage].warning, 'warning');
        return;
    }
    
    const trans = plasterLanguages[currentPlasterLanguage];
    
    const text = `
🏗️ ${trans.appTitle}
📅 ${new Date().toLocaleString()}
==================
📏 ${trans.plasterArea}: ${plasterLastResults.plasterArea.toFixed(2)} m²
📦 ${trans.mortarVolume}: ${plasterLastResults.mortarVolume.toFixed(3)} m³
🏭 ${trans.cementBags}: ${plasterLastResults.cementBags.toFixed(1)} ${trans.bags}
🪨 ${trans.sandVolume}: ${plasterLastResults.sandVolume.toFixed(3)} m³
==================
💰 ${trans.cementCost}: ${formatPlasterCurrency(plasterLastResults.cementCost)}
💰 ${trans.sandCost}: ${formatPlasterCurrency(plasterLastResults.sandCost)}
💰 ${trans.plasterCost}: ${formatPlasterCurrency(plasterLastResults.plasterWorkCost)}
💵 ${trans.totalCost}: ${formatPlasterCurrency(plasterLastResults.totalCost)}
==================
📱 ${trans.appTitle}
    `;
    
    if (navigator.share) {
        navigator.share({
            title: trans.appTitle,
            text: text
        }).catch(() => copyPlasterToClipboard(text));
    } else {
        copyPlasterToClipboard(text);
    }
}

function copyPlasterToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            showPlasterAlert(plasterLanguages[currentPlasterLanguage].copied, 'success');
        }).catch(() => {
            fallbackPlasterCopy(text);
        });
    } else {
        fallbackPlasterCopy(text);
    }
}

function fallbackPlasterCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    
    try {
        document.execCommand('copy');
        showPlasterAlert(plasterLanguages[currentPlasterLanguage].copied, 'success');
    } catch (err) {
        prompt(plasterLanguages[currentPlasterLanguage].info, text);
    }
    
    document.body.removeChild(textarea);
}

// ========== مقداردهی اولیه ==========

document.addEventListener('DOMContentLoaded', function() {
    console.log('صفحه پلاستر کاملاً بارگذاری شد');
    
    // شروع تایمر
    updatePlasterTime();
    setInterval(updatePlasterTime, 1000);
    
    // تنظیم رویدادها
    setupPlasterEventListeners();
    
    // بارگذاری زبان ذخیره شده
    const savedLang = localStorage.getItem('preferredPlasterLanguage');
    if (savedLang && plasterLanguages[savedLang]) {
        document.getElementById('plasterLanguageSelect').value = savedLang;
        changePlasterLanguage(savedLang);
    }
    
    // بارگذاری واحد پول ذخیره شده
    const savedCurrency = localStorage.getItem('preferredPlasterCurrency');
    if (savedCurrency) {
        document.getElementById('plasterCurrencySelect').value = savedCurrency;
        changePlasterCurrencyType(savedCurrency);
    }
    
    // محاسبۀ اولیه
    setTimeout(() => {
        calculatePlaster();
        
        // بارگذاری آخرین محاسبه
        try {
            const saved = JSON.parse(localStorage.getItem('plasterCalculations') || '[]');
            if (saved.length > 0) {
                const last = saved[saved.length - 1];
                if (last && last.currency && last.currency !== currentPlasterCurrency) {
                    document.getElementById('plasterCurrencySelect').value = last.currency;
                    changePlasterCurrencyType(last.currency);
                }
            }
        } catch (e) {
            console.error('خطا در بارگذاری تاریخچه:', e);
        }
    }, 200);
});

function setupPlasterEventListeners() {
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
                calculatePlaster();
            }
        });
    });
    
    // ذخیره انتخاب واحد پول
    const currencySelect = document.getElementById('plasterCurrencySelect');
    if (currencySelect) {
        currencySelect.addEventListener('change', function() {
            localStorage.setItem('preferredPlasterCurrency', this.value);
        });
    }
}

// ========== توابع سراسری برای فراخوانی از HTML ==========
window.togglePlasterDarkMode = togglePlasterDarkMode;
window.updatePlasterExchangeRate = updatePlasterExchangeRate;
window.changePlasterCurrencyType = changePlasterCurrencyType;
window.changePlasterLengthUnit = changePlasterLengthUnit;
window.calculatePlaster = calculatePlaster;
window.convertPlasterUnits = convertPlasterUnits;
window.showPlasterHistory = showPlasterHistory;
window.loadPlasterHistoryItem = loadPlasterHistoryItem;
window.savePlasterCalculation = savePlasterCalculation;
window.generatePlasterPDF = generatePlasterPDF;
window.sharePlasterResults = sharePlasterResults;
window.changePlasterLanguage = changePlasterLanguage;