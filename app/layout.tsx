import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shinji Kato | Full-Stack Developer",
  description: "Shinji Kato builds thoughtful digital products, from polished interfaces to reliable backend systems.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Shinji Kato | Full-Stack Developer",
    description: "Engineering thoughtful digital products from interface to infrastructure.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
