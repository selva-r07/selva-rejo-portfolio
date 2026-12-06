import type { Metadata, Viewport } from "next";
import "./globals.css";
import { portfolio } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Selva Rejo | Data Science & Python Portfolio",
  description: "Portfolio of Selva Rejo — M.Sc. Data Science student, Python developer, and aspiring data analyst based in Chennai, India.",
  openGraph: {
    title: "Selva Rejo | Data Science & Python Portfolio",
    description: "Explore projects, skills, and experience in data science, Python, and software development.",
    type: "website"
  },
  robots: { index: true, follow: true }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080D18"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
