import { MapPin } from "lucide-react";

const locations = [
  { name: "Visakhapatnam", region: "Andhra Pradesh" },
  { name: "Bangalore", region: "Karnataka" },
  { name: "Kadapa", region: "Andhra Pradesh" },
  { name: "Yadgir", region: "Karnataka" },
];

const Locations = () => {
  return (
    <section id="locations" className="section-padding bg-background">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div>
            <h2 className="text-section-title mb-6">
              Operational presence across key regions
            </h2>
            <p className="text-section-subtitle mb-10">
              Strategically positioned to serve major industrial and port hubs in South India.
            </p>

            {/* Location List */}
            <div className="grid grid-cols-2 gap-6">
              {locations.map((location, index) => (
                <div 
                  key={location.name} 
                  className="flex items-start gap-3 transition-all duration-300 hover:translate-x-2"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="mt-1">
                    <MapPin size={18} className="text-accent transition-transform duration-300 hover:scale-125" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{location.name}</p>
                    <p className="text-sm text-muted-foreground">{location.region}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* India Map Image */}
          <div className="relative group overflow-hidden rounded-lg">
            <img 
              src="/assets/india-map.png" 
              alt="Zam Logistics operational locations across South India" 
              className="w-full h-auto rounded-lg shadow-lg transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Locations;
