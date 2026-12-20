
import { getCurrentUser } from "@/utils/auth-helpers";
import { redirect } from "next/navigation";
import SignupPage from "@/components/template/SignupPage";

export const metadata = {
  title: "ثبت‌نام",
  description:
    "در بیوتی شاپ حساب کاربری بسازید و از امکانات فروشگاه استفاده کنید.",
};

async function Signup() {
  const user = await getCurrentUser();

  if (user) redirect("/");

  return <SignupPage />;
}

export default Signup;
