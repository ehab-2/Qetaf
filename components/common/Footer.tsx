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
          <p className="font-display text-4xl">قِطَاف</p>
        </Link>

        <p className="text-sm text-foreground/70">
          © <CurrentYear /> قطاف. جميع الحقوق محفوظة.
        </p>
      </div>
    </footer>
  );
}
