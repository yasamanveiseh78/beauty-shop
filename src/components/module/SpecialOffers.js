
import SpecialOffersSlider from "@/components/module/SpecialOffersSlider";
import { getProductsByCategory } from "@/lib/products";

async function SpecialOffers() {
  const categories = ["beauty", "skin-care"];

  try {
    const results = await Promise.all(
      categories.map((category) =>
        getProductsByCategory(category, 100, 0)
      )
    );

    const products = results
      .flatMap((result) => result.products || [])
      .filter((product) => product.discountPercentage > 0)
      .slice(0, 4);

    return <SpecialOffersSlider products={products} />;
  } catch (error) {
    console.error("خطا در دریافت محصولات تخفیف‌دار:", error);
    return null;
  }
}

export default SpecialOffers;
