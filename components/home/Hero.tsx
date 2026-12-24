import Link from "next/link";
import { buttonVariants } from "../ui/button";
import HeroVisual from "./HeroVisual";

export default function Hero() {
  return (
    <section className="bg-background pt-24 pb-12 lg:pt-28 lg:pb-20 overflow-hidden max-sm:pb-24">
      <div className="container grid items-center max-sm:min-h-152 lg:grid-cols-[1fr_1.020fr] lg:gap-6">
        <div className="relative z-10 col-start-1 row-start-1 mx-auto flex w-full max-w-150 flex-col items-center px-10 text-center max-sm:-mx-4 max-sm:w-[calc(100%+2rem)] max-sm:max-w-none sm:px-20 lg:mx-0 lg:max-w-none lg:items-start lg:px-0 lg:text-start">
          <h1 className="font-display leading-tight mt-10 sm:mt-6 max-sm:mt-0 max-sm:leading-[1.35] text-5xl lg:text-5xl xl:text-6xl animate-fade-up motion-reduce:animate-none">
            قهوة مُحمّصة بعناية، تصل طازجة إلى بابك
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-foreground/80 sm:mt-4 sm:text-lg max-sm:mt-5 max-sm:text-base animate-fade-up [animation-delay:150ms] motion-reduce:animate-none">
            حبوب مختارة من مزارع حول العالم، تُحمّص عند الطلب وتُغلَّف في نفس
            اليوم.
          </p>

          <Link
            href="/shop"
            className={buttonVariants({
              size: "lg",
              className:
                "mt-5 inline-flex justify-center px-4 h-10 h sm:mt-7 sm:h-13! sm:px-8! sm:text-lg! max-sm:mt-8 max-sm:h-12 max-sm:px-8 max-sm:text-base animate-fade-up [animation-delay:300ms] motion-reduce:animate-none",
            })}
          >
            تسوّق الآن
          </Link>
        </div>

        <div className="relative col-start-1 row-start-1 mx-auto aspect-square w-full max-w-150 max-sm:-mx-4 max-sm:w-[calc(100%+2rem)] max-sm:max-w-none lg:col-start-2 lg:max-w-150">
          <div
            className="absolute inset-[3%] rounded-full bg-card max-sm:-inset-[20%] animate-pop-in motion-reduce:animate-none"
            aria-hidden="true"
          />
          <HeroVisual className="absolute inset-0 hidden h-full w-full animate-pop-in [animation-delay:200ms] motion-reduce:animate-none lg:block" />
        </div>
      </div>
    </section>
  );
}
