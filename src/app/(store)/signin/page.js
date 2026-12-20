
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
import { redirect } from "next/navigation";
import SigninPage from "@/components/template/SigninPage";

export const metadata = {
  title: "ورود به حساب کاربری",
  description:
    "برای ورود به حساب کاربری خود در بیوتی شاپ اطلاعاتتان را وارد کنید.",
};

async function Signin() {
  const session = await getServerSession(authOptions);

  if (session) redirect("/");

  return <SigninPage />;
}

export default Signin;
