import Header from "@/components/header"
import Hero from "@/components/hero"
import Features from "@/components/features"
import Services from "@/components/services"
import QuoteForm from "@/components/quote-form"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Services />
      <QuoteForm />
      <Footer />
    </main>
  )
}