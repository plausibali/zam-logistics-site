import heroImage from "@/assets/hero-port.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Port logistics operations with container cranes"
          className="w-full h-full object-cover"
        />
        <div className="hero-overlay absolute inset-0" />
      </div>

      {/* Content */}
      <div className="relative z-10 section-container pt-20">
        <div className="max-w-3xl">
          {/* Founded Badge */}
          <div className="inline-block mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <span className="text-sm font-medium tracking-wider text-primary-foreground/80 uppercase">
              Since 1988 — 37 Years of Excellence
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-primary-foreground mb-4 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            Zam Logistics
          </h1>

          {/* Subheadline */}
          <p className="text-xl lg:text-2xl font-light text-primary-foreground/90 mb-6 animate-fade-in" style={{ animationDelay: "0.3s" }}>
            Integrated logistics solutions across ports, mines, transport & agro supply chains
          </p>

          {/* Description */}
          <p className="text-lg text-primary-foreground/75 leading-relaxed mb-8 max-w-2xl animate-fade-in" style={{ animationDelay: "0.4s" }}>
            Zam Logistics is a multi-service logistics company delivering reliable, high-volume operations across port logistics, surface transport, mining support, and agro logistics.
          </p>

          {/* Location Line */}
          <div className="flex items-center gap-3 mb-10 animate-fade-in" style={{ animationDelay: "0.5s" }}>
            <div className="w-8 h-px bg-accent" />
            <span className="text-sm font-medium tracking-wider text-primary-foreground/70">
              Vizag · Bangalore · Kadapa · Yadgir
            </span>
          </div>

          {/* CTA */}
          <a
            href="#contact"
            className="inline-block btn-accent text-base font-medium animate-fade-in transition-all duration-300 hover:scale-105 hover:shadow-lg"
            style={{ animationDelay: "0.6s" }}
          >
            Enquire Now
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs text-primary-foreground/50 uppercase tracking-widest">
          Scroll
        </span>
        <div className="w-px h-8 bg-primary-foreground/30" />
      </div>
    </section>
  );
};

export default Hero;
