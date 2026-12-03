import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import RecipeShell from "@/components/RecipeShell";
import { recipes, getRecipe } from "@/data/recipes";

// RecipePage: /recipe/shrimp-fra-diavolo, /recipe/traditional-lasagna, ...
export function generateStaticParams() {
  return recipes.map((r) => ({ id: r.id }));
}

export default async function RecipePage({ params }) {
  const { id } = await params;
  const recipe = getRecipe(id);
  if (!recipe) notFound();

  return (
    <RecipeShell recipe={recipe}>
      <div className="flex gap-3">
        {/* Small photo → video page */}
        <Link href={`/recipe/${recipe.id}/video`} className="w-16 shrink-0 text-center">
          <Image src={recipe.image} alt={recipe.name} width={64} height={64} className="h-16 w-16 rounded object-cover" />
          <span className="mt-1 block text-[9px] font-semibold leading-tight">Click Here For Video</span>
        </Link>

        <div>
          <h2 className="text-xs font-semibold">Ingredients &amp; Instruction:</h2>
          <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[11px] font-medium">
            {recipe.ingredients.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <ul className="mt-5 list-disc space-y-1 pl-4 text-[11px]">
        {recipe.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ul>
    </RecipeShell>
  );
}
