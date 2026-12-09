
import { requireUser } from "@/utils/auth-helpers";

async function DashboardPage() {
  const user = await requireUser();

  return (
    <main>
      <h1>پنل کاربری</h1>
      <p>خوش آمدی، {user.name}</p>
    </main>
  );
}

export default DashboardPage;
