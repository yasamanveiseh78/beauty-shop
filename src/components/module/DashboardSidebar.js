
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FiUser,
  FiGrid,
  FiShoppingBag,
  FiLogOut,
  FiMapPin,
  FiMail,
  FiChevronDown,
  FiHeart,
  FiShield,
} from "react-icons/fi";

import LogoutButton from "@/components/module/LogoutButton";

function DashboardSidebar({ user }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const menuItems = [
    { href: "/dashboard", label: "داشبورد", Icon: FiGrid },
    { href: "/dashboard/profile", label: "اطلاعات حساب", Icon: FiUser },
    {
      href: "/dashboard/security",
      label: "امنیت و تغییر رمز",
      Icon: FiShield,
    },
    {
      href: "/dashboard/orders",
      label: "سفارش‌های من",
      Icon: FiShoppingBag,
    },
    {
      href: "/dashboard/addresses",
      label: "آدرس‌های من",
      Icon: FiMapPin,
    },
    {
      href: "/dashboard/favorites",
      label: "علاقه‌مندی‌ها",
      Icon: FiHeart,
    },
  ];

  return (
    <aside className="h-fit overflow-hidden rounded-2xl border border-[#E8C8D2] bg-white shadow-[0_10px_30px_rgba(123,38,63,0.20),0_3px_8px_rgba(123,38,63,0.08)]">
      <div className="border-b border-[#F0DCE2] px-5 py-7">
        <div className="flex flex-col items-center text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#F3DDE4] text-[#7B263F]">
            <FiUser size={28} />
          </div>

          <p className="mb-2 text-xs text-[#A64D68]">حساب کاربری</p>

          <h2 className="mb-1 wrap-break-word text-base font-bold text-[#343434]">
            {user?.name || "کاربر"}
          </h2>

          <div className="flex max-w-full items-center justify-center gap-2 text-xs text-[#777777]">
            <FiMail size={14} />
            <span className="break-all">{user?.email}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsMobileMenuOpen((open) => !open)}
          aria-expanded={isMobileMenuOpen}
          className="mt-5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#E8C8D2] py-2 text-sm text-[#7B263F] transition hover:bg-[#F9EEF1] md:hidden"
        >
          <span>{isMobileMenuOpen ? "بستن منو" : "نمایش منو"}</span>

          <FiChevronDown
            size={17}
            className={`transition-transform ${
              isMobileMenuOpen ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      {isMobileMenuOpen && (
        <nav className="flex flex-col gap-1 border-b border-[#F0DCE2] p-3 md:hidden">
          {menuItems.map(({ href, label, Icon }) => {
            const isActive = pathname === href;

            return (
              <Link
                key={href}
                href={href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex cursor-pointer items-center gap-3 rounded-lg px-4 py-3 text-sm transition ${
                  isActive
                    ? "bg-[#7B263F] font-semibold text-white"
                    : "text-[#4A4A4A] hover:bg-[#F9EEF1] hover:text-[#7B263F]"
                }`}
              >
                <Icon size={19} />
                <span>{label}</span>
              </Link>
            );
          })}

          <div className="mt-2 border-t border-[#F0DCE2] pt-2">
            <div className="flex items-center gap-3 rounded-lg px-4 py-3 text-[#7B263F]">
              <FiLogOut size={19} />
              <LogoutButton />
            </div>
          </div>
        </nav>
      )}

      <nav className="hidden flex-col gap-1 p-3 md:flex">
        {menuItems.map(({ href, label, Icon }) => {
          const isActive = pathname === href;

          return (
            <Link
              key={href}
              href={href}
              className={`flex cursor-pointer items-center gap-3 rounded-lg px-4 py-3 text-sm transition ${
                isActive
                  ? "bg-[#7B263F] font-semibold text-white shadow-sm"
                  : "text-[#4A4A4A] hover:bg-[#F9EEF1] hover:text-[#7B263F]"
              }`}
            >
              <Icon size={19} />
              <span>{label}</span>
            </Link>
          );
        })}

        <div className="mt-2 border-t border-[#F0DCE2] pt-2">
          <div className="flex items-center gap-3 rounded-lg px-4 py-3 text-[#7B263F]">
            <FiLogOut size={19} />
            <LogoutButton />
          </div>
        </div>
      </nav>
    </aside>
  );
}

export default DashboardSidebar;
