import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-stationery-orange to-stationery-blue rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">IP</span>
              </div>
              <span className="text-xl font-bold">Ink & Print</span>
            </div>
            <p className="text-sm text-primary-foreground/80">
              Your one-stop destination for premium stationery and professional printing services.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-5 w-5 hover:text-stationery-blue cursor-pointer transition-colors" />
              <Twitter className="h-5 w-5 hover:text-stationery-blue cursor-pointer transition-colors" />
              <Instagram className="h-5 w-5 hover:text-stationery-blue cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <div className="space-y-2">
              <Link to="/shop" className="block text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Shop Stationery
              </Link>
              <Link to="/printing" className="block text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Printing Services
              </Link>
              <Link to="/about" className="block text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                About Us
              </Link>
              <Link to="/contact" className="block text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Contact
              </Link>
            </div>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Categories</h3>
            <div className="space-y-2">
              <span className="block text-sm text-primary-foreground/80">Pens & Pencils</span>
              <span className="block text-sm text-primary-foreground/80">Notebooks & Journals</span>
              <span className="block text-sm text-primary-foreground/80">Office Supplies</span>
              <span className="block text-sm text-primary-foreground/80">Art Materials</span>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contact</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm text-primary-foreground/80">
                <Phone className="h-4 w-4" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-primary-foreground/80">
                <Mail className="h-4 w-4" />
                <span>hello@inkandprint.com</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-primary-foreground/80">
                <MapPin className="h-4 w-4" />
                <span>123 Stationery St, Print City</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-primary-foreground/20">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-primary-foreground/80">
              © 2024 Ink & Print. All rights reserved.
            </p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <span className="text-sm text-primary-foreground/80 hover:text-primary-foreground cursor-pointer transition-colors">
                Privacy Policy
              </span>
              <span className="text-sm text-primary-foreground/80 hover:text-primary-foreground cursor-pointer transition-colors">
                Terms of Service
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;