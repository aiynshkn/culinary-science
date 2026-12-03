import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import NavBar from "@/components/NavBar";

// Shared frame for every recipe screen:
// header with the recipe name, an off-white content area, and the nav bar.
// backHref = where the small ← arrow inside the content goes.
export default function RecipeShell({ recipe, backHref, title, children }) {
  return (
    <main className="min-h-screen pb-28">
      <Header title={recipe.name} />

      <section className="mt-5 min-h-[calc(100vh-10rem)] bg-offwhite px-4 pb-8 pt-3">
        {backHref && (
          <div className="relative flex min-h-6 items-center justify-center py-1">
            <Link href={backHref} className="absolute left-0" aria-label="Back">
              <Image src="/images/icons/icon-back-arrow.png" alt="" width={20} height={20} />
            </Link>
            {title && <h2 className="text-sm font-semibold">{title}</h2>}
          </div>
        )}
        {children}
      </section>

      <NavBar recipeId={recipe.id} />
    </main>
  );
}
