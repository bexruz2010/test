import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Navigation } from "@/components/navigation"
import { Users, Target, Award, Globe } from "lucide-react"

export default function AboutPage() {
  const team = [
    {
      name: "Sarah Johnson",
      role: "CEO & Founder",
      description: "15+ years in business technology and digital transformation.",
      image: "/professional-woman-ceo.png",
    },
    {
      name: "Michael Chen",
      role: "CTO",
      description: "Former senior engineer at major tech companies, expert in scalable systems.",
      image: "/professional-man-cto.png",
    },
    {
      name: "Emily Rodriguez",
      role: "Head of Design",
      description: "Award-winning designer with expertise in user experience and interface design.",
      image: "/professional-woman-designer.png",
    },
    {
      name: "David Kim",
      role: "Head of Sales",
      description: "Business development expert helping companies achieve their growth goals.",
      image: "/professional-man-sales.png",
    },
  ]

  const values = [
    {
      icon: Target,
      title: "Mission-Driven",
      description: "We're committed to empowering businesses with the tools they need to succeed in the digital age.",
    },
    {
      icon: Users,
      title: "Customer-Centric",
      description: "Every decision we make is guided by what's best for our customers and their success.",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "We strive for excellence in everything we do, from product development to customer support.",
    },
    {
      icon: Globe,
      title: "Global Impact",
      description: "Our platform serves businesses worldwide, helping them reach new markets and customers.",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <Badge variant="secondary" className="mb-6 font-serif">
            About Us
          </Badge>
          <h1 className="font-sans text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Building the Future of Business Technology
          </h1>
          <p className="mt-6 font-serif text-lg leading-8 text-muted-foreground">
            Founded in 2020, we've helped over 10,000 businesses transform their operations with our comprehensive
            platform. Our mission is to make enterprise-grade tools accessible to businesses of all sizes.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="px-6 py-16 lg:px-8 bg-muted/30">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="font-sans text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Our Story</h2>
          </div>

          <div className="prose prose-lg mx-auto">
            <p className="font-serif text-muted-foreground leading-8">
              It all started when our founder, Sarah Johnson, was running her own e-commerce business and struggled to
              find a platform that could handle all her needs - from inventory management to customer analytics.
              Existing solutions were either too expensive, too complex, or missing critical features.
            </p>

            <p className="font-serif text-muted-foreground leading-8 mt-6">
              That's when she decided to build the solution herself. What began as a personal project quickly grew into
              a comprehensive platform that other business owners wanted to use. Today, we're proud to serve thousands
              of businesses worldwide, from small startups to large enterprises.
            </p>

            <p className="font-serif text-muted-foreground leading-8 mt-6">
              Our commitment remains the same: to provide powerful, affordable, and easy-to-use business tools that help
              our customers succeed and grow.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="font-sans text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Our Values</h2>
            <p className="mt-4 font-serif text-lg text-muted-foreground">The principles that guide everything we do</p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <div className="mx-auto h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                    <value.icon className="h-6 w-6 text-secondary" />
                  </div>
                  <CardTitle className="font-sans">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="font-serif">{value.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="px-6 py-24 lg:px-8 bg-muted/30">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="font-sans text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Meet Our Team</h2>
            <p className="mt-4 font-serif text-lg text-muted-foreground">The people behind our success</p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="mx-auto h-24 w-24 rounded-full object-cover"
                  />
                  <CardTitle className="font-sans">{member.name}</CardTitle>
                  <Badge variant="outline" className="font-serif text-xs">
                    {member.role}
                  </Badge>
                </CardHeader>
                <CardContent>
                  <CardDescription className="font-serif">{member.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-sans text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Ready to Join Our Journey?
          </h2>
          <p className="mt-6 font-serif text-lg leading-8 text-muted-foreground">
            Whether you're looking to grow your business or join our team, we'd love to hear from you.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Button size="lg" className="font-serif">
              Get Started
            </Button>
            <Button variant="outline" size="lg" className="font-serif bg-transparent">
              View Careers
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
