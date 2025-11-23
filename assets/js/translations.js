/**
 * Arabic Language Translations for PDF Tools Pro
 * Complete bilingual support with professional Arabic translations
 */

const translations = {
    en: {
        // Navigation
        home: 'Home',
        tools: 'Tools',
        github: 'GitHub',
        language: 'العربية',

        // Hero Section
        heroTitle: 'PDF Tools Pro',
        heroSubtitle: '30+ professional PDF tools, completely free. Process files directly in your browser - fast, secure, and 100% private.',

        // Features
        private: '100% Private',
        fast: 'Lightning Fast',
        free: 'Completely Free',
        offline: 'Works Offline',

        // Tool Categories
        viewingOrg: 'Viewing & Organization',
        conversion: 'Conversion Tools',
        editing: 'Editing & Enhancement',
        security: 'Security & Protection',
        advanced: 'Advanced Features',
        bonus: 'Bonus Tools',

        // Common Actions
        upload: 'Upload',
        download: 'Download',
        process: 'Process',
        convert: 'Convert',
        save: 'Save',
        cancel: 'Cancel',
        delete: 'Delete',

        // Messages
        uploadSuccess: 'File uploaded successfully!',
        processComplete: 'Processing complete!',
        downloadReady: 'Download ready!',
        error: 'An error occurred',

        // File Upload
        dropFiles: 'Drop files here or click to upload',
        supportedFormats: 'Supported formats',
        maxSize: 'Max size',

        // Footer
        footerTitle: 'PDF Tools Pro',
        footerDesc: '100% free, client-side PDF processing. Your files never leave your browser. Fast, secure, and private.',
        privacy: 'Privacy Policy',
        terms: 'Terms of Service',
        contact: 'Contact',
        copyright: 'Built with ❤️ using modern web technologies',
        poweredBy: 'Powered by PDF.js, pdf-lib, and other open-source libraries'
    },

    ar: {
        // Navigation
        home: 'الرئيسية',
        tools: 'الأدوات',
        github: 'جيت هاب',
        language: 'English',

        // Hero Section
        heroTitle: 'أدوات PDF الاحترافية',
        heroSubtitle: 'أكثر من 30 أداة احترافية لمعالجة ملفات PDF، مجانية تماماً. معالجة الملفات مباشرة في متصفحك - سريع، آمن، وخاص 100%.',

        // Features
        private: 'خصوصية 100%',
        fast: 'سرعة فائقة',
        free: 'مجاني بالكامل',
        offline: 'يعمل بدون إنترنت',

        // Tool Categories
        viewingOrg: 'العرض والتنظيم',
        conversion: 'أدوات التحويل',
        editing: 'التحرير والتحسين',
        security: 'الأمان والحماية',
        advanced: 'ميزات متقدمة',
        bonus: 'أدوات إضافية',

        // Common Actions
        upload: 'رفع',
        download: 'تحميل',
        process: 'معالجة',
        convert: 'تحويل',
        save: 'حفظ',
        cancel: 'إلغاء',
        delete: 'حذف',

        // Messages
        uploadSuccess: 'تم رفع الملف بنجاح!',
        processComplete: 'اكتملت المعالجة!',
        downloadReady: 'التحميل جاهز!',
        error: 'حدث خطأ',

        // File Upload
        dropFiles: 'اسحب الملفات هنا أو انقر للرفع',
        supportedFormats: 'الصيغ المدعومة',
        maxSize: 'الحجم الأقصى',

        // Footer
        footerTitle: 'أدوات PDF الاحترافية',
        footerDesc: 'معالجة PDF مجانية 100% على المتصفح. ملفاتك لا تغادر متصفحك أبداً. سريع، آمن، وخاص.',
        privacy: 'سياسة الخصوصية',
        terms: 'شروط الخدمة',
        contact: 'اتصل بنا',
        copyright: 'تم البناء بـ ❤️ باستخدام تقنيات الويب الحديثة',
        poweredBy: 'مدعوم بواسطة PDF.js وpdf-lib ومكتبات مفتوحة المصدر الأخرى'
    }
};

// Tool-specific translations
const toolTranslations = {
    en: {
        viewer: { title: 'PDF Viewer', desc: 'View and navigate PDFs with advanced controls' },
        merge: { title: 'Merge PDF', desc: 'Combine multiple PDFs into one' },
        split: { title: 'Split PDF', desc: 'Extract pages or split by ranges' },
        compress: { title: 'Compress PDF', desc: 'Reduce file size' },
        rotate: { title: 'Rotate PDF', desc: 'Rotate pages' },
        organize: { title: 'Organize PDF', desc: 'Reorder and delete pages' },
        pdfToJpg: { title: 'PDF to JPG', desc: 'Convert to JPG images' },
        pdfToPng: { title: 'PDF to PNG', desc: 'Convert to PNG images' },
        jpgToPdf: { title: 'JPG to PDF', desc: 'Create PDF from images' },
        pngToPdf: { title: 'PNG to PDF', desc: 'Convert PNG to PDF' },
        imagesToPdf: { title: 'Images to PDF', desc: 'Combine images into PDF' },
        extractText: { title: 'Extract Text', desc: 'Extract all text content' },
        extractImages: { title: 'Extract Images', desc: 'Get embedded images' },
        metadata: { title: 'PDF Metadata', desc: 'Edit document properties' },
        wordToPdf: { title: 'Word to PDF', desc: 'Convert DOCX to PDF' },
        pdfToWord: { title: 'PDF to Word', desc: 'Convert to editable DOCX' },
        excelToPdf: { title: 'Excel to PDF', desc: 'Convert XLSX to PDF' },
        pdfToExcel: { title: 'PDF to Excel', desc: 'Extract tables to XLSX' },
        pptToPdf: { title: 'PowerPoint to PDF', desc: 'Convert PPTX to PDF' },
        pdfToPpt: { title: 'PDF to PowerPoint', desc: 'Convert to PPTX' },
        htmlToPdf: { title: 'HTML to PDF', desc: 'Convert web pages' },
        pdfToHtml: { title: 'PDF to HTML', desc: 'Export as HTML' },
        pdfToText: { title: 'PDF to Text', desc: 'Plain text export' },
        pdfToPdfA: { title: 'PDF to PDF/A', desc: 'Archive format' },
        edit: { title: 'Edit PDF', desc: 'Add text, images, shapes' },
        crop: { title: 'Crop PDF', desc: 'Trim page margins' },
        pageNumbers: { title: 'Page Numbers', desc: 'Add custom numbering' },
        addWatermark: { title: 'Add Watermark', desc: 'Add watermarks' },
        removeWatermark: { title: 'Remove Watermark', desc: 'Remove watermarks' },
        sign: { title: 'Sign PDF', desc: 'Digital signatures' },
        redact: { title: 'Redact PDF', desc: 'Remove sensitive info' },
        repair: { title: 'Repair PDF', desc: 'Fix corrupted files' },
        optimize: { title: 'Optimize PDF', desc: 'Enhance performance' },
        protect: { title: 'Protect PDF', desc: 'Add password' },
        unlock: { title: 'Unlock PDF', desc: 'Remove password' },
        validate: { title: 'Validate PDF', desc: 'Check integrity' },
        compare: { title: 'Compare PDFs', desc: 'Side-by-side comparison' },
        headerFooter: { title: 'Headers & Footers', desc: 'Add headers/footers' },
        flatten: { title: 'Flatten PDF', desc: 'Flatten form fields' },
        formFiller: { title: 'Fill Forms', desc: 'Fill PDF forms' }
    },

    ar: {
        viewer: { title: 'عارض PDF', desc: 'عرض وتصفح ملفات PDF بأدوات متقدمة' },
        merge: { title: 'دمج PDF', desc: 'دمج عدة ملفات PDF في ملف واحد' },
        split: { title: 'تقسيم PDF', desc: 'استخراج الصفحات أو التقسيم بنطاقات' },
        compress: { title: 'ضغط PDF', desc: 'تقليل حجم الملف' },
        rotate: { title: 'تدوير PDF', desc: 'تدوير الصفحات' },
        organize: { title: 'تنظيم PDF', desc: 'إعادة ترتيب وحذف الصفحات' },
        pdfToJpg: { title: 'PDF إلى JPG', desc: 'التحويل إلى صور JPG' },
        pdfToPng: { title: 'PDF إلى PNG', desc: 'التحويل إلى صور PNG' },
        jpgToPdf: { title: 'JPG إلى PDF', desc: 'إنشاء PDF من الصور' },
        pngToPdf: { title: 'PNG إلى PDF', desc: 'تحويل PNG إلى PDF' },
        imagesToPdf: { title: 'صور إلى PDF', desc: 'دمج الصور في PDF' },
        extractText: { title: 'استخراج النص', desc: 'استخراج كل محتوى النص' },
        extractImages: { title: 'استخراج الصور', desc: 'الحصول على الصور المضمنة' },
        metadata: { title: 'بيانات PDF الوصفية', desc: 'تحرير خصائص المستند' },
        wordToPdf: { title: 'Word إلى PDF', desc: 'تحويل DOCX إلى PDF' },
        pdfToWord: { title: 'PDF إلى Word', desc: 'التحويل إلى DOCX قابل للتحرير' },
        excelToPdf: { title: 'Excel إلى PDF', desc: 'تحويل XLSX إلى PDF' },
        pdfToExcel: { title: 'PDF إلى Excel', desc: 'استخراج الجداول إلى XLSX' },
        pptToPdf: { title: 'PowerPoint إلى PDF', desc: 'تحويل PPTX إلى PDF' },
        pdfToPpt: { title: 'PDF إلى PowerPoint', desc: 'التحويل إلى PPTX' },
        htmlToPdf: { title: 'HTML إلى PDF', desc: 'تحويل صفحات الويب' },
        pdfToHtml: { title: 'PDF إلى HTML', desc: 'التصدير كـ HTML' },
        pdfToText: { title: 'PDF إلى نص', desc: 'تصدير نص عادي' },
        pdfToPdfA: { title: 'PDF إلى PDF/A', desc: 'صيغة الأرشيف' },
        edit: { title: 'تحرير PDF', desc: 'إضافة نص وصور وأشكال' },
        crop: { title: 'قص PDF', desc: 'قص هوامش الصفحة' },
        pageNumbers: { title: 'أرقام الصفحات', desc: 'إضافة ترقيم مخصص' },
        addWatermark: { title: 'إضافة علامة مائية', desc: 'إضافة علامات مائية' },
        removeWatermark: { title: 'إزالة العلامة المائية', desc: 'إزالة العلامات المائية' },
        sign: { title: 'توقيع PDF', desc: 'التوقيعات الرقمية' },
        redact: { title: 'حجب PDF', desc: 'إزالة معلومات حساسة' },
        repair: { title: 'إصلاح PDF', desc: 'إصلاح الملفات التالفة' },
        optimize: { title: 'تحسين PDF', desc: 'تحسين الأداء' },
        protect: { title: 'حماية PDF', desc: 'إضافة كلمة مرور' },
        unlock: { title: 'فك قفل PDF', desc: 'إزالة كلمة المرور' },
        validate: { title: 'التحقق من PDF', desc: 'فحص السلامة' },
        compare: { title: 'مقارنة PDFs', desc: 'مقارنة جنباً إلى جنب' },
        headerFooter: { title: 'رؤوس وتذييلات', desc: 'إضافة رؤوس وتذييلات' },
        flatten: { title: 'تسطيح PDF', desc: 'تسطيح حقول النماذج' },
        formFiller: { title: 'ملء النماذج', desc: 'ملء نماذج PDF' }
    }
};

// Export translations
window.Translations = translations;
window.ToolTranslations = toolTranslations;

// Get current language
function getCurrentLanguage() {
    return localStorage.getItem('pdftools_lang') || 'en';
}

// Translate function
function t(key) {
    const lang = getCurrentLanguage();
    return translations[lang][key] || translations.en[key] || key;
}

// Tool translate function
function tt(toolKey, prop) {
    const lang = getCurrentLanguage();
    return toolTranslations[lang][toolKey]?.[prop] || toolTranslations.en[toolKey]?.[prop] || '';
}

window.t = t;
window.tt = tt;
