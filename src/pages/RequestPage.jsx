import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useRequest } from '../components/RequestContext';

export default function RequestPage() {
  const { items, removeItem, updateQuantity, clearItems, totalItems } = useRequest();
  const [form, setForm] = useState({ fullName: '', email: '', phone: '', message: '' });

  return (
    <div className="container section request-page">
      <div className="request-layout">
        <section className="card request-card">
          <p className="eyebrow">Mi pedido</p>
          <h1>Carrito de consulta</h1>
          <p className="request-card__text">Este MVP no cobra online: el cliente deja el pedido y luego recibe contacto por mail o WhatsApp para cerrar la venta.</p>

          {items.length === 0 ? (
            <div className="empty-state empty-state--small">
              <p>Todavía no agregaste productos.</p>
              <Link className="button" to="/tienda">Ir a la tienda</Link>
            </div>
          ) : (
            <div className="request-list">
              {items.map((item) => (
                <article className="request-item" key={item.id}>
                  <img src={item.image} alt={item.name} className="request-item__image" />
                  <div className="request-item__content">
                    <div className="request-item__top">
                      <div>
                        <h3>{item.name}</h3>
                        <p>Pedido personalizado</p>
                      </div>
                      <button type="button" className="icon-button icon-button--ghost" onClick={() => removeItem(item.id)} aria-label={`Eliminar ${item.name}`}><Trash2 size={16} /></button>
                    </div>
                    <div className="quantity-control quantity-control--inline">
                      <button type="button" onClick={() => updateQuantity(item.id, item.quantity - 1)}><Minus size={16} /></button>
                      <span>{item.quantity}</span>
                      <button type="button" onClick={() => updateQuantity(item.id, item.quantity + 1)}><Plus size={16} /></button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="card request-card">
          <p className="eyebrow">Formulario</p>
          <h2>Datos para recibir respuesta</h2>
          <div className="field-grid">
            <label className="field"><span>Nombre y apellido</span><input value={form.fullName} onChange={(e) => setForm((c) => ({ ...c, fullName: e.target.value }))} placeholder="Tu nombre" /></label>
            <label className="field"><span>Email</span><input value={form.email} onChange={(e) => setForm((c) => ({ ...c, email: e.target.value }))} placeholder="tu@email.com" /></label>
            <label className="field field--full"><span>Teléfono</span><input value={form.phone} onChange={(e) => setForm((c) => ({ ...c, phone: e.target.value }))} placeholder="Ej: 11 1234 5678" /></label>
            <label className="field field--full"><span>Mensaje</span><textarea rows="5" value={form.message} onChange={(e) => setForm((c) => ({ ...c, message: e.target.value }))} placeholder="Contanos para qué evento es, fecha estimada, cantidad y cualquier detalle importante" /></label>
          </div>
          <div className="request-summary">
            <div><span>Total de ítems</span><strong>{totalItems}</strong></div>
            <button type="button" className="button button--wide" disabled={!items.length}>Enviar pedido</button>
            <button type="button" className="button button--ghost button--wide" onClick={clearItems}>Vaciar carrito</button>
          </div>
        </section>
      </div>
    </div>
  );
}
