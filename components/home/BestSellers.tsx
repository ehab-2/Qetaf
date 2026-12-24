import Link from "next/link";
import ProductsGrid from "../common/ProductsGrid";
import { MdOutlineKeyboardDoubleArrowLeft } from "react-icons/md";

const bestSellers = [
  {
    slug: "qatf-blend",
    name: "توليفة قطاف",
    notes: "برازيلي + كولومبي + جواتيمالا",
    weight: "250 جم",
    price: 300,
    image: "/qatf-blend.webp",
  },
  {
    slug: "espresso",
    name: "إسبريسو",
    notes: "برازيلي + هندي، تحميص متوسط",
    weight: "250 جم",
    price: 280,
    image: "/espresso.webp",
  },
  {
    slug: "french",
    name: "قهوة فرنساوي",
    notes: "تحميص متوسط، مظبوطة للشرب بالحليب",
    weight: "250 جم",
    price: 270,
    image: "/french.webp",
  },
  {
    slug: "turkish",
    name: "قهوة تركي",
    notes: "برازيلي + إثيوبي، مطحونة ناعم",
    weight: "250 جم",
    price: 260,
    image: "/turkish.webp",
  },
];

export default function BestSellers() {
  return (
    <section className="bg-primary section-padding text-primary-foreground">
      <div className="container">
        <div className="mb-8 flex items-center justify-between gap-4 lg:mb-10">
          <h2 className="font-display text-4xl lg:text-5xl">الأكثر طلباً</h2>
          <Link
            href="/shop"
            className="flex items-center gap-1 font-bold text-[15px] sm:text-[18px] pb-1.5 text-card transition-opacity hover:opacity-75"
          >
            عرض كل المنتجات
          </Link>
        </div>

        <ProductsGrid Products={bestSellers} />
      </div>
    </section>
  );
}
