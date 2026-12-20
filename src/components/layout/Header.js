
"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useSelector } from "react-redux";

import {
  FiSearch,
  FiHeart,
  FiShoppingCart,
  FiMenu,
  FiX,
  FiUser,
} from "react-icons/fi";

import { useFavorites } from "@/providers/FavoritesProvider";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const { data: session, status } = useSession();
  const { favorites, loading } = useFavorites();

  const cartItems = useSelector((state) => state.cart.cartItems);

  const pathname = usePathname();
  const router = useRouter();

  const categories = [
    { label: "صفحه اصلی", href: "/" },
    { label: "محصولات", href: "/products" },
    { label: "درباره ما", href: "/about" },
    { label: "تماس با ما", href: "/contact" },
  ];

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const favoriteCount = favorites.length;
  const cartCount = cartItems.length;

  function handleSearch(event) {
    event.preventDefault();

    const normalizedSearch = searchTerm.trim();

    if (!normalizedSearch) return;

    setSearchTerm("");
    setIsMenuOpen(false);

    router.push(
      `/products?search=${encodeURIComponent(normalizedSearch)}`
    );
  }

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
      <div className="bg-[#6E2139] px-4 py-2 text-center text-xs text-white">
        ارسال رایگان برای سفارش‌های بالای ۱٬۵۰۰٬۰۰۰ تومان
      </div>

      <header className="sticky top-0 z-50 mx-auto w-full max-w-350 border-b border-[#EADFDF] bg-white shadow-[0_2px_12px_rgba(110,33,57,0.07)]">
        <div className="px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-2 items-center gap-x-3 gap-y-3 py-3 sm:gap-x-5 sm:py-4 lg:grid-cols-[minmax(160px,1fr)_minmax(0,550px)_minmax(160px,1fr)] lg:gap-8 lg:py-5">
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="باز کردن منو"
                aria-expanded={isMenuOpen}
                onClick={() => setIsMenuOpen(true)}
                className="-m-1 cursor-pointer p-1 text-[#6E2139] transition hover:text-[#8F3453] lg:hidden"
              >
                <FiMenu size={24} strokeWidth={1.5} />
              </button>

              <Link
                href="/"
                className="whitespace-nowrap text-lg font-bold tracking-tight text-[#6E2139] transition hover:text-[#8F3453] sm:text-2xl"
              >
                Beauty Shop
              </Link>
            </div>

            <form
              onSubmit={handleSearch}
              className="hidden w-full lg:block"
            >
              <div className="flex h-11 w-full items-center gap-2 rounded-full border border-[#EADFDF] bg-[#FBF8F6] pr-4 pl-1.5 transition focus-within:border-[#6E2139]">
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="جستجوی برند، محصول یا دسته‌بندی…"
                  aria-label="جستجوی محصولات"
                  className="h-full w-full bg-transparent text-sm text-[#2E2323] outline-none placeholder:text-[#9A8A90]"
                />

                <button
                  type="submit"
                  aria-label="جستجو"
                  className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#6E2139] text-white transition hover:bg-[#8F3453]"
                >
                  <FiSearch size={17} strokeWidth={1.8} />
                </button>
              </div>
            </form>

            <div className="flex items-center justify-end gap-2.5 sm:gap-5">
              {status === "loading" ? (
                <div className="h-9 w-24" />
              ) : session ? (
                <Link
                  href="/dashboard"
                  aria-label={session.user?.name || "حساب کاربری"}
                  className="flex max-w-40 cursor-pointer items-center gap-2 rounded-lg border border-[#EADFDF] p-2 text-sm font-medium text-[#6E2139] transition hover:border-[#6E2139] hover:text-[#8F3453] sm:px-3"
                >
                  <FiUser size={20} strokeWidth={1.5} />
                  <span className="hidden truncate sm:inline">
                    {session.user?.name || "حساب کاربری"}
                  </span>
                </Link>
              ) : (
                <Link
                  href="/signin"
                  aria-label="ورود | ثبت‌نام"
                  className="flex cursor-pointer items-center whitespace-nowrap rounded-lg border border-[#EADFDF] p-2 text-sm font-semibold text-[#6E2139] transition hover:border-[#6E2139] hover:text-[#8F3453] sm:px-4"
                >
                  <FiUser size={20} strokeWidth={1.5} className="sm:hidden" />
                  <span className="hidden sm:inline">ورود | ثبت‌نام</span>
                </Link>
              )}

              <div className="hidden h-6 w-px bg-[#EADFDF] sm:block" />

              <Link
                href="/dashboard/favorites"
                aria-label={`علاقه‌مندی‌ها، ${favoriteCount} محصول`}
                className="flex cursor-pointer items-center gap-1.5 text-[#6E2139] transition hover:text-[#8F3453]"
              >
                <FiHeart size={22} strokeWidth={1.5} />
                <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-[#F5E9ED] px-1.5 text-xs font-bold text-[#6E2139]">
                  {loading ? "…" : favoriteCount > 99 ? "99+" : favoriteCount}
                </span>
              </Link>

              <Link
                href="/cart"
                aria-label={`سبد خرید، ${cartCount} محصول`}
                className="flex cursor-pointer items-center gap-1.5 text-[#6E2139] transition hover:text-[#8F3453]"
              >
                <FiShoppingCart size={22} strokeWidth={1.5} />
                <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-[#F5E9ED] px-1.5 text-xs font-bold text-[#6E2139]">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              </Link>
            </div>

            <form
              onSubmit={handleSearch}
              className="col-span-2 w-full lg:hidden"
            >
              <div className="flex h-11 w-full items-center gap-2 rounded-full border border-[#EADFDF] bg-[#FBF8F6] pr-4 pl-1.5 transition focus-within:border-[#6E2139]">
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="جستجوی برند، محصول یا دسته‌بندی…"
                  aria-label="جستجوی محصولات"
                  className="h-full w-full bg-transparent text-sm text-[#2E2323] outline-none placeholder:text-[#9A8A90]"
                />

                <button
                  type="submit"
                  aria-label="جستجو"
                  className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#6E2139] text-white transition hover:bg-[#8F3453]"
                >
                  <FiSearch size={17} strokeWidth={1.8} />
                </button>
              </div>
            </form>
          </div>

          <nav
            className={`hidden items-center justify-center gap-12 overflow-hidden transition-all duration-300 ease-in-out lg:flex ${
              isScrolled
                ? "max-h-0 -translate-y-2 opacity-0"
                : "max-h-16 translate-y-0 opacity-100"
            }`}
          >
            {categories.map((category) => (
              <Link
                key={category.label}
                href={category.href}
                className={`cursor-pointer whitespace-nowrap border-b-2 pb-3.5 text-[13px] font-medium transition hover:text-[#6E2139] ${
                  isActive(category.href)
                    ? "border-[#6E2139] text-[#6E2139]"
                    : "border-transparent text-[#2E2323]"
                }`}
              >
                {category.label}
              </Link>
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
        className={`fixed right-0 top-0 z-70 h-dvh w-[min(85vw,360px)] overflow-y-auto border-l border-[#EADFDF] bg-white shadow-xl transition-transform duration-300 ease-in-out lg:hidden ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#EADFDF] px-5 py-5">
          <h2 className="text-lg font-bold text-[#6E2139]">
            Beauty Shop
          </h2>

          <button
            type="button"
            aria-label="بستن منو"
            onClick={() => setIsMenuOpen(false)}
            className="cursor-pointer text-[#6E2139] transition hover:text-[#8F3453]"
          >
            <FiX size={23} strokeWidth={1.5} />
          </button>
        </div>

        <nav className="flex flex-col px-5 py-3">
          {categories.map((category) => (
            <Link
              key={category.label}
              href={category.href}
              onClick={() => setIsMenuOpen(false)}
              className={`cursor-pointer border-b border-[#F3E4E4] py-4 text-right text-sm transition hover:text-[#6E2139] ${
                isActive(category.href)
                  ? "font-bold text-[#6E2139]"
                  : "text-[#2E2323]"
              }`}
            >
              {category.label}
            </Link>
          ))}
        </nav>
      </aside>
    </>
  );
}

export default Header;
