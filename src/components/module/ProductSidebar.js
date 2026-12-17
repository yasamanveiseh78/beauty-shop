
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

import {
  FiGrid,
  FiTag,
  FiHeart,
  FiDroplet,
  FiWind,
  FiSliders,
  FiChevronDown,
  FiCheck,
  FiTrendingUp,
} from "react-icons/fi";

const filters = [
  {
    title: "همه محصولات",
    href: "/products",
    icon: FiGrid,
    type: "all",
  },
  {
    title: "محصولات تخفیف‌دار",
    href: "/products?discount=true",
    icon: FiTag,
    type: "discount",
  },
  {
    title: "پرفروش‌ترین محصولات",
    href: "/products?sort=bestselling",
    icon: FiTrendingUp,
    type: "bestselling",
  },
  {
    title: "لوازم آرایشی",
    href: "/products/category/beauty",
    icon: FiHeart,
    type: "beauty",
  },
  {
    title: "مراقبت از پوست",
    href: "/products/category/skin-care",
    icon: FiDroplet,
    type: "skin-care",
  },
  {
    title: "عطر و ادکلن",
    href: "/products/category/fragrances",
    icon: FiWind,
    type: "fragrances",
  },
];

function ProductSidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const pathname = usePathname();
  const searchParams = useSearchParams();

  const isDiscountPage = searchParams.get("discount") === "true";
  const isBestSellingPage =
    searchParams.get("sort") === "bestselling";

  function isActive(filter) {
    if (filter.type === "all") {
      return (
        pathname === "/products" &&
        !isDiscountPage &&
        !isBestSellingPage
      );
    }

    if (filter.type === "discount") {
      return pathname === "/products" && isDiscountPage;
    }

    if (filter.type === "bestselling") {
      return pathname === "/products" && isBestSellingPage;
    }

    return pathname === filter.href;
  }

  const activeFilter =
    filters.find((filter) => isActive(filter)) || filters[0];

  return (
    <>
      <aside className="hidden h-fit overflow-hidden rounded-2xl border border-[#E8C8D2] bg-white shadow-[0_10px_30px_rgba(123,38,63,0.16),0_3px_8px_rgba(123,38,63,0.06)] lg:block">
        <div className="border-b border-[#F0DCE2] bg-[#F9EEF1] px-5 py-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#7B263F] shadow-sm">
              <FiSliders size={21} />
            </div>

            <div>
              <h2 className="text-base font-bold text-[#343434]">
                دسته‌بندی محصولات
              </h2>
            </div>
          </div>
        </div>

        <nav className="flex flex-col gap-1 p-3">
          {filters.map((filter) => {
            const Icon = filter.icon;
            const active = isActive(filter);

            return (
              <Link
                key={filter.href}
                href={filter.href}
                className={`flex cursor-pointer items-center justify-between rounded-lg px-4 py-3 text-sm transition ${
                  active
                    ? "bg-[#7B263F] font-semibold text-white shadow-sm"
                    : "text-[#4A4A4A] hover:bg-[#F9EEF1] hover:text-[#7B263F]"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon size={19} />
                  {filter.title}
                </span>

                {active && <FiCheck size={17} />}
              </Link>
            );
          })}
        </nav>
      </aside>

      <div dir="rtl" className="relative mb-5 lg:hidden">
        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-expanded={isOpen}
          className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-[#E8C8D2] bg-white px-4 py-3.5 text-sm shadow-[0_4px_14px_rgba(123,38,63,0.10)] transition hover:bg-[#FDF8FA]"
        >
          <span className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F3DDE4] text-[#7B263F]">
              <FiSliders size={19} />
            </span>

            <span className="font-semibold text-[#343434]">
              فیلتر محصولات
            </span>

            <span className="text-xs text-[#A64D68]">
              {activeFilter.title}
            </span>
          </span>

          <FiChevronDown
            size={18}
            className={`text-[#7B263F] transition-transform ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {isOpen && (
          <>
            <button
              type="button"
              aria-label="بستن فیلترها"
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-30 cursor-default bg-black/20"
            />

            <div className="absolute inset-x-0 top-full z-40 mt-2 overflow-hidden rounded-xl border border-[#E8C8D2] bg-white shadow-[0_10px_30px_rgba(123,38,63,0.18)]">
              <div className="border-b border-[#F0DCE2] bg-[#F9EEF1] px-4 py-3">
                <p className="text-xs font-semibold text-[#7B263F]">
                  انتخاب دسته‌بندی
                </p>
              </div>

              <nav className="flex flex-col gap-1 p-3">
                {filters.map((filter) => {
                  const Icon = filter.icon;
                  const active = isActive(filter);

                  return (
                    <Link
                      key={filter.href}
                      href={filter.href}
                      onClick={() => setIsOpen(false)}
                      className={`flex cursor-pointer items-center justify-between rounded-lg px-4 py-3 text-sm transition ${
                        active
                          ? "bg-[#7B263F] font-semibold text-white"
                          : "text-[#4A4A4A] hover:bg-[#F9EEF1] hover:text-[#7B263F]"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon size={19} />
                        {filter.title}
                      </span>

                      {active && <FiCheck size={17} />}
                    </Link>
                  );
                })}
              </nav>
            </div>
          </>
        )}
      </div>
    </>
  );
}

export default ProductSidebar;
