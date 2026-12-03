import { notFound } from "next/navigation";
import RecipeShell from "@/components/RecipeShell";
import Converter from "@/components/Converter";
import { recipes, getRecipe } from "@/data/recipes";

// ConvertPage: /recipe/<id>/convert
export function generateStaticParams() {
  return recipes.map((r) => ({ id: r.id }));
}

export default async function ConvertPage({ params }) {
  const { id } = await params;
  const recipe = getRecipe(id);
  if (!recipe) notFound();

  return (
    <RecipeShell recipe={recipe} backHref={`/recipe/${recipe.id}`} title="Ingredients conversion:">
      <Converter />
    </RecipeShell>
  );
}
