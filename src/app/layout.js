
import Layout from "@/components/layout/Layout";
import NextAuthProvider from "@/providers/NextAuthProvider";
import { iranSans } from "@/utils/font";
import "./globals.css";

export const metadata = {
  title: "Beauty Shop | فروشگاه لوازم آرایشی",
  description: "فروشگاه آنلاین محصولات آرایشی و بهداشتی",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <body className={iranSans.className}>
        <NextAuthProvider>
          <Layout>{children}</Layout>
        </NextAuthProvider>
      </body>
    </html>
  );
}
