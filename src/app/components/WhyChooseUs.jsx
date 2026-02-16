import { Leaf, Truck, ShieldCheck, Heart } from "lucide-react";
import Container from "./shared/Container";

const features = [
  {
    id: 1,
    icon: <Leaf className="text-primary" size={32} />,
    title: "100% Organic",
    description: "Sourced directly from certified organic farms, ensuring no chemicals or pesticides.",
    bgColor: "bg-primary/10 dark:bg-primary/20",
  },
  {
    id: 2,
    icon: <Truck className="text-secondary" size={32} />,
    title: "Fast Delivery",
    description: "Experience lightning-fast delivery within 24 hours to keep your food fresh and healthy.",
    bgColor: "bg-secondary/10 dark:bg-secondary/20",
  },
  {
    id: 3,
    icon: <ShieldCheck className="text-primary" size={32} />,
    title: "Quality Certified",
    description: "Every product goes through a strict 5-step quality check before reaching your kitchen.",
    bgColor: "bg-primary/10 dark:bg-primary/20",
  },
  {
    id: 4,
    icon: <Heart className="text-secondary" size={32} />,
    title: "Eco-Friendly",
    description: "Our packaging is 100% biodegradable, making our planet as healthy as your food.",
    bgColor: "bg-secondary/10 dark:bg-secondary/20",
  },
];

const WhyChooseUs = () => {
  return (
    <section id="features" className="py-20 bg-transparent transition-colors duration-500">
      <Container>
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-bold uppercase tracking-widest text-sm">
            Our Specialty
          </span>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mt-2 mb-4">
            Why Choose <span className="text-secondary">Organo</span> Foods?
          </h2>
          <div className="w-24 h-1.5 bg-secondary mx-auto rounded-full"></div>
          <p className="text-slate-600 dark:text-slate-400 mt-6 text-lg">
            We provide the best quality organic products for your healthy life. 
            Freshness and purity are our top priorities.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div 
              key={feature.id}
              className="group p-8 rounded-[2rem] bg-slate-50 dark:bg-slate-900 border border-primary/20 hover:bg-white dark:hover:bg-slate-800 hover:shadow-2xl dark:hover:shadow-primary/5 transition-all duration-500 text-center"
            >
              {/* Icon Container */}
              <div className={`w-20 h-20 ${feature.bgColor} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:[animation:spin_0.5s_linear_1] transition-transform duration-700`}>
                {feature.icon}
              </div>

              {/* Text Content */}
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-3 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default WhyChooseUs;