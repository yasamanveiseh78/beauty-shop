
import SpecialOffersSlider from "@/components/module/SpecialOffersSlider";
import { getProductsByCategory } from "@/lib/products";

const persianTitles = {
  "Essence Mascara Lash Princess": "ریمل اسنس مدل لش پرنسس",
  "Eyeshadow Palette with Mirror": "پالت سایه چشم آینه‌دار",
  "Powder Canister": "پودر آرایشی کاسه‌ای",
  "Red Lipstick": "رژ لب قرمز",
};

async function SpecialOffers() {
  const categories = ["beauty", "skin-care"];

  try {
    const results = await Promise.all(
      categories.map((category) =>
        getProductsByCategory(category)
      )
    );

    const products = results
      .flatMap((result) => result.products || [])
      .filter(
        (product) =>
          product.discountPercentage > 0 &&
          persianTitles[product.title]
      )
      .slice(0, 4)
      .map((product) => ({
        ...product,
        persianTitle: persianTitles[product.title],
      }));

    return <SpecialOffersSlider products={products} />;

  } catch (error) {
    console.error("خطا در دریافت محصولات تخفیف‌دار:", error);
    return null;
  }
}

export default SpecialOffers;
