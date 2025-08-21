import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Star, Users, ShoppingCart, BookOpen, BarChart3 } from "lucide-react"
import { Navigation } from "@/components/navigation"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <Badge variant="secondary" className="mb-6 font-serif">
              Professional Business Platform
            </Badge>
            <h1 className="font-sans text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              Everything Your Business
              <span className="block text-secondary">Needs to Succeed</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl font-serif text-lg leading-8 text-muted-foreground">
              A comprehensive platform combining e-commerce, content management, user dashboards, and powerful admin
              tools. Scale your business with our integrated solution.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Button size="lg" className="font-serif">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button variant="outline" size="lg" className="font-serif bg-transparent">
                View Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Highlights */}
      <section className="py-24 px-6 lg:px-8 bg-muted/30">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="font-sans text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Powerful Features for Modern Business
            </h2>
            <p className="mt-4 font-serif text-lg text-muted-foreground">
              Everything you need to run and grow your business online
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                  <ShoppingCart className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle className="font-sans">E-Commerce</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="font-serif">
                  Full-featured online store with payment processing and inventory management
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                  <BookOpen className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle className="font-sans">Content Management</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="font-serif">
                  Powerful blog system and CMS for managing all your content
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                  <Users className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle className="font-sans">User Management</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="font-serif">
                  Secure authentication with role-based access and user dashboards
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                  <BarChart3 className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle className="font-sans">Analytics Dashboard</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="font-serif">
                  Comprehensive admin panel with analytics and business insights
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="font-sans text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Trusted by Businesses Worldwide
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-secondary text-secondary" />
                  ))}
                </div>
                <p className="font-serif text-muted-foreground mb-4">
                  "This platform transformed our business operations. The integrated approach saved us months of
                  development time."
                </p>
                <div className="flex items-center">
                  <div className="h-10 w-10 rounded-full bg-secondary/10 flex items-center justify-center">
                    <Users className="h-5 w-5 text-secondary" />
                  </div>
                  <div className="ml-3">
                    <p className="font-sans font-semibold text-foreground">Sarah Johnson</p>
                    <p className="font-serif text-sm text-muted-foreground">CEO, TechStart</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-secondary text-secondary" />
                  ))}
                </div>
                <p className="font-serif text-muted-foreground mb-4">
                  "The e-commerce features are incredibly robust. We've seen a 300% increase in online sales since
                  switching."
                </p>
                <div className="flex items-center">
                  <div className="h-10 w-10 rounded-full bg-secondary/10 flex items-center justify-center">
                    <Users className="h-5 w-5 text-secondary" />
                  </div>
                  <div className="ml-3">
                    <p className="font-sans font-semibold text-foreground">Michael Chen</p>
                    <p className="font-serif text-sm text-muted-foreground">Founder, RetailPro</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-secondary text-secondary" />
                  ))}
                </div>
                <p className="font-serif text-muted-foreground mb-4">
                  "The admin dashboard gives us insights we never had before. Data-driven decisions are now part of our
                  daily routine."
                </p>
                <div className="flex items-center">
                  <div className="h-10 w-10 rounded-full bg-secondary/10 flex items-center justify-center">
                    <Users className="h-5 w-5 text-secondary" />
                  </div>
                  <div className="ml-3">
                    <p className="font-sans font-semibold text-foreground">Emily Rodriguez</p>
                    <p className="font-serif text-sm text-muted-foreground">Director, GrowthCorp</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 lg:px-8 bg-secondary">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-sans text-3xl font-bold tracking-tight text-secondary-foreground sm:text-4xl">
            Ready to Transform Your Business?
          </h2>
          <p className="mt-6 font-serif text-lg leading-8 text-secondary-foreground/80">
            Join thousands of businesses already using our platform to scale and succeed online.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Button
              size="lg"
              variant="outline"
              className="bg-secondary-foreground text-secondary border-secondary-foreground hover:bg-secondary-foreground/90"
            >
              Start Free Trial
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button variant="ghost" size="lg" className="text-secondary-foreground hover:bg-secondary-foreground/10">
              Contact Sales
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
