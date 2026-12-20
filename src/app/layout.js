
import Layout from "@/components/layout/Layout";
import NextAuthProvider from "@/providers/NextAuthProvider";
import StoreProvider from "@/redux/StoreProvider";
import { iranSans } from "@/utils/font";
import { Toaster } from "react-hot-toast";
import "./globals.css";

export const metadata = {
  title: {
    default: "بیوتی شاپ | فروشگاه آنلاین زیبایی",
    template: "%s | بیوتی شاپ",
  },
  description:
    "بیوتی شاپ، مرجع خرید آنلاین محصولات آرایشی، مراقبت پوست و عطر با تنوعی از محصولات منتخب.",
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
