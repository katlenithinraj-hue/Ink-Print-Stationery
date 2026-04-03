import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, CreditCard, Smartphone, QrCode, Truck, CheckCircle } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";

type PaymentMethod = "upi" | "card" | "qr" | "cod";

const Checkout = () => {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("upi");
  const [isProcessing, setIsProcessing] = useState(false);
  const { items, getTotalPrice, getTotalItems, clearCart } = useCart();
  const navigate = useNavigate();

  const paymentOptions = [
    { 
      id: "upi" as PaymentMethod, 
      name: "UPI Payment", 
      icon: <Smartphone className="h-5 w-5" />,
      description: "Pay with Google Pay, PhonePe, Paytm"
    },
    { 
      id: "qr" as PaymentMethod, 
      name: "QR Code", 
      icon: <QrCode className="h-5 w-5" />,
      description: "Scan QR code to pay"
    },
    { 
      id: "cod" as PaymentMethod, 
      name: "Cash on Delivery", 
      icon: <Truck className="h-5 w-5" />,
      description: "Pay when you receive your order"
    }
  ];

  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    
    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Create order data
      const orderData = {
        id: `ORDER-${Date.now()}`,
        items: items,
        totalAmount: getTotalPrice(),
        paymentMethod: paymentMethod,
        orderDate: new Date().toISOString(),
        status: paymentMethod === "cod" ? "pending" : "paid",
        userMobile: JSON.parse(localStorage.getItem("userData") || "{}").mobileNumber
      };

      // Store order in localStorage (in a real app, this would go to a database)
      const existingOrders = JSON.parse(localStorage.getItem("orders") || "[]");
      localStorage.setItem("orders", JSON.stringify([...existingOrders, orderData]));

      // Clear cart
      clearCart();

      // Show success message
      toast.success("Order placed successfully!");

      // Navigate to success page
      navigate("/order-success", { 
        state: { 
          orderId: orderData.id, 
          paymentMethod: paymentMethod,
          totalAmount: getTotalPrice()
        } 
      });
      
    } catch (error) {
      toast.error("Failed to place order. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  if (items.length === 0) {
    navigate("/cart");
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <Button 
          variant="ghost" 
          onClick={() => navigate("/cart")}
          className="mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Cart
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Payment Method Selection */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Payment Method</CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup 
                  value={paymentMethod} 
                  onValueChange={(value) => setPaymentMethod(value as PaymentMethod)}
                  className="space-y-4"
                >
                  {paymentOptions.map((option) => (
                    <div key={option.id} className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-accent/50 cursor-pointer">
                      <RadioGroupItem value={option.id} id={option.id} />
                      <Label htmlFor={option.id} className="flex items-center space-x-3 cursor-pointer flex-1">
                        <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-full">
                          {option.icon}
                        </div>
                        <div>
                          <div className="font-medium">{option.name}</div>
                          <div className="text-sm text-muted-foreground">{option.description}</div>
                        </div>
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
                
                {(paymentMethod === "qr" || paymentMethod === "upi") && (
                  <div className="mt-6 p-6 border rounded-lg bg-accent/30 flex flex-col items-center text-center">
                    <h3 className="font-semibold mb-4 text-lg">Scan QR to Pay</h3>
                    <div className="bg-white p-3 rounded-xl mb-4 shadow-sm border">
                      <img 
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent("upi://pay?pa=9701059504@ybl&pn=Ink Print&cu=INR")}`}
                        alt="UPI Payment QR Code"
                        className="w-48 h-48"
                      />
                    </div>
                    <div className="space-y-1">
                      <p className="font-medium text-lg">UPI ID: <span className="text-primary font-bold">9701059504@ybl</span></p>
                      <p className="text-sm text-muted-foreground">Scan using Google Pay, PhonePe, Paytm, or any UPI app</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div>
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Order Items */}
                <div className="max-h-64 overflow-y-auto space-y-2">
                  {items.map((item) => (
                    <div key={`${item.id}-${JSON.stringify(item.options)}`} className="flex items-center justify-between text-sm">
                      <div className="flex-1">
                        <div className="font-medium truncate">{item.name}</div>
                        {item.options && (
                          <div className="flex gap-1 mt-1">
                            {item.options.pages && (
                              <Badge variant="secondary" className="text-xs">
                                {item.options.pages}p
                              </Badge>
                            )}
                            {item.options.spiralBinding && (
                              <Badge variant="secondary" className="text-xs">
                                Spiral
                              </Badge>
                            )}
                          </div>
                        )}
                        <div className="text-muted-foreground">Qty: {item.quantity}</div>
                      </div>
                      <div className="font-medium">₹{item.price * item.quantity}</div>
                    </div>
                  ))}
                </div>

                <div className="border-t pt-4 space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal ({getTotalItems()} items)</span>
                    <span>₹{getTotalPrice()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery Charges</span>
                    <span className="text-green-600">Free</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax</span>
                    <span>₹0</span>
                  </div>
                  {paymentMethod === "cod" && (
                    <div className="flex justify-between">
                      <span>COD Charges</span>
                      <span>₹0</span>
                    </div>
                  )}
                  <div className="border-t pt-2">
                    <div className="flex justify-between font-semibold text-lg">
                      <span>Total Amount</span>
                      <span className="text-primary">₹{getTotalPrice()}</span>
                    </div>
                  </div>
                </div>

                <Button 
                  onClick={handlePlaceOrder} 
                  className="w-full" 
                  size="lg"
                  disabled={isProcessing}
                >
                  {isProcessing ? (
                    "Processing..."
                  ) : (
                    <>
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Place Order - ₹{getTotalPrice()}
                    </>
                  )}
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  By placing this order, you agree to our terms and conditions
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;