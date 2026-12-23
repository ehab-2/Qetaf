import { Routes } from "@/constants/enums";
import { cacheLife } from "next/cache";
import Image from "next/image";
import Link from "next/link";

async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background py-8 text-foreground">
      <div className="container flex flex-col items-center gap-6 md:flex-row md:justify-between">
        <Link href={`/${Routes.ROOT}`} aria-label="الصفحة الرئيسية">
          <Image
            src="/Logo.webp"
            alt="Logo"
            width={355}
            height={263}
            sizes="72px"
            className="h-12 w-auto object-contain"
          />
        </Link>

        <p className="text-sm text-foreground/70">
          © <CurrentYear /> قطاف. جميع الحقوق محفوظة.
        </p>
      </div>
    </footer>
  );
}
