const metrics = [
  {
    value: "~12,000",
    unit: "TEUs",
    label: "Containers handled monthly",
  },
  {
    value: "~20,000",
    unit: "MT",
    label: "Cement transported monthly",
  },
  {
    value: "~10,000",
    unit: "MT",
    label: "Sugarcane harvested monthly",
  },
];

const clients = [
  "Dalmia Cements",
  "Krishnapatnam Port",
  "Adani Ports & SEZ",
  "Navayuga",
  "Core Green Sugars & Fuels",
];

const Scale = () => {
  return (
    <section id="scale" className="section-padding bg-primary text-primary-foreground">
      <div className="section-container">
        {/* Header */}
        <div className="max-w-2xl mb-12 lg:mb-16">
          <h2 className="text-3xl lg:text-4xl font-semibold tracking-tight mb-4 text-white">
            Measured in volume.<br />
            Trusted by leaders.
          </h2>
          <p className="text-lg text-primary-foreground/70">
            Our operational metrics reflect consistent, high-volume execution.
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12 mb-16">
          {metrics.map((metric, index) => (
            <div 
              key={metric.label} 
              className="border-l-2 border-accent pl-6 transition-all duration-500 hover:border-l-4 hover:pl-5"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-baseline gap-2">
                <span className="text-4xl lg:text-5xl font-bold tracking-tight transition-all duration-300 hover:text-amber">
                  {metric.value}
                </span>
                <span className="text-lg font-medium text-primary-foreground/70">
                  {metric.unit}
                </span>
              </div>
              <p className="text-sm text-primary-foreground/60 mt-2 uppercase tracking-wider">
                {metric.label}
              </p>
            </div>
          ))}
        </div>

        {/* Clients */}
        <div className="pt-12 border-t border-primary-foreground/20">
          <p className="text-sm text-primary-foreground/50 uppercase tracking-wider mb-6">
            Trusted Partners
          </p>
          <div className="flex flex-wrap gap-x-8 gap-y-4">
            {clients.map((client) => (
              <span
                key={client}
                className="text-lg font-medium text-primary-foreground/80"
              >
                {client}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Scale;
