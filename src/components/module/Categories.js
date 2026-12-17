import Link from "next/link";
import ScrollReveal from "@/components/module/ScrollReveal";

const categories = [
  { title: "لوازم آرایشی", slug: "beauty" },
  { title: "عطر و ادکلن", slug: "fragrances" },
  { title: "مراقبت از پوست", slug: "skin-care" },
];

async function Categories() {
  const categoriesWithImages = await Promise.all(
    categories.map(async (category) => {
      try {
        const response = await fetch(
          `https://dummyjson.com/products/category/${category.slug}?limit=1`,
          {
            next: { revalidate: 3600 },
          }
        );

        if (!response.ok) {
          throw new Error("خطا در دریافت محصولات");
        }

        const data = await response.json();

        return {
          ...category,
          image: data.products[0]?.thumbnail || "",
        };
      } catch (error) {
        console.error(error);

        return {
          ...category,
          image: "",
        };
      }
    })
  );

  return (
    <section
      dir="rtl"
      className="mx-auto max-w-350 px-4 py-12 sm:px-8 lg:py-16"
    >
      {/* عنوان بخش */}
      <ScrollReveal className="mb-8 sm:mb-10">
        <div className="flex items-center gap-2">
          <span className="h-6 w-[3px] rounded-full bg-[#7B263F]" />

          <h2 className="text-lg font-bold text-[#343434] sm:text-xl">
            دسته‌بندی محصولات
          </h2>
        </div>
      </ScrollReveal>

      {/* دسته‌بندی‌ها */}
      <div className="flex justify-center gap-3 sm:gap-10 lg:gap-16">
        {categoriesWithImages.map((category, index) => (
          <ScrollReveal
            key={category.slug}
            delay={index * 150}
            className="w-1/3 max-w-36"
          >
            <Link
              href={`/products/category/${category.slug}`}
              className="group flex cursor-pointer flex-col items-center gap-3"
            >
              <div className="rounded-full border border-[#E8C8D2] bg-[#F9EEF1] p-1 shadow-sm transition duration-300 group-hover:border-[#7B263F] group-hover:shadow-md">
                <div className="h-24 w-24 overflow-hidden rounded-full sm:h-36 sm:w-36">
                  {category.image && (
                    <img
                      src={category.image}
                      alt={category.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  )}
                </div>
              </div>

              <span className="text-center text-xs font-medium text-[#343434] transition-colors group-hover:text-[#7B263F] sm:text-sm">
                {category.title}
              </span>
            </Link>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}

export default Categories;