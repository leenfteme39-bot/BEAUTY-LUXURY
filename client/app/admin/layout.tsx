
"use client";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";

export default function AdminLayout({
  children,}: {
  children: React.ReactNode;
}){
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.replace("/login");
  };

  const menuItems = [
    { title: "סקירה כללית", path: "/admin" },
    { title: "ניהול תורים", path: "/admin/appointments" },
    { title: "ניהול שירותים", path: "/admin/services" },
    { title: "ניהול לקוחות", path: "/admin/customers" },
    { title: "הגדרות העסק", path: "/admin/settings" },
  ];

  return (
    <main dir="rtl" className="relative min-h-screen overflow-hidden bg-[#090807] text-[#F7F3EA]">
      <div className="fixed inset-0">
        <img src="/images/clinic-store.png" alt="Beauty Luxury Clinic" className="h-full w-full object-cover opacity-90"/>
        <div className="absolute inset-0 bg-[#090807]/10" />
      </div>
      <aside className="fixed right-0 top-0 z-20 h-screen w-64 border-l border-[#C6A45A]/20 bg-[#11100E]/95 p-6">
        <div className="mb-4 flex justify-center">
          <img src="/images/logo.png" alt="Beauty Luxury Logo" className="h-24 w-24 object-contain"/>
        </div>
        <h1 className="mb-8 text-center text-xl font-bold tracking-widest text-[#C6A45A]">
          BEAUTY LUXURY
        </h1>
        <nav className="space-y-3">
          {menuItems.map((item) => {
            const isActive =
              item.path === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.path);

            return (
              <Link
                key={item.path}
                href={item.path}
                className={`block rounded-lg px-4 py-3 transition ${
                  isActive
                    ? "bg-[#C6A45A] font-semibold text-black"
                    : "text-gray-300 hover:bg-white/5 hover:text-[#C6A45A]"
                }`}
              >
                {item.title}
              </Link>
            );
          })}
        </nav>
      </aside>

      <section className="relative z-10 mr-64 min-h-screen p-10">

        <div className="mb-10 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold">
              מערכת ניהול
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="rounded-full border border-[#C6A45A]/40 bg-black/40 px-5 py-2 text-sm text-[#C6A45A]">
              מנהלת מערכת
            </div>

            <button
              onClick={handleLogout}
              className="rounded-full border border-red-400/50 px-5 py-2 text-sm text-red-300 transition hover:bg-red-500 hover:text-white"
            >
              התנתקות
            </button>
          </div>
        </div>
        {children}
      </section>
    </main>
  );
}
