import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Target, 
  Award, 
  Users, 
  Clock, 
  Shield,
  Truck,
  Heart,
  CheckCircle 
} from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Award,
      title: "Quality Excellence",
      description: "We source only the finest stationery products from trusted global brands and maintain the highest printing standards."
    },
    {
      icon: Users,
      title: "Customer First",
      description: "Your satisfaction is our priority. We provide personalized service and support throughout your journey with us."
    },
    {
      icon: Clock,
      title: "Fast & Reliable",
      description: "Quick turnaround times without compromising quality. We understand the importance of meeting your deadlines."
    },
    {
      icon: Shield,
      title: "Trust & Security",
      description: "Secure transactions, data protection, and reliable service you can count on for all your needs."
    }
  ];

  const achievements = [
    { number: "10,000+", label: "Happy Customers" },
    { number: "50,000+", label: "Products Sold" },
    { number: "5+", label: "Years of Excellence" },
    { number: "99.9%", label: "Customer Satisfaction" }
  ];

  const features = [
    "Premium quality stationery from top brands",
    "Professional printing services with fast turnaround",
    "Competitive pricing with no hidden fees",
    "Secure file handling and data protection",
    "Multiple payment options for convenience",
    "Expert customer support team",
    "Fast and reliable delivery service",
    "Quality guarantee on all products and services"
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About Ink & Print</h1>
            <p className="text-xl text-primary-foreground/90 mb-8">
              Your trusted partner for premium stationery and professional printing services. 
              We've been serving creative professionals, students, and businesses with 
              excellence for over 5 years.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Badge className="bg-white/20 text-white">Est. 2019</Badge>
              <Badge className="bg-white/20 text-white">Family Owned</Badge>
              <Badge className="bg-white/20 text-white">Local Business</Badge>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Mission Statement */}
        <section className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
              <p className="text-lg text-muted-foreground mb-6">
                At Ink & Print, we believe that quality stationery and professional printing 
                services are essential tools for creativity, productivity, and success. Our mission 
                is to provide our customers with premium products and exceptional service that 
                inspire and empower their work.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                Whether you're a student taking notes, an artist creating masterpieces, a business 
                professional preparing presentations, or anyone in between, we're here to provide 
                the tools and services you need to achieve your goals.
              </p>
              <div className="flex items-center space-x-3 text-primary">
                <Target className="h-6 w-6" />
                <span className="font-semibold">Empowering creativity and productivity through quality</span>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              {achievements.map((achievement, index) => (
                <Card key={index} className="text-center">
                  <CardContent className="p-6">
                    <div className="text-3xl font-bold text-primary mb-2">
                      {achievement.number}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {achievement.label}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              These core values guide everything we do and shape the experience we create for our customers
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <IconComponent className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                        <p className="text-muted-foreground">{value.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Quality Assurance */}
        <section className="mb-16">
          <div className="bg-accent/30 rounded-lg p-8 md:p-12">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-3xl font-bold mb-4">Quality Assurance Promise</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                We stand behind every product we sell and every service we provide. Your satisfaction 
                is guaranteed, and we're committed to making things right if they ever go wrong.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="text-muted-foreground">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Choose Ink & Print?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We're more than just a stationery store and printing service - we're your creative partner
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-stationery-blue/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-stationery-blue" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Premium Products</h3>
                <p className="text-muted-foreground">
                  Carefully curated selection of high-quality stationery from the world's best brands.
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-stationery-orange/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Truck className="h-8 w-8 text-stationery-orange" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Fast Service</h3>
                <p className="text-muted-foreground">
                  Quick printing turnaround and fast shipping to get your products when you need them.
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-stationery-green/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-stationery-green" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Expert Support</h3>
                <p className="text-muted-foreground">
                  Knowledgeable team ready to help you find the perfect products and solutions.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;