"use client"; // needed because this page reacts to a button click (form submit)

import Link from "next/link";
import { useRouter } from "next/navigation";
import Logo from "@/components/Logo";
import Doodles from "@/components/Doodles";
import AuthInput from "@/components/AuthInput";

export default function LoginPage() {
  const router = useRouter();

  function handleLogin(e) {
    e.preventDefault(); // stop the browser from reloading the page
    // No real accounts yet, so just go to the home screen.
    router.push("/home");
  }

  return (
    <main className="relative flex min-h-screen flex-col items-center px-6 pb-6 pt-12">
      <Doodles />

      <div className="relative z-10 flex w-full flex-col items-center">
        <Logo />

        <h1 className="mt-8 text-center font-serif text-[28px] leading-tight text-white">
          HELLO !
          <br />
          WELCOME TO
          <br />
          CULINARY SCIENCE
        </h1>

        <form onSubmit={handleLogin} className="mt-8 w-full max-w-[300px] rounded-3xl bg-sage-light px-8 py-7">
          <div className="space-y-3">
            <AuthInput type="email" placeholder="Email" required />
            <AuthInput type="password" placeholder="Password" required />
          </div>

          <button type="button" className="mt-3 text-[10px] text-white hover:underline">
            Forgot Password ?
          </button>

          <label className="mt-2 flex items-center gap-2 text-[10px] text-white">
            <input type="checkbox" className="h-3 w-3 accent-sage" />
            Remember Password
          </label>

          <button type="submit" className="mt-4 w-full rounded bg-white py-2.5 text-xs font-semibold hover:bg-cream">
            Login
          </button>

          <p className="mt-5 text-center text-[10px] font-semibold text-white">
            Doesn&apos;t have an account?
            <br />
            <Link href="/signup" className="hover:underline">
              CREATE ACCOUNT
            </Link>
          </p>
        </form>
      </div>

      <p className="relative z-10 mt-auto pt-8 text-center font-serif text-[10px] tracking-wide text-white">
        THANKYOU FOR CHOOSING CULINARY SCIENCE AS YOUR COMPANION TO COOK YOUR BEST FOOD
      </p>
    </main>
  );
}
