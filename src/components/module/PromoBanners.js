import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "@/components/module/ScrollReveal";

const banners = [
  {
    image: "/images/banners/banner-3.png",
    title: "بنر مراقبت از پوست",
    href: "/products/category/skin-care",
  },
  {
    image: "/images/banners/banner-4.png",
    title: "بنر محصولات تخفیف‌دار",
    href: "/products?discount=true",
  },
];

function PromoBanners() {
  return (
    <section
      dir="rtl"
      className="mx-auto max-w-7xl px-4 pb-8 pt-3 sm:px-6 lg:pb-12 lg:pt-5"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
        {banners.map((banner, index) => (
          <ScrollReveal
            key={banner.image}
            delay={index * 150}
            className={index === 1 ? "hidden sm:block" : ""}
          >
            <Link
              href={banner.href}
              aria-label={banner.title}
              className="group relative block aspect-8/3 cursor-pointer overflow-hidden rounded-xl"
            >
              <Image
                src={banner.image}
                alt={banner.title}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </Link>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}

export default PromoBanners;