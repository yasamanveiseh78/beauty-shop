const BASE_URL = "https://dummyjson.com";


async function getAllStoreProducts() {
  const categories = ["beauty", "skin-care", "fragrances"];

  const results = await Promise.all(
    categories.map((category) =>
      getProductsByCategory(category, 100, 0)
    )
  );

  const allProducts = results.flatMap(
    (result) => result.products || []
  );


  return Array.from(
    new Map(
      allProducts.map((product) => [product.id, product])
    ).values()
  );
}

export async function getProducts(limit = 12, skip = 0) {
  const allProducts = await getAllStoreProducts();

  return {
    products: allProducts.slice(skip, skip + limit),
    total: allProducts.length,
    skip,
    limit,
  };
}

export async function getDiscountedProducts(limit = 12, skip = 0) {
  const allProducts = await getAllStoreProducts();

  const discountedProducts = allProducts.filter(
    (product) => product.discountPercentage > 0
  );

  return {
    products: discountedProducts.slice(skip, skip + limit),
    total: discountedProducts.length,
    skip,
    limit,
  };
}


export async function getProductById(id) {
  const response = await fetch(`${BASE_URL}/products/${id}`, {
    next: {
      revalidate: 3600,
    },
  });

  if (!response.ok) {
    return null;
  }

  return response.json();
}


export async function getProductsByCategory(
  category,
  limit = 12,
  skip = 0
) {
  const response = await fetch(
    `${BASE_URL}/products/category/${category}?limit=${limit}&skip=${skip}`,
    {
      next: {
        revalidate: 3600,
      },
    }
  );

  if (!response.ok) {
    throw new Error("خطا در دریافت محصولات دسته‌بندی");
  }

  return response.json();
}