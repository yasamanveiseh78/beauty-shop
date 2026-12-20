
"use client";

import { FiHeart, FiShoppingCart } from "react-icons/fi";
import { useFavorites } from "@/providers/FavoritesProvider";
import { useDispatch } from "react-redux";
import { addToCart } from "@/redux/features/cart/cartSlice";
import toast from "react-hot-toast";

const DOLLAR_TO_TOMAN = 250000;

function formatPrice(price) {
  return new Intl.NumberFormat("fa-IR").format(
    Math.round(price * DOLLAR_TO_TOMAN)
  );
}

function faNumber(value) {
  return new Intl.NumberFormat("fa-IR").format(
    Math.round(value)
  );
}

function ProductCard({ product, showDiscount = false }) {
  const dispatch = useDispatch();
  const { favorites, toggleFavorite, loading } = useFavorites();

  const productId = Number(product.id);
  const isFavorite = favorites.includes(productId);

  const hasDiscount =
    showDiscount && product.discountPercentage > 0;

  const discountedPrice = hasDiscount
    ? product.price * (1 - product.discountPercentage / 100)
    : product.price;

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    toast.success("محصول به سبد خرید اضافه شد.");
  };

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
      <div className="relative flex h-32 items-center justify-center bg-[#F8EEF2] p-3 sm:h-44 sm:p-4">
        <img
          src={product.thumbnail}
          alt={product.persianTitle || product.title}
          className="h-full w-full object-contain"
        />

        <button
          type="button"
          aria-label={
            isFavorite
              ? "حذف از علاقه‌مندی‌ها"
              : "افزودن به علاقه‌مندی‌ها"
          }
          aria-pressed={isFavorite}
          disabled={loading}
          onClick={() => toggleFavorite(productId)}
          className={`absolute left-2 top-2 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-gray-200 bg-white transition sm:left-3 sm:top-3 ${
            isFavorite
              ? "text-[#7B263F]"
              : "text-gray-500 hover:text-[#7B263F]"
          }`}
        >
          <FiHeart
            size={16}
            className={isFavorite ? "fill-current" : ""}
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-2.5 sm:p-4">
        <h3 className="line-clamp-2 min-h-10 text-xs font-medium leading-5 text-gray-800 sm:min-h-12 sm:text-sm sm:leading-6">
          {product.persianTitle || product.title}
        </h3>

        <div className="mt-2 flex flex-1 flex-col justify-end gap-2">
          <div className="flex items-center justify-between gap-1">
            {hasDiscount ? (
              <span className="shrink-0 rounded-full bg-red-50 px-2 py-1 text-[10px] font-semibold text-red-600 sm:px-3 sm:text-xs">
                {faNumber(product.discountPercentage)}٪ تخفیف
              </span>
            ) : (
              <span />
            )}

            <div className="flex min-w-0 flex-col items-end gap-1">
              {hasDiscount && (
                <span className="text-[10px] text-gray-400 line-through sm:text-xs">
                  {formatPrice(product.price)} تومان
                </span>
              )}

              <p className="whitespace-nowrap text-xs font-bold text-[#7B263F] sm:text-sm">
                {formatPrice(discountedPrice)}
                <span className="mr-1 text-[10px] font-normal text-gray-500 sm:text-xs">
                  تومان
                </span>
              </p>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleAddToCart}
          className="mt-3 flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#7B263F] py-2 text-[11px] font-semibold text-[#7B263F] transition hover:bg-[#7B263F] hover:text-white sm:mt-4 sm:gap-2 sm:py-2.5 sm:text-sm"
        >
          <FiShoppingCart size={15} />
          افزودن به سبد خرید
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
