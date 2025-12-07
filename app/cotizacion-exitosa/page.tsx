import Header from "@/components/header"
import Footer from "@/components/footer"
import SuccessContent from "@/components/success-content"

export default function SuccessPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <SuccessContent />
      <Footer />
    </main>
  )
}