
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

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

  return (
    <main>
      <section
        className="relative flex min-h-[650px] items-center justify-center bg-cover bg-center px-6 text-center"
        style={{
          backgroundImage: "url('/images/hero-clinic.png')",
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 max-w-2xl text-[#F7F3EA]">
          <h1 className="fade-up mb-6 text-5xl font-bold tracking-widest text-[#C6A45A]">
            BEAUTY LUXURY
          </h1>

          <h2 className="fade-up delay-1 mb-5 text-3xl font-semibold">
            ברוכה הבאה לעולם של יופי וטיפוח
          </h2>

          <p className="fade-up delay-3 mb-8 text-[#C6A45A]">
            {isLoggedIn
              ? "שמחות לראות אותך שוב! חוויית הטיפוח שלך מחכה לך"
              : "הצטרפי אלינו והתחילי את חוויית הטיפוח שלך"}
          </p>

          <div className="fade-up delay-4 flex flex-col justify-center gap-4 sm:flex-row">
            {isLoggedIn ? (
              <Link
                href="/booking"
                className="rounded-md bg-[#C6A45A] px-10 py-4 font-semibold text-[#090807] transition hover:bg-[#D8BC7C]"
              >
                קביעת תור
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="rounded-md bg-[#C6A45A] px-10 py-4 font-semibold text-[#090807] transition hover:bg-[#D8BC7C]"
                >
                  כניסה לחשבון
                </Link>

                <Link
                  href="/register"
                  className="rounded-md border border-[#C6A45A] px-10 py-4 font-semibold text-[#C6A45A] transition hover:bg-[#C6A45A] hover:text-[#090807]"
                >
                  יצירת חשבון
                </Link>
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
