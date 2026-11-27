import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config={
    // يتجاهل ملفات النظام والصور والـ API ويطبق على باقي المسارات
    matcher:['/((?!api|_next|_vercel|.*\\..*).*)']
}