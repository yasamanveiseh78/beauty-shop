
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

function ForgotPasswordForm() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [canReset, setCanReset] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    setLoading(true);
    setMessage("");
    setError("");
    setCanReset(false);

    try {
      const response = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const result = await response.json();

      if (!response.ok) {
        setError(result.message || "درخواست بازیابی انجام نشد.");
        return;
      }

      setMessage(result.message);
      setCanReset(result.canReset);
    } catch (error) {
      console.error("Forgot Password Error:", error);
      setError("ارتباط با سرور برقرار نشد.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="mb-2 block text-sm font-medium text-[#343434]">
          آدرس ایمیل
        </label>

        <input
          type="email"
          dir="ltr"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="example@email.com"
          required
          className="w-full rounded-xl border border-[#E8C8D2] px-4 py-3 text-left text-sm outline-none transition focus:border-[#7B263F] focus:ring-2 focus:ring-[#7B263F]/10"
        />
      </div>

      {message && (
        <p className="rounded-xl bg-green-50 px-4 py-3 text-sm leading-7 text-green-700">
          {message}
        </p>
      )}

      {error && (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </p>
      )}

      {canReset && (
        <button
          type="button"
          onClick={() => router.push("/reset-password")}
          className="w-full cursor-pointer rounded-xl border border-[#E8C8D2] bg-[#F9EEF1] px-5 py-3 text-sm font-medium text-[#7B263F] transition hover:bg-[#F3DDE4]"
        >
          بازیابی رمز عبور
        </button>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full cursor-pointer rounded-xl bg-[#7B263F] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#632033] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "در حال بررسی..." : "دریافت لینک بازیابی"}
      </button>
    </form>
  );
}

export default ForgotPasswordForm;
