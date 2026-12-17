
import Banner from "@/components/module/Banner";
import Categories from "@/components/module/Categories";
import SpecialOffers from "@/components/module/SpecialOffers";
import PromoBanners from "@/components/module/PromoBanners";
import BestSellingProducts from "@/components/module/BestSellingProducts";

function Home() {
  return (
    <main>
      <Banner />
      <Categories />
      <SpecialOffers />
      <PromoBanners />
      <BestSellingProducts />
    </main>
  );
}

export default Home;
