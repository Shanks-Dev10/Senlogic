import Header from "@/components/Header";
import About from "@/components/home/About";
import HeroBanner from "@/components/home/HeroBanner";
import OurProject from "@/components/about/IndustriesWeServe";
import OurStory from "@/components/home/OurStory";
import Products from "@/components/home/Products";
import Testimonial from "@/components/home/Testimonial";
import Footer from "@/components/Footer";
import OurTeam from "@/components/home/OurTeam";

export default function Home() {
  return (
    <div className="">
      <Header />
      <HeroBanner/>
      <About/>
      <Products/>
      <OurStory/>
      <OurProject/>
      <OurTeam/>
      <Testimonial/>
      {/* <Blog/> */}
      <Footer/>
    </div>
  );
}
