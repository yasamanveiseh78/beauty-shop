import { notFound } from "next/navigation";

import { getProductsByCategory } from "@/lib/products";
import ProductsPage from "@/components/template/ProductsPage";

const PRODUCTS_PER_PAGE = 6;

const categories = {
  beauty: "لوازم آرایشی",
  "skin-care": "مراقبت از پوست",
  fragrances: "عطر و ادکلن",
};

async function CategoryProducts({ params, searchParams }) {
  const { category } = await params;
  const query = await searchParams;

  if (!categories[category]) {
    notFound();
  }

  const currentPage = Math.max(
    1,
    Number(query?.page) || 1
  );

  const skip = (currentPage - 1) * PRODUCTS_PER_PAGE;

  const data = await getProductsByCategory(
    category,
    PRODUCTS_PER_PAGE,
    skip
  );

  const totalPages = Math.ceil(
    data.total / PRODUCTS_PER_PAGE
  );

  return (
     <ProductsPage
    products={data.products || []}
    currentPage={currentPage}
    totalPages={totalPages}
    categoryTitle={categories[category]}
    categorySlug={category}
  />
  );
}

export default CategoryProducts;