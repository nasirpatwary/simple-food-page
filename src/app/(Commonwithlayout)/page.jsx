import AboutUs1 from "@/components/mvpblocks/about-us-1";
import CategorySlider from "../components/CategorySlider";
import Hero from "../components/Hero";
import HighestQuality from "../components/HighestQuality";
import OurProducts from "../components/OurProducts";
import Testimonials from "../components/Testimonials";
import WhyChooseUs from "../components/WhyChooseUs";
import AboutUs2 from "@/components/mvpblocks/about-us-2";
import Faq1 from "@/components/mvpblocks/faq-1";
import ContactUs from "@/components/ui/contactUs";
const HomePage = () => {
  return (
    <div>
      <section>
        <Hero />
      </section>
      <section>
        <AboutUs1 />
      </section>
      <section>
        <AboutUs2 />
      </section>
      <section>
        <WhyChooseUs />
      </section>
      <section>
        <OurProducts />
      </section>
      <section>
        <HighestQuality />
      </section>
      <section>
        <CategorySlider />
      </section>
      <section>
        <ContactUs />
      </section>
      <section>
        <Faq1 />
      </section>
      <section>
        <Testimonials />
      </section>
    </div>
  );
};

export default HomePage;
