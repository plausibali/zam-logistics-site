import { Settings, Truck, Wheat } from "lucide-react";
import operationsImage from "@/assets/operations.jpg";
import transportImage from "@/assets/transport.jpg";
import agroImage from "@/assets/agro.jpg";

const services = [
  {
    icon: Settings,
    title: "Operations & Maintenance",
    description: "On-ground operational management for ports, industrial sites, and logistics hubs.",
    image: operationsImage,
  },
  {
    icon: Truck,
    title: "Surface Transport",
    description: "High-volume transportation of bulk and containerized cargo with consistent turnaround times.",
    image: transportImage,
  },
  {
    icon: Wheat,
    title: "Sugarcane Harvesting & Agro Logistics",
    description: "End-to-end harvesting and movement of agro produce, executed at scale and on schedule.",
    image: agroImage,
  },
];

const Services = () => {
  return (
    <section id="services" className="section-padding bg-secondary">
      <div className="section-container">
        {/* Header */}
        <div className="max-w-2xl mb-12 lg:mb-16">
          <h2 className="text-section-title mb-4">
            End-to-end logistics execution
          </h2>
          <p className="text-section-subtitle">
            Comprehensive services designed for industrial-scale operations.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div 
              key={service.title} 
              className="service-card group transition-all duration-500 hover:shadow-xl hover:-translate-y-2"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative h-48 mb-6 overflow-hidden -mx-8 -mt-8">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-charcoal/30 transition-opacity duration-300 group-hover:bg-charcoal/20" />
              </div>

              {/* Icon */}
              <div className="w-12 h-12 flex items-center justify-center bg-primary text-primary-foreground mb-4 transition-all duration-300 group-hover:bg-amber group-hover:scale-110">
                <service.icon size={24} strokeWidth={1.5} />
              </div>

              {/* Content */}
              <h3 className="text-lg font-semibold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
