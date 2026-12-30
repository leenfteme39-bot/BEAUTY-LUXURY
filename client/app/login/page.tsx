
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setError("");

    if (!email || !password) {
      setError("יש למלא כתובת מייל וסיסמה");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("http://localhost:5000/api/users/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setError(data.message || "כתובת המייל או הסיסמה שגויים");
        return;
      }

      if (!data.token || !data.user) {
        setError("התקבלה תשובה לא תקינה מהשרת");
        return;
      }

      localStorage.setItem("token", data.token);

      console.log("USER ROLE:", data.user.role);

      if (data.user.role === "admin") {
        router.push("/admin");
      } else {
        router.push("/");
      }
    } catch (error) {
      console.error("Login Error:", error);
      setError("לא ניתן להתחבר לשרת. נסי שוב מאוחר יותר");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative h-screen overflow-hidden bg-[#090807]">
      <img
        src="/images/backLogin.png"
        className="absolute inset-0 w-full h-full object-cover"
        alt="Beauty Luxury"
      />

      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 flex h-full items-center justify-center px-4">
        <div className="w-full max-w-md rounded-2xl border border-[#C6A45A]/40 bg-black/60 p-10 shadow-2xl backdrop-blur-md">
          <h1 className="text-center text-4xl font-bold text-[#C6A45A] mb-8">
            כניסה לחשבון
          </h1>

          <div className="flex flex-col gap-3 mb-6">
            <label className="text-[#F7F3EA] text-lg">
              כתובת מייל
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="הכניסי כתובת מייל"
              className="w-full rounded-lg border border-[#C6A45A]/40 bg-black/50 px-4 py-3 text-[#F7F3EA] outline-none focus:border-[#C6A45A]"
            />
          </div>

          <div className="flex flex-col gap-3 mb-6">
            <label className="text-[#F7F3EA] text-lg">
              סיסמה
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="הכניסי סיסמה"
                className="w-full rounded-lg border border-[#C6A45A]/40 bg-black/50 px-4 py-3 pl-12 text-[#F7F3EA] outline-none focus:border-[#C6A45A]"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#C6A45A]"
              >
                {showPassword ? "🙈" : "👁"}
              </button>
            </div>
          </div>

          {error && (
            <p className="text-red-400 text-center mb-5">
              {error}
            </p>
          )}

          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full rounded-full bg-[#C6A45A] py-3 text-lg font-bold text-[#090807] transition-all duration-300 hover:bg-[#F7F3EA] hover:scale-105 disabled:opacity-50"
          >
            {loading ? "מתחברת..." : "התחברות"}
          </button>

          <p className="text-center text-[#F7F3EA]/70 mt-8">
            עדיין אין לך חשבון?
            <a
              href="/register"
              className="text-[#C6A45A] mr-2 hover:text-[#F7F3EA]"
            >
              יצירת חשבון
            </a>
          </p>
        </div>
      </div>
    </main>
  );
}
