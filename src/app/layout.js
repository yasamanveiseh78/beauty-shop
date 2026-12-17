
import Layout from "@/components/layout/Layout";
import NextAuthProvider from "@/providers/NextAuthProvider";
import StoreProvider from "@/redux/StoreProvider";
import { iranSans } from "@/utils/font";
import { Toaster } from "react-hot-toast";
import "./globals.css";

export const metadata = {
  title: "Beauty Shop | فروشگاه لوازم آرایشی",
  description: "فروشگاه آنلاین محصولات آرایشی و بهداشتی",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <body className={iranSans.className}>
        <StoreProvider>
          <NextAuthProvider>
            <Layout>{children}</Layout>
            <Toaster position="top-center" />
          </NextAuthProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
