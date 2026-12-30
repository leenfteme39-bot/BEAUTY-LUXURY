"use client";

import { useEffect, useState } from "react";

interface Service {
  _id: string;
  name: string;
  description: string;
  price: number;
  duration: number;
}

interface User {
  fullName: string;
  email: string;
  phone: string;
  role: string;
}

const serviceImages: Record<string, string> = {
  "טיפול לייזר": "/images/laser.png",
  "טיפול פנים": "/images/facial_treatments.png",
  "עיצוב גבות": "/images/EyeBrown_shaping.png",
  "החלקה אורגנית": "/images/organicHair.png",
};

export default function BookingPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [availableSlots, setAvailableSlots] = useState<string[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [slotsError, setSlotsError] = useState("");
  const [user, setUser] = useState<User | null>(null);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingError, setBookingError] = useState("");
  const [bookingSuccess, setBookingSuccess] = useState("");

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/services");
        const data = await response.json();

        if (response.ok) {
          setServices(data.services);
        }
      } catch (error) {
        console.error("Error fetching services:", error);
      }
    };

    fetchServices();
  }, []);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          setBookingError("יש להתחבר למערכת לפני קביעת תור");
          return;
        }

        const response = await fetch(
          "http://localhost:5000/api/users/profile",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "לא ניתן לטעון את פרטי המשתמש");
        }

        setUser(data.user);
      } catch (error) {
        console.error("Error fetching profile:", error);
        setBookingError("לא הצלחנו לטעון את פרטי המשתמש. נסי להתחבר מחדש.");
      } finally {
        setLoadingProfile(false);
      }
    };

    fetchProfile();
  }, []);

  const fetchAvailableSlots = async () => {
    if (!selectedService || !selectedDate) {
      setAvailableSlots([]);
      return;
    }

    try {
      setLoadingSlots(true);
      setSlotsError("");
      setAvailableSlots([]);

      const response = await fetch(
        `http://localhost:5000/api/appointments/available?date=${selectedDate}&service=${selectedService._id}`,
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load available slots");
      }

      setAvailableSlots(data.availableSlots);
    } catch (error) {
      console.error("Error fetching available slots:", error);
      setSlotsError("לא הצלחנו לטעון את השעות הפנויות");
    } finally {
      setLoadingSlots(false);
    }
  };

  useEffect(() => {
    setSelectedTime("");
    setBookingError("");
    setBookingSuccess("");

    if (selectedService && selectedDate) {
      fetchAvailableSlots();
    } else {
      setAvailableSlots([]);
      setSlotsError("");
    }
  }, [selectedService, selectedDate]);

  const handleBooking = async () => {
    if (!selectedService || !selectedDate || !selectedTime) {
      setBookingError("יש לבחור טיפול, תאריך ושעה");
      return;
    }

    if (!user) {
      setBookingError("יש להתחבר למערכת לפני קביעת תור");
      return;
    }

    try {
      setBookingLoading(true);
      setBookingError("");
      setBookingSuccess("");

      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error("פג תוקף ההתחברות. יש להתחבר מחדש.");
      }

      const startAt = new Date(
        `${selectedDate}T${selectedTime}:00`,
      ).toISOString();

      const response = await fetch("http://localhost:5000/api/appointments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          service: selectedService._id,
          startAt,
          customerName: user.fullName,
          customerPhone: user.phone,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          response.status === 409
            ? "השעה שבחרת כבר נתפסה. אנא בחרי שעה אחרת."
            : data.message || "לא הצלחנו לקבוע את התור",
        );
      }

      setBookingSuccess("התור נקבע בהצלחה! מחכות לך ב-BEAUTY LUXURY ❤️");
      setSelectedTime("");

      await fetchAvailableSlots();
    } catch (error) {
      console.error("Booking Error:", error);
      setBookingError(
        error instanceof Error ? error.message : "אירעה שגיאה בקביעת התור",
      );
    } finally {
      setBookingLoading(false);
    }
  };

  const today = new Date().toLocaleDateString("en-CA", {
    timeZone: "Asia/Jerusalem",
  });

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#090807] text-[#F7F3EA] px-5 py-12"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-[#C6A45A] tracking-[0.35em] text-sm mb-4">
            BEAUTY LUXURY
          </p>

          <h1 className="text-4xl md:text-5xl font-serif mb-5">קביעת תור</h1>

          <div className="w-24 h-[1px] bg-[#C6A45A] mx-auto mb-5" />

          <p className="text-[#B8B1A3] text-base">הרגע שלך לעצמך מתחיל כאן</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <section className="lg:col-span-2 space-y-8">
            <div className="bg-[#15130F] border border-[#3D3320] rounded-2xl p-7">
              <div className="flex items-center gap-4 mb-7">
                <span className="w-9 h-9 rounded-full border border-[#C6A45A] text-[#C6A45A] flex items-center justify-center">
                  01
                </span>

                <div>
                  <h2 className="text-xl font-semibold">בחירת טיפול</h2>

                  <p className="text-sm text-[#918879] mt-1">
                    בחרי את הטיפול המתאים לך
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {services.map((service) => (
                  <button
                    key={service._id}
                    type="button"
                    onClick={() => setSelectedService(service)}
                    className={`text-right overflow-hidden rounded-xl border transition duration-300 ${
                      selectedService?._id === service._id
                        ? "border-[#C6A45A] bg-[#292216]"
                        : "border-[#393329] bg-[#0D0C0A] hover:border-[#9C7D42]"
                    }`}
                  >
                    <div className="relative h-40">
                      <img
                        src={
                          serviceImages[service.name] ||
                          "/images/clinic-store.png"
                        }
                        alt={service.name}
                        className="w-full h-full object-cover"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />

                      {selectedService?._id === service._id && (
                        <span className="absolute top-3 left-3 bg-[#C6A45A] text-black text-xs px-3 py-1 rounded-full">
                          נבחר
                        </span>
                      )}
                    </div>

                    <div className="p-4">
                      <h3 className="text-lg font-semibold text-[#E5C77F]">
                        {service.name}
                      </h3>

                      <p className="text-sm text-[#A9A193] mt-2 line-clamp-2">
                        {service.description}
                      </p>

                      <div className="flex justify-between items-center mt-5 text-sm">
                        <span className="text-[#C6A45A]">₪{service.price}</span>

                        <span className="text-[#A9A193]">
                          {service.duration} דקות
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              {services.length === 0 && (
                <p className="text-center text-[#A9A193] py-8">
                  טוען טיפולים...
                </p>
              )}
            </div>

            <div className="bg-[#15130F] border border-[#3D3320] rounded-2xl p-7">
              <div className="flex items-center gap-4 mb-7">
                <span className="w-9 h-9 rounded-full border border-[#C6A45A] text-[#C6A45A] flex items-center justify-center">
                  02
                </span>

                <div>
                  <h2 className="text-xl font-semibold">בחירת תאריך</h2>

                  <p className="text-sm text-[#918879] mt-1">
                    מתי נוח לך להגיע?
                  </p>
                </div>
              </div>

              <label className="block text-sm text-[#C6A45A] mb-3">
                תאריך מבוקש
              </label>

              <input
                type="date"
                min={today}
                value={selectedDate}
                onChange={(e) => {
                  setSelectedDate(e.target.value);
                }}
                className="w-full bg-[#0D0C0A] border border-[#51452E] rounded-xl p-4 text-white outline-none focus:border-[#C6A45A] [color-scheme:dark]"
              />

              <p className="text-xs text-[#918879] mt-3">
                קבלת תורים בימים ראשון עד חמישי וביום שבת. יום שישי בתיאום מראש
                בלבד.
              </p>
            </div>

            <div className="bg-[#15130F] border border-[#3D3320] rounded-2xl p-7">
              <div className="flex items-center gap-4 mb-5">
                <span className="w-9 h-9 rounded-full border border-[#C6A45A] text-[#C6A45A] flex items-center justify-center">
                  03
                </span>

                <div>
                  <h2 className="text-xl font-semibold">בחירת שעה</h2>

                  <p className="text-sm text-[#918879] mt-1">
                    בחרי שעה שמתאימה לך
                  </p>
                </div>
              </div>

              <div>
                {loadingSlots && (
                  <p className="text-center text-[#C6A45A] py-6">
                    טוען שעות פנויות...
                  </p>
                )}

                {slotsError && (
                  <p className="text-center text-red-400 py-6">{slotsError}</p>
                )}

                {!selectedService || !selectedDate ? (
                  <p className="text-center text-[#918879] py-6">
                    תחילה בחרי טיפול ותאריך כדי לראות שעות פנויות.
                  </p>
                ) : !loadingSlots &&
                  availableSlots.length === 0 &&
                  !slotsError ? (
                  <p className="text-center text-[#918879] py-6">
                    לא נמצאו שעות פנויות בתאריך שבחרת.
                  </p>
                ) : (
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 mt-4">
                    {availableSlots.map((time) => (
                      <button
                        key={time}
                        type="button"
                        onClick={() => {
                          setSelectedTime(time);
                          setBookingError("");
                          setBookingSuccess("");
                        }}
                        className={`py-3 rounded-xl border transition duration-300 ${
                          selectedTime === time
                            ? "bg-[#C6A45A] text-black border-[#C6A45A] font-bold"
                            : "bg-[#0D0C0A] text-[#E5C77F] border-[#51452E] hover:border-[#C6A45A]"
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </section>

          <aside className="lg:col-span-1">
            <div className="bg-gradient-to-b from-[#211C12] to-[#11100D] border border-[#8B713D] rounded-2xl p-7 sticky top-8">
              <p className="text-[#C6A45A] text-sm tracking-widest mb-3">
                YOUR APPOINTMENT
              </p>

              <h2 className="text-2xl font-serif mb-6">סיכום ההזמנה</h2>

              <div className="h-[1px] bg-[#5A482A] mb-6" />

              <div className="space-y-5 text-sm">
                <div>
                  <p className="text-[#918879] mb-2">פרטי הלקוחה</p>

                  <p className="text-[#F7F3EA]">
                    {loadingProfile
                      ? "טוען פרטים..."
                      : user?.fullName || "לא זוהה משתמש"}
                  </p>

                  <p className="text-[#A9A193] mt-1">{user?.phone || ""}</p>
                </div>

                <div>
                  <p className="text-[#918879] mb-2">הטיפול שנבחר</p>

                  <p className="text-[#F7F3EA]">
                    {selectedService?.name || "טרם נבחר טיפול"}
                  </p>
                </div>

                <div>
                  <p className="text-[#918879] mb-2">תאריך</p>
                  <p>{selectedDate || "טרם נבחר תאריך"}</p>
                </div>

                <div>
                  <p className="text-[#918879] mb-2">שעה</p>
                  <p>{selectedTime || "טרם נבחרה שעה"}</p>
                </div>

                <div>
                  <p className="text-[#918879] mb-2">משך הטיפול</p>

                  <p>
                    {selectedService ? `${selectedService.duration} דקות` : "—"}
                  </p>
                </div>
              </div>

              <div className="h-[1px] bg-[#5A482A] my-6" />

              <div className="flex justify-between items-center mb-7">
                <span className="text-[#B8B1A3]">סה"כ לתשלום</span>

                <span className="text-2xl text-[#D7B66B]">
                  {selectedService ? `₪${selectedService.price}` : "₪—"}
                </span>
              </div>

              {bookingError && (
                <p className="text-center text-red-400 text-sm mb-4">
                  {bookingError}
                </p>
              )}

              {bookingSuccess && (
                <p className="text-center text-green-400 text-sm mb-4">
                  {bookingSuccess}
                </p>
              )}

              <button
                type="button"
                onClick={handleBooking}
                disabled={
                  !selectedService ||
                  !selectedDate ||
                  !selectedTime ||
                  bookingLoading ||
                  loadingProfile ||
                  !user
                }
                className="w-full py-4 rounded-xl bg-[#C6A45A] text-black font-semibold transition hover:bg-[#E0C47C] disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {bookingLoading ? "שומר את התור..." : "אישור וקביעת תור"}
              </button>

              <p className="text-center text-xs text-[#918879] mt-5">
                BEAUTY LUXURY · YOUR BEAUTY, OUR PASSION
              </p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
