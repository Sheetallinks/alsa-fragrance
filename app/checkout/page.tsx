import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export default function CheckoutPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-3xl font-bold mb-4 font-[family-name:var(--font-playfair)]">Checkout</h1>

          <Card>
            <CardHeader>
              <CardTitle>Coming Soon</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-6">
                Our secure checkout system is currently under development. We'll be launching soon with multiple payment
                options and express checkout.
              </p>
              <Badge variant="secondary">Feature in Development</Badge>
            </CardContent>
          </Card>

          <div className="mt-8">
            <Button asChild>
              <a href="/cart">Return to Cart</a>
            </Button>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
