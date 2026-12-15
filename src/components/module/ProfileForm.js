
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

import {
  FiUser,
  FiMail,
  FiEdit2,
  FiSave,
  FiX,
  FiCheckCircle,
  FiAlertCircle,
  FiLoader,
} from "react-icons/fi";

function ProfileForm({ user }) {
  const router = useRouter();
  const { update } = useSession();

  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");

  const [savedName, setSavedName] = useState(user?.name || "");
  const [savedEmail, setSavedEmail] = useState(user?.email || "");

  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function handleEdit() {
    setMessage("");
    setError("");
    setIsEditing(true);
  }

  function handleCancel() {
    setName(savedName);
    setEmail(savedEmail);
    setMessage("");
    setError("");
    setIsEditing(false);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setLoading(true);
    setMessage("");
    setError("");

    try {
      const response = await fetch("/api/users/me", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        setError(result.message || "ویرایش اطلاعات انجام نشد.");
        return;
      }

      // به‌روزرسانی اطلاعات Session از روی دیتابیس
      await update();

      setName(result.data.name);
      setEmail(result.data.email);

      setSavedName(result.data.name);
      setSavedEmail(result.data.email);

      setMessage(result.message);
      setIsEditing(false);

      router.refresh();
    } catch (error) {
      console.error("Profile Update Error:", error);
      setError("ارتباط با سرور برقرار نشد.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      {message && (
        <div className="flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          <FiCheckCircle size={19} />
          <span>{message}</span>
        </div>
      )}

      {error && (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          <FiAlertCircle size={19} />
          <span>{error}</span>
        </div>
      )}

      {!isEditing ? (
        <>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="rounded-xl border border-[#E8C8D2] bg-[#FDF9FA] p-5">
              <div className="mb-3 flex items-center gap-2 text-[#A64D68]">
                <FiUser size={19} />
                <span className="text-sm font-medium">
                  نام و نام خانوادگی
                </span>
              </div>

              <p className="font-semibold text-[#343434]">
                {savedName || "ثبت نشده"}
              </p>
            </div>

            <div className="rounded-xl border border-[#E8C8D2] bg-[#FDF9FA] p-5">
              <div className="mb-3 flex items-center gap-2 text-[#A64D68]">
                <FiMail size={19} />
                <span className="text-sm font-medium">
                  آدرس ایمیل
                </span>
              </div>

              <p
                dir="ltr"
                className="text-left font-semibold text-[#343434]"
              >
                {savedEmail || "ثبت نشده"}
              </p>
            </div>
          </div>

          <div className="flex justify-end border-t border-[#F0DCE2] pt-5">
            <button
              type="button"
              onClick={handleEdit}
              className="flex cursor-pointer items-center gap-2 rounded-xl bg-[#7B263F] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#632033]"
            >
              <FiEdit2 size={17} />
              ویرایش اطلاعات
            </button>
          </div>
        </>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-700">
            اطلاعات موردنظر خودت رو ویرایش کن و در پایان ذخیره رو بزن.
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-medium text-[#343434]">
                <FiUser className="text-[#A64D68]" size={17} />
                نام و نام خانوادگی
              </label>

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full rounded-xl border border-[#E8C8D2] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#7B263F] focus:ring-2 focus:ring-[#7B263F]/10"
              />
            </div>

            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-medium text-[#343434]">
                <FiMail className="text-[#A64D68]" size={17} />
                آدرس ایمیل
              </label>

              <input
                type="email"
                dir="ltr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-xl border border-[#E8C8D2] bg-white px-4 py-3 text-left text-sm outline-none transition focus:border-[#7B263F] focus:ring-2 focus:ring-[#7B263F]/10"
              />
            </div>
          </div>

          <div className="flex flex-wrap justify-end gap-3 border-t border-[#F0DCE2] pt-5">
            <button
              type="button"
              onClick={handleCancel}
              disabled={loading}
              className="flex cursor-pointer items-center gap-2 rounded-xl border border-gray-300 bg-white px-6 py-3 text-sm font-medium text-gray-600 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <FiX size={17} />
              انصراف
            </button>

            <button
              type="submit"
              disabled={loading}
              className="flex cursor-pointer items-center gap-2 rounded-xl bg-green-600 px-6 py-3 text-sm font-medium text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <FiLoader className="animate-spin" size={17} />
                  در حال ذخیره...
                </>
              ) : (
                <>
                  <FiSave size={17} />
                  ذخیره تغییرات
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default ProfileForm;
