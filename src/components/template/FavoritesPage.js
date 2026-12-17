
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FiHeart, FiShoppingBag, FiArrowLeft } from "react-icons/fi";
import { useFavorites } from "@/providers/FavoritesProvider";
import ProductCard from "@/components/module/ProductCard";

function FavoritesPage() {
  const { favorites, loading } = useFavorites();
  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function fetchProducts() {
      if (loading) return;

      if (favorites.length === 0) {
        setProducts([]);
        setProductsLoading(false);
        return;
      }

      try {
        setProductsLoading(true);

        const results = await Promise.all(
          favorites.map(async (id) => {
            const response = await fetch(
              `https://dummyjson.com/products/${id}`
            );

            if (!response.ok) return null;

            return response.json();
          })
        );

        if (isMounted) {
          setProducts(results.filter(Boolean));
        }
      } catch {
        if (isMounted) {
          setProducts([]);
        }
      } finally {
        if (isMounted) {
          setProductsLoading(false);
        }
      }
    }

    fetchProducts();

    return () => {
      isMounted = false;
    };
  }, [favorites, loading]);

  return (
    <section dir="rtl" className="space-y-6">
      <div>
        <p className="mb-2 text-sm font-medium text-[#A64D68]">
          پنل کاربری
        </p>

        <h1 className="text-2xl font-bold text-[#343434]">
          علاقه‌مندی‌های من
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          محصولاتی که برای خرید بعدی ذخیره کرده‌ای.
        </p>
      </div>

      {loading || productsLoading ? (
        <div className="flex min-h-60 items-center justify-center">
          <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#F3DDE4] border-t-[#7B263F]" />
        </div>
      ) : products.length > 0 ? (
        <>
          <div className="flex items-center justify-between border-b border-gray-200 pb-4">
            <p className="text-sm text-gray-500">
              {new Intl.NumberFormat("fa-IR").format(products.length)} محصول ذخیره‌شده
            </p>

            <div className="flex items-center gap-2 text-[#7B263F]">
              <FiHeart size={18} />
              <span className="text-sm font-medium">علاقه‌مندی‌ها</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </>
      ) : (
        <div className="flex min-h-80 flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-10 text-center">
          <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#F8EEF2] text-[#7B263F]">
            <FiHeart size={34} strokeWidth={1.4} />
          </div>

          <h2 className="text-lg font-bold text-gray-800">
            هنوز محصولی ذخیره نکرده‌ای!
          </h2>

          <p className="mt-3 max-w-sm text-sm leading-7 text-gray-500">
            با انتخاب علامت قلب روی محصولات، آن‌ها را به این قسمت اضافه کن تا بعداً راحت‌تر پیدایشان کنی.
          </p>

          <Link
            href="/products"
            className="mt-6 flex cursor-pointer items-center gap-2 rounded-lg bg-[#7B263F] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#632033]"
          >
            <FiShoppingBag size={17} />
            مشاهده محصولات
            <FiArrowLeft size={16} />
          </Link>
        </div>
      )}
    </section>
  );
}

export default FavoritesPage;
