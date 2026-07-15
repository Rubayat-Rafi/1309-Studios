import Hero from "../../components/Hero/Hero";
import Categories from "../../components/Categories/Categories";
import BestSellers from "../../components/BestSellers/BestSellers";
import FeaturedCollection from "../../components/FeaturedCollection/FeaturedCollection";
import MixMatch from "../../components/MixMatch/MixMatch";
// import CoastalEdition from "../../components/CoastalEdition/CoastalEdition";
// import TrueColors from "../../components/TrueColors/TrueColors";
// import BeforeAfter from "../../components/BeforeAfter/BeforeAfter";
import Faq from "../../components/Faq/Faq";
import { useSeo } from "../../hooks/useSeo";

const Home = () => {
  useSeo({
    description:
      "Shop 1309 Studios — a Doha-based luxury fashion house crafting timeless abayas, kaftans, dresses and accessories. Made-to-measure modest wear in Qatar.",
  });

  return (
    <div>
      <Hero />
      <Categories />
      <BestSellers />
      <FeaturedCollection />
      <MixMatch />
      {/* <CoastalEdition /> */}
      {/* <TrueColors /> */}
      {/* <BeforeAfter /> */}
      <Faq />
    </div>
  );
};

export default Home;
