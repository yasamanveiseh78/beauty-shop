
import {
  getProducts,
  getDiscountedProducts,
  searchProducts,
} from "@/lib/products";

import ProductsPage from "@/components/template/ProductsPage";

export const metadata = {
  title: "محصولات فروشگاه",
  description:
    "مشاهده و خرید انواع محصولات آرایشی، مراقبت پوست و عطر در بیوتی شاپ.",
};

const PRODUCTS_PER_PAGE = 6;

async function Products({ searchParams }) {
  const params = await searchParams;

  const currentPage = Math.max(
    1,
    Number(params?.page) || 1
  );

  const searchTerm = params?.search?.trim() || "";
  const isDiscountPage = params?.discount === "true";
  const isBestSellingPage = params?.sort === "bestselling";

  const skip = (currentPage - 1) * PRODUCTS_PER_PAGE;

  let data;

  if (searchTerm) {
    data = await searchProducts(
      searchTerm,
      PRODUCTS_PER_PAGE,
      skip
    );
  } else if (isDiscountPage) {
    data = await getDiscountedProducts(
      PRODUCTS_PER_PAGE,
      skip
    );
  } else if (isBestSellingPage) {
    const allProducts = await getProducts(100, 0);

    const sortedProducts = [...allProducts.products].sort(
      (a, b) => b.rating - a.rating
    );

    data = {
      products: sortedProducts.slice(
        skip,
        skip + PRODUCTS_PER_PAGE
      ),
      total: allProducts.total,
    };
  } else {
    data = await getProducts(
      PRODUCTS_PER_PAGE,
      skip
    );
  }

  const totalPages = Math.ceil(
    data.total / PRODUCTS_PER_PAGE
  );

  return (
    <ProductsPage
      products={data.products || []}
      currentPage={currentPage}
      totalPages={totalPages}
      isDiscountPage={isDiscountPage}
      isBestSellingPage={isBestSellingPage}
      searchTerm={searchTerm}
    />
  );
}

export default Products;
