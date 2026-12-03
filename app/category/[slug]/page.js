import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import NavBar from "@/components/NavBar";
import RecipeCard from "@/components/RecipeCard";
import { categories, getCategory, getRecipesByCategory } from "@/data/recipes";

// The folder name [slug] makes this ONE file handle /category/malay, /category/italian, etc.
// generateStaticParams tells Next.js every possible slug, so all pages are built ahead of time.
export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export default async function CategoryPage({ params }) {
  const { slug } = await params; // in Next.js 16, params must be awaited
  const category = getCategory(slug);
  if (!category) notFound(); // unknown category → 404 page

  const list = getRecipesByCategory(slug);

  return (
    <main className="min-h-screen pb-28">
      <Header />

      <section className="mx-4 mt-6 rounded-[2rem] bg-sage-light p-4">
        {/* Title pill with back arrow */}
        <Link href="/home" className="mx-auto flex w-fit min-w-[150px] items-center gap-3 rounded bg-white px-3 py-1.5">
          <Image src="/images/icons/icon-back-arrow.png" alt="Back" width={20} height={20} />
          <span className="flex-1 text-center text-sm font-semibold">{category.name}</span>
        </Link>

        <div className="mt-4 space-y-3">
          {list.length > 0 ? (
            list.map((recipe) => <RecipeCard key={recipe.id} recipe={recipe} />)
          ) : (
            <p className="py-10 text-center text-sm text-white">{category.name} recipes coming soon!</p>
          )}
        </div>
      </section>

      <NavBar recipeId={list[0]?.id} />
    </main>
  );
}
