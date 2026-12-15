
import ForgotPasswordForm from "@/components/module/ForgotPasswordForm";

function ForgotPasswordPage() {
  return (
    <main
      dir="rtl"
      className="flex min-h-[70vh] items-center justify-center px-4 py-12"
    >
      <div className="w-full max-w-md rounded-2xl border border-[#E8C8D2] bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-7 text-center">
          <div className="mb-4 text-4xl">🔐</div>

          <h1 className="text-2xl font-bold text-[#7B263F]">
            فراموشی رمز عبور
          </h1>

          <p className="mt-3 text-sm leading-7 text-gray-500">
            ایمیلی که با آن ثبت‌نام کرده‌اید وارد کنید تا لینک بازیابی رمز برای شما ساخته شود.
          </p>
        </div>

        <ForgotPasswordForm />
      </div>
    </main>
  );
}

export default ForgotPasswordPage;
