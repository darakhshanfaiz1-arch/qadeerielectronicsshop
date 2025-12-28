import { MapPin, Navigation, Building2, Landmark } from 'lucide-react';
import { Button } from '@/components/ui/button';
const LocationSection = () => {
  const googleMapsUrl = 'https://www.google.com/maps/search/?api=1&query=Main+Malir+Tanki+Road+Karachi';
  return <section id="location" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block text-primary font-semibold mb-3">
            Find Us
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Visit Our Store
          </h2>
          <p className="text-muted-foreground text-lg">
            Conveniently located on Main Malir Tanki Road. Easy to find and plenty of parking.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          <div className="bg-card border border-border p-8">
            <div className="flex items-start gap-4 mb-8">
              <div className="w-14 h-14 bg-primary flex items-center justify-center flex-shrink-0">
                <MapPin className="w-7 h-7 text-primary-foreground" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground mb-2">Our Address</h3>
                <p className="text-lg text-foreground">Qadeeri Electronics,Main Malir Tanki Road</p>
                <p className="text-muted-foreground">Karachi, Pakistan</p>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <h4 className="font-semibold text-foreground flex items-center gap-2">
                <Landmark className="w-5 h-5 text-secondary" />
                Nearby Landmarks
              </h4>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-4 bg-muted/50 border border-border">
                  <Building2 className="w-5 h-5 text-primary" />
                  <div>
                    <p className="font-medium text-foreground">Hafiz Sweets</p>
                    <p className="text-sm text-muted-foreground">Very close by</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-muted/50 border border-border">
                  <Building2 className="w-5 h-5 text-primary" />
                  <div>
                    <p className="font-medium text-foreground">Soneri Bank</p>
                    <p className="text-sm text-muted-foreground">Malir Branch</p>
                  </div>
                </div>
              </div>
            </div>

            <Button asChild size="lg" className="w-full gap-2">
              <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer">
                <Navigation className="w-5 h-5" />
                Get Directions on Google Maps
              </a>
            </Button>
          </div>

          <div className="bg-foreground text-background p-8 flex flex-col justify-center">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-16 h-16 border-[#251604] opacity-5 rounded-none shadow-none border-none border-0" />
              <h3 className="text-2xl md:text-3xl font-bold mb-6">
                Easy to Find, Hard to Forget
              </h3>
              <p className="text-background/80 mb-6 text-lg leading-relaxed">
                Located on the main road, our shop is easily accessible from all parts of 
                Malir. Look for our signboard near Hafiz Sweets and Soneri Bank.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-secondary" />
                  <span>Main road location with easy parking</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-accent" />
                  <span>Well-known landmarks nearby</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-primary" />
                  <span>Accessible from all parts of Karachi</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default LocationSection;