// ========== متغیرهای سراسری ==========
let currentWaterTankCurrency = 'AFN'; // برای سازگاری
let waterTankLastResults = null;
let currentTankType = 'cylindrical';

// نرخ‌های تبدیل واحد حجم
const waterTankVolumeConversions = {
    'm3': { factor: 1, name: { prs: 'm³', pus: 'm³', eng: 'm³' } },
    'ft3': { factor: 35.315, name: { prs: 'ft³', pus: 'ft³', eng: 'ft³' } },
    'yd3': { factor: 1.308, name: { prs: 'yd³', pus: 'yd³', eng: 'yd³' } },
    'brass': { factor: 0.1, name: { prs: 'brass', pus: 'brass', eng: 'brass' } }
};

// ثابت‌های تبدیل
const LITERS_PER_CUBIC_METER = 1000;
const GALLONS_PER_CUBIC_METER = 264.172;

// ========== توابع کمکی ==========

// نمایش زمان فعلی
function updateWaterTankTime() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const ampm = hours >= 12 ? 
        (currentWaterTankLanguage === 'eng' ? 'PM' : (currentWaterTankLanguage === 'pus' ? 'غ.م' : 'ب.ظ')) : 
        (currentWaterTankLanguage === 'eng' ? 'AM' : (currentWaterTankLanguage === 'pus' ? 'غ.و' : 'ق.ظ'));
    const hour12 = hours % 12 || 12;
    const timeString = `${hour12}:${minutes.toString().padStart(2, '0')} ${ampm}`;
    const timeElement = document.getElementById('currentTime');
    if (timeElement) timeElement.textContent = timeString;
}

// نمایش هشدار
function showWaterTankAlert(message, type = 'info', duration = 3000) {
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

// فرمت قیمت (برای سازگاری)
function formatWaterTankCurrency(amount) {
    return amount?.toFixed(2) || '-';
}

// ========== توابع اصلی ==========

// تغییر نوع مخزن
function changeTankType() {
    const type = document.getElementById('tankType').value;
    currentTankType = type;
    
    const diameterContainer = document.getElementById('diameterContainer');
    const lengthContainer = document.getElementById('lengthContainer');
    const widthContainer = document.getElementById('widthContainer');
    const heightContainer = document.getElementById('heightContainer');
    const radiusContainer = document.getElementById('radiusContainer');
    
    if (type === 'cylindrical') {
        diameterContainer.style.display = 'block';
        lengthContainer.style.display = 'none';
        widthContainer.style.display = 'none';
        heightContainer.style.display = 'block';
        radiusContainer.style.display = 'block';
    } else if (type === 'rectangular') {
        diameterContainer.style.display = 'none';
        lengthContainer.style.display = 'block';
        widthContainer.style.display = 'block';
        heightContainer.style.display = 'block';
        radiusContainer.style.display = 'none';
    } else if (type === 'spherical') {
        diameterContainer.style.display = 'block';
        lengthContainer.style.display = 'none';
        widthContainer.style.display = 'none';
        heightContainer.style.display = 'none'; // برای کره، ارتفاع معنی ندارد
        radiusContainer.style.display = 'block';
    }
    
    // به‌روزرسانی عنوان
    const tankDimensionsTitle = document.getElementById('tankDimensionsTitle');
    if (type === 'cylindrical') {
        tankDimensionsTitle.innerHTML = '<i class="fas fa-arrows-alt-h me-2"></i> ' + waterTankLanguages[currentWaterTankLanguage].cylindrical + ' ' + waterTankLanguages[currentWaterTankLanguage].dimensions;
    } else if (type === 'rectangular') {
        tankDimensionsTitle.innerHTML = '<i class="fas fa-arrows-alt-h me-2"></i> ' + waterTankLanguages[currentWaterTankLanguage].rectangular + ' ' + waterTankLanguages[currentWaterTankLanguage].dimensions;
    } else if (type === 'spherical') {
        tankDimensionsTitle.innerHTML = '<i class="fas fa-arrows-alt-h me-2"></i> ' + waterTankLanguages[currentWaterTankLanguage].spherical + ' ' + waterTankLanguages[currentWaterTankLanguage].dimensions;
    }
    
    // محاسبه مجدد
    calculateWaterTank();
}

// تغییر واحد طول
function changeWaterTankLengthUnit() {
    const unit = document.getElementById('lengthUnit');
    if (!unit) return;
    
    const unitValue = unit.value;
    const unitElements = document.querySelectorAll('.unit-length');
    
    // تغییر متن واحد
    let unitText = 'm';
    if (unitValue === 'cm') unitText = 'cm';
    else if (unitValue === 'ft') unitText = 'ft';
    
    unitElements.forEach(el => el.textContent = unitText);
    
    // به‌روزرسانی شعاع
    updateRadius();
}

// به‌روزرسانی شعاع
function updateRadius() {
    const diameter = parseFloat(document.getElementById('tankDiameter')?.value) || 0;
    const unit = document.getElementById('lengthUnit')?.value || 'm';
    
    let radius = diameter / 2;
    let unitText = 'm';
    
    if (unit === 'cm') unitText = 'cm';
    else if (unit === 'ft') unitText = 'ft';
    
    document.getElementById('radius').textContent = radius.toFixed(2) + ' ' + unitText;
}

// ========== تابع اصلی محاسبه ==========

function calculateWaterTank() {
    console.log('محاسبه مخزن آب شروع شد...');
    
    let volumeM3 = 0;
    const unit = document.getElementById('lengthUnit')?.value || 'm';
    
    if (currentTankType === 'cylindrical') {
        // مخزن استوانه‌ای: V = π × r² × h
        let diameter = parseFloat(document.getElementById('tankDiameter')?.value) || 0;
        let height = parseFloat(document.getElementById('tankHeight')?.value) || 0;
        
        // تبدیل واحد به متر
        if (unit === 'cm') {
            diameter = diameter / 100;
            height = height / 100;
        } else if (unit === 'ft') {
            diameter = diameter / 3.28084;
            height = height / 3.28084;
        }
        
        const radius = diameter / 2;
        volumeM3 = Math.PI * Math.pow(radius, 2) * height;
        
        // به‌روزرسانی شعاع نمایشی
        const radiusDisplay = diameter / 2;
        const unitText = unit === 'm' ? 'm' : (unit === 'cm' ? 'cm' : 'ft');
        document.getElementById('radius').textContent = radiusDisplay.toFixed(2) + ' ' + unitText;
        
    } else if (currentTankType === 'rectangular') {
        // مخزن مستطیلی: V = L × w × h
        let length = parseFloat(document.getElementById('tankLength')?.value) || 0;
        let width = parseFloat(document.getElementById('tankWidth')?.value) || 0;
        let height = parseFloat(document.getElementById('tankHeight')?.value) || 0;
        
        // تبدیل واحد به متر
        if (unit === 'cm') {
            length = length / 100;
            width = width / 100;
            height = height / 100;
        } else if (unit === 'ft') {
            length = length / 3.28084;
            width = width / 3.28084;
            height = height / 3.28084;
        }
        
        volumeM3 = length * width * height;
        
    } else if (currentTankType === 'spherical') {
        // مخزن کروی: V = (4/3) × π × r³
        let diameter = parseFloat(document.getElementById('tankDiameter')?.value) || 0;
        
        // تبدیل واحد به متر
        if (unit === 'cm') {
            diameter = diameter / 100;
        } else if (unit === 'ft') {
            diameter = diameter / 3.28084;
        }
        
        const radius = diameter / 2;
        volumeM3 = (4/3) * Math.PI * Math.pow(radius, 3);
        
        // به‌روزرسانی شعاع نمایشی
        const radiusDisplay = diameter / 2;
        const unitText = unit === 'm' ? 'm' : (unit === 'cm' ? 'cm' : 'ft');
        document.getElementById('radius').textContent = radiusDisplay.toFixed(2) + ' ' + unitText;
    }

    // اعتبارسنجی
    if (volumeM3 <= 0) {
        showWaterTankAlert(waterTankLanguages[currentWaterTankLanguage].error, 'error');
        return;
    }

    // محاسبه لیتر و گالن
    const liters = volumeM3 * LITERS_PER_CUBIC_METER;
    const gallons = volumeM3 * GALLONS_PER_CUBIC_METER;

    // ذخیره نتایج
    waterTankLastResults = {
        volumeM3,
        liters,
        gallons,
        tankType: currentTankType
    };

    console.log('نتایج مخزن آب:', waterTankLastResults);

    // به‌روزرسانی جدول
    updateWaterTankResultsTables(waterTankLastResults);
    
    showWaterTankAlert(waterTankLanguages[currentWaterTankLanguage].success, 'success');
}

// ========== به‌روزرسانی جدول ==========

function updateWaterTankResultsTables(results) {
    if (!results) return;
    
    document.getElementById('volume').textContent = results.volumeM3.toFixed(3);
    document.getElementById('liters').textContent = results.liters.toFixed(0);
    document.getElementById('gallons').textContent = results.gallons.toFixed(1);
}

// ========== تبدیل واحدها ==========

let currentWaterTankVolumeUnit = 'm3';

function convertWaterTankUnits() {
    if (!waterTankLastResults) {
        showWaterTankAlert(waterTankLanguages[currentWaterTankLanguage].warning, 'warning');
        return;
    }
    
    const units = ['m3', 'ft3', 'yd3', 'brass'];
    const nextIndex = (units.indexOf(currentWaterTankVolumeUnit) + 1) % units.length;
    currentWaterTankVolumeUnit = units[nextIndex];
    
    const conv = waterTankVolumeConversions[currentWaterTankVolumeUnit];
    const unitName = conv.name[currentWaterTankLanguage];
    const factor = conv.factor;
    
    // به‌روزرسانی نمایش واحد در جدول
    document.querySelectorAll('.volume-unit').forEach(el => {
        el.textContent = unitName;
    });
    
    // به‌روزرسانی مقدار حجم
    document.getElementById('volume').textContent = (waterTankLastResults.volumeM3 * factor).toFixed(3);
    
    // به‌روزرسانی بج‌ها
    const badges = document.querySelectorAll('.unit-badge');
    badges.forEach(badge => {
        badge.textContent = unitName;
    });
    
    showWaterTankAlert(`${waterTankLanguages[currentWaterTankLanguage].clickToConvert}: ${unitName}`, 'info', 2000);
}

// ========== تاریخچه ==========

function showWaterTankHistory() {
    const saved = JSON.parse(localStorage.getItem('waterTankCalculations') || '[]');
    const modalBody = document.getElementById('waterTankHistoryModalBody');
    const modalTitle = document.getElementById('historyModalTitle');
    
    if (!modalBody) return;
    
    if (modalTitle) {
        modalTitle.textContent = waterTankLanguages[currentWaterTankLanguage].history;
    }
    
    if (saved.length === 0) {
        modalBody.innerHTML = `<p class="text-center text-muted my-3">${waterTankLanguages[currentWaterTankLanguage].noHistory}</p>`;
    } else {
        let html = '';
        saved.slice().reverse().forEach((calc, index) => {
            const actualIndex = saved.length - 1 - index;
            const date = calc.date || new Date().toLocaleString();
            html += `
                <div class="history-item" onclick="loadWaterTankHistoryItem(${actualIndex})">
                    <div>
                        <small class="text-muted">${date}</small>
                        <div><strong>${calc.results?.volumeM3?.toFixed(2) || 0} m³</strong></div>
                        <div><small>${(calc.results?.liters / 1000)?.toFixed(1) || 0} m³</small></div>
                    </div>
                    <div class="text-left">
                        <span class="badge" style="background-color: #00b4d8;">${calc.type || 'Cyl'}</span>
                    </div>
                </div>
            `;
        });
        modalBody.innerHTML = html;
    }
    
    // نمایش مودال با Bootstrap
    try {
        const modal = new bootstrap.Modal(document.getElementById('waterTankHistoryModal'));
        modal.show();
    } catch (e) {
        console.error('خطا در نمایش مودال:', e);
    }
}

function loadWaterTankHistoryItem(index) {
    const saved = JSON.parse(localStorage.getItem('waterTankCalculations') || '[]');
    const calc = saved[index];
    
    if (!calc || !calc.results) return;
    
    // بستن مودال
    try {
        const modal = bootstrap.Modal.getInstance(document.getElementById('waterTankHistoryModal'));
        if (modal) modal.hide();
    } catch (e) {
        console.error('خطا در بستن مودال:', e);
    }
    
    waterTankLastResults = calc.results;
    updateWaterTankResultsTables(waterTankLastResults);
    
    showWaterTankAlert(waterTankLanguages[currentWaterTankLanguage].loaded, 'success');
}

function saveWaterTankCalculation() {
    if (!waterTankLastResults) {
        showWaterTankAlert(waterTankLanguages[currentWaterTankLanguage].warning, 'warning');
        return;
    }
    
    const saved = JSON.parse(localStorage.getItem('waterTankCalculations') || '[]');
    const calculation = {
        date: new Date().toLocaleString(currentWaterTankLanguage === 'eng' ? 'en-US' : 'fa-IR'),
        results: { ...waterTankLastResults },
        type: currentTankType === 'cylindrical' ? 'Cyl' : (currentTankType === 'rectangular' ? 'Rec' : 'Sph')
    };
    
    saved.push(calculation);
    
    // محدود کردن به 30 مورد آخر
    if (saved.length > 30) {
        saved.splice(0, saved.length - 30);
    }
    
    localStorage.setItem('waterTankCalculations', JSON.stringify(saved));
    showWaterTankAlert(waterTankLanguages[currentWaterTankLanguage].saved, 'success');
}

// ========== PDF ==========

function generateWaterTankPDF() {
    if (!waterTankLastResults) {
        showWaterTankAlert(waterTankLanguages[currentWaterTankLanguage].warning, 'warning');
        return;
    }
    
    if (typeof html2pdf === 'undefined') {
        showWaterTankAlert(waterTankLanguages[currentWaterTankLanguage].pdfError, 'error');
        return;
    }
    
    const element = document.getElementById('calculator-card');
    if (!element) return;
    
    const opt = {
        margin: [0.5, 0.5, 0.5, 0.5],
        filename: `water_tank_calculation_${new Date().getTime()}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, logging: false },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    };
    
    showWaterTankAlert(waterTankLanguages[currentWaterTankLanguage].loading, 'info', 2000);
    
    try {
        html2pdf().set(opt).from(element).save();
    } catch (error) {
        console.error('خطا در ساخت PDF:', error);
        showWaterTankAlert(waterTankLanguages[currentWaterTankLanguage].pdfError, 'error');
    }
}

// ========== اشتراک‌گذاری ==========

function shareWaterTankResults() {
    if (!waterTankLastResults) {
        showWaterTankAlert(waterTankLanguages[currentWaterTankLanguage].warning, 'warning');
        return;
    }
    
    const trans = waterTankLanguages[currentWaterTankLanguage];
    
    const tankTypeText = 
        currentTankType === 'cylindrical' ? trans.cylindrical :
        currentTankType === 'rectangular' ? trans.rectangular : trans.spherical;
    
    const text = `
💧 ${trans.appTitle} (${tankTypeText})
📅 ${new Date().toLocaleString()}
==================
📦 ${trans.volume}: ${waterTankLastResults.volumeM3.toFixed(3)} m³
🥤 ${trans.liter}: ${waterTankLastResults.liters.toFixed(0)} L
🛢️ ${trans.gallon}: ${waterTankLastResults.gallons.toFixed(1)} gal
==================
📱 ${trans.appTitle}
    `;
    
    if (navigator.share) {
        navigator.share({
            title: trans.appTitle,
            text: text
        }).catch(() => copyWaterTankToClipboard(text));
    } else {
        copyWaterTankToClipboard(text);
    }
}

function copyWaterTankToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            showWaterTankAlert(waterTankLanguages[currentWaterTankLanguage].copied, 'success');
        }).catch(() => {
            fallbackWaterTankCopy(text);
        });
    } else {
        fallbackWaterTankCopy(text);
    }
}

function fallbackWaterTankCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    
    try {
        document.execCommand('copy');
        showWaterTankAlert(waterTankLanguages[currentWaterTankLanguage].copied, 'success');
    } catch (err) {
        prompt(waterTankLanguages[currentWaterTankLanguage].info, text);
    }
    
    document.body.removeChild(textarea);
}

// ========== مقداردهی اولیه ==========

document.addEventListener('DOMContentLoaded', function() {
    console.log('صفحه مخزن آب کاملاً بارگذاری شد');
    
    // شروع تایمر
    updateWaterTankTime();
    setInterval(updateWaterTankTime, 1000);
    
    // تنظیم رویدادها
    setupWaterTankEventListeners();
    
    // بارگذاری زبان ذخیره شده
    const savedLang = localStorage.getItem('preferredWaterTankLanguage');
    if (savedLang && waterTankLanguages[savedLang]) {
        document.getElementById('waterTankLanguageSelect').value = savedLang;
        changeWaterTankLanguage(savedLang);
    }
    
    // تنظیم نوع مخزن
    changeTankType();
    
    // محاسبۀ اولیه
    setTimeout(() => {
        calculateWaterTank();
        
        // بارگذاری آخرین محاسبه
        try {
            const saved = JSON.parse(localStorage.getItem('waterTankCalculations') || '[]');
            if (saved.length > 0) {
                const last = saved[saved.length - 1];
                if (last && last.results) {
                    // فقط نمایش، نیازی به تنظیم مجدد نیست
                }
            }
        } catch (e) {
            console.error('خطا در بارگذاری تاریخچه:', e);
        }
    }, 200);
});

function setupWaterTankEventListeners() {
    // اعتبارسنجی ورودی‌ها
    document.querySelectorAll('input[type="number"]').forEach(input => {
        input.addEventListener('input', function() {
            if (this.value < 0) this.value = 0;
        });
    });
    
    // به‌روزرسانی شعاع با تغییر قطر
    document.getElementById('tankDiameter')?.addEventListener('input', updateRadius);
    document.getElementById('lengthUnit')?.addEventListener('change', updateRadius);
    
    // محاسبه با دکمه Enter
    document.querySelectorAll('input').forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                calculateWaterTank();
            }
        });
    });
}

// ========== توابع سراسری برای فراخوانی از HTML ==========
window.toggleWaterTankDarkMode = toggleWaterTankDarkMode;
window.changeWaterTankLengthUnit = changeWaterTankLengthUnit;
window.changeTankType = changeTankType;
window.updateRadius = updateRadius;
window.calculateWaterTank = calculateWaterTank;
window.convertWaterTankUnits = convertWaterTankUnits;
window.showWaterTankHistory = showWaterTankHistory;
window.loadWaterTankHistoryItem = loadWaterTankHistoryItem;
window.saveWaterTankCalculation = saveWaterTankCalculation;
window.generateWaterTankPDF = generateWaterTankPDF;
window.shareWaterTankResults = shareWaterTankResults;
window.changeWaterTankLanguage = changeWaterTankLanguage;

// توابع اضافی برای سازگاری
function toggleWaterTankDarkMode() {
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