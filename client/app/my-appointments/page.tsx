
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Appointment {
  _id: string;
  customerName: string;
  customerPhone: string;
  service: {
    _id: string;
    name: string;
    price: number;
    duration: number;
  };
  startAt: string;
  endAt: string;
  status: "booked" | "cancelled";
}

export default function MyAppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const [actionMessage, setActionMessage] = useState("");
  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          setError("כדי לצפות בתורים שלך, יש להתחבר למערכת.");
          setLoading(false);
          return;
        }

        const response = await fetch(
          "http://localhost:5000/api/appointments/my",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "לא ניתן לטעון את התורים");
        }

        setAppointments(data.appointments || []);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "אירעה שגיאה בטעינת התורים"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, []);

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("he-IL", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

const handleCancel = async (appointmentId: string) => {
  const confirmed = window.confirm("האם את בטוחה שברצונך לבטל את התור?");

  if (!confirmed) return;

  try {
    setCancellingId(appointmentId);
    setActionMessage("");

    const token = localStorage.getItem("token");

    if (!token) {
      setActionMessage("יש להתחבר למערכת כדי לבטל תור.");
      return;
    }

    const response = await fetch(
      `http://localhost:5000/api/appointments/${appointmentId}/cancel`,
      {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "לא ניתן לבטל את התור.");
    }

    setAppointments((previousAppointments) =>
      previousAppointments.map((appointment) =>
        appointment._id === appointmentId
          ? { ...appointment, status: "cancelled" }
          : appointment
      )
    );

    setActionMessage("התור בוטל בהצלחה.");
  } catch (err) {
    setActionMessage(
      err instanceof Error ? err.message : "אירעה שגיאה בביטול התור."
    );
  } finally {
    setCancellingId(null);
  }
};

  const formatTime = (date: string) => {
    return new Date(date).toLocaleTimeString("he-IL", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const isUpcoming = (date: string) => new Date(date).getTime() >= Date.now();

  const upcomingAppointments = appointments.filter(
    (appointment) =>
      appointment.status === "booked" && isUpcoming(appointment.startAt)
  );

  const pastAppointments = appointments.filter(
    (appointment) =>
      appointment.status === "cancelled" ||
      !isUpcoming(appointment.startAt)
  );

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#090807] px-5 py-16 text-[#F7F3EA] md:px-12"
    >
      <div className="mx-auto max-w-6xl">
        <section className="mb-16 border-b border-[#C6A45A]/30 pb-12">
          <p className="mb-5 text-sm tracking-[0.35em] text-[#C6A45A]">
            BEAUTY LUXURY
          </p>

          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <h1 className="text-4xl font-light leading-tight md:text-6xl">
                חוויית היופי
                <span className="mt-2 block font-semibold text-[#C6A45A]">
                  והתורים שלך
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-7 text-[#F7F3EA]/60">
                כל רגע של טיפוח מתחיל כאן. כאן תוכלי לצפות בתורים שקבעת
                ולנהל את חוויית הטיפוח האישית שלך.
              </p>
            </div>

            <Link
              href="/booking"
              className="w-fit border border-[#C6A45A] px-8 py-4 text-sm text-[#C6A45A] transition hover:bg-[#C6A45A] hover:text-[#090807]"
            >
              קביעת תור חדש
            </Link>
          </div>
        </section>
        {actionMessage && (
  <div className="mb-8 border border-[#C6A45A]/40 bg-[#14120F] px-6 py-4 text-sm text-[#C6A45A]">
    {actionMessage}
  </div>
)}
        {loading ? (
          <div className="py-24 text-center text-[#C6A45A]">
            טוענת את התורים שלך...
          </div>
        ) : error ? (
          <div className="py-20 text-center">
            <p className="mb-6 text-[#F7F3EA]">{error}</p>
            <Link
              href="/login"
              className="border border-[#C6A45A] px-8 py-3 text-[#C6A45A]"
            >
              מעבר להתחברות
            </Link>
          </div>
        ) : appointments.length === 0 ? (
          <div className="border border-[#C6A45A]/20 px-6 py-20 text-center">
            <p className="mb-4 text-2xl font-light">המסע שלך מתחיל כאן</p>
            <p className="mb-8 text-sm text-[#F7F3EA]/50">
              עדיין לא קבעת תורים במערכת.
            </p>
            <Link
              href="/booking"
              className="bg-[#C6A45A] px-8 py-4 text-sm font-semibold text-[#090807] transition hover:bg-[#F7F3EA]"
            >
              קביעת התור הראשון שלי
            </Link>
          </div>
        ) : (
          <div className="space-y-16">
            <section>
              <div className="mb-8 flex items-center justify-between">
                <h2 className="text-2xl font-light">
                  התורים <span className="text-[#C6A45A]">הקרובים</span>
                </h2>
                <span className="text-sm text-[#C6A45A]">
                  {upcomingAppointments.length} תורים
                </span>
              </div>

              {upcomingAppointments.length === 0 ? (
                <p className="border-r-2 border-[#C6A45A] px-5 py-5 text-sm text-[#F7F3EA]/50">
                  אין לך כרגע תורים עתידיים.
                </p>
              ) : (
                <div className="space-y-5">
                  {upcomingAppointments.map((appointment) => (
                    <article
                      key={appointment._id}
                      className="relative overflow-hidden border border-[#C6A45A]/25 bg-[#14120F] transition hover:border-[#C6A45A]/70"
                    >
                      <div className="absolute right-0 top-0 h-full w-1 bg-[#C6A45A]" />

                      <div className="grid md:grid-cols-[180px_1fr]">
                        <div className="flex flex-col items-center justify-center border-b border-[#C6A45A]/20 bg-[#C6A45A]/5 px-6 py-9 text-center md:border-b-0 md:border-l">
                          <span className="mb-2 text-xs tracking-widest text-[#C6A45A]">
                            תאריך הטיפול
                          </span>
                          <span className="text-3xl font-light">
                            {new Date(appointment.startAt).getDate()}
                          </span>
                          <span className="mt-1 text-sm text-[#F7F3EA]/70">
                            {new Date(appointment.startAt).toLocaleDateString(
                              "he-IL",
                              { month: "long", year: "numeric" }
                            )}
                          </span>
                        </div>

                        <div className="flex flex-col justify-between gap-7 p-7 md:flex-row md:items-center md:p-10">
                          <div>
                            <span className="text-xs tracking-widest text-[#C6A45A]">
                              BEAUTY EXPERIENCE
                            </span>
                            <h3 className="mt-3 text-2xl font-medium">
                              {appointment.service?.name || "טיפול"}
                            </h3>

                            <div className="mt-5 flex flex-wrap gap-x-7 gap-y-3 text-sm text-[#F7F3EA]/60">
                              <span>
                                שעה: {formatTime(appointment.startAt)}
                              </span>
                              <span>
                                משך הטיפול: {appointment.service?.duration} דקות
                              </span>
                              <span>
                                מחיר: ₪{appointment.service?.price}
                              </span>
                            </div>
                          </div>

                
<div className="flex flex-col items-start gap-4 md:items-end">
  <span className="border border-[#C6A45A]/50 px-4 py-2 text-xs text-[#C6A45A]">
    תור מאושר
  </span>

  <span className="text-xs text-[#F7F3EA]/40">
    נשמח לראותך אצלנו
  </span>

  <button
    type="button"
    onClick={() => handleCancel(appointment._id)}
    disabled={cancellingId === appointment._id}
    className="flex items-center gap-2 border border-red-500/40 px-4 py-2 text-sm text-red-400 transition hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-50"
  >
    {cancellingId === appointment._id ? (
      "מבטלת..."
    ) : (
      <>
        <span>🗑</span>
        ביטול התור
      </>
    )}
  </button>
</div>

                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>

            <section>
              <div className="mb-8 flex items-center justify-between">
                <h2 className="text-2xl font-light">
                  היסטוריית <span className="text-[#C6A45A]">התורים</span>
                </h2>
                <span className="text-sm text-[#F7F3EA]/40">
                  {pastAppointments.length} תורים
                </span>
              </div>

              {pastAppointments.length === 0 ? (
                <p className="border-r-2 border-[#C6A45A]/30 px-5 py-5 text-sm text-[#F7F3EA]/40">
                  התורים הקודמים שלך יופיעו כאן.
                </p>
              ) : (
                <div className="space-y-3">
                  {pastAppointments.map((appointment) => (
                    <article
                      key={appointment._id}
                      className="flex flex-col justify-between gap-5 border-b border-[#F7F3EA]/10 py-6 opacity-70 transition hover:opacity-100 md:flex-row md:items-center"
                    >
                      <div>
                        <h3 className="text-lg">
                          {appointment.service?.name || "טיפול"}
                        </h3>
                        <p className="mt-2 text-sm text-[#F7F3EA]/45">
                          {formatDate(appointment.startAt)} ·{" "}
                          {formatTime(appointment.startAt)}
                        </p>
                      </div>

                      <div className="flex items-center gap-5">
                        <span className="text-sm text-[#F7F3EA]/50">
                          ₪{appointment.service?.price}
                        </span>
                        <span
                          className={`text-xs ${
                            appointment.status === "cancelled"
                              ? "text-red-400"
                              : "text-[#C6A45A]"
                          }`}
                        >
                          {appointment.status === "cancelled"
                            ? "בוטל"
                            : "הסתיים"}
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}

        <footer className="mt-20 border-t border-[#C6A45A]/20 pt-8 text-center">
          <p className="text-xs tracking-[0.3em] text-[#C6A45A]/70">
            BEAUTY LUXURY · YOUR BEAUTY, OUR PASSION
          </p>
        </footer>
      </div>
    </main>
  );
}
