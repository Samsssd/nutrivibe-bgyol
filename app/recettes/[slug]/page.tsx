import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RecipeDetailClient from "@/components/RecipeDetailClient";

export default async function RecipeDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return (
    <>
      <Header />
      <main className="min-h-screen">
        <RecipeDetailClient slug={slug} />
      </main>
      <Footer />
    </>
  );
}
