import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send,
  MessageCircle,
  MapIcon,
  Info
} from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
    // Reset form
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Visit Our Institute",
      details: ["Siddharth Institute of Technology", "and Sciences"],
      color: "stationery-blue"
    },
    {
      icon: Phone,
      title: "Call Us",
      details: ["9701059504", "Mon-Fri: 9:00 AM - 6:00 PM"],
      color: "stationery-orange"
    },
    {
      icon: Mail,
      title: "Email Us",
      details: ["katlenithinraj@gmail.com", "Academic & Business Inquiries"],
      color: "stationery-green"
    },
    {
      icon: Clock,
      title: "Operating Hours",
      details: ["Mon-Fri: 8:00 AM - 7:00 PM", "Sat: 9:00 AM - 5:00 PM"],
      color: "stationery-purple"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/30 to-secondary/20"></div>
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.03'%3E%3Ccircle cx='7' cy='7' r='7'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              Get In Touch
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Connect with Siddharth Institute of Technology and Sciences for all your academic and 
              stationery needs. We're here to support your educational journey.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Contact Information Grid */}
        <section className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => {
              const IconComponent = info.icon;
              return (
                <Card key={index} className="text-center hover:shadow-xl hover:scale-105 transition-all duration-300 border-0 bg-gradient-to-br from-card via-card to-accent/5">
                  <CardContent className="p-8">
                    <div className={`w-20 h-20 bg-gradient-to-br from-${info.color} to-${info.color}/70 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg`}>
                      <IconComponent className="h-10 w-10 text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-4 text-foreground">{info.title}</h3>
                    <div className="space-y-2">
                      {info.details.map((detail, idx) => (
                        <p key={idx} className="text-muted-foreground font-medium">
                          {detail}
                        </p>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Contact Form and Map */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="border-0 shadow-2xl bg-gradient-to-br from-card to-accent/5">
            <CardHeader className="pb-8">
              <CardTitle className="flex items-center text-2xl">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary/70 rounded-xl flex items-center justify-center mr-3">
                  <MessageCircle className="h-5 w-5 text-white" />
                </div>
                Send us a Message
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Enter your email"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="subject">Subject *</Label>
                  <Input
                    id="subject"
                    name="subject"
                    type="text"
                    required
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="What is this regarding?"
                  />
                </div>

                <div>
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us how we can help you..."
                    className="min-h-[120px]"
                  />
                </div>

                <Button type="submit" className="w-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary text-white font-semibold py-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300" size="lg">
                  <Send className="h-5 w-5 mr-2" />
                  Send Message
                </Button>

                <p className="text-sm text-muted-foreground text-center">
                  We typically respond within 24 hours during business days.
                </p>
              </form>
            </CardContent>
          </Card>

          {/* Store Location */}
          <div className="space-y-6">
            <Card className="border-0 shadow-2xl bg-gradient-to-br from-card to-secondary/5">
              <CardHeader className="pb-6">
                <CardTitle className="flex items-center text-2xl">
                  <div className="w-10 h-10 bg-gradient-to-br from-secondary to-secondary/70 rounded-xl flex items-center justify-center mr-3">
                    <MapIcon className="h-5 w-5 text-white" />
                  </div>
                  Institute Location
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="aspect-video bg-gradient-to-br from-muted to-accent/10 rounded-2xl flex items-center justify-center mb-6 border shadow-inner">
                  <div className="text-center text-muted-foreground">
                    <MapPin className="h-16 w-16 mx-auto mb-3 text-primary" />
                    <p className="text-lg font-semibold">Interactive Map</p>
                    <p className="text-sm">Siddharth Institute of Technology and Sciences</p>
                  </div>
                </div>
                
                <div className="space-y-6">
                  <div className="flex items-start space-x-4 p-4 rounded-xl bg-gradient-to-r from-primary/5 to-transparent">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary/70 rounded-xl flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-lg">Siddharth Institute of Technology and Sciences</p>
                      <p className="text-muted-foreground font-medium">
                        Premier Educational Institution<br />
                        Technology & Academic Excellence
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4 p-4 rounded-xl bg-gradient-to-r from-secondary/5 to-transparent">
                    <div className="w-10 h-10 bg-gradient-to-br from-secondary to-secondary/70 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Clock className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-lg">Operating Hours</p>
                      <div className="text-muted-foreground font-medium space-y-1">
                        <p>Monday - Friday: 8:00 AM - 7:00 PM</p>
                        <p>Saturday: 9:00 AM - 5:00 PM</p>
                        <p>Sunday: Closed</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Additional Info */}
            <Card className="border-0 shadow-2xl bg-gradient-to-br from-card to-accent/5">
              <CardHeader className="pb-6">
                <CardTitle className="flex items-center text-2xl">
                  <div className="w-10 h-10 bg-gradient-to-br from-accent to-accent/70 rounded-xl flex items-center justify-center mr-3">
                    <Info className="h-5 w-5 text-white" />
                  </div>
                  Institute Services
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="p-4 rounded-xl bg-gradient-to-r from-stationery-blue/10 to-transparent border-l-4 border-stationery-blue">
                  <h4 className="font-bold mb-2 text-lg">Academic Support</h4>
                  <p className="text-muted-foreground font-medium">
                    Complete stationery and printing solutions for students and faculty members.
                  </p>
                </div>
                
                <div className="p-4 rounded-xl bg-gradient-to-r from-stationery-green/10 to-transparent border-l-4 border-stationery-green">
                  <h4 className="font-bold mb-2 text-lg">Bulk Educational Supplies</h4>
                  <p className="text-muted-foreground font-medium">
                    Special institutional pricing for bulk orders. Contact us for educational discounts.
                  </p>
                </div>
                
                <div className="p-4 rounded-xl bg-gradient-to-r from-stationery-orange/10 to-transparent border-l-4 border-stationery-orange">
                  <h4 className="font-bold mb-2 text-lg">Campus Convenience</h4>
                  <p className="text-muted-foreground font-medium">
                    Located within the institute premises for easy access by students and staff.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Contact;