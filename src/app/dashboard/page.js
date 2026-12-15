
import { requireUser } from "@/utils/auth-helpers";
import DashboardPage from "@/components/template/DashboardPage";

async function Dashboard() {
  const user = await requireUser();

  return <DashboardPage user={user} />;
}

export default Dashboard;
