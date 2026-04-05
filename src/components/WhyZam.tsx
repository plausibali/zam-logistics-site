import { Calculator, Zap, Eye } from "lucide-react";

const values = [
  {
    icon: Calculator,
    title: "Calculative",
    description: "Data-driven planning and resource optimization for every operation.",
  },
  {
    icon: Zap,
    title: "Agile",
    description: "Rapid response to operational changes and real-time decision-making.",
  },
  {
    icon: Eye,
    title: "Vigilant",
    description: "Continuous monitoring and proactive issue resolution.",
  },
];

const WhyZam = () => {
  return (
    <section className="section-padding bg-secondary">
      <div className="section-container">
        <div className="max-w-3xl mx-auto text-center mb-12 lg:mb-16">
          <h2 className="text-section-title mb-6">
            A decisive logistics partner
          </h2>
          <p className="text-section-subtitle">
            Zam operates with a calculative, agile, and vigilant approach — enabling real-time decision-making and swift closure of operational challenges without delays or inefficiencies.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {values.map((value, index) => (
            <div 
              key={value.title} 
              className="text-center group transition-all duration-500 hover:-translate-y-2"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-16 h-16 mx-auto flex items-center justify-center bg-primary text-primary-foreground mb-6 transition-all duration-300 group-hover:bg-amber group-hover:scale-110 group-hover:shadow-lg">
                <value.icon size={28} strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-3">
                {value.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyZam;
