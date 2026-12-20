
import Link from "next/link";
import { FiPhone, FiInstagram, FiSend } from "react-icons/fi";

const contacts = [
  {
    title: "شماره تماس",
    value: "09120000000",
    icon: FiPhone,
    href: "tel:09120000000",
  },
  {
    title: "اینستاگرام",
    value: "@beautyshop",
    icon: FiInstagram,
    href: "https://instagram.com/beautyshop",
  },
  {
    title: "تلگرام",
    value: "@beautyshop",
    icon: FiSend,
    href: "https://t.me/beautyshop",
  },
];

function ContactPage() {
  return (
    <main className="flex min-h-[500px] items-center justify-center bg-white px-4 py-10">
      <section className="w-full max-w-3xl text-center">
        <h1 className="text-3xl font-bold text-[#7B263F]">
          ارتباط با ما
        </h1>

        <p className="mt-3 text-sm text-gray-500">
          از راه‌های زیر می‌توانید با ما در ارتباط باشید.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {contacts.map((contact) => {
            const Icon = contact.icon;

            return (
              <Link
                key={contact.title}
                href={contact.href}
                target={contact.href.startsWith("http") ? "_blank" : undefined}
                className="flex flex-col items-center gap-3 rounded-xl border border-pink-100 bg-[#FFF7F9] px-4 py-7 transition hover:border-[#7B263F] hover:bg-pink-50"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#7B263F] text-xl text-white">
                  <Icon />
                </span>

                <span className="font-bold text-gray-800">
                  {contact.title}
                </span>

                <span className="text-sm text-gray-500" dir="ltr">
                  {contact.value}
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}

export default ContactPage;
