import operationsImage from "@/assets/operations.jpg";

const About = () => {
  return (
    <section id="about" className="section-padding bg-background">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div>
            <h2 className="text-section-title mb-6">
              Built on experience.<br />
              Driven by precision.
            </h2>
            
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                Incorporated in 1988, Zam Logistics brings 37 years of operational expertise in managing complex, time-sensitive logistics across multiple industries.
              </p>
              <p>
                Our strength lies in execution — combining calculation, agility, and vigilance to close operations efficiently and decisively.
              </p>
            </div>

            {/* Key Points */}
            <div className="mt-10 grid grid-cols-2 gap-6">
              <div className="border-l-2 border-accent pl-4 transition-all duration-300 hover:border-l-4 hover:pl-3">
                <span className="text-2xl font-bold text-foreground">37+</span>
                <p className="text-sm text-muted-foreground mt-1">Years of Operations</p>
              </div>
              <div className="border-l-2 border-accent pl-4 transition-all duration-300 hover:border-l-4 hover:pl-3">
                <span className="text-2xl font-bold text-foreground">4</span>
                <p className="text-sm text-muted-foreground mt-1">Operational Locations</p>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative group overflow-hidden">
            <img
              src={operationsImage}
              alt="Logistics operations and coordination"
              className="w-full h-[400px] lg:h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-charcoal/20 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
