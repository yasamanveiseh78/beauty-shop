
"use client";

import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
} from "@/redux/features/cart/cartSlice";
import {
  FiShoppingBag,
  FiPlus,
  FiMinus,
  FiTrash2,
  FiArrowLeft,
} from "react-icons/fi";
import toast from "react-hot-toast";

const DOLLAR_TO_TOMAN = 250000;

function formatPrice(price) {
  return new Intl.NumberFormat("fa-IR").format(
    Math.round(price * DOLLAR_TO_TOMAN)
  );
}

function CartPage() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.cartItems);

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = cartItems.reduce((total, item) => {
    const discountedPrice =
      item.discountPercentage > 0
        ? item.price * (1 - item.discountPercentage / 100)
        : item.price;

    return total + discountedPrice * item.quantity;
  }, 0);

  if (cartItems.length === 0) {
    return (
      <section className="mx-auto flex min-h-[500px] max-w-7xl flex-col items-center justify-center px-4 py-16">
        <div className="mb-5 flex h-24 w-24 items-center justify-center rounded-full bg-[#F8EEF2] text-[#7B263F]">
          <FiShoppingBag size={42} strokeWidth={1.3} />
        </div>

        <h1 className="text-xl font-bold text-gray-800">
          سبد خرید شما خالی است
        </h1>

        <p className="mt-3 text-sm text-gray-500">
          هنوز محصولی به سبد خرید خود اضافه نکرده‌اید.
        </p>

        <Link
          href="/products"
          className="mt-7 flex cursor-pointer items-center gap-2 rounded-lg bg-[#7B263F] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#632033]"
        >
          مشاهده محصولات
          <FiArrowLeft size={17} />
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-gray-800 sm:text-2xl">
            سبد خرید
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            {new Intl.NumberFormat("fa-IR").format(totalItems)} عدد محصول در سبد خرید
          </p>
        </div>

        <button
          type="button"
          onClick={() => dispatch(clearCart())}
          className="flex cursor-pointer items-center gap-2 text-sm text-red-500 transition hover:text-red-700"
        >
          <FiTrash2 size={17} />
          خالی کردن سبد خرید
        </button>
      </div>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {cartItems.map((item) => {
            const hasDiscount = item.discountPercentage > 0;

            const discountedPrice = hasDiscount
              ? item.price * (1 - item.discountPercentage / 100)
              : item.price;

            return (
              <article
                key={item.id}
                className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-4 sm:flex-row sm:items-center"
              >
                <div className="flex h-28 w-full shrink-0 items-center justify-center rounded-lg bg-[#F8EEF2] p-3 sm:h-32 sm:w-32">
                  <img
                    src={item.thumbnail}
                    alt={item.persianTitle || item.title}
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between gap-4">
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="text-sm font-semibold leading-6 text-gray-800 sm:text-base">
                      {item.persianTitle || item.title}
                    </h2>

                    <button
                      type="button"
                      onClick={() => dispatch(removeFromCart(item.id))}
                      aria-label="حذف محصول از سبد خرید"
                      className="flex shrink-0 cursor-pointer items-center justify-center rounded-lg bg-red-50 p-2 text-red-500 transition hover:bg-red-100"
                    >
                      <FiTrash2 size={18} />
                    </button>
                  </div>

                  <div className="flex flex-wrap items-end justify-between gap-4">
                    <div className="flex flex-col gap-1">
                      {hasDiscount && (
                        <span className="text-xs text-gray-400 line-through">
                          {formatPrice(item.price)} تومان
                        </span>
                      )}

                      <span className="text-sm font-bold text-[#7B263F]">
                        {formatPrice(discountedPrice)} تومان
                      </span>
                    </div>

                    <div className="flex items-center gap-3 rounded-lg border border-gray-200 px-2 py-1.5">
                      <button
                        type="button"
                        onClick={() => dispatch(increaseQuantity(item.id))}
                        aria-label="افزایش تعداد"
                        className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md bg-green-50 text-green-600 transition hover:bg-green-100"
                      >
                        <FiPlus size={16} />
                      </button>

                      <span className="min-w-6 text-center text-sm font-bold text-gray-800">
                        {new Intl.NumberFormat("fa-IR").format(item.quantity)}
                      </span>

                      <button
                        type="button"
                        onClick={() => dispatch(decreaseQuantity(item.id))}
                        aria-label="کاهش تعداد"
                        className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md bg-red-50 text-red-500 transition hover:bg-red-100"
                      >
                        <FiMinus size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <aside className="rounded-xl border border-gray-200 bg-white p-5 lg:sticky lg:top-24">
          <h2 className="text-base font-bold text-gray-800">
            خلاصه سفارش
          </h2>

          <div className="mt-5 flex items-center justify-between text-sm text-gray-600">
            <span>تعداد محصولات</span>
            <span>
              {new Intl.NumberFormat("fa-IR").format(totalItems)} عدد
            </span>
          </div>

          <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
            <span>مبلغ کل</span>
            <span>{formatPrice(totalPrice)} تومان</span>
          </div>

          <div className="my-5 border-t border-gray-100" />

          <div className="flex items-center justify-between gap-3">
            <span className="font-semibold text-gray-800">
              مبلغ قابل پرداخت
            </span>
            <span className="text-lg font-bold text-[#7B263F]">
              {formatPrice(totalPrice)} تومان
            </span>
          </div>

          <button
            type="button"
            onClick={() =>
              toast.info("این فروشگاه نسخه نمایشی است و پرداخت واقعی انجام نمی‌شود.")
            }
            className="mt-6 w-full cursor-pointer rounded-lg bg-green-600 py-3 text-sm font-semibold text-white transition hover:bg-green-900"
          >
            پرداخت
          </button>

          <p className="mt-3 text-center text-xs leading-6 text-gray-400">
            این فروشگاه یک نمونه‌کار نمایشی است و امکان پرداخت واقعی ندارد.
          </p>
        </aside>
      </div>
    </section>
  );
}

export default CartPage;
