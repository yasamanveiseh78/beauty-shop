
"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import Link from "next/link";

import {
  FiSearch,
  FiShoppingBag,
  FiMenu,
  FiX,
  FiUser,
} from "react-icons/fi";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const { data: session, status } = useSession();

  const categories = [
    "صفحه اصلی",
    "محصولات",
    "درباره ما",
    "تماس با ما",
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 mx-auto w-full max-w-350 border-b border-[#E8C8D2] bg-white shadow-[0_2px_12px_rgba(123,38,63,0.07)]">
        <div className="px-4 sm:px-6 lg:px-10">


          <div className="grid grid-cols-2 items-center gap-5 py-5 lg:grid-cols-[minmax(160px,1fr)_minmax(0,550px)_minmax(160px,1fr)] lg:gap-8">

        
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="باز کردن منو"
                aria-expanded={isMenuOpen}
                onClick={() => setIsMenuOpen(true)}
                className="cursor-pointer text-[#7B263F] transition hover:text-[#A64D68] lg:hidden"
              >
                <FiMenu size={24} strokeWidth={1.5} />
              </button>

              <Link
                href="/"
                className="whitespace-nowrap text-xl font-bold tracking-tight text-[#7B263F] transition hover:text-[#A64D68] sm:text-2xl"
              >
                Beauty Shop
              </Link>
            </div>

            <div className="hidden w-full lg:block">
              <div className="flex h-11 w-full items-center gap-3 rounded-lg border border-[#E5D5DA] bg-[#FEFCFD] px-4 transition focus-within:border-[#B98294]">
                <FiSearch
                  size={20}
                  className="shrink-0 text-[#A64D68]"
                  strokeWidth={1.5}
                />

                <input
                  type="text"
                  placeholder="جستجو در میان محصولات..."
                  className="h-full w-full bg-transparent text-sm text-[#343434] outline-none placeholder:text-[#A69AA0]"
                />
              </div>
            </div>

   
            <div className="flex items-center justify-end gap-4 sm:gap-5">
              {status === "loading" ? (
                <div className="h-9 w-24" />
              ) : session ? (
                <Link
                  href="/dashboard"
                  className="flex max-w-40 cursor-pointer items-center gap-2 text-sm font-medium text-[#7B263F] transition hover:text-[#A64D68]"
                >
                  <FiUser size={20} strokeWidth={1.5} />

                  <span className="truncate">
                    {session.user?.name || "حساب کاربری"}
                  </span>
                </Link>
              ) : (
                <Link
                  href="/signin"
                  className="cursor-pointer whitespace-nowrap text-sm font-semibold text-[#7B263F] transition hover:text-[#A64D68]"
                >
                  ورود | ثبت‌نام
                </Link>
              )}

              <div className="hidden h-6 w-px bg-[#E8C8D2] sm:block" />

              <button
                type="button"
                aria-label="سبد خرید"
                className="relative cursor-pointer text-[#7B263F] transition hover:text-[#A64D68]"
              >
                <FiShoppingBag size={22} strokeWidth={1.5} />

                <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#7B263F] text-[9px] text-white">
                  0
                </span>
              </button>
            </div>

     
            <div className="col-span-2 w-full lg:hidden">
              <div className="flex h-11 w-full items-center gap-3 rounded-lg border border-[#E5D5DA] bg-[#FEFCFD] px-3 transition focus-within:border-[#B98294]">
                <FiSearch
                  size={19}
                  className="shrink-0 text-[#A64D68]"
                  strokeWidth={1.5}
                />

                <input
                  type="text"
                  placeholder="جستجو در میان محصولات..."
                  className="h-full w-full bg-transparent text-sm text-[#343434] outline-none placeholder:text-[#A69AA0]"
                />
              </div>
            </div>
          </div>

   
          <nav
            className={`hidden items-center justify-center gap-12 overflow-hidden transition-all duration-300 ease-in-out lg:flex ${
              isScrolled
                ? "max-h-0 -translate-y-2 opacity-0"
                : "max-h-16 translate-y-0 opacity-100"
            }`}
          >
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className="cursor-pointer whitespace-nowrap pb-4 text-[13px] font-medium text-[#5F454D] transition hover:text-[#7B263F]"
              >
                {category}
              </button>
            ))}
          </nav>
        </div>
      </header>

 
      <div
        onClick={() => setIsMenuOpen(false)}
        className={`fixed inset-0 z-60 bg-black/30 transition-opacity duration-300 lg:hidden ${
          isMenuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />

   
      <aside
        aria-label="منوی دسته‌بندی محصولات"
        aria-hidden={!isMenuOpen}
        className={`fixed right-0 top-0 z-70 h-dvh w-[min(85vw,360px)] overflow-y-auto border-l border-[#E8C8D2] bg-white shadow-xl transition-transform duration-300 ease-in-out lg:hidden ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#E8C8D2] px-5 py-5">
          <h2 className="text-lg font-bold text-[#7B263F]">
            Beauty Shop
          </h2>

          <button
            type="button"
            aria-label="بستن منو"
            onClick={() => setIsMenuOpen(false)}
            className="cursor-pointer text-[#7B263F] transition hover:text-[#A64D68]"
          >
            <FiX size={23} strokeWidth={1.5} />
          </button>
        </div>

        <nav className="flex flex-col px-5 py-3">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setIsMenuOpen(false)}
              className="cursor-pointer border-b border-[#E8C8D2] py-4 text-right text-sm text-[#5F454D] transition hover:text-[#7B263F]"
            >
              {category}
            </button>
          ))}
        </nav>
      </aside>
    </>
  );
}

export default Header;
