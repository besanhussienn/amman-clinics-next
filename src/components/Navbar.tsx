"use client";
import { useState } from "react";
import { createPortal } from "react-dom";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import LoginModal from "./LoginModal";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const Local = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const switchLocal = (targetlocal: "ar" | "en") => {
    if (Local === targetlocal) return;

    const segments = pathname.split("/").filter(Boolean);

    if (segments[0] === "en" || segments[0] === "ar") {
      segments[0] = targetlocal;
    } else {
      segments.unshift(targetlocal);
    }

    const search = typeof window !== "undefined" ? window.location.search : "";
    router.push(`/${segments.join("/")}${search}`);
    router.refresh();
  };

  const activeBtnClass =
    "px-2.5 sm:px-3 py-1 rounded-lg text-xs font-bold bg-white text-stone-900 shadow-sm transition cursor-pointer";
  const inactiveBtnClass =
    "px-2.5 sm:px-3 py-1 rounded-lg text-xs font-medium text-stone-600 hover:text-stone-900 transition cursor-pointer";

  return (
    <nav className="sticky top-0 z-40 bg-cream-200/95 backdrop-blur-md text-soft-taupe px-4 sm:px-8 py-3 sm:py-4 flex items-center justify-between gap-2 shadow-md border-b border-soft-taupe/15 transition-all">
      {/* Logo Section */}
      <div className="flex items-center shrink-0">
        <span className="text-xl sm:text-3xl font-extrabold tracking-tight text-stone-800 whitespace-nowrap">
          Amman<span className="text-emerald-700">.</span>Clinics
        </span>
      </div>

      {/* Links & Navigation Actions */}
      <div className="flex items-center gap-2 sm:gap-6 md:gap-8 shrink-0">
        <a
          href="#Contactus"
          className="hidden sm:inline-block text-stone-700 hover:text-stone-900 font-semibold text-sm md:text-base transition-colors whitespace-nowrap"
        >
          Contact us
        </a>

        {/* Language Switcher */}
        <div className="flex items-center bg-stone-200/60 p-0.5 sm:p-1 rounded-xl border border-stone-300/50">
          <button
            type="button"
            onClick={() => switchLocal("ar")}
            className={Local === "ar" ? activeBtnClass : inactiveBtnClass}
          >
            AR
          </button>
          <button
            type="button"
            onClick={() => switchLocal("en")}
            className={Local === "en" ? activeBtnClass : inactiveBtnClass}
          >
            EN
          </button>
        </div>

        {/* Login Button */}
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="bg-stone-800 text-white px-3 sm:px-5 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm font-semibold shadow-sm hover:bg-stone-900 hover:shadow-md transition-all active:scale-95 whitespace-nowrap cursor-pointer"
        >
          Login
        </button>
      </div>

      {/* Modal (rendered outside the nav using a portal) */}
      {isOpen &&
        createPortal(
          <LoginModal onClose={() => setIsOpen(false)} />,
          document.body
        )}
    </nav>
  );
}

export default Navbar;