import Image from "next/image";
import Link from "next/link";

// One white card in the recipe list: photo on the left, name on the right.
export default function RecipeCard({ recipe }) {
  return (
    <Link
      href={`/recipe/${recipe.id}`}
      className="flex items-center gap-3 rounded-3xl bg-white p-3 transition hover:scale-[1.02]"
    >
      <Image
        src={recipe.image}
        alt={recipe.name}
        width={140}
        height={100}
        className="h-[100px] w-[140px] rounded-xl object-cover"
      />
      <h2 className="flex-1 text-center font-serif text-sm uppercase leading-snug tracking-[0.12em]">
        {recipe.name}
      </h2>
    </Link>
  );
}
