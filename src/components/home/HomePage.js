import Hero from "./Hero";
import CategorySection from "./CategorySection";
import TrendingSection from "./TrendingSection";
import InstagramSection from "./InstagramSection";
import PromoBanner from "../layout/PromoBanner";

function HomePage() {
  return (
    <>
      <Hero />
      <CategorySection />
      <TrendingSection />
      <PromoBanner />
      <InstagramSection />
    </>
  );
}

export default HomePage;