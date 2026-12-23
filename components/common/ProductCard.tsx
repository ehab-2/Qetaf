import Image from "next/image";
import { formatPrice } from "@/lib/utils";
import AddToCartButton, { type CartProduct } from "./AddToCartButton";

function ProductCard({ product }: { product: CartProduct & { slug: string } }) {
  return (
    <li>

        <div className="relative aspect-square overflow-hidden rounded-xl bg-card">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 25vw, 50vw"
            className="object-contain p-6 transition-transform"
          />
        </div>
        <h3 className="mt-4 text-base font-extrabold sm:text-xl">
          {product.name}
        </h3>
        <p className="mt-1 text-sm text-card">{product.notes}</p>


      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <span className="text-base font-semibold sm:text-lg">
          {formatPrice(product.price)}
        </span>
        <AddToCartButton product={product} />
      </div>
    </li>
  );
}

export default ProductCard;
