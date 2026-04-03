import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sparkles, TrendingUp } from "lucide-react";
import premiumStationery from "@/assets/premium-stationery.jpg";

const HeroSection = () => {
  return (
    <section className="relative h-[700px] overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src={premiumStationery} 
          alt="Premium stationery collection" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-stationery-blue/60" />
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
        <div className="max-w-3xl text-white">
          <div className="flex items-center space-x-2 mb-4">
            <Sparkles className="h-6 w-6 text-stationery-orange" />
            <span className="text-lg font-medium bg-white/20 px-3 py-1 rounded-full backdrop-blur-sm">
              Premium Collection
            </span>
          </div>
          
          <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
            Ink & Print
          </h1>
          
          <div className="flex items-center space-x-2 mb-6">
            <TrendingUp className="h-5 w-5 text-stationery-green" />
            <p className="text-2xl md:text-3xl font-semibold">
              Premium Stationery & Professional Printing
            </p>
          </div>
          
          <p className="text-xl mb-8 text-white/90 max-w-2xl leading-relaxed">
            Discover our curated collection of high-quality stationery and professional printing services. 
            From elegant pens to custom prints, we bring your creative vision to life.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg" className="bg-gradient-to-r from-white to-white/95 text-primary hover:from-white/90 hover:to-white/85 font-semibold shadow-elegant border-0">
              <Link to="/shop">Shop Collection</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-2 border-white/40 text-white hover:bg-white/10 hover:border-white backdrop-blur-sm">
              <Link to="/printing">Print Services</Link>
            </Button>
          </div>
          
          <div className="mt-8 flex items-center space-x-6 text-sm text-white/80">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-stationery-green rounded-full"></div>
              <span>Free Shipping Over $150</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-stationery-orange rounded-full"></div>
              <span>24/7 Support</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-20 right-20 w-32 h-32 bg-stationery-orange/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-32 right-40 w-24 h-24 bg-stationery-purple/20 rounded-full blur-2xl"></div>
    </section>
  );
};

export default HeroSection;