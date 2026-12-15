
import ResetPasswordForm from "@/components/module/ResetPasswordForm";

function ResetPasswordPage() {
  return (
    <main
      dir="rtl"
      className="flex min-h-[70vh] items-center justify-center px-4 py-12"
    >
      <div className="w-full max-w-md rounded-2xl border border-[#E8C8D2] bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-7 text-center">
          <div className="mb-4 text-4xl">🔐</div>

          <h1 className="text-2xl font-bold text-[#7B263F]">
            تعیین رمز عبور جدید
          </h1>

          <p className="mt-3 text-sm leading-7 text-gray-500">
            رمز عبور جدید خودت رو وارد کن و دوباره اون رو تکرار کن.
          </p>
        </div>

        <ResetPasswordForm />
      </div>
    </main>
  );
}

export default ResetPasswordPage;
