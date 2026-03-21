// فایل زبان‌های چندگانه برای محاسبۀ دال یک‌طرفه (One Way Slab)
const oneWaySlabLanguages = {
    // ========== زبان دری (افغانستان) ==========
    prs: {
        // header
        appTitle: 'محاسبۀ دال یک‌طرفه',
        appSubtitle: 'محاسبۀ آرماتور، حجم بتن و بارهای دال یک‌طرفه',
        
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
        spanLength: 'طول دهانه (L)',
        spanWidth: 'عرض دال (b)',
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
        requiredSteelArea: 'مساحت فولاد مورد نیاز',
        providedSteelArea: 'مساحت فولاد تأمین شده',
        minSteelArea: 'حداقل فولاد',
        maxSteelArea: 'حداکثر فولاد',
        mainBarSpacing: 'فاصلۀ میلگردهای اصلی',
        distributionBarSpacing: 'فاصلۀ میلگردهای توزیع',
        momentCapacity: 'ظرفیت خمشی',
        shearCapacity: 'ظرفیت برشی',
        deflectionCheck: 'بررسی خیز',
        serviceability: 'قابلیت بهره‌برداری',
        
        // moments
        midspanMoment: 'لنگر وسط دهانه',
        supportMoment: 'لنگر تکیه‌گاه',
        designMoment: 'لنگر طراحی',
        shearForce: 'نیروی برشی',
        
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
        
        // one way slab specific
        simplySupported: 'تکیه‌گاه ساده',
        continuous: 'پیوسته',
        cantilever: 'طره‌ای',
        boundaryCondition: 'شرایط مرزی',
        spanEffectiveRatio: 'نسبت دهانه به عمق',
        
        // formulas
        momentFormula: 'Mu = wu × L² / 8',
        shearFormula: 'Vu = wu × L / 2',
        steelFormula: 'Ast = Mu / (0.87 × fy × 0.9 × d)'
    },
    
    // ========== زبان پشتو ==========
    pus: {
        // header
        appTitle: 'د یو طرفه سلب محاسبه',
        appSubtitle: 'د آرماتور، کنکریټ حجم او بارونو محاسبه د یو طرفه سلب لپاره',
        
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
        spanLength: 'د دهانه اوږدوالی (L)',
        spanWidth: 'د سلب پلنوالی (b)',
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
        requiredSteelArea: 'اړین فولاد ساحه',
        providedSteelArea: 'برابر شوی فولاد ساحه',
        minSteelArea: 'لږ تر لږه فولاد',
        maxSteelArea: 'ډېر تر ډېره فولاد',
        mainBarSpacing: 'د اصلي بارونو واټن',
        distributionBarSpacing: 'د توزیعي بارونو واټن',
        momentCapacity: 'د خم ظرفیت',
        shearCapacity: 'د قیچي ظرفیت',
        deflectionCheck: 'د خم وارېدلو کتنه',
        serviceability: 'د کارونې وړتیا',
        
        // moments
        midspanMoment: 'د منځ خم',
        supportMoment: 'د تکیه‌ګاه خم',
        designMoment: 'د طرحې خم',
        shearForce: 'د قیچي قوه',
        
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
        
        // one way slab specific
        simplySupported: 'ساده تکیه‌ګاه',
        continuous: 'پرله پسې',
        cantilever: 'طره‌ای',
        boundaryCondition: 'د حده شرطونه',
        spanEffectiveRatio: 'د دهانه او مؤثر ژوروالي تناسب',
        
        // formulas
        momentFormula: 'Mu = wu × L² / 8',
        shearFormula: 'Vu = wu × L / 2',
        steelFormula: 'Ast = Mu / (0.87 × fy × 0.9 × d)'
    },
    
    // ========== زبان انگلیسی ==========
    eng: {
        // header
        appTitle: 'One Way Slab Calculator',
        appSubtitle: 'Calculate reinforcement, concrete volume and loads for one-way slab',
        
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
        spanLength: 'Span Length (L)',
        spanWidth: 'Slab Width (b)',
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
        requiredSteelArea: 'Required Steel Area',
        providedSteelArea: 'Provided Steel Area',
        minSteelArea: 'Minimum Steel Area',
        maxSteelArea: 'Maximum Steel Area',
        mainBarSpacing: 'Main Bar Spacing',
        distributionBarSpacing: 'Distribution Bar Spacing',
        momentCapacity: 'Moment Capacity',
        shearCapacity: 'Shear Capacity',
        deflectionCheck: 'Deflection Check',
        serviceability: 'Serviceability',
        
        // moments
        midspanMoment: 'Midspan Moment',
        supportMoment: 'Support Moment',
        designMoment: 'Design Moment',
        shearForce: 'Shear Force',
        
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
        
        // one way slab specific
        simplySupported: 'Simply Supported',
        continuous: 'Continuous',
        cantilever: 'Cantilever',
        boundaryCondition: 'Boundary Condition',
        spanEffectiveRatio: 'Span to Effective Depth Ratio',
        
        // formulas
        momentFormula: 'Mu = wu × L² / 8',
        shearFormula: 'Vu = wu × L / 2',
        steelFormula: 'Ast = Mu / (0.87 × fy × 0.9 × d)'
    }
};

// زبان پیش‌فرض
let currentOneWaySlabLanguage = 'prs'; // prs, pus, eng

// تابع تغییر زبان
function changeOneWaySlabLanguage(lang) {
    if (!oneWaySlabLanguages[lang]) {
        console.error('Language not supported:', lang);
        return;
    }
    
    currentOneWaySlabLanguage = lang;
    const trans = oneWaySlabLanguages[lang];
    
    // به‌روزرسانی تمام متن‌های صفحه
    updateOneWaySlabTextContent(trans);
    
    // ذخیره در localStorage
    localStorage.setItem('preferredOneWaySlabLanguage', lang);
    
    // نمایش پیام
    showOneWaySlabAlert(trans.success, 'success');
}

// تابع به‌روزرسانی متن‌ها
function updateOneWaySlabTextContent(trans) {
    // header
    setOneWaySlabText('appTitle', trans.appTitle);
    setOneWaySlabText('appSubtitle', trans.appSubtitle);
    
    // menu
    setOneWaySlabText('menuQuantity', trans.quantity);
    setOneWaySlabText('menuRcc', trans.rcc);
    setOneWaySlabText('menuArea', trans.area);
    setOneWaySlabText('menuVolume', trans.volume);
    setOneWaySlabText('menuConvert', trans.convert);
    
    // sections
    setOneWaySlabText('slabDimensionsTitle', trans.slabDimensions);
    setOneWaySlabText('materialPropertiesTitle', trans.materialProperties);
    setOneWaySlabText('loadParametersTitle', trans.loadParameters);
    setOneWaySlabText('reinforcementDetailsTitle', trans.reinforcementDetails);
    
    // labels
    setOneWaySlabText('spanLengthLabel', trans.spanLength);
    setOneWaySlabText('spanWidthLabel', trans.spanWidth);
    setOneWaySlabText('slabThicknessLabel', trans.slabThickness);
    setOneWaySlabText('concreteGradeLabel', trans.concreteGrade);
    setOneWaySlabText('steelGradeLabel', trans.steelGrade);
    setOneWaySlabText('fyLabel', trans.fy);
    setOneWaySlabText('fcLabel', trans.fc);
    setOneWaySlabText('coverLabel', trans.cover);
    setOneWaySlabText('deadLoadLabel', trans.deadLoad);
    setOneWaySlabText('liveLoadLabel', trans.liveLoad);
    setOneWaySlabText('superimposedDeadLoadLabel', trans.superimposedDeadLoad);
    setOneWaySlabText('loadFactorsLabel', trans.loadFactors);
    setOneWaySlabText('mainBarDiameterLabel', trans.mainBarDiameter);
    setOneWaySlabText('distributionBarDiameterLabel', trans.distributionBarDiameter);
    setOneWaySlabText('boundaryConditionLabel', trans.boundaryCondition);
    setOneWaySlabText('lengthUnitLabel', trans.lengthUnit || trans.mm);
    
    // buttons
    setOneWaySlabText('printBtn', trans.print);
    setOneWaySlabText('pdfBtn', trans.pdf);
    setOneWaySlabText('calculateBtn', trans.calculate);
    setOneWaySlabText('shareBtn', trans.share);
    setOneWaySlabText('saveBtn', trans.save);
    setOneWaySlabText('historyBtn', trans.history);
    
    // results table headers
    setOneWaySlabText('parameterHeader', trans.parameter || 'Parameter');
    setOneWaySlabText('valueHeader', trans.value || 'Value');
    setOneWaySlabText('unitHeader', trans.unit || 'Unit');
    setOneWaySlabText('statusHeader', trans.status || 'Status');
    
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
            options[2].text = trans.cantilever;
        }
    }
    
    // footer
    setOneWaySlabText('speedText', trans.speed);
    setOneWaySlabText('batteryText', trans.battery);
    
    // conversion
    setOneWaySlabText('clickToConvert', trans.clickToConvert);
}

// تابع کمکی برای تنظیم متن
function setOneWaySlabText(elementId, text) {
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
function loadOneWaySlabSavedLanguage() {
    const savedLang = localStorage.getItem('preferredOneWaySlabLanguage');
    if (savedLang && oneWaySlabLanguages[savedLang]) {
        changeOneWaySlabLanguage(savedLang);
        
        // تنظیم select
        const langSelect = document.getElementById('oneWaySlabLanguageSelect');
        if (langSelect) {
            langSelect.value = savedLang;
        }
    }
}

// اجرا بعد از بارگذاری صفحه
document.addEventListener('DOMContentLoaded', function() {
    loadOneWaySlabSavedLanguage();
});