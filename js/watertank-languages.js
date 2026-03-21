// فایل زبان‌های چندگانه برای محاسبۀ مخزن آب (Water Tank)
const waterTankLanguages = {
    // ========== زبان دری (افغانستان) ==========
    prs: {
        // header
        appTitle: 'محاسبۀ مخزن آب',
        appSubtitle: 'محاسبۀ حجم مخزن آب به متر مکعب، لیتر و گالن',
        
        // units
        meter: 'متر',
        centimeter: 'سانتیمتر',
        foot: 'فوت',
        
        // sections
        tankDimensions: 'ابعاد مخزن آب',
        results: 'نتایج',
        history: 'تاریخچه محاسبات',
        
        // labels
        diameter: 'قطر (d)',
        height: 'ارتفاع (H)',
        radius: 'شعاع',
        
        // buttons
        print: 'پرینت',
        pdf: 'PDF',
        calculate: 'محاسبه',
        share: 'شریک',
        save: 'ذخیره',
        history: 'تاریخچه',
        
        // results table
        volume: 'حجم',
        liter: 'لیتر',
        gallon: 'گالن امریکایی',
        
        // units text
        m3: 'm³',
        ft3: 'ft³',
        yd3: 'yd³',
        brass: 'brass',
        liters: 'L',
        gallons: 'gal',
        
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
        
        // currency
        afghani: 'افغانی',
        dollar: 'دالر',
        
        // conversion
        clickToConvert: 'کلیک کنید برای تبدیل واحد حجم',
        
        // menu
        quantity: 'مقدار',
        rcc: 'RCC',
        area: 'مساحت',
        volume: 'حجم',
        convert: 'تبدیل',
        
        // tank specific
        tankType: 'نوع مخزن',
        cylindrical: 'استوانه‌ای',
        rectangular: 'مستطیلی',
        spherical: 'کروی',
        tankShape: 'شکل مخزن'
    },
    
    // ========== زبان پشتو ==========
    pus: {
        // header
        appTitle: 'د اوبو ټانک محاسبه',
        appSubtitle: 'د اوبو ټانک حجم په متر مکعب، لیتر او ګیلن کې',
        
        // units
        meter: 'متر',
        centimeter: 'سانتي متر',
        foot: 'فوټ',
        
        // sections
        tankDimensions: 'د اوبو ټانک اندازه‌ګانې',
        results: 'پایلې',
        history: 'پخوانۍ محاسبې',
        
        // labels
        diameter: 'قطر (d)',
        height: 'لوړوالی (H)',
        radius: 'شعاع',
        
        // buttons
        print: 'چاپ',
        pdf: 'PDF',
        calculate: 'محاسبه',
        share: 'شریکول',
        save: 'ذخیره',
        history: 'تاریخچه',
        
        // results table
        volume: 'حجم',
        liter: 'لیتر',
        gallon: 'امریکايي ګیلن',
        
        // units text
        m3: 'm³',
        ft3: 'ft³',
        yd3: 'yd³',
        brass: 'brass',
        liters: 'L',
        gallons: 'gal',
        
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
        
        // currency
        afghani: 'افغانۍ',
        dollar: 'ډالر',
        
        // conversion
        clickToConvert: 'د حجم د بدلولو لپاره کلیک وکړئ',
        
        // menu
        quantity: 'مقدار',
        rcc: 'RCC',
        area: 'ساحه',
        volume: 'حجم',
        convert: 'بدلول',
        
        // tank specific
        tankType: 'د ټانک ډول',
        cylindrical: 'استوانه‌يي',
        rectangular: 'مستطیلي',
        spherical: 'کروي',
        tankShape: 'د ټانک شکل'
    },
    
    // ========== زبان انگلیسی ==========
    eng: {
        // header
        appTitle: 'Water Tank Calculator',
        appSubtitle: 'Calculate water tank volume in cubic meters, liters and gallons',
        
        // units
        meter: 'm',
        centimeter: 'cm',
        foot: 'ft',
        
        // sections
        tankDimensions: 'Water Tank Dimensions',
        results: 'Results',
        history: 'Calculation History',
        
        // labels
        diameter: 'Diameter (d)',
        height: 'Height (H)',
        radius: 'Radius',
        
        // buttons
        print: 'Print',
        pdf: 'PDF',
        calculate: 'Calculate',
        share: 'Share',
        save: 'Save',
        history: 'History',
        
        // results table
        volume: 'Volume',
        liter: 'Liter',
        gallon: 'US Gallon',
        
        // units text
        m3: 'm³',
        ft3: 'ft³',
        yd3: 'yd³',
        brass: 'brass',
        liters: 'L',
        gallons: 'gal',
        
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
        
        // currency
        afghani: 'AFN',
        dollar: 'USD',
        
        // conversion
        clickToConvert: 'Click to convert volume units',
        
        // menu
        quantity: 'Quantity',
        rcc: 'RCC',
        area: 'Area',
        volume: 'Volume',
        convert: 'Convert',
        
        // tank specific
        tankType: 'Tank Type',
        cylindrical: 'Cylindrical',
        rectangular: 'Rectangular',
        spherical: 'Spherical',
        tankShape: 'Tank Shape'
    }
};

// زبان پیش‌فرض
let currentWaterTankLanguage = 'prs'; // prs, pus, eng

// تابع تغییر زبان
function changeWaterTankLanguage(lang) {
    if (!waterTankLanguages[lang]) {
        console.error('Language not supported:', lang);
        return;
    }
    
    currentWaterTankLanguage = lang;
    const trans = waterTankLanguages[lang];
    
    // به‌روزرسانی تمام متن‌های صفحه
    updateWaterTankTextContent(trans);
    
    // ذخیره در localStorage
    localStorage.setItem('preferredWaterTankLanguage', lang);
    
    // نمایش پیام
    showWaterTankAlert(trans.success, 'success');
}

// تابع به‌روزرسانی متن‌ها
function updateWaterTankTextContent(trans) {
    // header
    setWaterTankText('appTitle', trans.appTitle);
    setWaterTankText('appSubtitle', trans.appSubtitle);
    
    // menu
    setWaterTankText('menuQuantity', trans.quantity);
    setWaterTankText('menuRcc', trans.rcc);
    setWaterTankText('menuArea', trans.area);
    setWaterTankText('menuVolume', trans.volume);
    setWaterTankText('menuConvert', trans.convert);
    
    // sections
    setWaterTankText('tankDimensionsTitle', trans.tankDimensions);
    
    // labels
    setWaterTankText('diameterLabel', trans.diameter);
    setWaterTankText('heightLabel', trans.height);
    setWaterTankText('radiusLabel', trans.radius);
    setWaterTankText('lengthUnitLabel', trans.lengthUnit || trans.meter);
    setWaterTankText('tankTypeLabel', trans.tankType);
    setWaterTankText('tankShapeLabel', trans.tankShape);
    
    // buttons
    setWaterTankText('printBtn', trans.print);
    setWaterTankText('pdfBtn', trans.pdf);
    setWaterTankText('calculateBtn', trans.calculate);
    setWaterTankText('shareBtn', trans.share);
    setWaterTankText('saveBtn', trans.save);
    setWaterTankText('historyBtn', trans.history);
    
    // results table headers
    setWaterTankText('materialHeader', trans.material || 'Material');
    setWaterTankText('quantityHeader', trans.quantity);
    setWaterTankText('unitHeader', trans.unit || 'Unit');
    
    // results table rows
    setWaterTankText('volumeText', trans.volume);
    setWaterTankText('literText', trans.liter);
    setWaterTankText('gallonText', trans.gallon);
    
    // footer
    setWaterTankText('speedText', trans.speed);
    setWaterTankText('batteryText', trans.battery);
    
    // conversion
    setWaterTankText('clickToConvert', trans.clickToConvert);
    
    // unit badges
    const badges = document.querySelectorAll('.unit-badge');
    if (badges.length >= 4) {
        badges[0].textContent = trans.m3;
        badges[1].textContent = trans.ft3;
        badges[2].textContent = trans.yd3;
        badges[3].textContent = trans.brass;
    }
    
    // tank type options
    const tankTypeSelect = document.getElementById('tankType');
    if (tankTypeSelect) {
        const options = tankTypeSelect.options;
        if (options.length >= 3) {
            options[0].text = trans.cylindrical;
            options[1].text = trans.rectangular;
            options[2].text = trans.spherical;
        }
    }
}

// تابع کمکی برای تنظیم متن
function setWaterTankText(elementId, text) {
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
function loadWaterTankSavedLanguage() {
    const savedLang = localStorage.getItem('preferredWaterTankLanguage');
    if (savedLang && waterTankLanguages[savedLang]) {
        changeWaterTankLanguage(savedLang);
        
        // تنظیم select
        const langSelect = document.getElementById('waterTankLanguageSelect');
        if (langSelect) {
            langSelect.value = savedLang;
        }
    }
}

// اجرا بعد از بارگذاری صفحه
document.addEventListener('DOMContentLoaded', function() {
    loadWaterTankSavedLanguage();
});