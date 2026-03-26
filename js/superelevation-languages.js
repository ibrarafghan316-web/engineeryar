// فایل زبان‌های چندگانه برای محاسبۀ سوپر élévation (Super Elevation)
const superelevationLanguages = {
    // ========== زبان دری (افغانستان) ==========
    prs: {
        // header
        appTitle: 'محاسبۀ سوپر élévation',
        appSubtitle: 'محاسبۀ ارتفاع طرفین جاده در قوس‌ها برای حرکت ایمن وسایط',
        
        // units
        meter: 'متر',
        centimeter: 'سانتیمتر',
        foot: 'فوت',
        inch: 'انچ',
        mm: 'ملی متر',
        
        // sections
        superelevationCalculator: 'محاسبۀ سوپر élévation',
        results: 'نتایج',
        
        // labels
        vehicleSpeed: 'سرعت وسیط',
        widthOfRoad: 'عرض جاده',
        roadRadius: 'شعاع قوس جاده',
        acceleration: 'شتاب ثقلی',
        speedUnit: 'km/hour',
        widthUnit: 'm',
        radiusUnit: 'm',
        accelerationUnit: 'm/sec²',
        
        // buttons
        print: 'پرینت',
        calculate: 'محاسبه',
        share: 'شریک',
        save: 'ذخیره',
        history: 'تاریخچه',
        
        // results table
        superElevation: 'سوپر élévation',
        
        // units text
        cm: 'cm',
        in: 'in',
        mm: 'mm',
        ft: 'ft',
        
        // messages
        success: 'محاسبه با موفقیت انجام شد!',
        error: 'خطا! لطفاً مقادیر را درست وارد کنید.',
        warning: 'اول محاسبه را انجام دهید!',
        info: 'اطلاعات',
        copied: 'نتایج کپی شد!',
        saved: 'محاسبه ذخیره شد!',
        loading: 'در حال تهیه PDF... لطفاً صبر کنید',
        pdfError: 'خطا در ساخت PDF!',
        noHistory: 'هیچ محاسبه‌ای ذخیره نشده است',
        loaded: 'محاسبه بارگذاری شد!',
        
        // footer
        speed: '۱۰۶ KB/s',
        battery: '۱۰۰٪',
        
        // conversion
        clickToConvert: 'کلیک کنید برای تبدیل واحد',
        
        // menu
        quantity: 'مقدار',
        rcc: 'RCC',
        area: 'مساحت',
        volume: 'حجم',
        convert: 'تبدیل',
        
        // superelevation specific
        formula: 'فرمول: e = V² / (g × R)',
        explanation: 'سوپر élévation ارتفاع طرف خارجی قوس نسبت به طرف داخلی است',
        designSpeed: 'سرعت طراحی',
        maxSuperelevation: 'حداکثر سوپر élévation',
        minSuperelevation: 'حداقل سوپر élévation',
        recommendedValue: 'مقدار توصیه شده'
    },
    
    // ========== زبان پشتو ==========
    pus: {
        // header
        appTitle: 'د سوپر élévation محاسبه',
        appSubtitle: 'د سړک په قوسونو کې د خوندي حرکت لپاره د دواړو خواوو ارتفاع محاسبه',
        
        // units
        meter: 'متر',
        centimeter: 'سانتي متر',
        foot: 'فوټ',
        inch: 'انچ',
        mm: 'ملی متر',
        
        // sections
        superelevationCalculator: 'د سوپر élévation محاسبه',
        results: 'پایلې',
        
        // labels
        vehicleSpeed: 'د موټر سرعت',
        widthOfRoad: 'د سړک پلنوالی',
        roadRadius: 'د سړک د قوس شعاع',
        acceleration: 'ثقلي تعجیل',
        speedUnit: 'km/hour',
        widthUnit: 'm',
        radiusUnit: 'm',
        accelerationUnit: 'm/sec²',
        
        // buttons
        print: 'چاپ',
        calculate: 'محاسبه',
        share: 'شریکول',
        save: 'ذخیره',
        history: 'تاریخچه',
        
        // results table
        superElevation: 'سوپر élévation',
        
        // units text
        cm: 'cm',
        in: 'in',
        mm: 'mm',
        ft: 'ft',
        
        // messages
        success: 'محاسبه په بریالیتوب سره ترسره شوه!',
        error: 'تېروتنه! لطفاً ارزښتونه سم داخل کړئ.',
        warning: 'لومړی محاسبه ترسره کړئ!',
        info: 'معلومات',
        copied: 'پایلې کاپي شوې!',
        saved: 'محاسبه ذخیره شوه!',
        loading: 'PDF چمتو کیږي... لطفاً انتظار وکړئ',
        pdfError: 'د PDF په جوړولو کې تېروتنه!',
        noHistory: 'هیڅ محاسبه نه ده ذخیره شوې',
        loaded: 'محاسبه بار شوه!',
        
        // footer
        speed: '۱۰۶ KB/s',
        battery: '۱۰۰٪',
        
        // conversion
        clickToConvert: 'د واحد د بدلولو لپاره کلیک وکړئ',
        
        // menu
        quantity: 'مقدار',
        rcc: 'RCC',
        area: 'ساحه',
        volume: 'حجم',
        convert: 'بدلول',
        
        // superelevation specific
        formula: 'فورمول: e = V² / (g × R)',
        explanation: 'سوپر élévation د قوس دباندنۍ خوا ارتفاع ده',
        designSpeed: 'د طراحی سرعت',
        maxSuperelevation: 'لوړ سوپر élévation',
        minSuperelevation: 'ټیټ سوپر élévation',
        recommendedValue: 'سپارښت شوی ارزښت'
    },
    
    // ========== زبان انگلیسی ==========
    eng: {
        // header
        appTitle: 'Super Elevation Calculator',
        appSubtitle: 'Calculate the outer edge height of road in curves for safe vehicle movement',
        
        // units
        meter: 'm',
        centimeter: 'cm',
        foot: 'ft',
        inch: 'in',
        mm: 'mm',
        
        // sections
        superelevationCalculator: 'Super Elevation Calculator',
        results: 'Results',
        
        // labels
        vehicleSpeed: 'Vehicle Speed',
        widthOfRoad: 'Width of Road',
        roadRadius: 'Road Radius',
        acceleration: 'Acceleration due to Gravity',
        speedUnit: 'km/hour',
        widthUnit: 'm',
        radiusUnit: 'm',
        accelerationUnit: 'm/sec²',
        
        // buttons
        print: 'Print',
        calculate: 'Calculate',
        share: 'Share',
        save: 'Save',
        history: 'History',
        
        // results table
        superElevation: 'Super Elevation',
        
        // units text
        cm: 'cm',
        in: 'in',
        mm: 'mm',
        ft: 'ft',
        
        // messages
        success: 'Calculation successful!',
        error: 'Error! Please enter valid values.',
        warning: 'Please calculate first!',
        info: 'Information',
        copied: 'Results copied to clipboard!',
        saved: 'Calculation saved!',
        loading: 'Generating PDF... Please wait',
        pdfError: 'Error generating PDF!',
        noHistory: 'No saved calculations',
        loaded: 'Calculation loaded!',
        
        // footer
        speed: '106 KB/s',
        battery: '100%',
        
        // conversion
        clickToConvert: 'Click to convert unit',
        
        // menu
        quantity: 'Quantity',
        rcc: 'RCC',
        area: 'Area',
        volume: 'Volume',
        convert: 'Convert',
        
        // superelevation specific
        formula: 'Formula: e = V² / (g × R)',
        explanation: 'Super elevation is the height of outer edge above inner edge',
        designSpeed: 'Design Speed',
        maxSuperelevation: 'Maximum Super Elevation',
        minSuperelevation: 'Minimum Super Elevation',
        recommendedValue: 'Recommended Value'
    }
};

// زبان پیش‌فرض
let currentSuperelevationLanguage = 'prs'; // prs, pus, eng

// تابع تغییر زبان
function changeSuperelevationLanguage(lang) {
    if (!superelevationLanguages[lang]) {
        console.error('Language not supported:', lang);
        return;
    }
    
    currentSuperelevationLanguage = lang;
    const trans = superelevationLanguages[lang];
    
    // به‌روزرسانی تمام متن‌های صفحه
    updateSuperelevationTextContent(trans);
    
    // ذخیره در localStorage
    localStorage.setItem('preferredSuperelevationLanguage', lang);
    
    // نمایش پیام
    showSuperelevationAlert(trans.success, 'success');
}

// تابع به‌روزرسانی متن‌ها
function updateSuperelevationTextContent(trans) {
    // header
    setSuperelevationText('appTitle', trans.appTitle);
    setSuperelevationText('appSubtitle', trans.appSubtitle);
    
    // menu
    setSuperelevationText('menuQuantity', trans.quantity);
    setSuperelevationText('menuRcc', trans.rcc);
    setSuperelevationText('menuArea', trans.area);
    setSuperelevationText('menuVolume', trans.volume);
    setSuperelevationText('menuConvert', trans.convert);
    
    // sections
    setSuperelevationText('superelevationTitle', trans.superelevationCalculator);
    
    // labels
    setSuperelevationText('vehicleSpeedLabel', trans.vehicleSpeed);
    setSuperelevationText('widthOfRoadLabel', trans.widthOfRoad);
    setSuperelevationText('roadRadiusLabel', trans.roadRadius);
    setSuperelevationText('accelerationLabel', trans.acceleration);
    
    // buttons
    setSuperelevationText('printBtn', trans.print);
    setSuperelevationText('calculateBtn', trans.calculate);
    setSuperelevationText('shareBtn', trans.share);
    setSuperelevationText('saveBtn', trans.save);
    setSuperelevationText('historyBtn', trans.history);
    
    // results table
    setSuperelevationText('superElevationText', trans.superElevation);
    
    // formula explanation
    const formulaElement = document.getElementById('formulaText');
    if (formulaElement) {
        formulaElement.textContent = trans.formula;
    }
    
    const explanationElement = document.getElementById('explanationText');
    if (explanationElement) {
        explanationElement.textContent = trans.explanation;
    }
    
    // unit badges
    const unitBadges = document.querySelectorAll('.unit-badge');
    if (unitBadges.length >= 4) {
        unitBadges[0].textContent = trans.cm;
        unitBadges[1].textContent = trans.in;
        unitBadges[2].textContent = trans.mm;
        unitBadges[3].textContent = trans.ft;
    }
    
    // footer
    setSuperelevationText('speedText', trans.speed);
    setSuperelevationText('batteryText', trans.battery);
    
    // conversion
    setSuperelevationText('clickToConvert', trans.clickToConvert);
}

// تابع کمکی برای تنظیم متن
function setSuperelevationText(elementId, text) {
    const element = document.getElementById(elementId);
    if (element) {
        if (element.tagName === 'INPUT' || element.tagName === 'BUTTON') {
            if (element.tagName === 'BUTTON') {
                const span = element.querySelector('span');
                if (span) {
                    span.textContent = text;
                } else {
                    element.innerHTML = `<i class="${element.querySelector('i')?.className}"></i> ${text}`;
                }
            } else {
                element.value = text;
            }
        } else {
            element.textContent = text;
        }
    }
}

// بارگذاری زبان ذخیره شده
function loadSuperelevationSavedLanguage() {
    const savedLang = localStorage.getItem('preferredSuperelevationLanguage');
    if (savedLang && superelevationLanguages[savedLang]) {
        changeSuperelevationLanguage(savedLang);
        
        // تنظیم select
        const langSelect = document.getElementById('superelevationLanguageSelect');
        if (langSelect) {
            langSelect.value = savedLang;
        }
    }
}

// اجرا بعد از بارگذاری صفحه
document.addEventListener('DOMContentLoaded', function() {
    loadSuperelevationSavedLanguage();
});