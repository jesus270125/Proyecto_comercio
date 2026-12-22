const photo = name => `/images/apurimac/${name}.webp`;

const experiencePhotos = [
  { slugs: ['choquequirao-trek', 'choquequirao-la-ciudad-sagrada'], stock: '1587595431973-160d0d94add1', images: [photo('choquequirao'), photo('choquequirao-plaza')] },
  { slugs: ['canon-apurimac'], stock: '1504280390367-361c6d9f38f4', images: [photo('canon-apurimac'), photo('rafting-apurimac')] },
  { slugs: ['turismo-vivencial-chankas'], stock: '1516026672322-bc52d61a55d5', images: [photo('sondor'), photo('andahuaylas')] },
  { slugs: ['laguna-pacucha', 'prueba-de-cobro-real-laguna-de-pacucha'], stock: '1501854140801-50d01698950b', images: [photo('pacucha'), photo('pacucha-laguna')] },
  { slugs: ['saywite-curahuasi'], stock: '1467377791767-c929b5dc9a23', images: [photo('saywite'), photo('saywite-zona')] },
];

// Solo se archivan las fichas de demostración que conservan su imagen original.
const demoStays = [
  ['casa-hacienda-abancay', '1566073771259-6a8506099945'],
  ['lodge-choquequirao', '1506905925346-21bda4d32df4'],
  ['posada-el-retamo', '1542314831-068cd1dbfeeb'],
  ['ecolodge-pacucha', '1520250497591-112f2f40a3f4'],
  ['albergue-grau', '1555854877-bab0e564b8d5'],
];

// Fotografías enlazadas a las galerías públicas de cada establecimiento.
// Las tarifas corresponden a las fuentes indicadas, por habitación o alojamiento.
const verifiedStays = [
  {
    slug: 'casa-de-salcantay', nombre: 'Casa de Salcantay', type: 'Hospedaje Rural', location: 'Cachora', district: 'San Pedro de Cachora',
    address: 'Prolongación Salkantay s/n, San Pedro de Cachora, Apurímac',
    description: 'Hospedaje familiar al inicio de la ruta a Choquequirao, con habitaciones de baño privado y vistas al nevado Padreyoc.',
    price: 80, rooms: 8, capacity: 25, featured: true, destinationSlug: 'choquequirao',
    amenities: ['WiFi', 'Baño privado', 'Agua caliente', 'Desayuno incluido', 'Terraza'],
    image: 'https://salcantay.com/wp-content/uploads/2026/08/aerial-rooms-01-1024x767.jpg',
    gallery: ['https://salcantay.com/wp-content/uploads/2026/08/room-double-01-768x1024.jpg'],
    sourceUrl: 'https://salcantay.com/', priceSource: 'https://salcantay.com/', bookingUrl: 'https://salcantay.com/#reservar', priceUnit: 'habitación / noche',
  },
  {
    slug: 'pacucha-glamping', nombre: 'Pacucha Glamping', type: 'Lodge', location: 'Andahuaylas', district: 'Pacucha',
    address: 'Contorno Laguna 52, Pacucha, Andahuaylas, Apurímac',
    description: 'Domos geodésicos y una cabaña de campo frente a la laguna de Pacucha. El domo estándar ofrece baño privado, terraza y desayuno.',
    price: 249, featured: true, destinationSlug: 'andahuaylas',
    amenities: ['Baño privado', 'Desayuno en domos', 'Terraza', 'Vista a la laguna'],
    image: 'https://www.pacuchaglamping.com/wp-content/themes/pacucha-glamping/assets/alojamientos/estandar-portada.webp',
    gallery: ['https://www.pacuchaglamping.com/wp-content/themes/pacucha-glamping/assets/conceptos/paisaje.webp'],
    sourceUrl: 'https://www.pacuchaglamping.com/', priceSource: 'https://www.pacuchaglamping.com/domo-estandar/',
    bookingUrl: 'https://www.pacuchaglamping.com/reserva-ahora/', priceUnit: 'domo / noche (2 personas)',
  },
  {
    slug: 'el-peregrino-apart-hotel', nombre: 'El Peregrino Apart Hotel', type: 'Hotel', location: 'Abancay', district: 'Abancay',
    address: 'Jr. Andrés Avelino Cáceres 390, Abancay, Apurímac',
    description: 'Apartamentos equipados de uno o más dormitorios y suites con servicios de alojamiento, restaurante y áreas de trabajo en Abancay.',
    price: 100, featured: true, destinationSlug: 'abancay',
    amenities: ['WiFi', 'Desayuno incluido', 'Restaurante', 'Estacionamiento', 'Ascensor'],
    image: 'https://aparthotelperegrino.com/wp-content/uploads/2020/11/suistes-dos-hotel-el-peregrino-abancay.jpg',
    gallery: ['https://aparthotelperegrino.com/wp-content/uploads/2020/11/restaurante-hotel-el-peregrino-abancay.jpg'],
    sourceUrl: 'https://aparthotelperegrino.com/', priceSource: 'https://aparthotelperegrino.com/wp-content/uploads/2024/06/Tarifario-Alojamiento.pdf',
    bookingUrl: 'https://aparthotelperegrino.com/', priceUnit: 'apartamento / noche',
  },
  {
    slug: 'muna-hotel-andahuaylas', nombre: 'Muña Hotel Andahuaylas', type: 'Hotel', location: 'Andahuaylas', district: 'Talavera',
    address: 'Jr. Apurímac, Talavera, Andahuaylas, Apurímac',
    description: 'Hotel con habitaciones de distintas categorías, baño privado, conexión WiFi, desayuno y recepción. Dispone de habitaciones con vista a la ciudad.',
    price: 120, featured: false, destinationSlug: 'andahuaylas',
    amenities: ['WiFi', 'Baño privado', 'Desayuno incluido', 'Recepción 24 horas', 'Estacionamiento'],
    image: 'https://xafiroreservas.com/images/hotel/201982abc5a6fc5296857cdbd07769ef.jpg',
    gallery: ['https://xafiroreservas.com/images/hotel/1ba41c891ce7f96e80c5ea7b110bfa7a.jpg'],
    sourceUrl: 'https://xafiroreservas.com/hotelmuna', priceSource: 'https://xafiroreservas.com/hotelmuna',
    bookingUrl: 'https://xafiroreservas.com/hotelmuna', priceUnit: 'habitación / noche',
  },
  {
    slug: 'hotel-de-turistas-abancay', nombre: 'Hotel de Turistas Abancay', type: 'Hotel', location: 'Abancay', district: 'Abancay',
    address: 'Av. Díaz Bárcenas 500, Abancay, Apurímac',
    description: 'Hotel histórico en el centro de Abancay, con habitaciones, jardines, piscina, restaurante y estacionamiento.',
    price: 172, featured: false, destinationSlug: 'abancay',
    amenities: ['WiFi', 'Restaurante', 'Piscina', 'Jardines', 'Estacionamiento'],
    image: 'https://img.tab.travel/businesses/qapup/cover/f8894bef-7ea2-437b-af33-b7ed4709962c_sumaq-06-10-15-00002.jpg?w=1600',
    gallery: [],
    sourceUrl: 'https://theguide.tab.travel/qapup/hotel-turistas-abancay/',
    priceSource: 'https://www.tripadvisor.com.pe/Hotel_Review-g635731-d619856-Reviews-Hotel_Turistas-Abancay_Apurimac_Region.html',
    bookingUrl: 'https://www.booking.com/hotel/pe/turistas-de-abancay.es.html', priceUnit: 'habitación / noche',
  },
];

function stayReference(slug) {
  const stay = verifiedStays.find(item => item.slug === slug);
  if (!stay) return {};
  const { sourceUrl, priceSource, bookingUrl, priceUnit } = stay;
  return { sourceUrl, priceSource, bookingUrl, priceUnit };
}

const stockImage = (value, stock) => typeof value === 'string' && value.startsWith(`https://images.unsplash.com/photo-${stock}?`);

async function migrateVerifiedCatalog(prisma, seed = false) {
  return prisma.$transaction(async tx => {
    let updatedPhotos = 0;
    const photosBySlug = new Map(experiencePhotos.flatMap(entry => entry.slugs.map(slug => [slug, entry])));
    const items = await tx.experience.findMany({
      where: { slug: { in: [...photosBySlug.keys()] } },
      select: { id: true, slug: true, image: true, gallery: true, updatedAt: true },
    });
    for (const item of items) {
      const { stock, images } = photosBySlug.get(item.slug);
      const previousGallery = Array.isArray(item.gallery) ? item.gallery : [];
      const coverChanged = stockImage(item.image, stock);
      const galleryChanged = previousGallery.some(value => stockImage(value, stock));
      if (!coverChanged && !galleryChanged) continue;
      const gallery = [...new Set([...previousGallery.filter(value => !stockImage(value, stock)), ...images.slice(1)])];
      const result = await tx.experience.updateMany({ where: { id: item.id, updatedAt: item.updatedAt }, data: {
        ...(coverChanged ? { image: images[0] } : {}), gallery,
      } });
      updatedPhotos += result.count;
    }

    const { count: archived } = await tx.accommodation.updateMany({
      where: { publicado: true, OR: demoStays.map(([slug, stock]) => ({ slug, image: { startsWith: `https://images.unsplash.com/photo-${stock}?` } })) },
      data: { publicado: false },
    });
    if (archived || seed) {
      for (const stay of verifiedStays) {
        const { destinationSlug, sourceUrl, priceSource, bookingUrl, priceUnit, ...data } = stay;
        const destination = await tx.destination.findUnique({ where: { slug: destinationSlug }, select: { id: true } });
        await tx.accommodation.upsert({ where: { slug: stay.slug }, update: {}, create: { ...data, destinationId: destination?.id } });
      }
    }
    return { updatedPhotos, archived };
  }, { timeout: 30000 });
}

module.exports = { migrateVerifiedCatalog, stayReference };
