import ProductCard from "./ProductCard";



function ProductsGrid({ Products }: { Products: any[] }) {
  return (
    <ul className="grid sm:grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
      {Products.map((product) => (
        <ProductCard key={product.slug} product={product} />
      ))}
    </ul>
  );
}

export default ProductsGrid;
