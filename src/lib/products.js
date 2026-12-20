
const BASE_URL = "https://dummyjson.com";

const persianTitles = {
  "Essence Mascara Lash Princess": "ریمل اسنس مدل لش پرنسس",
  "Eyeshadow Palette with Mirror": "پالت سایه چشم آینه‌دار",
  "Powder Canister": "پودر آرایشی کاسه‌ای",
  "Red Lipstick": "رژ لب قرمز",
  "Red Nail Polish": "لاک ناخن قرمز",

  "Attitude Super Leaves Hand Soap": "مایع دستشویی اتیتود مدل سوپر لیوز",
  "Olay Ultra Moisture Shea Butter Body Wash": "شامپو بدن اولای با کره شی باتر",
  "Vaseline Men Body and Face Lotion": "لوسیون بدن و صورت وازلین مخصوص آقایان",

  "Calvin Klein CK One": "ادکلن کلوین کلاین سی‌کی وان",
  "Chanel Coco Noir Eau De": "عطر شنل کوکو نویر",
  "Dior J'adore": "عطر دیور جادور",
  "Dolce Shine Eau de": "عطر دولچه شاین",
};

const STORE_DISCOUNTS = {
  "Essence Mascara Lash Princess": 20,
  "Eyeshadow Palette with Mirror": 15,
  "Red Lipstick": 10,
  "Olay Ultra Moisture Shea Butter Body Wash": 15,
  "Vaseline Men Body and Face Lotion": 20,
  "Dior J'adore": 25,
};

const STORE_CATEGORIES = [
  "beauty",
  "skin-care",
  "fragrances",
];

function enrichProduct(product) {
  return {
    ...product,
    persianTitle: persianTitles[product.title] || product.title,
    discountPercentage: STORE_DISCOUNTS[product.title] || 0,
  };
}

async function fetchProductsByCategory(category, limit = 100, skip = 0) {
  const response = await fetch(
    `${BASE_URL}/products/category/${category}?limit=${limit}&skip=${skip}`,
    {
      next: {
        revalidate: 3600,
      },
    }
  );

  if (!response.ok) {
    throw new Error(`خطا در دریافت محصولات دسته ${category}`);
  }

  return response.json();
}

async function getAllStoreProducts() {
  const results = await Promise.all(
    STORE_CATEGORIES.map((category) =>
      fetchProductsByCategory(category, 100, 0)
    )
  );

  const allProducts = results.flatMap(
    (result) => result.products || []
  );

  const uniqueProducts = Array.from(
    new Map(
      allProducts.map((product) => [product.id, product])
    ).values()
  );

  return uniqueProducts.map(enrichProduct);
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

export async function searchProducts(searchTerm, limit = 6, skip = 0) {
  const allProducts = await getAllStoreProducts();

  const normalizedSearch = searchTerm.trim().toLowerCase();

  const matchedProducts = allProducts.filter((product) => {
    const title = product.title.toLowerCase();
    const persianTitle = product.persianTitle.toLowerCase();
    const category = product.category.toLowerCase();
    const brand = (product.brand || "").toLowerCase();

    return (
      title.includes(normalizedSearch) ||
      persianTitle.includes(normalizedSearch) ||
      category.includes(normalizedSearch) ||
      brand.includes(normalizedSearch)
    );
  });

  return {
    products: matchedProducts.slice(skip, skip + limit),
    total: matchedProducts.length,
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

  const product = await response.json();

  return enrichProduct(product);
}

export async function getProductsByCategory(
  category,
  limit = 12,
  skip = 0
) {
  const data = await fetchProductsByCategory(category, limit, skip);

  return {
    ...data,
    products: (data.products || []).map(enrichProduct),
  };
}
