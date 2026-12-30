
"use client";

import { useEffect, useState } from "react";

interface Service {
  _id: string;
  name: string;
  price: number;
  duration: number;
}

export default function AdminCreateAppointmentForm() {
  const [services, setServices] = useState<Service[]>([]);
  const [selectedService, setSelectedService] = useState("");

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");

  const [selectedDate, setSelectedDate] = useState("");
  const [availableSlots, setAvailableSlots] = useState<string[]>([]);
  const [selectedTime, setSelectedTime] = useState("");

  const [loadingSlots, setLoadingSlots] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  // Load services
  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/services"
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load services");
        }

        setServices(data.services);
      } catch (error) {
        console.error("Error loading services:", error);
        setMessage("לא הצלחנו לטעון את רשימת הטיפולים");
      }
    };

    fetchServices();
  }, []);

  // Load available slots
  const fetchAvailableSlots = async () => {
    if (!selectedDate || !selectedService) {
      setMessage("יש לבחור טיפול ותאריך");
      return;
    }

    try {
      setLoadingSlots(true);
      setMessage("");
      setSuccess(false);
      setAvailableSlots([]);
      setSelectedTime("");

      const response = await fetch(
        `http://localhost:5000/api/appointments/available?date=${selectedDate}&service=${selectedService}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load available slots");
      }

      setAvailableSlots(data.availableSlots);
    } catch (error) {
      console.error("Error loading available slots:", error);
      setMessage("לא הצלחנו לטעון שעות פנויות");
    } finally {
      setLoadingSlots(false);
    }
  };

  // Create appointment
  const handleCreateAppointment = async () => {
    setMessage("");
    setSuccess(false);

    if (
      !selectedService ||
      !customerName.trim() ||
      !customerPhone.trim() ||
      !selectedDate ||
      !selectedTime
    ) {
      setMessage("יש למלא את כל השדות ולבחור שעה");
      return;
    }

    if (!/^05\d{8}$/.test(customerPhone)) {
      setMessage("מספר הטלפון אינו תקין");
      return;
    }

    try {
      setSaving(true);

      const token = localStorage.getItem("token");

      if (!token) {
        setMessage("יש להתחבר מחדש למערכת");
        return;
      }

      const startAt = new Date(
        `${selectedDate}T${selectedTime}:00+02:00`
      ).toISOString();

      const response = await fetch(
        "http://localhost:5000/api/appointments/admin",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            service: selectedService,
            startAt,
            customerName: customerName.trim(),
            customerPhone,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 409) {
          setMessage("השעה כבר נתפסה. יש לבחור שעה אחרת.");
          await fetchAvailableSlots();
          return;
        }

        throw new Error(data.message || "Failed to create appointment");
      }

      setSuccess(true);
      setMessage("התור נקבע בהצלחה!");

      setCustomerName("");
      setCustomerPhone("");
      setSelectedService("");
      setSelectedDate("");
      setSelectedTime("");
      setAvailableSlots([]);
    } catch (error) {
      console.error("Error creating appointment:", error);
      setMessage(
        error instanceof Error
          ? error.message
          : "לא הצלחנו לקבוע את התור"
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="rounded-xl border border-[#C6A45A]/20 bg-[#151310]/95 p-6">
      <h2 className="text-xl font-bold text-[#C6A45A]">
        קביעת תור ללקוחה
      </h2>

      {/* Service selection */}
      <div className="mt-5">
        <label className="mb-2 block text-sm text-gray-300">
          בחירת טיפול
        </label>

        <select
          value={selectedService}
          onChange={(e) => {
            setSelectedService(e.target.value);
            setAvailableSlots([]);
            setSelectedTime("");
            setMessage("");
          }}
          className="w-full rounded-lg border border-[#C6A45A]/30 bg-[#151310] p-3 text-white outline-none"
        >
          <option value="">בחרי טיפול</option>

          {services.map((service) => (
            <option key={service._id} value={service._id}>
              {service.name} – ₪{service.price} ({service.duration} דקות)
            </option>
          ))}
        </select>
      </div>

      {/* Customer details */}
      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm text-gray-300">
            שם הלקוחה
          </label>

          <input
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="הכניסי שם מלא"
            className="w-full rounded-lg border border-[#C6A45A]/30 bg-[#151310] p-3 text-white outline-none"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm text-gray-300">
            מספר טלפון
          </label>

          <input
            type="tel"
            value={customerPhone}
            onChange={(e) => setCustomerPhone(e.target.value)}
            placeholder="05XXXXXXXX"
            dir="ltr"
            className="w-full rounded-lg border border-[#C6A45A]/30 bg-[#151310] p-3 text-white outline-none"
          />
        </div>
      </div>

      {/* Date selection */}
      <div className="mt-5">
        <label className="mb-2 block text-sm text-gray-300">
          בחירת תאריך
        </label>

        <input
          type="date"
          value={selectedDate}
          min={new Date().toLocaleDateString("en-CA", {
            timeZone: "Asia/Jerusalem",
          })}
          onChange={(e) => {
            setSelectedDate(e.target.value);
            setSelectedTime("");
            setAvailableSlots([]);
            setMessage("");
            setSuccess(false);
          }}
          className="w-full rounded-lg border border-[#C6A45A]/30 bg-[#151310] p-3 text-white outline-none"
        />
      </div>

      {/* Show available slots */}
      <button
        type="button"
        onClick={fetchAvailableSlots}
        disabled={!selectedDate || !selectedService || loadingSlots}
        className="mt-4 rounded-lg bg-[#C6A45A] px-6 py-3 font-bold text-black transition hover:bg-[#d8b96f] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loadingSlots ? "טוען שעות..." : "הצגת שעות פנויות"}
      </button>

      {/* Available slots */}
      {availableSlots.length > 0 && (
        <div className="mt-6">
          <label className="mb-3 block text-sm text-gray-300">
            בחירת שעה פנויה
          </label>

          <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5">
            {availableSlots.map((slot) => (
              <button
                key={slot}
                type="button"
                onClick={() => setSelectedTime(slot)}
                className={`rounded-lg border px-4 py-3 text-sm font-semibold transition ${
                  selectedTime === slot
                    ? "border-[#C6A45A] bg-[#C6A45A] text-black"
                    : "border-[#C6A45A]/30 bg-[#151310] text-white hover:border-[#C6A45A]"
                }`}
              >
                {slot}
              </button>
            ))}
          </div>
        </div>
      )}

      {availableSlots.length === 0 &&
        !loadingSlots &&
        selectedDate &&
        selectedService && (
          <p className="mt-4 text-sm text-gray-400">
            לא נמצאו שעות פנויות לתאריך שנבחר.
          </p>
        )}

      {/* Create appointment button */}
      <button
        type="button"
        onClick={handleCreateAppointment}
        disabled={saving}
        className="mt-7 w-full rounded-lg bg-[#C6A45A] px-6 py-3 font-bold text-black transition hover:bg-[#d8b96f] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {saving ? "שומר תור..." : "קביעת תור"}
      </button>

      {/* Messages */}
      {message && (
        <p
          className={`mt-4 text-center text-sm ${
            success ? "text-green-400" : "text-red-400"
          }`}
        >
          {message}
        </p>
      )}
    </div>
  );
}
