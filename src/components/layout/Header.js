"use client";

import { useEffect, useState } from "react";
import { FiSearch, FiShoppingBag, FiMenu, FiX } from "react-icons/fi";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const categories = ["صفحه ی اصلی", "محصولات", "درباره ما", "تماس با ما"];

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
      <header
    
        className="sticky top-0 z-50 mx-auto w-full max-w-350 border-b border-[#d4cbce] bg-white"
      >
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 items-center gap-6 py-4 lg:grid-cols-[minmax(160px,1fr)_minmax(0,550px)_minmax(160px,1fr)] lg:gap-8">
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="باز کردن منو"
                aria-expanded={isMenuOpen}
                onClick={() => setIsMenuOpen(true)}
                className="cursor-pointer text-[#5b1d32] lg:hidden"
              >
                <FiMenu size={25} />
              </button>

              <h1 className="whitespace-nowrap text-xl font-bold text-[#5b1d32] sm:text-2xl">
                Beauty Shop
              </h1>
            </div>

            <div className="hidden w-full lg:block">
              <div className="flex h-12 w-full items-center gap-3 rounded-xl border border-[#eadbdd] bg-[#faf7f6] px-4 transition focus-within:border-[#8b2945]">
                <FiSearch size={21} className="shrink-0 text-[#8b2945]" />
                <input
                  type="text"
                  placeholder="جستجو در میان محصولات..."
                  className="h-full w-full bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-4">
              <button
                type="button"
                className="cursor-pointer whitespace-nowrap rounded-lg border border-[#eadbdd] bg-[#f3e5e3] px-4 py-2 text-sm font-medium text-[#5b1d32] transition hover:bg-[#ead5d6]"
              >
                ورود | ثبت‌ نام
              </button>

              <div className="hidden h-8 w-px bg-[#eadbdd] sm:block" />

              <button
                type="button"
                aria-label="سبد خرید"
                className="relative cursor-pointer text-[#5b1d32] transition hover:text-[#a83b5a]"
              >
                <FiShoppingBag size={23} />
                <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#8b2945] text-[10px] text-white">
                  0
                </span>
              </button>
            </div>

            <div className="col-span-2 w-full lg:hidden">
              <div className="flex h-11 w-full items-center gap-3 rounded-xl border border-[#eadbdd] bg-[#faf7f6] px-4 transition focus-within:border-[#8b2945]">
                <FiSearch size={20} className="shrink-0 text-[#8b2945]" />
                <input
                  type="text"
                  placeholder="جستجو در میان محصولات..."
                  className="h-full w-full bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400"
                />
              </div>
            </div>
          </div>

          <nav
            className={`hidden items-center justify-center gap-10 overflow-hidden transition-all duration-300 ease-in-out lg:flex ${
              isScrolled
                ? "max-h-0 -translate-y-2 opacity-0"
                : "max-h-16 translate-y-0 opacity-100"
            }`}
          >
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className="cursor-pointer whitespace-nowrap pb-4 text-sm font-medium text-gray-700 transition hover:text-[#8b2945]"
              >
                {category}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <div
        onClick={() => setIsMenuOpen(false)}
        className={`fixed inset-0 z-60 bg-black/40 transition-opacity duration-300 lg:hidden ${
          isMenuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        aria-label="منوی دسته‌بندی محصولات"
        aria-hidden={!isMenuOpen}
        className={`fixed right-0 top-0 z-70 h-dvh w-[min(85vw,360px)] overflow-y-auto bg-white shadow-xl transition-transform duration-300 ease-in-out lg:hidden ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#eee5e2] px-5 py-5">
          <h2 className="text-lg font-bold text-[#5b1d32]">
            دسته‌بندی محصولات
          </h2>

          <button
            type="button"
            aria-label="بستن منو"
            onClick={() => setIsMenuOpen(false)}
            className="cursor-pointer text-[#5b1d32] transition hover:text-[#a83b5a]"
          >
            <FiX size={24} />
          </button>
        </div>

        <nav className="flex flex-col px-5 py-3">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setIsMenuOpen(false)}
              className="cursor-pointer border-b border-[#f3ebeb] py-4 text-right text-sm text-gray-700 transition hover:text-[#8b2945]"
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