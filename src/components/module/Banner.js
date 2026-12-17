
"use client";

import { useState } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

import "swiper/css";
import "swiper/css/pagination";

function Banner() {
  const [swiper, setSwiper] = useState(null);

  return (
    <main className="w-full">
      <section className="mx-auto w-full max-w-[1400px] px-3 py-4 md:px-4 md:py-6">
        <div className="relative w-full">
          <div className="relative w-full overflow-hidden rounded-xl md:rounded-2xl">
            <Swiper
              modules={[Autoplay, Pagination]}
              onSwiper={setSwiper}
              slidesPerView={1}
              loop={true}
              speed={700}
              grabCursor={true}
              autoplay={{
                delay: 4000,
                disableOnInteraction: false,
              }}
              pagination={{
                clickable: true,
                el: ".home-swiper-pagination",
              }}
              className="home-swiper w-full"
            >
              <SwiperSlide>
                <img
                  src="/images/banners/banner-1.png"
                  alt="بنر اول فروشگاه آرایشی"
                  width={1600}
                  height={600}
                  fetchPriority="high"
                  className="block h-auto w-full object-cover"
                />
              </SwiperSlide>

              <SwiperSlide>
                <img
                  src="/images/banners/banner-2.png"
                  alt="بنر دوم فروشگاه آرایشی"
                  width={1600}
                  height={600}
                  className="block h-auto w-full object-cover"
                />
              </SwiperSlide>
            </Swiper>

            <div className="absolute bottom-4 right-4 z-20 hidden items-center gap-2 md:flex">
              <button
                type="button"
                onClick={() => swiper?.slidePrev()}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-[#7B263F] shadow-md transition-all duration-300 hover:bg-[#7B263F] hover:text-white"
                aria-label="بنر قبلی"
              >
                <FiChevronRight size={22} />
              </button>

              <button
                type="button"
                onClick={() => swiper?.slideNext()}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-[#7B263F] shadow-md transition-all duration-300 hover:bg-[#7B263F] hover:text-white"
                aria-label="بنر بعدی"
              >
                <FiChevronLeft size={22} />
              </button>
            </div>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-3 z-20 flex justify-center md:bottom-5">
            <div
              className="home-swiper-pagination pointer-events-auto static! flex! w-auto! items-center justify-center gap-1.5
                [&_.swiper-pagination-bullet]:m-0!
                [&_.swiper-pagination-bullet]:h-1.5
                [&_.swiper-pagination-bullet]:w-1.5
                [&_.swiper-pagination-bullet]:rounded-full
                [&_.swiper-pagination-bullet]:bg-[#7B263F]
                [&_.swiper-pagination-bullet]:opacity-25
                [&_.swiper-pagination-bullet]:transition-all
                [&_.swiper-pagination-bullet-active]:w-5
                [&_.swiper-pagination-bullet-active]:opacity-100
                md:gap-2"
            />
          </div>
        </div>
      </section>
    </main>
  );
}

export default Banner;
