import Image from "next/image";

// Faint kitchen doodles in the background.
// "absolute" places each one freely; "pointer-events-none" stops them blocking clicks.
const doodles = [
  { src: "/images/doodles/doodle-burger.png", className: "-left-6 top-4 w-36 -rotate-12" },
  { src: "/images/doodles/doodle-satay.png", className: "right-0 top-10 w-24 rotate-12" },
  { src: "/images/doodles/doodle-bowl.png", className: "-left-8 top-[45%] w-32" },
  { src: "/images/doodles/doodle-taco.png", className: "-right-6 bottom-24 w-36 -rotate-6" },
];

export default function Doodles() {
  return (
    <div className="pointer-events-none absolute inset-0 opacity-15">
      {doodles.map((d) => (
        <Image key={d.src} src={d.src} alt="" width={200} height={200} className={`absolute h-auto ${d.className}`} />
      ))}
    </div>
  );
}
