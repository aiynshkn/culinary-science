import { notFound } from "next/navigation";
import RecipeShell from "@/components/RecipeShell";
import VideoPlaceholder from "@/components/VideoPlaceholder";
import { recipes, getRecipe } from "@/data/recipes";

// TipsPage: /recipe/<id>/tips
export function generateStaticParams() {
  return recipes.map((r) => ({ id: r.id }));
}

export default async function TipsPage({ params }) {
  const { id } = await params;
  const recipe = getRecipe(id);
  if (!recipe) notFound();

  return (
    <RecipeShell recipe={recipe} backHref={`/recipe/${recipe.id}`}>
      <VideoPlaceholder recipe={recipe} />

      <h2 className="mt-3 text-center text-xs font-semibold">Tips &amp; Techniques:</h2>
      <ul className="mt-2 list-disc space-y-1 pl-4 text-[11px]">
        {recipe.tips.map((tip) => (
          <li key={tip}>{tip}</li>
        ))}
      </ul>

      <div className="mt-4 space-y-0.5 text-[11px]">
        {recipe.extraTips.map((tip) => (
          <p key={tip}>- {tip}</p>
        ))}
      </div>
    </RecipeShell>
  );
}
