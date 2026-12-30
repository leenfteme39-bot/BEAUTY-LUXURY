"use client";

import { useEffect, useState } from "react";
import AdminCreateAppointmentForm from "./components/AdminCreateAppointmentForm";

interface Appointment {
  _id: string;
  customerName: string;
  customerPhone: string;
  service: {
    name: string;
    price: number;
    duration: number;
  };
  startAt: string;
  endAt: string;
  status: string;
}

export default function AdminAppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showCreateForm, setShowCreateForm] = useState(false);

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          "http://localhost:5000/api/appointments/admin",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load appointments");
        }

        setAppointments(data.appointments);
      } catch (error) {
        console.error("Error:", error);
        setError("לא הצלחנו לטעון את התורים");
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, []);

  const filteredAppointments = appointments.filter((appointment) => {
    if (statusFilter === "all") return true;

    return appointment.status === statusFilter;
  });

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#C6A45A]">ניהול תורים</h1>

          <p className="mt-2 text-sm text-gray-300">
            צפייה וניהול כל התורים של לקוחות הקליניקה
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowCreateForm(!showCreateForm)}
          className="rounded-lg bg-[#C6A45A] px-5 py-3 font-bold text-black transition hover:bg-[#d8b96f]"
        >
          {showCreateForm ? "סגירת הטופס" : "+ קביעת תור ללקוחה"}
        </button>
      </div>

      {showCreateForm && (
        <div className="mb-8">
          <AdminCreateAppointmentForm />
        </div>
      )}

      {loading && <p className="text-gray-300">טוען תורים...</p>}

      {error && <p className="text-red-400">{error}</p>}

      {!loading && !error && (
        <div>
          <div className="mb-5 rounded-xl border border-[#C6A45A]/20 bg-[#151310]/90 p-5">
            <p className="text-sm text-gray-400">סך כל התורים</p>
            <p className="mt-2 text-3xl font-bold text-[#C6A45A]">
              {appointments.length}
            </p>
          </div>

          <div className="mb-5 flex items-center gap-4">
            <label className="text-sm text-gray-300">סינון לפי סטטוס:</label>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-[#C6A45A]/30 bg-[#151310] px-4 py-2 text-sm text-white outline-none"
            >
              <option value="all">כל התורים</option>
              <option value="booked">תורים מאושרים</option>
              <option value="cancelled">תורים שבוטלו</option>
            </select>
          </div>

          <div className="overflow-x-auto rounded-xl border border-[#C6A45A]/20 bg-[#151310]/95">
            <table className="w-full text-right">
              <thead className="border-b border-[#C6A45A]/20 bg-black/30">
                <tr className="text-sm text-[#C6A45A]">
                  <th className="p-4">לקוחה</th>
                  <th className="p-4">טלפון</th>
                  <th className="p-4">טיפול</th>
                  <th className="p-4">תאריך</th>
                  <th className="p-4">שעה</th>
                  <th className="p-4">מחיר</th>
                  <th className="p-4">סטטוס</th>
                </tr>
              </thead>

              <tbody>
                {filteredAppointments.map((appointment) => (
                  <tr
                    key={appointment._id}
                    className="border-b border-white/5 text-sm text-gray-200 transition hover:bg-white/5"
                  >
                    <td className="p-4">{appointment.customerName}</td>
                    <td className="p-4" dir="ltr">
                      {appointment.customerPhone}
                    </td>
                    <td className="p-4">{appointment.service?.name || "—"}</td>
                    <td className="p-4">
                      {new Date(appointment.startAt).toLocaleDateString(
                        "he-IL",
                        { timeZone: "Asia/Jerusalem" },
                      )}
                    </td>
                    <td className="p-4">
                      {new Date(appointment.startAt).toLocaleTimeString(
                        "he-IL",
                        {
                          hour: "2-digit",
                          minute: "2-digit",
                          timeZone: "Asia/Jerusalem",
                        },
                      )}
                    </td>
                    <td className="p-4">
                      ₪{appointment.service?.price ?? "—"}
                    </td>
                    <td className="p-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs ${
                          appointment.status === "booked"
                            ? "bg-green-500/15 text-green-400"
                            : "bg-red-500/15 text-red-400"
                        }`}
                      >
                        {appointment.status === "booked" ? "מאושר" : "מבוטל"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredAppointments.length === 0 && (
              <p className="p-6 text-center text-gray-400">
                לא נמצאו תורים להצגה
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
