import { Golos_Text, Literata, JetBrains_Mono } from "next/font/google";

const sans = Golos_Text({ subsets: ["latin", "cyrillic"], variable: "--face-sans" });
const display = Literata({ subsets: ["latin", "cyrillic"], variable: "--face-display" });
const mono = JetBrains_Mono({ subsets: ["latin", "cyrillic"], variable: "--face-mono", preload: false });

/** Class names for <html>. They define --face-sans, --face-display, --face-mono. */
export const fonts = [sans.variable, display.variable, mono.variable].join(" ");
