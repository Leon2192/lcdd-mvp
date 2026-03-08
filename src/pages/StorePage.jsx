import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import SectionHeading from '../components/SectionHeading';

export default function StorePage() {
  return (
    <div className="container section">
      <SectionHeading eyebrow="Tienda" title="Explorá el catálogo" text="Podés usar esta grilla como catálogo inicial y luego conectar filtros, CMS o backend según lo necesites." />
      <div className="product-grid">
        {products.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
    </div>
  );
}
