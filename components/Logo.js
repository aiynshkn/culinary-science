import Image from "next/image";

// The cream box with your logo inside. Use <Logo /> on any page.
export default function Logo() {
  return (
    <div className="mx-auto flex h-[150px] w-[150px] items-center justify-center rounded-3xl bg-cream shadow-sm">
      <Image src="/images/logo/logo.png" alt="Culinary Science logo" width={130} height={130} priority />
    </div>
  );
}
