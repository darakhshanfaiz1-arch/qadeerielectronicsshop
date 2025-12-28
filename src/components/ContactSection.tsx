import { Phone, MessageCircle, Clock } from "lucide-react";

const ContactSection = () => {
  const callNumberDisplay = "0315-9210046";
  const callNumberTel = "+923159210046";

  const whatsappNumberDisplay = "0345-2733796";
  const whatsappNumberWa = "+923452733796";

  const whatsappLink = `https://wa.me/${whatsappNumberWa.replace("+", "")}`;

  return (
    <section id="contact" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block text-primary font-semibold mb-3">
              Contact Us
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Get in Touch
            </h2>
            <p className="text-muted-foreground text-lg">
              Have questions? Want to check availability? We're here to help!
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <a
              href={`tel:${callNumberTel}`}
              className="group p-6 bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
            >
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-primary-foreground/20 flex items-center justify-center">
                  <Phone className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-bold text-xl mb-1">Call Us</h3>
                  <p className="text-primary-foreground/90 text-lg">{callNumberDisplay}</p>
                  <p className="text-primary-foreground/70 text-sm">Check Number After Tap</p>
                </div>
              </div>
            </a>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 bg-accent text-accent-foreground hover:opacity-90 transition-opacity"
            >
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-accent-foreground/20 flex items-center justify-center">
                  <MessageCircle className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-bold text-xl mb-1">WhatsApp</h3>
                  <p className="text-accent-foreground/90 text-lg">{whatsappNumberDisplay}</p>
                  <p className="text-accent-foreground/70 text-sm">Message us anytime</p>
                </div>
              </div>
            </a>
          </div>

          <div className="bg-muted/50 border border-border p-8">
            <div className="flex items-center gap-3 mb-6">
              <Clock className="w-6 h-6 text-primary" />
              <h3 className="text-xl font-bold text-foreground">Visiting Hours</h3>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-4 bg-card border border-border">
                <p className="font-semibold text-foreground mb-1">Monday - Sunday</p>
                <p className="text-muted-foreground">10:00 AM - 10:00 PM</p>
              </div>
              <div className="p-4 bg-card border border-border">
                <p className="font-semibold text-foreground mb-1">​Friday </p>
                <p className="text-muted-foreground">Shop Is Closed On Friday</p>
              </div>
            </div>
            <p className="text-muted-foreground mt-4 text-sm">
              * Hours may vary during holidays. Call ahead to confirm.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
export default ContactSection;