"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

// Top bar used on every inner screen.
// <Header />                      → logo + search box
// <Header title="Shrimp..." />    → logo + back button with a title
export default function Header({ title }) {
  const router = useRouter();

  return (
    <header className="flex items-center gap-3 px-5 pt-6">
      <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full bg-cream">
        <Image src="/images/logo/logo.png" alt="Culinary Science" width={48} height={48} />
      </div>

      {title ? (
        <button
          onClick={() => router.back()}
          className="flex flex-1 items-center gap-3 rounded bg-white px-3 py-2 text-left"
        >
          <Image src="/images/icons/icon-back-arrow.png" alt="Back" width={20} height={20} />
          <span className="text-sm font-semibold">{title}</span>
        </button>
      ) : (
        <label className="flex flex-1 items-center rounded bg-white px-3 py-2">
          <input placeholder="Search" className="w-full text-xs outline-none placeholder:text-neutral-400" />
          {/* magnifying glass */}
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="#333" strokeWidth="2" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M16.5 16.5 21 21" strokeLinecap="round" />
          </svg>
        </label>
      )}
    </header>
  );
}
