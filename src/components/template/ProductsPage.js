
import Link from "next/link";

import ProductCard from "@/components/module/ProductCard";
import ProductSidebar from "@/components/module/ProductSidebar";

function ProductsPage({
  products,
  currentPage,
  totalPages,
  isDiscountPage = false,
  isBestSellingPage = false,
  searchTerm = "",
  categoryTitle = "",
  categorySlug = "",
}) {
  const pageTitle = searchTerm
    ? `نتایج جست‌وجو برای «${searchTerm}»`
    : categoryTitle
      ? categoryTitle
      : isDiscountPage
        ? "محصولات تخفیف‌دار"
        : isBestSellingPage
          ? "پرفروش‌ترین محصولات"
          : "محصولات فروشگاه";

  const pageDescription = searchTerm
    ? `محصولات مرتبط با عبارت «${searchTerm}» رو مشاهده کن.`
    : categoryTitle
      ? `محصولات دسته‌بندی ${categoryTitle} رو مشاهده کن.`
      : isDiscountPage
        ? "محصولات منتخب با تخفیف ویژه رو اینجا پیدا کن."
        : isBestSellingPage
          ? "محبوب‌ترین محصولات فروشگاه رو مشاهده کن."
          : "محصولات موردنظرت رو از میان دسته‌بندی‌های مختلف پیدا کن.";

  function getPageUrl(page) {
    if (categorySlug) {
      return `/products/category/${categorySlug}?page=${page}`;
    }

    const query = new URLSearchParams();
    query.set("page", page);

    if (searchTerm) {
      query.set("search", searchTerm);
    }

    if (isDiscountPage) {
      query.set("discount", "true");
    }

    if (isBestSellingPage) {
      query.set("sort", "bestselling");
    }

    return `/products?${query.toString()}`;
  }

  return (
    <main
      dir="rtl"
      className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8"
    >
      {!searchTerm && (
        <div className="mb-5 lg:hidden">
          <ProductSidebar />
        </div>
      )}

      <div className="mb-8">
        <h1 className="text-xl font-bold text-[#343434] sm:text-2xl">
          {pageTitle}
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          {pageDescription}
        </p>
      </div>

      <div
        className={`grid grid-cols-1 items-start gap-6 ${
          searchTerm
            ? ""
            : "lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-8"
        }`}
      >
        {!searchTerm && (
          <div className="hidden lg:block">
            <ProductSidebar />
          </div>
        )}

        <section>
          {products.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  showDiscount={true}
                />
              ))}
            </div>
          ) : (
            <p className="rounded-xl border border-gray-200 py-16 text-center text-sm text-gray-500">
              {searchTerm
                ? "محصولی مطابق عبارت جست‌وجوشده پیدا نشد."
                : "محصولی برای نمایش وجود ندارد."}
            </p>
          )}

          {totalPages > 1 && (
            <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
              {currentPage > 1 && (
                <Link
                  href={getPageUrl(currentPage - 1)}
                  className="cursor-pointer rounded-lg border border-gray-200 px-4 py-2 text-sm text-gray-700 transition hover:border-[#7B263F] hover:text-[#7B263F]"
                >
                  قبلی
                </Link>
              )}

              {Array.from(
                { length: totalPages },
                (_, index) => index + 1
              ).map((page) => (
                <Link
                  key={page}
                  href={getPageUrl(page)}
                  aria-current={currentPage === page ? "page" : undefined}
                  className={`flex h-9 min-w-9 cursor-pointer items-center justify-center rounded-lg border px-3 text-sm transition ${
                    currentPage === page
                      ? "border-[#7B263F] bg-[#7B263F] text-white"
                      : "border-gray-200 text-gray-700 hover:border-[#7B263F] hover:text-[#7B263F]"
                  }`}
                >
                  {page}
                </Link>
              ))}

              {currentPage < totalPages && (
                <Link
                  href={getPageUrl(currentPage + 1)}
                  className="cursor-pointer rounded-lg border border-gray-200 px-4 py-2 text-sm text-gray-700 transition hover:border-[#7B263F] hover:text-[#7B263F]"
                >
                  بعدی
                </Link>
              )}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default ProductsPage;
