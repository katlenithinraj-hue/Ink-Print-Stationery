import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  CheckCircle, 
  MapPin, 
  PhoneCall, 
  Clock, 
  Package, 
  ShoppingBag,
  Bike,
  Zap,
  Star
} from "lucide-react";

const OrderSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { orderId, paymentMethod, totalAmount } = location.state || {};
  const [progress, setProgress] = useState(2); // 0: Placed, 1: Packed, 2: On the Way, 3: Delivered
  
  // Fake progress animation
  useEffect(() => {
    const timer = setTimeout(() => {
      setProgress(3);
    }, 15000); // changes to delivered after 15 seconds for demo
    return () => clearTimeout(timer);
  }, []);

  // If no order data, redirect to shop
  React.useEffect(() => {
    if (!orderId) {
      navigate("/shop");
    }
  }, [orderId, navigate]);

  const deliveryPartner = {
    name: "Ramesh Kumar",
    phone: "+91 9876543210",
    vehicle: "UP 14 AB 1234",
    rating: 4.8,
    trips: 1240
  };

  const steps = [
    { title: "Order Placed", description: "We have received your order" },
    { title: "Packed", description: "Your items are ready" },
    { title: "On the way", description: "Partner is heading to your location" },
    { title: "Delivered", description: "Order reached your location" }
  ];

  return (
    <div className="min-h-screen bg-slate-50 pb-10">
      {/* Live Map Placeholder Header */}
      <div className="bg-primary/5 h-48 w-full relative flex items-center justify-center overflow-hidden border-b">
         {/* Map mockup using CSS grid pattern */}
         <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, black 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
         <div className="relative z-10 flex flex-col items-center">
            <div className="bg-white p-3 rounded-full shadow-lg mb-2 z-10 animate-bounce">
              <Bike className="h-6 w-6 text-primary" />
            </div>
            <div className="bg-primary text-white text-xs font-bold px-3 py-1 rounded-full shadow-md flex items-center">
               <Zap className="h-3 w-3 mr-1 fill-white" />
               Partner is 1.2km away
            </div>
         </div>
      </div>

      <div className="max-w-md mx-auto -mt-6 px-4 relative z-20 space-y-4">
        {/* ETA Card */}
        <Card className="overflow-hidden shadow-lg border-0">
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-4 flex justify-between items-center">
            <div>
              <p className="text-green-50 text-sm font-medium mb-1">Estimated Delivery</p>
              <h2 className="text-3xl font-bold flex items-center">
                <Clock className="h-6 w-6 mr-2" />
                {progress < 3 ? "15 mins" : "Delivered"}
              </h2>
            </div>
            <div className="bg-white/20 p-3 rounded-full">
              <Package className="h-8 w-8" />
            </div>
          </div>
          <CardContent className="p-5">
            {/* Progress Tracker */}
            <div className="relative pt-4 pb-2">
              <div className="absolute left-4 top-4 bottom-2 w-0.5 bg-border ml-[3px]"></div>
              <div className="space-y-6">
                {steps.map((step, idx) => (
                  <div key={idx} className="relative flex items-center z-10">
                    <div className={`w-3 h-3 rounded-full border-2 bg-white flex-shrink-0 mr-4 ${progress >= idx ? 'border-primary bg-primary' : 'border-muted-foreground'}`}>
                      {progress > idx && <CheckCircle className="h-full w-full text-white absolute inset-0 m-auto scale-150" />}
                    </div>
                    <div>
                      <h4 className={`text-sm font-semibold ${progress >= idx ? 'text-foreground' : 'text-muted-foreground'}`}>{step.title}</h4>
                      <p className="text-xs text-muted-foreground">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Delivery Partner Card */}
        <Card className="shadow-sm border-0">
          <CardContent className="p-4">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4 border-b pb-2">Delivery Partner</h3>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                   <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Ramesh" alt="Driver" className="w-10 h-10 rounded-full" />
                </div>
                <div>
                  <h4 className="font-bold text-base">{deliveryPartner.name}</h4>
                  <div className="flex items-center text-xs text-muted-foreground mt-0.5">
                    <span className="flex items-center text-yellow-500 font-medium bg-yellow-50 px-1.5 py-0.5 rounded mr-2">
                      {deliveryPartner.rating} <Star className="h-3 w-3 ml-0.5 fill-current" />
                    </span>
                    <span>{deliveryPartner.vehicle}</span>
                  </div>
                </div>
              </div>
              <a href={`tel:${deliveryPartner.phone.replace(/[^0-9+]/g, '')}`} className="bg-green-100 hover:bg-green-200 text-green-700 p-3 rounded-full transition-colors focus:ring-2 ring-green-500 ring-offset-2">
                <PhoneCall className="h-5 w-5" />
              </a>
            </div>
            <div className="mt-4 p-3 bg-blue-50 text-blue-800 text-xs rounded-lg flex items-start border border-blue-100">
               <MapPin className="h-4 w-4 mr-2 flex-shrink-0 mt-0.5 text-blue-600" />
               <p>Partner will call you upon reaching the location to hand over your order. Please keep your phone handy!</p>
            </div>
          </CardContent>
        </Card>

        {/* Order Summary Miniature */}
        <Card className="shadow-sm border-0">
          <CardContent className="p-4">
             <div className="flex justify-between items-center mb-2">
               <h3 className="text-sm font-semibold">Order Details</h3>
               <span className="text-xs text-muted-foreground">ID: {orderId}</span>
             </div>
             <div className="flex justify-between text-sm py-2 border-t mt-2">
               <span className="text-muted-foreground">Amount Paid via {paymentMethod === 'cod' ? 'COD' : 'Online'}</span>
               <span className="font-bold">₹{totalAmount}</span>
             </div>
             <Button onClick={() => navigate("/shop")} className="w-full mt-2" variant="outline">
                <ShoppingBag className="h-4 w-4 mr-2" /> Continue Shopping
             </Button>
          </CardContent>
        </Card>

      </div>
    </div>
  );
};

export default OrderSuccess;