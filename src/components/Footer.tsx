const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal border-t border-primary-foreground/10">
      <div className="section-container py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <a href="#" className="flex items-center">
            <img 
              src="/assets/zam-logo.png" 
              alt="ZAM Engg. & Logistics Pvt Ltd" 
              className="h-16 lg:h-20 w-auto brightness-0 invert"
            />
          </a>

          {/* Copyright */}
          <p className="text-sm text-primary-foreground/50">
            © {currentYear} Zam Logistics. All rights reserved.
          </p>

          {/* Links */}
          <div className="flex items-center gap-6">
            <a
              href="#about"
              className="text-sm text-primary-foreground/50 hover:text-primary-foreground transition-colors"
            >
              About
            </a>
            <a
              href="#services"
              className="text-sm text-primary-foreground/50 hover:text-primary-foreground transition-colors"
            >
              Services
            </a>
            <a
              href="#contact"
              className="text-sm text-primary-foreground/50 hover:text-primary-foreground transition-colors"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
