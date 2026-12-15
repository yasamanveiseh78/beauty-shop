
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FiUser, FiMail, FiLock } from "react-icons/fi";
import { toast, Toaster } from "react-hot-toast";
import Loader from "@/components/module/Loader";

function SignupPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repassword, setRepassword] = useState("");
  const [loading, setLoading] = useState(false);

  const signupHandler = async (e) => {
    e.preventDefault();

    if (password !== repassword) {
      toast.error("رمز عبور و تکرار آن یکسان نیستند");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
        }),
      });

      const data = await res.json();

      if (res.status === 201) {
        toast.success("ثبت نام با موفقیت انجام شد");

        router.push("/signin");
      } else {
        toast.error(data.message || "خطا در ثبت نام");
      }
    } catch (error) {
      toast.error("مشکلی در ارتباط با سرور پیش آمده است");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-white px-4 py-12">
      <Toaster position="top-center" />

      <div className="mx-auto max-w-3xl">
        <h1 className="mb-8 text-center text-2xl font-bold text-[#7B263F] md:text-3xl">
          ساخت حساب کاربری
        </h1>

        <div className="rounded-[28px] border border-[#E8C8D2] bg-white p-6 shadow-[0_8px_30px_rgba(123,38,63,0.12)] md:p-10">
          <form onSubmit={signupHandler} className="space-y-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <div className="mb-2 flex items-center gap-2">
                  <FiUser className="text-lg text-[#7B263F]" />
                  <label className="text-sm font-medium text-gray-700">
                    نام و نام خانوادگی
                  </label>
                </div>

                <input
                  type="text"
                  placeholder="نام و نام خانوادگی خود را وارد کنید"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full rounded-xl border border-[#E8C8D2] bg-[#F9EEF1] px-4 py-3 text-sm text-[#343434] outline-none transition focus:border-[#7B263F] focus:bg-white"
                />
              </div>

              <div>
                <div className="mb-2 flex items-center gap-2">
                  <FiMail className="text-lg text-[#7B263F]" />
                  <label className="text-sm font-medium text-gray-700">
                    ایمیل
                  </label>
                </div>

                <input
                  type="email"
                  placeholder="ایمیل خود را وارد کنید"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full rounded-xl border border-[#E8C8D2] bg-[#F9EEF1] px-4 py-3 text-sm text-[#343434] outline-none transition focus:border-[#7B263F] focus:bg-white"
                />
              </div>

              <div>
                <div className="mb-2 flex items-center gap-2">
                  <FiLock className="text-lg text-[#7B263F]" />
                  <label className="text-sm font-medium text-gray-700">
                    رمز عبور
                  </label>
                </div>

                <input
                  type="password"
                  placeholder="رمز عبور خود را وارد کنید"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full rounded-xl border border-[#E8C8D2] bg-[#F9EEF1] px-4 py-3 text-sm text-[#343434] outline-none transition focus:border-[#7B263F] focus:bg-white"
                />
              </div>

              <div>
                <div className="mb-2 flex items-center gap-2">
                  <FiLock className="text-lg text-[#7B263F]" />
                  <label className="text-sm font-medium text-gray-700">
                    تکرار رمز عبور
                  </label>
                </div>

                <input
                  type="password"
                  placeholder="رمز عبور را دوباره وارد کنید"
                  value={repassword}
                  onChange={(e) => setRepassword(e.target.value)}
                  required
                  className="w-full rounded-xl border border-[#E8C8D2] bg-[#F9EEF1] px-4 py-3 text-sm text-[#343434] outline-none transition focus:border-[#7B263F] focus:bg-white"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full cursor-pointer items-center justify-center rounded-xl bg-[#7B263F] py-3 font-medium text-white transition hover:bg-[#A64D68] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? <Loader /> : "ثبت نام"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-600">
            قبلاً حساب کاربری ساخته‌اید؟{" "}
            <Link
              href="/signin"
              className="cursor-pointer font-semibold text-[#7B263F] transition hover:text-[#A64D68] hover:underline"
            >
              وارد شوید
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export default SignupPage;
