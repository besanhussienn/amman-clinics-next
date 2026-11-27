import { getRequestConfig } from "next-intl/server";
import { routing } from "./routing";

export default getRequestConfig(async ({requestLocale})=>{
    // التحقق من اللغة المطلوبة او الرجوع للغة الافتراضية 
    let locale = await requestLocale;
    if(!locale || !routing.locales.includes(locale as 'ar' | 'en')){
        locale =routing.defaultLocale;
    
}
    return{
        locale,
        messages:(await import(`../../messages/${locale}.json`)).default
    };
}
)