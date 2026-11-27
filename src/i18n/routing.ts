import { defineRouting } from 'next-intl/routing';

export const routing=defineRouting({
    // اللغات المدعومة بالموقع
    locales:['ar','en'],
    
    //  اللغة الافتراضية للموقع بدون تحديد اللغة
    defaultLocale:'en'
});