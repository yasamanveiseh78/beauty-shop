
import { getProducts } from "@/lib/products";
import BestSellingSlider from "@/components/module/BestSellingSlider";

async function BestSellingProducts() {
  try {
    const data = await getProducts(100, 0);

    const products = [...data.products]
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 4)
      .map((product, index) => ({
        ...product,
        discountPercentage:
          index < 2 ? product.discountPercentage : 0,
      }));

    return <BestSellingSlider products={products} />;
  } catch (error) {
    console.error("خطا در دریافت محصولات منتخب:", error);
    return null;
  }
}

export default BestSellingProducts;
