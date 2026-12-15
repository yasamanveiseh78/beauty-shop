
import ProfileForm from "@/components/module/ProfileForm";
import { FiUser } from "react-icons/fi";

function ProfilePage({ user }) {
  return (
    <section dir="rtl" className="space-y-6">
      <div>
        <p className="mb-2 text-sm font-medium text-[#A64D68]">
          پنل کاربری
        </p>

        <h1 className="text-2xl font-bold text-[#343434]">
          اطلاعات حساب
        </h1>

        
      </div>

      <div className="rounded-2xl border border-[#E8C8D2] bg-white p-5 shadow-sm sm:p-8">
        <div className="mb-8 flex items-center gap-4 border-b border-[#F0DCE2] pb-6">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F3DDE4] text-[#7B263F]">
            <FiUser size={30} />
          </div>

          <div>
            <h2 className="font-bold text-[#343434]">
              مشخصات شخصی
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              اطلاعات حساب خودت رو مشاهده و ویرایش کن.
            </p>
          </div>
        </div>

        <ProfileForm user={user} />
      </div>
    </section>
  );
}

export default ProfilePage;
