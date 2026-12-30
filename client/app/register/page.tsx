
"use client";

import { useState } from "react";
import Link from "next/link";

export default function Register() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showErrors, setShowErrors] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setemail] = useState("");
  const [phone, setphone] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  function checkPassword() {
    return password === confirmPassword;
  }

  async function handleRegister() {
    setShowErrors(true);
    setError("");
    setSuccess("");

    if (
      fullName.trim() === "" ||
      email.trim() === "" ||
      phone.trim() === "" ||
      password === "" ||
      confirmPassword === ""
    ) {
      return;
    }

    if (!checkPassword()) {
      return;
    }

    if (password.length < 8) {
      setError("הסיסמה חייבת להכיל לפחות 8 תווים");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("כתובת המייל אינה תקינה");
      return;
    }

    if (!/^05\d{8}$/.test(phone)) {
      setError("מספר הטלפון חייב להכיל 10 ספרות ולהתחיל ב-05");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/users/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            fullName,
            email,
            phone,
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(
          data.message === "Email already exists"
            ? "כתובת המייל כבר רשומה במערכת"
            : data.message || "אירעה שגיאה בתהליך ההרשמה"
        );
        return;
      }

      setSuccess("ההרשמה בוצעה בהצלחה! אפשר להתחבר לחשבון.");

      setFullName("");
      setemail("");
      setphone("");
      setPassword("");
      setConfirmPassword("");
      setShowErrors(false);
    } catch {
      setError("לא ניתן להתחבר לשרת. נסי שוב מאוחר יותר");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#090807] px-6 py-12">
      <div className="flex">
        <img
          src="/images/clinicCasher.png"
          className="w-1/2 h-screen object-cover"
          alt=""
        />

        <div className="w-1/2 min-h-screen flex flex-col justify-center items-center gap-6 py-10">
          <h1 className="text-center text-4xl font-bold text-[#C6A45A]">
            יצירת חשבון חדש
          </h1>

          <div className="w-3/4 flex flex-col gap-2">
            <label className="text-[#F7F3EA] text-lg">שם מלא</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              className="w-full rounded-lg border border-[#C6A45A]/50 bg-[#15120D] px-4 py-3 text-[#F7F3EA] outline-none focus:border-[#C6A45A]"
              placeholder="הכניסי שם מלא"
            />
            {showErrors && fullName.trim() === "" && (
              <p className="text-red-500 text-sm">יש למלא את השם</p>
            )}
          </div>

          <div className="w-3/4 flex flex-col gap-2">
            <label className="text-[#F7F3EA] text-lg">מייל</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setemail(e.target.value)}
              required
              className="w-full rounded-lg border border-[#C6A45A]/50 bg-[#15120D] px-4 py-3 text-[#F7F3EA] outline-none focus:border-[#C6A45A]"
              placeholder="הכניסי מייל"
            />
            {showErrors && email.trim() === "" && (
              <p className="text-red-500 text-sm">יש למלא את המייל</p>
            )}
          </div>

          <div className="w-3/4 flex flex-col gap-2">
            <label className="text-[#F7F3EA] text-lg">מספר טלפון</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setphone(e.target.value)}
              required
              className="w-full rounded-lg border border-[#C6A45A]/50 bg-[#15120D] px-4 py-3 text-[#F7F3EA] outline-none focus:border-[#C6A45A]"
              placeholder="הכניסי מספר טלפון"
            />
            {showErrors && phone.trim() === "" && (
              <p className="text-red-500 text-sm">יש למלא מספר טלפון</p>
            )}
          </div>

          <div className="w-3/4 flex flex-col gap-2">
            <label className="text-[#F7F3EA] text-lg">תאריך לידה</label>
            <input
              type="date"
              className="w-full rounded-lg border border-[#C6A45A]/50 bg-[#15120D] px-4 py-3 text-[#F7F3EA] outline-none focus:border-[#C6A45A]"
            />
          </div>

          <div className="w-3/4 flex flex-col gap-2">
            <label className="text-[#F7F3EA] text-lg">סיסמה</label>
            <input
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              className="w-full rounded-lg border border-[#C6A45A]/50 bg-[#15120D] px-4 py-3 text-[#F7F3EA] outline-none focus:border-[#C6A45A]"
              placeholder="הכניסי סיסמה"
            />
            {showErrors && password === "" && (
              <p className="text-red-500 text-sm">יש למלא את הסיסמה</p>
            )}
          </div>

          <div className="w-3/4 flex flex-col gap-2">
            <label className="text-[#F7F3EA] text-lg">אימות סיסמה</label>
            <input
              required
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full rounded-lg border border-[#C6A45A]/50 bg-[#15120D] px-4 py-3 text-[#F7F3EA] outline-none focus:border-[#C6A45A]"
              placeholder="אימות סיסמה"
            />
            {showErrors && confirmPassword === "" && (
              <p className="text-red-500 text-sm">
                יש למלא את אימות הסיסמה
              </p>
            )}
          </div>

          {showErrors && password !== "" && confirmPassword !== "" && !checkPassword() && (
            <p className="text-red-500 text-sm">הסיסמאות אינן תואמות</p>
          )}

          {error && (
            <p className="text-red-500 text-center">{error}</p>
          )}

          {success && (
            <p className="text-green-500 text-center">{success}</p>
          )}

          <button
            className="w-3/4 rounded-full bg-[#C6A45A] py-2 text-lg font-bold text-[#090807] shadow-ld transition-all duration-300 hover:bg-[#F7F3EA] hover:scale-105 disabled:opacity-50"
            type="button"
            onClick={handleRegister}
            disabled={loading}
          >
            {loading ? "נרשמת..." : "יצירת חשבון"}
          </button>

          <Link
            href="/login"
            className="mr-2 text-[#C6A45A] hover:text-[#F7F3EA]"
          >
            כבר יש לך חשבון? תתחברי כאן
          </Link>
        </div>
      </div>
    </main>
  );
}
