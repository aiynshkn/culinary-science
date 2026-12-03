import Link from "next/link";
import Header from "@/components/Header";
import Logo from "@/components/Logo";
import NavBar from "@/components/NavBar";
import Doodles from "@/components/Doodles";
import CategoryPicker from "@/components/CategoryPicker";
import { categories } from "@/data/recipes";

// Home screen: pick a cuisine.
// No "use client" here: this page only shows content, so it runs on the server.
export default function HomePage() {
  return (
    <main className="relative min-h-screen pb-28">
      <Doodles />

      <div className="relative z-10">
        <Header />

        <div className="mt-6">
          <Logo />
        </div>

        <section className="mx-auto mt-6 w-[calc(100%-3rem)] max-w-[320px] rounded-3xl bg-sage-light px-10 py-6">
          <CategoryPicker />

          <div className="mt-4 space-y-3">
            {categories.map((c) => (
              <Link
                key={c.slug}
                href={`/category/${c.slug}`}
                className="block rounded bg-white py-2 text-center text-xs font-semibold hover:bg-cream"
              >
                {c.name}
              </Link>
            ))}
          </div>
        </section>
      </div>

      <NavBar />
    </main>
  );
}
