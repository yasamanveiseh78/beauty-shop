
import { requireUser } from "@/utils/auth-helpers";
import DashboardPage from "@/components/template/DashboardPage";

export const metadata = {
  title: "پنل کاربری",
  description:
    "به پنل کاربری بیوتی شاپ خوش آمدید. مدیریت حساب، سفارش‌ها و اطلاعات شخصی شما.",
};

async function Dashboard() {
  const user = await requireUser();

  return <DashboardPage user={user} />;
}

export default Dashboard;
