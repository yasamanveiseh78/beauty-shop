
function DashboardPage({ user }) {
  return (
    <section className="px-2 py-4 sm:px-4 sm:py-6">
      <p className="mb-2 text-sm font-medium text-[#A64D68]">
        پنل کاربری
      </p>

      <h1 className="text-xl font-bold text-gray-800 sm:text-2xl">
        سلام {user?.name || "کاربر"} عزیز
      </h1>

      <p className="mt-2 text-sm text-gray-500">
        به حساب کاربری خودت خوش اومدی.
      </p>
    </section>
  );
}

export default DashboardPage;
