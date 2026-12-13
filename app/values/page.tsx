import Header from "@/components/header"
import Footer from "@/components/footer"
import ValuesContent from "@/components/values"

export default function ValuesPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <ValuesContent />
      <Footer />
    </main>
  )
}