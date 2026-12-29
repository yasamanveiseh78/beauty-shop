
"use client";

import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

import ProductCard from "@/components/module/ProductCard";
import ScrollReveal from "@/components/module/ScrollReveal";

function SpecialOffersSlider({ products }) {
  if (!products || products.length === 0) {
    return null;
  }

  return (
    <section
      dir="rtl"
      className="mx-auto max-w-350 px-4 py-12 sm:px-6 lg:px-8"
    >
      <ScrollReveal className="mb-7">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="h-6 w-0.75 rounded-full bg-[#7B263F]" />

            <h2 className="text-lg font-bold text-[#343434] sm:text-2xl">
              شگفت‌انگیزها
            </h2>
          </div>

          <Link
            href="/products?discount=true"
            className="flex shrink-0 cursor-pointer items-center gap-1 text-xs font-semibold text-[#7B263F] transition hover:text-[#A64D68] sm:text-sm"
          >
            مشاهده همه
            <FiArrowLeft size={17} />
          </Link>
        </div>
      </ScrollReveal>

      <div className="sm:hidden">
        <Swiper
          dir="rtl"
          slidesPerView={1.5}
          spaceBetween={12}
          grabCursor={true}
          className="pb-2!"
        >
          {products.map((product, index) => (
            <SwiperSlide key={product.id} className="!h-auto">
              <ScrollReveal delay={index * 120}>
                <ProductCard
                  product={product}
                  showDiscount={true}
                />
              </ScrollReveal>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="hidden grid-cols-2 gap-4 sm:grid sm:grid-cols-3 lg:grid-cols-4 lg:gap-5">
        {products.map((product, index) => (
          <ScrollReveal key={product.id} delay={index * 120}>
            <ProductCard
              product={product}
              showDiscount={true}
            />
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}

export default SpecialOffersSlider;
