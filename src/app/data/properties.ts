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
  },
  {
    id: 7,
    slug: 'residencia-chimenea-lomas-ii',
    title: 'Residencia con chimenea y roof garden en Lomas de Angelópolis II',
    location: 'Lomas de Angelópolis II, Puebla',
    zone: 'Lomas de Angelópolis',
    price: 7660000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 3,
    bathrooms: 5,
    parking: 2,
    landSize: 200,
    constructionSize: 331,
    image: 'images/propiedades/residencia-chimenea-lomas-ii/principal.jpg',
    gallery: [
      'images/propiedades/residencia-chimenea-lomas-ii/principal.jpg',
      'images/propiedades/residencia-chimenea-lomas-ii/01-sala-comedor.jpg',
      'images/propiedades/residencia-chimenea-lomas-ii/02-cocina-integral.jpg',
      'images/propiedades/residencia-chimenea-lomas-ii/03-cocina-vista-2.jpg',
      'images/propiedades/residencia-chimenea-lomas-ii/04-sala-con-chimenea.jpg',
      'images/propiedades/residencia-chimenea-lomas-ii/05-doble-altura.jpg',
      'images/propiedades/residencia-chimenea-lomas-ii/06-acceso-principal.jpg',
      'images/propiedades/residencia-chimenea-lomas-ii/07-escaleras.jpg',
      'images/propiedades/residencia-chimenea-lomas-ii/08-vestibulo-primer-nivel.jpg',
      'images/propiedades/residencia-chimenea-lomas-ii/09-recamara-principal.jpg',
      'images/propiedades/residencia-chimenea-lomas-ii/10-vestidor.jpg',
      'images/propiedades/residencia-chimenea-lomas-ii/11-vestidor-vista-2.jpg',
      'images/propiedades/residencia-chimenea-lomas-ii/12-bano-principal.jpg',
      'images/propiedades/residencia-chimenea-lomas-ii/13-recamara-secundaria.jpg',
      'images/propiedades/residencia-chimenea-lomas-ii/14-bano-completo.jpg',
      'images/propiedades/residencia-chimenea-lomas-ii/15-medio-bano.jpg',
      'images/propiedades/residencia-chimenea-lomas-ii/16-sala-tv.jpg',
      'images/propiedades/residencia-chimenea-lomas-ii/17-sala-tv-vista-2.jpg',
      'images/propiedades/residencia-chimenea-lomas-ii/18-roof-garden.jpg'
    ],
    description: 'Residencia en Lomas de Angelópolis II con sala y comedor con chimenea, cava, jardín interior y trasero, tres recámaras con baño completo y vestidor, y roof garden con vista.',
    features: [
      'Cochera techada para 2 autos',
      'Sala y comedor con chimenea',
      'Cocina integral equipada',
      'Cava',
      'Jardín interior y jardín trasero',
      '3 recámaras con baño completo y vestidor',
      'Doble altura con iluminación natural',
      'Terraza',
      'Sala de TV',
      'Roof garden con vista',
      'Cuarto de servicio con baño completo'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Calidez, luz natural y espacios de convivencia',
      paragraphs: [
        'Residencia en Lomas de Angelópolis II con 331 m² de construcción sobre un terreno de 200 m², pensada para una familia que disfruta recibir.',
        'La planta baja reúne sala y comedor con chimenea, cocina integral equipada, cava, alacena, jardín interior y jardín trasero, además de cuarto de servicio con baño completo.',
        'En el primer nivel, tres recámaras con baño completo y vestidor se abren a una doble altura con excelente iluminación natural y a una terraza; el último nivel suma sala de TV y roof garden con vista.'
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
            'Sala y comedor con chimenea',
            'Cocina integral equipada',
            'Cava',
            'Alacena',
            'Medio baño de visitas',
            'Jardín interior',
            'Jardín trasero',
            'Cuarto de servicio con baño completo',
            'Área de lavado'
          ]
        },
        {
          number: '02',
          title: 'Primer nivel',
          items: [
            'Recámara principal con baño completo y vestidor',
            '2 recámaras secundarias con baño completo y vestidor cada una',
            'Terraza',
            'Doble altura con excelente iluminación natural'
          ]
        },
        {
          number: '03',
          title: 'Segundo nivel',
          items: [
            'Sala de TV',
            'Medio baño',
            'Cuarto de máquinas',
            'Roof garden con vista'
          ]
        }
      ]
    }
  },
  {
    id: 8,
    slug: 'residencia-casa-club-cascatta',
    title: 'Residencia con roof garden y casa club en Cascatta',
    location: 'Cascatta, Lomas de Angelópolis, Puebla',
    zone: 'Cascatta',
    price: 6980000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 3,
    bathrooms: 6,
    parking: 2,
    landSize: 220,
    constructionSize: 365,
    image: 'images/propiedades/residencia-casa-club-cascatta/principal.jpg',
    gallery: [
      'images/propiedades/residencia-casa-club-cascatta/principal.jpg',
      'images/propiedades/residencia-casa-club-cascatta/01-sala.jpg',
      'images/propiedades/residencia-casa-club-cascatta/02-comedor.jpg',
      'images/propiedades/residencia-casa-club-cascatta/03-cocina-con-isla.jpg',
      'images/propiedades/residencia-casa-club-cascatta/04-cocina-detalle.jpg',
      'images/propiedades/residencia-casa-club-cascatta/05-cocina-vista-2.jpg',
      'images/propiedades/residencia-casa-club-cascatta/06-jardin-y-terraza.jpg',
      'images/propiedades/residencia-casa-club-cascatta/07-estancia.jpg',
      'images/propiedades/residencia-casa-club-cascatta/08-escaleras.jpg',
      'images/propiedades/residencia-casa-club-cascatta/09-recamara-principal.jpg',
      'images/propiedades/residencia-casa-club-cascatta/10-recamara-principal-vista-2.jpg',
      'images/propiedades/residencia-casa-club-cascatta/11-vestidor.jpg',
      'images/propiedades/residencia-casa-club-cascatta/12-vestidor-vista-2.jpg',
      'images/propiedades/residencia-casa-club-cascatta/13-bano-principal.jpg',
      'images/propiedades/residencia-casa-club-cascatta/14-recamara-secundaria.jpg',
      'images/propiedades/residencia-casa-club-cascatta/15-recamara-secundaria-closet.jpg',
      'images/propiedades/residencia-casa-club-cascatta/16-bano-completo.jpg',
      'images/propiedades/residencia-casa-club-cascatta/17-recamara-secundaria-2.jpg',
      'images/propiedades/residencia-casa-club-cascatta/18-sala-tv.jpg',
      'images/propiedades/residencia-casa-club-cascatta/19-sala-tv-vista-2.jpg',
      'images/propiedades/residencia-casa-club-cascatta/20-bano-con-tina.jpg',
      'images/propiedades/residencia-casa-club-cascatta/21-roof-garden.jpg'
    ],
    description: 'Residencia en Cascatta con estudio en planta baja, jardín de 40 m² con terraza y pérgola, tres recámaras con baño completo, salón de juegos y roof garden con barra, dentro de un parque con casa club y alberca.',
    features: [
      'Cochera semitechada para 2 autos',
      'Cocina integral con isla, parrilla y torre de hornos',
      'Estudio con opción a recámara',
      'Jardín de 40 m² con terraza y pérgola',
      '3 recámaras con baño completo',
      'Sala de TV con opción a recámara',
      'Salón de juegos',
      'Roof garden con pérgola y barra',
      'Minisplit en recámaras',
      'Casa club con alberca'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Espacios generosos y acabados listos para habitar',
      paragraphs: [
        'Residencia en Cascatta, Lomas de Angelópolis, con 365 m² de construcción en un terreno de 220 m².',
        'La planta baja integra sala, comedor y cocina con isla, además de un estudio con opción a recámara, baño completo y un jardín de 40 m² con terraza y pérgola.',
        'Arriba, la recámara principal con balcón, vestidor y baño completo se acompaña de dos recámaras con baño propio; el último nivel reúne sala de TV, salón de juegos y roof garden con pérgola y barra.',
        'Se entrega con cocina equipada con cubiertas de granito, porcelanato, iluminación LED, minisplit en recámaras, cortinas y blackout.'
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
            'Cochera semitechada para 2 autos',
            'Sala',
            'Comedor',
            'Cocina integral con isla y alacena',
            'Estudio con opción a recámara',
            'Baño completo',
            'Jardín de 40 m²',
            'Terraza con pérgola',
            'Área de lavado',
            'Cuarto de servicio con baño',
            'Pasillo de servicio'
          ]
        },
        {
          number: '02',
          title: 'Primer nivel',
          items: [
            'Recámara principal con balcón, vestidor y baño completo',
            '2 recámaras secundarias con clóset y baño completo cada una'
          ]
        },
        {
          number: '03',
          title: 'Segundo nivel',
          items: [
            'Sala de TV con opción a recámara adicional',
            'Baño completo con tina',
            'Salón de juegos',
            'Roof garden con pérgola y barra'
          ]
        },
        {
          number: '04',
          title: 'Acabados y amenidades',
          items: [
            'Cocina con cubiertas de granito, parrilla y torre de hornos',
            'Pisos de porcelanato y cerámico tipo madera',
            'Iluminación LED',
            'Minisplit en recámaras',
            'Cortinas, persianas y blackout',
            'Casa club con alberca',
            'Salón de usos múltiples y terraza'
          ],
          amenities: true
        }
      ]
    }
  },
  {
    id: 9,
    slug: 'residencia-vista-volcanes-lomas-iii',
    title: 'Residencia con roof garden y vista a los volcanes en Lomas de Angelópolis III',
    location: 'Lomas de Angelópolis III, Puebla',
    zone: 'Lomas de Angelópolis',
    price: 6350000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 4,
    bathrooms: 4,
    parking: 2,
    landSize: 177.5,
    constructionSize: 326,
    image: 'images/propiedades/residencia-vista-volcanes-lomas-iii/principal.jpg',
    gallery: [
      'images/propiedades/residencia-vista-volcanes-lomas-iii/principal.jpg',
      'images/propiedades/residencia-vista-volcanes-lomas-iii/01-fachada-vista-2.jpg',
      'images/propiedades/residencia-vista-volcanes-lomas-iii/02-sala-comedor.jpg',
      'images/propiedades/residencia-vista-volcanes-lomas-iii/03-cocina-integral.jpg',
      'images/propiedades/residencia-vista-volcanes-lomas-iii/04-cocina-con-isla.jpg',
      'images/propiedades/residencia-vista-volcanes-lomas-iii/05-estancia.jpg',
      'images/propiedades/residencia-vista-volcanes-lomas-iii/06-jardin.jpg',
      'images/propiedades/residencia-vista-volcanes-lomas-iii/07-escaleras.jpg',
      'images/propiedades/residencia-vista-volcanes-lomas-iii/08-recamara-planta-baja.jpg',
      'images/propiedades/residencia-vista-volcanes-lomas-iii/09-recamara-principal.jpg',
      'images/propiedades/residencia-vista-volcanes-lomas-iii/10-vestidor.jpg',
      'images/propiedades/residencia-vista-volcanes-lomas-iii/11-bano-principal.jpg',
      'images/propiedades/residencia-vista-volcanes-lomas-iii/12-balcon.jpg',
      'images/propiedades/residencia-vista-volcanes-lomas-iii/13-recamara-secundaria.jpg',
      'images/propiedades/residencia-vista-volcanes-lomas-iii/14-bano-completo.jpg',
      'images/propiedades/residencia-vista-volcanes-lomas-iii/15-recamara-secundaria-2.jpg',
      'images/propiedades/residencia-vista-volcanes-lomas-iii/16-bano-completo-2.jpg',
      'images/propiedades/residencia-vista-volcanes-lomas-iii/17-escaleras-segundo-nivel.jpg',
      'images/propiedades/residencia-vista-volcanes-lomas-iii/18-salon-usos-multiples.jpg',
      'images/propiedades/residencia-vista-volcanes-lomas-iii/19-terraza.jpg',
      'images/propiedades/residencia-vista-volcanes-lomas-iii/20-roof-garden.jpg'
    ],
    description: 'Residencia en Lomas de Angelópolis III con recámara en planta baja, tres recámaras con balcón y baño completo, y un segundo nivel con salón de usos múltiples, terraza y roof garden con vista a los volcanes.',
    features: [
      'Cochera para 2 autos',
      'Cocina integral con alacena',
      'Recámara en planta baja con baño completo',
      '3 recámaras con balcón, clóset y baño completo',
      'Recámara principal con vestidor',
      'Clóset de blancos',
      'Salón de usos múltiples',
      'Roof garden con pérgola de gran formato',
      'Vista a los volcanes'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Una casa para crecer y reunirse',
      paragraphs: [
        'Residencia en Lomas de Angelópolis III con 326 m² de construcción sobre un terreno de 177.5 m².',
        'La planta baja integra sala, comedor y cocina integral, y suma una recámara con baño completo ideal para visitas, adultos mayores o como oficina.',
        'En el primer nivel, tres recámaras cuentan con balcón, clóset y baño completo, y la principal con vestidor. El segundo nivel es para disfrutar: salón de usos múltiples, terraza y roof garden con pérgola y vista a los volcanes.'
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
            'Cocina integral',
            'Alacena',
            'Cuarto de lavado',
            'Recámara para visitas, estudio u oficina',
            'Baño completo'
          ]
        },
        {
          number: '02',
          title: 'Primer nivel',
          items: [
            '3 recámaras con balcón y clóset',
            'Recámara principal con vestidor',
            'Baño completo en cada recámara',
            'Clóset de blancos'
          ]
        },
        {
          number: '03',
          title: 'Segundo nivel',
          items: [
            'Salón de usos múltiples',
            'Terraza',
            'Roof garden',
            'Pérgola de gran formato',
            'Vista hacia los volcanes'
          ],
          amenities: true
        }
      ]
    }
  },
  {
    id: 10,
    slug: 'residencia-roof-garden-asador-lomas-iii',
    title: 'Residencia con roof garden y asador en Lomas de Angelópolis III',
    location: 'Lomas de Angelópolis III, Puebla',
    zone: 'Lomas de Angelópolis',
    price: 5370000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 3,
    bathrooms: 4.5,
    parking: 2,
    landSize: 160,
    constructionSize: 282,
    image: 'images/propiedades/residencia-roof-garden-asador-lomas-iii/principal.jpg',
    gallery: [
      'images/propiedades/residencia-roof-garden-asador-lomas-iii/principal.jpg',
      'images/propiedades/residencia-roof-garden-asador-lomas-iii/01-cocina-vista-2.jpg',
      'images/propiedades/residencia-roof-garden-asador-lomas-iii/02-sala-comedor.jpg',
      'images/propiedades/residencia-roof-garden-asador-lomas-iii/03-estancia.jpg',
      'images/propiedades/residencia-roof-garden-asador-lomas-iii/04-jardin.jpg',
      'images/propiedades/residencia-roof-garden-asador-lomas-iii/05-escaleras.jpg',
      'images/propiedades/residencia-roof-garden-asador-lomas-iii/06-vestidor.jpg',
      'images/propiedades/residencia-roof-garden-asador-lomas-iii/07-vestidor-vista-2.jpg',
      'images/propiedades/residencia-roof-garden-asador-lomas-iii/08-bano-principal.jpg',
      'images/propiedades/residencia-roof-garden-asador-lomas-iii/09-bano-principal-vista-2.jpg',
      'images/propiedades/residencia-roof-garden-asador-lomas-iii/10-recamara.jpg',
      'images/propiedades/residencia-roof-garden-asador-lomas-iii/11-recamara-secundaria.jpg',
      'images/propiedades/residencia-roof-garden-asador-lomas-iii/12-recamara-secundaria-2.jpg',
      'images/propiedades/residencia-roof-garden-asador-lomas-iii/13-bano-completo.jpg',
      'images/propiedades/residencia-roof-garden-asador-lomas-iii/14-family-room.jpg',
      'images/propiedades/residencia-roof-garden-asador-lomas-iii/15-family-room-mueble-tv.jpg',
      'images/propiedades/residencia-roof-garden-asador-lomas-iii/16-roof-garden.jpg',
      'images/propiedades/residencia-roof-garden-asador-lomas-iii/17-area-de-lavado.jpg'
    ],
    description: 'Residencia en Lomas de Angelópolis III con cocina equipada con isla y torre de hornos, recámara principal con vestidor y balcón, family room y roof garden con asador y amplia terraza.',
    features: [
      '2 lugares de estacionamiento',
      'Cocina equipada con isla, torre de hornos y lavavajillas',
      'Jardín',
      'Bodega',
      'Recámara principal con vestidor grande y balcón',
      '2 recámaras secundarias con baño completo',
      'Family room con mueble para TV',
      'Roof garden con asador y amplia terraza'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Diseño contemporáneo con espacio para convivir',
      paragraphs: [
        'Residencia en Lomas de Angelópolis III con 282 m² de construcción en un terreno de 160 m².',
        'La planta baja abre sala, comedor y cocina equipada con isla, torre de hornos y lavavajillas hacia el jardín, con área de lavado amplia y bodega.',
        'El primer nivel ofrece recámara principal con vestidor grande, doble lavamanos y balcón, y dos recámaras con baño completo; arriba, family room y roof garden con asador.'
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
            'Sala',
            'Comedor',
            'Cocina equipada con isla, torre de hornos y lavavajillas',
            'Área de lavado amplia',
            'Baño de visitas',
            'Bodega',
            'Jardín',
            '2 lugares de estacionamiento'
          ]
        },
        {
          number: '02',
          title: 'Primer nivel',
          items: [
            'Recámara principal con vestidor grande, doble lavamanos y balcón',
            '2 recámaras secundarias con baño completo y clóset',
            'Clóset de blancos'
          ]
        },
        {
          number: '03',
          title: 'Segundo nivel',
          items: [
            'Family room con mueble para TV',
            'Baño completo',
            'Roof garden con asador y amplia terraza'
          ],
          amenities: true
        }
      ]
    }
  },
  {
    id: 11,
    slug: 'residencia-preventa-parque-tlaxcala',
    title: 'Residencia en preventa con roof garden en Parque Tlaxcala',
    location: 'Parque Tlaxcala, Lomas de Angelópolis, Puebla',
    zone: 'Lomas de Angelópolis',
    price: 6150000,
    priceLabel: 'Precio de preventa',
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 4,
    bathrooms: 6.5,
    parking: 2,
    landSize: 173,
    constructionSize: 315,
    image: 'images/propiedades/residencia-preventa-parque-tlaxcala/principal.jpg',
    gallery: [
      'images/propiedades/residencia-preventa-parque-tlaxcala/principal.jpg',
      'images/propiedades/residencia-preventa-parque-tlaxcala/01-cocina-integral.jpg',
      'images/propiedades/residencia-preventa-parque-tlaxcala/02-cocina-con-isla.jpg',
      'images/propiedades/residencia-preventa-parque-tlaxcala/03-sala-comedor.jpg',
      'images/propiedades/residencia-preventa-parque-tlaxcala/04-recibidor.jpg',
      'images/propiedades/residencia-preventa-parque-tlaxcala/05-doble-altura.jpg',
      'images/propiedades/residencia-preventa-parque-tlaxcala/06-escaleras.jpg',
      'images/propiedades/residencia-preventa-parque-tlaxcala/07-recamara-planta-baja.jpg',
      'images/propiedades/residencia-preventa-parque-tlaxcala/08-bano-planta-baja.jpg',
      'images/propiedades/residencia-preventa-parque-tlaxcala/09-recamara-principal.jpg',
      'images/propiedades/residencia-preventa-parque-tlaxcala/10-vestidor-con-isla.jpg',
      'images/propiedades/residencia-preventa-parque-tlaxcala/11-vestidor-vista-2.jpg',
      'images/propiedades/residencia-preventa-parque-tlaxcala/12-bano-principal.jpg',
      'images/propiedades/residencia-preventa-parque-tlaxcala/13-recamara-secundaria.jpg',
      'images/propiedades/residencia-preventa-parque-tlaxcala/14-bano-completo.jpg',
      'images/propiedades/residencia-preventa-parque-tlaxcala/15-walking-closet.jpg',
      'images/propiedades/residencia-preventa-parque-tlaxcala/16-recamara-secundaria-2.jpg',
      'images/propiedades/residencia-preventa-parque-tlaxcala/17-bano-completo-2.jpg',
      'images/propiedades/residencia-preventa-parque-tlaxcala/18-sala-tv.jpg',
      'images/propiedades/residencia-preventa-parque-tlaxcala/19-bano-sala-tv.jpg',
      'images/propiedades/residencia-preventa-parque-tlaxcala/20-roof-garden.jpg'
    ],
    description: 'Residencia en preventa en Parque Tlaxcala con sala a doble altura, cocina con isla y cubiertas de mármol negro, recámara en planta baja, recámara principal con vestidor con isla y roof garden con vista a los volcanes.',
    features: [
      'Estacionamiento techado para 2 autos',
      'Sala con doble altura',
      'Cocina con isla, mármol negro y torre de hornos',
      'Recámara en planta baja con baño completo',
      'Recámara principal con vestidor con isla',
      '2 recámaras con walking closet y baño completo',
      'Preparación para aire acondicionado',
      'Sala de TV con baño completo',
      'Roof garden con vista a los volcanes',
      'Cuarto de servicio con baño completo'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Amplitud y vistas desde la preventa',
      paragraphs: [
        'Residencia en preventa en Parque Tlaxcala, Lomas de Angelópolis, con 315 m² de construcción sobre un terreno de 173 m².',
        'La planta baja combina sala con doble altura, comedor con vista al jardín y cocina moderna con isla, cubiertas de mármol negro y torre de hornos, además de una recámara con clóset y baño completo.',
        'En el primer nivel, la recámara principal tiene vestidor con isla y doble lavamanos, y dos recámaras cuentan con walking closet y baño completo; el segundo nivel suma sala de TV, cuarto de servicio y roof garden con vista a los volcanes.'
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
            'Estacionamiento techado para 2 autos',
            'Medio baño de visitas',
            'Comedor amplio con vista al jardín',
            'Sala con doble altura',
            'Cocina integral con isla, cubiertas de mármol negro, torre de hornos y alacena',
            'Recámara con clóset y baño completo',
            'Jardín trasero'
          ]
        },
        {
          number: '02',
          title: 'Primer nivel',
          items: [
            'Recámara principal con baño completo, doble lavamanos y vestidor con isla',
            '2 recámaras secundarias con baño completo y walking closet',
            'Balcón compartido con vista',
            'Preparación para aire acondicionado'
          ]
        },
        {
          number: '03',
          title: 'Segundo nivel',
          items: [
            'Roof garden con vista a los volcanes',
            'Sala de TV con baño completo',
            'Barra con tarja',
            'Área de lavado y tendido',
            'Cuarto de servicio con baño completo'
          ],
          amenities: true
        }
      ]
    }
  },
  {
    id: 12,
    slug: 'residencia-frente-area-verde-lomas-i',
    title: 'Residencia frente a área verde en Lomas de Angelópolis I',
    location: 'Lomas de Angelópolis I, Puebla',
    zone: 'Lomas de Angelópolis',
    price: 11000000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 4,
    bathrooms: 5.5,
    parking: 2,
    landSize: 209,
    constructionSize: 418,
    image: 'images/propiedades/residencia-frente-area-verde-lomas-i/principal.jpg',
    gallery: [
      'images/propiedades/residencia-frente-area-verde-lomas-i/principal.jpg',
      'images/propiedades/residencia-frente-area-verde-lomas-i/01-sala-doble-altura.jpg',
      'images/propiedades/residencia-frente-area-verde-lomas-i/02-doble-altura.jpg',
      'images/propiedades/residencia-frente-area-verde-lomas-i/03-comedor-jardin.jpg',
      'images/propiedades/residencia-frente-area-verde-lomas-i/04-cocina-con-isla.jpg',
      'images/propiedades/residencia-frente-area-verde-lomas-i/05-cocina-vista-2.jpg',
      'images/propiedades/residencia-frente-area-verde-lomas-i/06-cocina-y-comedor.jpg',
      'images/propiedades/residencia-frente-area-verde-lomas-i/07-cocina-detalle.jpg',
      'images/propiedades/residencia-frente-area-verde-lomas-i/08-cocina-vista-jardin.jpg',
      'images/propiedades/residencia-frente-area-verde-lomas-i/09-jardin.jpg',
      'images/propiedades/residencia-frente-area-verde-lomas-i/10-estancia.jpg',
      'images/propiedades/residencia-frente-area-verde-lomas-i/11-escaleras.jpg',
      'images/propiedades/residencia-frente-area-verde-lomas-i/12-vestibulo-primer-nivel.jpg',
      'images/propiedades/residencia-frente-area-verde-lomas-i/13-master-suite-tina.jpg',
      'images/propiedades/residencia-frente-area-verde-lomas-i/14-bano-principal.jpg',
      'images/propiedades/residencia-frente-area-verde-lomas-i/15-vestidor.jpg',
      'images/propiedades/residencia-frente-area-verde-lomas-i/16-vestidor-vista-2.jpg',
      'images/propiedades/residencia-frente-area-verde-lomas-i/17-recamara-planta-baja.jpg',
      'images/propiedades/residencia-frente-area-verde-lomas-i/18-recamara-secundaria.jpg',
      'images/propiedades/residencia-frente-area-verde-lomas-i/19-bano-completo.jpg',
      'images/propiedades/residencia-frente-area-verde-lomas-i/20-sala-tv-bar.jpg',
      'images/propiedades/residencia-frente-area-verde-lomas-i/21-espacio-multiusos.jpg',
      'images/propiedades/residencia-frente-area-verde-lomas-i/22-recamara-secundaria-2.jpg',
      'images/propiedades/residencia-frente-area-verde-lomas-i/23-terraza.jpg'
    ],
    description: 'Residencia frente a área verde en Lomas de Angelópolis I con sala a doble altura, cocina con cubierta natural e isla, recámara en planta baja, máster suite con tina y un último nivel con sala de TV, bar y terraza con asador.',
    features: [
      'Estacionamiento semitechado para 2 autos',
      'Frente a área verde',
      'Sala a doble altura',
      'Cocina con cubierta natural, isla y torre de hornos',
      'Recámara en planta baja con baño completo',
      'Máster suite con balcón, vestidor, tina y doble lavamanos',
      '2 recámaras secundarias con baño completo',
      'Sala de TV y bar',
      'Espacio multiusos con opción a 5ª recámara',
      'Terraza con tarja y asador'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Arquitectura amplia frente a la naturaleza',
      paragraphs: [
        'Residencia en Lomas de Angelópolis I, frente a área verde, con 418 m² de construcción en un terreno de 209 m².',
        'La planta baja se organiza alrededor de una sala a doble altura, comedor y cocina con cubierta natural, isla y torre de hornos, con jardín posterior y una recámara con baño completo.',
        'La máster suite ofrece balcón, vestidor, tina y doble lavamanos, acompañada de dos recámaras con baño completo. El último nivel está pensado para el entretenimiento: sala de TV, bar, espacio multiusos y terraza con asador.'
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
            'Estacionamiento semitechado para 2 autos',
            'Recámara con baño completo',
            'Medio baño de visitas',
            'Jardín posterior',
            'Sala a doble altura',
            'Comedor',
            'Cocina con cubierta natural, isla, torre de hornos y alacena',
            'Bodega'
          ]
        },
        {
          number: '02',
          title: 'Primer nivel',
          items: [
            'Máster suite con balcón, vestidor, tina y doble lavamanos',
            '2 recámaras secundarias con baño completo y clóset cada una'
          ]
        },
        {
          number: '03',
          title: 'Segundo nivel',
          items: [
            'Sala de TV',
            'Bar',
            'Espacio multiusos con opción a 5ª recámara',
            'Baño completo',
            'Terraza con tarja y asador',
            'Área de lavado'
          ],
          amenities: true
        }
      ]
    }
  },
  {
    id: 13,
    slug: 'casas-preventa-lomas-iii',
    title: 'Casas en preventa y entrega inmediata en Lomas de Angelópolis III',
    location: 'Lomas de Angelópolis III, Puebla',
    zone: 'Lomas de Angelópolis',
    price: 3230000,
    priceLabel: 'Precio desde',
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 3,
    bathrooms: 2.5,
    parking: 2,
    landSize: 105,
    constructionSize: 140,
    image: 'images/propiedades/casas-preventa-lomas-iii/principal.jpg',
    gallery: [
      'images/propiedades/casas-preventa-lomas-iii/principal.jpg',
      'images/propiedades/casas-preventa-lomas-iii/01-comedor.jpg',
      'images/propiedades/casas-preventa-lomas-iii/02-cocina.jpg',
      'images/propiedades/casas-preventa-lomas-iii/03-sala-comedor.jpg',
      'images/propiedades/casas-preventa-lomas-iii/04-comedor-vista-2.jpg',
      'images/propiedades/casas-preventa-lomas-iii/05-cocina-vista-2.jpg',
      'images/propiedades/casas-preventa-lomas-iii/06-cocina-con-barra.jpg',
      'images/propiedades/casas-preventa-lomas-iii/07-sala-tv.jpg',
      'images/propiedades/casas-preventa-lomas-iii/08-jardin.jpg',
      'images/propiedades/casas-preventa-lomas-iii/09-recamara-principal.jpg',
      'images/propiedades/casas-preventa-lomas-iii/10-recamara-principal-vista-2.jpg',
      'images/propiedades/casas-preventa-lomas-iii/11-recamara.jpg',
      'images/propiedades/casas-preventa-lomas-iii/12-recamara-secundaria.jpg',
      'images/propiedades/casas-preventa-lomas-iii/13-vestidor.jpg',
      'images/propiedades/casas-preventa-lomas-iii/14-vestidor-vista-2.jpg',
      'images/propiedades/casas-preventa-lomas-iii/15-bano.jpg',
      'images/propiedades/casas-preventa-lomas-iii/16-bano-vista-2.jpg',
      'images/propiedades/casas-preventa-lomas-iii/17-medio-bano.jpg',
      'images/propiedades/casas-preventa-lomas-iii/18-roof-garden-pergola.jpg',
      'images/propiedades/casas-preventa-lomas-iii/19-roof-garden-vista.jpg'
    ],
    description: 'Residencias de tres niveles en Lomas de Angelópolis III, en preventa y entrega inmediata, con distribución personalizable, jardín privado desde 30 m² y roof garden. Precio final según modelo, terreno y equipamiento.',
    features: [
      'Preventa y entrega inmediata',
      'Terreno de 105 m²',
      'Construcción desde 140 m²',
      '3 niveles',
      'Distribución personalizable',
      'Jardín privado desde 30 m²',
      'Roof garden y terraza',
      'Opción de recámara en planta baja',
      'Acabados Ceniza o Génova',
      'Opciones de casa inteligente y paneles solares'
    ],
    featured: false,
    story: {
      eyebrow: 'El desarrollo',
      title: 'Una casa que se adapta a tu familia',
      paragraphs: [
        'Residencias de tres niveles en Lomas de Angelópolis III, en preventa y con unidades de entrega inmediata; la entrega programada es para enero o marzo de 2027, según disponibilidad.',
        'Cada casa tiene terreno de 105 m², construcción desde 140 m² y jardín privado desde 30 m², con distribución personalizable según el modelo y el avance de obra.',
        'Se puede elegir entre acabados Ceniza o Génova e integrar pérgolas, barandal de cristal, baño en planta baja, sistema de casa inteligente o paneles solares. El precio final depende del terreno, el modelo, la distribución y el equipamiento.'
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
            'Cochera',
            'Sala',
            'Comedor',
            'Cocina integral',
            'Medio baño de visitas, según configuración',
            'Jardín privado',
            'Opción de recámara con baño completo'
          ]
        },
        {
          number: '02',
          title: 'Primer nivel',
          items: [
            'Recámara principal',
            'Recámaras secundarias según distribución',
            'Opción de vestidor o clósets'
          ]
        },
        {
          number: '03',
          title: 'Segundo nivel',
          items: [
            'Roof garden',
            'Terraza',
            'Opción de recámara adicional',
            'Espacio para sala de TV',
            'Opción de pérgola'
          ]
        },
        {
          number: '04',
          title: 'Opciones de equipamiento',
          items: [
            'Acabados Ceniza (piso gris) o Génova (piso beige)',
            'Pérgola en cochera, jardín o roof garden',
            'Barandal de cristal',
            'Clóset de blancos',
            'Sistema de casa inteligente',
            'Paneles solares',
            'Sujeto a disponibilidad y cotización'
          ],
          amenities: true
        }
      ]
    }
  },
  {
    id: 14,
    slug: 'casa-parque-cuernavaca',
    title: 'Casa con cuarto de servicio en Parque Cuernavaca',
    location: 'Parque Cuernavaca, Lomas de Angelópolis, Puebla',
    zone: 'Lomas de Angelópolis',
    price: 3440000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 3,
    bathrooms: 4.5,
    parking: 2,
    landSize: 128,
    constructionSize: 187.83,
    image: 'images/propiedades/casa-parque-cuernavaca/principal.jpg',
    gallery: [
      'images/propiedades/casa-parque-cuernavaca/principal.jpg',
      'images/propiedades/casa-parque-cuernavaca/01-cocina-integral.jpg',
      'images/propiedades/casa-parque-cuernavaca/02-cocina-con-barra.jpg',
      'images/propiedades/casa-parque-cuernavaca/03-sala-comedor.jpg',
      'images/propiedades/casa-parque-cuernavaca/04-estancia.jpg',
      'images/propiedades/casa-parque-cuernavaca/05-recibidor-doble-altura.jpg',
      'images/propiedades/casa-parque-cuernavaca/06-recamara-principal.jpg',
      'images/propiedades/casa-parque-cuernavaca/07-recamara-con-closet.jpg',
      'images/propiedades/casa-parque-cuernavaca/08-recamara-secundaria.jpg',
      'images/propiedades/casa-parque-cuernavaca/09-recamara-secundaria-2.jpg',
      'images/propiedades/casa-parque-cuernavaca/10-bano-completo.jpg',
      'images/propiedades/casa-parque-cuernavaca/11-bano-principal.jpg',
      'images/propiedades/casa-parque-cuernavaca/12-bano-completo-2.jpg',
      'images/propiedades/casa-parque-cuernavaca/13-escaleras.jpg',
      'images/propiedades/casa-parque-cuernavaca/14-area-de-lavado.jpg',
      'images/propiedades/casa-parque-cuernavaca/15-bano-visitas.jpg'
    ],
    description: 'Casa en Parque Cuernavaca, muy cerca del nuevo Chedraui, con recibidor a doble altura, cocina con barra desayunadora, cuarto de servicio con acceso independiente y tres recámaras con baño completo; casa club con gym.',
    features: [
      '2 lugares de estacionamiento',
      'Recibidor con doble altura',
      'Cocina integral con barra desayunadora',
      'Cuarto de servicio con baño y acceso independiente',
      'Recámara principal con vestidor y balcón',
      '2 recámaras secundarias con baño completo',
      'Clóset de blancos',
      'Casa club con salón de fiestas y gym',
      'Muy cerca del nuevo Chedraui'
    ],
    featured: false,
    story: {
      eyebrow: 'La casa',
      title: 'Funcional, luminosa y bien ubicada',
      paragraphs: [
        'Casa en Parque Cuernavaca, Lomas de Angelópolis, muy cerca del nuevo Chedraui, con 187.83 m² de construcción en un terreno de 128 m².',
        'La planta baja tiene recibidor con doble altura, sala y comedor con muy buena iluminación, cocina integral con barra desayunadora, área de lavado techada y cuarto de servicio con baño completo y acceso independiente.',
        'En el primer nivel, la recámara principal cuenta con baño completo, vestidor y balcón, y las dos secundarias con baño completo y clóset amplio. El parque ofrece casa club, juegos infantiles y gym.'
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
            'Amplia cocina integral con barra desayunadora',
            'Sala y comedor con muy buena iluminación',
            'Recibidor con doble altura',
            'Baño de visitas',
            'Área de lavado techada',
            'Cuarto de servicio con baño completo y acceso independiente',
            'Área de jardín',
            'Dos lugares de estacionamiento'
          ]
        },
        {
          number: '02',
          title: 'Primer nivel',
          items: [
            'Recámara principal con baño completo, vestidor y balcón',
            '2 recámaras secundarias con baño completo y clóset amplio',
            'Clóset de blancos'
          ]
        },
        {
          number: '03',
          title: 'Amenidades',
          items: [
            'Casa club con salón de fiestas',
            'Jardín con juegos infantiles',
            'Gym'
          ],
          amenities: true
        }
      ]
    }
  },
  {
    id: 15,
    slug: 'residencia-family-room-lomas-iii',
    title: 'Residencia con family room y roof garden en Lomas de Angelópolis III',
    location: 'Lomas de Angelópolis III, Puebla',
    zone: 'Lomas de Angelópolis',
    price: 6000000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 4,
    bathrooms: 5,
    parking: 3,
    landSize: 179,
    constructionSize: 335,
    image: 'images/propiedades/residencia-family-room-lomas-iii/principal.jpg',
    gallery: [
      'images/propiedades/residencia-family-room-lomas-iii/principal.jpg',
      'images/propiedades/residencia-family-room-lomas-iii/01-sala-comedor.jpg',
      'images/propiedades/residencia-family-room-lomas-iii/02-cocina-con-isla.jpg',
      'images/propiedades/residencia-family-room-lomas-iii/03-cocina-vista-2.jpg',
      'images/propiedades/residencia-family-room-lomas-iii/04-doble-altura-jardin.jpg',
      'images/propiedades/residencia-family-room-lomas-iii/05-recibidor.jpg',
      'images/propiedades/residencia-family-room-lomas-iii/06-recamara-planta-baja.jpg',
      'images/propiedades/residencia-family-room-lomas-iii/07-bano-planta-baja.jpg',
      'images/propiedades/residencia-family-room-lomas-iii/08-escaleras.jpg',
      'images/propiedades/residencia-family-room-lomas-iii/09-vestibulo.jpg',
      'images/propiedades/residencia-family-room-lomas-iii/10-recamara-principal.jpg',
      'images/propiedades/residencia-family-room-lomas-iii/11-recamara-principal-vista-2.jpg',
      'images/propiedades/residencia-family-room-lomas-iii/12-vestidor.jpg',
      'images/propiedades/residencia-family-room-lomas-iii/13-vestidor-vista-2.jpg',
      'images/propiedades/residencia-family-room-lomas-iii/14-bano-principal.jpg',
      'images/propiedades/residencia-family-room-lomas-iii/15-cancel-bano-principal.jpg',
      'images/propiedades/residencia-family-room-lomas-iii/16-recamara-secundaria.jpg',
      'images/propiedades/residencia-family-room-lomas-iii/17-bano-completo.jpg',
      'images/propiedades/residencia-family-room-lomas-iii/18-recamara-secundaria-2.jpg',
      'images/propiedades/residencia-family-room-lomas-iii/19-bano-completo-2.jpg',
      'images/propiedades/residencia-family-room-lomas-iii/20-family-room.jpg',
      'images/propiedades/residencia-family-room-lomas-iii/21-barra-con-tarja.jpg',
      'images/propiedades/residencia-family-room-lomas-iii/22-roof-garden.jpg',
      'images/propiedades/residencia-family-room-lomas-iii/23-roof-garden-vista.jpg',
      'images/propiedades/residencia-family-room-lomas-iii/24-terraza.jpg'
    ],
    description: 'Residencia en Lomas de Angelópolis III con cochera para 3 autos, cocina en madera Pianova con isla de cuarzo negro, recámara en planta baja, tres recámaras con baño completo y un roof garden con family room, barra y terraza.',
    features: [
      'Cochera techada para 3 autos',
      'Cocina en madera Pianova con isla de cuarzo negro',
      'Parrilla, campana y torre de hornos',
      'Recámara en planta baja con baño completo',
      'Recámara principal con balcón y vestidor',
      '2 recámaras secundarias con baño completo',
      'Family room con barra y librero con puerta oculta',
      'Terraza amplia con pasto sintético',
      'Cuarto de servicio'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Detalles de diseño en cada nivel',
      paragraphs: [
        'Residencia en Lomas de Angelópolis III con 335 m² de construcción en un terreno de 179 m² y cochera techada para tres autos.',
        'La cocina integral en madera Pianova mate, con isla y barra de cuarzo negro con veta blanca, se integra a sala y comedor; la planta baja suma una recámara con clóset y baño completo, y jardín.',
        'La recámara principal tiene balcón, vestidor y baño con cancel de cristal templado, y las dos secundarias baño completo. El roof garden reúne family room con barra, acabados en porcelanato negro, librero con puerta oculta y una terraza amplia con pasto sintético.'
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
            'Cochera techada para 3 autos',
            'Sala',
            'Comedor',
            'Cocina integral con acabados en madera Pianova mate',
            'Isla y barra de cuarzo negro con veta blanca',
            'Parrilla, campana y torre de hornos',
            'Recámara con clóset y baño completo',
            'Jardín'
          ]
        },
        {
          number: '02',
          title: 'Primer nivel',
          items: [
            'Recámara principal con balcón, vestidor y baño completo con cancel de cristal templado',
            '2 recámaras secundarias con clóset',
            'Baño completo en cada recámara secundaria'
          ]
        },
        {
          number: '03',
          title: 'Segundo nivel · Roof garden',
          items: [
            'Family room',
            'Baño completo',
            'Barra con tarja',
            'Porcelanato negro con vetas blancas y lambrín',
            'Librero con puerta oculta',
            'Cuarto de servicio',
            'Terraza amplia con pasto sintético y jardinera'
          ],
          amenities: true
        }
      ]
    }
  },
  {
    id: 16,
    slug: 'residencia-estudio-lomas-ii',
    title: 'Residencia con estudio y family room en Lomas de Angelópolis II',
    location: 'Lomas de Angelópolis II, Puebla',
    zone: 'Lomas de Angelópolis',
    price: 8450000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 3,
    bathrooms: 4.5,
    parking: 2,
    landSize: 205,
    constructionSize: 395,
    image: 'images/propiedades/residencia-estudio-lomas-ii/principal.jpg',
    gallery: [
      'images/propiedades/residencia-estudio-lomas-ii/principal.jpg',
      'images/propiedades/residencia-estudio-lomas-ii/01-sala-comedor.jpg',
      'images/propiedades/residencia-estudio-lomas-ii/02-cocina-con-isla.jpg',
      'images/propiedades/residencia-estudio-lomas-ii/03-cocina-vista-2.jpg',
      'images/propiedades/residencia-estudio-lomas-ii/04-cocina-vista-3.jpg',
      'images/propiedades/residencia-estudio-lomas-ii/05-cocina-equipada.jpg',
      'images/propiedades/residencia-estudio-lomas-ii/06-escaleras-doble-altura.jpg',
      'images/propiedades/residencia-estudio-lomas-ii/07-estancia.jpg',
      'images/propiedades/residencia-estudio-lomas-ii/08-comedor.jpg',
      'images/propiedades/residencia-estudio-lomas-ii/09-estudio.jpg',
      'images/propiedades/residencia-estudio-lomas-ii/10-medio-bano.jpg',
      'images/propiedades/residencia-estudio-lomas-ii/11-recamara-principal.jpg',
      'images/propiedades/residencia-estudio-lomas-ii/12-vestidor.jpg',
      'images/propiedades/residencia-estudio-lomas-ii/13-vestidor-vista-2.jpg',
      'images/propiedades/residencia-estudio-lomas-ii/14-bano-principal.jpg',
      'images/propiedades/residencia-estudio-lomas-ii/15-bano-principal-tina.jpg',
      'images/propiedades/residencia-estudio-lomas-ii/16-recamara-secundaria.jpg',
      'images/propiedades/residencia-estudio-lomas-ii/17-bano-completo.jpg',
      'images/propiedades/residencia-estudio-lomas-ii/18-recamara-secundaria-2.jpg',
      'images/propiedades/residencia-estudio-lomas-ii/19-closet.jpg',
      'images/propiedades/residencia-estudio-lomas-ii/20-bano-completo-2.jpg',
      'images/propiedades/residencia-estudio-lomas-ii/21-family-room.jpg',
      'images/propiedades/residencia-estudio-lomas-ii/22-terraza.jpg',
      'images/propiedades/residencia-estudio-lomas-ii/23-vestibulo.jpg'
    ],
    description: 'Residencia en Lomas de Angelópolis II con doble acceso, estudio para home office, cocina con acabados de lujo, tres recámaras con baño completo y roof garden con family room.',
    features: [
      'Estacionamiento para 2 autos',
      'Doble acceso: principal y de servicio',
      'Estudio ideal para home office',
      'Cocina equipada con acabados de lujo',
      'Jardín privado',
      '3 recámaras con baño completo',
      'Recámara principal con vestidor',
      'Roof garden con family room',
      'Cuarto de lavado'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Elegancia para trabajar, convivir y descansar',
      paragraphs: [
        'Residencia en Lomas de Angelópolis II con 395 m² de construcción en un terreno de 205 m², con doble acceso: principal y de servicio.',
        'La planta baja ofrece estudio ideal para home office, amplia sala, comedor con excelente iluminación natural, cocina equipada con acabados de lujo y jardín privado.',
        'En la planta alta, tres recámaras con baño completo, la principal con vestidor y gran amplitud; el roof garden suma family room, cuarto de lavado y baño completo, con espacio para reuniones o crecimiento futuro.'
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
            'Estudio ideal para home office',
            'Medio baño de visitas',
            'Amplia sala',
            'Comedor con excelente iluminación natural',
            'Jardín privado',
            'Cocina equipada con acabados de lujo'
          ]
        },
        {
          number: '02',
          title: 'Planta alta',
          items: [
            '3 recámaras con baño completo',
            'Recámara principal con vestidor y excelente amplitud'
          ]
        },
        {
          number: '03',
          title: 'Roof garden',
          items: [
            'Family room',
            'Cuarto de lavado',
            'Baño completo',
            'Espacio para reuniones, descanso o crecimiento futuro'
          ],
          amenities: true
        }
      ]
    }
  },
  {
    id: 17,
    slug: 'residencia-jardin-interior-lomas-iii',
    title: 'Residencia con jardín interior y roof garden en Lomas de Angelópolis III',
    location: 'Lomas de Angelópolis III, Puebla',
    zone: 'Lomas de Angelópolis',
    price: 7760000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 5,
    bathrooms: 6,
    parking: 2,
    landSize: 211,
    constructionSize: 384,
    image: 'images/propiedades/residencia-jardin-interior-lomas-iii/principal.jpg',
    gallery: [
      'images/propiedades/residencia-jardin-interior-lomas-iii/principal.jpg',
      'images/propiedades/residencia-jardin-interior-lomas-iii/01-sala-doble-altura.jpg',
      'images/propiedades/residencia-jardin-interior-lomas-iii/02-doble-altura-jardin.jpg',
      'images/propiedades/residencia-jardin-interior-lomas-iii/03-cocina-con-isla.jpg',
      'images/propiedades/residencia-jardin-interior-lomas-iii/04-cocina-vista-2.jpg',
      'images/propiedades/residencia-jardin-interior-lomas-iii/05-cocina-vista-3.jpg',
      'images/propiedades/residencia-jardin-interior-lomas-iii/06-cocina-y-comedor.jpg',
      'images/propiedades/residencia-jardin-interior-lomas-iii/07-sala-jardin.jpg',
      'images/propiedades/residencia-jardin-interior-lomas-iii/08-comedor-jardin.jpg',
      'images/propiedades/residencia-jardin-interior-lomas-iii/09-recibidor-jardin-interior.jpg',
      'images/propiedades/residencia-jardin-interior-lomas-iii/10-escaleras.jpg',
      'images/propiedades/residencia-jardin-interior-lomas-iii/11-vestibulo.jpg',
      'images/propiedades/residencia-jardin-interior-lomas-iii/12-recamara-principal.jpg',
      'images/propiedades/residencia-jardin-interior-lomas-iii/13-vestidor-con-isla.jpg',
      'images/propiedades/residencia-jardin-interior-lomas-iii/14-vestidor-vista-2.jpg',
      'images/propiedades/residencia-jardin-interior-lomas-iii/15-bano-principal.jpg',
      'images/propiedades/residencia-jardin-interior-lomas-iii/16-recamara-secundaria.jpg',
      'images/propiedades/residencia-jardin-interior-lomas-iii/17-bano-completo.jpg',
      'images/propiedades/residencia-jardin-interior-lomas-iii/18-recamara-secundaria-2.jpg',
      'images/propiedades/residencia-jardin-interior-lomas-iii/19-bano-completo-2.jpg',
      'images/propiedades/residencia-jardin-interior-lomas-iii/20-recamara-planta-baja.jpg',
      'images/propiedades/residencia-jardin-interior-lomas-iii/21-family-room.jpg',
      'images/propiedades/residencia-jardin-interior-lomas-iii/22-bar.jpg',
      'images/propiedades/residencia-jardin-interior-lomas-iii/23-roof-garden.jpg'
    ],
    description: 'Residencia en Lomas de Angelópolis III con sala a doble altura, jardín interior y exterior, recámara en planta baja, recámara principal con vestidor con isla y un tercer nivel con family room, bar, recámara y roof garden.',
    features: [
      'Cochera techada para 2 autos',
      'Sala con doble altura',
      'Jardín interior y jardín exterior',
      'Recámara en planta baja con baño completo',
      'Recámara principal con vestidor con isla',
      '2 recámaras secundarias con baño completo',
      'Family room amplio y bar',
      'Recámara adicional en tercer nivel',
      'Roof garden con rejilla Irving'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Luz natural y un árbol al centro de la casa',
      paragraphs: [
        'Residencia en Lomas de Angelópolis III con 384 m² de construcción sobre un terreno de 211 m².',
        'La planta baja se ilumina desde un jardín interior: sala con doble altura, comedor, cocina con alacena, jardín exterior y una recámara con clóset y baño completo.',
        'En la segunda planta, la recámara principal tiene vestidor con isla y baño completo, y dos recámaras cuentan con baño propio. El tercer nivel reúne family room amplio, bar, recámara con baño y roof garden con rejilla Irving que deja pasar la luz hacia el jardín y el árbol interior.'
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
            'Recámara con baño completo y clóset',
            'Medio baño de visitas',
            'Sala con doble altura',
            'Jardín interior',
            'Jardín exterior',
            'Cocina',
            'Comedor',
            'Alacena'
          ]
        },
        {
          number: '02',
          title: 'Segunda planta',
          items: [
            'Recámara principal con vestidor, isla y baño completo',
            '2 recámaras secundarias con clóset y baño completo cada una'
          ]
        },
        {
          number: '03',
          title: 'Tercer nivel',
          items: [
            'Roof garden con rejilla Irving que da luz al jardín y árbol interior',
            'Family room amplio',
            'Bar',
            'Medio baño',
            'Cuarto de lavado y área de tendido',
            'Recámara con clóset y baño completo'
          ],
          amenities: true
        }
      ]
    }
  },
  {
    id: 18,
    slug: 'penthouse-amueblado-sonata',
    title: 'Penthouse amueblado con jacuzzi y vista en Sonata',
    location: 'Sonata, Lomas de Angelópolis, Puebla',
    zone: 'Lomas de Angelópolis',
    price: 17000000,
    operation: 'Venta',
    type: 'Departamento',
    bedrooms: 3,
    bathrooms: 5.5,
    parking: 3,
    landSize: 0,
    constructionSize: 400,
    image: 'images/propiedades/penthouse-amueblado-sonata/principal.jpg',
    gallery: [
      'images/propiedades/penthouse-amueblado-sonata/principal.jpg',
      'images/propiedades/penthouse-amueblado-sonata/01-sala-vista.jpg',
      'images/propiedades/penthouse-amueblado-sonata/02-skyview.jpg',
      'images/propiedades/penthouse-amueblado-sonata/03-skyview-vista-2.jpg',
      'images/propiedades/penthouse-amueblado-sonata/04-terraza.jpg',
      'images/propiedades/penthouse-amueblado-sonata/05-jacuzzi.jpg',
      'images/propiedades/penthouse-amueblado-sonata/06-vista-volcanes.jpg',
      'images/propiedades/penthouse-amueblado-sonata/07-vista-panoramica.jpg',
      'images/propiedades/penthouse-amueblado-sonata/08-sala.jpg',
      'images/propiedades/penthouse-amueblado-sonata/09-comedor.jpg',
      'images/propiedades/penthouse-amueblado-sonata/10-comedor-vista-2.jpg',
      'images/propiedades/penthouse-amueblado-sonata/11-cocina.jpg',
      'images/propiedades/penthouse-amueblado-sonata/12-cocina-barra.jpg',
      'images/propiedades/penthouse-amueblado-sonata/13-sala-tv.jpg',
      'images/propiedades/penthouse-amueblado-sonata/14-recamara-principal.jpg',
      'images/propiedades/penthouse-amueblado-sonata/15-recamara-principal-vista-2.jpg',
      'images/propiedades/penthouse-amueblado-sonata/16-bano-principal.jpg',
      'images/propiedades/penthouse-amueblado-sonata/17-recamara-secundaria.jpg',
      'images/propiedades/penthouse-amueblado-sonata/18-bano-completo.jpg',
      'images/propiedades/penthouse-amueblado-sonata/19-recamara-secundaria-2.jpg',
      'images/propiedades/penthouse-amueblado-sonata/20-bano-completo-2.jpg',
      'images/propiedades/penthouse-amueblado-sonata/21-terraza-vista.jpg',
      'images/propiedades/penthouse-amueblado-sonata/22-amenidades-lounge.jpg',
      'images/propiedades/penthouse-amueblado-sonata/23-amenidades-sala-juegos.jpg',
      'images/propiedades/penthouse-amueblado-sonata/24-amenidades-terraza.jpg',
      'images/propiedades/penthouse-amueblado-sonata/25-amenidades-jardin.jpg',
      'images/propiedades/penthouse-amueblado-sonata/26-amenidades-cine.jpg'
    ],
    description: 'Penthouse amueblado de 400 m² en Sonata, Lomas de Angelópolis, con skyview, terraza, jacuzzi con vista a los volcanes, tres recámaras con baño completo, estudio y 3 lugares de estacionamiento; amenidades con alberca techada, gimnasio y cine.',
    features: [
      '400 m² de superficie',
      'Amueblado',
      'Skyview con terraza',
      'Jacuzzi con baño completo',
      'Vista a la ciudad y a los volcanes',
      '3 recámaras con baño completo',
      'Estudio',
      'Sala de TV con balcón',
      '3 lugares de estacionamiento y bodega',
      'Alberca techada, gimnasio y cine'
    ],
    featured: false,
    story: {
      eyebrow: 'El penthouse',
      title: 'Vivir en lo alto de Lomas de Angelópolis',
      paragraphs: [
        'Penthouse amueblado de 400 m² en Sonata, Lomas de Angelópolis, con vistas abiertas a la ciudad y a los volcanes.',
        'Sala, comedor y cocina abierta con barra de granito se integran a una sala de TV con balcón; la recámara principal tiene vestidor y baño completo, y las dos secundarias baño completo y clóset.',
        'El skyview con terraza y jacuzzi es el corazón del penthouse. Incluye estudio, cuarto de servicio con baño, 3 lugares de estacionamiento y bodega, con amenidades como alberca techada, gimnasio, lounge y cine.'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución por niveles',
      levels: [
        {
          number: '01',
          title: 'Interior',
          items: [
            'Sala y comedor',
            'Cocina abierta con barra de granito y alacena',
            'Sala de TV con balcón',
            'Recámara principal con vestidor y baño completo',
            '2 recámaras secundarias con baño completo y clóset',
            'Estudio',
            'Baño de visitas',
            'Área de lavado',
            'Cuarto de servicio con baño completo',
            'Clóset de blancos'
          ]
        },
        {
          number: '02',
          title: 'Skyview',
          items: [
            'Terraza',
            'Jacuzzi',
            'Baño completo en zona de jacuzzi',
            'Vista a la ciudad y a los volcanes'
          ]
        },
        {
          number: '03',
          title: 'Estacionamiento y bodega',
          items: [
            '3 lugares de estacionamiento',
            'Bodega en departamento',
            'Bodega en sótano'
          ]
        },
        {
          number: '04',
          title: 'Amenidades',
          items: [
            'Alberca techada',
            'Gimnasio',
            'Lounge',
            'Salón de usos múltiples con cocina',
            'Área infantil',
            'Terrazas',
            'Cine'
          ],
          amenities: true
        }
      ]
    }
  }
];
