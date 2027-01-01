import { BRAND_NAME } from '@/lib/brand'

const properties = [

  // ─────────────────────────────────────────────────────────────────────────
  // BUCERÁAS
  // ─────────────────────────────────────────────────────────────────────────

  {
    slug: 'villa-girasol',
    name: 'Villa Girasol',
    location: 'Bucerías',
    bedrooms: 4,
    bathrooms: 4.5,
    maxGuests: 12,
    nightlyRate: 1650,
    cleaningFee: 200,
    serviceFee: 100,
    shortDescription: 'Stunning beachfront villa in Bucerías with direct ocean access, 4 bedrooms, and space for up to 12 guests.',
    shortDescriptionEs: 'Impresionante villa frente al mar en Bucerías con acceso directo al océano, 4 habitaciones y espacio para hasta 12 huéspedes.',
    description: `Villa Girasol is ${BRAND_NAME}'s flagship Bucerías property — a magnificent beachfront estate sitting directly on the sand with unobstructed Pacific views from nearly every room. Named for the sunflowers that line its entrance, Villa Girasol radiates warmth and elegance in equal measure.

The generous open-plan living and dining area opens directly to a private pool terrace and, beyond it, the beach itself — one of the most beloved stretches of sand in all of Nayarit. Four beautifully appointed bedroom suites accommodate up to 12 guests in total comfort, each finished with high-quality linens, ensuite bathrooms, and its own character.

With Bucerías' cobblestone streets, art galleries, and renowned seafood restaurants minutes away on foot, Villa Girasol gives you total privacy and beachfront serenity with a vibrant town right at your doorstep.`,
    descriptionEs: `Villa Girasol es la propiedad insignia de ${BRAND_NAME} en Bucerías — una magnífica villa frente al mar ubicada directamente sobre la arena, con vistas al Pacífico desde casi todos los rincones. Su nombre evoca los girasoles que adornan su entrada, y la villa irradia calidez y elegancia a partes iguales.

La generosa sala y comedor de planta abierta desemboca en una terraza con alberca privada y, más allá, la playa misma — una de las franjas de arena más queridas de todo Nayarit. Cuatro suites bellamente decoradas alojan hasta 12 huéspedes con total comodidad, cada una con ropa de cama de alta calidad, baño privado y carácter propio.

Con las calles empedradas, galerías de arte y afamados restaurantes de mariscos de Bucerías a pocos pasos, Villa Girasol ofrece privacidad total y serenidad frente al mar con un pueblo vibrante a la vuelta de la esquina.`,
    amenities: ['Beachfront — Direct Beach Access', 'Private Pool', 'Ocean Views', 'Air Conditioning', 'High-Speed WiFi', 'Fully Equipped Kitchen', 'Outdoor Dining Area', 'Multiple Terraces', 'Smart TV / Streaming', 'Washer & Dryer', 'Covered Parking', 'Daily Housekeeping', 'BBQ Grill', 'Outdoor Shower', 'Concierge Service'],
    amenitiesEs: ['Frente al mar — Acceso directo a la playa', 'Alberca privada', 'Vistas al océano', 'Aire acondicionado', 'WiFi de alta velocidad', 'Cocina totalmente equipada', 'Área de comedor exterior', 'Múltiples terrazas', 'Smart TV / Streaming', 'Lavadora y secadora', 'Estacionamiento techado', 'Limpieza diaria', 'Asador', 'Regadera exterior', 'Servicio de concierge'],
    // Hand-picked first five (Marco, 2026-12-06): pool + beach, living room,
    // main bedroom, covered terrace, pool — not only pool shots. The rest follow
    // in their original order.
    images: (() => {
      const lead = [2, 15, 26, 7, 3]
      const order = [...lead, ...Array.from({length: 56}, (_, i) => i + 1).filter(n => !lead.includes(n))]
      return order.map(n => `https://res.cloudinary.com/dwutnv1bb/image/upload/girasol_${String(n).padStart(2,'0')}.jpg`)
    })(),
  },

  {
    slug: 'villa-jaguar',
    name: 'Villa Jaguar',
    location: 'Bucerías',
    bedrooms: 3,
    bathrooms: 3.5,
    maxGuests: 9,
    nightlyRate: 545,
    cleaningFee: 150,
    serviceFee: 75,
    shortDescription: 'Elegant 3-bedroom villa in the heart of Bucerías, steps from the beach, cobblestone streets, and the best dining on the coast.',
    shortDescriptionEs: 'Elegante villa de 3 habitaciones en el corazón de Bucerías, a pasos de la playa, las calles empedradas y los mejores restaurantes de la costa.',
    description: `Villa Jaguar brings together bold design and coastal elegance in one of Bucerías' most coveted neighborhoods. This three-bedroom villa for up to 9 guests is a masterclass in refined Mexican architecture — high ceilings, handcrafted details, lush gardens, and a private pool that beckons from the moment you arrive.

Each of the three suites is a retreat in its own right, appointed with premium linens, ensuite bathrooms, and thoughtful finishes that reflect the natural palette of the Pacific coast. The open kitchen and dining area flows seamlessly to the outdoor terrace, creating a space perfectly suited to long lunches, sunset cocktails, and the unhurried rhythms of a Riviera Nayarit vacation.

Villa Jaguar sits minutes from Bucerías' famous malecón, Saturday art walk, and a seafood scene that draws gourmands from across Mexico.`,
    descriptionEs: `Villa Jaguar combina diseño atrevido y elegancia costera en uno de los vecindarios más codiciados de Bucerías. Esta villa de tres habitaciones para hasta 9 huéspedes es una obra maestra de la arquitectura mexicana refinada — techos altos, detalles artesanales, jardines exuberantes y una alberca privada que invita desde el momento en que llegas.

Cada una de las tres suites es un refugio propio, con ropa de cama premium, baño privado y acabados que reflejan la paleta natural de la costa del Pacífico. La cocina y el comedor abiertos fluyen hacia la terraza exterior, creando un espacio ideal para largas comidas, cócteles al atardecer y el ritmo pausado de unas vacaciones en la Riviera Nayarit.

Villa Jaguar está a minutos del famoso malecón de Bucerías, el paseo de arte del sábado y una escena gastronómica que atrae a gourmets de todo México.`,
    amenities: ['Private Pool', 'Lush Tropical Garden', 'Air Conditioning', 'High-Speed WiFi', 'Fully Equipped Kitchen', 'Outdoor Terrace & Dining', 'Beach (2 min walk)', 'Smart TV / Streaming', 'Washer & Dryer', 'Covered Parking', 'Daily Housekeeping', 'Concierge Service', 'BBQ Grill'],
    amenitiesEs: ['Alberca privada', 'Jardín tropical exuberante', 'Aire acondicionado', 'WiFi de alta velocidad', 'Cocina totalmente equipada', 'Terraza y comedor exterior', 'Playa (2 min caminando)', 'Smart TV / Streaming', 'Lavadora y secadora', 'Estacionamiento techado', 'Limpieza diaria', 'Servicio de concierge', 'Asador'],
    // Curated order (not numeric) — cover photo stays first, then 20-33, then
    // the untouched middle (8, 11-19, 34-37), then 9-10, then 2-7 at the end.
    images: [1, 20,21,22,23,24,25,26,27,28,29,30,31,32,33, 8, 11,12,13,14,15,16,17,18,19, 34,35,36,37, 9,10, 2,3,4,5,6,7]
      .map(n => `https://res.cloudinary.com/dwutnv1bb/image/upload/jaguar_${String(n).padStart(2,'0')}.jpg`),
  },

  {
    slug: 'villa-turquesa',
    name: 'Villa Turquesa',
    location: 'Bucerías',
    bedrooms: 5,
    bathrooms: 5.5,
    maxGuests: 12,
    nightlyRate: 580,
    cleaningFee: 220,
    serviceFee: 120,
    shortDescription: 'Spectacular penthouse villa in Bucerías with 5 suites, sweeping ocean views, and resort-level amenities for groups of up to 12.',
    shortDescriptionEs: 'Espectacular villa penthouse en Bucerías con 5 suites, vistas panorámicas al océano y amenidades de resort para grupos de hasta 12 personas.',
    description: `Villa Turquesa occupies a world of its own — a spectacular penthouse-level villa in Bucerías that delivers panoramic Pacific views, five private suites, and an entertainment experience that rivals the finest boutique hotels on the coast. Named for the turquoise waters that shimmer from every terrace, this is the ultimate address for large groups and milestone celebrations.

Five elegantly appointed suites each offer king beds, ensuite bathrooms, and private access to the outdoors. The rooftop terrace is the crown jewel: a generous sky-level space with a pool, open-air lounge, and 360-degree views stretching from the Sierra Madre to the open sea.

Ideal for weddings, family reunions, milestone birthdays, and any occasion that deserves to be remembered.`,
    descriptionEs: `Villa Turquesa es un mundo aparte — una espectacular villa nivel penthouse en Bucerías que ofrece vistas panorámicas al Pacífico, cinco suites privadas y una experiencia de entretenimiento que rivaliza con los mejores hoteles boutique de la costa. Su nombre evoca las aguas turquesas que brillan desde cada terraza.

Cinco suites elegantemente decoradas ofrecen camas king, baños privados y acceso directo al exterior. La terraza en la azotea es la joya de la corona: un generoso espacio a nivel del cielo con alberca, salón al aire libre y vistas de 360 grados desde la Sierra Madre hasta el mar abierto.

Ideal para bodas, reuniones familiares, cumpleaños especiales y cualquier ocasión que merezca ser recordada.`,
    amenities: ['Penthouse Level — Panoramic Views', 'Rooftop Pool', 'Ocean & Mountain Views', 'Air Conditioning', 'High-Speed WiFi', 'Professional Kitchen', 'Rooftop Terrace & Lounge', 'Multiple Living Areas', 'Smart TV / Streaming', 'Washer & Dryer', 'Secure Parking', 'Daily Housekeeping', 'Concierge Service', 'Event-Friendly Layout'],
    amenitiesEs: ['Nivel penthouse — Vistas panorámicas', 'Alberca en azotea', 'Vistas al océano y montañas', 'Aire acondicionado', 'WiFi de alta velocidad', 'Cocina profesional', 'Terraza y salón en azotea', 'Múltiples salas de estar', 'Smart TV / Streaming', 'Lavadora y secadora', 'Estacionamiento seguro', 'Limpieza diaria', 'Servicio de concierge', 'Distribución para eventos'],
    images: Array.from({length: 45}, (_, i) => `https://res.cloudinary.com/dwutnv1bb/image/upload/turquesa_${String(i+1).padStart(2,'0')}.jpg`),
  },

  {
    slug: 'villa-pelicano',
    name: 'Villa Pelícano',
    location: 'Bucerías',
    bedrooms: 3,
    bathrooms: 3.5,
    maxGuests: 8,
    nightlyRate: 430,
    cleaningFee: 175,
    serviceFee: 90,
    shortDescription: 'Beautiful 3-bedroom villa in Bucerías with a private pool, tropical gardens, and a short walk to the beach and town center.',
    shortDescriptionEs: 'Hermosa villa de 3 habitaciones en Bucerías con alberca privada, jardines tropicales y a pocos pasos de la playa y el centro del pueblo.',
    description: `Villa Pelícano is a stunning private retreat in the heart of Bucerías — a three-bedroom villa where every detail has been curated for comfort, style, and the unhurried pace of the Mexican Pacific coast. Named for the magnificent pelicans that soar above the Nayarit coastline, this property captures the spirit of the sea in every room.

A private pool sits at the center of lush tropical gardens, creating a serene sanctuary that draws you outside from the moment you wake. The interiors blend warm Mexican craftsmanship with modern comfort — generous living spaces, a fully equipped kitchen, and bedrooms designed for genuine rest.

Bucerías' vibrant malecón, Saturday art walk, and celebrated seafood scene are a short walk away, making Villa Pelícano the ideal base for those who want the best of authentic Nayarit living.`,
    descriptionEs: `Villa Pelícano es un impresionante refugio privado en el corazón de Bucerías — una villa de tres habitaciones donde cada detalle ha sido cuidadosamente seleccionado para la comodidad, el estilo y el ritmo pausado de la costa del Pacífico mexicano. Su nombre evoca los magníficos pelícanos que surcan los cielos de Nayarit.

Una alberca privada ocupa el centro de exuberantes jardines tropicales, creando un santuario sereno que te invita a salir desde el momento en que despiertas. Los interiores combinan la artesanía mexicana con comodidades modernas — amplias salas de estar, cocina totalmente equipada y habitaciones diseñadas para el descanso genuino.

El malecón vibrante de Bucerías, el paseo de arte del sábado y la celebrada escena de mariscos están a pocos pasos, haciendo de Villa Pelícano la base ideal para quienes buscan lo mejor de la vida auténtica en Nayarit.`,
    amenities: ['Private Pool', 'Tropical Gardens', 'Air Conditioning', 'High-Speed WiFi', 'Fully Equipped Kitchen', 'Outdoor Dining & Terrace', 'Beach (walking distance)', 'Smart TV / Streaming', 'Washer & Dryer', 'Covered Parking', 'Daily Housekeeping', 'BBQ Grill', 'Concierge Service'],
    amenitiesEs: ['Alberca privada', 'Jardines tropicales', 'Aire acondicionado', 'WiFi de alta velocidad', 'Cocina totalmente equipada', 'Comedor y terraza exterior', 'Playa (a pie)', 'Smart TV / Streaming', 'Lavadora y secadora', 'Estacionamiento techado', 'Limpieza diaria', 'Asador', 'Servicio de concierge'],
    // Curated order (not numeric, hand-tweaked in several passes) — there's no
    // pelicano-03.jpg.
    images: [1,19,20,21,29,30,31,4,5,6,7,8,9,10,11,12,13,14,24,25,26,15,16,17,22,23,27,28,32,33,34,35,36,37,38,39,40,18,41,42,43,44,45,2]
      .map(n => `https://res.cloudinary.com/dwutnv1bb/image/upload/pelicano-${String(n).padStart(2,'0')}.jpg`),
  },

  {
    slug: 'villa-perico',
    name: 'Villa Perico',
    location: 'Bucerías',
    bedrooms: 3,
    bathrooms: 3,
    maxGuests: 8,
    nightlyRate: 450,
    cleaningFee: 140,
    serviceFee: 70,
    shortDescription: 'Charming 3-bedroom villa in Bucerías with a private pool, vibrant Mexican design, and an unbeatable location near beach and town.',
    shortDescriptionEs: 'Encantadora villa de 3 habitaciones en Bucerías con alberca privada, vibrante diseño mexicano e inmejorable ubicación cerca de la playa y el pueblo.',
    description: `Villa Perico is a vibrant, character-filled retreat in Bucerías — a three-bedroom villa that embodies the color, warmth, and joy of the Mexican Pacific coast. Named for the bright parrots that fill the Nayarit canopy, Villa Perico is bold, beautiful, and full of life.

The private pool and outdoor terrace are the heart of the property — a sun-drenched space perfectly designed for lazy mornings, poolside lunches, and golden-hour cocktails. Inside, the interiors are rich with handcrafted Mexican details: Talavera tiles, hand-painted accents, and artisan furnishings that make every corner a discovery.

Three comfortable suites accommodate up to 8 guests, each with their own ensuite bathroom and thoughtfully chosen finishes. Bucerías' cobblestone streets, art galleries, and world-class seafood are steps from your door.`,
    descriptionEs: `Villa Perico es un refugio vibrante y lleno de carácter en Bucerías — una villa de tres habitaciones que encarna el color, la calidez y la alegría de la costa del Pacífico mexicano. Su nombre evoca los brillantes pericos que llenan el dosel de Nayarit.

La alberca privada y la terraza exterior son el corazón de la propiedad — un espacio bañado por el sol, diseñado para mañanas tranquilas, almuerzos junto a la alberca y cócteles al atardecer. Por dentro, los interiores están llenos de detalles artesanales mexicanos: azulejos de Talavera, acentos pintados a mano y muebles artesanales que hacen de cada rincón un descubrimiento.

Tres cómodas suites alojan hasta 8 huéspedes, cada una con baño privado y acabados cuidadosamente elegidos. Las calles empedradas, galerías de arte y mariscos de clase mundial de Bucerías están a la vuelta de la esquina.`,
    amenities: ['Private Pool', 'Outdoor Terrace', 'Air Conditioning', 'High-Speed WiFi', 'Fully Equipped Kitchen', 'Mexican Artisan Décor', 'Beach (walking distance)', 'Smart TV / Streaming', 'Washer & Dryer', 'Parking', 'Daily Housekeeping', 'BBQ Grill'],
    amenitiesEs: ['Alberca privada', 'Terraza exterior', 'Aire acondicionado', 'WiFi de alta velocidad', 'Cocina totalmente equipada', 'Decoración artesanal mexicana', 'Playa (a pie)', 'Smart TV / Streaming', 'Lavadora y secadora', 'Estacionamiento', 'Limpieza diaria', 'Asador'],
    images: Array.from({length: 39}, (_, i) => `https://res.cloudinary.com/dwutnv1bb/image/upload/perico_perico_${String(i+1).padStart(2,'0')}.jpg`),
  },

  {
    slug: 'villa-zenzontle',
    name: 'Villa Zenzontle',
    location: 'Bucerías',
    bedrooms: 4,
    bathrooms: 4,
    maxGuests: 10,
    nightlyRate: 480,
    cleaningFee: 170,
    serviceFee: 85,
    shortDescription: 'Graceful 4-bedroom villa in Bucerías named for the mockingbird — a property with many faces and one consistent quality: excellence.',
    shortDescriptionEs: 'Elegante villa de 4 habitaciones en Bucerías, nombrada por el cenzontle — una propiedad con muchas facetas y una constante: la excelencia.',
    description: `Villa Zenzontle takes its name from the zenzontle — the mockingbird of Mexican legend, a bird celebrated for its ability to be many things at once. This four-bedroom villa in Bucerías lives up to its name: intimate enough for couples traveling together, spacious enough for families, elegant enough for the most discerning guests.

The property centers on a generous private pool surrounded by tropical gardens, with outdoor living spaces designed for the long, golden days that define a Riviera Nayarit vacation. The interiors balance contemporary comfort with warm Mexican character — open-plan living, a fully equipped kitchen, and four private suites that each feel like their own retreat.

Situated in a quiet neighborhood just steps from Bucerías' vibrant town center, Villa Zenzontle offers the rare combination of total peace and instant access to the best of the coast.`,
    descriptionEs: `Villa Zenzontle toma su nombre del cenzontle — el pájaro de la leyenda mexicana, celebrado por su capacidad de ser muchas cosas a la vez. Esta villa de cuatro habitaciones en Bucerías está a la altura de su nombre: íntima para parejas que viajan juntas, espaciosa para familias, elegante para los huéspedes más exigentes.

La propiedad gira en torno a una generosa alberca privada rodeada de jardines tropicales, con espacios al aire libre diseñados para los largos y dorados días que definen unas vacaciones en la Riviera Nayarit. Los interiores equilibran la comodidad contemporánea con el carácter mexicano — sala abierta, cocina totalmente equipada y cuatro suites privadas que se sienten como un refugio propio.

Ubicada en un tranquilo vecindario a pocos pasos del vibrante centro de Bucerías, Villa Zenzontle ofrece la combinación perfecta de paz total y acceso inmediato a lo mejor de la costa.`,
    amenities: ['Private Pool', 'Tropical Gardens', 'Air Conditioning', 'High-Speed WiFi', 'Fully Equipped Kitchen', 'Outdoor Living & Dining', 'Beach (walking distance)', 'Smart TV / Streaming', 'Washer & Dryer', 'Covered Parking', 'Daily Housekeeping', 'BBQ Grill', 'Concierge Service'],
    amenitiesEs: ['Alberca privada', 'Jardines tropicales', 'Aire acondicionado', 'WiFi de alta velocidad', 'Cocina totalmente equipada', 'Sala y comedor exterior', 'Playa (a pie)', 'Smart TV / Streaming', 'Lavadora y secadora', 'Estacionamiento techado', 'Limpieza diaria', 'Asador', 'Servicio de concierge'],
    images: Array.from({length: 46}, (_, i) => `https://res.cloudinary.com/dwutnv1bb/image/upload/villa-zenzontle-${String(i+1).padStart(2,'0')}.jpg`),
  },

  // ─────────────────────────────────────────────────────────────────────────
  // PUNTA MITA
  // ─────────────────────────────────────────────────────────────────────────

  {
    slug: 'palmas-8',
    name: 'Palmas 8',
    location: 'Punta Mita',
    bedrooms: 4,
    bathrooms: 4.5,
    maxGuests: 12,
    nightlyRate: 1600,
    cleaningFee: 200,
    serviceFee: 110,
    shortDescription: `Four-bedroom villa on the Punta Mita golf course, with a private pool and jacuzzi, a golf cart and the option to add access to the peninsula’s private clubs.`,
    shortDescriptionEs: `Villa de 4 habitaciones junto al campo de golf de Punta Mita, con alberca privada y jacuzzi, carrito de golf y la opción de agregar acceso a los clubes privados de la península.`,
    description: `Palmas 8 opens straight onto the golf course in Punta Mita. The lawn runs from the pool to the fairway with nothing in between, so most of what you see from the house is green grass, palms and sky.

Life here happens outdoors. The living room folds open to a covered terrace with deep sofas, a raised jacuzzi looks over the pool, and there’s a long table under the pergola beside the grill. When it’s hot, the round dining room has the same view from behind glass.

The four bedrooms sleep up to 12. The main bedroom has its own terrace overlooking the course, and there are rooms with two beds for children or friends. Warm wood shutters, pale stone and woven details run through the whole house, and there’s even a bathtub and shower open to the sky.

A golf cart is included, and it’s the best way to get around. You can also add a club membership, charged separately by the Punta Mita development, for access to its beach clubs, golf courses and tennis center. That way you can spend the morning on the sand and be back at your own pool by lunch.`,
    descriptionEs: `Palmas 8 se abre directamente al campo de golf de Punta Mita. El jardín va de la alberca al fairway sin nada de por medio, así que desde la casa ves sobre todo pasto verde, palmeras y cielo.

Aquí la vida se hace afuera. La sala se abre por completo a una terraza techada con sillones amplios, el jacuzzi elevado mira hacia la alberca y hay una mesa larga bajo la pérgola, junto al asador. Cuando hace calor, el comedor redondo tiene la misma vista detrás del cristal.

Las cuatro habitaciones alojan hasta 12 huéspedes. La principal tiene su propia terraza con vista al campo, y hay cuartos con dos camas para niños o amigos. En toda la casa hay persianas de madera cálida, piedra clara y detalles tejidos, y hasta una tina y una regadera a cielo abierto.

El carrito de golf está incluido y es la mejor forma de moverse. También puedes agregar una membresía, que el desarrollo Punta Mita cobra por separado, para entrar a sus clubes de playa, campos de golf y centro de tenis. Así puedes pasar la mañana en la playa y estar de vuelta en tu alberca a la hora de comer.`,
    amenities: ['Private Pool & Jacuzzi', 'Golf Course Views', 'Golf Cart Included', 'Gated Community', 'Air Conditioning', 'High-Speed WiFi', 'Fully Equipped Kitchen', 'Outdoor Dining & Terrace', 'Tropical Gardens', 'Smart TV / Streaming', 'Washer & Dryer', 'Covered Parking', 'Daily Housekeeping', 'Concierge Service', 'Punta Mita Club Membership (optional, extra cost)'],
    amenitiesEs: ['Alberca privada y jacuzzi', 'Vistas al campo de golf', 'Carrito de golf incluido', 'Comunidad privada', 'Aire acondicionado', 'WiFi de alta velocidad', 'Cocina totalmente equipada', 'Comedor y terraza exterior', 'Jardines tropicales', 'Smart TV / Streaming', 'Lavadora y secadora', 'Estacionamiento techado', 'Limpieza diaria', 'Servicio de concierge', 'Membresía de los clubes de Punta Mita (opcional, con costo)'],
    images: Array.from({length: 53}, (_, i) => `https://res.cloudinary.com/dwutnv1bb/image/upload/palmas_${String(i+1).padStart(2,'0')}.jpg`),
  },

  {
    slug: 'terrazas-g32',
    name: 'Las Terrazas G-32',
    location: 'Punta Mita',
    bedrooms: 5,
    bathrooms: 5.5,
    maxGuests: 12,
    nightlyRate: 800,
    cleaningFee: 250,
    serviceFee: 150,
    shortDescription: `Five-bedroom Punta Mita residence with a huge terrace above the golf course, a shared pool, a golf cart and the option to add access to the peninsula’s private clubs.`,
    shortDescriptionEs: `Residencia de 5 habitaciones en Punta Mita con una enorme terraza sobre el campo de golf, alberca compartida, carrito de golf y la opción de agregar acceso a los clubes privados de la península.`,
    description: `The terrace is the heart of Las Terrazas G-32. It’s big enough for a long dining table, a shaded lounge, a grill and a row of sunbeds, all looking out over the fairways and palm trees of Punta Mita. Breakfast tends to start there, and so does the evening.

Inside, the living room has high ceilings and glass doors that open the whole space to the view. The kitchen and dining table sit right beside it, and a second living room gives children or teenagers a place of their own.

Five bedrooms and five and a half bathrooms sleep up to 12. Several rooms have two beds and there’s a built-in bunk, which makes it an easy house for two or three families to share. Downstairs, the shared community pool is set in a garden of tall trees, with umbrellas and sunbeds along the edge.

A golf cart is included with every stay. You can also add a club membership, charged separately by the Punta Mita development, for access to its beach clubs, golf courses and tennis center, all a short ride away.`,
    descriptionEs: `La terraza es el corazón de Las Terrazas G-32. Caben una mesa larga para comer, una sala con sombra, un asador y una fila de camastros, todo con vista a los fairways y las palmeras de Punta Mita. Ahí suelen empezar los desayunos, y también las noches.

Adentro, la sala tiene techos altos y puertas de cristal que abren todo el espacio hacia la vista. La cocina y el comedor están justo al lado, y una segunda sala les da su propio lugar a los niños o adolescentes.

Cinco habitaciones y cinco baños y medio alojan hasta 12 huéspedes. Varias habitaciones tienen dos camas y hay una litera empotrada, así que es una casa fácil de compartir entre dos o tres familias. Abajo, la alberca compartida del condominio está en un jardín de árboles altos, con sombrillas y camastros a la orilla.

El carrito de golf está incluido en cada estancia. También puedes agregar una membresía, que el desarrollo Punta Mita cobra por separado, para entrar a sus clubes de playa, campos de golf y centro de tenis, todo a unos minutos.`,
    amenities: ['Shared Pool', 'Golf Course Views', 'Golf Cart Included', 'Punta Mita Club Membership (optional, extra cost)', 'Large Terrace', 'Gated Community', 'Air Conditioning', 'High-Speed WiFi', 'Gourmet Kitchen', 'Outdoor Dining', 'Tropical Gardens', 'Smart TV / Streaming', 'Washer & Dryer', 'Covered Parking', 'Daily Housekeeping', 'Concierge Service'],
    amenitiesEs: ['Alberca compartida', 'Vistas al campo de golf', 'Carrito de golf incluido', 'Membresía de los clubes de Punta Mita (opcional, con costo)', 'Terraza amplia', 'Comunidad privada', 'Aire acondicionado', 'WiFi de alta velocidad', 'Cocina gourmet', 'Comedor exterior', 'Jardines tropicales', 'Smart TV / Streaming', 'Lavadora y secadora', 'Estacionamiento techado', 'Limpieza diaria', 'Servicio de concierge'],
    images: Array.from({length: 47}, (_, i) => `https://res.cloudinary.com/dwutnv1bb/image/upload/terrazas_${String(i+1).padStart(2,'0')}.jpg`),
  },

  // ─────────────────────────────────────────────────────────────────────────
  // LA CRUZ DE HUANACAXTLE — Zantamar Complex
  // ─────────────────────────────────────────────────────────────────────────

  {
    slug: 'zantamar-205b',
    name: 'Zantamar 205B',
    location: 'La Cruz de Huanacaxtle',
    bedrooms: 2,
    bathrooms: 2,
    maxGuests: 6,
    studio: false,
    sleeping: '1 king bed · 2 queen beds · pull-out sofa',
    nightlyRate: 180,
    cleaningFee: 120,
    serviceFee: 55,
    shortDescription: 'Spacious 2-bedroom ocean-view residence in the exclusive Zantamar complex — 1 king, 2 queens, pull-out sofa, up to 6 guests.',
    shortDescriptionEs: 'Amplia residencia de 2 habitaciones con vista al océano en el exclusivo complejo Zantamar — 1 king, 2 queens, sofá cama, hasta 6 huéspedes.',
    description: `Zantamar 205B is one of the larger residences in the prestigious Zantamar complex — a two-bedroom, ocean-view retreat that comfortably accommodates up to 8 guests with a thoughtful sleeping arrangement: a master with king bed, a second bedroom with two queen beds, and a pull-out sofa in the living room.

Perched above the charming marina village of La Cruz de Huanacaxtle, the unit enjoys sweeping views of Banderas Bay from its private terrace. The Zantamar complex is known for its resort-quality pool, lush grounds, and serene atmosphere — the ideal complement to La Cruz's beloved Friday market, live music at Philo's, world-class whale watching, and some of the finest fresh seafood in Mexico.`,
    descriptionEs: `Zantamar 205B es una de las residencias más amplias del prestigioso complejo Zantamar — un refugio de dos habitaciones con vista al océano que aloja cómodamente hasta 8 huéspedes: habitación principal con cama king, segunda habitación con dos camas queen y sofá cama en la sala.

Elevada sobre el encantador pueblo marina de La Cruz de Huanacaxtle, la unidad disfruta de amplias vistas a la Bahía de Banderas desde su terraza privada. El complejo Zantamar es conocido por su alberca de calidad resort, jardines exuberantes y ambiente sereno — el complemento ideal para el querido mercado del viernes de La Cruz, la música en vivo en Philo's, el avistamiento de ballenas y algunos de los mejores mariscos frescos de México.`,
    amenities: ['Ocean View', 'Private Terrace', 'Complex Pool', '2 Bedrooms (King + 2 Queens)', 'Pull-Out Sofa', 'Air Conditioning', 'High-Speed WiFi', 'Fully Equipped Kitchen', 'Marina (walking distance)', 'Smart TV / Streaming', 'Washer & Dryer', 'Secure Parking', 'Daily Housekeeping', 'Concierge Service'],
    amenitiesEs: ['Vista al océano', 'Terraza privada', 'Alberca del complejo', '2 habitaciones (King + 2 Queens)', 'Sofá cama', 'Aire acondicionado', 'WiFi de alta velocidad', 'Cocina totalmente equipada', 'Marina (a pie)', 'Smart TV / Streaming', 'Lavadora y secadora', 'Estacionamiento seguro', 'Limpieza diaria', 'Servicio de concierge'],
    images: Array.from({length: 20}, (_, i) => `https://res.cloudinary.com/dwutnv1bb/image/upload/zantamar205_${String(i+1).padStart(2,'0')}.jpg`),
  },

  {
    slug: 'zantamar-303d',
    name: 'Zantamar 303D',
    location: 'La Cruz de Huanacaxtle',
    bedrooms: 0,
    bathrooms: 2,
    maxGuests: 4,
    studio: true,
    sleeping: '1 king bed · bunk bed',
    nightlyRate: 125,
    cleaningFee: 100,
    serviceFee: 50,
    shortDescription: 'Ocean-view studio at Zantamar in La Cruz de Huanacaxtle — king bed, bunk bed, 2 baths, up to 4 guests. Resort pool included.',
    shortDescriptionEs: 'Studio con vista al océano en Zantamar, La Cruz de Huanacaxtle — cama king, literas, 2 baños, hasta 4 huéspedes. Alberca de resort incluida.',
    description: `Zantamar 303D is a beautifully appointed ocean-view studio on the third floor of the prestigious Zantamar complex in La Cruz de Huanacaxtle. Intimate yet complete, the studio features a king bed, a bunk bed, two full bathrooms, and a private terrace with sweeping views of Banderas Bay.

The open-plan layout makes clever use of every square foot — stylish, well-equipped, and filled with natural light and ocean breeze. Access to the Zantamar complex's resort-quality pool and lush grounds is included, making every day feel like a luxury stay at a boutique Pacific hotel.

La Cruz's marina, Friday organic market, Philo's live music, and world-class whale watching are all a short walk away.`,
    descriptionEs: `Zantamar 303D es un studio bellamente decorado con vista al océano en el tercer piso del prestigioso complejo Zantamar en La Cruz de Huanacaxtle. Ántimo pero completo, el studio cuenta con cama king, literas, dos baños completos y una terraza privada con amplias vistas a la Bahía de Banderas.

La distribución de planta abierta aprovecha inteligentemente cada metro cuadrado — elegante, bien equipado y lleno de luz natural y brisa marina. El acceso a la alberca de calidad resort y los jardines del complejo Zantamar está incluido, haciendo que cada día se sienta como una estadía de lujo en un hotel boutique frente al Pacífico.

La marina de La Cruz, el mercado orgánico del viernes, la música en vivo de Philo's y el avistamiento de ballenas están a pocos pasos.`,
    amenities: ['Ocean View', 'Private Terrace', 'Complex Pool', 'King Bed + Bunk Bed', '2 Bathrooms', 'Air Conditioning', 'High-Speed WiFi', 'Fully Equipped Kitchen', 'Marina (walking distance)', 'Smart TV / Streaming', 'Washer & Dryer', 'Secure Parking', 'Daily Housekeeping'],
    amenitiesEs: ['Vista al océano', 'Terraza privada', 'Alberca del complejo', 'Cama king + literas', '2 baños', 'Aire acondicionado', 'WiFi de alta velocidad', 'Cocina totalmente equipada', 'Marina (a pie)', 'Smart TV / Streaming', 'Lavadora y secadora', 'Estacionamiento seguro', 'Limpieza diaria'],
    images: Array.from({length: 19}, (_, i) => `https://res.cloudinary.com/dwutnv1bb/image/upload/zantamar303_${String(i+1).padStart(2,'0')}.jpg`),
  },

  {
    slug: 'zantamar-304d',
    name: 'Zantamar 304D',
    location: 'La Cruz de Huanacaxtle',
    bedrooms: 0,
    bathrooms: 2,
    maxGuests: 4,
    studio: true,
    sleeping: '1 king bed · bunk bed',
    nightlyRate: 125,
    cleaningFee: 100,
    serviceFee: 50,
    shortDescription: 'Ocean-view studio at Zantamar in La Cruz de Huanacaxtle — king bed, bunk bed, 2 baths, up to 4 guests. Resort pool included.',
    shortDescriptionEs: 'Studio con vista al océano en Zantamar, La Cruz de Huanacaxtle — cama king, literas, 2 baños, hasta 4 huéspedes. Alberca de resort incluida.',
    description: `Zantamar 304D is a refined ocean-view studio on the third floor of the Zantamar complex in La Cruz de Huanacaxtle. The studio layout — king bed, bunk bed, two bathrooms, and a private terrace overlooking Banderas Bay — is designed for the couple or small group who wants the character and warmth of La Cruz with the polish of a ${BRAND_NAME} property.

The Zantamar complex's pool, gardens, and serene atmosphere provide a resort-quality backdrop, while La Cruz's famous marina, market, and seafood scene are right at your doorstep.`,
    descriptionEs: `Zantamar 304D es un refinado studio con vista al océano en el tercer piso del complejo Zantamar en La Cruz de Huanacaxtle. La distribución del studio — cama king, literas, dos baños y terraza privada con vistas a la Bahía de Banderas — está diseñada para la pareja o grupo pequeño que busca el carácter y la calidez de La Cruz con el acabado de una propiedad ${BRAND_NAME}.

La alberca, jardines y ambiente sereno del complejo Zantamar ofrecen un entorno de calidad resort, mientras que la famosa marina, el mercado y la escena gastronómica de La Cruz están a la vuelta de la esquina.`,
    amenities: ['Ocean View', 'Private Terrace', 'Complex Pool', 'King Bed + Bunk Bed', '2 Bathrooms', 'Air Conditioning', 'High-Speed WiFi', 'Fully Equipped Kitchen', 'Marina (walking distance)', 'Smart TV / Streaming', 'Washer & Dryer', 'Secure Parking', 'Daily Housekeeping'],
    amenitiesEs: ['Vista al océano', 'Terraza privada', 'Alberca del complejo', 'Cama king + literas', '2 baños', 'Aire acondicionado', 'WiFi de alta velocidad', 'Cocina totalmente equipada', 'Marina (a pie)', 'Smart TV / Streaming', 'Lavadora y secadora', 'Estacionamiento seguro', 'Limpieza diaria'],
    images: Array.from({length: 22}, (_, i) => `https://res.cloudinary.com/dwutnv1bb/image/upload/zantamar304_${String(i+1).padStart(2,'0')}.jpg`),
  },

  {
    slug: 'zantamar-305d',
    name: 'Zantamar 305D',
    location: 'La Cruz de Huanacaxtle',
    bedrooms: 2,
    bathrooms: 2,
    maxGuests: 6,
    studio: false,
    sleeping: '1 king bed · 2 queen beds · pull-out sofa',
    nightlyRate: 180,
    cleaningFee: 120,
    serviceFee: 55,
    shortDescription: 'Spacious 2-bedroom ocean-view residence at Zantamar — 1 king, 2 queens, pull-out sofa, up to 8 guests in La Cruz de Huanacaxtle.',
    shortDescriptionEs: 'Amplia residencia de 2 habitaciones con vista al océano en Zantamar — 1 king, 2 queens, sofá cama, hasta 8 huéspedes en La Cruz de Huanacaxtle.',
    description: `Zantamar 305D is a spacious two-bedroom, ocean-view residence on the third floor of the Zantamar complex in La Cruz de Huanacaxtle. Designed for families or groups of up to 6, the unit offers a master bedroom with king bed, a second bedroom with two queen beds, a pull-out sofa in the living area, and two full bathrooms — a generous layout that rarely feels crowded.

The private terrace frames panoramic views of Banderas Bay, while the Zantamar complex's resort-quality pool and grounds provide an exceptional amenity backdrop. La Cruz's authentic village charm — the Friday market, whale watching, the marina — completes the picture.`,
    descriptionEs: `Zantamar 305D es una espaciosa residencia de dos habitaciones con vista al océano en el tercer piso del complejo Zantamar en La Cruz de Huanacaxtle. Diseñada para familias o grupos de hasta 6 personas, la unidad ofrece habitación principal con cama king, segunda habitación con dos camas queen, sofá cama en la sala y dos baños completos — una distribución generosa que rara vez se siente saturada.

La terraza privada enmarca vistas panorámicas a la Bahía de Banderas, mientras que la alberca de calidad resort y los jardines del complejo Zantamar ofrecen un entorno excepcional. El encanto auténtico del pueblo de La Cruz — el mercado del viernes, el avistamiento de ballenas, la marina — completa el cuadro.`,
    amenities: ['Ocean View', 'Private Terrace', 'Complex Pool', '2 Bedrooms (King + 2 Queens)', 'Pull-Out Sofa', 'Air Conditioning', 'High-Speed WiFi', 'Fully Equipped Kitchen', 'Marina (walking distance)', 'Smart TV / Streaming', 'Washer & Dryer', 'Secure Parking', 'Daily Housekeeping', 'Concierge Service'],
    amenitiesEs: ['Vista al océano', 'Terraza privada', 'Alberca del complejo', '2 habitaciones (King + 2 Queens)', 'Sofá cama', 'Aire acondicionado', 'WiFi de alta velocidad', 'Cocina totalmente equipada', 'Marina (a pie)', 'Smart TV / Streaming', 'Lavadora y secadora', 'Estacionamiento seguro', 'Limpieza diaria', 'Servicio de concierge'],
    images: Array.from({length: 30}, (_, i) => `https://res.cloudinary.com/dwutnv1bb/image/upload/zantamar305_${String(i+1).padStart(2,'0')}.jpg`),
  },

  {
    slug: 'zantamar-306d',
    name: 'Zantamar 306D',
    location: 'La Cruz de Huanacaxtle',
    bedrooms: 0,
    bathrooms: 2,
    maxGuests: 4,
    studio: true,
    sleeping: '1 king bed · bunk bed',
    nightlyRate: 125,
    cleaningFee: 100,
    serviceFee: 50,
    shortDescription: 'Ocean-view studio at Zantamar in La Cruz de Huanacaxtle — king bed, bunk bed, 2 baths, up to 4 guests. Resort pool included.',
    shortDescriptionEs: 'Studio con vista al océano en Zantamar, La Cruz de Huanacaxtle — cama king, literas, 2 baños, hasta 4 huéspedes. Alberca de resort incluida.',
    description: `Zantamar 306D is an ocean-view studio at the Zantamar complex in La Cruz de Huanacaxtle — a beautifully appointed retreat with a king bed, bunk bed, two bathrooms, and a private terrace with panoramic Banderas Bay views.

Compact, stylish, and complete, this studio is perfect for a couple or small family seeking the quintessential La Cruz experience at an accessible price point, with the full amenity backdrop of the Zantamar complex and ${BRAND_NAME} concierge service included.`,
    descriptionEs: `Zantamar 306D es un studio con vista al océano en el complejo Zantamar en La Cruz de Huanacaxtle — un refugio bellamente decorado con cama king, literas, dos baños y terraza privada con vistas panorámicas a la Bahía de Banderas.

Compacto, elegante y completo, este studio es perfecto para una pareja o familia pequeña que busca la experiencia quintaesencial de La Cruz a un precio accesible, con el respaldo total de las amenidades del complejo Zantamar y el servicio de concierge de ${BRAND_NAME} incluidos.`,
    amenities: ['Ocean View', 'Private Terrace', 'Complex Pool', 'King Bed + Bunk Bed', '2 Bathrooms', 'Air Conditioning', 'High-Speed WiFi', 'Fully Equipped Kitchen', 'Marina (walking distance)', 'Smart TV / Streaming', 'Washer & Dryer', 'Secure Parking', 'Daily Housekeeping'],
    amenitiesEs: ['Vista al océano', 'Terraza privada', 'Alberca del complejo', 'Cama king + literas', '2 baños', 'Aire acondicionado', 'WiFi de alta velocidad', 'Cocina totalmente equipada', 'Marina (a pie)', 'Smart TV / Streaming', 'Lavadora y secadora', 'Estacionamiento seguro', 'Limpieza diaria'],
    images: Array.from({length: 23}, (_, i) => `https://res.cloudinary.com/dwutnv1bb/image/upload/zantamar306_${String(i+1).padStart(2,'0')}.jpg`),
  },

  {
    slug: 'zantamar-403d',
    name: 'Zantamar 403D',
    location: 'La Cruz de Huanacaxtle',
    isNew: true,
    bedrooms: 0,
    bathrooms: 2,
    maxGuests: 4,
    studio: true,
    sleeping: '1 king bed · bunk bed',
    nightlyRate: 155,
    cleaningFee: 0,
    serviceFee: 0,
    shortDescription: 'Ocean-view studio at Zantamar in La Cruz de Huanacaxtle — fourth floor, king bed, bunk bed, 2 baths, up to 4 guests. Resort pool included.',
    shortDescriptionEs: 'Studio con vista al océano en Zantamar, La Cruz de Huanacaxtle — cuarto piso, cama king, literas, 2 baños, hasta 4 huéspedes. Alberca de resort incluida.',
    description: `Zantamar 403D is an ocean-view studio on the fourth floor of the prestigious Zantamar complex in La Cruz de Huanacaxtle — one floor up from its sister units, with the extra elevation bringing an even wider sweep of Banderas Bay from its private terrace. The studio features a king bed, a bunk bed, and two full bathrooms in an efficient, stylish layout that makes clever use of every square foot.

Access to the Zantamar complex's resort-quality pool and lush grounds is included, making every day feel like a luxury stay at a boutique Pacific hotel.

La Cruz's marina, Friday organic market, Philo's live music, and world-class whale watching are all a short walk away.`,
    descriptionEs: `Zantamar 403D es un studio con vista al océano en el cuarto piso del prestigioso complejo Zantamar en La Cruz de Huanacaxtle — un piso arriba de sus unidades hermanas, con la altura adicional que ofrece una vista aún más amplia de la Bahía de Banderas desde su terraza privada. El studio cuenta con cama king, literas y dos baños completos en una distribución eficiente y elegante que aprovecha cada metro cuadrado.

El acceso a la alberca de calidad resort y los jardines del complejo Zantamar está incluido, haciendo que cada día se sienta como una estadía de lujo en un hotel boutique frente al Pacífico.

La marina de La Cruz, el mercado orgánico del viernes, la música en vivo de Philo's y el avistamiento de ballenas están a pocos pasos.`,
    amenities: ['Ocean View', 'Private Terrace', 'Complex Pool', 'King Bed + Bunk Bed', '2 Bathrooms', 'Air Conditioning', 'High-Speed WiFi', 'Fully Equipped Kitchen', 'Marina (walking distance)', 'Smart TV / Streaming', 'Washer & Dryer', 'Secure Parking', 'Daily Housekeeping'],
    amenitiesEs: ['Vista al océano', 'Terraza privada', 'Alberca del complejo', 'Cama king + literas', '2 baños', 'Aire acondicionado', 'WiFi de alta velocidad', 'Cocina totalmente equipada', 'Marina (a pie)', 'Smart TV / Streaming', 'Lavadora y secadora', 'Estacionamiento seguro', 'Limpieza diaria'],
    // Curated order (not numeric) — leads with the ocean-view room shots and the
    // infinity pool, then fills in remaining room angles, ending with gym/lounge.
    images: [1, 11, 4, 2, 16, 19, 9, 8, 3, 12, 10, 13, 7, 6, 15, 5, 18, 21, 17, 14, 20, 22]
      .map(n => `https://res.cloudinary.com/dwutnv1bb/image/upload/zantamar403_${n}.jpg`),
  },

  {
    slug: 'zantamar-th7',
    name: 'Zantamar TH7',
    location: 'La Cruz de Huanacaxtle',
    bedrooms: 2,
    bathrooms: 2,
    maxGuests: 6,
    studio: false,
    sleeping: '1 king bed · 1 king bunk bed · pull-out sofa',
    nightlyRate: 220,
    cleaningFee: 160,
    serviceFee: 80,
    shortDescription: 'The crown of Zantamar — beachfront townhouse right on the sand with a private pool, 2 bedrooms, and Banderas Bay at your feet.',
    shortDescriptionEs: 'La joya de Zantamar — townhouse frente al mar directamente sobre la arena con alberca privada, 2 habitaciones y la Bahía de Banderas a tus pies.',
    description: `Zantamar TH7 is the crown jewel of the Zantamar complex — a rare beachfront townhouse sitting directly on the sand of La Cruz de Huanacaxtle with a private pool, sweeping bay views, and the kind of direct ocean access that simply doesn't exist at this price point anywhere on the Riviera Nayarit.

Two bedrooms — a master with king bed and a second room with a king-size bunk bed — plus a pull-out sofa in the living area accommodate up to 6 guests across a generous multi-level layout. Step off your private terrace directly onto the beach; walk into your private pool whenever the mood strikes.

TH7 delivers the intimacy and exclusivity of a private villa with the full amenity support of the Zantamar complex and ${BRAND_NAME} concierge service. It is, without question, the finest address in La Cruz.`,
    descriptionEs: `Zantamar TH7 es la joya de la corona del complejo Zantamar — un excepcional townhouse frente al mar ubicado directamente sobre la arena de La Cruz de Huanacaxtle, con alberca privada, amplias vistas a la bahía y el tipo de acceso directo al océano que sencillamente no existe a este precio en ningún lugar de la Riviera Nayarit.

Dos habitaciones — una principal con cama king y una segunda con literas king — más un sofá cama en la sala alojan hasta 6 huéspedes en una generosa distribución de varios niveles. Sal de tu terraza privada directamente a la playa; entra a tu alberca privada cuando el momento lo pida.

TH7 ofrece la intimidad y exclusividad de una villa privada con el respaldo completo de amenidades del complejo Zantamar y el servicio de concierge de ${BRAND_NAME}. Es, sin duda, la mejor dirección en La Cruz.`,
    amenities: ['Beachfront — Right on the Sand', 'Private Pool', 'Direct Beach Access', 'Ocean Views', 'Multi-Level Townhouse', 'King Bed + King Bunk Bed', 'Pull-Out Sofa', 'Air Conditioning', 'High-Speed WiFi', 'Fully Equipped Kitchen', 'Multiple Terraces', 'Complex Pool', 'Marina (walking distance)', 'Smart TV / Streaming', 'Washer & Dryer', 'Secure Parking', 'Daily Housekeeping', 'Concierge Service'],
    amenitiesEs: ['Frente al mar — Sobre la arena', 'Alberca privada', 'Acceso directo a la playa', 'Vistas al océano', 'Townhouse de varios niveles', 'Cama king + literas king', 'Sofá cama', 'Aire acondicionado', 'WiFi de alta velocidad', 'Cocina totalmente equipada', 'Múltiples terrazas', 'Alberca del complejo', 'Marina (a pie)', 'Smart TV / Streaming', 'Lavadora y secadora', 'Estacionamiento seguro', 'Limpieza diaria', 'Servicio de concierge'],
    images: Array.from({length: 18}, (_, i) => `https://res.cloudinary.com/dwutnv1bb/image/upload/th7_${String(i+1).padStart(2,'0')}.jpg`),
  },

  // ─────────────────────────────────────────────────────────────────────────
  // LA CRUZ DE HUANACAXTLE — ÁLIK Marina
  // ─────────────────────────────────────────────────────────────────────────

  {
    slug: 'alik-a11',
    name: 'ÁLIK Marina A11',
    location: 'La Cruz de Huanacaxtle',
    isNew: true,
    bedrooms: 2,
    bathrooms: 2,
    maxGuests: 6,
    studio: false,
    sleeping: '1 king bed · 1 queen bed · sofa bed',
    nightlyRate: 180,
    cleaningFee: 120,
    serviceFee: 55,
    shortDescription: 'Elegant 2-bedroom condo at ÁLIK Marina in La Cruz de Huanacaxtle — unobstructed marina view, rooftop infinity pool, Marriott Beach Club access, up to 6 guests.',
    shortDescriptionEs: 'Elegante condominio de 2 habitaciones en ÁLIK Marina, La Cruz de Huanacaxtle — vista despejada a la marina, alberca infinita en la azotea, acceso al Marriott Beach Club, hasta 6 huéspedes.',
    description: `ÁLIK Marina A11 is an elegant two-bedroom condo in one of La Cruz de Huanacaxtle's most exclusive developments. Modern interiors and spacious windows frame one of the best views in the building — an unobstructed look over the La Cruz marina, with boats and sailboats coming and going through the day and golden sunsets in the afternoon, all enjoyed from the living room, dining area, and private balcony.

Two comfortable bedrooms — a primary with a king bed and a second with a queen bed — plus a sofa bed in the living room sleep up to 6 guests. Both bedrooms have high-speed WiFi and Smart TVs, and a dedicated workspace makes working remotely easy. The fully equipped kitchen, with a dishwasher, oven, coffee maker, and blender, opens to the dining area and terrace.

Guests enjoy ÁLIK's rooftop infinity pool with ocean views, a gym, and access to the exclusive Marriott Beach Club for beach days. The marina, restaurants, cafés, shops, and boat trips are all steps from your door.`,
    descriptionEs: `ÁLIK Marina A11 es un elegante condominio de dos habitaciones en uno de los desarrollos más exclusivos de La Cruz de Huanacaxtle. Interiores modernos y amplios ventanales enmarcan una de las mejores vistas del edificio — una vista despejada de la marina de La Cruz, con botes y veleros que van y vienen durante el día y atardeceres dorados por la tarde, todo desde la sala, el comedor y el balcón privado.

Dos cómodas habitaciones — una principal con cama king y una segunda con cama queen — más un sofá cama en la sala alojan hasta 6 huéspedes. Ambas habitaciones cuentan con WiFi de alta velocidad y Smart TV, y un espacio de trabajo dedicado facilita trabajar a distancia. La cocina totalmente equipada, con lavavajillas, horno, cafetera y licuadora, se abre al comedor y la terraza.

Los huéspedes disfrutan de la alberca infinita en la azotea de ÁLIK con vista al océano, gimnasio y acceso al exclusivo Marriott Beach Club para pasar días de playa. La marina, restaurantes, cafés, tiendas y paseos en bote están a pocos pasos de tu puerta.`,
    amenities: ['Marina & Ocean Views', 'Rooftop Infinity Pool', 'Marriott Beach Club Access', 'Private Balcony', '2 Bedrooms (King + Queen)', 'Sofa Bed', 'Air Conditioning', 'High-Speed WiFi', 'Dedicated Workspace', 'Fully Equipped Kitchen', 'Dishwasher', 'Smart TV in Both Bedrooms', 'Washer', 'In-Unit Safe', 'Gym', 'Elevator', 'Free Parking', 'BBQ Grill', 'Marina (walking distance)'],
    amenitiesEs: ['Vista a la marina y al océano', 'Alberca infinita en la azotea', 'Acceso al Marriott Beach Club', 'Balcón privado', '2 habitaciones (King + Queen)', 'Sofá cama', 'Aire acondicionado', 'WiFi de alta velocidad', 'Espacio de trabajo', 'Cocina totalmente equipada', 'Lavavajillas', 'Smart TV en ambas habitaciones', 'Lavadora', 'Caja fuerte', 'Gimnasio', 'Elevador', 'Estacionamiento gratuito', 'Asador', 'Marina (a pie)'],
    // Uploaded under their camera names (Cloudinary added the random suffix), so
    // this lists the real IDs in display order.
    images: [
      'DSC08123_bvpkot',
      'DSC08079_cgysnx',
      'DSC08104_prehwh',
      'DSC08134_o5ymro',
      'DSC08139_epehil',
      'DSC08099_hs2if0',
      'DSC08114_1_p3d3r3',
      'DSC08083_j74dym',
      'DSC08089_bv4gc9',
      'DSC08094_kn73ow',
      'DSC08119_xq97x6',
      'DSC08128_w32wo6',
      'DSC08149_iks7rq',
      'DSC08144_kfqiz4',
      'DSC08159_z7yjwx',
      'DSC08205_dfy9sl',
      'DSC08199_ozd12t',
      'DSC08209_v8ixps',
      'DSC08218_javopg',
      'DSC08224_kcavdw',
      'DSC08109_xq5cfl',
      'DSC08194_awcuep',
      'DSC08179_bo9m0n',
      'DSC08189_kxziml',
      'DSC08184_anrzzh',
      'DSC08244_trzfi1',
      'DSC08249_lo3huc',
      'DSC08279_tx8nb0',
      'DSC08284_ru1vbc',
      'DSC08162_eqs571',
      'DSC08168_nfkqa4',
      'DSC08233_lbwstl',
      'DSC08238_1_zl5fi5',
      'DSC08074_wsqqit',
      'DSC08289_rao1kt',
    ].map(id => `https://res.cloudinary.com/dwutnv1bb/image/upload/${id}.jpg`),
  },

]

export default properties

