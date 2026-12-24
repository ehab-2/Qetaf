import Image from "next/image";

// x, y, rotation, scale, animation duration (s), delay (s)
const beans = [
  [790, 235, 35, 1, 5, 0],
  [135, 250, -25, 1.2, 6, -2],
  [815, 700, -40, 1.1, 5.5, -1],
];

export default function HeroVisual({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <Image
        src="/coffee-pot.webp"
        alt="موكا بوت وفنجان قهوة"
        width={665}
        height={616}
        sizes="(min-width: 64rem) 450px, 1px"
        loading="eager"
        className="absolute left-[13%] top-[21.11%] h-auto w-[73.89%]"
      />

      <svg
        viewBox="0 10 900 900"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {beans.map(([x, y, r, scale, dur, delay]) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${r}) scale(${scale})`}>
            <g
              className="origin-center animate-bean-float [transform-box:fill-box] motion-reduce:animate-none"
              style={{ animationDuration: `${dur}s`, animationDelay: `${delay}s` }}
            >
              <ellipse rx="30" ry="42" fill="#7d4c30" stroke="#2b160d" strokeWidth="5" />
              <path d="M3 -34 C-16 -14 16 12 -3 34" fill="none" stroke="#2b160d" strokeWidth="5" strokeLinecap="round" />
            </g>
          </g>
        ))}
      </svg>
    </div>
  );
}