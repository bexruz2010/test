import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Navigation } from "@/components/navigation"
import { ArrowRight, Check, ShoppingCart, BookOpen, Users, BarChart3, Zap, Shield } from "lucide-react"

export default function ServicesPage() {
  const services = [
    {
      icon: ShoppingCart,
      title: "E-Commerce Solutions",
      description: "Complete online store setup with payment processing, inventory management, and order tracking.",
      features: ["Payment Gateway Integration", "Inventory Management", "Order Processing", "Customer Analytics"],
      price: "Starting at $299/month",
    },
    {
      icon: BookOpen,
      title: "Content Management",
      description: "Powerful CMS for blogs, news, and content marketing with SEO optimization.",
      features: ["Blog Management", "SEO Optimization", "Content Scheduling", "Multi-author Support"],
      price: "Starting at $199/month",
    },
    {
      icon: Users,
      title: "User Management",
      description: "Secure authentication system with role-based access and user dashboards.",
      features: ["User Authentication", "Role Management", "Profile Dashboards", "Access Control"],
      price: "Starting at $149/month",
    },
    {
      icon: BarChart3,
      title: "Analytics & Reporting",
      description: "Comprehensive business intelligence with real-time analytics and custom reports.",
      features: ["Real-time Analytics", "Custom Reports", "Data Visualization", "Performance Metrics"],
      price: "Starting at $249/month",
    },
    {
      icon: Zap,
      title: "API Integration",
      description: "Connect with third-party services and build custom integrations for your business needs.",
      features: ["REST API Access", "Webhook Support", "Third-party Integrations", "Custom Development"],
      price: "Starting at $399/month",
    },
    {
      icon: Shield,
      title: "Security & Compliance",
      description: "Enterprise-grade security with compliance support for various industry standards.",
      features: ["SSL Certificates", "Data Encryption", "Compliance Support", "Security Monitoring"],
      price: "Starting at $199/month",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <Badge variant="secondary" className="mb-6 font-serif">
            Our Services
          </Badge>
          <h1 className="font-sans text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Comprehensive Business Solutions
          </h1>
          <p className="mt-6 font-serif text-lg leading-8 text-muted-foreground">
            From e-commerce to content management, we provide all the tools your business needs to succeed online.
            Choose from our flexible service packages or create a custom solution.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {services.map((service, index) => (
              <Card key={index} className="relative">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                      <service.icon className="h-6 w-6 text-secondary" />
                    </div>
                    <div>
                      <CardTitle className="font-sans">{service.title}</CardTitle>
                      <Badge variant="outline" className="mt-1 font-serif text-xs">
                        {service.price}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="font-serif text-base mb-6">{service.description}</CardDescription>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-secondary" />
                        <span className="font-serif text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full font-serif">
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-24 lg:px-8 bg-muted/30">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-sans text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Need a Custom Solution?
          </h2>
          <p className="mt-6 font-serif text-lg leading-8 text-muted-foreground">
            Our team can create tailored solutions that perfectly fit your business requirements.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Button size="lg" className="font-serif">
              Contact Sales
            </Button>
            <Button variant="outline" size="lg" className="font-serif bg-transparent">
              View Pricing
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
