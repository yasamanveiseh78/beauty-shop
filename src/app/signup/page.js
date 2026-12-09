
import { getCurrentUser } from "@/utils/auth-helpers";
import { redirect } from "next/navigation";
import SignupPage from "@/components/template/SignupPage";

async function Signup() {
  const user = await getCurrentUser();

  if (user) redirect("/");

  return <SignupPage />;
}

export default Signup;
