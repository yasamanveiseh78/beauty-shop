
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

function Layout({ children }) {
  return (
    <main className="flex min-h-screen flex-col">
      <Header />

      <div className="min-h-[700px] flex-1">
        {children}
      </div>

      <Footer />
    </main>
  );
}

export default Layout;
