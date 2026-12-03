import { notFound } from "next/navigation";
import RecipeShell from "@/components/RecipeShell";
import VideoPlaceholder from "@/components/VideoPlaceholder";
import { recipes, getRecipe } from "@/data/recipes";

// VideoPage: /recipe/<id>/video
export function generateStaticParams() {
  return recipes.map((r) => ({ id: r.id }));
}

export default async function VideoPage({ params }) {
  const { id } = await params;
  const recipe = getRecipe(id);
  if (!recipe) notFound();

  return (
    <RecipeShell recipe={recipe} backHref={`/recipe/${recipe.id}`}>
      <VideoPlaceholder recipe={recipe} />

      <h2 className="mt-3 text-center text-xs font-semibold">Ingredients &amp; Instruction:</h2>
      <ul className="mt-2 list-disc space-y-1 pl-4 text-[11px]">
        {recipe.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ul>
    </RecipeShell>
  );
}
