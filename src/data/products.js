import logo from '../assets/logo.png';
import conosImg from '../assets/product-conos.jpeg';
import corazonVerdeImg from '../assets/product-corazon-verde.jpeg';
import latitasGaiaImg from '../assets/product-latitas-gaia.jpeg';
import mesasQrImg from '../assets/product-mesas-qr.jpeg';
import kitSilviaImg from '../assets/product-kit-antiresaca-silvia.jpeg';
import capitanMesaImg from '../assets/product-capitan-mesa.jpeg';

export { logo };

export const categories = [
  'Kits antiresaca',
  'Kits de baño',
  'Vasos personalizados',
  'Gorras personalizadas',
  'Tazas personalizadas',
  'Mates personalizados',
  'Botellitas personalizadas',
  'Abanicos',
  'Diarios personalizados',
  'Carteles de novios',
];

export const products = [
  {
    id: 1,
    slug: 'kit-antiresaca',
    name: 'Kits antiresaca',
    category: 'Kits antiresaca',
    shortDescription: 'Presentaciones personalizadas para bodas, fiestas de 15, cumpleaños y eventos corporativos.',
    description: 'Diseñamos kits antiresaca con estética a medida para cada evento. Se pueden personalizar con nombres, fecha, frase, paleta de color y presentación según el estilo general de la celebración.',
    image: kitSilviaImg,
    gallery: [kitSilviaImg, conosImg, capitanMesaImg],
    badge: 'Más pedido',
    customizableFields: ['Nombre o frase', 'Fecha del evento', 'Paleta de colores', 'Cantidad estimada'],
  },
  {
    id: 2,
    slug: 'vasos-personalizados',
    name: 'Vasos personalizados',
    category: 'Vasos personalizados',
    shortDescription: 'Con o sin tapa, ideales para casamientos, cumpleaños, empresas y celebraciones especiales.',
    description: 'Vasos personalizados con nombres, iniciales, frases o identidad visual del evento. Se adaptan a estilos elegantes, minimalistas o más descontracturados.',
    image: corazonVerdeImg,
    gallery: [corazonVerdeImg, kitSilviaImg, conosImg],
    badge: 'Top ventas',
    customizableFields: ['Nombre o iniciales', 'Tipo de vaso', 'Color del diseño', 'Cantidad estimada'],
  },
  {
    id: 3,
    slug: 'gorras-personalizadas',
    name: 'Gorras personalizadas',
    category: 'Gorras personalizadas',
    shortDescription: 'Una opción canchera y funcional para eventos sociales, egresos, empresas y acciones promocionales.',
    description: 'Las gorras personalizadas se adaptan a diferentes estilos de evento y pueden llevar nombres, apodos, iniciales o diseño a medida según la temática.',
    image: capitanMesaImg,
    gallery: [capitanMesaImg, corazonVerdeImg, kitSilviaImg],
    badge: 'Personalizable',
    customizableFields: ['Texto o inicial', 'Color principal', 'Tipografía', 'Cantidad estimada'],
  },
  {
    id: 4,
    slug: 'tazas-personalizadas',
    name: 'Tazas personalizadas',
    category: 'Tazas personalizadas',
    shortDescription: 'Un clásico para regalar, agasajar o sumar a eventos con una impronta delicada y útil.',
    description: 'Tazas personalizadas con nombre, frase, fecha o diseño especial. Una opción versátil para eventos sociales y corporativos.',
    image: latitasGaiaImg,
    gallery: [latitasGaiaImg, corazonVerdeImg, kitSilviaImg],
    badge: 'Clásico',
    customizableFields: ['Nombre o frase', 'Estilo visual', 'Color del diseño', 'Cantidad estimada'],
  },
  {
    id: 5,
    slug: 'mates-personalizados',
    name: 'Mates personalizados',
    category: 'Mates personalizados',
    shortDescription: 'Souvenirs útiles y con mucha presencia para regalar en eventos especiales.',
    description: 'Mates personalizados con nombre, iniciales o diseño temático. Ideales para propuestas memorables y de uso diario.',
    image: capitanMesaImg,
    gallery: [capitanMesaImg, latitasGaiaImg, corazonVerdeImg],
    badge: 'Nuevo',
    customizableFields: ['Nombre o iniciales', 'Tipo de diseño', 'Combinación de colores', 'Cantidad estimada'],
  },
  {
    id: 6,
    slug: 'botellitas-personalizadas',
    name: 'Botellitas personalizadas',
    category: 'Botellitas personalizadas',
    shortDescription: 'Detalles delicados para sumar a mesas dulces, souvenirs o kits de regalo.',
    description: 'Botellitas personalizadas con etiquetas, nombres y diseño a tono con la papelería del evento.',
    image: corazonVerdeImg,
    gallery: [corazonVerdeImg, capitanMesaImg, mesasQrImg],
    badge: 'Detalle útil',
    customizableFields: ['Etiqueta personalizada', 'Color del diseño', 'Texto', 'Cantidad estimada'],
  },
  {
    id: 7,
    slug: 'abanicos',
    name: 'Abanicos',
    category: 'Abanicos',
    shortDescription: 'Perfectos para eventos al aire libre, ceremonias o fiestas de verano.',
    description: 'Abanicos personalizados para sumar funcionalidad y estética al evento. Se pueden adaptar a distintas temáticas y paletas.',
    image: conosImg,
    gallery: [conosImg, corazonVerdeImg, kitSilviaImg],
    badge: 'Ideal exterior',
    customizableFields: ['Nombre o inicial', 'Paleta del evento', 'Mensaje', 'Cantidad estimada'],
  },
  {
    id: 8,
    slug: 'kits-de-bano',
    name: 'Kits de baño',
    category: 'Kits de baño',
    shortDescription: 'Presentaciones listas para resolver con estilo un detalle súper valorado por los invitados.',
    description: 'Armamos kits de baño personalizados con diseño cuidado y presentación coherente con la identidad visual del evento.',
    image: capitanMesaImg,
    gallery: [capitanMesaImg, kitSilviaImg, corazonVerdeImg],
    badge: 'Evento completo',
    customizableFields: ['Diseño de etiquetas', 'Frases', 'Paleta del evento', 'Cantidad estimada'],
  },
  {
    id: 9,
    slug: 'diarios-personalizados',
    name: 'Diarios personalizados',
    category: 'Diarios personalizados',
    shortDescription: 'Una pieza original y súper memorable para sorprender a los invitados.',
    description: 'Creamos diarios personalizados con títulos, textos, fecha y diseño gráfico a medida para el evento.',
    image: mesasQrImg,
    gallery: [mesasQrImg, capitanMesaImg, latitasGaiaImg],
    badge: 'Original',
    customizableFields: ['Titular principal', 'Fotos o QR', 'Estilo gráfico', 'Cantidad estimada'],
  },
  {
    id: 10,
    slug: 'carteles-de-novios',
    name: 'Carteles de novios',
    category: 'Carteles de novios',
    shortDescription: 'Cartelería personalizada para acompañar la ambientación y sumar identidad al evento.',
    description: 'Carteles de novios, bienvenida o frases especiales diseñados a medida para integrarse a la estética general de la celebración.',
    image: corazonVerdeImg,
    gallery: [corazonVerdeImg, conosImg, kitSilviaImg],
    badge: 'A medida',
    customizableFields: ['Texto', 'Formato', 'Paleta del evento', 'Cantidad estimada'],
  },
];

export const featuredProducts = products.slice(0, 6);

export const homeHeroImages = {
  main: kitSilviaImg,
  secondary: capitanMesaImg,
  tertiary: corazonVerdeImg,
};

export const aboutImages = [corazonVerdeImg, capitanMesaImg];
