import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Upload, FileText, Image, ShoppingCart, CheckCircle } from "lucide-react";
import printingImage from "@/assets/printing-services.jpg";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";

const PrintingServices = () => {
  const { addToCart } = useCart();
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [paperSize, setPaperSize] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [colorOption, setColorOption] = useState("");
  const [instructions, setInstructions] = useState("");

  const paperSizes = [
    { value: "a4", label: "A4 (210 × 297 mm)", price: 0.15 },
    { value: "a3", label: "A3 (297 × 420 mm)", price: 0.35 },
    { value: "letter", label: "Letter (8.5 × 11 in)", price: 0.12 },
    { value: "legal", label: "Legal (8.5 × 14 in)", price: 0.18 },
    { value: "11x17", label: "11 × 17 in", price: 0.45 }
  ];

  const colorOptions = [
    { value: "bw", label: "Black & White", multiplier: 1 },
    { value: "color", label: "Full Color", multiplier: 2.5 }
  ];

  const printingServices = [
    {
      title: "Document Printing",
      description: "Professional document printing with high-quality results",
      features: ["Multiple paper sizes", "Black & white or color", "Fast turnaround"],
      icon: FileText
    },
    {
      title: "Photo Printing",
      description: "High-resolution photo printing on premium paper",
      features: ["Photo paper", "Glossy or matte finish", "Various sizes"],
      icon: Image
    },
    {
      title: "Business Cards",
      description: "Professional business cards with custom design",
      features: ["Premium cardstock", "Custom design", "Quick delivery"],
      icon: CheckCircle
    }
  ];

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    setUploadedFiles(prev => [...prev, ...files]);
  };

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const calculatePrice = () => {
    const selectedPaperSize = paperSizes.find(size => size.value === paperSize);
    const selectedColorOption = colorOptions.find(option => option.value === colorOption);
    
    if (!selectedPaperSize || !selectedColorOption || !quantity) return 0;
    
    return (selectedPaperSize.price * selectedColorOption.multiplier * parseInt(quantity)).toFixed(2);
  };

  const handleAddPrintJobToCart = () => {
    const priceStr = calculatePrice();
    if (!priceStr) return;
    const price = parseFloat(priceStr.toString());

    addToCart({
      id: `print-${Date.now()}`,
      name: `Document Print Job (${uploadedFiles.length} file${uploadedFiles.length > 1 ? 's' : ''})`,
      price: price,
      image: printingImage,
      category: "printing",
      description: `Paper: ${paperSize}, Color: ${colorOption}, Qty: ${quantity}`,
      options: {
        pages: parseInt(quantity)
      }
    });

    toast.success("Print job added to cart!");
    
    setUploadedFiles([]);
    setPaperSize("");
    setQuantity("1");
    setColorOption("");
    setInstructions("");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-stationery-blue to-stationery-purple text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Professional Printing Services
              </h1>
              <p className="text-xl mb-6 text-white/90">
                High-quality printing solutions for all your personal and business needs. 
                Fast turnaround, competitive prices, and exceptional results.
              </p>
              <div className="flex flex-wrap gap-4">
                <Badge className="bg-white/20 text-white">Same Day Service</Badge>
                <Badge className="bg-white/20 text-white">Premium Quality</Badge>
                <Badge className="bg-white/20 text-white">Competitive Pricing</Badge>
              </div>
            </div>
            <div>
              <img 
                src={printingImage} 
                alt="Professional printing services" 
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Services Overview */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-8 text-center">Our Printing Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {printingServices.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                      <IconComponent className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{service.description}</p>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Upload and Order Form */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* File Upload */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Upload className="h-5 w-5 mr-2" />
                Upload Files
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label htmlFor="file-upload" className="block text-sm font-medium mb-2">
                  Upload your files (PDF, JPG, PNG, DOCX)
                </Label>
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors">
                  <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground mb-4">
                    Drag and drop files here, or click to browse
                  </p>
                  <Input
                    id="file-upload"
                    type="file"
                    multiple
                    accept=".pdf,.jpg,.jpeg,.png,.docx"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <Button 
                    onClick={() => document.getElementById('file-upload')?.click()}
                    variant="outline"
                  >
                    Choose Files
                  </Button>
                </div>
              </div>

              {/* Uploaded Files */}
              {uploadedFiles.length > 0 && (
                <div>
                  <Label className="block text-sm font-medium mb-2">Uploaded Files</Label>
                  <div className="space-y-2">
                    {uploadedFiles.map((file, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-accent/50 rounded-lg">
                        <div className="flex items-center">
                          <FileText className="h-4 w-4 text-primary mr-2" />
                          <span className="text-sm">{file.name}</span>
                          <Badge variant="secondary" className="ml-2 text-xs">
                            {(file.size / 1024 / 1024).toFixed(2)} MB
                          </Badge>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFile(index)}
                          className="text-destructive hover:text-destructive"
                        >
                          Remove
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Print Options */}
          <Card>
            <CardHeader>
              <CardTitle>Print Options</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label htmlFor="paper-size">Paper Size</Label>
                <Select value={paperSize} onValueChange={setPaperSize}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select paper size" />
                  </SelectTrigger>
                  <SelectContent>
                    {paperSizes.map((size) => (
                      <SelectItem key={size.value} value={size.value}>
                        {size.label} - ${size.price} per page
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="quantity">Quantity</Label>
                <Input
                  id="quantity"
                  type="number"
                  min="1"
                  max="1000"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="Enter quantity"
                />
              </div>

              <div>
                <Label htmlFor="color-option">Color Option</Label>
                <Select value={colorOption} onValueChange={setColorOption}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select color option" />
                  </SelectTrigger>
                  <SelectContent>
                    {colorOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label} - {option.multiplier}x price
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="instructions">Special Instructions (Optional)</Label>
                <Textarea
                  id="instructions"
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  placeholder="Any special requirements or instructions..."
                  className="min-h-[100px]"
                />
              </div>

              {/* Price Calculation */}
              {paperSize && colorOption && quantity && (
                <div className="bg-accent/30 p-4 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium">Estimated Total:</span>
                    <span className="text-2xl font-bold text-primary">
                      ${calculatePrice()}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Final price may vary based on file complexity
                  </p>
                </div>
              )}

              <Button 
                className="w-full" 
                size="lg"
                disabled={!uploadedFiles.length || !paperSize || !colorOption || !quantity}
                onClick={handleAddPrintJobToCart}
              >
                <ShoppingCart className="h-4 w-4 mr-2" />
                Add to Cart
              </Button>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
};

export default PrintingServices;