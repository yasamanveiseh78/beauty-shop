
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { toast, Toaster } from "react-hot-toast";
import { FiMail, FiLock } from "react-icons/fi";
import Loader from "@/components/module/Loader";

function SigninPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const signinHandler = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const res = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (res?.error) {
        toast.error(res.error);
      } else {
        toast.success("با موفقیت وارد شدید");
        router.push("/");
        router.refresh();
      }
    } catch (error) {
      toast.error("مشکلی در ورود پیش آمده است");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-white px-4 py-12">
      <Toaster position="top-center" />

      <div className="mx-auto max-w-lg">
        <h1 className="mb-8 text-center text-2xl font-bold text-[#7B263F] md:text-3xl">
          ورود به حساب کاربری
        </h1>

        <div className="rounded-[28px] border border-[#E8C8D2] bg-white p-6 shadow-[0_8px_30px_rgba(123,38,63,0.12)] md:p-10">
          <form onSubmit={signinHandler} className="space-y-6">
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

            <div className="-mt-3 flex justify-end">
              <Link
                href="/forgot-password"
                className="cursor-pointer text-sm font-medium text-[#7B263F] transition hover:text-[#A64D68] hover:underline"
              >
                رمز عبورم را فراموش کردم
              </Link>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full cursor-pointer items-center justify-center rounded-xl bg-[#7B263F] py-3 font-medium text-white transition hover:bg-[#A64D68] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? <Loader /> : "ورود"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-600">
            حساب کاربری ندارید؟
            <Link
              href="/signup"
              className="cursor-pointer font-semibold text-[#7B263F] hover:text-[#A64D68] hover:underline"
            >
              ثبت نام کنید
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export default SigninPage;
