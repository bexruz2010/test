import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Navigation } from "@/components/navigation"
import { Mail, Phone, MapPin, Clock } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <Badge variant="secondary" className="mb-6 font-serif">
            Contact Us
          </Badge>
          <h1 className="font-sans text-4xl font-bold tracking-tight text-foreground sm:text-5xl">Get in Touch</h1>
          <p className="mt-6 font-serif text-lg leading-8 text-muted-foreground">
            Have questions about our platform? Need help getting started? Our team is here to help you succeed.
          </p>
        </div>
      </section>

      {/* Contact Form and Info */}
      <section className="px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
            {/* Contact Form */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle className="font-sans">Send us a Message</CardTitle>
                  <CardDescription className="font-serif">
                    Fill out the form below and we'll get back to you within 24 hours.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form className="space-y-6">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <Label htmlFor="firstName" className="font-serif">
                          First Name
                        </Label>
                        <Input id="firstName" placeholder="John" className="mt-1" />
                      </div>
                      <div>
                        <Label htmlFor="lastName" className="font-serif">
                          Last Name
                        </Label>
                        <Input id="lastName" placeholder="Doe" className="mt-1" />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="email" className="font-serif">
                        Email
                      </Label>
                      <Input id="email" type="email" placeholder="john@example.com" className="mt-1" />
                    </div>

                    <div>
                      <Label htmlFor="company" className="font-serif">
                        Company (Optional)
                      </Label>
                      <Input id="company" placeholder="Your Company" className="mt-1" />
                    </div>

                    <div>
                      <Label htmlFor="subject" className="font-serif">
                        Subject
                      </Label>
                      <Input id="subject" placeholder="How can we help?" className="mt-1" />
                    </div>

                    <div>
                      <Label htmlFor="message" className="font-serif">
                        Message
                      </Label>
                      <Textarea
                        id="message"
                        placeholder="Tell us more about your needs..."
                        className="mt-1 min-h-[120px]"
                      />
                    </div>

                    <Button type="submit" className="w-full font-serif">
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="font-sans text-2xl font-bold text-foreground mb-6">Contact Information</h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="h-5 w-5 text-secondary" />
                    </div>
                    <div>
                      <h3 className="font-sans font-semibold text-foreground">Email</h3>
                      <p className="font-serif text-muted-foreground">support@businesspro.com</p>
                      <p className="font-serif text-muted-foreground">sales@businesspro.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="h-5 w-5 text-secondary" />
                    </div>
                    <div>
                      <h3 className="font-sans font-semibold text-foreground">Phone</h3>
                      <p className="font-serif text-muted-foreground">+1 (555) 123-4567</p>
                      <p className="font-serif text-muted-foreground">+1 (555) 987-6543</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-5 w-5 text-secondary" />
                    </div>
                    <div>
                      <h3 className="font-sans font-semibold text-foreground">Address</h3>
                      <p className="font-serif text-muted-foreground">
                        123 Business Street
                        <br />
                        Suite 100
                        <br />
                        San Francisco, CA 94105
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                      <Clock className="h-5 w-5 text-secondary" />
                    </div>
                    <div>
                      <h3 className="font-sans font-semibold text-foreground">Business Hours</h3>
                      <p className="font-serif text-muted-foreground">
                        Monday - Friday: 9:00 AM - 6:00 PM PST
                        <br />
                        Saturday: 10:00 AM - 4:00 PM PST
                        <br />
                        Sunday: Closed
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Support Options */}
              <Card>
                <CardHeader>
                  <CardTitle className="font-sans">Need Immediate Help?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-sans font-semibold text-foreground mb-2">Live Chat</h4>
                    <p className="font-serif text-sm text-muted-foreground mb-3">
                      Get instant help from our support team
                    </p>
                    <Button variant="outline" size="sm" className="font-serif bg-transparent">
                      Start Chat
                    </Button>
                  </div>

                  <div>
                    <h4 className="font-sans font-semibold text-foreground mb-2">Help Center</h4>
                    <p className="font-serif text-sm text-muted-foreground mb-3">
                      Browse our knowledge base and tutorials
                    </p>
                    <Button variant="outline" size="sm" className="font-serif bg-transparent">
                      Visit Help Center
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="px-6 py-16 lg:px-8 bg-muted/30">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-8">
            <h2 className="font-sans text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Visit Our Office
            </h2>
          </div>

          <div className="aspect-video rounded-lg bg-muted flex items-center justify-center">
            <div className="text-center">
              <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="font-serif text-muted-foreground">
                Interactive map would be integrated here
                <br />
                (Google Maps, Mapbox, etc.)
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
