import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Navigation } from "@/components/navigation"
import { Check, X } from "lucide-react"

export default function PricingPage() {
  const plans = [
    {
      name: "Starter",
      price: "$99",
      period: "per month",
      description: "Perfect for small businesses getting started online",
      features: [
        "Basic E-commerce (up to 100 products)",
        "Content Management System",
        "User Authentication",
        "Basic Analytics",
        "Email Support",
        "SSL Certificate",
      ],
      notIncluded: ["Advanced Analytics", "API Access", "Priority Support", "Custom Integrations"],
      popular: false,
    },
    {
      name: "Professional",
      price: "$299",
      period: "per month",
      description: "Ideal for growing businesses with advanced needs",
      features: [
        "Full E-commerce (unlimited products)",
        "Advanced Content Management",
        "User Management & Roles",
        "Advanced Analytics & Reports",
        "API Access",
        "Priority Support",
        "Custom Domain",
        "Advanced Security",
      ],
      notIncluded: ["Custom Integrations", "Dedicated Account Manager"],
      popular: true,
    },
    {
      name: "Enterprise",
      price: "$799",
      period: "per month",
      description: "Complete solution for large organizations",
      features: [
        "Everything in Professional",
        "Custom Integrations",
        "Dedicated Account Manager",
        "Advanced Security & Compliance",
        "Custom Development Hours",
        "24/7 Phone Support",
        "SLA Guarantee",
        "Multi-site Management",
        "Advanced User Permissions",
        "Custom Reporting",
      ],
      notIncluded: [],
      popular: false,
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <Badge variant="secondary" className="mb-6 font-serif">
            Pricing Plans
          </Badge>
          <h1 className="font-sans text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Choose the Perfect Plan for Your Business
          </h1>
          <p className="mt-6 font-serif text-lg leading-8 text-muted-foreground">
            Transparent pricing with no hidden fees. Start with any plan and upgrade as your business grows.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {plans.map((plan, index) => (
              <Card key={index} className={`relative ${plan.popular ? "ring-2 ring-secondary" : ""}`}>
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-secondary font-serif">
                    Most Popular
                  </Badge>
                )}
                <CardHeader className="text-center">
                  <CardTitle className="font-sans text-2xl">{plan.name}</CardTitle>
                  <div className="mt-4">
                    <span className="font-sans text-4xl font-bold text-foreground">{plan.price}</span>
                    <span className="font-serif text-muted-foreground">/{plan.period}</span>
                  </div>
                  <CardDescription className="font-serif mt-4">{plan.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    className={`w-full mb-6 font-serif ${plan.popular ? "bg-secondary hover:bg-secondary/90" : ""}`}
                    variant={plan.popular ? "default" : "outline"}
                  >
                    Get Started
                  </Button>

                  <div className="space-y-3">
                    {plan.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center gap-3">
                        <Check className="h-4 w-4 text-secondary flex-shrink-0" />
                        <span className="font-serif text-sm text-foreground">{feature}</span>
                      </div>
                    ))}
                    {plan.notIncluded.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center gap-3">
                        <X className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                        <span className="font-serif text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-6 py-24 lg:px-8 bg-muted/30">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="font-sans text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="font-sans text-lg font-semibold text-foreground mb-2">Can I change plans at any time?</h3>
              <p className="font-serif text-muted-foreground">
                Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately, and we'll
                prorate any billing differences.
              </p>
            </div>

            <div>
              <h3 className="font-sans text-lg font-semibold text-foreground mb-2">Is there a free trial available?</h3>
              <p className="font-serif text-muted-foreground">
                We offer a 14-day free trial for all plans. No credit card required to get started.
              </p>
            </div>

            <div>
              <h3 className="font-sans text-lg font-semibold text-foreground mb-2">
                What payment methods do you accept?
              </h3>
              <p className="font-serif text-muted-foreground">
                We accept all major credit cards, PayPal, and bank transfers for Enterprise customers.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
