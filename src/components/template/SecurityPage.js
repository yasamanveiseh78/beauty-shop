
import ChangePasswordForm from "@/components/module/ChangePasswordForm";

function SecurityPage({ user }) {
  return (
    <section dir="rtl" className="space-y-6">
      <div>
        <p className="mb-2 text-sm font-medium text-[#A64D68]">
          پنل کاربری
        </p>

        <h1 className="text-2xl font-bold text-[#343434]">
          امنیت حساب
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          رمز عبور حساب کاربری خودت رو مدیریت کن.
        </p>
      </div>

      <div className="rounded-2xl border border-[#E8C8D2] bg-white p-5 shadow-sm sm:p-8">
        <div className="mb-8 flex items-center gap-4 border-b border-[#F0DCE2] pb-6">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F3DDE4] text-2xl text-[#7B263F]">
            🔐
          </div>

          <div>
            <h2 className="font-bold text-[#343434]">
              تغییر رمز عبور
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              برای امنیت بیشتر، از رمز عبور قوی استفاده کن.
            </p>
          </div>
        </div>

        <p className="mb-6 text-sm text-gray-600">
          حساب کاربری: {user.email}
        </p>

        <ChangePasswordForm />
      </div>
    </section>
  );
}

export default SecurityPage;
