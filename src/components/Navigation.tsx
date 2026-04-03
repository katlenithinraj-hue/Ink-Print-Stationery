import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { ShoppingCart, User, Menu, X, MapPin, Zap, Search } from "lucide-react";
import { useState, useEffect } from "react";
import { useCart } from "@/contexts/CartContext";
import logo from "@/assets/logo.png";

const Navigation = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [deliveryArea, setDeliveryArea] = useState("Locating...");
  const { getTotalItems } = useCart();
  
  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords;
            const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
            const data = await response.json();
            
            const area = data.address?.suburb || data.address?.neighbourhood || data.address?.city_district || data.address?.city || data.address?.town || "Current Location";
            setDeliveryArea(area);
          } catch (error) {
            console.error("Error fetching location name:", error);
            setDeliveryArea("Current Location");
          }
        },
        (error) => {
          console.error("Error getting location:", error);
          setDeliveryArea("Select Location");
        }
      );
    } else {
      setDeliveryArea("Location Unavailable");
    }
  }, []);

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/shop", label: "Shop" },
    { path: "/printing", label: "Printing Services" },
    { path: "/about", label: "About" },
    { path: "/contact", label: "Contact" },
  ];

  const isActivePath = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="bg-card border-b border-border sticky top-0 z-50 backdrop-blur-sm bg-card/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo & Location */}
          <div className="flex items-center space-x-6">
            <Link to="/" className="flex items-center space-x-3">
              <img 
                src={logo} 
                alt="Ink & Print Logo" 
                className="w-10 h-10 object-contain"
              />
              <span className="text-2xl font-bold bg-gradient-to-r from-stationery-blue to-stationery-purple bg-clip-text text-transparent hidden lg:block">
                Ink & Print
              </span>
            </Link>

            <div className="hidden sm:flex flex-col border-l pl-6 border-border">
              <div className="flex items-center text-sm font-bold hover:text-primary cursor-pointer transition-colors max-w-[250px]">
                <MapPin className="h-4 w-4 mr-1 flex-shrink-0 text-primary" />
                <span className="truncate">Delivering to: {deliveryArea}</span>
              </div>
              <div className="flex items-center text-xs text-muted-foreground font-medium mt-0.5">
                <Zap className="h-3 w-3 mr-1 text-yellow-500 fill-yellow-500" />
                Delivery in 15 mins
              </div>
            </div>
          </div>

          {/* Desktop Search Bar (BigBasket Style) */}
          <div className="hidden md:flex flex-1 max-w-2xl mx-8 items-center">
             <div className="relative w-full">
               <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
               <Input 
                 placeholder="Search for stationery, printing, and office supplies..." 
                 className="w-full pl-10 bg-accent/50 border-transparent focus-visible:ring-primary focus-visible:bg-background transition-colors shadow-sm"
               />
             </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  isActivePath(item.path)
                    ? "text-primary border-b-2 border-primary"
                    : "text-muted-foreground"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            <Link to="/cart">
              <Button variant="ghost" size="sm" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {getTotalItems() > 0 && (
                  <Badge variant="destructive" className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center text-xs">
                    {getTotalItems()}
                  </Badge>
                )}
              </Button>
            </Link>
            
            <Link to="/login">
              <Button variant="ghost" size="sm">
                <User className="h-5 w-5" />
                <span className="hidden sm:inline ml-2">Login</span>
              </Button>
            </Link>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden ml-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Search Bar & Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-border space-y-4">
            <div className="px-2 relative">
               <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
               <Input 
                 placeholder="Search for items..." 
                 className="w-full pl-10 bg-accent/50 border-transparent"
               />
            </div>
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                    isActivePath(item.path)
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-primary hover:bg-accent"
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;