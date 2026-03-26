// فایل زبان‌های چندگانه برای محاسبۀ دبی (Discharge)
const dischargeLanguages = {
    // ========== زبان دری (افغانستان) ==========
    prs: {
        // header
        appTitle: 'محاسبۀ دبی',
        appSubtitle: 'محاسبۀ دبی جریان آب در کانال‌ها، لوله‌ها و رودخانه‌ها',
        
        // units
        meter: 'متر',
        centimeter: 'سانتیمتر',
        foot: 'فوت',
        
        // sections
        channelDimensions: 'ابعاد کانال',
        flowParameters: 'پارامترهای جریان',
        results: 'نتایج',
        history: 'تاریخچه محاسبات',
        
        // labels
        width: 'عرض (w)',
        depth: 'عمق (d)',
        diameter: 'قطر (D)',
        height: 'ارتفاع (H)',
        velocity: 'سرعت جریان',
        area: 'مساحت مقطع',
        wettedPerimeter: 'محیط خیس',
        hydraulicRadius: 'شعاع هیدرولیکی',
        slope: 'شیب',
        manningN: 'ضریب مانینگ',
        discharge: 'دبی',
        
        // buttons
        print: 'پرینت',
        pdf: 'PDF',
        calculate: 'محاسبه',
        share: 'شریک',
        save: 'ذخیره',
        history: 'تاریخچه',
        
        // channel types
        channelType: 'نوع کانال',
        rectangular: 'مستطیلی',
        trapezoidal: 'ذوزنقه‌ای',
        triangular: 'مثلثی',
        circular: 'دایره‌ای',
        
        // results table
        flowArea: 'مساحت جریان',
        flowVelocity: 'سرعت جریان',
        flowDischarge: 'دبی',
        
        // units text
        m2: 'm²',
        m3s: 'm³/s',
        ms: 'm/s',
        cfs: 'ft³/s',
        lps: 'L/s',
        gpm: 'gal/min',
        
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
        clickToConvert: 'کلیک کنید برای تبدیل واحد دبی',
        
        // menu
        quantity: 'مقدار',
        rcc: 'RCC',
        area: 'مساحت',
        volume: 'حجم',
        convert: 'تبدیل',
        
        // formulas
        manningFormula: 'فرمول مانینگ',
        chezyFormula: 'فرمول شزی',
        continuityEquation: 'معادلۀ پیوستگی'
    },
    
    // ========== زبان پشتو ==========
    pus: {
        // header
        appTitle: 'د جریان مقدار محاسبه',
        appSubtitle: 'د کانالونو، پایپونو او سیندونو کې د اوبو د جریان مقدار محاسبه',
        
        // units
        meter: 'متر',
        centimeter: 'سانتي متر',
        foot: 'فوټ',
        
        // sections
        channelDimensions: 'د کانال اندازه‌ګانې',
        flowParameters: 'د جریان پارامترونه',
        results: 'پایلې',
        history: 'پخوانۍ محاسبې',
        
        // labels
        width: 'پلنوالی (w)',
        depth: 'ژوروالی (d)',
        diameter: 'قطر (D)',
        height: 'لوړوالی (H)',
        velocity: 'د جریان سرعت',
        area: 'د مقطع ساحه',
        wettedPerimeter: 'لمدونکی محیط',
        hydraulicRadius: 'هایدرولیکی شعاع',
        slope: 'ځوړ',
        manningN: 'د مانینګ ضریب',
        discharge: 'د جریان مقدار',
        
        // buttons
        print: 'چاپ',
        pdf: 'PDF',
        calculate: 'محاسبه',
        share: 'شریکول',
        save: 'ذخیره',
        history: 'تاریخچه',
        
        // channel types
        channelType: 'د کانال ډول',
        rectangular: 'مستطیلي',
        trapezoidal: 'ذوزنقه‌يي',
        triangular: 'مثلثي',
        circular: 'مدور',
        
        // results table
        flowArea: 'د جریان ساحه',
        flowVelocity: 'د جریان سرعت',
        flowDischarge: 'د جریان مقدار',
        
        // units text
        m2: 'm²',
        m3s: 'm³/s',
        ms: 'm/s',
        cfs: 'ft³/s',
        lps: 'L/s',
        gpm: 'gal/min',
        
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
        
        // formulas
        manningFormula: 'د مانینګ فورمول',
        chezyFormula: 'د شیزۍ فورمول',
        continuityEquation: 'د تسلسل معادله'
    },
    
    // ========== زبان انگلیسی ==========
    eng: {
        // header
        appTitle: 'Discharge Calculator',
        appSubtitle: 'Calculate water flow discharge in channels, pipes and rivers',
        
        // units
        meter: 'm',
        centimeter: 'cm',
        foot: 'ft',
        
        // sections
        channelDimensions: 'Channel Dimensions',
        flowParameters: 'Flow Parameters',
        results: 'Results',
        history: 'Calculation History',
        
        // labels
        width: 'Width (w)',
        depth: 'Depth (d)',
        diameter: 'Diameter (D)',
        height: 'Height (H)',
        velocity: 'Flow Velocity',
        area: 'Cross Section Area',
        wettedPerimeter: 'Wetted Perimeter',
        hydraulicRadius: 'Hydraulic Radius',
        slope: 'Slope',
        manningN: 'Manning\'s n',
        discharge: 'Discharge',
        
        // buttons
        print: 'Print',
        pdf: 'PDF',
        calculate: 'Calculate',
        share: 'Share',
        save: 'Save',
        history: 'History',
        
        // channel types
        channelType: 'Channel Type',
        rectangular: 'Rectangular',
        trapezoidal: 'Trapezoidal',
        triangular: 'Triangular',
        circular: 'Circular',
        
        // results table
        flowArea: 'Flow Area',
        flowVelocity: 'Flow Velocity',
        flowDischarge: 'Discharge',
        
        // units text
        m2: 'm²',
        m3s: 'm³/s',
        ms: 'm/s',
        cfs: 'ft³/s',
        lps: 'L/s',
        gpm: 'gal/min',
        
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
        clickToConvert: 'Click to convert discharge units',
        
        // menu
        quantity: 'Quantity',
        rcc: 'RCC',
        area: 'Area',
        volume: 'Volume',
        convert: 'Convert',
        
        // formulas
        manningFormula: 'Manning\'s Formula',
        chezyFormula: 'Chezy Formula',
        continuityEquation: 'Continuity Equation'
    }
};

// زبان پیش‌فرض
let currentDischargeLanguage = 'prs'; // prs, pus, eng

// تابع تغییر زبان
function changeDischargeLanguage(lang) {
    if (!dischargeLanguages[lang]) {
        console.error('Language not supported:', lang);
        return;
    }
    
    currentDischargeLanguage = lang;
    const trans = dischargeLanguages[lang];
    
    // به‌روزرسانی تمام متن‌های صفحه
    updateDischargeTextContent(trans);
    
    // ذخیره در localStorage
    localStorage.setItem('preferredDischargeLanguage', lang);
    
    // نمایش پیام
    showDischargeAlert(trans.success, 'success');
}

// تابع به‌روزرسانی متن‌ها
function updateDischargeTextContent(trans) {
    // header
    setDischargeText('appTitle', trans.appTitle);
    setDischargeText('appSubtitle', trans.appSubtitle);
    
    // menu
    setDischargeText('menuQuantity', trans.quantity);
    setDischargeText('menuRcc', trans.rcc);
    setDischargeText('menuArea', trans.area);
    setDischargeText('menuVolume', trans.volume);
    setDischargeText('menuConvert', trans.convert);
    
    // sections
    setDischargeText('channelDimensionsTitle', trans.channelDimensions);
    setDischargeText('flowParametersTitle', trans.flowParameters);
    
    // labels - عمومی
    setDischargeText('velocityLabel', trans.velocity);
    setDischargeText('slopeLabel', trans.slope);
    setDischargeText('manningNLabel', trans.manningN);
    setDischargeText('lengthUnitLabel', trans.lengthUnit || trans.meter);
    setDischargeText('channelTypeLabel', trans.channelType);
    setDischargeText('calculationMethodLabel', 'روش محاسبه');
    
    // buttons
    setDischargeText('printBtn', trans.print);
    setDischargeText('pdfBtn', trans.pdf);
    setDischargeText('calculateBtn', trans.calculate);
    setDischargeText('shareBtn', trans.share);
    setDischargeText('saveBtn', trans.save);
    setDischargeText('historyBtn', trans.history);
    
    // results table headers
    setDischargeText('materialHeader', trans.material || 'Parameter');
    setDischargeText('quantityHeader', trans.quantity);
    setDischargeText('unitHeader', trans.unit || 'Unit');
    
    // results table rows
    setDischargeText('flowAreaText', trans.flowArea);
    setDischargeText('flowVelocityText', trans.flowVelocity);
    setDischargeText('flowDischargeText', trans.flowDischarge);
    
    // footer
    setDischargeText('speedText', trans.speed);
    setDischargeText('batteryText', trans.battery);
    
    // conversion
    setDischargeText('clickToConvert', trans.clickToConvert);
    
    // channel type options
    const channelTypeSelect = document.getElementById('channelType');
    if (channelTypeSelect) {
        const options = channelTypeSelect.options;
        if (options.length >= 4) {
            options[0].text = trans.rectangular;
            options[1].text = trans.trapezoidal;
            options[2].text = trans.triangular;
            options[3].text = trans.circular;
        }
    }
    
    // calculation method options
    const methodSelect = document.getElementById('calculationMethod');
    if (methodSelect) {
        const options = methodSelect.options;
        if (options.length >= 2) {
            options[0].text = trans.manningFormula;
            options[1].text = trans.velocity + ' (' + trans.continuityEquation + ')';
        }
    }
}

// تابع کمکی برای تنظیم متن
function setDischargeText(elementId, text) {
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
function loadDischargeSavedLanguage() {
    const savedLang = localStorage.getItem('preferredDischargeLanguage');
    if (savedLang && dischargeLanguages[savedLang]) {
        changeDischargeLanguage(savedLang);
        
        // تنظیم select
        const langSelect = document.getElementById('dischargeLanguageSelect');
        if (langSelect) {
            langSelect.value = savedLang;
        }
    }
}

// اجرا بعد از بارگذاری صفحه
document.addEventListener('DOMContentLoaded', function() {
    loadDischargeSavedLanguage();
});