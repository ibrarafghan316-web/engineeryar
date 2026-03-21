// فایل زبان‌های چندگانه برای محاسبۀ دال دو‌طرفه (Two Way Slab)
const twoWaySlabLanguages = {
    // ========== زبان دری (افغانستان) ==========
    prs: {
        // header
        appTitle: 'محاسبۀ دال دو‌طرفه',
        appSubtitle: 'محاسبۀ آرماتور، حجم بتن و بارهای دال دو‌طرفه',
        
        // units
        meter: 'متر',
        centimeter: 'سانتیمتر',
        millimeter: 'ملی‌متر',
        
        // sections
        slabDimensions: 'ابعاد دال',
        materialProperties: 'خواص مصالح',
        loadParameters: 'پارامترهای بار',
        reinforcementDetails: 'جزئیات آرماتور',
        results: 'نتایج',
        history: 'تاریخچه محاسبات',
        
        // labels
        spanLx: 'طول دهانه کوتاه (Lx)',
        spanLy: 'طول دهانه بلند (Ly)',
        slabThickness: 'ضخامت دال',
        concreteGrade: 'گریڈ کنکریت',
        steelGrade: 'گریڈ فولاد',
        fy: 'مقاومت تسلیم فولاد',
        fc: 'مقاومت فشاری بتن',
        cover: 'پوشش بتن',
        deadLoad: 'بار مرده',
        liveLoad: 'بار زنده',
        superimposedDeadLoad: 'بار مرده اضافی',
        loadFactors: 'ضرایب بار',
        
        // concrete grades
        m15: 'M15 (fck=15 MPa)',
        m20: 'M20 (fck=20 MPa)',
        m25: 'M25 (fck=25 MPa)',
        m30: 'M30 (fck=30 MPa)',
        
        // steel grades
        fe250: 'Fe250 (fy=250 MPa)',
        fe415: 'Fe415 (fy=415 MPa)',
        fe500: 'Fe500 (fy=500 MPa)',
        
        // reinforcement
        mainBarDiameter: 'قطر میلگرد اصلی',
        distributionBarDiameter: 'قطر میلگرد توزیع',
        barSpacing: 'فاصله میلگردها',
        
        // results
        effectiveDepth: 'عمق مؤثر',
        aspectRatio: 'نسبت ابعاد (Ly/Lx)',
        loadCoefficients: 'ضرایب بار',
        momentLx: 'لنگر در جهت Lx',
        momentLy: 'لنگر در جهت Ly',
        requiredSteelLx: 'فولاد مورد نیاز Lx',
        requiredSteelLy: 'فولاد مورد نیاز Ly',
        providedSteelLx: 'فولاد تأمین شده Lx',
        providedSteelLy: 'فولاد تأمین شده Ly',
        minSteel: 'حداقل فولاد',
        maxSteel: 'حداکثر فولاد',
        momentCapacityLx: 'ظرفیت خمشی Lx',
        momentCapacityLy: 'ظرفیت خمشی Ly',
        shearCapacity: 'ظرفیت برشی',
        deflectionCheck: 'بررسی خیز',
        cornerReinforcement: 'آرماتور گوشه‌ها',
        
        // status
        safe: 'ایمن',
        unsafe: 'ناایمن',
        optimized: 'بهینه',
        
        // units text
        mm: 'mm',
        cm: 'cm',
        m: 'm',
        kn: 'kN',
        knm: 'kN·m',
        mpa: 'MPa',
        mm2: 'mm²',
        
        // buttons
        print: 'پرینت',
        pdf: 'PDF',
        calculate: 'محاسبه',
        share: 'شریک',
        save: 'ذخیره',
        history: 'تاریخچه',
        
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
        
        // two way slab specific
        simplySupported: 'تکیه‌گاه ساده در چهار طرف',
        continuous: 'پیوسته',
        flatSlab: 'دال تخت',
        boundaryCondition: 'شرایط مرزی',
        panelType: 'نوع پانل',
        interiorPanel: 'پانل داخلی',
        edgePanel: 'پانل کناری',
        cornerPanel: 'پانل گوشه‌ای',
        
        // moment coefficients
        alphaX: 'ضریب αx',
        alphaY: 'ضریب αy',
        momentFormula: 'M = α × w × Lx²'
    },
    
    // ========== زبان پشتو ==========
    pus: {
        // header
        appTitle: 'د دو طرفه سلب محاسبه',
        appSubtitle: 'د آرماتور، کنکریټ حجم او بارونو محاسبه د دو طرفه سلب لپاره',
        
        // units
        meter: 'متر',
        centimeter: 'سانتي متر',
        millimeter: 'ملی متر',
        
        // sections
        slabDimensions: 'د سلب اندازه‌ګانې',
        materialProperties: 'د موادو خواص',
        loadParameters: 'د بار پارامترونه',
        reinforcementDetails: 'د آرماتور جزییات',
        results: 'پایلې',
        history: 'پخوانۍ محاسبې',
        
        // labels
        spanLx: 'د لنډي دهانې اوږدوالی (Lx)',
        spanLy: 'د اوږدې دهانې اوږدوالی (Ly)',
        slabThickness: 'د سلب ضخامت',
        concreteGrade: 'د کنکریټ ګریډ',
        steelGrade: 'د فولادو ګریډ',
        fy: 'د فولادو د حاصل مقاومت',
        fc: 'د کنکریټ د فشار مقاومت',
        cover: 'د کنکریټ پوښ',
        deadLoad: 'مړ بار',
        liveLoad: 'ژوندی بار',
        superimposedDeadLoad: 'اضافي مړ بار',
        loadFactors: 'د بار ضریبونه',
        
        // concrete grades
        m15: 'M15 (fck=15 MPa)',
        m20: 'M20 (fck=20 MPa)',
        m25: 'M25 (fck=25 MPa)',
        m30: 'M30 (fck=30 MPa)',
        
        // steel grades
        fe250: 'Fe250 (fy=250 MPa)',
        fe415: 'Fe415 (fy=415 MPa)',
        fe500: 'Fe500 (fy=500 MPa)',
        
        // reinforcement
        mainBarDiameter: 'د اصلي بار قطر',
        distributionBarDiameter: 'د توزیعي بار قطر',
        barSpacing: 'د بارونو واټن',
        
        // results
        effectiveDepth: 'مؤثر ژوروالی',
        aspectRatio: 'د ابعادو تناسب (Ly/Lx)',
        loadCoefficients: 'د بار ضریبونه',
        momentLx: 'خم د Lx په لور',
        momentLy: 'خم د Ly په لور',
        requiredSteelLx: 'اړین فولاد Lx',
        requiredSteelLy: 'اړین فولاد Ly',
        providedSteelLx: 'برابر شوی فولاد Lx',
        providedSteelLy: 'برابر شوی فولاد Ly',
        minSteel: 'لږ تر لږه فولاد',
        maxSteel: 'ډېر تر ډېره فولاد',
        momentCapacityLx: 'د خم ظرفیت Lx',
        momentCapacityLy: 'د خم ظرفیت Ly',
        shearCapacity: 'د قیچي ظرفیت',
        deflectionCheck: 'د خم وارېدلو کتنه',
        cornerReinforcement: 'د کونجونو آرماتور',
        
        // status
        safe: 'خوندي',
        unsafe: 'نا خوندي',
        optimized: 'بهینه',
        
        // units text
        mm: 'mm',
        cm: 'cm',
        m: 'm',
        kn: 'kN',
        knm: 'kN·m',
        mpa: 'MPa',
        mm2: 'mm²',
        
        // buttons
        print: 'چاپ',
        pdf: 'PDF',
        calculate: 'محاسبه',
        share: 'شریکول',
        save: 'ذخیره',
        history: 'تاریخچه',
        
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
        
        // two way slab specific
        simplySupported: 'په څلورو خواوو ساده تکیه‌ګاه',
        continuous: 'پرله پسې',
        flatSlab: 'مسطح سلب',
        boundaryCondition: 'د حده شرطونه',
        panelType: 'د پینل ډول',
        interiorPanel: 'داخلي پینل',
        edgePanel: 'څنګلی پینل',
        cornerPanel: 'کونجی پینل',
        
        // moment coefficients
        alphaX: 'ضریب αx',
        alphaY: 'ضریب αy',
        momentFormula: 'M = α × w × Lx²'
    },
    
    // ========== زبان انگلیسی ==========
    eng: {
        // header
        appTitle: 'Two Way Slab Calculator',
        appSubtitle: 'Calculate reinforcement, concrete volume and loads for two-way slab',
        
        // units
        meter: 'm',
        centimeter: 'cm',
        millimeter: 'mm',
        
        // sections
        slabDimensions: 'Slab Dimensions',
        materialProperties: 'Material Properties',
        loadParameters: 'Load Parameters',
        reinforcementDetails: 'Reinforcement Details',
        results: 'Results',
        history: 'Calculation History',
        
        // labels
        spanLx: 'Short Span (Lx)',
        spanLy: 'Long Span (Ly)',
        slabThickness: 'Slab Thickness',
        concreteGrade: 'Concrete Grade',
        steelGrade: 'Steel Grade',
        fy: 'Steel Yield Strength',
        fc: 'Concrete Compressive Strength',
        cover: 'Concrete Cover',
        deadLoad: 'Dead Load',
        liveLoad: 'Live Load',
        superimposedDeadLoad: 'Superimposed Dead Load',
        loadFactors: 'Load Factors',
        
        // concrete grades
        m15: 'M15 (fck=15 MPa)',
        m20: 'M20 (fck=20 MPa)',
        m25: 'M25 (fck=25 MPa)',
        m30: 'M30 (fck=30 MPa)',
        
        // steel grades
        fe250: 'Fe250 (fy=250 MPa)',
        fe415: 'Fe415 (fy=415 MPa)',
        fe500: 'Fe500 (fy=500 MPa)',
        
        // reinforcement
        mainBarDiameter: 'Main Bar Diameter',
        distributionBarDiameter: 'Distribution Bar Diameter',
        barSpacing: 'Bar Spacing',
        
        // results
        effectiveDepth: 'Effective Depth',
        aspectRatio: 'Aspect Ratio (Ly/Lx)',
        loadCoefficients: 'Load Coefficients',
        momentLx: 'Moment in Lx direction',
        momentLy: 'Moment in Ly direction',
        requiredSteelLx: 'Required Steel Lx',
        requiredSteelLy: 'Required Steel Ly',
        providedSteelLx: 'Provided Steel Lx',
        providedSteelLy: 'Provided Steel Ly',
        minSteel: 'Minimum Steel',
        maxSteel: 'Maximum Steel',
        momentCapacityLx: 'Moment Capacity Lx',
        momentCapacityLy: 'Moment Capacity Ly',
        shearCapacity: 'Shear Capacity',
        deflectionCheck: 'Deflection Check',
        cornerReinforcement: 'Corner Reinforcement',
        
        // status
        safe: 'Safe',
        unsafe: 'Unsafe',
        optimized: 'Optimized',
        
        // units text
        mm: 'mm',
        cm: 'cm',
        m: 'm',
        kn: 'kN',
        knm: 'kN·m',
        mpa: 'MPa',
        mm2: 'mm²',
        
        // buttons
        print: 'Print',
        pdf: 'PDF',
        calculate: 'Calculate',
        share: 'Share',
        save: 'Save',
        history: 'History',
        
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
        clickToConvert: 'Click to convert units',
        
        // menu
        quantity: 'Quantity',
        rcc: 'RCC',
        area: 'Area',
        volume: 'Volume',
        convert: 'Convert',
        
        // two way slab specific
        simplySupported: 'Simply Supported on Four Sides',
        continuous: 'Continuous',
        flatSlab: 'Flat Slab',
        boundaryCondition: 'Boundary Condition',
        panelType: 'Panel Type',
        interiorPanel: 'Interior Panel',
        edgePanel: 'Edge Panel',
        cornerPanel: 'Corner Panel',
        
        // moment coefficients
        alphaX: 'Coefficient αx',
        alphaY: 'Coefficient αy',
        momentFormula: 'M = α × w × Lx²'
    }
};

// زبان پیش‌فرض
let currentTwoWaySlabLanguage = 'prs'; // prs, pus, eng

// تابع تغییر زبان
function changeTwoWaySlabLanguage(lang) {
    if (!twoWaySlabLanguages[lang]) {
        console.error('Language not supported:', lang);
        return;
    }
    
    currentTwoWaySlabLanguage = lang;
    const trans = twoWaySlabLanguages[lang];
    
    // به‌روزرسانی تمام متن‌های صفحه
    updateTwoWaySlabTextContent(trans);
    
    // ذخیره در localStorage
    localStorage.setItem('preferredTwoWaySlabLanguage', lang);
    
    // نمایش پیام
    showTwoWaySlabAlert(trans.success, 'success');
}

// تابع به‌روزرسانی متن‌ها
function updateTwoWaySlabTextContent(trans) {
    // header
    setTwoWaySlabText('appTitle', trans.appTitle);
    setTwoWaySlabText('appSubtitle', trans.appSubtitle);
    
    // menu
    setTwoWaySlabText('menuQuantity', trans.quantity);
    setTwoWaySlabText('menuRcc', trans.rcc);
    setTwoWaySlabText('menuArea', trans.area);
    setTwoWaySlabText('menuVolume', trans.volume);
    setTwoWaySlabText('menuConvert', trans.convert);
    
    // sections
    setTwoWaySlabText('slabDimensionsTitle', trans.slabDimensions);
    setTwoWaySlabText('materialPropertiesTitle', trans.materialProperties);
    setTwoWaySlabText('loadParametersTitle', trans.loadParameters);
    setTwoWaySlabText('reinforcementDetailsTitle', trans.reinforcementDetails);
    
    // labels
    setTwoWaySlabText('spanLxLabel', trans.spanLx);
    setTwoWaySlabText('spanLyLabel', trans.spanLy);
    setTwoWaySlabText('slabThicknessLabel', trans.slabThickness);
    setTwoWaySlabText('concreteGradeLabel', trans.concreteGrade);
    setTwoWaySlabText('steelGradeLabel', trans.steelGrade);
    setTwoWaySlabText('fyLabel', trans.fy);
    setTwoWaySlabText('fcLabel', trans.fc);
    setTwoWaySlabText('coverLabel', trans.cover);
    setTwoWaySlabText('deadLoadLabel', trans.deadLoad);
    setTwoWaySlabText('liveLoadLabel', trans.liveLoad);
    setTwoWaySlabText('superimposedDeadLoadLabel', trans.superimposedDeadLoad);
    setTwoWaySlabText('loadFactorsLabel', trans.loadFactors);
    setTwoWaySlabText('mainBarDiameterLabel', trans.mainBarDiameter);
    setTwoWaySlabText('distributionBarDiameterLabel', trans.distributionBarDiameter);
    setTwoWaySlabText('boundaryConditionLabel', trans.boundaryCondition);
    setTwoWaySlabText('panelTypeLabel', trans.panelType);
    setTwoWaySlabText('lengthUnitLabel', trans.lengthUnit || trans.mm);
    
    // buttons
    setTwoWaySlabText('printBtn', trans.print);
    setTwoWaySlabText('pdfBtn', trans.pdf);
    setTwoWaySlabText('calculateBtn', trans.calculate);
    setTwoWaySlabText('shareBtn', trans.share);
    setTwoWaySlabText('saveBtn', trans.save);
    setTwoWaySlabText('historyBtn', trans.history);
    
    // results table headers
    setTwoWaySlabText('parameterHeader', trans.parameter || 'Parameter');
    setTwoWaySlabText('valueHeader', trans.value || 'Value');
    setTwoWaySlabText('unitHeader', trans.unit || 'Unit');
    setTwoWaySlabText('statusHeader', trans.status || 'Status');
    
    // concrete grade options
    const concreteGradeSelect = document.getElementById('concreteGrade');
    if (concreteGradeSelect) {
        const options = concreteGradeSelect.options;
        if (options.length >= 4) {
            options[0].text = trans.m15;
            options[1].text = trans.m20;
            options[2].text = trans.m25;
            options[3].text = trans.m30;
        }
    }
    
    // steel grade options
    const steelGradeSelect = document.getElementById('steelGrade');
    if (steelGradeSelect) {
        const options = steelGradeSelect.options;
        if (options.length >= 3) {
            options[0].text = trans.fe250;
            options[1].text = trans.fe415;
            options[2].text = trans.fe500;
        }
    }
    
    // boundary condition options
    const boundarySelect = document.getElementById('boundaryCondition');
    if (boundarySelect) {
        const options = boundarySelect.options;
        if (options.length >= 3) {
            options[0].text = trans.simplySupported;
            options[1].text = trans.continuous;
            options[2].text = trans.flatSlab;
        }
    }
    
    // panel type options
    const panelTypeSelect = document.getElementById('panelType');
    if (panelTypeSelect) {
        const options = panelTypeSelect.options;
        if (options.length >= 3) {
            options[0].text = trans.interiorPanel;
            options[1].text = trans.edgePanel;
            options[2].text = trans.cornerPanel;
        }
    }
    
    // footer
    setTwoWaySlabText('speedText', trans.speed);
    setTwoWaySlabText('batteryText', trans.battery);
    
    // conversion
    setTwoWaySlabText('clickToConvert', trans.clickToConvert);
}

// تابع کمکی برای تنظیم متن
function setTwoWaySlabText(elementId, text) {
    const element = document.getElementById(elementId);
    if (element) {
        if (element.tagName === 'INPUT' || element.tagName === 'BUTTON' || element.tagName === 'OPTION') {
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
function loadTwoWaySlabSavedLanguage() {
    const savedLang = localStorage.getItem('preferredTwoWaySlabLanguage');
    if (savedLang && twoWaySlabLanguages[savedLang]) {
        changeTwoWaySlabLanguage(savedLang);
        
        // تنظیم select
        const langSelect = document.getElementById('twoWaySlabLanguageSelect');
        if (langSelect) {
            langSelect.value = savedLang;
        }
    }
}

// اجرا بعد از بارگذاری صفحه
document.addEventListener('DOMContentLoaded', function() {
    loadTwoWaySlabSavedLanguage();
});