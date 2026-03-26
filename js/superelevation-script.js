// ========== متغیرهای سراسری ==========
let currentSuperelevationCurrency = 'AFN'; // برای سازگاری
let superelevationLastResults = null;
let currentUnit = 'cm'; // cm, in, mm, ft

// ========== توابع کمکی ==========

// نمایش زمان فعلی
function updateSuperelevationTime() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const ampm = hours >= 12 ? 
        (currentSuperelevationLanguage === 'eng' ? 'PM' : (currentSuperelevationLanguage === 'pus' ? 'غ.م' : 'ب.ظ')) : 
        (currentSuperelevationLanguage === 'eng' ? 'AM' : (currentSuperelevationLanguage === 'pus' ? 'غ.و' : 'ق.ظ'));
    const hour12 = hours % 12 || 12;
    const timeString = `${hour12}:${minutes.toString().padStart(2, '0')} ${ampm}`;
    const timeElement = document.getElementById('currentTime');
    if (timeElement) timeElement.textContent = timeString;
}

// نمایش هشدار
function showSuperelevationAlert(message, type = 'info', duration = 3000) {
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

// ========== توابع اصلی ==========

// حالت تاریک
function toggleSuperelevationDarkMode() {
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

// تغییر واحد طول (برای سازگاری)
function changeSuperelevationLengthUnit() {
    // در این پروژه نیازی به پیاده‌سازی ندارد
}

// ========== تابع اصلی محاسبه ==========

function calculateSuperelevation() {
    console.log('محاسبه سوپر élévation شروع شد...');
    
    // گرفتن مقادیر
    let speedKmh = parseFloat(document.getElementById('vehicleSpeed')?.value) || 0;
    let roadWidth = parseFloat(document.getElementById('roadWidth')?.value) || 0;
    let radius = parseFloat(document.getElementById('roadRadius')?.value) || 0;
    let gravity = parseFloat(document.getElementById('gravity')?.value) || 9.8;

    // اعتبارسنجی
    if (speedKmh <= 0 || radius <= 0) {
        showSuperelevationAlert(superelevationLanguages[currentSuperelevationLanguage].error, 'error');
        return;
    }

    // تبدیل سرعت از km/h به m/s
    const speedMs = speedKmh * 1000 / 3600; // m/s
    
    // محاسبه سوپر élévation (بدون بعد)
    // e = V² / (g * R)
    const e = (speedMs * speedMs) / (gravity * radius);
    
    // محدود کردن e به مقادیر منطقی (بین 0 تا 0.1)
    const eLimited = Math.min(Math.max(e, 0), 0.1);
    
    // محاسبه ارتفاع واقعی بر حسب متر
    const elevationM = eLimited * roadWidth;
    
    // محاسبه زاویه قوس
    const angleRadians = Math.atan(eLimited);
    const angleDegrees = angleRadians * 180 / Math.PI;

    // ذخیره نتایج
    superelevationLastResults = {
        speedKmh,
        speedMs,
        roadWidth,
        radius,
        gravity,
        e: eLimited,
        elevationM,
        angleDegrees
    };

    console.log('نتایج سوپر élévation:', superelevationLastResults);

    // به‌روزرسانی جداول
    updateSuperelevationResultsTables(superelevationLastResults);
    
    // به‌روزرسانی نمودار
    updateSuperelevationDiagram(superelevationLastResults);
    
    showSuperelevationAlert(superelevationLanguages[currentSuperelevationLanguage].success, 'success');
}

// ========== به‌روزرسانی جداول ==========

function updateSuperelevationResultsTables(results) {
    if (!results) return;
    
    // نمایش بر حسب سانتی‌متر (پیش‌فرض)
    const elevationCm = results.elevationM * 100;
    document.getElementById('superElevationValue').textContent = elevationCm.toFixed(2);
    
    // سرعت تبدیل شده
    document.getElementById('convertedSpeed').textContent = results.speedMs.toFixed(2);
    
    // نسبت e
    document.getElementById('eRatio').textContent = results.e.toFixed(4);
    
    // زاویه
    document.getElementById('angle').textContent = results.angleDegrees.toFixed(2);
}

// ========== به‌روزرسانی نمودار ==========

function updateSuperelevationDiagram(results) {
    const svg = document.querySelector('.diagram-svg');
    if (!svg) return;
    
    // حذف عناصر قدیمی
    const oldValue = document.getElementById('diagramValue');
    if (oldValue) {
        oldValue.textContent = `${results.elevationM.toFixed(2)} m`;
    }
    
    // رسم خط جدید (اختیاری)
}

// ========== تبدیل واحدها ==========

function convertSuperelevationUnits() {
    if (!superelevationLastResults) {
        showSuperelevationAlert(superelevationLanguages[currentSuperelevationLanguage].warning, 'warning');
        return;
    }
    
    const units = ['cm', 'in', 'mm', 'ft'];
    const nextIndex = (units.indexOf(currentUnit) + 1) % units.length;
    currentUnit = units[nextIndex];
    
    let convertedValue;
    let unitText;
    
    const elevationM = superelevationLastResults.elevationM;
    
    switch(currentUnit) {
        case 'cm':
            convertedValue = elevationM * 100;
            unitText = superelevationLanguages[currentSuperelevationLanguage].cm;
            break;
        case 'in':
            convertedValue = elevationM * 39.3701;
            unitText = superelevationLanguages[currentSuperelevationLanguage].in;
            break;
        case 'mm':
            convertedValue = elevationM * 1000;
            unitText = superelevationLanguages[currentSuperelevationLanguage].mm;
            break;
        case 'ft':
            convertedValue = elevationM * 3.28084;
            unitText = superelevationLanguages[currentSuperelevationLanguage].ft;
            break;
    }
    
    document.getElementById('superElevationValue').textContent = convertedValue.toFixed(2);
    document.getElementById('superElevationUnit').textContent = unitText;
    
    // به‌روزرسانی نمودار
    const diagramValue = document.getElementById('diagramValue');
    if (diagramValue) {
        diagramValue.textContent = `${convertedValue.toFixed(2)} ${unitText}`;
    }
    
    showSuperelevationAlert(`${superelevationLanguages[currentSuperelevationLanguage].clickToConvert}: ${convertedValue.toFixed(2)} ${unitText}`, 'info', 2000);
}

// ========== تاریخچه ==========

function showSuperelevationHistory() {
    const saved = JSON.parse(localStorage.getItem('superelevationCalculations') || '[]');
    const modalBody = document.getElementById('superelevationHistoryModalBody');
    const modalTitle = document.getElementById('historyModalTitle');
    
    if (!modalBody) return;
    
    if (modalTitle) {
        modalTitle.textContent = superelevationLanguages[currentSuperelevationLanguage].history;
    }
    
    if (saved.length === 0) {
        modalBody.innerHTML = `<p class="text-center text-muted my-3">${superelevationLanguages[currentSuperelevationLanguage].noHistory}</p>`;
    } else {
        let html = '';
        saved.slice().reverse().forEach((calc, index) => {
            const actualIndex = saved.length - 1 - index;
            const date = calc.date || new Date().toLocaleString();
            html += `
                <div class="history-item" onclick="loadSuperelevationHistoryItem(${actualIndex})">
                    <div>
                        <small class="text-muted">${date}</small>
                        <div><strong>e = ${calc.results?.e?.toFixed(4) || 0}</strong></div>
                        <div><small>${calc.results?.elevationM?.toFixed(2) || 0} m</small></div>
                    </div>
                    <div class="text-left">
                        <span class="badge" style="background-color: #3498db;">${calc.speed || 0} km/h</span>
                    </div>
                </div>
            `;
        });
        modalBody.innerHTML = html;
    }
    
    // نمایش مودال با Bootstrap
    try {
        const modal = new bootstrap.Modal(document.getElementById('superelevationHistoryModal'));
        modal.show();
    } catch (e) {
        console.error('خطا در نمایش مودال:', e);
    }
}

function loadSuperelevationHistoryItem(index) {
    const saved = JSON.parse(localStorage.getItem('superelevationCalculations') || '[]');
    const calc = saved[index];
    
    if (!calc || !calc.results) return;
    
    // بستن مودال
    try {
        const modal = bootstrap.Modal.getInstance(document.getElementById('superelevationHistoryModal'));
        if (modal) modal.hide();
    } catch (e) {
        console.error('خطا در بستن مودال:', e);
    }
    
    superelevationLastResults = calc.results;
    updateSuperelevationResultsTables(superelevationLastResults);
    updateSuperelevationDiagram(superelevationLastResults);
    
    // بازنشانی واحد به cm
    currentUnit = 'cm';
    document.getElementById('superElevationUnit').textContent = superelevationLanguages[currentSuperelevationLanguage].cm;
    
    showSuperelevationAlert(superelevationLanguages[currentSuperelevationLanguage].loaded, 'success');
}

function saveSuperelevationCalculation() {
    if (!superelevationLastResults) {
        showSuperelevationAlert(superelevationLanguages[currentSuperelevationLanguage].warning, 'warning');
        return;
    }
    
    const saved = JSON.parse(localStorage.getItem('superelevationCalculations') || '[]');
    const calculation = {
        date: new Date().toLocaleString(currentSuperelevationLanguage === 'eng' ? 'en-US' : 'fa-IR'),
        results: { ...superelevationLastResults },
        speed: superelevationLastResults.speedKmh
    };
    
    saved.push(calculation);
    
    // محدود کردن به 30 مورد آخر
    if (saved.length > 30) {
        saved.splice(0, saved.length - 30);
    }
    
    localStorage.setItem('superelevationCalculations', JSON.stringify(saved));
    showSuperelevationAlert(superelevationLanguages[currentSuperelevationLanguage].saved, 'success');
}

// ========== PDF ==========

function generateSuperelevationPDF() {
    if (!superelevationLastResults) {
        showSuperelevationAlert(superelevationLanguages[currentSuperelevationLanguage].warning, 'warning');
        return;
    }
    
    if (typeof html2pdf === 'undefined') {
        showSuperelevationAlert(superelevationLanguages[currentSuperelevationLanguage].pdfError, 'error');
        return;
    }
    
    const element = document.getElementById('calculator-card');
    if (!element) return;
    
    const opt = {
        margin: [0.5, 0.5, 0.5, 0.5],
        filename: `superelevation_calculation_${new Date().getTime()}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, logging: false },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    };
    
    showSuperelevationAlert(superelevationLanguages[currentSuperelevationLanguage].loading, 'info', 2000);
    
    try {
        html2pdf().set(opt).from(element).save();
    } catch (error) {
        console.error('خطا در ساخت PDF:', error);
        showSuperelevationAlert(superelevationLanguages[currentSuperelevationLanguage].pdfError, 'error');
    }
}

// ========== اشتراک‌گذاری ==========

function shareSuperelevationResults() {
    if (!superelevationLastResults) {
        showSuperelevationAlert(superelevationLanguages[currentSuperelevationLanguage].warning, 'warning');
        return;
    }
    
    const trans = superelevationLanguages[currentSuperelevationLanguage];
    
    const text = `
🏗️ ${trans.appTitle}
📅 ${new Date().toLocaleString()}
==================
🚗 ${trans.vehicleSpeed}: ${superelevationLastResults.speedKmh} km/h (${superelevationLastResults.speedMs.toFixed(2)} m/s)
🛣️ ${trans.widthOfRoad}: ${superelevationLastResults.roadWidth} m
📐 ${trans.roadRadius}: ${superelevationLastResults.radius} m
🌍 ${trans.acceleration}: ${superelevationLastResults.gravity} m/s²
==================
📊 ${trans.superElevation} (e): ${superelevationLastResults.e.toFixed(4)} m/m
📏 ${trans.superElevation} (ارتفاع): ${superelevationLastResults.elevationM.toFixed(2)} m
📐 زاویه قوس: ${superelevationLastResults.angleDegrees.toFixed(2)} درجه
==================
📱 ${trans.appTitle}
    `;
    
    if (navigator.share) {
        navigator.share({
            title: trans.appTitle,
            text: text
        }).catch(() => copySuperelevationToClipboard(text));
    } else {
        copySuperelevationToClipboard(text);
    }
}

function copySuperelevationToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            showSuperelevationAlert(superelevationLanguages[currentSuperelevationLanguage].copied, 'success');
        }).catch(() => {
            fallbackSuperelevationCopy(text);
        });
    } else {
        fallbackSuperelevationCopy(text);
    }
}

function fallbackSuperelevationCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    
    try {
        document.execCommand('copy');
        showSuperelevationAlert(superelevationLanguages[currentSuperelevationLanguage].copied, 'success');
    } catch (err) {
        prompt(superelevationLanguages[currentSuperelevationLanguage].info, text);
    }
    
    document.body.removeChild(textarea);
}

// ========== مقداردهی اولیه ==========

document.addEventListener('DOMContentLoaded', function() {
    console.log('صفحه سوپر élévation کاملاً بارگذاری شد');
    
    // شروع تایمر
    updateSuperelevationTime();
    setInterval(updateSuperelevationTime, 1000);
    
    // تنظیم رویدادها
    setupSuperelevationEventListeners();
    
    // بارگذاری زبان ذخیره شده
    const savedLang = localStorage.getItem('preferredSuperelevationLanguage');
    if (savedLang && superelevationLanguages[savedLang]) {
        document.getElementById('superelevationLanguageSelect').value = savedLang;
        changeSuperelevationLanguage(savedLang);
    }
    
    // محاسبۀ اولیه
    setTimeout(() => {
        calculateSuperelevation();
        
        // بارگذاری آخرین محاسبه
        try {
            const saved = JSON.parse(localStorage.getItem('superelevationCalculations') || '[]');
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

function setupSuperelevationEventListeners() {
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
                calculateSuperelevation();
            }
        });
    });
}

// ========== توابع سراسری برای فراخوانی از HTML ==========
window.toggleSuperelevationDarkMode = toggleSuperelevationDarkMode;
window.changeSuperelevationLengthUnit = changeSuperelevationLengthUnit;
window.calculateSuperelevation = calculateSuperelevation;
window.convertSuperelevationUnits = convertSuperelevationUnits;
window.showSuperelevationHistory = showSuperelevationHistory;
window.loadSuperelevationHistoryItem = loadSuperelevationHistoryItem;
window.saveSuperelevationCalculation = saveSuperelevationCalculation;
window.generateSuperelevationPDF = generateSuperelevationPDF;
window.shareSuperelevationResults = shareSuperelevationResults;
window.changeSuperelevationLanguage = changeSuperelevationLanguage;