
import { requireUser } from "@/utils/auth-helpers";
import DashboardLayout from "@/components/module/DashboardLayout";

export default async function DashboardRootLayout({ children }) {
  const user = await requireUser();

  return <DashboardLayout user={user}>{children}</DashboardLayout>;
}
