import {
    ZCOOL_KuaiLe,
    Space_Grotesk,
    Sorts_Mill_Goudy,
    Newsreader
} from "next/font/google";

// Primary font - ZCOOL KuaLE
export const zcoolKuaile = ZCOOL_KuaiLe({
    subsets: ["latin"],
    weight: ["400"],
    variable: "--font-zcool-kuaile",
});

// Fallback fonts for different use cases
export const spaceGrotesk = Space_Grotesk({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
    variable: "--font-space-grotesk",
});

export const sortsMillGoudy = Sorts_Mill_Goudy({
    subsets: ["latin"],
    weight: ["400"],
    variable: "--font-sorts-mill-goudy",
});

export const newsreader = Newsreader({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
    variable: "--font-newsreader",
});