import type { Metadata } from "next";
import { Merriweather, Lora, Sacramento } from "next/font/google";
import "./globals.css";

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-merriweather",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-lora",
  display: "swap",
});

const sacramento = Sacramento({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-sacramento",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ZEITINSEL | Schönheit & Wellness-Massagen in Blaufelden",
  description:
    "Die Zeitinsel - Ihr Ankerplatz für Schönheit und Ruhe. Exklusive SOTHYS Gesichtsbehandlungen und Wellness-Massagen von Ruth-A. Schwendtner, Kosmetikerin und Wellness-Massagetherapeutin in Blaufelden.",
  keywords: [
    "Kosmetik Blaufelden",
    "Wellness Massage Blaufelden",
    "SOTHYS Institut",
    "Gesichtsbehandlung",
    "Rückenmassage",
    "Beautysalon Blaufelden",
    "Hautpflege",
    "Entspannung",
    "Ruth-A. Schwendtner",
    "Die Zeitinsel",
  ],
  authors: [{ name: "Ruth-A. Schwendtner" }],
  creator: "Die Zeitinsel",
  openGraph: {
    title: "ZEITINSEL | Schönheit & Wellness-Massagen",
    description:
      "Die Zeitinsel - Wo Zeit stehenbleibt und Entspannung beginnt. Kosmetik und Wellness-Massagen in Blaufelden.",
    url: "https://die-zeitinsel.de",
    siteName: "Die Zeitinsel",
    locale: "de_DE",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body
        className={`${merriweather.variable} ${lora.variable} ${sacramento.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
