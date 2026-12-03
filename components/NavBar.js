"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

// Bottom navigation bar, fixed to the bottom of the screen.
// recipeId decides which recipe the tips / converter / timer buttons open.
export default function NavBar({ recipeId = "shrimp-fra-diavolo" }) {
  const router = useRouter();
  const [showLogout, setShowLogout] = useState(false); // is the popup open?

  return (
    <>
      <nav className="fixed bottom-4 left-1/2 z-40 flex w-[calc(100%-2rem)] max-w-[398px] -translate-x-1/2 items-center justify-between rounded-full bg-ink px-5 py-3 shadow-lg">
        {/* Profile → home */}
        <Link href="/home" aria-label="Home">
          <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
            <circle cx="16" cy="16" r="16" fill="#BDBDBD" />
            <circle cx="16" cy="12" r="6.5" fill="#fff" />
            <path d="M5 28c2-9 20-9 22 0a16 16 0 0 1-22 0Z" fill="#fff" />
          </svg>
        </Link>

        <Link href={`/recipe/${recipeId}/tips`} aria-label="Tips and techniques">
          <Image src="/images/icons/icon-tips-lightbulb.png" alt="" width={32} height={32} />
        </Link>

        <Link href={`/recipe/${recipeId}/convert`} aria-label="Ingredient converter">
          <Image src="/images/icons/icon-calculator.png" alt="" width={32} height={32} />
        </Link>

        <Link href={`/recipe/${recipeId}/timer`} aria-label="Cooking timer">
          <Image src="/images/icons/icon-timer-clock.png" alt="" width={32} height={32} />
        </Link>

        {/* Logout opens the popup instead of going to a page */}
        <button onClick={() => setShowLogout(true)} aria-label="Log out">
          <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
            <circle cx="13" cy="9" r="7" fill="#fff" />
            <path d="M1 29c0-10 24-10 24 0Z" fill="#fff" />
            <circle cx="24" cy="24" r="7.5" fill="#fff" stroke="#555" strokeWidth="1.5" />
            <path d="M20 24h8m-3-3 3 3-3 3" fill="none" stroke="#555" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </nav>

      {/* Logout popup: only shown when showLogout is true */}
      {showLogout && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-10">
          <div className="w-full max-w-[260px] rounded-3xl bg-overlay p-6 text-center shadow-xl">
            <p className="font-serif text-lg leading-snug text-white">
              Are you sure you
              <br />
              want to log out?
            </p>
            <div className="mt-8 flex justify-center gap-6">
              <button onClick={() => router.push("/")} className="rounded bg-ink px-5 py-4 text-sm text-white hover:bg-neutral-700">
                Yes
              </button>
              <button onClick={() => setShowLogout(false)} className="rounded bg-ink px-5 py-4 text-sm text-white hover:bg-neutral-700">
                No
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
