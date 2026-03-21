// ========== متغیرهای سراسری ==========
let currentPaintCurrency = 'AFN';
let paintExchangeRate = 85;
let paintLastResults = null;

// پریست‌های نوع رنگ
const paintPresets = {
    plastic: { coverage: 9.5, name: { prs: 'رنگ پلاستیک', pus: 'پلاستیکي رنګ', eng: 'Plastic Paint' } },
    oil: { coverage: 11, name: { prs: 'رنگ روغنی', pus: 'تېلین رنګ', eng: 'Oil Paint' } },
    acrylic: { coverage: 10, name: { prs: 'رنگ اکریلیک', pus: 'اکریلیک رنګ', eng: 'Acrylic Paint' } },
    enamel: { coverage: 12, name: { prs: 'رنگ مینا', pus: 'مینا رنګ', eng: 'Enamel Paint' } }
};

// نرخ‌های تبدیل واحد
const areaConversions = {
    'm2': { factor: 1, name: { prs: 'm²', pus: 'm²', eng: 'm²' } },
    'ft2': { factor: 10.7639, name: { prs: 'ft²', pus: 'ft²', eng: 'ft²' } },
    'yd2': { factor: 1.19599, name: { prs: 'yd²', pus: 'yd²', eng: 'yd²' } }
};

const volumeConversions = {
    'L': { factor: 1, name: { prs: 'لیتر', pus: 'لیتر', eng: 'L' } },
    'gal': { factor: 0.264172, name: { prs: 'گالن', pus: 'ګیلن', eng: 'gal' } }
};

// ========== توابع کمکی ==========

// نمایش زمان فعلی
function updatePaintTime() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const ampm = hours >= 12 ? 
        (currentPaintLanguage === 'eng' ? 'PM' : (currentPaintLanguage === 'pus' ? 'غ.م' : 'ب.ظ')) : 
        (currentPaintLanguage === 'eng' ? 'AM' : (currentPaintLanguage === 'pus' ? 'غ.و' : 'ق.ظ'));
    const hour12 = hours % 12 || 12;
    const timeString = `${hour12}:${minutes.toString().padStart(2, '0')} ${ampm}`;
    const timeElement = document.getElementById('currentTime');
    if (timeElement) timeElement.textContent = timeString;
}

// نمایش هشدار
function showPaintAlert(message, type = 'info', duration = 3000) {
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
function formatPaintCurrency(amount) {
    if (amount === undefined || amount === null) return '-';
    if (currentPaintCurrency === 'AFN') {
        return amount.toFixed(2) + ' ؋';
    } else {
        return '$' + amount.toFixed(2);
    }
}

// ========== توابع اصلی ==========

// تغییر نوع واحد پول
function changePaintCurrencyType(type) {
    currentPaintCurrency = type;
    
    // به‌روزرسانی نمادها
    document.querySelectorAll('.currency-symbol, .currency-unit').forEach(el => {
        el.textContent = currentPaintCurrency === 'AFN' ? '؋' : '$';
    });
    
    if (paintLastResults) {
        calculatePaint();
    }
    
    // ذخیره در localStorage
    localStorage.setItem('preferredPaintCurrency', type);
}

// حالت تاریک
function togglePaintDarkMode() {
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
function updatePaintExchangeRate() {
    const rateInput = document.getElementById('exchangeRate');
    if (rateInput) {
        paintExchangeRate = parseFloat(rateInput.value) || 85;
        if (paintLastResults) {
            calculatePaint();
        }
    }
}

// تغییر واحد طول
function changePaintLengthUnit() {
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

// به‌روزرسانی پریست رنگ
function updatePaintPreset() {
    const type = document.getElementById('paintType').value;
    const preset = paintPresets[type];
    
    if (preset) {
        document.getElementById('coveragePerLiter').value = preset.coverage;
    }
}

// ========== تابع اصلی محاسبه ==========

function calculatePaint() {
    console.log('محاسبه رنگ شروع شد...');
    
    // گرفتن مقادیر
    let wallLength = parseFloat(document.getElementById('wallLength')?.value) || 0;
    let wallHeight = parseFloat(document.getElementById('wallHeight')?.value) || 0;
    let subtractArea = parseFloat(document.getElementById('subtractArea')?.value) || 0;
    let quantity = parseFloat(document.getElementById('quantity')?.value) || 1;
    
    let numberOfCoats = parseFloat(document.getElementById('numberOfCoats')?.value) || 1;
    let coveragePerLiter = parseFloat(document.getElementById('coveragePerLiter')?.value) || 9.5;
    let wastePercent = parseFloat(document.getElementById('wastePercent')?.value) || 0;
    let paintRate = parseFloat(document.getElementById('paintRate')?.value) || 0;

    // تبدیل واحد طول به متر
    const unit = document.getElementById('lengthUnit')?.value || 'm';
    
    if (unit === 'cm') {
        wallLength = wallLength / 100;
        wallHeight = wallHeight / 100;
    } else if (unit === 'ft') {
        wallLength = wallLength / 3.28084;
        wallHeight = wallHeight / 3.28084;
    }

    // اعتبارسنجی
    if (wallLength <= 0 || wallHeight <= 0) {
        showPaintAlert(paintLanguages[currentPaintLanguage].error, 'error');
        return;
    }
    
    if (coveragePerLiter <= 0) {
        showPaintAlert(paintLanguages[currentPaintLanguage].error, 'error');
        return;
    }

    // محاسبه مساحت دیوار
    let wallArea = wallLength * wallHeight;
    
    // کم کردن مساحت در و پنجره
    wallArea = Math.max(0, wallArea - subtractArea);
    
    // مساحت نهایی با در نظر گرفتن تعداد دیوارها و لایه‌ها
    const totalArea = wallArea * quantity * numberOfCoats;
    
    // محاسبه مقدار رنگ با در نظر گرفتن ضایعات
    const paintLiters = (totalArea / coveragePerLiter) * (1 + wastePercent / 100);
    
    // تبدیل به گالن (۱ گالن = ۳.۷۸۵ لیتر)
    const paintGallons = paintLiters / 3.785;
    
    // محاسبه قیمت
    let cost;
    if (currentPaintCurrency === 'AFN') {
        cost = paintLiters * paintRate;
    } else {
        cost = (paintLiters * paintRate) / paintExchangeRate;
    }

    // ذخیره نتایج
    paintLastResults = {
        wallArea,
        totalArea,
        paintLiters,
        paintGallons,
        cost,
        paintRate,
        numberOfCoats,
        coveragePerLiter,
        wastePercent,
        quantity,
        subtractArea
    };

    console.log('نتایج رنگ:', paintLastResults);

    // به‌روزرسانی جداول
    updatePaintResultsTables(paintLastResults);
    
    showPaintAlert(paintLanguages[currentPaintLanguage].success, 'success');
}

// ========== به‌روزرسانی جداول ==========

function updatePaintResultsTables(results) {
    if (!results) return;
    
    // مساحت‌ها
    document.getElementById('areaM2Value').textContent = results.totalArea.toFixed(2);
    document.getElementById('areaFt2Value').textContent = (results.totalArea * 10.7639).toFixed(2);
    document.getElementById('areaYd2Value').textContent = (results.totalArea * 1.19599).toFixed(2);
    
    // مقدار رنگ
    document.getElementById('paintLitersValue').textContent = results.paintLiters.toFixed(2);
    document.getElementById('paintGallonsValue').textContent = results.paintGallons.toFixed(2);
    
    // قیمت
    document.getElementById('costValue').textContent = formatPaintCurrency(results.cost);
}

// ========== تبدیل واحدها ==========

let currentAreaUnit = 'm2';
let currentVolumeUnit = 'L';

function convertPaintUnits() {
    if (!paintLastResults) {
        showPaintAlert(paintLanguages[currentPaintLanguage].warning, 'warning');
        return;
    }
    
    // چرخش بین واحدهای مساحت
    const areaUnits = ['m2', 'ft2', 'yd2'];
    const nextAreaIndex = (areaUnits.indexOf(currentAreaUnit) + 1) % areaUnits.length;
    currentAreaUnit = areaUnits[nextAreaIndex];
    
    // چرخش بین واحدهای حجم
    const volumeUnits = ['L', 'gal'];
    const nextVolumeIndex = (volumeUnits.indexOf(currentVolumeUnit) + 1) % volumeUnits.length;
    currentVolumeUnit = volumeUnits[nextVolumeIndex];
    
    const areaConv = areaConversions[currentAreaUnit];
    const volumeConv = volumeConversions[currentVolumeUnit];
    
    const areaFactor = areaConv.factor;
    const volumeFactor = volumeConv.factor;
    
    // به‌روزرسانی نمایش
    document.getElementById('areaM2').textContent = areaConv.name[currentPaintLanguage];
    document.getElementById('areaFt2').textContent = areaConv.name[currentPaintLanguage];
    document.getElementById('areaYd2').textContent = areaConv.name[currentPaintLanguage];
    document.getElementById('paintLiters').textContent = volumeConv.name[currentPaintLanguage];
    document.getElementById('paintGallons').textContent = volumeConv.name[currentPaintLanguage];
    
    // به‌روزرسانی مقادیر
    document.getElementById('areaM2Value').textContent = (paintLastResults.totalArea * areaFactor).toFixed(2);
    document.getElementById('areaFt2Value').textContent = (paintLastResults.totalArea * areaFactor).toFixed(2);
    document.getElementById('areaYd2Value').textContent = (paintLastResults.totalArea * areaFactor).toFixed(2);
    
    if (currentVolumeUnit === 'L') {
        document.getElementById('paintLitersValue').textContent = paintLastResults.paintLiters.toFixed(2);
        document.getElementById('paintGallonsValue').textContent = paintLastResults.paintGallons.toFixed(2);
    } else {
        document.getElementById('paintLitersValue').textContent = (paintLastResults.paintLiters * 0.264172).toFixed(2);
        document.getElementById('paintGallonsValue').textContent = paintLastResults.paintGallons.toFixed(2);
    }
    
    showPaintAlert(`${paintLanguages[currentPaintLanguage].clickToConvert}`, 'info', 2000);
}

// ========== تاریخچه ==========

function showPaintHistory() {
    const saved = JSON.parse(localStorage.getItem('paintCalculations') || '[]');
    const modalBody = document.getElementById('paintHistoryModalBody');
    const modalTitle = document.getElementById('historyModalTitle');
    
    if (!modalBody) return;
    
    if (modalTitle) {
        modalTitle.textContent = paintLanguages[currentPaintLanguage].history;
    }
    
    if (saved.length === 0) {
        modalBody.innerHTML = `<p class="text-center text-muted my-3">${paintLanguages[currentPaintLanguage].noHistory}</p>`;
    } else {
        let html = '';
        saved.slice().reverse().forEach((calc, index) => {
            const actualIndex = saved.length - 1 - index;
            const date = calc.date || new Date().toLocaleString();
            html += `
                <div class="history-item" onclick="loadPaintHistoryItem(${actualIndex})">
                    <div>
                        <small class="text-muted">${date}</small>
                        <div><strong>${calc.results?.totalArea?.toFixed(2) || 0} m²</strong></div>
                        <div><small>${calc.results?.paintLiters?.toFixed(2) || 0} L</small></div>
                    </div>
                    <div class="text-left">
                        <span class="badge" style="background-color: #9b59b6;">${calc.currency || 'AFN'}</span>
                        <div>${formatPaintCurrency(calc.results?.cost || 0)}</div>
                    </div>
                </div>
            `;
        });
        modalBody.innerHTML = html;
    }
    
    // نمایش مودال با Bootstrap
    try {
        const modal = new bootstrap.Modal(document.getElementById('paintHistoryModal'));
        modal.show();
    } catch (e) {
        console.error('خطا در نمایش مودال:', e);
    }
}

function loadPaintHistoryItem(index) {
    const saved = JSON.parse(localStorage.getItem('paintCalculations') || '[]');
    const calc = saved[index];
    
    if (!calc || !calc.results) return;
    
    // بستن مودال
    try {
        const modal = bootstrap.Modal.getInstance(document.getElementById('paintHistoryModal'));
        if (modal) modal.hide();
    } catch (e) {
        console.error('خطا در بستن مودال:', e);
    }
    
    // تنظیم واحد پول
    if (calc.currency === 'USD' && currentPaintCurrency === 'AFN') {
        document.getElementById('paintCurrencySelect').value = 'USD';
        changePaintCurrencyType('USD');
    } else if (calc.currency === 'AFN' && currentPaintCurrency === 'USD') {
        document.getElementById('paintCurrencySelect').value = 'AFN';
        changePaintCurrencyType('AFN');
    }
    
    paintLastResults = calc.results;
    updatePaintResultsTables(paintLastResults);
    
    showPaintAlert(paintLanguages[currentPaintLanguage].loaded, 'success');
}

function savePaintCalculation() {
    if (!paintLastResults) {
        showPaintAlert(paintLanguages[currentPaintLanguage].warning, 'warning');
        return;
    }
    
    const saved = JSON.parse(localStorage.getItem('paintCalculations') || '[]');
    const calculation = {
        date: new Date().toLocaleString(currentPaintLanguage === 'eng' ? 'en-US' : 'fa-IR'),
        results: { ...paintLastResults },
        currency: currentPaintCurrency
    };
    
    saved.push(calculation);
    
    // محدود کردن به 30 مورد آخر
    if (saved.length > 30) {
        saved.splice(0, saved.length - 30);
    }
    
    localStorage.setItem('paintCalculations', JSON.stringify(saved));
    showPaintAlert(paintLanguages[currentPaintLanguage].saved, 'success');
}

// ========== PDF ==========

function generatePaintPDF() {
    if (!paintLastResults) {
        showPaintAlert(paintLanguages[currentPaintLanguage].warning, 'warning');
        return;
    }
    
    if (typeof html2pdf === 'undefined') {
        showPaintAlert(paintLanguages[currentPaintLanguage].pdfError, 'error');
        return;
    }
    
    const element = document.getElementById('calculator-card');
    if (!element) return;
    
    const opt = {
        margin: [0.5, 0.5, 0.5, 0.5],
        filename: `paint_calculation_${new Date().getTime()}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, logging: false },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    };
    
    showPaintAlert(paintLanguages[currentPaintLanguage].loading, 'info', 2000);
    
    try {
        html2pdf().set(opt).from(element).save();
    } catch (error) {
        console.error('خطا در ساخت PDF:', error);
        showPaintAlert(paintLanguages[currentPaintLanguage].pdfError, 'error');
    }
}

// ========== اشتراک‌گذاری ==========

function sharePaintResults() {
    if (!paintLastResults) {
        showPaintAlert(paintLanguages[currentPaintLanguage].warning, 'warning');
        return;
    }
    
    const trans = paintLanguages[currentPaintLanguage];
    
    const text = `
🎨 ${trans.appTitle}
📅 ${new Date().toLocaleString()}
==================
📏 ${trans.area} (m²): ${paintLastResults.totalArea.toFixed(2)} m²
📏 ${trans.area} (ft²): ${(paintLastResults.totalArea * 10.7639).toFixed(2)} ft²
📏 ${trans.area} (yd²): ${(paintLastResults.totalArea * 1.19599).toFixed(2)} yd²
==================
🖌️ ${trans.paintRequired} (L): ${paintLastResults.paintLiters.toFixed(2)} L
🖌️ ${trans.paintRequired} (gal): ${paintLastResults.paintGallons.toFixed(2)} gal
==================
💰 ${trans.cost}: ${formatPaintCurrency(paintLastResults.cost)}
==================
📱 ${trans.appTitle}
    `;
    
    if (navigator.share) {
        navigator.share({
            title: trans.appTitle,
            text: text
        }).catch(() => copyPaintToClipboard(text));
    } else {
        copyPaintToClipboard(text);
    }
}

function copyPaintToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            showPaintAlert(paintLanguages[currentPaintLanguage].copied, 'success');
        }).catch(() => {
            fallbackPaintCopy(text);
        });
    } else {
        fallbackPaintCopy(text);
    }
}

function fallbackPaintCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    
    try {
        document.execCommand('copy');
        showPaintAlert(paintLanguages[currentPaintLanguage].copied, 'success');
    } catch (err) {
        prompt(paintLanguages[currentPaintLanguage].info, text);
    }
    
    document.body.removeChild(textarea);
}

// ========== مقداردهی اولیه ==========

document.addEventListener('DOMContentLoaded', function() {
    console.log('صفحه رنگ کاملاً بارگذاری شد');
    
    // شروع تایمر
    updatePaintTime();
    setInterval(updatePaintTime, 1000);
    
    // تنظیم رویدادها
    setupPaintEventListeners();
    
    // بارگذاری زبان ذخیره شده
    const savedLang = localStorage.getItem('preferredPaintLanguage');
    if (savedLang && paintLanguages[savedLang]) {
        document.getElementById('paintLanguageSelect').value = savedLang;
        changePaintLanguage(savedLang);
    }
    
    // بارگذاری واحد پول ذخیره شده
    const savedCurrency = localStorage.getItem('preferredPaintCurrency');
    if (savedCurrency) {
        document.getElementById('paintCurrencySelect').value = savedCurrency;
        changePaintCurrencyType(savedCurrency);
    }
    
    // محاسبۀ اولیه
    setTimeout(() => {
        calculatePaint();
        
        // بارگذاری آخرین محاسبه
        try {
            const saved = JSON.parse(localStorage.getItem('paintCalculations') || '[]');
            if (saved.length > 0) {
                const last = saved[saved.length - 1];
                if (last && last.currency && last.currency !== currentPaintCurrency) {
                    document.getElementById('paintCurrencySelect').value = last.currency;
                    changePaintCurrencyType(last.currency);
                }
            }
        } catch (e) {
            console.error('خطا در بارگذاری تاریخچه:', e);
        }
    }, 200);
});

function setupPaintEventListeners() {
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
                calculatePaint();
            }
        });
    });
    
    // ذخیره انتخاب واحد پول
    const currencySelect = document.getElementById('paintCurrencySelect');
    if (currencySelect) {
        currencySelect.addEventListener('change', function() {
            localStorage.setItem('preferredPaintCurrency', this.value);
        });
    }
    
    // تغییر پریست با انتخاب نوع رنگ
    const paintTypeSelect = document.getElementById('paintType');
    if (paintTypeSelect) {
        paintTypeSelect.addEventListener('change', updatePaintPreset);
    }
}

// ========== توابع سراسری برای فراخوانی از HTML ==========
window.togglePaintDarkMode = togglePaintDarkMode;
window.updatePaintExchangeRate = updatePaintExchangeRate;
window.changePaintCurrencyType = changePaintCurrencyType;
window.changePaintLengthUnit = changePaintLengthUnit;
window.updatePaintPreset = updatePaintPreset;
window.calculatePaint = calculatePaint;
window.convertPaintUnits = convertPaintUnits;
window.showPaintHistory = showPaintHistory;
window.loadPaintHistoryItem = loadPaintHistoryItem;
window.savePaintCalculation = savePaintCalculation;
window.generatePaintPDF = generatePaintPDF;
window.sharePaintResults = sharePaintResults;
window.changePaintLanguage = changePaintLanguage;