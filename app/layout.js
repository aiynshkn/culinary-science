import { Poppins, Gilda_Display } from "next/font/google";
import "./globals.css";

// Load the two fonts from your Canva design.
// "variable" makes each font available as a CSS variable, used in globals.css.
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-poppins",
});

const gilda = Gilda_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-gilda",
});

export const metadata = {
  title: "Culinary Science",
  description: "Your companion to cook your best food",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${poppins.variable} ${gilda.variable}`}>
      <body className="font-sans antialiased">
        {/* Phone-sized column: full width on a phone, centred on a laptop */}
        <div className="relative mx-auto min-h-screen max-w-[430px] overflow-hidden bg-sage">
          {children}
        </div>
      </body>
    </html>
  );
}
