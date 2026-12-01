import FeatureCategory from "./components/FeatureCategory";
import NewsLetter from "./components/NewsLetter";
import ReviewSection from "./components/ReviewSection";
import SwiperHero from "./components/SwiperHero";
import TopSelling from "./components/TopSelling/TopSelling";

export default function Home() {
  return (
    <div className="mx-auto">
      <SwiperHero />
      <FeatureCategory />
      <TopSelling />
      <ReviewSection />
      <NewsLetter />
    </div>
  );
}