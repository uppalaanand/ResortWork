import ActivitiesSection from "./Home/ActivitiesSection";
import AmenetiesSection from "./Home/AmenetiesSection";
import EventHighlights from "./Home/EventHighlights";
import FeaturedRooms from "./Home/FeaturedRooms";
import Features from "./Home/Features";
import GallerySection from "./Home/GallerySection";
import HeroSection from "./Home/HeroSection";

function Home() {
  return (
    <div className="animate-fadeIn overflow-x-hidden">
      <HeroSection />
      <Features />
      <FeaturedRooms />
      <AmenetiesSection />
      <ActivitiesSection />
      <GallerySection />
      <EventHighlights />
    </div>
  );
}

export default Home;
