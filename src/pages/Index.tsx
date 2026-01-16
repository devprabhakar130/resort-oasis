import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { 
  Hotel, 
  Star, 
  Waves, 
  Utensils, 
  SpadeIcon as Spa, 
  Palmtree,
  ArrowRight,
  MapPin,
  Phone,
  Mail
} from 'lucide-react';

const Index: React.FC = () => {
  const features = [
    {
      icon: Waves,
      title: 'Private Beach',
      description: 'Crystal clear waters and pristine white sand beaches exclusively for our guests.',
    },
    {
      icon: Utensils,
      title: 'Fine Dining',
      description: 'World-class cuisine prepared by award-winning chefs from around the globe.',
    },
    {
      icon: Spa,
      title: 'Luxury Spa',
      description: 'Rejuvenate your body and soul with our signature wellness treatments.',
    },
    {
      icon: Palmtree,
      title: 'Tropical Gardens',
      description: 'Beautifully landscaped gardens featuring exotic tropical flora.',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent">
        <div className="container mx-auto px-4 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl luxury-gradient flex items-center justify-center shadow-luxury">
                <Hotel className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="font-serif text-xl font-semibold text-white">Azure Shores</h1>
                <p className="text-[10px] uppercase tracking-widest text-white/70">Luxury Resort</p>
              </div>
            </Link>
            <div className="flex items-center gap-3">
              <Link to="/login">
                <Button variant="ghost" className="text-white hover:bg-white/10">
                  Sign In
                </Button>
              </Link>
              <Link to="/register">
                <Button variant="gold">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=1920&q=80"
            alt="Luxury Resort"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        </div>
        
        <div className="relative container mx-auto px-4 lg:px-8 max-w-7xl">
          <div className="max-w-2xl animate-slide-up">
            <div className="flex items-center gap-2 mb-6">
              <div className="flex">
                {[1,2,3,4,5].map((i) => (
                  <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                ))}
              </div>
              <span className="text-gold font-medium ml-2">5-Star Luxury Resort</span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl xl:text-7xl font-serif font-bold text-white mb-6 leading-tight">
              Experience Paradise<br />
              <span className="text-gradient-gold">Like Never Before</span>
            </h1>
            
            <p className="text-lg lg:text-xl text-white/80 mb-8 max-w-xl">
              Discover unparalleled luxury at Azure Shores. Where azure waters meet golden sands, 
              and every moment becomes a treasured memory.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/register">
                <Button variant="gold" size="xl" className="group">
                  Book Your Stay
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/login">
                <Button variant="outline" size="xl" className="border-white text-white hover:bg-white hover:text-foreground">
                  Explore Rooms
                </Button>
              </Link>
            </div>

            <div className="flex items-center gap-6 mt-12 pt-8 border-t border-white/20">
              <div>
                <p className="text-3xl font-serif font-bold text-white">150+</p>
                <p className="text-sm text-white/70">Luxury Rooms</p>
              </div>
              <div className="w-px h-12 bg-white/20" />
              <div>
                <p className="text-3xl font-serif font-bold text-white">4.9</p>
                <p className="text-sm text-white/70">Guest Rating</p>
              </div>
              <div className="w-px h-12 bg-white/20" />
              <div>
                <p className="text-3xl font-serif font-bold text-white">15K+</p>
                <p className="text-sm text-white/70">Happy Guests</p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-8 h-12 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
            <div className="w-1 h-3 rounded-full bg-white/70" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
          <div className="text-center mb-16">
            <span className="text-primary font-medium uppercase tracking-wider text-sm">Our Amenities</span>
            <h2 className="text-3xl lg:text-5xl font-serif font-bold text-foreground mt-4 mb-6">
              World-Class Experiences
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Indulge in our premium amenities designed to provide you with the ultimate luxury experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div 
                key={feature.title}
                className="group bg-card rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-2 border border-border animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary transition-colors">
                  <feature.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <h3 className="text-xl font-serif font-semibold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=1600&q=80"
            alt="Resort Pool"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 to-emerald-dark/90" />
        </div>
        
        <div className="relative container mx-auto px-4 lg:px-8 max-w-7xl">
          <div className="max-w-2xl mx-auto text-center text-white">
            <h2 className="text-3xl lg:text-5xl font-serif font-bold mb-6">
              Ready for Your Dream Vacation?
            </h2>
            <p className="text-lg text-white/80 mb-8">
              Join thousands of satisfied guests who have experienced the magic of Azure Shores. 
              Book now and receive exclusive offers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register">
                <Button variant="gold" size="xl" className="group">
                  Start Planning
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-16">
        <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl gold-gradient flex items-center justify-center">
                  <Hotel className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold">Azure Shores</h3>
                  <p className="text-xs uppercase tracking-widest text-background/60">Luxury Resort</p>
                </div>
              </div>
              <p className="text-background/70 text-sm">
                Where luxury meets tranquility. Experience the finest hospitality in the heart of paradise.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-background/70">
                <li><Link to="/login" className="hover:text-gold transition-colors">Guest Login</Link></li>
                <li><Link to="/register" className="hover:text-gold transition-colors">Register</Link></li>
                <li><a href="#" className="hover:text-gold transition-colors">Our Rooms</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">Amenities</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Contact Us</h4>
              <ul className="space-y-3 text-sm text-background/70">
                <li className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gold" />
                  Paradise Island, Maldives
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-gold" />
                  +960 123 4567
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-gold" />
                  info@azureshores.com
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Newsletter</h4>
              <p className="text-sm text-background/70 mb-4">Subscribe for exclusive offers and updates.</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-2 rounded-lg bg-background/10 border border-background/20 text-sm placeholder:text-background/50 focus:outline-none focus:border-gold"
                />
                <Button variant="gold" size="sm">Join</Button>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-background/10 text-center text-sm text-background/50">
            <p>© 2024 Azure Shores Resort. All rights reserved. • Demo Application</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
