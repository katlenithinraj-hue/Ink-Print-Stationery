import React, { useState, useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Star, Search, ShoppingCart, Plus, Minus } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

// Import product images
import highlightersImage from "@/assets/products/highlighters.jpg";
import ballpointPensImage from "@/assets/products/ballpoint-pens.jpg";
import erasersImage from "@/assets/products/erasers.jpg";
import notebooksImage from "@/assets/products/notebooks.jpg";
import stickyNotesImage from "@/assets/products/sticky-notes.jpg";
import staplerImage from "@/assets/products/stapler.jpg";
import calculatorImage from "@/assets/products/calculator.jpg";
import paperClipsImage from "@/assets/products/paper-clips.jpg";
import sharpenersImage from "@/assets/products/sharpeners.jpg";
import correctionFluidImage from "@/assets/products/correction-fluid.jpg";
import coloredPapersImage from "@/assets/products/colored-papers.jpg";
import scissorsImage from "@/assets/products/scissors.jpg";
import celloTapeImage from "@/assets/products/cello-tape.jpg";
import glueImage from "@/assets/products/glue.jpg";
import holePunchImage from "@/assets/products/hole-punch.jpg";
import markersImage from "@/assets/products/markers.jpg";
import deskAccessoriesImage from "@/assets/products/desk-accessories.jpg";
import rulersImage from "@/assets/products/rulers.jpg";
import coloredPencilsImage from "@/assets/products/colored-pencils.jpg";
import examPadImage from "@/assets/products/exam-pad.jpg";
import ropeFilesImage from "@/assets/products/rope-files.jpg";

// Notebook options
const notebookOptions = [
  { pages: 100, price: 10 },
  { pages: 200, price: 20 },
  { pages: 300, price: 30 },
  { pages: 400, price: 40 },
  { pages: 500, price: 50 },
];

interface NotebookCustomizerProps {
  product: any;
  onAddToCart: (price: number, options: { pages: number; spiralBinding: boolean }) => void;
}

const NotebookCustomizer: React.FC<NotebookCustomizerProps> = ({ product, onAddToCart }) => {
  const [selectedPages, setSelectedPages] = useState<number>(100);
  const [spiralBinding, setSpiralBinding] = useState(false);

  const selectedOption = notebookOptions.find(opt => opt.pages === selectedPages);
  const totalPrice = (selectedOption?.price || 0) + (spiralBinding ? 15 : 0);

  const handleAddToCart = () => {
    onAddToCart(totalPrice, { pages: selectedPages, spiralBinding });
  };

  return (
    <div className="space-y-4 p-4 border rounded-lg bg-card">
      <h4 className="font-semibold">Customize Your Notebook</h4>
      
      <div className="space-y-3">
        <div>
          <Label className="text-sm font-medium">Number of Pages</Label>
          <RadioGroup value={selectedPages.toString()} onValueChange={(value) => setSelectedPages(Number(value))}>
            <div className="grid grid-cols-1 gap-2 mt-2">
              {notebookOptions.map((option) => (
                <div key={option.pages} className="flex items-center space-x-2">
                  <RadioGroupItem value={option.pages.toString()} id={`pages-${option.pages}`} />
                  <Label htmlFor={`pages-${option.pages}`} className="flex-1 cursor-pointer">
                    {option.pages} pages - ₹{option.price}
                  </Label>
                </div>
              ))}
            </div>
          </RadioGroup>
        </div>

        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            id="spiral-binding"
            checked={spiralBinding}
            onChange={(e) => setSpiralBinding(e.target.checked)}
            className="rounded"
          />
          <Label htmlFor="spiral-binding" className="cursor-pointer">
            Spiral Binding (+₹15)
          </Label>
        </div>

        <div className="pt-2 border-t">
          <div className="flex items-center justify-between mb-3">
            <span className="font-medium">Total Price:</span>
            <span className="text-xl font-bold text-primary">₹{totalPrice}</span>
          </div>
          <Button onClick={handleAddToCart} className="w-full">
            <ShoppingCart className="h-4 w-4 mr-2" />
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
};

const Shop = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("name");
  const { addToCart, getTotalItems } = useCart();
  const navigate = useNavigate();

  // Check if user is logged in
  React.useEffect(() => {
    const userData = localStorage.getItem("userData");
    if (!userData) {
      toast.error("Please login to access the shop");
      navigate("/login", { replace: true });
      return;
    }
    
    try {
      const parsedData = JSON.parse(userData);
      if (!parsedData.mobileNumber) {
        localStorage.removeItem("userData");
        toast.error("Invalid session. Please login again");
        navigate("/login", { replace: true });
      }
    } catch (error) {
      localStorage.removeItem("userData");
      toast.error("Session expired. Please login again");
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  // Product data with realistic stationery items (Indian Rupees)
  const products = [
    {
      id: "notebook-custom",
      name: "Custom Notebook",
      description: "Customizable notebook with page count and binding options",
      price: 10, // Starting price
      category: "notebooks",
      image: notebooksImage,
      rating: 4.9,
      inStock: true,
      isCustomizable: true
    },
    {
      id: "highlighters",
      name: "Highlighter Set",
      description: "6-piece colorful highlighter set for marking and studying",
      price: 149,
      category: "pens",
      image: highlightersImage,
      rating: 4.7,
      inStock: true
    },
    {
      id: "ballpoint-pens",
      name: "Ballpoint Pens",
      description: "Premium ballpoint pens with smooth ink flow",
      price: 199,
      category: "pens",
      image: ballpointPensImage,
      rating: 4.8,
      inStock: true
    },
    {
      id: "erasers",
      name: "Erasers Pack",
      description: "Soft pink and white erasers for clean corrections",
      price: 49,
      category: "office",
      image: erasersImage,
      rating: 4.5,
      inStock: true
    },
    {
      id: "sticky-notes",
      name: "Sticky Notes Pack",
      description: "Colorful post-it notes for reminders and organization",
      price: 99,
      category: "office",
      image: stickyNotesImage,
      rating: 4.6,
      inStock: true
    },
    {
      id: "stapler",
      name: "Office Stapler",
      description: "Heavy-duty stapler for all your binding needs",
      price: 299,
      category: "office",
      image: staplerImage,
      rating: 4.8,
      inStock: true
    },
    {
      id: "calculator",
      name: "Digital Calculator",
      description: "Professional calculator with large display",
      price: 399,
      category: "office",
      image: calculatorImage,
      rating: 4.7,
      inStock: true
    },
    {
      id: "paper-clips",
      name: "Paper Clips",
      description: "Box of 100 silver paper clips for document organization",
      price: 69,
      category: "office",
      image: paperClipsImage,
      rating: 4.4,
      inStock: true
    },
    {
      id: "sharpeners",
      name: "Pencil Sharpeners",
      description: "Manual and electric sharpeners for perfect pencil points",
      price: 149,
      category: "office",
      image: sharpenersImage,
      rating: 4.5,
      inStock: true
    },
    {
      id: "correction-fluid",
      name: "Correction Fluid",
      description: "White correction fluid for covering mistakes",
      price: 79,
      category: "office",
      image: correctionFluidImage,
      rating: 4.3,
      inStock: true
    },
    {
      id: "colored-papers",
      name: "Colored Papers",
      description: "A4 colored paper pack in various vibrant colors",
      price: 179,
      category: "art",
      image: coloredPapersImage,
      rating: 4.6,
      inStock: true
    },
    {
      id: "scissors",
      name: "Office Scissors",
      description: "Sharp stainless steel scissors with ergonomic handle",
      price: 229,
      category: "office",
      image: scissorsImage,
      rating: 4.8,
      inStock: true
    },
    {
      id: "cello-tape",
      name: "Cello Tape",
      description: "Transparent tape with dispenser for everyday use",
      price: 119,
      category: "office",
      image: celloTapeImage,
      rating: 4.5,
      inStock: true
    },
    {
      id: "glue",
      name: "Glue Set",
      description: "Glue stick and liquid glue for all adhesive needs",
      price: 129,
      category: "office",
      image: glueImage,
      rating: 4.4,
      inStock: true
    },
    {
      id: "hole-punch",
      name: "Hole Punch",
      description: "2-hole paper punch for organizing documents",
      price: 259,
      category: "office",
      image: holePunchImage,
      rating: 4.7,
      inStock: true
    },
    {
      id: "markers",
      name: "Color Markers",
      description: "Set of permanent markers in multiple colors",
      price: 329,
      category: "art",
      image: markersImage,
      rating: 4.8,
      inStock: true
    },
    {
      id: "colored-pencils",
      name: "Colored Pencils",
      description: "24-piece colored pencil set in wooden box",
      price: 359,
      category: "art",
      image: coloredPencilsImage,
      rating: 4.9,
      inStock: true
    },
    {
      id: "rulers",
      name: "Rulers & Scales",
      description: "30cm ruler and triangular scale set",
      price: 99,
      category: "office",
      image: rulersImage,
      rating: 4.5,
      inStock: true
    },
    {
      id: "exam-pad",
      name: "Exam Pad",
      description: "A4 lined examination pad for students",
      price: 69,
      category: "notebooks",
      image: examPadImage,
      rating: 4.6,
      inStock: true
    },
    {
      id: "rope-files",
      name: "Rope Files",
      description: "Document folder with string tie closure",
      price: 49,
      category: "office",
      image: ropeFilesImage,
      rating: 4.4,
      inStock: false
    },
    {
      id: "geometry-box",
      name: "Geometry Box Set",
      description: "Complete mathematical precision instrument box",
      price: 150,
      category: "office",
      image: rulersImage,
      rating: 4.6,
      inStock: true
    },
    {
      id: "sketch-pens",
      name: "Sketch Pens (Pack of 12)",
      description: "Vibrant sketch pens for drawing and coloring",
      price: 120,
      category: "art",
      image: markersImage,
      rating: 4.5,
      inStock: true
    },
    {
      id: "scientific-calculator",
      name: "Scientific Calculator Pro",
      description: "Advanced scientific calculator for engineering and science students",
      price: 1200,
      category: "office",
      image: calculatorImage,
      rating: 4.9,
      inStock: true
    },
    {
      id: "premium-diary",
      name: "Executive Leather Diary",
      description: "Premium PU leather diary with high-quality ruled pages",
      price: 499,
      category: "notebooks",
      image: notebooksImage,
      rating: 4.8,
      inStock: true
    },
    {
      id: "binder-clips",
      name: "Binder Clips Box",
      description: "Assorted sizes binder clips for document organization",
      price: 85,
      category: "office",
      image: paperClipsImage,
      rating: 4.7,
      inStock: true
    }
  ];

  const categories = [
    { value: "all", label: "All Categories" },
    { value: "pens", label: "Pens & Pencils" },
    { value: "notebooks", label: "Notebooks & Journals" },
    { value: "office", label: "Office Supplies" },
    { value: "art", label: "Art Materials" }
  ];

  const sortOptions = [
    { value: "name", label: "Name A-Z" },
    { value: "price-low", label: "Price: Low to High" },
    { value: "price-high", label: "Price: High to Low" },
    { value: "rating", label: "Highest Rated" }
  ];

  // Filter and sort products
  const filteredProducts = products
    .filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.name.localeCompare(b.name);
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "rating":
          return b.rating - a.rating;
        default:
          return 0;
      }
    });

  const handleAddToCart = (product: any) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
      description: product.description,
    });
    toast.success(`${product.name} added to cart!`);
  };

  const handleCustomNotebookAdd = (price: number, options: { pages: number; spiralBinding: boolean }) => {
    const customId = `notebook-${options.pages}-${options.spiralBinding ? 'spiral' : 'normal'}`;
    const customName = `${options.pages} Pages Notebook${options.spiralBinding ? ' (Spiral Bound)' : ''}`;
    
    addToCart({
      id: customId,
      name: customName,
      price,
      image: notebooksImage,
      category: "notebooks",
      description: `Custom notebook with ${options.pages} pages${options.spiralBinding ? ' and spiral binding' : ''}`,
      options
    });
    toast.success(`${customName} added to cart!`);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header with Cart */}
      <div className="bg-gradient-to-r from-primary/20 via-accent/30 to-secondary/20 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-4">Stationery Shop</h1>
              <p className="text-lg text-muted-foreground">
                Discover premium stationery for all your creative and professional needs
              </p>
            </div>
            <Button 
              onClick={() => navigate("/cart")} 
              variant="outline" 
              size="lg"
              className="relative"
            >
              <ShoppingCart className="h-5 w-5 mr-2" />
              Cart
              {getTotalItems() > 0 && (
                <Badge 
                  variant="destructive" 
                  className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center text-xs"
                >
                  {getTotalItems()}
                </Badge>
              )}
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters and Search */}
        <div className="mb-8 space-y-4 md:space-y-0 md:flex md:items-center md:justify-between">
          <div className="flex flex-col sm:flex-row gap-4 flex-1">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Category Filter */}
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category.value} value={category.value}>
                    {category.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Sort */}
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {sortOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-muted-foreground">
            Showing {filteredProducts.length} of {products.length} products
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-0">
                <div className="relative">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  {!product.inStock && (
                    <Badge variant="secondary" className="absolute top-2 left-2">
                      Out of Stock
                    </Badge>
                  )}
                  <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center space-x-1">
                    <Star className="h-3 w-3 text-yellow-500 fill-current" />
                    <span className="text-xs font-medium">{product.rating}</span>
                  </div>
                </div>
                
                <div className="p-4 space-y-4">
                  <div>
                    <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
                      {product.description}
                    </p>
                  </div>

                  {product.isCustomizable ? (
                    <NotebookCustomizer 
                      product={product} 
                      onAddToCart={handleCustomNotebookAdd}
                    />
                  ) : (
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-primary">
                        ₹{product.price}
                      </span>
                      <Button 
                        size="sm" 
                        disabled={!product.inStock}
                        onClick={() => handleAddToCart(product)}
                        className="group-hover:scale-105 transition-transform"
                      >
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        Add to Cart
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <div className="text-muted-foreground mb-4">
              <Search className="h-12 w-12 mx-auto mb-4" />
              <p className="text-lg">No products found matching your criteria</p>
              <p className="text-sm">Try adjusting your search terms or filters</p>
            </div>
            <Button onClick={() => {
              setSearchTerm("");
              setSelectedCategory("all");
            }}>
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Shop;