import { Fraunces, Lobster_Two, Plus_Jakarta_Sans } from "next/font/google";

/**
 * Boutique Editorial Typography via next/font/google (self-hosted, zero FOUT/CLS):
 * - Fraunces: Soft optical-size editorial serif for headlines & brand moments
 * - Plus Jakarta Sans: Crisp, modern geometric sans for UI, nav, prices & body
 * - Lobster Two: Lush rounded brush-script for the iconic pink Whimsy.KE wordmark
 */
export const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

export const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const lobsterTwo = Lobster_Two({
  subsets: ["latin"],
  weight: ["700"],
  style: ["italic"],
  variable: "--font-lobster-two",
  display: "swap",
});
