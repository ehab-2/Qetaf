import type { Metadata } from "next";
import { Cairo, Amiri } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import Header from "@/components/common/Header";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "800"],
  variable: "--font-cairo",
});

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: "700",
  variable: "--font-amiri",
});

export const metadata: Metadata = {
  title: "Qetaf",
  description: "Qetaf is an e-commerce for selling high quality coffee types and accessories. Our mission is to deliver the best coffee experience to our customers.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" dir="rtl">
      <body className={cn(`${cairo.variable} ${amiri.variable}`)}>
        <Header />
        {children}
      </body>
    </html>
  );
}
