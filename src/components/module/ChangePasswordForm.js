
"use client";

import { useState } from "react";

function ChangePasswordForm() {
  const [currentPassword, setCurrentPassword] = useState("");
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
      const response = await fetch("/api/users/change-password", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          currentPassword,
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

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error) {
      console.error("Change Password Error:", error);
      setError("ارتباط با سرور برقرار نشد.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="mb-2 block text-sm font-medium text-[#343434]">
          رمز عبور فعلی
        </label>

        <input
          type="password"
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
          placeholder="رمز فعلی خود را وارد کنید"
          required
          className="w-full rounded-xl border border-[#E8C8D2] px-4 py-3 text-sm outline-none transition focus:border-[#7B263F] focus:ring-2 focus:ring-[#7B263F]/10"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-[#343434]">
          رمز عبور جدید
        </label>

        <input
          type="password"
          value={newPassword}
          onChange={(e) => {
            setNewPassword(e.target.value);
            e.target.setCustomValidity("");
          }}
          onInvalid={(e) =>
            e.target.setCustomValidity(
              "رمز عبور جدید باید حداقل ۸ کاراکتر باشد."
            )
          }
          placeholder="رمز جدید خود را وارد کنید"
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
          onChange={(e) => {
            setConfirmPassword(e.target.value);
            e.target.setCustomValidity("");
          }}
          onInvalid={(e) =>
            e.target.setCustomValidity(
              "لطفاً رمز عبور جدید را دوباره وارد کنید."
            )
          }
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

      <div className="border-t border-[#F0DCE2] pt-5">
        <button
          type="submit"
          disabled={loading}
          className="cursor-pointer rounded-xl bg-[#7B263F] px-7 py-3 text-sm font-medium text-white transition hover:bg-[#632033] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "در حال تغییر رمز..." : "تغییر رمز عبور"}
        </button>
      </div>
    </form>
  );
}

export default ChangePasswordForm;
