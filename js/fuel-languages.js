// فایل زبان‌های چندگانه برای محاسبۀ مصرف سوخت (Fuel Consumption)
const fuelLanguages = {
    // ========== زبان دری (افغانستان) ==========
    prs: {
        // header
        appTitle: 'محاسبۀ مصرف سوخت',
        appSubtitle: 'محاسبۀ مقدار سوخت و قیمت برای سفر',
        
        // units
        meter: 'متر',
        kilometer: 'کیلومتر',
        mile: 'مایل',
        
        // sections
        roadDimensions: 'مشخصات سفر',
        results: 'نتایج',
        history: 'تاریخچه محاسبات',
        
        // labels
        totalDistance: 'مسافت کل',
        fuelEfficiency: 'مصرف سوخت',
        fuelPrice: 'قیمت سوخت',
        distanceUnit: 'واحد مسافت',
        efficiencyUnit: 'واحد مصرف',
        
        // buttons
        print: 'پرینت',
        pdf: 'PDF',
        calculate: 'محاسبه',
        share: 'شریک',
        save: 'ذخیره',
        history: 'تاریخچه',
        
        // results table
        fuel: 'سوخت',
        totalCost: 'جمله قیمت',
        
        // units text
        liter: 'لیتر',
        ukGal: 'گالن بریتانیا',
        usGal: 'گالن امریکا',
        m3: 'm³',
        km: 'km',
        mile: 'mile',
        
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
        
        // fuel specific
        vehicleType: 'نوع وسیله',
        car: 'موتر',
        truck: 'لاری',
        bus: 'بس',
        motorcycle: 'موتورسایکل',
        efficiencyRating: 'رتبه مصرف',
        costPerKm: 'قیمت فی کیلومتر'
    },
    
    // ========== زبان پشتو ==========
    pus: {
        // header
        appTitle: 'د سونګ توکو مصرف محاسبه',
        appSubtitle: 'د سونګ توکو مقدار او بیه د سفر لپاره',
        
        // units
        meter: 'متر',
        kilometer: 'کیلومتر',
        mile: 'مایل',
        
        // sections
        roadDimensions: 'د سفر مشخصات',
        results: 'پایلې',
        history: 'پخوانۍ محاسبې',
        
        // labels
        totalDistance: 'ټوله مسافه',
        fuelEfficiency: 'د سونګ توکو مصرف',
        fuelPrice: 'د سونګ توکو بیه',
        distanceUnit: 'د مسافې واحد',
        efficiencyUnit: 'د مصرف واحد',
        
        // buttons
        print: 'چاپ',
        pdf: 'PDF',
        calculate: 'محاسبه',
        share: 'شریکول',
        save: 'ذخیره',
        history: 'تاریخچه',
        
        // results table
        fuel: 'سونګ توکي',
        totalCost: 'ټوله بیه',
        
        // units text
        liter: 'لیتر',
        ukGal: 'بریتانوي ګیلن',
        usGal: 'امریکايي ګیلن',
        m3: 'm³',
        km: 'km',
        mile: 'mile',
        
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
        
        // fuel specific
        vehicleType: 'د موټر ډول',
        car: 'موټر',
        truck: 'لارۍ',
        bus: 'بس',
        motorcycle: 'موټرسایکل',
        efficiencyRating: 'د مصرف درجه',
        costPerKm: 'بیه فی کیلومتر'
    },
    
    // ========== زبان انگلیسی ==========
    eng: {
        // header
        appTitle: 'Fuel Consumption Calculator',
        appSubtitle: 'Calculate fuel quantity and cost for a journey',
        
        // units
        meter: 'm',
        kilometer: 'km',
        mile: 'mile',
        
        // sections
        roadDimensions: 'Journey Details',
        results: 'Results',
        history: 'Calculation History',
        
        // labels
        totalDistance: 'Total Distance',
        fuelEfficiency: 'Fuel Efficiency',
        fuelPrice: 'Fuel Price',
        distanceUnit: 'Distance Unit',
        efficiencyUnit: 'Efficiency Unit',
        
        // buttons
        print: 'Print',
        pdf: 'PDF',
        calculate: 'Calculate',
        share: 'Share',
        save: 'Save',
        history: 'History',
        
        // results table
        fuel: 'Fuel',
        totalCost: 'Total Cost',
        
        // units text
        liter: 'liter',
        ukGal: 'UK gal',
        usGal: 'US gal',
        m3: 'm³',
        km: 'km',
        mile: 'mile',
        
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
        
        // fuel specific
        vehicleType: 'Vehicle Type',
        car: 'Car',
        truck: 'Truck',
        bus: 'Bus',
        motorcycle: 'Motorcycle',
        efficiencyRating: 'Efficiency Rating',
        costPerKm: 'Cost per km'
    }
};

// زبان پیش‌فرض
let currentFuelLanguage = 'prs'; // prs, pus, eng

// تابع تغییر زبان
function changeFuelLanguage(lang) {
    if (!fuelLanguages[lang]) {
        console.error('Language not supported:', lang);
        return;
    }
    
    currentFuelLanguage = lang;
    const trans = fuelLanguages[lang];
    
    // به‌روزرسانی تمام متن‌های صفحه
    updateFuelTextContent(trans);
    
    // ذخیره در localStorage
    localStorage.setItem('preferredFuelLanguage', lang);
    
    // نمایش پیام
    showFuelAlert(trans.success, 'success');
}

// تابع به‌روزرسانی متن‌ها
function updateFuelTextContent(trans) {
    // header
    setFuelText('appTitle', trans.appTitle);
    setFuelText('appSubtitle', trans.appSubtitle);
    
    // menu
    setFuelText('menuQuantity', trans.quantity);
    setFuelText('menuRcc', trans.rcc);
    setFuelText('menuArea', trans.area);
    setFuelText('menuVolume', trans.volume);
    setFuelText('menuConvert', trans.convert);
    
    // sections
    setFuelText('journeyDetailsTitle', trans.roadDimensions);
    
    // labels
    setFuelText('totalDistanceLabel', trans.totalDistance);
    setFuelText('fuelEfficiencyLabel', trans.fuelEfficiency);
    setFuelText('fuelPriceLabel', trans.fuelPrice);
    setFuelText('distanceUnitLabel', trans.distanceUnit);
    setFuelText('efficiencyUnitLabel', trans.efficiencyUnit);
    setFuelText('vehicleTypeLabel', trans.vehicleType);
    
    // buttons
    setFuelText('printBtn', trans.print);
    setFuelText('pdfBtn', trans.pdf);
    setFuelText('calculateBtn', trans.calculate);
    setFuelText('shareBtn', trans.share);
    setFuelText('saveBtn', trans.save);
    setFuelText('historyBtn', trans.history);
    
    // results table headers
    setFuelText('materialHeader', trans.material || 'Material');
    setFuelText('quantityHeader', trans.quantity);
    setFuelText('unitHeader', trans.unit || 'Unit');
    
    // results table rows
    setFuelText('fuelText', trans.fuel);
    setFuelText('totalCostText', trans.totalCost);
    
    // footer
    setFuelText('speedText', trans.speed);
    setFuelText('batteryText', trans.battery);
    
    // conversion
    setFuelText('clickToConvert', trans.clickToConvert);
    
    // unit badges
    const badges = document.querySelectorAll('.unit-badge');
    if (badges.length >= 4) {
        badges[0].textContent = trans.liter;
        badges[1].textContent = trans.ukGal;
        badges[2].textContent = trans.usGal;
        badges[3].textContent = trans.m3;
    }
    
    // vehicle type options
    const vehicleTypeSelect = document.getElementById('vehicleType');
    if (vehicleTypeSelect) {
        const options = vehicleTypeSelect.options;
        if (options.length >= 4) {
            options[0].text = trans.car;
            options[1].text = trans.truck;
            options[2].text = trans.bus;
            options[3].text = trans.motorcycle;
        }
    }
}

// تابع کمکی برای تنظیم متن
function setFuelText(elementId, text) {
    const element = document.getElementById(elementId);
    if (element) {
        if (element.tagName === 'INPUT' || element.tagName === 'BUTTON' || element.tagName === 'SPAN') {
            if (element.tagName === 'BUTTON') {
                const span = element.querySelector('span');
                if (span) {
                    span.textContent = text;
                } else {
                    element.innerHTML = `<i class="${element.querySelector('i')?.className}"></i> ${text}`;
                }
            } else {
                element.textContent = text;
            }
        } else {
            element.textContent = text;
        }
    }
}

// بارگذاری زبان ذخیره شده
function loadFuelSavedLanguage() {
    const savedLang = localStorage.getItem('preferredFuelLanguage');
    if (savedLang && fuelLanguages[savedLang]) {
        changeFuelLanguage(savedLang);
        
        // تنظیم select
        const langSelect = document.getElementById('fuelLanguageSelect');
        if (langSelect) {
            langSelect.value = savedLang;
        }
    }
}

// اجرا بعد از بارگذاری صفحه
document.addEventListener('DOMContentLoaded', function() {
    loadFuelSavedLanguage();
});