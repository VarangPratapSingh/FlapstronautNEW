import { Press_Start_2P, Oxanium, Quicksand, TASA_Explorer } from "next/font/google";
import "./globals.css";

const pressStart = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-press-start",
});

const oxanium = Oxanium({
  subsets: ["latin"],
  variable: "--font-oxanium",
});

const quicksand = Quicksand({
  subsets: ["latin"],
  variable: "--font-quicksand",
});

const tasa = TASA_Explorer({
  subsets: ["latin"],
  variable: "--font-tasa",
});

export const metadata = {
  title: "Flapstronaut",
  description: "Browser-Based Space Survival Game",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${pressStart.variable} ${oxanium.variable} ${quicksand.variable} ${tasa.variable}`}>
      <body>{children}</body>
    </html>
  );
}
