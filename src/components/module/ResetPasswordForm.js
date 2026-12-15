
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

function ResetPasswordForm() {
  const router = useRouter();

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    setMessage("");
    setError("");

    if (newPassword !== confirmPassword) {
      setError("رمز عبور جدید و تکرار آن یکسان نیستند.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/auth/reset-password", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          newPassword,
          confirmPassword,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        setError(result.message || "تغییر رمز عبور انجام نشد.");
        return;
      }

      setMessage(result.message);
      setNewPassword("");
      setConfirmPassword("");

      setTimeout(() => {
        router.push("/signin");
      }, 2000);
    } catch (error) {
      console.error("Reset Password Error:", error);
      setError("ارتباط با سرور برقرار نشد.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="mb-2 block text-sm font-medium text-[#343434]">
          رمز عبور جدید
        </label>

        <input
          type="password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          placeholder="حداقل ۸ کاراکتر"
          minLength={8}
          required
          className="w-full rounded-xl border border-[#E8C8D2] px-4 py-3 text-sm outline-none transition focus:border-[#7B263F] focus:ring-2 focus:ring-[#7B263F]/10"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-[#343434]">
          تکرار رمز عبور جدید
        </label>

        <input
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="رمز جدید را دوباره وارد کنید"
          minLength={8}
          required
          className="w-full rounded-xl border border-[#E8C8D2] px-4 py-3 text-sm outline-none transition focus:border-[#7B263F] focus:ring-2 focus:ring-[#7B263F]/10"
        />
      </div>

      {message && (
        <p className="rounded-xl bg-green-50 px-4 py-3 text-sm text-green-700">
          {message}
        </p>
      )}

      {error && (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full cursor-pointer rounded-xl bg-[#7B263F] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#632033] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "در حال ثبت رمز جدید..." : "ثبت رمز عبور جدید"}
      </button>
    </form>
  );
}

export default ResetPasswordForm;
