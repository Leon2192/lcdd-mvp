import { Link } from 'react-router-dom';
import { categories, featuredProducts, homeHeroImages, aboutImages } from '../data/products';
import ProductCard from '../components/ProductCard';
import SectionHeading from '../components/SectionHeading';
import CategoryPills from '../components/CategoryPills';

export default function HomePage() {
  return (
    <div className="home-page">
      <section className="hero container">
        <div className="hero__content card card--hero">
          <p className="eyebrow">Souvenirs personalizados</p>
          <h1>Detalles únicos para eventos sociales y corporativos</h1>
          <p className="hero__text">Creamos souvenirs y productos personalizados para bodas, fiestas de 15, cumpleaños, eventos empresariales y celebraciones con identidad propia.</p>
          <div className="hero__actions">
            <Link to="/tienda" className="button">Ver tienda</Link>
            <a href="#quienes-somos" className="button button--ghost">Quiénes somos</a>
          </div>
        </div>

        <div className="hero__gallery card">
          <img src={homeHeroImages.main} alt="Kits antiresaca personalizados" className="hero__main-image" />
          <div className="hero__thumb-grid">
            <img src={homeHeroImages.secondary} alt="Kits de baño personalizados" />
            <img src={homeHeroImages.tertiary} alt="Vasos personalizados" />
          </div>
        </div>
      </section>

      <section className="container section">
        <SectionHeading eyebrow="Categorías" title="Una tienda simple, visual y pensada mobile first" text="Estas son las líneas principales que hoy podés mostrar en la web como catálogo vivo." />
        <CategoryPills items={categories} />
      </section>

      <section className="container section">
        <SectionHeading eyebrow="Tienda" title="Productos destacados" text="Cada producto abre un detalle con imágenes, descripción y campos de personalización para mostrar la propuesta de forma clara." />
        <div className="product-grid">
          {featuredProducts.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
        <div className="section__center">
          <Link to="/tienda" className="button">Ver todos los productos</Link>
        </div>
      </section>

      <section className="container section" id="quienes-somos">
        <div className="about card card--about">
          <div>
            <SectionHeading eyebrow="Quiénes somos" title="Creamos souvenirs que acompañan la estética de cada evento" text="La Casa del Detalle combina diseño, personalización y presentación cuidada para transformar un souvenir en una experiencia." />
            <ul className="feature-list">
              <li>Propuestas para bodas, 15, cumpleaños, empresas y eventos sociales.</li>
              <li>Diseños personalizados según identidad visual, temática y estilo.</li>
              <li>Atención cercana para acompañar cada proyecto desde la idea hasta la entrega.</li>
            </ul>
          </div>
          <div className="about__images">
            <img src={aboutImages[0]} alt="Producto personalizado" />
            <img src={aboutImages[1]} alt="Detalles para eventos" />
          </div>
        </div>
      </section>
    </div>
  );
}
