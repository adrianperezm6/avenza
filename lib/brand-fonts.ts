import { Instrument_Serif } from "next/font/google";
import { GeistSans } from "geist/font/sans";

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

export const brandFonts = [GeistSans.variable, instrument.variable].join(" ");
