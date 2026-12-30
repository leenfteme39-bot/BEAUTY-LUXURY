
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const checkLogin = () => {
      setIsLoggedIn(!!localStorage.getItem("token"));
    };

    checkLogin();

    window.addEventListener("authChanged", checkLogin);
    window.addEventListener("storage", checkLogin);

    return () => {
      window.removeEventListener("authChanged", checkLogin);
      window.removeEventListener("storage", checkLogin);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("admin");

    setIsLoggedIn(false);

    window.dispatchEvent(new Event("authChanged"));

    router.push("/");
  };

  return (
    <nav className="w-full border-b border-[#C6A45A]/30 bg-[#090807]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-3 md:flex-row">
        <Link href="/">
          <Image
            src="/images/logo.png"
            alt="BEAUTY LUXURY"
            width={90}
            height={90}
            className="h-20 w-20 object-contain"
          />
        </Link>

        <div className="flex flex-wrap items-center justify-center gap-8">
          <Link href="/" className="text-[#F7F3EA] transition hover:text-[#C6A45A]">
            דף הבית
          </Link>

          <Link href="/whoami" className="text-[#F7F3EA] transition hover:text-[#C6A45A]">
            מי אנחנו
          </Link>

          <Link href="/services" className="text-[#F7F3EA] transition hover:text-[#C6A45A]">
            שירותים
          </Link>

          <Link href="/Products" className="text-[#F7F3EA] transition hover:text-[#C6A45A]">
            תקנון ותנאי שימוש
          </Link>

          {isLoggedIn ? (
            <>
              <Link href="/my-appointments" className="text-[#F7F3EA] transition hover:text-[#C6A45A]">
                התורים שלי
              </Link>

              <button
                onClick={handleLogout}
                className="text-[#C6A45A] transition hover:text-[#E0C47C]"
              >
                התנתקות
              </button>
            </>
          ) : (
            <>
              <Link href="/register" className="text-[#F7F3EA] transition hover:text-[#C6A45A]">
                הרשמה
              </Link>

              <Link href="/login" className="text-[#F7F3EA] transition hover:text-[#C6A45A]">
                התחברות
              </Link>
            </>
          )}
        </div>

        <Link
          href="/booking"
          className="rounded-md bg-[#C6A45A] px-6 py-3 font-semibold text-[#090807] transition hover:bg-[#D8BC7C]"
        >
          קביעת תור
        </Link>
      </div>
    </nav>
  );
}
