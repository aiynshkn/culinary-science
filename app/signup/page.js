"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import Logo from "@/components/Logo";
import Doodles from "@/components/Doodles";
import AuthInput from "@/components/AuthInput";

export default function SignUpPage() {
  const router = useRouter();

  function handleCreate(e) {
    e.preventDefault();
    router.push("/home");
  }

  return (
    <main className="relative flex min-h-screen flex-col items-center px-6 pt-12">
      <Doodles />

      <div className="relative z-10">
        <Logo />
      </div>

      {/* The arch: very round top corners (rounded-t-[150px]) */}
      <form
        onSubmit={handleCreate}
        className="relative z-10 mt-10 flex w-full max-w-[300px] flex-1 flex-col items-center rounded-t-[150px] bg-sage-light px-8 pt-10"
      >
        {/* Profile icon */}
        <svg viewBox="0 0 24 24" className="h-16 w-16" aria-hidden="true">
          <circle cx="12" cy="12" r="11" fill="none" stroke="black" strokeWidth="1.5" />
          <circle cx="12" cy="9.5" r="3.5" fill="black" />
          <path d="M5.5 19c1.2-3 3.8-4.5 6.5-4.5s5.3 1.5 6.5 4.5" fill="black" />
        </svg>

        <div className="mt-6 w-full space-y-3">
          <AuthInput placeholder="First Name" required />
          <AuthInput placeholder="Last Name" required />
          <AuthInput type="email" placeholder="Email" required />
          <AuthInput type="password" placeholder="Password" required />
        </div>

        <button type="submit" className="mt-5 w-full rounded bg-white py-2.5 text-xs font-semibold hover:bg-cream">
          Create
        </button>

        <p className="mt-5 text-center text-[10px] font-semibold text-white">
          Already have an account ?
          <br />
          <Link href="/" className="hover:underline">
            Login !
          </Link>
        </p>

        <p className="mt-auto pb-6 pt-8 text-center font-serif text-[10px] tracking-wide text-white">
          THANKYOU FOR CHOOSING CULINARY SCIENCE AS YOUR COMPANION TO COOK YOUR BEST FOOD
        </p>
      </form>
    </main>
  );
}