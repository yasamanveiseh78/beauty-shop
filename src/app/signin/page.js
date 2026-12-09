
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
import { redirect } from "next/navigation";
import SigninPage from "@/components/template/SigninPage";

async function Signin() {
  const session = await getServerSession(authOptions);

  if (session) redirect("/");

  return <SigninPage />;
}

export default Signin;
