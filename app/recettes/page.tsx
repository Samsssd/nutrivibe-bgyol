import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RecipesClient from "@/components/RecipesClient";

export default function RecipesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <RecipesClient />
      </main>
      <Footer />
    </div>
  );
}
