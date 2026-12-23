"use client";

import { Pages, Routes } from "@/constants/enums";
import { Menu, ShoppingBag, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { buttonVariants } from "../ui/button";
import Image from "next/image";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const links = [
    { name: "الرئيسية", href: Routes.ROOT },
    { name: "المتجر", href: Routes.SHOP },
    { name: "قصتنا", href: Routes.ABOUT },
  ];
  const loginHref = `/${Routes.AUTH}/${Pages.LOGIN}`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-background">
      <div className="container flex flex-wrap items-center justify-between py-3">
        <Link href={Routes.ROOT} aria-label="Home">
          <Image
            src="/Logo.webp"
            alt="Logo"
            width={355}
            height={263}
            sizes="72px"
            preload={true}
            className="h-12 w-auto object-contain"
          />
        </Link>

        <div className="flex items-center gap-3 md:order-3">
          <div className="hidden md:block">
            <Link
              href={loginHref}
              className={`${buttonVariants({ size: "lg" })} px-6! font-semibold`}
            >
              تسجيل الدخول
            </Link>
          </div>

          <Link
            href={`/${Routes.CART}`}
            aria-label="Cart"
            className={`${buttonVariants({ size: "lg" })} rounded-full! inline-flex size-10 items-center justify-center bg-primary text-primary-foreground`}
          >
            <ShoppingBag size={20} aria-hidden="true" />
          </Link>

          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-md md:hidden"
            aria-label={
              isMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={isMenuOpen}
            aria-controls="primary-navigation"
            onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
          >
            {isMenuOpen ? (
              <X aria-hidden="true" />
            ) : (
              <Menu aria-hidden="true" />
            )}
          </button>
        </div>

        <nav
          id="primary-navigation"
          className={`grid w-full transition-[grid-template-rows,opacity,transform,visibility] duration-150 ease-out md:order-2 md:block md:w-auto md:visible md:opacity-100 md:translate-y-0 ${
            isMenuOpen
              ? "grid-rows-[1fr] opacity-100 visible translate-y-0"
              : "grid-rows-[0fr] opacity-0 invisible -translate-y-3"
          }`}
        >
          <div className="overflow-hidden md:overflow-visible">
            <ul className="flex flex-col gap-4 pt-4 md:flex-row md:items-center md:gap-9 md:pt-0">
              {links.map((link) => (
                <li
                  className="border-b border-border md:border-none"
                  key={link.name}
                >
                  <Link
                    className="block w-full font-semibold text-foreground transition-opacity duration-200 hover:opacity-75"
                    href={`/${link.href}`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}

              <li className="pb-4 md:hidden">
                <Link
                  href={loginHref}
                  onClick={() => setIsMenuOpen(false)}
                  className={`${buttonVariants({ size: "lg" })} w-full font-semibold`}
                >
                  تسجيل الدخول
                </Link>
              </li>
            </ul>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Header;
