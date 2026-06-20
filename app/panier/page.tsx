import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartClient from "@/components/CartClient";

export default function CartPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1 w-full px-6 py-16 md:py-24">
        <div className="max-w-5xl mx-auto">
          <h1 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-foreground mb-8">
            Votre panier
          </h1>
          <CartClient />
        </div>
      </main>
      <Footer />
    </div>
  );
}
