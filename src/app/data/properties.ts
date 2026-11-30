import { Property } from '../core/models/property.model';

/*
  Catálogo de propiedades.
  Para agregar una nueva, copia un bloque completo { ... } y cambia los datos.
  "story" (descripción larga) y "distribution" (distribución por niveles) son opcionales:
  si no se incluyen, la página muestra 'description' y 'features'.
*/
export const PROPERTIES: Property[] = [
  {
    id: 1,
    slug: 'residencia-cascatta-doble-altura',
    title: 'Residencia con doble altura y roof garden en Cascatta',
    location: 'Cascatta, Lomas de Angelópolis, Puebla',
    zone: 'Cascatta',
    price: 7099000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 4,
    bathrooms: 3.5,
    parking: 2,
    landSize: 180,
    constructionSize: 350,
    image: 'images/propiedades/residencia-cascatta-doble-altura/principal.jpg',
    gallery: [
      'images/propiedades/residencia-cascatta-doble-altura/principal.jpg',
      'images/propiedades/residencia-cascatta-doble-altura/01-cocina-principal.jpg',
      'images/propiedades/residencia-cascatta-doble-altura/02-cocina-vista-2.jpg',
      'images/propiedades/residencia-cascatta-doble-altura/03-cocina-vista-3.jpg',
      'images/propiedades/residencia-cascatta-doble-altura/04-acceso-principal.jpg',
      'images/propiedades/residencia-cascatta-doble-altura/05-escaleras-y-area-social.jpg',
      'images/propiedades/residencia-cascatta-doble-altura/06-jardin-privado.jpg',
      'images/propiedades/residencia-cascatta-doble-altura/07-recamara-principal.jpg',
      'images/propiedades/residencia-cascatta-doble-altura/08-recamara-principal-vista-2.jpg',
      'images/propiedades/residencia-cascatta-doble-altura/09-bano-principal.jpg',
      'images/propiedades/residencia-cascatta-doble-altura/10-bano-completo.jpg',
      'images/propiedades/residencia-cascatta-doble-altura/11-bano-completo-vista-2.jpg',
      'images/propiedades/residencia-cascatta-doble-altura/12-recamara-secundaria.jpg',
      'images/propiedades/residencia-cascatta-doble-altura/13-recamara-secundaria-closet.jpg',
      'images/propiedades/residencia-cascatta-doble-altura/14-recamara-secundaria-vista-2.jpg',
      'images/propiedades/residencia-cascatta-doble-altura/15-vestidor.jpg',
      'images/propiedades/residencia-cascatta-doble-altura/16-pasillo-primer-nivel.jpg',
      'images/propiedades/residencia-cascatta-doble-altura/17-area-de-servicio.jpg',
      'images/propiedades/residencia-cascatta-doble-altura/18-roof-garden.jpg',
      'images/propiedades/residencia-cascatta-doble-altura/19-balcon.jpg'
    ],
    description: 'Residencia ubicada en Cascatta, Lomas de Angelópolis, con una distribución de tres niveles que combina amplitud, funcionalidad y espacios pensados para disfrutar cada etapa de la vida cotidiana.',
    features: [
      'Cochera techada para 2 autos',
      'Sala a doble altura',
      'Comedor',
      'Cocina integral equipada con isla y cubiertas de granito',
      'Horno y campana extractora',
      'Medio baño de visitas',
      'Jardín privado',
      'Recámara principal con vestidor, baño completo y balcón',
      '2 recámaras secundarias, cada una con baño completo',
      'Sala de TV',
      'Cuarto de servicio',
      'Roof garden techado',
      '4ª recámara',
      'Acceso controlado',
      'Caseta de vigilancia',
      'Salón de usos múltiples',
      'Área de juegos',
      'Áreas comunes'
    ],
    featured: true,
    story: {
      eyebrow: 'La residencia',
      title: 'Amplitud, diseño y espacios para disfrutar',
      paragraphs: [
        'Residencia ubicada en Cascatta, Lomas de Angelópolis, diseñada para combinar amplitud, funcionalidad y una experiencia residencial contemporánea.',
        'La planta baja integra una sala a doble altura, comedor y cocina integral equipada con isla y cubiertas de granito, creando un área social amplia y luminosa que se conecta con el jardín privado.',
        'En el primer nivel se encuentra la recámara principal con vestidor, baño completo y balcón, además de dos recámaras secundarias, cada una con baño completo.',
        'El segundo nivel complementa la residencia con sala de TV, cuarto de servicio, cuarta recámara y roof garden techado, ideal para disfrutar reuniones y momentos al aire libre.'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución por niveles',
      levels: [
        {
          number: '01',
          title: 'Planta baja',
          items: [
            'Cochera techada para 2 autos',
            'Sala a doble altura',
            'Comedor',
            'Cocina integral equipada con isla y cubiertas de granito',
            'Horno y campana extractora',
            'Medio baño de visitas',
            'Jardín privado'
          ],
          amenities: false
        },
        {
          number: '02',
          title: 'Primer nivel',
          items: [
            'Recámara principal con vestidor, baño completo y balcón',
            '2 recámaras secundarias, cada una con baño completo'
          ],
          amenities: false
        },
        {
          number: '03',
          title: 'Segundo nivel',
          items: [
            'Sala de TV',
            'Cuarto de servicio',
            'Roof garden techado',
            '4ª recámara'
          ],
          amenities: false
        },
        {
          number: '04',
          title: 'Amenidades',
          items: [
            'Acceso controlado',
            'Caseta de vigilancia',
            'Salón de usos múltiples',
            'Área de juegos',
            'Áreas comunes'
          ],
          amenities: true
        }
      ]
    }
  },
  {
    id: 2,
    slug: 'casas-preventa-xilotzingo',
    title: 'Casas en preventa en Xilotzingo',
    location: 'Xilotzingo, Puebla',
    zone: 'Xilotzingo',
    price: 2480000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 3,
    bathrooms: 2.5,
    parking: 2,
    landSize: 78,
    constructionSize: 109,
    image: 'images/propiedades/casas-preventa-xilotzingo/principal.jpg',
    gallery: [
      'images/propiedades/casas-preventa-xilotzingo/principal.jpg',
      'images/propiedades/casas-preventa-xilotzingo/01-sala-comedor.jpg',
      'images/propiedades/casas-preventa-xilotzingo/02-sala-comedor-cocina.jpg',
      'images/propiedades/casas-preventa-xilotzingo/03-sala.jpg',
      'images/propiedades/casas-preventa-xilotzingo/05-cocina.jpg',
      'images/propiedades/casas-preventa-xilotzingo/06-cocina-con-barra.jpg',
      'images/propiedades/casas-preventa-xilotzingo/04-medio-bano.jpg',
      'images/propiedades/casas-preventa-xilotzingo/08-recamara-principal.jpg',
      'images/propiedades/casas-preventa-xilotzingo/09-recamara-principal-vista-2.jpg',
      'images/propiedades/casas-preventa-xilotzingo/07-vestidor.jpg',
      'images/propiedades/casas-preventa-xilotzingo/10-bano-principal.jpg',
      'images/propiedades/casas-preventa-xilotzingo/11-recamara-secundaria-1.jpg',
      'images/propiedades/casas-preventa-xilotzingo/12-recamara-secundaria-1-vista-2.jpg',
      'images/propiedades/casas-preventa-xilotzingo/13-recamara-secundaria-2.jpg',
      'images/propiedades/casas-preventa-xilotzingo/14-recamara-secundaria-2-vista-2.jpg',
      'images/propiedades/casas-preventa-xilotzingo/15-bano-secundario.jpg',
      'images/propiedades/casas-preventa-xilotzingo/16-pasillo-y-closets.jpg',
      'images/propiedades/casas-preventa-xilotzingo/17-area-comun.jpg',
      'images/propiedades/casas-preventa-xilotzingo/18-sala-vista-2.jpg'
    ],
    description: 'Casas en preventa en Xilotzingo, Puebla, con espacios funcionales, excelente iluminación natural y una distribución diseñada para aprovechar cada área del hogar. Cuentan con cocina integral equipada, patio trasero privado y tres recámaras.',
    features: [
      'Sala',
      'Comedor',
      'Cocina integral equipada',
      'Patio trasero privado',
      '3 recámaras',
      'Recámara principal con vestidor y baño completo privado',
      '2½ baños',
      'Cochera para 2 autos',
      'Iluminación natural',
      'Terreno desde 78 m²',
      'Construcción desde 109 m²',
      'Precio de preventa desde $2,480,000 MXN',
      'Casa terminada desde $2,580,000 MXN'
    ],
    featured: true,
    priceLabel: 'Precio desde',
    story: {
      eyebrow: 'La residencia',
      title: 'Un hogar funcional, contemporáneo y lleno de luz',
      paragraphs: [
        'Casas en preventa en Xilotzingo, Puebla, diseñadas para aprovechar cada espacio con una distribución funcional, acabados contemporáneos y excelente iluminación natural.',
        'Cada residencia cuenta con sala, comedor, cocina integral equipada, patio trasero privado y tres recámaras. La recámara principal integra vestidor y baño completo privado, creando un espacio cómodo y con mayor privacidad.'
      ]
    },
    distribution: {
      eyebrow: 'Características',
      title: 'Espacios pensados para tu día a día',
      levels: [
        {
          number: '01',
          title: 'Espacios interiores',
          items: [
            'Sala',
            'Comedor',
            'Cocina integral equipada',
            'Excelente iluminación natural'
          ],
          amenities: false
        },
        {
          number: '02',
          title: 'Zona privada',
          items: [
            '3 recámaras',
            'Recámara principal con vestidor',
            'Baño completo privado',
            '2½ baños'
          ],
          amenities: false
        },
        {
          number: '03',
          title: 'Exterior y dimensiones',
          items: [
            'Patio trasero privado',
            'Cochera para 2 autos',
            'Terreno desde 78 m²',
            'Construcción desde 109 m²'
          ],
          amenities: false
        },
        {
          number: '04',
          title: 'Opciones de compra',
          items: [
            'Preventa desde $2,480,000 MXN',
            'Casa terminada desde $2,580,000 MXN'
          ],
          amenities: true
        }
      ]
    }
  },
  {
    id: 3,
    slug: 'residencia-roof-garden-lomas-iii',
    title: 'Residencia con roof garden en Lomas de Angelópolis III',
    location: 'Lomas de Angelópolis III, Puebla',
    zone: 'Lomas de Angelópolis',
    price: 4750000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 3,
    bathrooms: 2,
    parking: 2,
    landSize: 148,
    constructionSize: 235,
    image: 'images/propiedades/residencia-roof-garden-lomas-iii/principal.jpg',
    gallery: [
      'images/propiedades/residencia-roof-garden-lomas-iii/principal.jpg',
      'images/propiedades/residencia-roof-garden-lomas-iii/04-cocina.jpg',
      'images/propiedades/residencia-roof-garden-lomas-iii/05-jardin.jpg',
      'images/propiedades/residencia-roof-garden-lomas-iii/01-roof-garden.jpg',
      'images/propiedades/residencia-roof-garden-lomas-iii/02-sala-tv.jpg',
      'images/propiedades/residencia-roof-garden-lomas-iii/03-recamara.jpg',
      'images/propiedades/residencia-roof-garden-lomas-iii/07-vestidor.jpg',
      'images/propiedades/residencia-roof-garden-lomas-iii/08-bano.jpg',
      'images/propiedades/residencia-roof-garden-lomas-iii/06-cocina-frontal.jpg',
      'images/propiedades/residencia-roof-garden-lomas-iii/09-bano-detalle.jpg'
    ],
    description: 'Residencia contemporánea en Lomas de Angelópolis III, distribuida en tres niveles, con jardín, cocina integral con barra de cuarzo, sala de TV y roof garden equipado con pergolado y barra.',
    features: [
      'Cochera para 2 autos',
      'Sala',
      'Comedor',
      'Cocina integral con barra de cuarzo',
      'Baño de visitas',
      'Jardín',
      'Recámara principal con baño completo y vestidor',
      '2 recámaras secundarias con clóset',
      'Baño completo compartido',
      'Sala de TV',
      'Roof garden con pergolado',
      'Barra con tarja',
      'Cuarto de lavado',
      'Área de tendido',
      'Segundo baño de visitas',
      'Casa club con jardín',
      'Área de juegos'
    ],
    featured: true,
    story: {
      eyebrow: 'La residencia',
      title: 'Diseñada para disfrutar cada espacio',
      paragraphs: [
        'Residencia contemporánea en Lomas de Angelópolis III, distribuida en tres niveles, con jardín, cocina integral con barra de cuarzo, sala de TV y roof garden equipado con pergolado y barra.'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución por niveles',
      levels: [
        {
          number: '01',
          title: 'Planta baja',
          items: [
            'Cochera para 2 autos',
            'Sala',
            'Comedor',
            'Cocina integral con barra de cuarzo',
            'Baño de visitas',
            'Jardín'
          ],
          amenities: false
        },
        {
          number: '02',
          title: 'Primer nivel',
          items: [
            'Recámara principal con baño completo y vestidor',
            '2 recámaras secundarias con clóset',
            'Baño completo compartido',
            'Sala de TV'
          ],
          amenities: false
        },
        {
          number: '03',
          title: 'Segundo nivel',
          items: [
            'Roof garden con pergolado',
            'Barra con tarja',
            'Cuarto de lavado',
            'Área de tendido',
            'Baño de visitas'
          ],
          amenities: false
        },
        {
          number: '04',
          title: 'Amenidades del parque',
          items: [
            'Casa club con jardín',
            'Área de juegos'
          ],
          amenities: true
        }
      ]
    }
  },
  {
    id: 4,
    slug: 'casa-esquina-cascatta',
    title: 'Residencia en esquina con terraza en Cascatta',
    location: 'Cascatta, Lomas de Angelópolis, Puebla',
    zone: 'Cascatta',
    price: 5950000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 3,
    bathrooms: 4.5,
    parking: 2,
    landSize: 150.79,
    constructionSize: 282,
    image: 'images/propiedades/casa-esquina-cascatta/principal.jpg',
    gallery: [
      'images/propiedades/casa-esquina-cascatta/principal.jpg',
      'images/propiedades/casa-esquina-cascatta/01-sala-comedor-jardin.jpg',
      'images/propiedades/casa-esquina-cascatta/02-cocina-principal.jpg',
      'images/propiedades/casa-esquina-cascatta/03-cocina-vista-2.jpg',
      'images/propiedades/casa-esquina-cascatta/04-recamara-principal.jpg',
      'images/propiedades/casa-esquina-cascatta/05-recamara-principal-vista-2.jpg',
      'images/propiedades/casa-esquina-cascatta/06-vestidor-principal.jpg',
      'images/propiedades/casa-esquina-cascatta/07-recamara-secundaria-1.jpg',
      'images/propiedades/casa-esquina-cascatta/08-recamara-secundaria-1-vista-2.jpg',
      'images/propiedades/casa-esquina-cascatta/09-recamara-secundaria-2.jpg',
      'images/propiedades/casa-esquina-cascatta/10-bano-completo.jpg',
      'images/propiedades/casa-esquina-cascatta/11-escaleras-y-distribuidor.jpg'
    ],
    description: 'Casa en venta en esquina en Cascatta, Lomas de Angelópolis, con 150.79 m² de terreno y 282 m² de construcción. Distribuida en tres niveles, cuenta con cochera para 2 autos, sala a doble altura con iluminación natural, comedor con vista al jardín, cocina equipada con línea TEKA, estudio u oficina, jardín privado con área para asador, tres recámaras, espacio con opción a cuarta recámara y terraza. Todas las recámaras cuentan con preparación para aire acondicionado.',
    features: [
      'Cochera para 2 autos',
      'Chapa digital en puerta principal',
      'Sala a doble altura con iluminación natural',
      'Muro decorativo para televisión',
      'Comedor con vista al jardín',
      'Cocina equipada con horno, microondas, lavavajillas y frigobar línea TEKA',
      'Estudio / oficina con clóset pequeño',
      'Medio baño de visitas',
      'Jardín privado con área para asador',
      'Recámara principal con baño privado, doble lavabo y vestidor',
      'Recámara secundaria con clóset y baño completo',
      'Recámara secundaria en segundo nivel con clóset y baño completo',
      'Espacio con opción a cuarta recámara',
      'Baño completo',
      'Terraza ideal para reuniones y convivencia',
      'Preparación para aire acondicionado en todas las recámaras'
    ],
    featured: true,
    story: {
      eyebrow: 'La residencia',
      title: 'Diseño, privacidad y amplitud en esquina',
      paragraphs: [
        'Casa en venta en esquina en Cascatta, Lomas de Angelópolis, con 150.79 m² de terreno y 282 m² de construcción.',
        'En planta baja cuenta con cochera para 2 autos, chapa digital en puerta principal, sala a doble altura con iluminación natural, muro decorativo para televisión, comedor con vista al jardín, cocina equipada con horno, microondas, lavavajillas y frigobar línea TEKA, estudio u oficina, medio baño de visitas y jardín privado con área para asador.',
        'En el primer nivel se encuentra la recámara principal con baño privado, doble lavabo y vestidor, además de una recámara secundaria con clóset y baño completo.',
        'El segundo nivel integra una recámara secundaria con clóset y baño completo, un espacio con opción a cuarta recámara, baño completo y terraza ideal para reuniones y convivencia. Todas las recámaras cuentan con preparación para aire acondicionado.'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución por niveles',
      levels: [
        {
          number: '01',
          title: 'Planta baja',
          items: [
            'Cochera para 2 autos',
            'Chapa digital en puerta principal',
            'Sala a doble altura con iluminación natural',
            'Muro decorativo para televisión',
            'Comedor con vista al jardín',
            'Cocina equipada con horno, microondas, lavavajillas y frigobar, línea TEKA',
            'Estudio / oficina con clóset pequeño',
            'Medio baño de visitas',
            'Jardín privado con área para asador'
          ],
          amenities: false
        },
        {
          number: '02',
          title: 'Primer nivel',
          items: [
            'Recámara principal con baño privado, doble lavabo y vestidor',
            'Recámara secundaria con clóset y baño completo'
          ],
          amenities: false
        },
        {
          number: '03',
          title: 'Segundo nivel',
          items: [
            'Recámara secundaria con clóset y baño completo',
            'Espacio con opción a cuarta recámara',
            'Baño completo',
            'Terraza ideal para reuniones y convivencia'
          ],
          amenities: false
        },
        {
          number: '04',
          title: 'Detalles destacados',
          items: [
            'Ubicación en esquina',
            'Cocina equipada con línea TEKA',
            'Jardín privado con área para asador',
            'Preparación para aire acondicionado en todas las recámaras',
            'Terraza ideal para reuniones y convivencia'
          ],
          amenities: true
        }
      ]
    }
  },
  {
    id: 5,
    slug: 'residencia-cascatta-roof-garden-6100000',
    title: 'Residencia con roof garden en Cascatta',
    location: 'Cascatta, Lomas de Angelópolis, Puebla',
    zone: 'Cascatta',
    price: 6100000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 4,
    bathrooms: 5.5,
    parking: 2,
    landSize: 180,
    constructionSize: 330,
    image: 'images/propiedades/residencia-cascatta-roof-garden-6100000/principal.jpg',
    gallery: [
      'images/propiedades/residencia-cascatta-roof-garden-6100000/principal.jpg',
      'images/propiedades/residencia-cascatta-roof-garden-6100000/01-sala-comedor.jpg',
      'images/propiedades/residencia-cascatta-roof-garden-6100000/02-sala-comedor-cocina.jpg',
      'images/propiedades/residencia-cascatta-roof-garden-6100000/03-recamara-secundaria.jpg',
      'images/propiedades/residencia-cascatta-roof-garden-6100000/04-recamara-secundaria-vista-2.jpg',
      'images/propiedades/residencia-cascatta-roof-garden-6100000/05-sala-tv.jpg',
      'images/propiedades/residencia-cascatta-roof-garden-6100000/06-vestidor-principal.jpg',
      'images/propiedades/residencia-cascatta-roof-garden-6100000/07-vestidor-principal-vista-2.jpg',
      'images/propiedades/residencia-cascatta-roof-garden-6100000/08-bano-completo.jpg',
      'images/propiedades/residencia-cascatta-roof-garden-6100000/09-bano-completo-vista-2.jpg',
      'images/propiedades/residencia-cascatta-roof-garden-6100000/10-area-de-lavado.jpg'
    ],
    description: 'Casa en venta en Cascatta, Lomas de Angelópolis, con 180 m² de terreno y 330 m² de construcción. Distribuida en tres niveles, cuenta con recámara en planta baja, sala comedor amplia, cocina integral con isla, alacena y torre de hornos, jardín, sala de TV, recámara principal con vestidor y baño con tina, dos recámaras secundarias con baño completo, roof garden y terraza.',
    features: [
      'Acceso principal',
      'Cochera para 2 autos',
      'Recámara en planta baja con baño completo y clóset',
      'Sala comedor amplia',
      'Cocina integral con isla, alacena y torre de hornos',
      'Medio baño de visitas',
      'Jardín',
      'Sala de TV',
      'Recámara principal con vestidor y baño completo con tina',
      '2 recámaras secundarias con clóset y baño completo cada una',
      'Roof garden',
      'Baño completo en segundo nivel',
      'Cuarto de lavado',
      'Área de tendido',
      'Terraza'
    ],
    featured: true,
    story: {
      eyebrow: 'La residencia',
      title: 'Amplitud, funcionalidad y espacios para disfrutar',
      paragraphs: [
        'Casa en venta en Cascatta, Lomas de Angelópolis, con 180 m² de terreno y 330 m² de construcción, distribuida en tres niveles.',
        'La planta baja integra una recámara con baño completo y clóset, sala comedor amplia, cocina integral con isla, alacena y torre de hornos, baño de visitas y jardín.',
        'En el primer nivel se encuentra la sala de TV, la recámara principal con vestidor y baño completo con tina, además de dos recámaras secundarias, cada una con clóset y baño completo.',
        'El segundo nivel complementa la propiedad con roof garden, baño completo, cuarto de lavado, área de tendido y terraza.'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución por niveles',
      levels: [
        {
          number: '01',
          title: 'Planta baja',
          items: [
            'Acceso principal',
            'Cochera para 2 autos',
            'Recámara con baño completo y clóset',
            'Sala comedor amplia',
            'Cocina integral con isla, alacena y torre de hornos',
            'Baño de visitas',
            'Jardín'
          ],
          amenities: false
        },
        {
          number: '02',
          title: 'Primer nivel',
          items: [
            'Sala de TV',
            'Recámara principal con vestidor y baño completo con tina',
            '2 recámaras secundarias con clóset y baño completo cada una'
          ],
          amenities: false
        },
        {
          number: '03',
          title: 'Segundo nivel',
          items: [
            'Roof garden',
            'Baño completo',
            'Cuarto de lavado',
            'Área de tendido',
            'Terraza'
          ],
          amenities: false
        },
        {
          number: '04',
          title: 'Espacios destacados',
          items: [
            'Recámara con baño completo en planta baja',
            'Cocina integral con isla',
            'Recámara principal con vestidor y tina',
            'Roof garden',
            'Terraza'
          ],
          amenities: true
        }
      ]
    }
  },
  {
    id: 6,
    slug: 'residencia-blvd-reyes-doble-roof-garden',
    title: 'Residencia con doble roof garden en Blvd. de los Reyes',
    location: 'Blvd. de los Reyes, Atlixcáyotl, Puebla',
    zone: 'Atlixcáyotl',
    price: 6390000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 3,
    bathrooms: 4,
    parking: 2,
    landSize: 136,
    constructionSize: 260,
    image: 'images/propiedades/residencia-blvd-reyes-doble-roof-garden/principal.jpg',
    gallery: [
      'images/propiedades/residencia-blvd-reyes-doble-roof-garden/principal.jpg'
    ],
    description: 'Casa en venta en Blvd. de los Reyes, Atlixcáyotl, con 136 m² de terreno y 260 m² de construcción. Distribuida en tres niveles, cuenta con sala, comedor, cocina integral con isla, jardín, tres recámaras, sala de TV, dos roof gardens y cuarto de servicio con baño completo.',
    features: [
      'Sala',
      'Comedor',
      'Cocina integral con isla',
      'Jardín',
      'Medio baño',
      'Área de lavado',
      'Cuarto de máquinas con suavizador, calentador e hidroneumático',
      '2 lugares de estacionamiento',
      'Recámara principal con doble vestidor y baño completo',
      '2 recámaras secundarias con clóset',
      'Baño compartido para recámaras secundarias',
      'Sala de TV / salón',
      '2 roof gardens',
      'Medio baño en roof garden',
      'Cuarto de servicio con baño completo',
      'Áreas verdes',
      'Caseta con vigilancia 24/7'
    ],
    featured: true,
    story: {
      eyebrow: 'La residencia',
      title: 'Espacios amplios y doble roof garden',
      paragraphs: [
        'Casa en venta en Blvd. de los Reyes, Atlixcáyotl, con 136 m² de terreno y 260 m² de construcción.',
        'El primer nivel integra sala, comedor, cocina integral con isla, jardín, medio baño, área de lavado y cuarto de máquinas equipado con suavizador, calentador e hidroneumático.',
        'En el segundo nivel se encuentra la recámara principal con doble vestidor y baño completo, además de dos recámaras secundarias con clóset que comparten baño.',
        'El nivel de roof garden cuenta con sala de TV o salón, dos roof gardens, medio baño y cuarto de servicio con baño completo. El residencial complementa la propiedad con áreas verdes y caseta con vigilancia 24/7.'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución por niveles',
      levels: [
        {
          number: '01',
          title: 'Primer nivel',
          items: [
            'Sala',
            'Comedor',
            'Cocina integral con isla',
            'Jardín',
            'Medio baño',
            'Área de lavado',
            'Cuarto de máquinas con suavizador, calentador e hidroneumático',
            '2 lugares de estacionamiento'
          ],
          amenities: false
        },
        {
          number: '02',
          title: 'Segundo nivel',
          items: [
            'Recámara principal con doble vestidor y baño completo',
            '2 recámaras secundarias con clóset',
            'Baño compartido para recámaras secundarias'
          ],
          amenities: false
        },
        {
          number: '03',
          title: 'Roof garden',
          items: [
            'Sala de TV / salón',
            '2 roof gardens',
            'Medio baño',
            'Cuarto de servicio con baño completo'
          ],
          amenities: false
        },
        {
          number: '04',
          title: 'Amenidades',
          items: [
            'Áreas verdes',
            'Caseta con vigilancia 24/7'
          ],
          amenities: true
        }
      ]
    }
  }
];
