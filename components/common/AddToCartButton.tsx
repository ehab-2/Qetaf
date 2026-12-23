"use client";

import Image from "next/image";
import { useState } from "react";
import { Minus, Plus, X } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";



const weights = [
  { label: "250 جم", multiplier: 1 },
  { label: "500 جم", multiplier: 2 },
  { label: "1 كجم", multiplier: 4 },
];

const grinds = ["حبوب كاملة", "مطحون"];

const blendTypes = ["محوجة", "سادة"];

const roastLevels = ["فاتح", "متوسط", "غامق"];

function AddToCartButton({ product }: { product: any}) {
  const [selectedWeight, setSelectedWeight] = useState(weights[0]);
  const [selectedGrind, setSelectedGrind] = useState(grinds[0]);
  const [selectedBlend, setSelectedBlend] = useState(blendTypes[0]);
  const [selectedRoast, setSelectedRoast] = useState(roastLevels[0]);
  const [quantity, setQuantity] = useState(1);

  const unitPrice = product.price * selectedWeight.multiplier;
  const totalPrice = unitPrice * quantity;

  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button
            type="button"
            variant="default"
            className="h-11 bg-background px-5 text-sm font-semibold text-foreground transition-colors hover:bg-card"
          >
            أضف للسلة
          </Button>
        }
      />
      <DialogContent
        showCloseButton={false}
        className="max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] overflow-y-auto rounded-[22px] bg-background p-0 text-foreground ring-1 ring-foreground/10 sm:max-w-[720px]"
      >
        <div className="grid sm:grid-cols-2">
          <div className="relative h-48 bg-card sm:h-auto sm:min-h-115">
            <DialogClose
              render={
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  className="absolute cursor-pointer right-4 top-4 z-10 size-9 rounded-full border border-foreground/25 text-foreground/80 hover:bg-foreground/10 hover:text-foreground"
                />
              }
            >
              <X aria-hidden="true" />
              <span className="sr-only">إغلاق</span>
            </DialogClose>

            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(min-width: 640px) 360px, 100vw"
              className="object-contain p-6 sm:p-10"
            />
          </div>

          <div className="relative flex flex-col gap-5 bg-background p-6 pt-14 sm:p-8 sm:pt-14">
            <div>
              <DialogHeader className="gap-1.5 text-right">
                <DialogTitle className="font-display text-2xl font-bold">
                  {product.name}
                </DialogTitle>
                <DialogDescription className="text-sm text-foreground/70">
                  {product.notes}
                </DialogDescription>
              </DialogHeader>
              <p className="mt-3 text-xl font-bold">{formatPrice(unitPrice)}</p>
            </div>

            <fieldset>
              <legend className="mb-2.5 text-sm font-semibold">الوزن</legend>
              <div className="flex flex-wrap gap-2">
                {weights.map((weight) => (
                  <button
                    key={weight.label}
                    type="button"
                    aria-pressed={selectedWeight.label === weight.label}
                    onClick={() => setSelectedWeight(weight)}
                    className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      selectedWeight.label === weight.label
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-foreground/15 text-foreground hover:border-primary/60"
                    }`}
                  >
                    {weight.label}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-2.5 text-sm font-semibold">الطحن</legend>
              <div className="flex flex-wrap gap-2">
                {grinds.map((grind) => (
                  <button
                    key={grind}
                    type="button"
                    aria-pressed={selectedGrind === grind}
                    onClick={() => setSelectedGrind(grind)}
                    className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      selectedGrind === grind
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-foreground/15 text-foreground hover:border-primary/60"
                    }`}
                  >
                    {grind}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-2.5 text-sm font-semibold">التحميص</legend>
              <div className="flex flex-wrap gap-2">
                {roastLevels.map((roast) => (
                  <button
                    key={roast}
                    type="button"
                    aria-pressed={selectedRoast === roast}
                    onClick={() => setSelectedRoast(roast)}
                    className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      selectedRoast === roast
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-foreground/15 text-foreground hover:border-primary/60"
                    }`}
                  >
                    {roast}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-2.5 text-sm font-semibold">التحويج</legend>
              <div className="flex flex-wrap gap-2">
                {blendTypes.map((blend) => (
                  <button
                    key={blend}
                    type="button"
                    aria-pressed={selectedBlend === blend}
                    onClick={() => setSelectedBlend(blend)}
                    className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      selectedBlend === blend
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-foreground/15 text-foreground hover:border-primary/60"
                    }`}
                  >
                    {blend}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="flex flex-row-reverse items-center justify-between gap-4">
              <div
                className="flex items-center rounded-full border border-foreground/15"
                aria-label="الكمية"
              >
                <button
                  type="button"
                  aria-label="تقليل الكمية"
                  disabled={quantity === 1}
                  onClick={() =>
                    setQuantity((current) => Math.max(1, current - 1))
                  }
                  className="flex size-9 items-center justify-center rounded-full text-foreground/70 transition-colors hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Minus size={14} aria-hidden="true" />
                </button>
                <span
                  className="min-w-8 text-center text-sm font-semibold"
                  aria-live="polite"
                >
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label="زيادة الكمية"
                  onClick={() => setQuantity((current) => current + 1)}
                  className="flex size-9 items-center justify-center rounded-full text-foreground/70 transition-colors hover:text-foreground"
                >
                  <Plus size={14} aria-hidden="true" />
                </button>
              </div>
              <span className="text-sm font-semibold">الكمية</span>
            </div>

            <DialogClose
              render={
                <Button
                  type="button"
                  className="mt-auto h-11 w-full cursor-pointer bg-primary text-base font-bold text-primary-foreground hover:bg-primary/90"
                />
              }
            >
              أضف للسلة · {formatPrice(totalPrice)}
            </DialogClose>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default AddToCartButton;
