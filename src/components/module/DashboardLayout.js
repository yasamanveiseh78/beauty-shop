
import DashboardSidebar from "@/components/module/DashboardSidebar";
function DashboardLayout({ children, user }) {
  return (
    <div dir="rtl" className="min-h-screen bg-white px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-[270px_minmax(0,1fr)]">
        <DashboardSidebar user={user} />

        <main className="min-w-0 pt-4 md:pt-0">
          {children}
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
