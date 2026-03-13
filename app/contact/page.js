import Link from "next/link"
import { MessageCircle, Phone, Mail, MapPin, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export const metadata = {
  title: "Contact Yogesh Bhaiya",
  description: "Get in touch with Yogesh Bhaiya for NEET counselling guidance.",
}

export default function ContactPage() {
  const whatsappLink =
    "https://wa.me/919691942247?text=Hi%20Yogesh%20Kushwah,%20I'm%20interested%20in%20NEET%20counseling."

  return (
    <section className="w-full py-12 md:py-20 bg-slate-50 min-h-[calc(100vh-4rem)]">
      <div className="container px-4 md:px-6 max-w-4xl">
        <div className="mb-8">
          <Button variant="outline" asChild>
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </Button>
        </div>

        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900">Contact Yogesh Bhaiya</h1>
          <p className="text-slate-600 mt-3 md:text-lg">Reach out for NEET counselling, college prediction, and admission guidance.</p>
        </div>

        <Card className="border-slate-200 shadow-sm">
          <CardHeader>
            <CardTitle>Get in Touch</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3 text-slate-700">
              <Phone className="h-5 w-5 text-primary" />
              <span>+91 96919 42247</span>
            </div>

            <div className="flex items-center gap-3 text-slate-700">
              <Mail className="h-5 w-5 text-primary" />
              <span>For quick support, WhatsApp is preferred.</span>
            </div>

            <div className="flex items-center gap-3 text-slate-700">
              <MapPin className="h-5 w-5 text-primary" />
              <span>Madhya Pradesh, India</span>
            </div>

            <div className="pt-3">
              <Button size="lg" className="w-full sm:w-auto" asChild>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Chat on WhatsApp
                </a>
              </Button>
            </div>

            <p className="text-sm text-slate-600 border-t border-slate-200 pt-4">
              Payment gateway registrant: Prince Kumar. It is registered in his name.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
