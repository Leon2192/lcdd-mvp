import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <Link to={`/producto/${product.slug}`} className="product-card__image-link">
        <img src={product.image} alt={product.name} className="product-card__image" />
      </Link>
      <div className="product-card__body">
        <span className="pill">{product.badge}</span>
        <h3><Link to={`/producto/${product.slug}`}>{product.name}</Link></h3>
        <p>{product.shortDescription}</p>
        <Link to={`/producto/${product.slug}`} className="button button--ghost">Ver detalle</Link>
      </div>
    </article>
  );
}
