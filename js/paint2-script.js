// ========== متغیرهای سراسری ==========
let currentPaint2Currency = 'AFN';
let paint2ExchangeRate = 85;
let paint2LastResults = null;

// پریست‌های نوع رنگ
const paint2Presets = {
    plastic: { coverage: 9.5, name: { prs: 'رنگ پلاستیک', pus: 'پلاستیکي رنګ', eng: 'Plastic Paint' } },
    oil: { coverage: 11, name: { prs: 'رنگ روغنی', pus: 'تېلین رنګ', eng: 'Oil Paint' } },
    acrylic: { coverage: 10, name: { prs: 'رنگ اکریلیک', pus: 'اکریلیک رنګ', eng: 'Acrylic Paint' } },
    enamel: { coverage: 12, name: { prs: 'رنگ مینا', pus: 'مینا رنګ', eng: 'Enamel Paint' } }
};

// نرخ‌های تبدیل واحد مساحت
const areaConversions = {
    'm2': { factor: 1, name: { prs: 'm²', pus: 'm²', eng: 'm²' } },
    'ft2': { factor: 10.7639, name: { prs: 'ft²', pus: 'ft²', eng: 'ft²' } },
    'yd2': { factor: 1.19599, name: { prs: 'yd²', pus: 'yd²', eng: 'yd²' } }
};

// ========== توابع کمکی ==========

// نمایش زمان فعلی
function updatePaint2Time() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const ampm = hours >= 12 ? 
        (currentPaint2Language === 'eng' ? 'PM' : (currentPaint2Language === 'pus' ? 'غ.م' : 'ب.ظ')) : 
        (currentPaint2Language === 'eng' ? 'AM' : (currentPaint2Language === 'pus' ? 'غ.و' : 'ق.ظ'));
    const hour12 = hours % 12 || 12;
    const timeString = `${hour12}:${minutes.toString().padStart(2, '0')} ${ampm}`;
    const timeElement = document.getElementById('currentTime');
    if (timeElement) timeElement.textContent = timeString;
}

// نمایش هشدار
function showPaint2Alert(message, type = 'info', duration = 3000) {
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
function formatPaint2Currency(amount) {
    if (amount === undefined || amount === null) return '-';
    if (currentPaint2Currency === 'AFN') {
        return amount.toFixed(2) + ' ؋';
    } else {
        return '$' + amount.toFixed(2);
    }
}

// ========== توابع اصلی ==========

// تغییر نوع واحد پول
function changePaint2CurrencyType(type) {
    currentPaint2Currency = type;
    
    // به‌روزرسانی نمادها
    document.querySelectorAll('.currency-symbol, .currency-unit').forEach(el => {
        el.textContent = currentPaint2Currency === 'AFN' ? '؋' : '$';
    });
    
    if (paint2LastResults) {
        calculatePaint2();
    }
    
    // ذخیره در localStorage
    localStorage.setItem('preferredPaint2Currency', type);
}

// حالت تاریک
function togglePaint2DarkMode() {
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
function updatePaint2ExchangeRate() {
    const rateInput = document.getElementById('exchangeRate');
    if (rateInput) {
        paint2ExchangeRate = parseFloat(rateInput.value) || 85;
        if (paint2LastResults) {
            calculatePaint2();
        }
    }
}

// تغییر واحد طول
function changePaint2LengthUnit() {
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
function updatePaint2Preset() {
    const type = document.getElementById('paintType').value;
    const preset = paint2Presets[type];
    
    if (preset) {
        document.getElementById('coveragePerLiter').value = preset.coverage;
    }
}

// ========== تابع اصلی محاسبه ==========

function calculatePaint2() {
    console.log('محاسبه رنگ (نسخه دوم) شروع شد...');
    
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
        showPaint2Alert(paint2Languages[currentPaint2Language].error, 'error');
        return;
    }
    
    if (coveragePerLiter <= 0) {
        showPaint2Alert(paint2Languages[currentPaint2Language].error, 'error');
        return;
    }

    // محاسبه مساحت یک دیوار
    let wallArea = wallLength * wallHeight;
    
    // کم کردن مساحت در و پنجره
    wallArea = Math.max(0, wallArea - subtractArea);
    
    // مساحت نهایی با در نظر گرفتن تعداد و لایه‌ها
    const totalArea = wallArea * quantity * numberOfCoats;
    
    // محاسبه مقدار رنگ با در نظر گرفتن ضایعات
    const paintLiters = (totalArea / coveragePerLiter) * (1 + wastePercent / 100);
    
    // محاسبه قیمت
    let cost;
    if (currentPaint2Currency === 'AFN') {
        cost = paintLiters * paintRate;
    } else {
        cost = (paintLiters * paintRate) / paint2ExchangeRate;
    }

    // ذخیره نتایج
    paint2LastResults = {
        wallArea,
        totalArea,
        paintLiters,
        cost,
        paintRate,
        numberOfCoats,
        coveragePerLiter,
        wastePercent,
        quantity,
        subtractArea
    };

    console.log('نتایج رنگ (نسخه دوم):', paint2LastResults);

    // به‌روزرسانی جدول
    updatePaint2ResultsTables(paint2LastResults);
    
    showPaint2Alert(paint2Languages[currentPaint2Language].success, 'success');
}

// ========== به‌روزرسانی جدول ==========

function updatePaint2ResultsTables(results) {
    if (!results) return;
    
    document.getElementById('areaValue').textContent = results.totalArea.toFixed(2);
    document.getElementById('paintValue').textContent = results.paintLiters.toFixed(2);
    document.getElementById('costValue').textContent = formatPaint2Currency(results.cost);
}

// ========== تبدیل واحدها ==========

let currentPaint2AreaUnit = 'm2';

function convertPaint2Units() {
    if (!paint2LastResults) {
        showPaint2Alert(paint2Languages[currentPaint2Language].warning, 'warning');
        return;
    }
    
    const units = ['m2', 'ft2', 'yd2'];
    const nextIndex = (units.indexOf(currentPaint2AreaUnit) + 1) % units.length;
    currentPaint2AreaUnit = units[nextIndex];
    
    const conv = areaConversions[currentPaint2AreaUnit];
    const unitName = conv.name[currentPaint2Language];
    const factor = conv.factor;
    
    // به‌روزرسانی نمایش واحد
    document.getElementById('areaUnit').textContent = unitName;
    
    // به‌روزرسانی مقادیر
    document.getElementById('areaValue').textContent = (paint2LastResults.totalArea * factor).toFixed(2);
    
    // به‌روزرسانی بج‌ها
    const badges = document.querySelectorAll('.unit-badge');
    badges.forEach(badge => {
        badge.textContent = unitName;
    });
    
    showPaint2Alert(`${paint2Languages[currentPaint2Language].clickToConvert}: ${unitName}`, 'info', 2000);
}

// ========== تاریخچه ==========

function showPaint2History() {
    const saved = JSON.parse(localStorage.getItem('paint2Calculations') || '[]');
    const modalBody = document.getElementById('paint2HistoryModalBody');
    const modalTitle = document.getElementById('historyModalTitle');
    
    if (!modalBody) return;
    
    if (modalTitle) {
        modalTitle.textContent = paint2Languages[currentPaint2Language].history;
    }
    
    if (saved.length === 0) {
        modalBody.innerHTML = `<p class="text-center text-muted my-3">${paint2Languages[currentPaint2Language].noHistory}</p>`;
    } else {
        let html = '';
        saved.slice().reverse().forEach((calc, index) => {
            const actualIndex = saved.length - 1 - index;
            const date = calc.date || new Date().toLocaleString();
            html += `
                <div class="history-item" onclick="loadPaint2HistoryItem(${actualIndex})">
                    <div>
                        <small class="text-muted">${date}</small>
                        <div><strong>${calc.results?.totalArea?.toFixed(2) || 0} m²</strong></div>
                        <div><small>${calc.results?.paintLiters?.toFixed(2) || 0} L</small></div>
                    </div>
                    <div class="text-left">
                        <span class="badge" style="background-color: #e67e22;">${calc.currency || 'AFN'}</span>
                        <div>${formatPaint2Currency(calc.results?.cost || 0)}</div>
                    </div>
                </div>
            `;
        });
        modalBody.innerHTML = html;
    }
    
    // نمایش مودال با Bootstrap
    try {
        const modal = new bootstrap.Modal(document.getElementById('paint2HistoryModal'));
        modal.show();
    } catch (e) {
        console.error('خطا در نمایش مودال:', e);
    }
}

function loadPaint2HistoryItem(index) {
    const saved = JSON.parse(localStorage.getItem('paint2Calculations') || '[]');
    const calc = saved[index];
    
    if (!calc || !calc.results) return;
    
    // بستن مودال
    try {
        const modal = bootstrap.Modal.getInstance(document.getElementById('paint2HistoryModal'));
        if (modal) modal.hide();
    } catch (e) {
        console.error('خطا در بستن مودال:', e);
    }
    
    // تنظیم واحد پول
    if (calc.currency === 'USD' && currentPaint2Currency === 'AFN') {
        document.getElementById('paint2CurrencySelect').value = 'USD';
        changePaint2CurrencyType('USD');
    } else if (calc.currency === 'AFN' && currentPaint2Currency === 'USD') {
        document.getElementById('paint2CurrencySelect').value = 'AFN';
        changePaint2CurrencyType('AFN');
    }
    
    paint2LastResults = calc.results;
    updatePaint2ResultsTables(paint2LastResults);
    
    showPaint2Alert(paint2Languages[currentPaint2Language].loaded, 'success');
}

function savePaint2Calculation() {
    if (!paint2LastResults) {
        showPaint2Alert(paint2Languages[currentPaint2Language].warning, 'warning');
        return;
    }
    
    const saved = JSON.parse(localStorage.getItem('paint2Calculations') || '[]');
    const calculation = {
        date: new Date().toLocaleString(currentPaint2Language === 'eng' ? 'en-US' : 'fa-IR'),
        results: { ...paint2LastResults },
        currency: currentPaint2Currency
    };
    
    saved.push(calculation);
    
    // محدود کردن به 30 مورد آخر
    if (saved.length > 30) {
        saved.splice(0, saved.length - 30);
    }
    
    localStorage.setItem('paint2Calculations', JSON.stringify(saved));
    showPaint2Alert(paint2Languages[currentPaint2Language].saved, 'success');
}

// ========== PDF ==========

function generatePaint2PDF() {
    if (!paint2LastResults) {
        showPaint2Alert(paint2Languages[currentPaint2Language].warning, 'warning');
        return;
    }
    
    if (typeof html2pdf === 'undefined') {
        showPaint2Alert(paint2Languages[currentPaint2Language].pdfError, 'error');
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
    
    showPaint2Alert(paint2Languages[currentPaint2Language].loading, 'info', 2000);
    
    try {
        html2pdf().set(opt).from(element).save();
    } catch (error) {
        console.error('خطا در ساخت PDF:', error);
        showPaint2Alert(paint2Languages[currentPaint2Language].pdfError, 'error');
    }
}

// ========== اشتراک‌گذاری ==========

function sharePaint2Results() {
    if (!paint2LastResults) {
        showPaint2Alert(paint2Languages[currentPaint2Language].warning, 'warning');
        return;
    }
    
    const trans = paint2Languages[currentPaint2Language];
    
    const text = `
🎨 ${trans.appTitle}
📅 ${new Date().toLocaleString()}
==================
📏 ${trans.area}: ${paint2LastResults.totalArea.toFixed(2)} m²
🖌️ ${trans.paint}: ${paint2LastResults.paintLiters.toFixed(2)} ${trans.liters}
💰 ${trans.cost}: ${formatPaint2Currency(paint2LastResults.cost)}
==================
📱 ${trans.appTitle}
    `;
    
    if (navigator.share) {
        navigator.share({
            title: trans.appTitle,
            text: text
        }).catch(() => copyPaint2ToClipboard(text));
    } else {
        copyPaint2ToClipboard(text);
    }
}

function copyPaint2ToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            showPaint2Alert(paint2Languages[currentPaint2Language].copied, 'success');
        }).catch(() => {
            fallbackPaint2Copy(text);
        });
    } else {
        fallbackPaint2Copy(text);
    }
}

function fallbackPaint2Copy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    
    try {
        document.execCommand('copy');
        showPaint2Alert(paint2Languages[currentPaint2Language].copied, 'success');
    } catch (err) {
        prompt(paint2Languages[currentPaint2Language].info, text);
    }
    
    document.body.removeChild(textarea);
}

// ========== مقداردهی اولیه ==========

document.addEventListener('DOMContentLoaded', function() {
    console.log('صفحه رنگ (نسخه دوم) کاملاً بارگذاری شد');
    
    // شروع تایمر
    updatePaint2Time();
    setInterval(updatePaint2Time, 1000);
    
    // تنظیم رویدادها
    setupPaint2EventListeners();
    
    // بارگذاری زبان ذخیره شده
    const savedLang = localStorage.getItem('preferredPaint2Language');
    if (savedLang && paint2Languages[savedLang]) {
        document.getElementById('paint2LanguageSelect').value = savedLang;
        changePaint2Language(savedLang);
    }
    
    // بارگذاری واحد پول ذخیره شده
    const savedCurrency = localStorage.getItem('preferredPaint2Currency');
    if (savedCurrency) {
        document.getElementById('paint2CurrencySelect').value = savedCurrency;
        changePaint2CurrencyType(savedCurrency);
    }
    
    // محاسبۀ اولیه
    setTimeout(() => {
        calculatePaint2();
        
        // بارگذاری آخرین محاسبه
        try {
            const saved = JSON.parse(localStorage.getItem('paint2Calculations') || '[]');
            if (saved.length > 0) {
                const last = saved[saved.length - 1];
                if (last && last.currency && last.currency !== currentPaint2Currency) {
                    document.getElementById('paint2CurrencySelect').value = last.currency;
                    changePaint2CurrencyType(last.currency);
                }
            }
        } catch (e) {
            console.error('خطا در بارگذاری تاریخچه:', e);
        }
    }, 200);
});

function setupPaint2EventListeners() {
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
                calculatePaint2();
            }
        });
    });
    
    // ذخیره انتخاب واحد پول
    const currencySelect = document.getElementById('paint2CurrencySelect');
    if (currencySelect) {
        currencySelect.addEventListener('change', function() {
            localStorage.setItem('preferredPaint2Currency', this.value);
        });
    }
    
    // تغییر پریست با انتخاب نوع رنگ
    const paintTypeSelect = document.getElementById('paintType');
    if (paintTypeSelect) {
        paintTypeSelect.addEventListener('change', updatePaint2Preset);
    }
}

// ========== توابع سراسری برای فراخوانی از HTML ==========
window.togglePaint2DarkMode = togglePaint2DarkMode;
window.updatePaint2ExchangeRate = updatePaint2ExchangeRate;
window.changePaint2CurrencyType = changePaint2CurrencyType;
window.changePaint2LengthUnit = changePaint2LengthUnit;
window.updatePaint2Preset = updatePaint2Preset;
window.calculatePaint2 = calculatePaint2;
window.convertPaint2Units = convertPaint2Units;
window.showPaint2History = showPaint2History;
window.loadPaint2HistoryItem = loadPaint2HistoryItem;
window.savePaint2Calculation = savePaint2Calculation;
window.generatePaint2PDF = generatePaint2PDF;
window.sharePaint2Results = sharePaint2Results;
window.changePaint2Language = changePaint2Language;