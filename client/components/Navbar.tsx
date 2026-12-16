
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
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

        <div className="flex flex-wrap items-center justify-center gap-12">
        
          <Link href="/" className="text-[#F7F3EA] transition hover:text-[#C6A45A]">
            דף הבית
          </Link>
          <Link href="/whoami" className="text-[#F7F3EA] transition hover:text-[#C6A45A]" >מי אנחנו </Link> 
          <Link href="/services" className="text-[#F7F3EA] transition hover:text-[#C6A45A]">
            שירותים
          </Link>
          <Link href="/Products" className="text-[#F7F3EA] transition hover:text-[#C6A45A]">
            המוצרים שלנו
          </Link>
          <Link href="/Products" className="text-[#F7F3EA] transition hover:text-[#C6A45A]">
            תקנון ותנאי שימוש
          </Link>
           <Link href="/register" className="text-[#F7F3EA] transition hover:text-[#C6A45A]">
            הרשמה
          </Link>
          <Link href="/login" className="text-[#F7F3EA] transition hover:text-[#C6A45A]">
            התחברות
          </Link>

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
