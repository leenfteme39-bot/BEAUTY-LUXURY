
import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-[#C6A45A]/30 bg-[#090807] text-[#F7F3EA]">

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-12 md:grid-cols-3">

        <div className="flex flex-col items-center text-center md:items-start md:text-right">
          <Image
            src="/images/logo.png"
            alt="BEAUTY LUXURY"
            width={100}
            height={100}
            className="mb-4 object-contain"
          />

          <p className="max-w-xs text-sm leading-7 text-[#C6A45A]/70">
              חוויית טיפוח אישית ומפנקת באווירה יוקרתית</p>
        </div>

        <div className="text-center md:text-right">
          <h3 className="mb-5 text-lg font-semibold text-[#C6A45A]">
            קישורים מהירים
          </h3>

          <div className="flex flex-col gap-3 text-sm text-[#F7F3EA]/80">
            <Link href="/" className="transition hover:text-[#C6A45A]">
              דף הבית
            </Link>

            <Link href="/whoami" className="transition hover:text-[#C6A45A]">
              מי אנחנו
            </Link>

            <Link href="/services" className="transition hover:text-[#C6A45A]">
              הטיפולים שלנו
            </Link>

            <Link href="/booking" className="transition hover:text-[#C6A45A]">
              קביעת תור
            </Link>
          </div>
        </div>

        <div className="text-center md:text-right">
          <h3 className="mb-5 text-lg font-semibold text-[#C6A45A]">
            צרי קשר
          </h3>

          <div className="space-y-3 text-sm text-[#F7F3EA]/80">
        <a href="tel:0506957434"className="flex items-center gap-2 transition hover:text-[#C6A45A]">
        <Phone size={18} color="#C6A45A" />050-6957434</a>

<a
  href="https://www.instagram.com/1beautyluxur?hvrq=ejhkbWowZ204YzJh"
  target="_blank"
  rel="noopener noreferrer"
  className="flex items-center gap-2 transition hover:text-[#C6A45A]"
>
  <span className="text-[#C6A45A]"><img src="/images/gold-instagram.png" width={10} alt="" /></span>
    Beauty luxury
</a>

<a
  href="https://www.facebook.com/share/1AN1b6KrVa/?mibextid=wwXIfr"
  target="_blank"
  rel="noopener noreferrer"
  className="flex items-center gap-2 transition hover:text-[#C6A45A]"
>
  <span className="font-bold text-[#C6A45A]">f</span>
  Beauty luxury
</a>

       <p className="text-[#C6A45A]/70">נשמח לעמוד לשירותך</p>
          </div>
        </div>

      </div>

      <div className="border-t border-[#C6A45A]/20 px-6 py-5 text-center">
        <p className="text-xs text-[#F7F3EA]/50">
          © 2026 BEAUTY LUXURY כל הזכויות שמורות
        </p>
      </div>

    </footer>
  );
}
