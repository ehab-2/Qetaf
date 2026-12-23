import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "../ui/button";

export default function Hero() {
  return (
    <section className="bg-background pt-24 pb-12 lg:pt-28 lg:pb-20">
      <div className="container grid items-center lg:grid-cols-[1fr_1.020fr] lg:gap-6">
        <div className="relative z-10 col-start-1 row-start-1 mx-auto flex w-full max-w-150 flex-col items-center px-10 text-center max-sm:-mx-4 max-sm:w-[calc(100%+2rem)] max-sm:max-w-none sm:px-20 lg:mx-0 lg:max-w-none lg:items-start lg:px-0 lg:text-start">
          <h1 className="font-display text-[25px] leading-tight mt-10 sm:mt-6  sm:text-4xl lg:text-5xl xl:text-6xl">
            قهوة مُحمّصة بعناية، تصل طازجة إلى بابك
          </h1>
          <p className="mt-3 text-[13px] leading-relaxed text-foreground/80 sm:mt-4 sm:text-lg">
            حبوب مختارة من مزارع حول العالم، تُحمّص عند الطلب وتُغلَّف في نفس
            اليوم.
          </p>

          <Link
            href="/shop"
            className={buttonVariants({
              size: "lg",
              className:
                "mt-5 inline-flex justify-center px-4 h-10 h sm:mt-7 sm:h-13! sm:px-8! sm:text-lg!",
            })}
          >
            تسوّق الآن
          </Link>
        </div>

        <div className="relative col-start-1 row-start-1 mx-auto aspect-square w-full max-w-150 max-sm:-mx-4 max-sm:w-[calc(100%+2rem)] max-sm:max-w-none lg:col-start-2 lg:max-w-150">
          <div
            className="absolute inset-[3%] rounded-full bg-card"
            aria-hidden="true"
          />
          <Image
            src="/hero-beans.webp"
            alt=""
            aria-hidden="true"
            fill
            sizes="(max-width: 639px) 100vw, 600px"
            className="object-contain lg:hidden"
            preload={true}
            fetchPriority="high"
          />

          <Image
            src="/Hero.webp"
            alt="كيس قهوة قطاف مع كوب وفلتر وحبوب قهوة"
            fill
            sizes="600px"
            className="hidden object-contain lg:block"
            preload={true}
          />
        </div>
      </div>
    </section>
  );
}
