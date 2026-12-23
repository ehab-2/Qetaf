export { cn } from "cn";

export const formatPrice = (price: number) => {
  return new Intl.NumberFormat("ar-EG-u-nu-latn", { currency: "EGP", style: "currency", minimumFractionDigits: 0,}).format(
    price,
  );
};
