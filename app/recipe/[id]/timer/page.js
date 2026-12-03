import { notFound } from "next/navigation";
import RecipeShell from "@/components/RecipeShell";
import CookingTimer from "@/components/CookingTimer";
import { recipes, getRecipe } from "@/data/recipes";

// TimerPage: /recipe/<id>/timer
export function generateStaticParams() {
  return recipes.map((r) => ({ id: r.id }));
}

export default async function TimerPage({ params }) {
  const { id } = await params;
  const recipe = getRecipe(id);
  if (!recipe) notFound();

  return (
    <RecipeShell recipe={recipe} backHref={`/recipe/${recipe.id}`} title="Cooking Timer Screen:">
      <CookingTimer startMinutes={recipe.timerMinutes} />
    </RecipeShell>
  );
}
