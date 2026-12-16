
export default function WhoAmI() {
  return (
    <main className="text-[#F7F3EA]">
      <section
        className="relative flex min-h-[700px] items-center justify-center bg-cover bg-center px-6 py-20"
        style={{
          backgroundImage: "url('/images/clinic-store.png')",
        }}
      >
        <div className="absolute inset-0 bg-black/65"></div>

        <div className="relative z-10 mx-auto w-full max-w-5xl text-center">

          <h2 className="fade-up delay-1 mb-10 text-4xl font-semibold text-[#C6A45A]">
            הסיפור שלנו
          </h2>

          <div className="fade-up delay-2 rounded-xl border border-[#C6A45A]/40 bg-[#090807]/85 p-8 md:p-12">

            <p className="text-lg leading-9 text-[#F7F3EA]">
              אנחנו מאמינות שכל אחת ראויה לזמן איכות לעצמה
              הקליניקה שלנו מציעה טיפולי לייזר וטיפולי פנים
              באווירה נעימה אישית ומפנקת
              <br />
              המטרה שלנו היא להעניק לכל לקוחה חוויית טיפוח
              אישית ולהתאים את הטיפול לצרכים ולרצונות שלה
            </p>

            <p className="mt-8 text-xl font-semibold text-[#C6A45A]">
              היופי שלך הוא הטיפול שלנו
            </p>

          </div>

          {/* Arrival Section */}
          <div className="mt-20">

            <h2 className="mb-10 text-3xl font-bold text-[#C6A45A]">
              איך מגיעים אלינו
            </h2>

            <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2">

              {/* Video */}
              <div className="rounded-xl border border-[#C6A45A]/40 bg-[#090807]/90 p-3">

                <h3 className="mb-4 text-xl font-semibold text-[#C6A45A]">
                  הדרך אלינו
                </h3>

                <video
                  controls
                  poster="/images/clinic-store.png"
                  className="w-full rounded-lg"
                >
                  <source
                    src="/videos/clinic-arrival.mp4"
                    type="video/mp4"
                  />
                </video>

              </div>

              {/* Contact Buttons */}
              <div className="flex flex-col gap-5">

                <a
                  href="https://waze.com/ul?q=%D8%A8%D9%8A%D9%88%D8%AA%D9%8A%20%D9%84%D9%88%D9%83%D8%B3%D8%B1%D9%8A-Beauty%20luxury&navigate=yes"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-4 rounded-xl border border-[#C6A45A]/40 bg-[#15120D] p-5 text-[#C6A45A] transition hover:scale-105 hover:bg-[#C6A45A] hover:text-[#090807]"
                >
                  <span className="text-3xl">➤</span>
                  <span className="text-lg font-bold">
                    ניווט באמצעות Waze
                  </span>
                </a>

                <a
                  href="https://maps.app.goo.gl/LnY92Mq2K5LYzD3t8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-4 rounded-xl border border-[#C6A45A]/40 bg-[#15120D] p-5 text-[#C6A45A] transition hover:scale-105 hover:bg-[#C6A45A] hover:text-[#090807]"
                >
                  <span className="text-3xl">📍</span>
                  <span className="text-lg font-bold">
                    הצגת המיקום במפה
                  </span>
                </a>

                <a
                  href="https://wa.me/972506957434?text=%D7%90%D7%A0%D7%99%20%D7%A6%D7%A8%D7%99%D7%9B%D7%94%20%D7%A2%D7%96%D7%A8%D7%94%20%D7%91%D7%94%D7%92%D7%A2%D7%94%20%D7%9C%D7%A7%D7%9C%D7%99%D7%A0%D7%99%D7%A7%D7%94"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-4 rounded-xl border border-[#B22222]/50 bg-[#15120D] p-5 text-[#B22222] transition hover:scale-105 hover:bg-[#B22222] hover:text-white"
                >
                  <span className="text-3xl">◉</span>
                  <span className="text-lg font-bold">
                    לא הצלחת להגיע? דברי איתנו
                  </span>
                </a>
              </div>

            </div>

            <p className="mt-8 text-[#C6A45A]/70">
              אנחנו כאן בשבילך ונשמח לעזור לך להגיע אלינו
            </p>

          </div>

        </div>
      </section>
    </main>
  );
}
