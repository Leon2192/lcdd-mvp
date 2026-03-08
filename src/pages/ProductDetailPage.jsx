import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Minus, Plus } from 'lucide-react';
import { products } from '../data/products';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const product = useMemo(() => products.find((item) => item.slug === slug), [slug]);

  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(product?.gallery?.[0] ?? product?.image);
  const [personalization, setPersonalization] = useState({ text: '', colors: '', notes: '' });

  if (!product) {
    return <div className="container section empty-state"><h2>Producto no encontrado</h2><Link to="/tienda" className="button">Volver a la tienda</Link></div>;
  }

  const whatsappMessage = encodeURIComponent(`Hola! Me interesa ${product.name}. Cantidad estimada: ${quantity}. Texto o nombre: ${personalization.text || '-'} . Colores/estilo: ${personalization.colors || '-'} . Detalles: ${personalization.notes || '-'}`);

  return (
    <div className="container section detail-page">
      <Link to="/tienda" className="back-link"><ArrowLeft size={16} /> Volver a la tienda</Link>
      <div className="detail-layout">
        <div className="detail-gallery card">
          <img src={selectedImage} alt={product.name} className="detail-gallery__main" />
          <div className="detail-gallery__thumbs">
            {product.gallery.map((image) => (
              <button type="button" key={image} className={`thumb ${selectedImage === image ? 'thumb--active' : ''}`} onClick={() => setSelectedImage(image)}>
                <img src={image} alt={product.name} />
              </button>
            ))}
          </div>
        </div>
        <div className="detail-info card">
          <span className="pill">{product.badge}</span>
          <h1>{product.name}</h1>
          <p className="detail-info__description">{product.description}</p>

          <div className="detail-box">
            <h3>Personalización</h3>
            <div className="field-grid">
              <label className="field"><span>Texto o nombre</span><input value={personalization.text} onChange={(e) => setPersonalization((c) => ({ ...c, text: e.target.value }))} placeholder="Ej: Delfi XV" /></label>
              <label className="field"><span>Colores / estilo</span><input value={personalization.colors} onChange={(e) => setPersonalization((c) => ({ ...c, colors: e.target.value }))} placeholder="Ej: blanco y celeste" /></label>
              <label className="field field--full"><span>Notas</span><textarea rows="4" value={personalization.notes} onChange={(e) => setPersonalization((c) => ({ ...c, notes: e.target.value }))} placeholder="Contanos detalles del evento, cantidades, fecha o ideas de diseño" /></label>
            </div>
          </div>

          <div className="detail-box">
            <h3>Cantidad estimada</h3>
            <div className="quantity-row">
              <div className="quantity-control">
                <button type="button" onClick={() => setQuantity((v) => Math.max(1, v - 1))}><Minus size={16} /></button>
                <span>{quantity}</span>
                <button type="button" onClick={() => setQuantity((v) => v + 1)}><Plus size={16} /></button>
              </div>
              <a href={`https://wa.me/5490000000000?text=${whatsappMessage}`} target="_blank" rel="noreferrer" className="button button--wide">Consultar por WhatsApp</a>
            </div>
          </div>

          <div className="detail-box">
            <h3>Se puede personalizar en</h3>
            <ul className="feature-list feature-list--compact">
              {product.customizableFields.map((field) => <li key={field}>{field}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
