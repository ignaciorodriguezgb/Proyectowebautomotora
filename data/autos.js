// ============================================================
// MIAMI LUXURY MOTORS — data/autos.js
// Fuente única de verdad para todo el inventario
// ============================================================

const AUTOS = [
  {
    id: 'lamborghini-huracan-evo-2023',
    marca: 'Lamborghini',
    modelo: 'Huracán EVO',
    año: 2023,
    precio: 320000,
    km: 8500,
    motor: '5.2L V10',
    hp: 640,
    torque: '600 Nm',
    transmision: 'Automática',
    traccion: 'AWD',
    combustible: 'Nafta',
    categoria: 'supercar',
    color: 'Verde Mantis',
    puertas: 2,
    carfax: true,
    disponible: true,
    destacado: true,
    descripcion: 'El Lamborghini Huracán EVO representa la cúspide de la ingeniería italiana. Con su sistema de tracción total AWD y el software de dinámica vehicular LDVI, cada curva se convierte en una experiencia de precisión absoluta. Interior en Alcantara negro con costuras doradas, sistema de sonido Sensonum y paquete Aerodinamico.',
    imagenes: [
      'https://images.unsplash.com/photo-1621135802920-133df287f89c?w=1200&q=85',
      'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1200&q=85',
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&q=85',
      'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=1200&q=85'
    ]
  },
  {
    id: 'ferrari-sf90-stradale-2022',
    marca: 'Ferrari',
    modelo: 'SF90 Stradale',
    año: 2022,
    precio: 580000,
    km: 4200,
    motor: '4.0L V8 Biturbo Híbrido',
    hp: 986,
    torque: '800 Nm',
    transmision: 'Automática',
    traccion: 'AWD',
    combustible: 'Híbrido',
    categoria: 'supercar',
    color: 'Rosso Corsa',
    puertas: 2,
    carfax: true,
    disponible: true,
    destacado: true,
    descripcion: 'La SF90 Stradale es el Ferrari más potente de la historia de producción. Su arquitectura PHEV de tres motores eléctricos combinada con el motor V8 biturbo entrega 986 HP. Equipado con el exclusivo Assetto Fiorano Package, frenos de carbono cerámico y neumáticos Michelin Pilot Sport Cup 2.',
    imagenes: [
      'https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=1200&q=85',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&q=85',
      'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1200&q=85',
      'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1200&q=85'
    ]
  },
  {
    id: 'rolls-royce-cullinan-bb-2024',
    marca: 'Rolls-Royce',
    modelo: 'Cullinan Black Badge',
    año: 2024,
    precio: 820000,
    km: 3100,
    motor: '6.75L V12 Biturbo',
    hp: 600,
    torque: '900 Nm',
    transmision: 'Automática',
    traccion: 'AWD',
    combustible: 'Nafta',
    categoria: 'suv',
    color: 'Black Diamond',
    puertas: 4,
    carfax: true,
    disponible: true,
    destacado: true,
    descripcion: 'Cullinan Black Badge es la expresión más oscura y exclusiva del SUV ultra-lujoso de Rolls-Royce. Potenciado el V12 a 600 HP, con estrellado de techo de 1.340 LED personalizable, maletín de picnic Rolls-Royce y sistema de audio Bespoke de 18 parlantes. La definición de lujo sin compromiso.',
    imagenes: [
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&q=85',
      'https://images.unsplash.com/photo-1563720223185-11003d516935?w=1200&q=85',
      'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=1200&q=85',
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&q=85'
    ]
  },
  {
    id: 'porsche-911-gt3rs-2023',
    marca: 'Porsche',
    modelo: '911 GT3 RS',
    año: 2023,
    precio: 298000,
    km: 2800,
    motor: '4.0L Boxer Atmosférico',
    hp: 525,
    torque: '465 Nm',
    transmision: 'Automática',
    traccion: 'RWD',
    combustible: 'Nafta',
    categoria: 'supercar',
    color: 'Python Green',
    puertas: 2,
    carfax: true,
    disponible: true,
    destacado: false,
    descripcion: 'El 911 GT3 RS lleva la filosofía motorsport de Porsche a su máxima expresión callejera. Aerodinámica activa inspirada en el 911 RSR de Le Mans, transmisión PDK de doble embrague y el mítico motor boxer de 4.0L de aspiración natural.',
    imagenes: [
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&q=85',
      'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1200&q=85',
      'https://images.unsplash.com/photo-1621135802920-133df287f89c?w=1200&q=85',
      'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1200&q=85'
    ]
  },
  {
    id: 'bentley-flying-spur-2023',
    marca: 'Bentley',
    modelo: 'Flying Spur W12 S',
    año: 2023,
    precio: 315000,
    km: 14000,
    motor: '6.0L W12 Biturbo',
    hp: 659,
    torque: '900 Nm',
    transmision: 'Automática',
    traccion: 'AWD',
    combustible: 'Nafta',
    categoria: 'sedan',
    color: 'Midnight Emerald',
    puertas: 4,
    carfax: true,
    disponible: true,
    destacado: false,
    descripcion: 'El Flying Spur W12 S es el gran turismo definitivo. Combina la actuación de un súper sedán con el lujo artesanal característico de Bentley. Interior con madera Azure de 5 capas, cuero Bridge of Weir y sistema de audio Naim for Bentley de 2.200 W.',
    imagenes: [
      'https://images.unsplash.com/photo-1563720223185-11003d516935?w=1200&q=85',
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&q=85',
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&q=85',
      'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=1200&q=85'
    ]
  },
  {
    id: 'mclaren-720s-spider-2022',
    marca: 'McLaren',
    modelo: '720S Spider',
    año: 2022,
    precio: 358000,
    km: 6700,
    motor: '4.0L V8 Biturbo',
    hp: 720,
    torque: '770 Nm',
    transmision: 'Automática',
    traccion: 'RWD',
    combustible: 'Nafta',
    categoria: 'supercar',
    color: 'Papaya Spark',
    puertas: 2,
    carfax: true,
    disponible: true,
    destacado: false,
    descripcion: 'La McLaren 720S Spider convierte cada viaje en una experiencia sensorial única. La capota retráctil de cristal acústico puede operarse en movimiento hasta 50 km/h. Su monocasco de carbono Monocell II pesa solo 1.332 kg, logrando 0-100 en 2.9 segundos.',
    imagenes: [
      'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1200&q=85',
      'https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=1200&q=85',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&q=85',
      'https://images.unsplash.com/photo-1621135802920-133df287f89c?w=1200&q=85'
    ]
  },
  {
    id: 'aston-martin-db11-2022',
    marca: 'Aston Martin',
    modelo: 'DB11 AMR',
    año: 2022,
    precio: 248000,
    km: 18500,
    motor: '5.2L V12 Biturbo',
    hp: 639,
    torque: '700 Nm',
    transmision: 'Automática',
    traccion: 'RWD',
    combustible: 'Nafta',
    categoria: 'supercar',
    color: 'Quantum Silver',
    puertas: 2,
    carfax: true,
    disponible: true,
    destacado: false,
    descripcion: 'El DB11 AMR es el Gran Turismo más icónico de la era moderna. El paquete AMR suma hasta 639 CV con la misma refinación artesanal que define a Aston Martin desde 1913. Interior en cuero Wing picado con contraste naranja y panel de madera en Open Pore Grey Sycamore.',
    imagenes: [
      'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1200&q=85',
      'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=1200&q=85',
      'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1200&q=85',
      'https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=1200&q=85'
    ]
  },
  {
    id: 'mercedes-amg-g63-2024',
    marca: 'Mercedes-AMG',
    modelo: 'G 63',
    año: 2024,
    precio: 285000,
    km: 5200,
    motor: '4.0L V8 Biturbo',
    hp: 585,
    torque: '850 Nm',
    transmision: 'Automática',
    traccion: 'AWD',
    combustible: 'Nafta',
    categoria: 'suv',
    color: 'Obsidian Black',
    puertas: 4,
    carfax: true,
    disponible: true,
    destacado: false,
    descripcion: 'El G 63 AMG es el ícono por excelencia de los SUVs de lujo. Combinando la brutalidad off-road de la Clase G original con el poder del motor AMG biturbo de 4.0L. Interior en Nappa Espresso Brown, AMG Performance seats y sistema de sonido Burmester 3D de 16 parlantes.',
    imagenes: [
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&q=85',
      'https://images.unsplash.com/photo-1563720223185-11003d516935?w=1200&q=85',
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&q=85',
      'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=1200&q=85'
    ]
  },
  {
    id: 'bmw-m8-competition-2023',
    marca: 'BMW',
    modelo: 'M8 Competition Gran Coupé',
    año: 2023,
    precio: 195000,
    km: 22000,
    motor: '4.4L V8 Biturbo',
    hp: 625,
    torque: '750 Nm',
    transmision: 'Automática',
    traccion: 'AWD',
    combustible: 'Nafta',
    categoria: 'sedan',
    color: 'Frozen Black Metallic',
    puertas: 4,
    carfax: true,
    disponible: true,
    destacado: false,
    descripcion: 'El M8 Competition Gran Coupé fusiona el mundo del deporte extremo con el lujo de un gran coupé de 4 puertas. 0-100 en 3.2 segundos, frenos M de carbono cerámico, asientos M con memoria y el sistema de sonido Bowers & Wilkins Diamond.',
    imagenes: [
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&q=85',
      'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1200&q=85',
      'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=1200&q=85',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&q=85'
    ]
  },
  {
    id: 'maserati-mc20-2023',
    marca: 'Maserati',
    modelo: 'MC20',
    año: 2023,
    precio: 278000,
    km: 4800,
    motor: '3.0L V6 Biturbo',
    hp: 630,
    torque: '730 Nm',
    transmision: 'Automática',
    traccion: 'RWD',
    combustible: 'Nafta',
    categoria: 'supercar',
    color: 'Bianco Audace',
    puertas: 2,
    carfax: true,
    disponible: true,
    destacado: false,
    descripcion: 'El MC20 marca el renacimiento de Maserati en el segmento de los superautos puros. Motor Nettuno desarrollado 100% en casa, chasis de fibra de carbono y las características puertas de mariposa. Diseñado en el Centro Stile Maserati en Turín.',
    imagenes: [
      'https://images.unsplash.com/photo-1621135802920-133df287f89c?w=1200&q=85',
      'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1200&q=85',
      'https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=1200&q=85',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&q=85'
    ]
  },
  {
    id: 'porsche-panamera-turbo-s-2023',
    marca: 'Porsche',
    modelo: 'Panamera Turbo S E-Hybrid',
    año: 2023,
    precio: 225000,
    km: 11000,
    motor: '4.0L V8 Biturbo + Eléctrico',
    hp: 700,
    torque: '870 Nm',
    transmision: 'Automática',
    traccion: 'AWD',
    combustible: 'Híbrido',
    categoria: 'sedan',
    color: 'Chalk',
    puertas: 4,
    carfax: true,
    disponible: true,
    destacado: false,
    descripcion: 'La Panamera Turbo S E-Hybrid es el sedán más rápido jamás producido por Porsche. 700 CV combinados, modo eléctrico de hasta 54 km de autonomía, suspensión PDCC activa con estabilizadores activos y sistema de audio Burmester 3D High-End de 21 parlantes.',
    imagenes: [
      'https://images.unsplash.com/photo-1563720223185-11003d516935?w=1200&q=85',
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&q=85',
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&q=85',
      'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1200&q=85'
    ]
  },
  {
    id: 'lamborghini-urus-s-2024',
    marca: 'Lamborghini',
    modelo: 'Urus S',
    año: 2024,
    precio: 395000,
    km: 2100,
    motor: '4.0L V8 Biturbo',
    hp: 666,
    torque: '850 Nm',
    transmision: 'Automática',
    traccion: 'AWD',
    combustible: 'Nafta',
    categoria: 'suv',
    color: 'Nero Noctis',
    puertas: 4,
    carfax: true,
    disponible: true,
    destacado: false,
    descripcion: 'El Urus S es el Super SUV por definición. Rediseñado con un frontal más agresivo, interior totalmente renovado con pantallas duales y nuevos materiales. 0-100 en 3.5 segundos con una postura visual que no se parece a ningún otro SUV del mercado.',
    imagenes: [
      'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=1200&q=85',
      'https://images.unsplash.com/photo-1621135802920-133df287f89c?w=1200&q=85',
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&q=85',
      'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1200&q=85'
    ]
  },
  {
    id: 'ferrari-308-gts-1980',
    marca: 'Ferrari',
    modelo: '308 GTS',
    año: 1980,
    precio: 168000,
    km: 42000,
    motor: '3.0L V8 Carburado',
    hp: 214,
    torque: '265 Nm',
    transmision: 'Manual',
    traccion: 'RWD',
    combustible: 'Nafta',
    categoria: 'clasico',
    color: 'Rosso Berlinetta',
    puertas: 2,
    carfax: false,
    disponible: true,
    destacado: false,
    descripcion: 'Icónico Ferrari 308 GTS con targa roof, el mismo modelo que inmortalizó la serie Magnum P.I. Restauración completa realizada en 2021, motor revisado, pintura original Rosso Berlinetta y interior en cuero negro auténtico de época.',
    imagenes: [
      'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1200&q=85',
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&q=85',
      'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=1200&q=85',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&q=85'
    ]
  },
  {
    id: 'bentley-continental-gt-speed-2022',
    marca: 'Bentley',
    modelo: 'Continental GT Speed',
    año: 2022,
    precio: 342000,
    km: 9800,
    motor: '6.0L W12 Biturbo',
    hp: 659,
    torque: '900 Nm',
    transmision: 'Automática',
    traccion: 'AWD',
    combustible: 'Nafta',
    categoria: 'supercar',
    color: 'Ghost White',
    puertas: 2,
    carfax: true,
    disponible: true,
    destacado: false,
    descripcion: 'El Continental GT Speed es el Gran Turismo definitivo de Bentley. Con el moteur W12 en su configuración más extrema y una configuración de chasis Race trasera, ofrece la experiencia de manejo más dinámica de la historia de Bentley sin sacrificar un ápice de lujo.',
    imagenes: [
      'https://images.unsplash.com/photo-1563720223185-11003d516935?w=1200&q=85',
      'https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=1200&q=85',
      'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1200&q=85',
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&q=85'
    ]
  },
  {
    id: 'rolls-royce-ghost-2023',
    marca: 'Rolls-Royce',
    modelo: 'Ghost Extended',
    año: 2023,
    precio: 465000,
    km: 7600,
    motor: '6.75L V12 Biturbo',
    hp: 571,
    torque: '850 Nm',
    transmision: 'Automática',
    traccion: 'AWD',
    combustible: 'Nafta',
    categoria: 'sedan',
    color: 'Salamanca Blue',
    puertas: 4,
    carfax: true,
    disponible: true,
    destacado: false,
    descripcion: 'Ghost Extended lleva el Effortless Everywhere al máximo con 170 mm de largo adicional para el pasajero trasero. Planar Suspension System, iluminación arquitectónica estelar en todas las superficies y el sistema de audio Bespoke de Rolls-Royce con 18 parlantes.',
    imagenes: [
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&q=85',
      'https://images.unsplash.com/photo-1563720223185-11003d516935?w=1200&q=85',
      'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1200&q=85',
      'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=1200&q=85'
    ]
  }
];

// Helper functions
function getAutoById(id) {
  return AUTOS.find(a => a.id === id) || null;
}

function getAutosDestacados() {
  return AUTOS.filter(a => a.destacado && a.disponible);
}

function getMarcas() {
  return [...new Set(AUTOS.map(a => a.marca))].sort();
}

function getCategorias() {
  return [...new Set(AUTOS.map(a => a.categoria))];
}

function getPrecioRange() {
  const precios = AUTOS.map(a => a.precio);
  return { min: Math.min(...precios), max: Math.max(...precios) };
}

function getAñoRange() {
  const años = AUTOS.map(a => a.año);
  return { min: Math.min(...años), max: Math.max(...años) };
}

function formatPrecio(precio) {
  return `USD ${precio.toLocaleString('en-US')}`;
}

function formatKm(km) {
  return `${km.toLocaleString('en-US')} km`;
}
