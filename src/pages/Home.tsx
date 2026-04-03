import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useCart } from "@/contexts/CartContext";
import { 
  PenTool, BookOpen, Briefcase, Palette, ChevronRight, Zap
} from "lucide-react";

// Image imports
import highlightersImage from "@/assets/products/highlighters.jpg";
import ballpointPensImage from "@/assets/products/ballpoint-pens.jpg";
import notebooksImage from "@/assets/products/notebooks.jpg";
import stickyNotesImage from "@/assets/products/sticky-notes.jpg";
import staplerImage from "@/assets/products/stapler.jpg";
import calculatorImage from "@/assets/products/calculator.jpg";
import premiumStationery from "@/assets/premium-stationery.jpg";
import printingImage from "@/assets/printing-services.jpg";

const Home = () => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          toast.success(`Live Location active: Lat ${position.coords.latitude.toFixed(2)}, Lng ${position.coords.longitude.toFixed(2)}`, {
            duration: 3000
          });
        },
        (error) => {
          console.error("Error getting location:", error);
        }
      );
    }
  }, []);

  const categories = [
    { icon: PenTool, title: "Pens", color: "bg-blue-100 text-blue-600", href: "/shop?category=pens" },
    { icon: BookOpen, title: "Notebooks", color: "bg-orange-100 text-orange-600", href: "/shop?category=notebooks" },
    { icon: Briefcase, title: "Office", color: "bg-green-100 text-green-600", href: "/shop?category=office" },
    { icon: Palette, title: "Art", color: "bg-purple-100 text-purple-600", href: "/shop?category=art" },
  ];

  const trendingProducts = [
    { id: "highlighters", name: "Highlighter Set", price: 149, image: highlightersImage, category: "pens", description: "6-piece colorful set" },
    { id: "ballpoint-pens", name: "Ballpoint Pens", price: 199, image: ballpointPensImage, category: "pens", description: "Smooth ink flow" },
    { id: "notebook-custom", name: "Premium Notebook", price: 50, image: notebooksImage, category: "notebooks", description: "High quality ruled pages" },
    { id: "sticky-notes", name: "Sticky Notes", price: 99, image: stickyNotesImage, category: "office", description: "Bright colorful reminders" },
    { id: "stapler", name: "Office Stapler", price: 299, image: staplerImage, category: "office", description: "Heavy-duty binding" },
    { id: "calculator", name: "Digital Calculator", price: 399, image: calculatorImage, category: "office", description: "Large display" },
  ];

  const handleAddToCart = (e: React.MouseEvent, product: any) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
      description: product.description,
    });
    toast.success(`${product.name} added to cart!`);
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      {/* Promotional Banners (Scrollable) */}
      <div className="pt-4 px-4">
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 hide-scrollbar">
          <div className="min-w-[85vw] md:min-w-[400px] flex-shrink-0 snap-center relative rounded-2xl overflow-hidden h-48 shadow-sm cursor-pointer" onClick={() => navigate('/shop')}>
            <img src={premiumStationery} alt="Promo 1" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent flex flex-col justify-center p-6">
              <span className="text-yellow-400 font-bold text-sm bg-black/40 w-max px-2 py-1 rounded flex items-center mb-2"><Zap className="h-3 w-3 mr-1 fill-current" /> FASTEST DELIVERY</span>
              <h2 className="text-white text-2xl font-bold mb-1">Office Essentials</h2>
              <p className="text-white/90 text-sm">Up to 40% OFF</p>
            </div>
          </div>
          <div className="min-w-[85vw] md:min-w-[400px] flex-shrink-0 snap-center relative rounded-2xl overflow-hidden h-48 shadow-sm cursor-pointer" onClick={() => navigate('/printing')}>
            <img src={printingImage} alt="Promo 2" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-transparent flex flex-col justify-center p-6">
              <h2 className="text-white text-2xl font-bold mb-1">Instant Printing</h2>
              <p className="text-white/90 text-sm mb-3">Upload docs & print instantly</p>
              <Button size="sm" variant="secondary" className="w-max rounded-full text-xs font-bold">Start Printing</Button>
            </div>
          </div>
        </div>
      </div>

      {/* Category Bubbles */}
      <div className="px-4 py-2">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-lg text-slate-800">Explore Categories</h3>
        </div>
        <div className="grid grid-cols-4 gap-4 text-center">
          {categories.map((cat, idx) => (
            <Link to={cat.href} key={idx} className="flex flex-col items-center group">
              <div className={`w-16 h-16 md:w-20 md:h-20 rounded-full ${cat.color} flex items-center justify-center shadow-sm mb-2 group-hover:shadow-md transition-shadow group-hover:scale-105 duration-200`}>
                <cat.icon className="h-7 w-7 md:h-8 md:w-8" />
              </div>
              <span className="text-xs md:text-sm font-medium text-slate-700">{cat.title}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Trending / Quick Add Grid */}
      <div className="px-4 pt-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-lg text-slate-800">Trending Near You</h3>
          <Link to="/shop" className="text-primary text-sm font-semibold flex items-center hover:underline">
            See All <ChevronRight className="h-4 w-4 ml-0.5" />
          </Link>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3 md:gap-4">
          {trendingProducts.map((product) => (
            <Card key={product.id} className="overflow-hidden border-0 shadow-sm hover:shadow-md transition-shadow group cursor-pointer" onClick={() => navigate('/shop')}>
              <CardContent className="p-0 flex flex-col h-full">
                <div className="relative h-32 md:h-40 bg-zinc-100 flex-shrink-0">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  <div className="absolute top-2 left-2 bg-white/90 backdrop-blur text-[10px] font-bold px-1.5 py-0.5 rounded text-primary flex items-center shadow-sm">
                    <Zap className="h-3 w-3 mr-0.5 fill-current text-yellow-500" /> 15 MINS
                  </div>
                </div>
                <div className="p-3 flex flex-col flex-1">
                  <h4 className="font-semibold text-xs md:text-sm line-clamp-1 mb-1 text-slate-800">{product.name}</h4>
                  <p className="text-[10px] md:text-xs text-muted-foreground line-clamp-1 mb-3">{product.description}</p>
                  <div className="flex items-center justify-between mt-auto">
                    <span className="font-bold text-sm text-slate-900">₹{product.price}</span>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="h-7 px-2 text-primary border-primary/30 hover:bg-primary/10 rounded-md text-xs font-semibold"
                      onClick={(e) => handleAddToCart(e, product)}
                    >
                      ADD
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
      
      {/* Spacer for bottom nav if needed later */}
      <div className="h-8"></div>
    </div>
  );
};

export default Home;