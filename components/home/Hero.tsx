import Link from "next/link";
import { buttonVariants } from "../ui/button";
import HeroVisual from "./HeroVisual";

export default function Hero() {
  return (
    <section className="overflow-hidden bg-background pt-20 pb-14 lg:pt-28 lg:pb-20">
      <div className="container grid min-h-152 items-center sm:min-h-0 lg:grid-cols-[1fr_1.02fr] lg:gap-6">
        <div className="relative z-10 col-start-1 row-start-1 mx-auto flex w-full flex-col items-center text-center sm:max-w-180 sm:px-12 lg:mx-0 lg:max-w-none lg:items-start lg:px-0 lg:text-start">
          <h1 className="font-display text-5xl leading-[1.35] animate-fade-up motion-reduce:animate-none sm:mt-6 sm:leading-tight xl:text-6xl">
            قهوة مُحمّصة بعناية، تصل طازجة إلى بابك
          </h1>
          <p className="mt-5 text-base leading-relaxed text-foreground/80 animate-fade-up [animation-delay:150ms] motion-reduce:animate-none sm:mt-4 sm:text-lg">
            حبوب مختارة من مزارع حول العالم، تُحمّص عند الطلب وتُغلَّف في نفس
            اليوم.
          </p>

          <Link
            href="/shop"
            className={buttonVariants({
              size: "lg",
              className:
                "mt-8 h-12 px-8 text-base animate-fade-up [animation-delay:300ms] motion-reduce:animate-none sm:mt-7 sm:h-13 sm:text-lg",
            })}
          >
            تسوّق الآن
          </Link>
        </div>

        <div className="relative col-start-1 row-start-1 -mx-4 aspect-square w-[calc(100%+2rem)] sm:mx-auto sm:w-full sm:max-w-150 lg:col-start-2">
          <div
            className="absolute -inset-[20%] rounded-full bg-card animate-pop-in motion-reduce:animate-none sm:inset-[3%]"
            aria-hidden="true"
          />
          <HeroVisual className="absolute inset-0 hidden h-full w-full animate-pop-in [animation-delay:200ms] motion-reduce:animate-none lg:block" />
        </div>
      </div>
    </section>
  );
}
