
import { requireUser } from "@/utils/auth-helpers";
import SecurityPage from "@/components/template/SecurityPage";

async function Security() {
  const user = await requireUser();

  return <SecurityPage user={user} />;
}

export default Security;
