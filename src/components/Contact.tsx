import { useState } from "react";
import { Mail, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast({
      title: "Enquiry Submitted",
      description: "Our team will get in touch with you shortly.",
    });

    setFormData({
      name: "",
      company: "",
      email: "",
      phone: "",
      message: "",
    });
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="section-padding bg-charcoal text-primary-foreground">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Content */}
          <div>
            <h2 className="text-3xl lg:text-4xl font-semibold tracking-tight mb-6 text-white">
              Let's move logistics forward
            </h2>
            <p className="text-lg text-primary-foreground/70 mb-8">
              Looking for a dependable logistics partner? Share your requirements and our team will get in touch.
            </p>

            {/* Contact Info */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 flex items-center justify-center bg-primary-foreground/10">
                  <Mail size={18} className="text-accent" />
                </div>
                <div>
                  <p className="text-sm text-primary-foreground/50">Email</p>
                  <a
                    href="mailto:zam@zam.co.in"
                    className="text-primary-foreground hover:text-accent transition-colors"
                  >
                    zam@zam.co.in
                  </a>
                </div>
              </div>
            </div>

            {/* Locations */}
            <div className="mt-10 pt-8 border-t border-primary-foreground/20">
              <p className="text-sm text-primary-foreground/50 mb-3">Operational Locations</p>
              <p className="text-primary-foreground/80">
                Visakhapatnam · Bangalore · Kadapa · Yadgir
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="bg-primary-foreground/5 border border-primary-foreground/10 p-8">
            <h3 className="text-xl font-semibold mb-6">Submit Enquiry</h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="text-sm text-primary-foreground/70 mb-2 block">
                    Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="form-input bg-primary-foreground/5 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="text-sm text-primary-foreground/70 mb-2 block">
                    Company
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="form-input bg-primary-foreground/5 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40"
                    placeholder="Company name"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="text-sm text-primary-foreground/70 mb-2 block">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="form-input bg-primary-foreground/5 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40"
                    placeholder="you@company.com"
                  />
                </div>
                <div>
                  <label className="text-sm text-primary-foreground/70 mb-2 block">
                    Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="form-input bg-primary-foreground/5 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm text-primary-foreground/70 mb-2 block">
                  Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="form-input bg-primary-foreground/5 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40 resize-none"
                  placeholder="Describe your logistics requirements..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 disabled:opacity-70 bg-white text-charcoal font-semibold py-3 px-6 hover:bg-gray-100 hover:shadow-md transition-all duration-300"
              >
                {isSubmitting ? (
                  "Submitting..."
                ) : (
                  <>
                    Submit Enquiry
                    <Send size={18} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
