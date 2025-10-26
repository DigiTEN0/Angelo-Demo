import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Home as HomeIcon, Users, Award, TrendingUp } from "lucide-react";
import { PropertyCard } from "@/components/PropertyCard";
import { ContactForm } from "@/components/ContactForm";
import { useQuery } from "@tanstack/react-query";
import type { Property } from "@shared/schema";
import heroImage from "@assets/generated_images/Montreal_luxury_real_estate_hero_77d8b293.png";
import angeloHeadshot from "@assets/generated_images/Angelo_Randazzo_professional_headshot_92ad9969.png";

export default function Home() {
  const { data: properties, isLoading } = useQuery<Property[]>({
    queryKey: ["/api/properties"],
  });

  const featuredProperties = properties?.filter(p => p.status === 'active').slice(0, 3) || [];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Montreal Real Estate"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/50 to-black/40" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mb-6 tracking-tighter">
            Discover Your Dream Home in Montreal
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed max-w-2xl mx-auto">
            Expert guidance and personalized service for luxury real estate in Montreal's finest neighborhoods
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link href="/properties">
              <Button 
                size="lg" 
                className="text-base backdrop-blur-md bg-primary/90 hover:bg-primary border border-primary-border h-14 px-8"
                data-testid="button-view-properties"
              >
                View Available Properties
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button 
                variant="outline" 
                size="lg" 
                className="text-base backdrop-blur-md bg-white/10 hover:bg-white/20 border-white/30 text-white h-14 px-8"
                data-testid="button-schedule-consultation"
              >
                Schedule Consultation
              </Button>
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-white mb-1">15+</p>
              <p className="text-sm text-white/80 uppercase tracking-wider">Years Experience</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-white mb-1">500+</p>
              <p className="text-sm text-white/80 uppercase tracking-wider">Properties Sold</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-white mb-1">98%</p>
              <p className="text-sm text-white/80 uppercase tracking-wider">Client Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl md:text-5xl font-semibold mb-4">Featured Properties</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore our handpicked selection of luxury properties in Montreal's most desirable locations
            </p>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="h-96 animate-pulse bg-muted" />
              ))}
            </div>
          ) : featuredProperties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No properties available at the moment. Check back soon!</p>
            </div>
          )}

          <div className="text-center mt-12">
            <Link href="/properties">
              <Button size="lg" variant="outline" data-testid="button-view-all">
                View All Properties
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-[3/4] overflow-hidden rounded-md">
              <img
                src={angeloHeadshot}
                alt="Angelo Randazzo"
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <h2 className="font-serif text-4xl md:text-5xl font-semibold mb-6">
                Your Trusted Montreal Real Estate Expert
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                With over 15 years of experience in Montreal's real estate market, I provide personalized service and expert guidance to help you find your perfect property or sell your home for the best price.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                My deep knowledge of Montreal's neighborhoods, combined with a commitment to exceptional client service, ensures a smooth and successful real estate experience.
              </p>

              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Award className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold mb-1">Licensed Broker</p>
                    <p className="text-sm text-muted-foreground">Certified real estate professional</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold mb-1">Client-Focused</p>
                    <p className="text-sm text-muted-foreground">Your goals are my priority</p>
                  </div>
                </div>
              </div>

              <Link href="/about">
                <Button size="lg" data-testid="button-learn-more">
                  Learn More About Angelo
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-semibold mb-6">
            Ready to Find Your Perfect Property?
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Let's discuss your real estate goals and find the ideal solution for you.
          </p>
          <Link href="/contact">
            <Button 
              size="lg" 
              variant="outline" 
              className="backdrop-blur-md bg-white/10 hover:bg-white/20 border-white/30 text-white h-14 px-8"
              data-testid="button-get-started"
            >
              Get Started Today
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
