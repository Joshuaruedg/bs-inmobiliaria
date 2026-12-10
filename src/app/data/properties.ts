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
    featured: false,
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
    title: 'Casas en venta en Xilotzingo',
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
    description: 'Casas en venta en Xilotzingo, Puebla, con espacios funcionales, excelente iluminación natural y una distribución diseñada para aprovechar cada área del hogar. Cuentan con cocina integral equipada, patio trasero privado y tres recámaras.',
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
      'Precio desde $2,480,000 MXN',
      'Casa terminada desde $2,580,000 MXN'
    ],
    featured: false,
    priceLabel: 'Precio desde',
    story: {
      eyebrow: 'La residencia',
      title: 'Un hogar funcional, contemporáneo y lleno de luz',
      paragraphs: [
        'Casas en venta en Xilotzingo, Puebla, diseñadas para aprovechar cada espacio con una distribución funcional, acabados contemporáneos y excelente iluminación natural.',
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
            'Desde $2,480,000 MXN',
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
    title: 'Residencia en venta con roof garden en Parque Tlaxcala',
    location: 'Parque Tlaxcala, Lomas de Angelópolis, Puebla',
    zone: 'Lomas de Angelópolis',
    price: 6150000,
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
    description: 'Residencia en venta en Parque Tlaxcala con sala a doble altura, cocina con isla y cubiertas de mármol negro, recámara en planta baja, recámara principal con vestidor con isla y roof garden con vista a los volcanes.',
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
    featured: true,
    featuredImage: 'images/propiedades/residencia-preventa-parque-tlaxcala/portada-destacada.jpg',
    featuredOrder: 1,
    story: {
      eyebrow: 'La residencia',
      title: 'Amplitud y vistas en Parque Tlaxcala',
      paragraphs: [
        'Residencia en venta en Parque Tlaxcala, Lomas de Angelópolis, con 315 m² de construcción sobre un terreno de 173 m².',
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
    title: 'Casas en venta en Lomas de Angelópolis III',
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
    description: 'Residencias de tres niveles en Lomas de Angelópolis III, en venta y con entrega inmediata, con distribución personalizable, jardín privado desde 30 m² y roof garden. Precio final según modelo, terreno y equipamiento.',
    features: [
      'Unidades con entrega inmediata',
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
        'Residencias de tres niveles en Lomas de Angelópolis III, en venta y con unidades de entrega inmediata; la entrega programada es para enero o marzo de 2027, según disponibilidad.',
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
    featured: true,
    featuredImage: 'images/propiedades/penthouse-amueblado-sonata/06-vista-volcanes.jpg',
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
  },
  {
    id: 19,
    slug: 'casa-en-preventa-lomas-de-angelopolis-iii-rp4472',
    title: 'Casa en venta Lomas de Angelópolis III',
    location: 'Lomas de Angelópolis III, San Andrés Cholula, Puebla',
    zone: 'Lomas de Angelópolis',
    price: 12950000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 6,
    bathrooms: 7,
    parking: 3,
    landSize: 246,
    constructionSize: 475,
    image: 'images/propiedades/casa-en-preventa-lomas-de-angelopolis-iii-rp4472/principal.jpg',
    gallery: [
      'images/propiedades/casa-en-preventa-lomas-de-angelopolis-iii-rp4472/principal.jpg',
      'images/propiedades/casa-en-preventa-lomas-de-angelopolis-iii-rp4472/01.jpg',
      'images/propiedades/casa-en-preventa-lomas-de-angelopolis-iii-rp4472/02.jpg',
      'images/propiedades/casa-en-preventa-lomas-de-angelopolis-iii-rp4472/03.jpg',
      'images/propiedades/casa-en-preventa-lomas-de-angelopolis-iii-rp4472/04.jpg',
      'images/propiedades/casa-en-preventa-lomas-de-angelopolis-iii-rp4472/05.jpg',
      'images/propiedades/casa-en-preventa-lomas-de-angelopolis-iii-rp4472/06.jpg',
      'images/propiedades/casa-en-preventa-lomas-de-angelopolis-iii-rp4472/07.jpg',
      'images/propiedades/casa-en-preventa-lomas-de-angelopolis-iii-rp4472/08.jpg',
      'images/propiedades/casa-en-preventa-lomas-de-angelopolis-iii-rp4472/09.jpg',
      'images/propiedades/casa-en-preventa-lomas-de-angelopolis-iii-rp4472/10.jpg',
      'images/propiedades/casa-en-preventa-lomas-de-angelopolis-iii-rp4472/11.jpg',
      'images/propiedades/casa-en-preventa-lomas-de-angelopolis-iii-rp4472/12.jpg',
      'images/propiedades/casa-en-preventa-lomas-de-angelopolis-iii-rp4472/13.jpg',
      'images/propiedades/casa-en-preventa-lomas-de-angelopolis-iii-rp4472/14.jpg',
      'images/propiedades/casa-en-preventa-lomas-de-angelopolis-iii-rp4472/15.jpg',
      'images/propiedades/casa-en-preventa-lomas-de-angelopolis-iii-rp4472/16.jpg',
      'images/propiedades/casa-en-preventa-lomas-de-angelopolis-iii-rp4472/17.jpg'
    ],
    description: 'Casa en venta en Lomas de Angelópolis III, San Andrés Cholula, con 475 m² de construcción y terreno de 246 m².',
    features: [
      'Balcón',
      'Cisterna',
      'Facilidad para estacionarse',
      'Garaje',
      'Jardín',
      'Roof garden',
      'Terraza',
      'Cocina',
      'Cocina integral',
      'Cuarto de servicio',
      'Dos plantas',
      'Estudio',
      'Fraccionamiento privado',
      'Hidroneumático',
      'Seguridad 24 horas',
      'Cine',
      'Gimnasio',
      'Salón de usos múltiples',
      'Estacionamiento techado',
      'Recámara en planta baja',
      'Área de juegos infantiles'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa en venta Lomas de Angelópolis III',
      paragraphs: [
        'Casa en venta en Lomas de Angelópolis III, San Andrés Cholula, con 475 m² de construcción y terreno de 246 m².'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Planta baja',
          items: [
            'Garage para 3 autos',
            'Pasillo de servicio',
            'Oficina con entrada independiente o recámara con baño completo',
            'Cocina con isla',
            'Cuarto de despensa',
            'Cuarto de servicio con baño completo',
            'Jardín con 50 m2',
            'Sala a doble altura',
            'Comedor con terraza',
            'Cubo de escalera triple altura'
          ]
        },
        {
          number: '02',
          title: '1er nivel',
          items: [
            'Sala TV',
            'Habitación principal 32 m2 área de cama, vestidor amplio, baño con con doble regadera, tina, jardín interior en baño',
            '2 recámaras secundarias con baño completo cada una y walking closet en ambas recámaras'
          ]
        },
        {
          number: '03',
          title: 'Roof garden',
          items: [
            'Sala de juegos o gimnasio con tarja',
            'Medio baño',
            'Pergolado en terraza',
            'Área para asador con tarja',
            '2 recámaras con closet y baño independiente cada una',
            'Cuarto de lavado',
            'Área de tendido',
            'Bodega o cuarto de planchado'
          ]
        }
      ]
    }
  },
  {
    id: 20,
    slug: 'casa-en-venta-lomas-de-angelopolis-cascatta-se7749',
    title: 'Casa en venta Lomas de Angelópolis Cascatta',
    location: 'Lomas de Angelópolis III, San Andrés Cholula, Puebla',
    zone: 'Cascatta',
    price: 3950000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 3,
    bathrooms: 3.5,
    parking: 2,
    landSize: 145,
    constructionSize: 207,
    image: 'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-se7749/principal.jpg',
    gallery: [
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-se7749/principal.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-se7749/01.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-se7749/02.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-se7749/03.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-se7749/04.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-se7749/05.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-se7749/06.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-se7749/07.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-se7749/08.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-se7749/09.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-se7749/10.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-se7749/11.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-se7749/12.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-se7749/13.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-se7749/14.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-se7749/15.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-se7749/16.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-se7749/17.jpg'
    ],
    description: 'Casa en venta en Lomas de Angelópolis III, San Andrés Cholula, con 207 m² de construcción y terreno de 145 m².',
    features: [
      'Balcón',
      'Cisterna',
      'Jardín',
      'Roof garden',
      'Cocina integral',
      'Fraccionamiento privado',
      'Seguridad 24 horas',
      'Área de juegos infantiles'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa en venta Lomas de Angelópolis Cascatta',
      paragraphs: [
        'Casa en venta en Lomas de Angelópolis III, San Andrés Cholula, con 207 m² de construcción y terreno de 145 m².'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Detalles',
          items: [
            'Frente a área verde',
            'Cisterna de 10,000 litros',
            'Sistema de hidroneumático'
          ]
        },
        {
          number: '02',
          title: 'Planta baja',
          items: [
            'Medio Baño de vistas',
            'Sala',
            'Comedor con hermosa vista al jardín',
            'Cocina con alacena',
            'Bodeguita',
            'Jardín trasero',
            'Dos lugares de estacionamiento'
          ]
        },
        {
          number: '03',
          title: 'Segundo Nivel',
          items: [
            'Recámara principal con vestidor, baño y balcón',
            'Dos recámaras con closet y baño compartido (balcón con vista al jardín)'
          ]
        },
        {
          number: '04',
          title: 'Roof Garden',
          items: [
            'Cuarto de lavado',
            'Área de tendido',
            'Baño completo',
            'Terraza'
          ]
        }
      ]
    }
  },
  {
    id: 21,
    slug: 'casa-en-venta-parque-lima-lomas-de-angelopolis-sr0716',
    title: 'Casa en venta Parque Lima Lomas de Angelópolis',
    location: 'Lomas de Angelópolis, San Andrés Cholula, Puebla',
    zone: 'Lomas de Angelópolis',
    price: 4150000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 3,
    bathrooms: 4,
    parking: 2,
    landSize: 145,
    constructionSize: 284,
    image: 'images/propiedades/casa-en-venta-parque-lima-lomas-de-angelopolis-sr0716/principal.jpg',
    gallery: [
      'images/propiedades/casa-en-venta-parque-lima-lomas-de-angelopolis-sr0716/principal.jpg',
      'images/propiedades/casa-en-venta-parque-lima-lomas-de-angelopolis-sr0716/01.jpg',
      'images/propiedades/casa-en-venta-parque-lima-lomas-de-angelopolis-sr0716/02.jpg',
      'images/propiedades/casa-en-venta-parque-lima-lomas-de-angelopolis-sr0716/03.jpg',
      'images/propiedades/casa-en-venta-parque-lima-lomas-de-angelopolis-sr0716/04.jpg',
      'images/propiedades/casa-en-venta-parque-lima-lomas-de-angelopolis-sr0716/05.jpg',
      'images/propiedades/casa-en-venta-parque-lima-lomas-de-angelopolis-sr0716/06.jpg',
      'images/propiedades/casa-en-venta-parque-lima-lomas-de-angelopolis-sr0716/07.jpg',
      'images/propiedades/casa-en-venta-parque-lima-lomas-de-angelopolis-sr0716/08.jpg',
      'images/propiedades/casa-en-venta-parque-lima-lomas-de-angelopolis-sr0716/09.jpg',
      'images/propiedades/casa-en-venta-parque-lima-lomas-de-angelopolis-sr0716/10.jpg',
      'images/propiedades/casa-en-venta-parque-lima-lomas-de-angelopolis-sr0716/11.jpg',
      'images/propiedades/casa-en-venta-parque-lima-lomas-de-angelopolis-sr0716/12.jpg',
      'images/propiedades/casa-en-venta-parque-lima-lomas-de-angelopolis-sr0716/13.jpg',
      'images/propiedades/casa-en-venta-parque-lima-lomas-de-angelopolis-sr0716/14.jpg',
      'images/propiedades/casa-en-venta-parque-lima-lomas-de-angelopolis-sr0716/15.jpg',
      'images/propiedades/casa-en-venta-parque-lima-lomas-de-angelopolis-sr0716/16.jpg',
      'images/propiedades/casa-en-venta-parque-lima-lomas-de-angelopolis-sr0716/17.jpg'
    ],
    description: 'Casa en venta en Lomas de Angelópolis, San Andrés Cholula, con 284 m² de construcción y terreno de 145 m².',
    features: [
      'Garaje',
      'Jardín',
      'Roof garden',
      'Terraza',
      'Cocina',
      'Cocina integral',
      'Dos plantas',
      'Fraccionamiento privado',
      'Hidroneumático',
      'Seguridad 24 horas',
      'Salón de usos múltiples'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa en venta Parque Lima Lomas de Angelópolis',
      paragraphs: [
        'Casa en venta en Lomas de Angelópolis, San Andrés Cholula, con 284 m² de construcción y terreno de 145 m².'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Detalles',
          items: [
            'Bonita vista al parque de las mariposas'
          ]
        },
        {
          number: '02',
          title: 'Planta baja',
          items: [
            'Cocina integral cerrada con acabado en granito, doble despensa y entrada independiente por la cochera',
            'Sala comedor',
            'Dos lugares de estacionamiento',
            'Baño de visitas',
            'Jardín trasero',
            'Área de lavado'
          ]
        },
        {
          number: '03',
          title: '1er nivel',
          items: [
            'Tres recámaras todas con baño y closet, la principal con vestidor y balcón',
            'Clóset de blancos'
          ]
        },
        {
          number: '04',
          title: '2do nivel',
          items: [
            'Roof garden con sala de tv',
            'Medio baño',
            'Terraza'
          ]
        }
      ]
    }
  },
  {
    id: 22,
    slug: 'casa-en-venta-lomas-de-angelopolis-cascatta-tf0430',
    title: 'Casa en Venta Lomas de Angelópolis Cascatta',
    location: 'Lomas de Angelópolis, San Andrés Cholula, Puebla',
    zone: 'Cascatta',
    price: 6350000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 4,
    bathrooms: 4.5,
    parking: 2,
    landSize: 181,
    constructionSize: 350,
    image: 'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-tf0430/principal.jpg',
    gallery: [
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-tf0430/principal.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-tf0430/01.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-tf0430/02.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-tf0430/03.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-tf0430/04.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-tf0430/05.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-tf0430/06.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-tf0430/07.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-tf0430/08.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-tf0430/09.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-tf0430/10.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-tf0430/11.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-tf0430/12.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-tf0430/13.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-tf0430/14.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-tf0430/15.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-tf0430/16.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-tf0430/17.jpg'
    ],
    description: 'La casa cuenta con mosquiteros y cortinas automatizadas',
    features: [
      'Estacionamiento techado',
      'Facilidad para estacionarse',
      'Roof garden',
      'Terraza',
      'Cocina integral',
      'Cuarto de servicio',
      'Dos plantas',
      'Fraccionamiento privado',
      'Hidroneumático',
      'Seguridad 24 horas',
      'Área de juegos infantiles',
      'Salón de usos múltiples'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa en Venta Lomas de Angelópolis Cascatta',
      paragraphs: [
        'La casa cuenta con mosquiteros y cortinas automatizadas'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Planta baja',
          items: [
            'Cochera techada para dos autos',
            'Baño de visitas',
            'Cava y bodega',
            'Sala',
            'Comedor',
            'Cocina con isla',
            'Alacena',
            'Jardín posterior'
          ]
        },
        {
          number: '02',
          title: '1er nivel',
          items: [
            'Recamara principal con vestidor y baño completo con tina',
            'Dos recamaras secundarias con closet y baño completo cada una',
            'Sala de TV'
          ]
        },
        {
          number: '03',
          title: '2doo nivel',
          items: [
            'Family room',
            'Recamara secundaria con closet y baño completo',
            'Área de lavado',
            'Cuarto de servicio con baño',
            'Terraza con pérgola'
          ]
        }
      ]
    }
  },
  {
    id: 23,
    slug: 'terreno-en-venta-haras-campestre-tr9999',
    title: 'Terreno en Venta Harás Campestre',
    location: 'Campestre Haras, Amozoc, Puebla',
    zone: 'Amozoc',
    price: 1500000,
    operation: 'Venta',
    type: 'Terreno',
    bedrooms: 0,
    bathrooms: 0,
    parking: 0,
    landSize: 396.4,
    constructionSize: 0,
    image: 'images/propiedades/terreno-en-venta-haras-campestre-tr9999/principal.jpg',
    gallery: [
      'images/propiedades/terreno-en-venta-haras-campestre-tr9999/principal.jpg',
      'images/propiedades/terreno-en-venta-haras-campestre-tr9999/01.jpg',
      'images/propiedades/terreno-en-venta-haras-campestre-tr9999/02.jpg',
      'images/propiedades/terreno-en-venta-haras-campestre-tr9999/03.jpg',
      'images/propiedades/terreno-en-venta-haras-campestre-tr9999/04.jpg',
      'images/propiedades/terreno-en-venta-haras-campestre-tr9999/05.jpg',
      'images/propiedades/terreno-en-venta-haras-campestre-tr9999/06.jpg'
    ],
    description: 'El terreno se encuentra en los primeros clúster a la entrada de Harás Campestre, cercano a tiendas de conveniencia, vigilancia 24/7.',
    features: [
      'Fraccionamiento privado',
      'Seguridad 24 horas'
    ],
    featured: false,
    story: {
      eyebrow: 'El terreno',
      title: 'Terreno en Venta Harás Campestre',
      paragraphs: [
        'El terreno se encuentra en los primeros clúster a la entrada de Harás Campestre, cercano a tiendas de conveniencia, vigilancia 24/7.'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Detalles',
          items: [
            'Harás Campestre'
          ]
        }
      ]
    }
  },
  {
    id: 24,
    slug: 'casa-en-venta-cholula-ts5421',
    title: 'Casa en Venta Cholula',
    location: 'Cholula, San Pedro Cholula, Puebla',
    zone: 'Cholula',
    price: 3200000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 3,
    bathrooms: 2.5,
    parking: 2,
    landSize: 97.5,
    constructionSize: 171,
    image: 'images/propiedades/casa-en-venta-cholula-ts5421/principal.jpg',
    gallery: [
      'images/propiedades/casa-en-venta-cholula-ts5421/principal.jpg',
      'images/propiedades/casa-en-venta-cholula-ts5421/01.jpg',
      'images/propiedades/casa-en-venta-cholula-ts5421/02.jpg',
      'images/propiedades/casa-en-venta-cholula-ts5421/03.jpg',
      'images/propiedades/casa-en-venta-cholula-ts5421/04.jpg',
      'images/propiedades/casa-en-venta-cholula-ts5421/05.jpg',
      'images/propiedades/casa-en-venta-cholula-ts5421/06.jpg',
      'images/propiedades/casa-en-venta-cholula-ts5421/07.jpg',
      'images/propiedades/casa-en-venta-cholula-ts5421/08.jpg',
      'images/propiedades/casa-en-venta-cholula-ts5421/09.jpg',
      'images/propiedades/casa-en-venta-cholula-ts5421/10.jpg',
      'images/propiedades/casa-en-venta-cholula-ts5421/11.jpg',
      'images/propiedades/casa-en-venta-cholula-ts5421/12.jpg',
      'images/propiedades/casa-en-venta-cholula-ts5421/13.jpg',
      'images/propiedades/casa-en-venta-cholula-ts5421/14.jpg',
      'images/propiedades/casa-en-venta-cholula-ts5421/15.jpg',
      'images/propiedades/casa-en-venta-cholula-ts5421/16.jpg',
      'images/propiedades/casa-en-venta-cholula-ts5421/17.jpg'
    ],
    description: '¡Excelente iluminación y bonita vista!',
    features: [
      'Cocina integral',
      'Fraccionamiento privado',
      'Seguridad 24 horas'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa en Venta Cholula',
      paragraphs: [
        '¡Excelente iluminación y bonita vista!'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Detalles',
          items: [
            'Residencial Dávica Cholula',
            'Conjunto cerrado 10 Casas',
            'Vigilancia 24 horas',
            'Área verde',
            'Entrega inmediata'
          ]
        },
        {
          number: '02',
          title: 'Planta baja',
          items: [
            'Dos lugares de estacionamiento',
            'Entrada doble altura',
            'Baño visitas',
            'Sala comedor con vista al jardín',
            'Cocina con barra desayunadora',
            'Área de lavado',
            'Jardín trasero'
          ]
        },
        {
          number: '03',
          title: 'Primer nivel',
          items: [
            'Sala de TV',
            'Dos recámaras secundarias con clóset, baño completo compartido'
          ]
        },
        {
          number: '04',
          title: 'Segundo nivel',
          items: [
            'Recámara principal con balcón, clóset y baño completo',
            'Roof garden con terraza'
          ]
        }
      ]
    }
  },
  {
    id: 25,
    slug: 'consultorio-en-venta-torres-medicas-angelopolis-tt8515',
    title: 'Consultorio en Venta Torres Médicas Angelópolis',
    location: 'Ciudad Judicial, San Andrés Cholula, Puebla',
    zone: 'Cholula',
    price: 2268000,
    operation: 'Venta',
    type: 'Local comercial',
    bedrooms: 0,
    bathrooms: 0.5,
    parking: 0,
    landSize: 0,
    constructionSize: 33,
    image: 'images/propiedades/consultorio-en-venta-torres-medicas-angelopolis-tt8515/principal.jpg',
    gallery: [
      'images/propiedades/consultorio-en-venta-torres-medicas-angelopolis-tt8515/principal.jpg',
      'images/propiedades/consultorio-en-venta-torres-medicas-angelopolis-tt8515/01.jpg',
      'images/propiedades/consultorio-en-venta-torres-medicas-angelopolis-tt8515/02.jpg',
      'images/propiedades/consultorio-en-venta-torres-medicas-angelopolis-tt8515/03.jpg',
      'images/propiedades/consultorio-en-venta-torres-medicas-angelopolis-tt8515/04.jpg',
      'images/propiedades/consultorio-en-venta-torres-medicas-angelopolis-tt8515/05.jpg',
      'images/propiedades/consultorio-en-venta-torres-medicas-angelopolis-tt8515/06.jpg',
      'images/propiedades/consultorio-en-venta-torres-medicas-angelopolis-tt8515/07.jpg',
      'images/propiedades/consultorio-en-venta-torres-medicas-angelopolis-tt8515/08.jpg',
      'images/propiedades/consultorio-en-venta-torres-medicas-angelopolis-tt8515/09.jpg',
      'images/propiedades/consultorio-en-venta-torres-medicas-angelopolis-tt8515/10.jpg',
      'images/propiedades/consultorio-en-venta-torres-medicas-angelopolis-tt8515/11.jpg',
      'images/propiedades/consultorio-en-venta-torres-medicas-angelopolis-tt8515/12.jpg',
      'images/propiedades/consultorio-en-venta-torres-medicas-angelopolis-tt8515/13.jpg',
      'images/propiedades/consultorio-en-venta-torres-medicas-angelopolis-tt8515/14.jpg',
      'images/propiedades/consultorio-en-venta-torres-medicas-angelopolis-tt8515/15.jpg',
      'images/propiedades/consultorio-en-venta-torres-medicas-angelopolis-tt8515/16.jpg',
      'images/propiedades/consultorio-en-venta-torres-medicas-angelopolis-tt8515/17.jpg'
    ],
    description: '¡Impulsa tu práctica médica en una de las zonas más exclusivas de Puebla!',
    features: [
      'Accesible para adultos mayores',
      'Accesible para personas con discapacidad',
      'Aire acondicionado',
      'Seguridad 24 horas'
    ],
    featured: false,
    story: {
      eyebrow: 'La propiedad',
      title: 'Consultorio en Venta Torres Médicas Angelópolis',
      paragraphs: [
        '¡Impulsa tu práctica médica en una de las zonas más exclusivas de Puebla!',
        'Perfecto para médicos, especialistas y profesionales de la salud que buscan comodidad, conectividad y un entorno seguro.'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Este consultorio te ofrece',
          items: [
            'Uso de suelo comercial',
            'Seguridad privada, sistema contra incendios y alarma',
            'Aire acondicionado, elevadores y puertas eléctricas',
            'Ubicación estratégica cerca de Angelópolis y el CCU BUAP',
            'Fácil acceso por Periférico y Vía Atlixcáyotl',
            'Espacio funcional y moderno'
          ]
        }
      ]
    }
  },
  {
    id: 26,
    slug: 'departamento-en-venta-zona-ciudad-judicial-tt9850',
    title: 'Departamento en Venta Zona Ciudad Judicial',
    location: 'Ciudad Judicial, San Andrés Cholula, Puebla',
    zone: 'Cholula',
    price: 3335000,
    priceLabel: 'Precio desde',
    operation: 'Venta',
    type: 'Departamento',
    bedrooms: 3,
    bathrooms: 2,
    parking: 2,
    landSize: 0,
    constructionSize: 120,
    image: 'images/propiedades/departamento-en-venta-zona-ciudad-judicial-tt9850/principal.jpg',
    gallery: [
      'images/propiedades/departamento-en-venta-zona-ciudad-judicial-tt9850/principal.jpg',
      'images/propiedades/departamento-en-venta-zona-ciudad-judicial-tt9850/01.jpg',
      'images/propiedades/departamento-en-venta-zona-ciudad-judicial-tt9850/02.jpg',
      'images/propiedades/departamento-en-venta-zona-ciudad-judicial-tt9850/03.jpg',
      'images/propiedades/departamento-en-venta-zona-ciudad-judicial-tt9850/04.jpg',
      'images/propiedades/departamento-en-venta-zona-ciudad-judicial-tt9850/05.jpg',
      'images/propiedades/departamento-en-venta-zona-ciudad-judicial-tt9850/06.jpg',
      'images/propiedades/departamento-en-venta-zona-ciudad-judicial-tt9850/07.jpg',
      'images/propiedades/departamento-en-venta-zona-ciudad-judicial-tt9850/08.jpg',
      'images/propiedades/departamento-en-venta-zona-ciudad-judicial-tt9850/09.jpg',
      'images/propiedades/departamento-en-venta-zona-ciudad-judicial-tt9850/10.jpg',
      'images/propiedades/departamento-en-venta-zona-ciudad-judicial-tt9850/11.jpg',
      'images/propiedades/departamento-en-venta-zona-ciudad-judicial-tt9850/12.jpg',
      'images/propiedades/departamento-en-venta-zona-ciudad-judicial-tt9850/13.jpg',
      'images/propiedades/departamento-en-venta-zona-ciudad-judicial-tt9850/14.jpg',
      'images/propiedades/departamento-en-venta-zona-ciudad-judicial-tt9850/15.jpg',
      'images/propiedades/departamento-en-venta-zona-ciudad-judicial-tt9850/16.jpg',
      'images/propiedades/departamento-en-venta-zona-ciudad-judicial-tt9850/17.jpg'
    ],
    description: 'Excelente ubicación, cerca de Blvd Atlixco, Periférico y Ciudad judicial, zona Ibero y Anáhuac',
    features: [
      'Balcón',
      'Cisterna',
      'Estacionamiento techado',
      'Facilidad para estacionarse',
      'Roof garden',
      'Terraza',
      'Accesible para adultos mayores',
      'Accesible para personas con discapacidad',
      'Cocina equipada',
      'Cocina integral',
      'Fraccionamiento privado',
      'Seguridad 24 horas',
      'Alberca',
      'Área de juegos infantiles',
      'Fogatero',
      'Gimnasio',
      'Salón de usos múltiples'
    ],
    featured: false,
    story: {
      eyebrow: 'El departamento',
      title: 'Departamento en Venta Zona Ciudad Judicial',
      paragraphs: [
        'Excelente ubicación, cerca de Blvd Atlixco, Periférico y Ciudad judicial, zona Ibero y Anáhuac'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Detalles',
          items: [
            'Elevador',
            '4 depas por piso',
            'Vigilancia 24 horas',
            'Solo 36 departamentos'
          ]
        },
        {
          number: '02',
          title: 'Departamento',
          items: [
            '3 recámaras',
            '2 baños completos',
            '2 cajones de estacionamiento',
            'Recámara principal con baño completo y vestidor',
            'Recámaras secundarias con closet y baño compartido',
            'Cocina integral con barra desayunadora',
            'Sala comedor con balcón, hermosa vista',
            'Cuarto de lavado'
          ]
        },
        {
          number: '03',
          title: 'Amenidades',
          items: [
            'Sky Lounge',
            'Coworking',
            'Alberca',
            'Gym',
            'Kids Garden',
            'Pet garden',
            'Lobby',
            'Asadores',
            'Jardín'
          ],
          amenities: true
        }
      ]
    }
  },
  {
    id: 27,
    slug: 'casa-en-venta-lomas-de-angelopolis-ii-ty0569',
    title: 'Casa en Venta Lomas de Angelópolis II',
    location: 'Lomas de Angelópolis II, San Andrés Cholula, Puebla',
    zone: 'Lomas de Angelópolis',
    price: 7150000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 4,
    bathrooms: 5.5,
    parking: 2,
    landSize: 200,
    constructionSize: 343,
    image: 'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-ty0569/principal.jpg',
    gallery: [
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-ty0569/principal.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-ty0569/01.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-ty0569/02.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-ty0569/03.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-ty0569/04.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-ty0569/05.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-ty0569/06.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-ty0569/07.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-ty0569/08.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-ty0569/09.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-ty0569/10.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-ty0569/11.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-ty0569/12.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-ty0569/13.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-ty0569/14.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-ty0569/15.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-ty0569/16.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-ty0569/17.jpg'
    ],
    description: 'Casa en venta en Lomas de Angelópolis II, San Andrés Cholula, con 343 m² de construcción y terreno de 200 m².',
    features: [
      'Balcón',
      'Cisterna',
      'Estacionamiento techado',
      'Roof garden',
      'Terraza',
      'Cocina equipada',
      'Estudio',
      'Fraccionamiento privado',
      'Recámara en planta baja',
      'Área de juegos infantiles',
      'Salón de usos múltiples'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa en Venta Lomas de Angelópolis II',
      paragraphs: [
        'Casa en venta en Lomas de Angelópolis II, San Andrés Cholula, con 343 m² de construcción y terreno de 200 m².'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Planta baja',
          items: [
            'Recámara con baño completo y clóset',
            'Cocina cerrada con barra de granito',
            'Sala Comedor con doble altura',
            'Patio de servicio',
            'Estudio',
            '2 lugares de estacionamiento',
            'Baño de visitas',
            'Jardín'
          ]
        },
        {
          number: '02',
          title: '1er nivel',
          items: [
            '2 recámaras secundarias con clóset y baño completo',
            'Recámara principal con vestidor y baño completo'
          ]
        },
        {
          number: '03',
          title: '2do nivel',
          items: [
            'Barra con tarja',
            'Medio baño',
            '2 terrazas con bonita vista'
          ]
        }
      ]
    }
  },
  {
    id: 28,
    slug: 'casa-en-venta-lomas-de-angelopolis-iii-ty6713',
    title: 'Casa en Venta Lomas de Angelópolis III',
    location: 'Lomas de Angelópolis III, San Andrés Cholula, Puebla',
    zone: 'Lomas de Angelópolis',
    price: 11300000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 4,
    bathrooms: 5,
    parking: 3,
    landSize: 306,
    constructionSize: 470,
    image: 'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-ty6713/principal.jpg',
    gallery: [
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-ty6713/principal.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-ty6713/01.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-ty6713/02.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-ty6713/03.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-ty6713/04.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-ty6713/05.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-ty6713/06.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-ty6713/07.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-ty6713/08.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-ty6713/09.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-ty6713/10.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-ty6713/11.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-ty6713/12.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-ty6713/13.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-ty6713/14.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-ty6713/15.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-ty6713/16.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-ty6713/17.jpg'
    ],
    description: 'Casa nueva ubicada en una de las mejores zonas de Lomas de Angelópolis.',
    features: [
      'Balcón',
      'Cisterna',
      'Estacionamiento techado',
      'Facilidad para estacionarse',
      'Garaje',
      'Jardín',
      'Terraza',
      'Cocina integral',
      'Cuarto de servicio',
      'Fraccionamiento privado',
      'Hidroneumático',
      'Recámara en planta baja',
      'Seguridad 24 horas',
      'Área de juegos infantiles',
      'Cine',
      'Salón de usos múltiples'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa en Venta Lomas de Angelópolis III',
      paragraphs: [
        'Casa nueva ubicada en una de las mejores zonas de Lomas de Angelópolis.',
        'Inmejorable vista, excelentes amenidades; casa club con salón de fiestas, elevador, estacionamiento de visitas, gimnasio, terraza, salón de niños y adultos, centro de negocios.',
        'Planta baja: Recibidor decorativo a doble altura, estudio, baño de visitas, salón de juegos o recámara en planta baja con baño completo, cocina amplia con isla, torre de hornos e instalación para lavavajillas, terraza desayunador en el jardín, sala comedor a doble altura con chimenea, tres lugares de estacionamiento semi techado.',
        'Primer nivel: Recámara principal con vestidor, baño con tina, doble lavamanos.'
      ]
    }
  },
  {
    id: 29,
    slug: 'terreno-en-venta-parque-veracruz-uk1012',
    title: 'Terreno en Venta Parque Veracruz',
    location: 'Lomas de Angelópolis III, San Andrés Cholula, Puebla',
    zone: 'Lomas de Angelópolis',
    price: 1407120,
    operation: 'Venta',
    type: 'Terreno',
    bedrooms: 0,
    bathrooms: 0,
    parking: 0,
    landSize: 127.92,
    constructionSize: 0,
    image: 'images/propiedades/terreno-en-venta-parque-veracruz-uk1012/principal.jpg',
    gallery: [
      'images/propiedades/terreno-en-venta-parque-veracruz-uk1012/principal.jpg',
      'images/propiedades/terreno-en-venta-parque-veracruz-uk1012/01.jpg',
      'images/propiedades/terreno-en-venta-parque-veracruz-uk1012/02.jpg',
      'images/propiedades/terreno-en-venta-parque-veracruz-uk1012/03.jpg'
    ],
    description: 'Terreno en venta en Lomas de Angelópolis III, San Andrés Cholula, con terreno de 127.92 m².',
    features: [
      'Área de juegos infantiles',
      'Gimnasio',
      'Salón de usos múltiples',
      'Calefacción'
    ],
    featured: false,
    story: {
      eyebrow: 'El terreno',
      title: 'Terreno en Venta Parque Veracruz',
      paragraphs: [
        'Terreno en venta en Lomas de Angelópolis III, San Andrés Cholula, con terreno de 127.92 m².'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Detalles',
          items: [
            'Parque Veracruz'
          ]
        },
        {
          number: '02',
          title: 'Características',
          items: [
            'Superficie 127.92 m2',
            'Precio $11,000 m2',
            'Precio de venta: $1’407,120.00'
          ]
        }
      ]
    }
  },
  {
    id: 30,
    slug: 'terreno-en-venta-gran-reserva-lomas-de-angelopolis-ux3016',
    title: 'Terreno en Venta Gran Reserva Lomas de Angelópolis',
    location: 'Lomas de Angelópolis III, San Andrés Cholula, Puebla',
    zone: 'Lomas de Angelópolis',
    price: 3318101,
    operation: 'Venta',
    type: 'Terreno',
    bedrooms: 0,
    bathrooms: 0,
    parking: 0,
    landSize: 258.21,
    constructionSize: 0,
    image: 'images/propiedades/terreno-en-venta-gran-reserva-lomas-de-angelopolis-ux3016/principal.jpg',
    gallery: [
      'images/propiedades/terreno-en-venta-gran-reserva-lomas-de-angelopolis-ux3016/principal.jpg',
      'images/propiedades/terreno-en-venta-gran-reserva-lomas-de-angelopolis-ux3016/01.jpg',
      'images/propiedades/terreno-en-venta-gran-reserva-lomas-de-angelopolis-ux3016/02.jpg',
      'images/propiedades/terreno-en-venta-gran-reserva-lomas-de-angelopolis-ux3016/03.jpg'
    ],
    description: 'Oportunidad única para invertir o construir la casa de tus sueños en Gran Reserva, uno de los desarrollos más exclusivos y con mayor plusvalía de la zona. Este terreno cuenta con una superficie de 258.218 m², ideal para un proyecto residencial con amplios…',
    features: [
      'Fraccionamiento privado',
      'Seguridad 24 horas',
      'Área de juegos infantiles',
      'Gimnasio',
      'Salón de usos múltiples'
    ],
    featured: false,
    story: {
      eyebrow: 'El terreno',
      title: 'Terreno en Venta Gran Reserva Lomas de Angelópolis',
      paragraphs: [
        'Oportunidad única para invertir o construir la casa de tus sueños en Gran Reserva, uno de los desarrollos más exclusivos y con mayor plusvalía de la zona. Este terreno cuenta con una superficie de 258.218 m², ideal para un proyecto residencial con amplios espacios y diseño personalizado.',
        'Ubicado dentro de un entorno planeado, con acceso controlado, áreas verdes y una excelente conectividad a vialidades principales, escuelas, centros comerciales y servicios. Gran Reserva se distingue por su tranquilidad, seguridad y calidad de vida.',
        'Ideal para quienes buscan invertir en una zona de alta demanda o desarrollar un patrimonio sólido en un entorno exclusivo.'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Características',
          items: [
            'Superficie: 258.218 m²',
            'Precio: $3,318,101'
          ]
        }
      ]
    }
  },
  {
    id: 31,
    slug: 'casa-en-venta-zona-azul-lomas-de-angelopolis-uz5358',
    title: 'Casa en Venta Zona Azul Lomas de Angelópolis',
    location: 'Lomas de Angelópolis, San Andrés Cholula, Puebla',
    zone: 'Lomas de Angelópolis',
    price: 5900000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 3,
    bathrooms: 4,
    parking: 2,
    landSize: 172,
    constructionSize: 302,
    image: 'images/propiedades/casa-en-venta-zona-azul-lomas-de-angelopolis-uz5358/principal.jpg',
    gallery: [
      'images/propiedades/casa-en-venta-zona-azul-lomas-de-angelopolis-uz5358/principal.jpg',
      'images/propiedades/casa-en-venta-zona-azul-lomas-de-angelopolis-uz5358/01.jpg',
      'images/propiedades/casa-en-venta-zona-azul-lomas-de-angelopolis-uz5358/02.jpg',
      'images/propiedades/casa-en-venta-zona-azul-lomas-de-angelopolis-uz5358/03.jpg',
      'images/propiedades/casa-en-venta-zona-azul-lomas-de-angelopolis-uz5358/04.jpg',
      'images/propiedades/casa-en-venta-zona-azul-lomas-de-angelopolis-uz5358/05.jpg',
      'images/propiedades/casa-en-venta-zona-azul-lomas-de-angelopolis-uz5358/06.jpg',
      'images/propiedades/casa-en-venta-zona-azul-lomas-de-angelopolis-uz5358/07.jpg',
      'images/propiedades/casa-en-venta-zona-azul-lomas-de-angelopolis-uz5358/08.jpg',
      'images/propiedades/casa-en-venta-zona-azul-lomas-de-angelopolis-uz5358/09.jpg',
      'images/propiedades/casa-en-venta-zona-azul-lomas-de-angelopolis-uz5358/10.jpg',
      'images/propiedades/casa-en-venta-zona-azul-lomas-de-angelopolis-uz5358/11.jpg',
      'images/propiedades/casa-en-venta-zona-azul-lomas-de-angelopolis-uz5358/12.jpg',
      'images/propiedades/casa-en-venta-zona-azul-lomas-de-angelopolis-uz5358/13.jpg',
      'images/propiedades/casa-en-venta-zona-azul-lomas-de-angelopolis-uz5358/14.jpg',
      'images/propiedades/casa-en-venta-zona-azul-lomas-de-angelopolis-uz5358/15.jpg',
      'images/propiedades/casa-en-venta-zona-azul-lomas-de-angelopolis-uz5358/16.jpg',
      'images/propiedades/casa-en-venta-zona-azul-lomas-de-angelopolis-uz5358/17.jpg'
    ],
    description: 'La casa cuenta con doble frente, paneles solares, preparación para auto eléctrico, preparación para aire acondicionado, gas natural',
    features: [
      'Facilidad para estacionarse',
      'Garaje',
      'Parrilla',
      'Roof garden',
      'Cocina integral',
      'Cuarto de servicio',
      'Fraccionamiento privado',
      'Hidroneumático',
      'Seguridad 24 horas',
      'Área de juegos infantiles',
      'Salón de usos múltiples'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa en Venta Zona Azul Lomas de Angelópolis',
      paragraphs: [
        'La casa cuenta con doble frente, paneles solares, preparación para auto eléctrico, preparación para aire acondicionado, gas natural'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Planta baja',
          items: [
            'Amplia cocina con alacena, isla',
            'Sala, comedor, con muy buena iluminación',
            'Recibidor',
            'Baño de visitas',
            'Área de lavado techado'
          ]
        },
        {
          number: '02',
          title: 'Primer nivel',
          items: [
            'Recámara principal con baño completo, vestidor y balcón',
            '2 recámaras secundarias con baño completo cada una, clóset amplio y balcón',
            'Clóset de blancos'
          ]
        },
        {
          number: '03',
          title: 'Roof Garden',
          items: [
            'Oficina con medio baño y terraza',
            'Cuarto de servicio con baño completo',
            'Terraza con tarja y barra'
          ]
        }
      ]
    }
  },
  {
    id: 32,
    slug: 'casa-dos-recamaras-en-venta-cholula-vb8213',
    title: 'Casa Dos recamaras en Venta Cholula',
    location: 'Atzala, San Andrés Cholula, Puebla',
    zone: 'Cholula',
    price: 3090000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 2,
    bathrooms: 2.5,
    parking: 2,
    landSize: 84.5,
    constructionSize: 145,
    image: 'images/propiedades/casa-dos-recamaras-en-venta-cholula-vb8213/principal.jpg',
    gallery: [
      'images/propiedades/casa-dos-recamaras-en-venta-cholula-vb8213/principal.jpg',
      'images/propiedades/casa-dos-recamaras-en-venta-cholula-vb8213/01.jpg',
      'images/propiedades/casa-dos-recamaras-en-venta-cholula-vb8213/02.jpg',
      'images/propiedades/casa-dos-recamaras-en-venta-cholula-vb8213/03.jpg',
      'images/propiedades/casa-dos-recamaras-en-venta-cholula-vb8213/04.jpg',
      'images/propiedades/casa-dos-recamaras-en-venta-cholula-vb8213/05.jpg',
      'images/propiedades/casa-dos-recamaras-en-venta-cholula-vb8213/06.jpg',
      'images/propiedades/casa-dos-recamaras-en-venta-cholula-vb8213/07.jpg',
      'images/propiedades/casa-dos-recamaras-en-venta-cholula-vb8213/08.jpg',
      'images/propiedades/casa-dos-recamaras-en-venta-cholula-vb8213/09.jpg',
      'images/propiedades/casa-dos-recamaras-en-venta-cholula-vb8213/10.jpg',
      'images/propiedades/casa-dos-recamaras-en-venta-cholula-vb8213/11.jpg',
      'images/propiedades/casa-dos-recamaras-en-venta-cholula-vb8213/12.jpg',
      'images/propiedades/casa-dos-recamaras-en-venta-cholula-vb8213/13.jpg',
      'images/propiedades/casa-dos-recamaras-en-venta-cholula-vb8213/14.jpg',
      'images/propiedades/casa-dos-recamaras-en-venta-cholula-vb8213/15.jpg',
      'images/propiedades/casa-dos-recamaras-en-venta-cholula-vb8213/16.jpg',
      'images/propiedades/casa-dos-recamaras-en-venta-cholula-vb8213/17.jpg'
    ],
    description: 'Casa en venta en Atzala, San Andrés Cholula, con 145 m² de construcción y terreno de 84.5 m².',
    features: [
      'Estacionamiento techado',
      'Garaje',
      'Terraza',
      'Cocina integral',
      'Hidroneumático'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa Dos recamaras en Venta Cholula',
      paragraphs: [
        'Casa en venta en Atzala, San Andrés Cholula, con 145 m² de construcción y terreno de 84.5 m².'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Detalles',
          items: [
            'Atrás de UDLAP'
          ]
        },
        {
          number: '02',
          title: 'Planta baja',
          items: [
            'Cochera para 2 autos',
            'Baño de visitas',
            'Sala',
            'Comedor',
            'Cocina abierta',
            'Jardín'
          ]
        },
        {
          number: '03',
          title: '1er nivel',
          items: [
            '2 habitaciones con clóset y baño completo cada una',
            'Espacio para oficina'
          ]
        },
        {
          number: '04',
          title: '2do nivel',
          items: [
            'Área de lavado',
            '2 terrazas posterior y frontal con vista a los volcanes'
          ]
        }
      ]
    }
  },
  {
    id: 33,
    slug: 'casa-en-venta-lomas-de-angelopolis-iii-vb8725',
    title: 'Casa en venta Lomas de Angelópolis III',
    location: 'Lomas de Angelópolis III, San Andrés Cholula, Puebla',
    zone: 'Lomas de Angelópolis',
    price: 5600000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 4,
    bathrooms: 5,
    parking: 2,
    landSize: 335,
    constructionSize: 165,
    image: 'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-vb8725/principal.jpg',
    gallery: [
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-vb8725/principal.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-vb8725/01.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-vb8725/02.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-vb8725/03.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-vb8725/04.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-vb8725/05.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-vb8725/06.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-vb8725/07.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-vb8725/08.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-vb8725/09.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-vb8725/10.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-vb8725/11.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-vb8725/12.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-vb8725/13.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-vb8725/14.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-vb8725/15.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-vb8725/16.jpg'
    ],
    description: 'Casa en venta en Lomas de Angelópolis III, San Andrés Cholula, con 165 m² de construcción y terreno de 335 m².',
    features: [
      'Balcón',
      'Cisterna',
      'Roof garden',
      'Terraza',
      'Cocina equipada',
      'Cocina integral',
      'Cuarto de servicio',
      'Fraccionamiento privado',
      'Hidroneumático',
      'Seguridad 24 horas',
      'Área de juegos infantiles',
      'Salón de usos múltiples'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa en venta Lomas de Angelópolis III',
      paragraphs: [
        'Casa en venta en Lomas de Angelópolis III, San Andrés Cholula, con 165 m² de construcción y terreno de 335 m².'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Detalles',
          items: [
            'Lomas de Angelópolis'
          ]
        },
        {
          number: '02',
          title: 'Planta baja',
          items: [
            'Sala',
            'Comedor',
            'Cocina equipada',
            'Medio baño',
            'Bodega',
            'Jardín',
            'Triple altura',
            '2 lugares de estacionamiento'
          ]
        },
        {
          number: '03',
          title: 'Primer nivel',
          items: [
            'Sala TV',
            '3 recámaras con baño completo, principal con vestidor',
            'Terraza'
          ]
        },
        {
          number: '04',
          title: 'Segundo nivel',
          items: [
            '4ta recámara con baño completo',
            'Estudio',
            'Área de lavado',
            'Medio baño',
            'Family Room',
            'Roof Garden'
          ]
        }
      ]
    }
  },
  {
    id: 34,
    slug: 'casa-en-preventa-zona-sur-puebla-vc1576',
    title: 'Casa en Venta Zona Sur Puebla',
    location: 'Mayorazgo, Puebla',
    zone: 'Puebla',
    price: 2635000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 3,
    bathrooms: 3.5,
    parking: 2,
    landSize: 77,
    constructionSize: 140,
    image: 'images/propiedades/casa-en-preventa-zona-sur-puebla-vc1576/principal.jpg',
    gallery: [
      'images/propiedades/casa-en-preventa-zona-sur-puebla-vc1576/principal.jpg',
      'images/propiedades/casa-en-preventa-zona-sur-puebla-vc1576/01.jpg',
      'images/propiedades/casa-en-preventa-zona-sur-puebla-vc1576/02.jpg',
      'images/propiedades/casa-en-preventa-zona-sur-puebla-vc1576/03.jpg',
      'images/propiedades/casa-en-preventa-zona-sur-puebla-vc1576/04.jpg',
      'images/propiedades/casa-en-preventa-zona-sur-puebla-vc1576/05.jpg',
      'images/propiedades/casa-en-preventa-zona-sur-puebla-vc1576/06.jpg',
      'images/propiedades/casa-en-preventa-zona-sur-puebla-vc1576/07.jpg',
      'images/propiedades/casa-en-preventa-zona-sur-puebla-vc1576/08.jpg',
      'images/propiedades/casa-en-preventa-zona-sur-puebla-vc1576/09.jpg',
      'images/propiedades/casa-en-preventa-zona-sur-puebla-vc1576/10.jpg',
      'images/propiedades/casa-en-preventa-zona-sur-puebla-vc1576/11.jpg',
      'images/propiedades/casa-en-preventa-zona-sur-puebla-vc1576/12.jpg',
      'images/propiedades/casa-en-preventa-zona-sur-puebla-vc1576/13.jpg',
      'images/propiedades/casa-en-preventa-zona-sur-puebla-vc1576/14.jpg',
      'images/propiedades/casa-en-preventa-zona-sur-puebla-vc1576/15.jpg',
      'images/propiedades/casa-en-preventa-zona-sur-puebla-vc1576/16.jpg',
      'images/propiedades/casa-en-preventa-zona-sur-puebla-vc1576/17.jpg'
    ],
    description: 'A 4 min del nuevo plantel IPN y plaza centro sur',
    features: [
      'Cisterna',
      'Terraza',
      'Cocina integral'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa en Venta Zona Sur Puebla',
      paragraphs: [
        'A 4 min del nuevo plantel IPN y plaza centro sur'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Detalles',
          items: [
            'Zona Sur'
          ]
        },
        {
          number: '02',
          title: 'Planta baja',
          items: [
            'Cochera para 2 autos',
            'Sala',
            'Comedor',
            'Baño de visitas',
            'Cocina integral'
          ]
        },
        {
          number: '03',
          title: '1er nivel',
          items: [
            '2 habitaciones con baño completo'
          ]
        },
        {
          number: '04',
          title: '2do nivel',
          items: [
            '1 habitación con baño completo',
            'Área de lavado',
            'Roof Garden'
          ]
        }
      ]
    }
  },
  {
    id: 35,
    slug: 'departamento-en-venta-enfrente-de-udlap-vc7820',
    title: 'Departamento en Venta Enfrente de UDLAP',
    location: 'San Andrés Cholula Centro, San Andrés Cholula, Puebla',
    zone: 'Cholula',
    price: 3200000,
    operation: 'Venta',
    type: 'Departamento',
    bedrooms: 3,
    bathrooms: 2,
    parking: 0,
    landSize: 0,
    constructionSize: 125,
    image: 'images/propiedades/departamento-en-venta-enfrente-de-udlap-vc7820/principal.jpg',
    gallery: [
      'images/propiedades/departamento-en-venta-enfrente-de-udlap-vc7820/principal.jpg',
      'images/propiedades/departamento-en-venta-enfrente-de-udlap-vc7820/01.jpg',
      'images/propiedades/departamento-en-venta-enfrente-de-udlap-vc7820/02.jpg',
      'images/propiedades/departamento-en-venta-enfrente-de-udlap-vc7820/03.jpg',
      'images/propiedades/departamento-en-venta-enfrente-de-udlap-vc7820/04.jpg',
      'images/propiedades/departamento-en-venta-enfrente-de-udlap-vc7820/05.jpg',
      'images/propiedades/departamento-en-venta-enfrente-de-udlap-vc7820/06.jpg',
      'images/propiedades/departamento-en-venta-enfrente-de-udlap-vc7820/07.jpg',
      'images/propiedades/departamento-en-venta-enfrente-de-udlap-vc7820/08.jpg'
    ],
    description: 'Departamento en venta en San Andrés Cholula Centro, San Andrés Cholula, con 125 m² de construcción.',
    features: [
      'Garaje',
      'Fraccionamiento privado'
    ],
    featured: false,
    story: {
      eyebrow: 'El departamento',
      title: 'Departamento en Venta Enfrente de UDLAP',
      paragraphs: [
        'Departamento en venta en San Andrés Cholula Centro, San Andrés Cholula, con 125 m² de construcción.'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Detalles',
          items: [
            'A tan solo unos metros de udlap',
            'Ideal para inversionistas'
          ]
        },
        {
          number: '02',
          title: 'Características',
          items: [
            '3 recámaras',
            '2 baños completos',
            'Cuarto de servicio',
            '1 estacionamiento',
            'Sala comedor con terraza',
            'Elevador',
            'Tercer nivel',
            'Vigilancia 24 horas',
            'Superficie 125 m2'
          ]
        }
      ]
    }
  },
  {
    id: 36,
    slug: 'casa-en-venta-atras-de-plaza-san-diego-vd2348',
    title: 'Casa en venta atrás de Plaza San Diego',
    location: 'San Andrés Cholula Centro, San Andrés Cholula, Puebla',
    zone: 'Cholula',
    price: 3400000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 3,
    bathrooms: 4.5,
    parking: 2,
    landSize: 118,
    constructionSize: 237,
    image: 'images/propiedades/casa-en-venta-atras-de-plaza-san-diego-vd2348/principal.jpg',
    gallery: [
      'images/propiedades/casa-en-venta-atras-de-plaza-san-diego-vd2348/principal.jpg',
      'images/propiedades/casa-en-venta-atras-de-plaza-san-diego-vd2348/01.jpg',
      'images/propiedades/casa-en-venta-atras-de-plaza-san-diego-vd2348/02.jpg',
      'images/propiedades/casa-en-venta-atras-de-plaza-san-diego-vd2348/03.jpg',
      'images/propiedades/casa-en-venta-atras-de-plaza-san-diego-vd2348/04.jpg',
      'images/propiedades/casa-en-venta-atras-de-plaza-san-diego-vd2348/05.jpg',
      'images/propiedades/casa-en-venta-atras-de-plaza-san-diego-vd2348/06.jpg',
      'images/propiedades/casa-en-venta-atras-de-plaza-san-diego-vd2348/07.jpg',
      'images/propiedades/casa-en-venta-atras-de-plaza-san-diego-vd2348/08.jpg',
      'images/propiedades/casa-en-venta-atras-de-plaza-san-diego-vd2348/09.jpg',
      'images/propiedades/casa-en-venta-atras-de-plaza-san-diego-vd2348/10.jpg',
      'images/propiedades/casa-en-venta-atras-de-plaza-san-diego-vd2348/11.jpg',
      'images/propiedades/casa-en-venta-atras-de-plaza-san-diego-vd2348/12.jpg',
      'images/propiedades/casa-en-venta-atras-de-plaza-san-diego-vd2348/13.jpg',
      'images/propiedades/casa-en-venta-atras-de-plaza-san-diego-vd2348/14.jpg'
    ],
    description: 'Exclusivo fraccionamiento con barda perimetral, caseta y plumas de acceso, cámaras de circuito cerrado, cerco eléctrico, servicios ocultos, Áreas verdes, casa club, gym.',
    features: [
      'Facilidad para estacionarse',
      'Jardín',
      'Roof garden',
      'Cocina equipada',
      'Seguridad 24 horas',
      'Área de juegos infantiles',
      'Salón de usos múltiples'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa en venta atrás de Plaza San Diego',
      paragraphs: [
        'Exclusivo fraccionamiento con barda perimetral, caseta y plumas de acceso, cámaras de circuito cerrado, cerco eléctrico, servicios ocultos, Áreas verdes, casa club, gym.'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Planta baja',
          items: [
            'Cochera techada para 2 autos',
            'Medio baño',
            'Sala y comedor',
            'Cocina equipada con cubierta de mármol de granito con isla',
            'Jardín'
          ]
        },
        {
          number: '02',
          title: '1er nivel',
          items: [
            '3 recamaras cada una con baño completo y closet, la recámara principal cuenta con vestidor'
          ]
        },
        {
          number: '03',
          title: '2do nivel',
          items: [
            'Family Room con baño completo',
            'Roof Garden con asador y tarja',
            'Cuarto de lavado'
          ]
        }
      ]
    }
  },
  {
    id: 37,
    slug: 'casa-una-planta-preventa-lomas-de-angelopolis-ve0695',
    title: 'Casa Una Planta Venta Lomas de Angelópolis',
    location: 'Lomas de Angelópolis III, San Andrés Cholula, Puebla',
    zone: 'Lomas de Angelópolis',
    price: 2795000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 2,
    bathrooms: 2,
    parking: 2,
    landSize: 136,
    constructionSize: 115,
    image: 'images/propiedades/casa-una-planta-preventa-lomas-de-angelopolis-ve0695/principal.jpg',
    gallery: [
      'images/propiedades/casa-una-planta-preventa-lomas-de-angelopolis-ve0695/principal.jpg',
      'images/propiedades/casa-una-planta-preventa-lomas-de-angelopolis-ve0695/01.jpg',
      'images/propiedades/casa-una-planta-preventa-lomas-de-angelopolis-ve0695/02.jpg',
      'images/propiedades/casa-una-planta-preventa-lomas-de-angelopolis-ve0695/03.jpg',
      'images/propiedades/casa-una-planta-preventa-lomas-de-angelopolis-ve0695/04.jpg',
      'images/propiedades/casa-una-planta-preventa-lomas-de-angelopolis-ve0695/05.jpg'
    ],
    description: 'Casa en venta de una sola planta, ideal para personas mayores o estudiantes.',
    features: [
      'Cocina integral',
      'Fraccionamiento privado',
      'Hidroneumático',
      'Una sola planta',
      'Área de juegos infantiles',
      'Gimnasio',
      'Salón de usos múltiples'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa Una Planta Venta Lomas de Angelópolis',
      paragraphs: [
        'Casa en venta de una sola planta, ideal para personas mayores o estudiantes.',
        'Muy cerca del nuevo chedraui frente a gran reserva.',
        'Garantía por escrito 12 meses ante vicios ocultos, 5 años en estructura.',
        'Amenidades: casa club con salón de fiestas, jardín con juegos infantiles, gym, vigilancia 24/7'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Detalles',
          items: [
            'Lomas de Angelópolis parque Aguascalientes,'
          ]
        },
        {
          number: '02',
          title: 'Características',
          items: [
            'Sala comedor',
            'Cocina integral con cubierta de mármol y alacena',
            '2 recamaras con baño completo y closet',
            'Jardín trasero',
            'Altura interna 2.75 cm Cochera techada para 2 autos',
            'Cuarto de lavado hidroneumático, Cisterna de 10000 Lts, gas estacionario'
          ]
        }
      ]
    }
  },
  {
    id: 38,
    slug: 'departamento-en-venta-bello-horizonte-vi5423',
    title: 'Departamento en Venta Bello Horizonte',
    location: 'Bello Horizonte, Puebla',
    zone: 'Puebla',
    price: 2690000,
    operation: 'Venta',
    type: 'Departamento',
    bedrooms: 2,
    bathrooms: 2,
    parking: 1,
    landSize: 0,
    constructionSize: 100,
    image: 'images/propiedades/departamento-en-venta-bello-horizonte-vi5423/principal.jpg',
    gallery: [
      'images/propiedades/departamento-en-venta-bello-horizonte-vi5423/principal.jpg',
      'images/propiedades/departamento-en-venta-bello-horizonte-vi5423/01.jpg',
      'images/propiedades/departamento-en-venta-bello-horizonte-vi5423/02.jpg',
      'images/propiedades/departamento-en-venta-bello-horizonte-vi5423/03.jpg',
      'images/propiedades/departamento-en-venta-bello-horizonte-vi5423/04.jpg',
      'images/propiedades/departamento-en-venta-bello-horizonte-vi5423/05.jpg',
      'images/propiedades/departamento-en-venta-bello-horizonte-vi5423/06.jpg',
      'images/propiedades/departamento-en-venta-bello-horizonte-vi5423/07.jpg',
      'images/propiedades/departamento-en-venta-bello-horizonte-vi5423/08.jpg',
      'images/propiedades/departamento-en-venta-bello-horizonte-vi5423/09.jpg',
      'images/propiedades/departamento-en-venta-bello-horizonte-vi5423/10.jpg',
      'images/propiedades/departamento-en-venta-bello-horizonte-vi5423/11.jpg',
      'images/propiedades/departamento-en-venta-bello-horizonte-vi5423/12.jpg',
      'images/propiedades/departamento-en-venta-bello-horizonte-vi5423/13.jpg',
      'images/propiedades/departamento-en-venta-bello-horizonte-vi5423/14.jpg',
      'images/propiedades/departamento-en-venta-bello-horizonte-vi5423/15.jpg',
      'images/propiedades/departamento-en-venta-bello-horizonte-vi5423/16.jpg',
      'images/propiedades/departamento-en-venta-bello-horizonte-vi5423/17.jpg'
    ],
    description: 'Departamento en venta en Bello Horizonte, con 100 m² de construcción.',
    features: [
      'Estacionamiento techado',
      'Cocina integral',
      'Área de juegos infantiles',
      'Gimnasio'
    ],
    featured: false,
    story: {
      eyebrow: 'El departamento',
      title: 'Departamento en Venta Bello Horizonte',
      paragraphs: [
        'Departamento en venta en Bello Horizonte, con 100 m² de construcción.'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Detalles',
          items: [
            'Bello Horizonte , muy cerca del SAT'
          ]
        },
        {
          number: '02',
          title: 'Características',
          items: [
            'Superficie 100 m2',
            'Dos recámaras',
            'Dos baños completos',
            'Sala comedor',
            'Área de lavado con clóset de blancos',
            'Cocina integral con parrilla, acabos en granito y gabinetes al alto brillo',
            'Un lugar de estacionamiento (opción eleva autos con costo)',
            'Bodega de almacenamiento'
          ]
        },
        {
          number: '03',
          title: 'Áreas comunes',
          items: [
            'Roof garden',
            'Terraza con asador',
            'Gym',
            'Salón de fiestas',
            'Hermosa vista'
          ]
        }
      ]
    }
  },
  {
    id: 39,
    slug: 'departamento-en-venta-mayorazgo-vj5510',
    title: 'Departamento en Venta Mayorazgo',
    location: 'Mayorazgo, Puebla',
    zone: 'Puebla',
    price: 2420000,
    operation: 'Venta',
    type: 'Departamento',
    bedrooms: 3,
    bathrooms: 2,
    parking: 2,
    landSize: 0,
    constructionSize: 121,
    image: 'images/propiedades/departamento-en-venta-mayorazgo-vj5510/principal.jpg',
    gallery: [
      'images/propiedades/departamento-en-venta-mayorazgo-vj5510/principal.jpg',
      'images/propiedades/departamento-en-venta-mayorazgo-vj5510/01.jpg',
      'images/propiedades/departamento-en-venta-mayorazgo-vj5510/02.jpg',
      'images/propiedades/departamento-en-venta-mayorazgo-vj5510/03.jpg',
      'images/propiedades/departamento-en-venta-mayorazgo-vj5510/04.jpg',
      'images/propiedades/departamento-en-venta-mayorazgo-vj5510/05.jpg',
      'images/propiedades/departamento-en-venta-mayorazgo-vj5510/06.jpg',
      'images/propiedades/departamento-en-venta-mayorazgo-vj5510/07.jpg',
      'images/propiedades/departamento-en-venta-mayorazgo-vj5510/08.jpg',
      'images/propiedades/departamento-en-venta-mayorazgo-vj5510/09.jpg',
      'images/propiedades/departamento-en-venta-mayorazgo-vj5510/10.jpg',
      'images/propiedades/departamento-en-venta-mayorazgo-vj5510/11.jpg',
      'images/propiedades/departamento-en-venta-mayorazgo-vj5510/12.jpg',
      'images/propiedades/departamento-en-venta-mayorazgo-vj5510/13.jpg',
      'images/propiedades/departamento-en-venta-mayorazgo-vj5510/14.jpg',
      'images/propiedades/departamento-en-venta-mayorazgo-vj5510/15.jpg',
      'images/propiedades/departamento-en-venta-mayorazgo-vj5510/16.jpg',
      'images/propiedades/departamento-en-venta-mayorazgo-vj5510/17.jpg'
    ],
    description: 'Departamento en venta en Mayorazgo, con 121 m² de construcción.',
    features: [

    ],
    featured: false,
    story: {
      eyebrow: 'El departamento',
      title: 'Departamento en Venta Mayorazgo',
      paragraphs: [
        'Departamento en venta en Mayorazgo, con 121 m² de construcción.'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Características',
          items: [
            '2 lugares de estacionamiento techado',
            'Cocina integral con barra',
            'Sala',
            'Comedor con balcón',
            '3 habitaciones con clóset, principal cuenta con baño completo',
            'Secundarias con balcón cada una',
            'Baño de visitas que se comparte con recámaras secundarias',
            'Piso 2',
            'Área de lavado',
            'Roof garden común con hermosa vista'
          ]
        }
      ]
    }
  },
  {
    id: 40,
    slug: 'casa-en-venta-lomas-de-angelopolis-cascatta-vk5015',
    title: 'Casa en Venta Lomas de Angelópolis Cascatta',
    location: 'Lomas de Angelópolis, San Andrés Cholula, Puebla',
    zone: 'Cascatta',
    price: 8880000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 5,
    bathrooms: 6.5,
    parking: 2,
    landSize: 199,
    constructionSize: 391,
    image: 'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vk5015/principal.jpg',
    gallery: [
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vk5015/principal.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vk5015/01.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vk5015/02.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vk5015/03.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vk5015/04.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vk5015/05.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vk5015/06.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vk5015/07.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vk5015/08.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vk5015/09.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vk5015/10.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vk5015/11.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vk5015/12.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vk5015/13.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vk5015/14.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vk5015/15.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vk5015/16.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vk5015/17.jpg'
    ],
    description: 'Casa en venta en Lomas de Angelópolis, San Andrés Cholula, con 391 m² de construcción y terreno de 199 m².',
    features: [
      'Cisterna',
      'Estacionamiento techado',
      'Jardín',
      'Roof garden',
      'Terraza',
      'Aire acondicionado',
      'Chimenea',
      'Cocina equipada',
      'Cocina integral',
      'Fraccionamiento privado',
      'Hidroneumático',
      'Recámara en planta baja',
      'Seguridad 24 horas',
      'Área de juegos infantiles',
      'Gimnasio',
      'Salón de usos múltiples'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa en Venta Lomas de Angelópolis Cascatta',
      paragraphs: [
        'Casa en venta en Lomas de Angelópolis, San Andrés Cholula, con 391 m² de construcción y terreno de 199 m².'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Planta Baja',
          items: [
            'Sala con doble altura',
            'Comedor',
            'Cocina equipada con alacena, isla con barra de granito',
            'Recamara con clóset, baño completo',
            'Baño para visitas',
            'Jardín posterior',
            'Cochera techada para 2 autos'
          ]
        },
        {
          number: '02',
          title: '1er nivel',
          items: [
            'Recámara principal con amplio vestidor, baño completo y balcón',
            'Dos recamaras secundarias con baño completo y balcón'
          ]
        },
        {
          number: '03',
          title: '2do nivel',
          items: [
            'Family room',
            'Baño de visitas',
            'Barra de cantina con tarja',
            'Recámara con baño completo',
            'Roof garden, mueble de granito con tarja'
          ]
        }
      ]
    }
  },
  {
    id: 41,
    slug: 'casa-en-venta-lomas-de-angelopolis-cascatta-vl8769',
    title: 'Casa en venta Lomas de Angelópolis Cascatta',
    location: 'Lomas de Angelópolis III, San Andrés Cholula, Puebla',
    zone: 'Cascatta',
    price: 6500000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 4,
    bathrooms: 5.5,
    parking: 2,
    landSize: 180,
    constructionSize: 340,
    image: 'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vl8769/principal.jpg',
    gallery: [
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vl8769/principal.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vl8769/01.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vl8769/02.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vl8769/03.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vl8769/04.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vl8769/05.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vl8769/06.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vl8769/07.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vl8769/08.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vl8769/09.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vl8769/10.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vl8769/11.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vl8769/12.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vl8769/13.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vl8769/14.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vl8769/15.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vl8769/16.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vl8769/17.jpg'
    ],
    description: 'Casa en venta en Lomas de Angelópolis III, San Andrés Cholula, con 340 m² de construcción y terreno de 180 m².',
    features: [
      'Cisterna',
      'Estacionamiento techado',
      'Garaje',
      'Roof garden',
      'Terraza',
      'Cocina integral',
      'Fraccionamiento privado',
      'Hidroneumático',
      'Recámara en planta baja',
      'Seguridad 24 horas',
      'Área de juegos infantiles',
      'Salón de usos múltiples'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa en venta Lomas de Angelópolis Cascatta',
      paragraphs: [
        'Casa en venta en Lomas de Angelópolis III, San Andrés Cholula, con 340 m² de construcción y terreno de 180 m².'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Detalles',
          items: [
            'Cascatta'
          ]
        },
        {
          number: '02',
          title: 'Planta baja',
          items: [
            'Acceso principal',
            'Cochera para 2 autos',
            'Recámara con baño completo y clóset',
            'Sala comedor amplio',
            'Cocina integral, isla, alacena, torre de hornos',
            '1/2 baño de visitas',
            'Jardín'
          ]
        },
        {
          number: '03',
          title: 'Primer nivel',
          items: [
            'Sala de tv',
            'Recamara principal con vestidor y baño completo con tina',
            '2 recamaras secundarias con clóset y baño completo cada una'
          ]
        },
        {
          number: '04',
          title: 'Segundo nivel',
          items: [
            'Cuarto de lavado',
            'Roofgarden y terraza con preparación para asador',
            'Baño completo'
          ]
        }
      ]
    }
  },
  {
    id: 42,
    slug: 'departamento-en-venta-el-barreal-cholula-vl9964',
    title: 'Departamento en Venta El Barreal Cholula',
    location: 'El Barreal, San Andrés Cholula, Puebla',
    zone: 'Cholula',
    price: 3900000,
    operation: 'Venta',
    type: 'Departamento',
    bedrooms: 3,
    bathrooms: 2.5,
    parking: 2,
    landSize: 0,
    constructionSize: 207,
    image: 'images/propiedades/departamento-en-venta-el-barreal-cholula-vl9964/principal.jpg',
    gallery: [
      'images/propiedades/departamento-en-venta-el-barreal-cholula-vl9964/principal.jpg',
      'images/propiedades/departamento-en-venta-el-barreal-cholula-vl9964/01.jpg',
      'images/propiedades/departamento-en-venta-el-barreal-cholula-vl9964/02.jpg',
      'images/propiedades/departamento-en-venta-el-barreal-cholula-vl9964/03.jpg',
      'images/propiedades/departamento-en-venta-el-barreal-cholula-vl9964/04.jpg',
      'images/propiedades/departamento-en-venta-el-barreal-cholula-vl9964/05.jpg',
      'images/propiedades/departamento-en-venta-el-barreal-cholula-vl9964/06.jpg',
      'images/propiedades/departamento-en-venta-el-barreal-cholula-vl9964/07.jpg',
      'images/propiedades/departamento-en-venta-el-barreal-cholula-vl9964/08.jpg',
      'images/propiedades/departamento-en-venta-el-barreal-cholula-vl9964/09.jpg',
      'images/propiedades/departamento-en-venta-el-barreal-cholula-vl9964/10.jpg',
      'images/propiedades/departamento-en-venta-el-barreal-cholula-vl9964/11.jpg',
      'images/propiedades/departamento-en-venta-el-barreal-cholula-vl9964/12.jpg',
      'images/propiedades/departamento-en-venta-el-barreal-cholula-vl9964/13.jpg',
      'images/propiedades/departamento-en-venta-el-barreal-cholula-vl9964/14.jpg',
      'images/propiedades/departamento-en-venta-el-barreal-cholula-vl9964/15.jpg',
      'images/propiedades/departamento-en-venta-el-barreal-cholula-vl9964/16.jpg',
      'images/propiedades/departamento-en-venta-el-barreal-cholula-vl9964/17.jpg'
    ],
    description: 'Departamento en venta en El Barreal, San Andrés Cholula, con 207 m² de construcción.',
    features: [
      'Balcón',
      'Estacionamiento techado',
      'Accesible para adultos mayores',
      'Accesible para personas con discapacidad',
      'Cocina equipada',
      'Cocina integral',
      'Fraccionamiento privado',
      'Seguridad 24 horas'
    ],
    featured: false,
    story: {
      eyebrow: 'El departamento',
      title: 'Departamento en Venta El Barreal Cholula',
      paragraphs: [
        'Departamento en venta en El Barreal, San Andrés Cholula, con 207 m² de construcción.'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Detalles',
          items: [
            'El Barreal, San Andrés Cholula',
            'Área privativa: 207.173 m2'
          ]
        },
        {
          number: '02',
          title: 'Características',
          items: [
            'Sala',
            'Comedor',
            'Baño de visitas',
            'Cocina integral abierta con estufa, campana, lavavajillas',
            'Closet de blancos',
            'Área de lavado',
            'Recámara principal con balcón, vestidor y baño completo',
            '2 recámaras secundarias con clóset cada una, comparten baño completo',
            'Terraza privada con jardineras',
            '2 lugares de estacionamiento techado'
          ]
        }
      ]
    }
  },
  {
    id: 43,
    slug: 'departamentos-en-venta-buap-medicina-vm0037',
    title: 'Departamentos en venta BUAP Medicina',
    location: 'Chula Vista, Puebla',
    zone: 'Puebla',
    price: 2950000,
    operation: 'Venta',
    type: 'Departamento',
    bedrooms: 2,
    bathrooms: 2,
    parking: 1,
    landSize: 0,
    constructionSize: 100,
    image: 'images/propiedades/departamentos-en-venta-buap-medicina-vm0037/principal.jpg',
    gallery: [
      'images/propiedades/departamentos-en-venta-buap-medicina-vm0037/principal.jpg',
      'images/propiedades/departamentos-en-venta-buap-medicina-vm0037/01.jpg',
      'images/propiedades/departamentos-en-venta-buap-medicina-vm0037/02.jpg',
      'images/propiedades/departamentos-en-venta-buap-medicina-vm0037/03.jpg',
      'images/propiedades/departamentos-en-venta-buap-medicina-vm0037/04.jpg',
      'images/propiedades/departamentos-en-venta-buap-medicina-vm0037/05.jpg',
      'images/propiedades/departamentos-en-venta-buap-medicina-vm0037/06.jpg',
      'images/propiedades/departamentos-en-venta-buap-medicina-vm0037/07.jpg',
      'images/propiedades/departamentos-en-venta-buap-medicina-vm0037/08.jpg',
      'images/propiedades/departamentos-en-venta-buap-medicina-vm0037/09.jpg',
      'images/propiedades/departamentos-en-venta-buap-medicina-vm0037/10.jpg',
      'images/propiedades/departamentos-en-venta-buap-medicina-vm0037/11.jpg',
      'images/propiedades/departamentos-en-venta-buap-medicina-vm0037/12.jpg'
    ],
    description: 'Departamento en venta en Chula Vista, con 100 m² de construcción.',
    features: [
      'Balcón',
      'Cisterna',
      'Estacionamiento techado',
      'Roof garden',
      'Terraza',
      'Accesible para adultos mayores',
      'Cocina integral'
    ],
    featured: false,
    story: {
      eyebrow: 'El departamento',
      title: 'Departamentos en venta BUAP Medicina',
      paragraphs: [
        'Departamento en venta en Chula Vista, con 100 m² de construcción.'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Detalles',
          items: [
            'Torre con 8 departamentos, 4 niveles',
            'A unas cuadras de Medicina BUAP',
            'DISPONIBILIDAD',
            'VENDIDOS'
          ]
        },
        {
          number: '02',
          title: 'Características',
          items: [
            '2 recámaras',
            '2 baños completos',
            'Sala',
            'Comedor',
            'Cocina abierta con cubierta de granito',
            'Terraza',
            'Área de lavado',
            'Cochera para 1 auto',
            'Roof garden con hermosa vista, baño, business center, barra y terraza'
          ]
        }
      ]
    }
  },
  {
    id: 44,
    slug: 'casa-en-venta-lomas-de-angelopolis-cascatta-vq2147',
    title: 'Casa en Venta Lomas de Angelópolis Cascatta',
    location: 'Lomas de Angelópolis, San Andrés Cholula, Puebla',
    zone: 'Cascatta',
    price: 14900000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 5,
    bathrooms: 6.5,
    parking: 3,
    landSize: 306,
    constructionSize: 638,
    image: 'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vq2147/principal.jpg',
    gallery: [
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vq2147/principal.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vq2147/01.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vq2147/02.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vq2147/03.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vq2147/04.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vq2147/05.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vq2147/06.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vq2147/07.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vq2147/08.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vq2147/09.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vq2147/10.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vq2147/11.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vq2147/12.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vq2147/13.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vq2147/14.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vq2147/15.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vq2147/16.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vq2147/17.jpg'
    ],
    description: 'Casa inteligente con preparación para aire acondicionado',
    features: [
      'Roof garden',
      'Terraza',
      'Chimenea',
      'Cocina',
      'Fraccionamiento privado',
      'Hidroneumático',
      'Recámara en planta baja',
      'Seguridad 24 horas',
      'Área de juegos infantiles',
      'Salón de usos múltiples'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa en Venta Lomas de Angelópolis Cascatta',
      paragraphs: [
        'Casa inteligente con preparación para aire acondicionado'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Detalles',
          items: [
            'Lomas de Angelópolis, Cascatta'
          ]
        },
        {
          number: '02',
          title: 'Plata baja',
          items: [
            'Cochera para 3 autos',
            'Entrada con doble altura',
            'Baño de visitas',
            'Recámara en planta baja con vestidor, baño completo y jardín interior',
            'Sala',
            'Comedor',
            'Cocina abierta con isla de cuarzo',
            'Torre de hornos',
            'Alacena',
            'Jardín amplio'
          ]
        },
        {
          number: '03',
          title: '1er nivel',
          items: [
            'Recámara principal con terraza, vestidor, baño completo con doble lavamanos, WC y regadera independientes',
            '2 recámaras secundarias con vestidor y baño completo cada una'
          ]
        },
        {
          number: '04',
          title: '2do nivel',
          items: [
            'Área social con cava, bar y mueble para TV',
            'Terraza techada con vista a volcanes',
            'Baño completo',
            'Recámara secundaria con baño completo y vestidor',
            'Área de lavado',
            'Patio de tendido',
            'Cuarto de servicio con baño completo',
            'Clóset de blancos'
          ]
        }
      ]
    }
  },
  {
    id: 45,
    slug: 'casa-en-venta-morillotla-cholula-vq4066',
    title: 'Casa en Venta Morillotla Cholula',
    location: 'Morillotla, San Andrés Cholula, Puebla',
    zone: 'Cholula',
    price: 6980000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 3,
    bathrooms: 4.5,
    parking: 2,
    landSize: 170,
    constructionSize: 314,
    image: 'images/propiedades/casa-en-venta-morillotla-cholula-vq4066/principal.jpg',
    gallery: [
      'images/propiedades/casa-en-venta-morillotla-cholula-vq4066/principal.jpg',
      'images/propiedades/casa-en-venta-morillotla-cholula-vq4066/01.jpg',
      'images/propiedades/casa-en-venta-morillotla-cholula-vq4066/02.jpg',
      'images/propiedades/casa-en-venta-morillotla-cholula-vq4066/03.jpg',
      'images/propiedades/casa-en-venta-morillotla-cholula-vq4066/04.jpg',
      'images/propiedades/casa-en-venta-morillotla-cholula-vq4066/05.jpg',
      'images/propiedades/casa-en-venta-morillotla-cholula-vq4066/06.jpg',
      'images/propiedades/casa-en-venta-morillotla-cholula-vq4066/07.jpg',
      'images/propiedades/casa-en-venta-morillotla-cholula-vq4066/08.jpg',
      'images/propiedades/casa-en-venta-morillotla-cholula-vq4066/09.jpg',
      'images/propiedades/casa-en-venta-morillotla-cholula-vq4066/10.jpg',
      'images/propiedades/casa-en-venta-morillotla-cholula-vq4066/11.jpg',
      'images/propiedades/casa-en-venta-morillotla-cholula-vq4066/12.jpg',
      'images/propiedades/casa-en-venta-morillotla-cholula-vq4066/13.jpg',
      'images/propiedades/casa-en-venta-morillotla-cholula-vq4066/14.jpg',
      'images/propiedades/casa-en-venta-morillotla-cholula-vq4066/15.jpg',
      'images/propiedades/casa-en-venta-morillotla-cholula-vq4066/16.jpg',
      'images/propiedades/casa-en-venta-morillotla-cholula-vq4066/17.jpg'
    ],
    description: 'Amenidades: capilla, áreas verdes con juegos infantiles, casa club tipo cabaña y estacionamiento para visitas',
    features: [
      'Balcón',
      'Cisterna',
      'Estacionamiento techado',
      'Jardín',
      'Roof garden',
      'Cuarto de servicio',
      'Fraccionamiento privado',
      'Hidroneumático',
      'Seguridad 24 horas',
      'Área de juegos infantiles',
      'Salón de usos múltiples'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa en Venta Morillotla Cholula',
      paragraphs: [
        'Amenidades: capilla, áreas verdes con juegos infantiles, casa club tipo cabaña y estacionamiento para visitas'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Planta Baja',
          items: [
            'Cochera para 2 autos semitechado',
            'Sala',
            'Comedor',
            'Cocina equipada con torre de hornos y lavavajillas',
            'Baño de visitas',
            'Jardín de 43 m²'
          ]
        },
        {
          number: '02',
          title: 'Primer Nivel',
          items: [
            'Recámara principal con balcón, amplio vestidor y baño completo equipado con doble lavamanos, WC y regadera independiente',
            'Dos recámaras secundarias, cada una con clóset y baño completo, comparten balcón',
            'Clóset de blancos'
          ]
        },
        {
          number: '03',
          title: 'Segundo Nivel',
          items: [
            'Sala de televisión con baño completo',
            'Roof garden con asador',
            'Área de lavado y área de tendido',
            'Cuarto de servicio con baño',
            'Terraza con hermosa vista'
          ]
        }
      ]
    }
  },
  {
    id: 46,
    slug: 'casa-en-venta-lomas-de-angelopolis-cascatta-vq5048',
    title: 'Casa en Venta Lomas de Angelópolis Cascatta',
    location: 'Lomas de Angelópolis, San Andrés Cholula, Puebla',
    zone: 'Cascatta',
    price: 6390000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 3,
    bathrooms: 4.5,
    parking: 2,
    landSize: 171,
    constructionSize: 298,
    image: 'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vq5048/principal.jpg',
    gallery: [
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vq5048/principal.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vq5048/01.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vq5048/02.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vq5048/03.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vq5048/04.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vq5048/05.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vq5048/06.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vq5048/07.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vq5048/08.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vq5048/09.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vq5048/10.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vq5048/11.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vq5048/12.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vq5048/13.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vq5048/14.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vq5048/15.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vq5048/16.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-vq5048/17.jpg'
    ],
    description: 'Casa en venta en Lomas de Angelópolis, San Andrés Cholula, con 298 m² de construcción y terreno de 171 m².',
    features: [
      'Balcón',
      'Facilidad para estacionarse',
      'Garaje',
      'Jardín',
      'Roof garden',
      'Terraza',
      'Cocina integral',
      'Fraccionamiento privado',
      'Hidroneumático',
      'Seguridad 24 horas',
      'Área de juegos infantiles',
      'Salón de usos múltiples'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa en Venta Lomas de Angelópolis Cascatta',
      paragraphs: [
        'Casa en venta en Lomas de Angelópolis, San Andrés Cholula, con 298 m² de construcción y terreno de 171 m².'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Planta Baja',
          items: [
            'Cochera para 2 autos semitechado',
            'Sala',
            'Comedor',
            'Cocina equipada',
            'Baño de visitas',
            'Área de lavado',
            'Jardín'
          ]
        },
        {
          number: '02',
          title: 'Primer Nivel',
          items: [
            'Dos recámaras secundarias, cada una con clóset y baño completo',
            'Recámara principal con balcón, amplio vestidor y baño completo equipado con doble lavamanos, WC y regadera independiente'
          ]
        },
        {
          number: '03',
          title: 'Segundo Nivel',
          items: [
            'Sala de televisión con baño completo y terraza, ideal como área social o de entretenimiento'
          ]
        }
      ]
    }
  },
  {
    id: 47,
    slug: 'casa-en-venta-parque-castellana-lomas-de-angelopolis-vq5169',
    title: 'Casa en Venta Parque Castellana Lomas de Angelópolis',
    location: 'Lomas de Angelópolis II, San Andrés Cholula, Puebla',
    zone: 'Lomas de Angelópolis',
    price: 4300000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 3,
    bathrooms: 2.5,
    parking: 2,
    landSize: 178,
    constructionSize: 178,
    image: 'images/propiedades/casa-en-venta-parque-castellana-lomas-de-angelopolis-vq5169/principal.jpg',
    gallery: [
      'images/propiedades/casa-en-venta-parque-castellana-lomas-de-angelopolis-vq5169/principal.jpg',
      'images/propiedades/casa-en-venta-parque-castellana-lomas-de-angelopolis-vq5169/01.jpg',
      'images/propiedades/casa-en-venta-parque-castellana-lomas-de-angelopolis-vq5169/02.jpg',
      'images/propiedades/casa-en-venta-parque-castellana-lomas-de-angelopolis-vq5169/03.jpg',
      'images/propiedades/casa-en-venta-parque-castellana-lomas-de-angelopolis-vq5169/04.jpg',
      'images/propiedades/casa-en-venta-parque-castellana-lomas-de-angelopolis-vq5169/05.jpg',
      'images/propiedades/casa-en-venta-parque-castellana-lomas-de-angelopolis-vq5169/06.jpg',
      'images/propiedades/casa-en-venta-parque-castellana-lomas-de-angelopolis-vq5169/07.jpg',
      'images/propiedades/casa-en-venta-parque-castellana-lomas-de-angelopolis-vq5169/08.jpg',
      'images/propiedades/casa-en-venta-parque-castellana-lomas-de-angelopolis-vq5169/09.jpg',
      'images/propiedades/casa-en-venta-parque-castellana-lomas-de-angelopolis-vq5169/10.jpg',
      'images/propiedades/casa-en-venta-parque-castellana-lomas-de-angelopolis-vq5169/11.jpg',
      'images/propiedades/casa-en-venta-parque-castellana-lomas-de-angelopolis-vq5169/12.jpg',
      'images/propiedades/casa-en-venta-parque-castellana-lomas-de-angelopolis-vq5169/13.jpg',
      'images/propiedades/casa-en-venta-parque-castellana-lomas-de-angelopolis-vq5169/14.jpg',
      'images/propiedades/casa-en-venta-parque-castellana-lomas-de-angelopolis-vq5169/15.jpg',
      'images/propiedades/casa-en-venta-parque-castellana-lomas-de-angelopolis-vq5169/16.jpg',
      'images/propiedades/casa-en-venta-parque-castellana-lomas-de-angelopolis-vq5169/17.jpg'
    ],
    description: 'Casa en venta en Lomas de Angelópolis II, San Andrés Cholula, con 178 m² de construcción y terreno de 178 m².',
    features: [
      'Cisterna',
      'Jardín',
      'Roof garden',
      'Cocina integral',
      'Fraccionamiento privado',
      'Salón de usos múltiples'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa en Venta Parque Castellana Lomas de Angelópolis',
      paragraphs: [
        'Casa en venta en Lomas de Angelópolis II, San Andrés Cholula, con 178 m² de construcción y terreno de 178 m².'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Detalles',
          items: [
            'Parque Castellana',
            'Planta Baja',
            'Primer nivel',
            'Segundo nivel'
          ]
        },
        {
          number: '02',
          title: 'Características',
          items: [
            'Estacionamiento para 2 autos',
            'Sala y comedor independientes',
            '1/2 baño de visitas',
            'Cocina con espacio para antecomedor',
            'Cuarto de despensa',
            'Jardín y patio trasero',
            'Área de lavado'
          ]
        },
        {
          number: '03',
          title: 'Características',
          items: [
            'Dos recámaras secundarias con clóset amplio y baño compartido',
            'Recámara principal con walking clóset y baño completo doble lavamanos'
          ]
        },
        {
          number: '04',
          title: 'Características',
          items: [
            'Sala de TV',
            'Doble terraza con bonita vista'
          ]
        }
      ]
    }
  },
  {
    id: 48,
    slug: 'casa-en-venta-parque-campeche-lomas-de-angelopolis-vy3553',
    title: 'Casa en venta Parque Campeche Lomas de Angelópolis',
    location: 'Lomas de Angelópolis III, San Andrés Cholula, Puebla',
    zone: 'Lomas de Angelópolis',
    price: 6050000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 3,
    bathrooms: 4.5,
    parking: 2,
    landSize: 150,
    constructionSize: 289,
    image: 'images/propiedades/casa-en-venta-parque-campeche-lomas-de-angelopolis-vy3553/principal.jpg',
    gallery: [
      'images/propiedades/casa-en-venta-parque-campeche-lomas-de-angelopolis-vy3553/principal.jpg',
      'images/propiedades/casa-en-venta-parque-campeche-lomas-de-angelopolis-vy3553/01.jpg',
      'images/propiedades/casa-en-venta-parque-campeche-lomas-de-angelopolis-vy3553/02.jpg',
      'images/propiedades/casa-en-venta-parque-campeche-lomas-de-angelopolis-vy3553/03.jpg',
      'images/propiedades/casa-en-venta-parque-campeche-lomas-de-angelopolis-vy3553/04.jpg',
      'images/propiedades/casa-en-venta-parque-campeche-lomas-de-angelopolis-vy3553/05.jpg',
      'images/propiedades/casa-en-venta-parque-campeche-lomas-de-angelopolis-vy3553/06.jpg',
      'images/propiedades/casa-en-venta-parque-campeche-lomas-de-angelopolis-vy3553/07.jpg',
      'images/propiedades/casa-en-venta-parque-campeche-lomas-de-angelopolis-vy3553/08.jpg',
      'images/propiedades/casa-en-venta-parque-campeche-lomas-de-angelopolis-vy3553/09.jpg',
      'images/propiedades/casa-en-venta-parque-campeche-lomas-de-angelopolis-vy3553/10.jpg',
      'images/propiedades/casa-en-venta-parque-campeche-lomas-de-angelopolis-vy3553/11.jpg',
      'images/propiedades/casa-en-venta-parque-campeche-lomas-de-angelopolis-vy3553/12.jpg',
      'images/propiedades/casa-en-venta-parque-campeche-lomas-de-angelopolis-vy3553/13.jpg',
      'images/propiedades/casa-en-venta-parque-campeche-lomas-de-angelopolis-vy3553/14.jpg',
      'images/propiedades/casa-en-venta-parque-campeche-lomas-de-angelopolis-vy3553/15.jpg',
      'images/propiedades/casa-en-venta-parque-campeche-lomas-de-angelopolis-vy3553/16.jpg',
      'images/propiedades/casa-en-venta-parque-campeche-lomas-de-angelopolis-vy3553/17.jpg'
    ],
    description: 'Casa en venta en Lomas de Angelópolis III, San Andrés Cholula, con 289 m² de construcción y terreno de 150 m².',
    features: [
      'Balcón',
      'Cisterna',
      'Estacionamiento techado',
      'Garaje',
      'Jardín',
      'Roof garden',
      'Terraza',
      'Cocina equipada',
      'Cocina integral',
      'Fraccionamiento privado',
      'Seguridad 24 horas',
      'Alberca',
      'Área de juegos infantiles',
      'Gimnasio',
      'Salón de usos múltiples'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa en venta Parque Campeche Lomas de Angelópolis',
      paragraphs: [
        'Casa en venta en Lomas de Angelópolis III, San Andrés Cholula, con 289 m² de construcción y terreno de 150 m².'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Planta Baja',
          items: [
            'Cochera para 2 autos semitechado',
            'Bodega/cuarto de máquinas',
            'Sala',
            'Comedor',
            'Cocina equipada con lavavajillas, alacena y torre de hornos',
            'Baño de visitas',
            'Jardín'
          ]
        },
        {
          number: '02',
          title: 'Primer Nivel',
          items: [
            'Dos recámaras secundarias, cada una con clóset y baño completo',
            'Recámara principal con balcón, amplio vestidor y baño completo equipado con doble lavamanos, WC y regadera independiente',
            'Sala de TV'
          ]
        },
        {
          number: '03',
          title: 'Segundo Nivel',
          items: [
            'Roof garden',
            'Baño completo',
            'Área de lavado',
            'Área de tendido'
          ]
        }
      ]
    }
  },
  {
    id: 49,
    slug: 'casa-en-venta-lomas-de-angelopolis-cascatta-wa3289',
    title: 'Casa en Venta Lomas de Angelópolis Cascatta',
    location: 'Lomas de Angelópolis, San Andrés Cholula, Puebla',
    zone: 'Cascatta',
    price: 11500000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 5,
    bathrooms: 6,
    parking: 2,
    landSize: 250,
    constructionSize: 410,
    image: 'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-wa3289/principal.jpg',
    gallery: [
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-wa3289/principal.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-wa3289/01.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-wa3289/02.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-wa3289/03.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-wa3289/04.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-wa3289/05.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-wa3289/06.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-wa3289/07.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-wa3289/08.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-wa3289/09.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-wa3289/10.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-wa3289/11.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-wa3289/12.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-wa3289/13.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-wa3289/14.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-wa3289/15.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-wa3289/16.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-wa3289/17.jpg'
    ],
    description: 'Todos los baños cuentan con hidromasaje, wc inteligente, aire acondicionado, sistema inteligente en toda la casa',
    features: [
      'Garaje',
      'Jardín',
      'Roof garden',
      'Terraza',
      'Cocina integral',
      'Fraccionamiento privado',
      'Hidroneumático',
      'Recámara en planta baja',
      'Seguridad 24 horas',
      'Salón de usos múltiples'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa en Venta Lomas de Angelópolis Cascatta',
      paragraphs: [
        'Todos los baños cuentan con hidromasaje, wc inteligente, aire acondicionado, sistema inteligente en toda la casa'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Planta baja',
          items: [
            'Cochera para 2 autos',
            'Bodega',
            'Recámara con baño completo',
            'Sala con doble altura',
            'Comedor con bar y chimenea',
            'Baño de visitas',
            'Jardín interno en triple altura',
            'Cocina con alacena',
            'Jardín'
          ]
        },
        {
          number: '02',
          title: 'Primer nivel',
          items: [
            'Recámara principal con jardín interno, vestidor, baño con doble regadera, wc inteligente',
            '2 recámaras secundarias con vestidor, baño completo'
          ]
        },
        {
          number: '03',
          title: 'Segundo nivel',
          items: [
            'Recámara con vestidor y baño completo',
            'Family room',
            'Baño completo',
            'Área de lavado',
            'Área de tendido',
            'Cuarto de servicio',
            'Roof garden con terraza'
          ]
        }
      ]
    }
  },
  {
    id: 50,
    slug: 'casas-nuevas-en-venta-castillotla-wb8625',
    title: 'Casas Nuevas en Venta Castillotla',
    location: 'San Isidro Castillotla, Puebla',
    zone: 'Puebla',
    price: 2600000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 4,
    bathrooms: 4,
    parking: 2,
    landSize: 103,
    constructionSize: 169,
    image: 'images/propiedades/casas-nuevas-en-venta-castillotla-wb8625/principal.jpg',
    gallery: [
      'images/propiedades/casas-nuevas-en-venta-castillotla-wb8625/principal.jpg',
      'images/propiedades/casas-nuevas-en-venta-castillotla-wb8625/01.jpg',
      'images/propiedades/casas-nuevas-en-venta-castillotla-wb8625/02.jpg',
      'images/propiedades/casas-nuevas-en-venta-castillotla-wb8625/03.jpg',
      'images/propiedades/casas-nuevas-en-venta-castillotla-wb8625/04.jpg',
      'images/propiedades/casas-nuevas-en-venta-castillotla-wb8625/05.jpg',
      'images/propiedades/casas-nuevas-en-venta-castillotla-wb8625/06.jpg',
      'images/propiedades/casas-nuevas-en-venta-castillotla-wb8625/07.jpg',
      'images/propiedades/casas-nuevas-en-venta-castillotla-wb8625/08.jpg',
      'images/propiedades/casas-nuevas-en-venta-castillotla-wb8625/09.jpg',
      'images/propiedades/casas-nuevas-en-venta-castillotla-wb8625/10.jpg',
      'images/propiedades/casas-nuevas-en-venta-castillotla-wb8625/11.jpg',
      'images/propiedades/casas-nuevas-en-venta-castillotla-wb8625/12.jpg',
      'images/propiedades/casas-nuevas-en-venta-castillotla-wb8625/13.jpg',
      'images/propiedades/casas-nuevas-en-venta-castillotla-wb8625/14.jpg',
      'images/propiedades/casas-nuevas-en-venta-castillotla-wb8625/15.jpg',
      'images/propiedades/casas-nuevas-en-venta-castillotla-wb8625/16.jpg',
      'images/propiedades/casas-nuevas-en-venta-castillotla-wb8625/17.jpg'
    ],
    description: 'Casa en venta en San Isidro Castillotla, con 169 m² de construcción y terreno de 103 m².',
    features: [
      'Jardín',
      'Roof garden',
      'Cocina equipada',
      'Cocina integral',
      'Fraccionamiento privado',
      'Recámara en planta baja',
      'Seguridad 24 horas'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casas Nuevas en Venta Castillotla',
      paragraphs: [
        'Casa en venta en San Isidro Castillotla, con 169 m² de construcción y terreno de 103 m².'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Detalles',
          items: [
            'Cisterna 5000 litros',
            'Tinaco 750',
            'Calentados paso de 37 litros',
            'Tanque estacionario 110 litros',
            'Servicios ocultos',
            'Alumbrado solar',
            'Conjunto cerrado de 18 casas'
          ]
        },
        {
          number: '02',
          title: 'Planta baja',
          items: [
            'Cochera para 2 autos',
            'Sala',
            'Comedor',
            'Baño completo',
            'Cocina amplia',
            'Recámara con clóset y salida a jardín',
            'Área de lavado'
          ]
        },
        {
          number: '03',
          title: '1er nivel',
          items: [
            '2 recámaras con baño completo y clóset cada una'
          ]
        },
        {
          number: '04',
          title: '3er nivel',
          items: [
            'Terraza',
            '4ta recámara con baño completo y clóset'
          ]
        }
      ]
    }
  },
  {
    id: 51,
    slug: 'casa-nueva-en-venta-cuautlancingo-wf4365',
    title: 'Casa Nueva en Venta Cuautlancingo',
    location: 'Cuautlancingo, Cuautlancingo, Puebla',
    zone: 'Cuautlancingo',
    price: 3250000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 3,
    bathrooms: 3,
    parking: 2,
    landSize: 122,
    constructionSize: 172,
    image: 'images/propiedades/casa-nueva-en-venta-cuautlancingo-wf4365/principal.jpg',
    gallery: [
      'images/propiedades/casa-nueva-en-venta-cuautlancingo-wf4365/principal.jpg',
      'images/propiedades/casa-nueva-en-venta-cuautlancingo-wf4365/01.jpg',
      'images/propiedades/casa-nueva-en-venta-cuautlancingo-wf4365/02.jpg',
      'images/propiedades/casa-nueva-en-venta-cuautlancingo-wf4365/03.jpg',
      'images/propiedades/casa-nueva-en-venta-cuautlancingo-wf4365/04.jpg',
      'images/propiedades/casa-nueva-en-venta-cuautlancingo-wf4365/05.jpg',
      'images/propiedades/casa-nueva-en-venta-cuautlancingo-wf4365/06.jpg',
      'images/propiedades/casa-nueva-en-venta-cuautlancingo-wf4365/07.jpg',
      'images/propiedades/casa-nueva-en-venta-cuautlancingo-wf4365/08.jpg',
      'images/propiedades/casa-nueva-en-venta-cuautlancingo-wf4365/09.jpg',
      'images/propiedades/casa-nueva-en-venta-cuautlancingo-wf4365/10.jpg',
      'images/propiedades/casa-nueva-en-venta-cuautlancingo-wf4365/11.jpg',
      'images/propiedades/casa-nueva-en-venta-cuautlancingo-wf4365/12.jpg',
      'images/propiedades/casa-nueva-en-venta-cuautlancingo-wf4365/13.jpg'
    ],
    description: 'Casa club con área social, baños, área verde y alberca',
    features: [
      'Estacionamiento de visitas',
      'Cisterna',
      'Jardín',
      'Cocina equipada',
      'Cocina integral',
      'Fraccionamiento privado',
      'Recámara en planta baja',
      'Alberca',
      'Área de juegos infantiles',
      'Salón de usos múltiples'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa Nueva en Venta Cuautlancingo',
      paragraphs: [
        'Casa club con área social, baños, área verde y alberca'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Planta baja',
          items: [
            'Cochera para 2 autos',
            'Baño completo',
            'Estudio con opción a 4ta recámara',
            'Sala',
            'Comedor',
            'Cocina abierta',
            'Jardín'
          ]
        },
        {
          number: '02',
          title: 'Planta alta',
          items: [
            'Recámara principal con walk-in closet y baño completo',
            'Dos recámaras se secundarias con clóset',
            'Baño compartido',
            'Área de lavado'
          ]
        }
      ]
    }
  },
  {
    id: 52,
    slug: 'casa-en-esquina-en-venta-lomas-de-angelopolis-cascatta-wk9637',
    title: 'Casa en Esquina en Venta Lomas de Angelópolis Cascatta',
    location: 'Lomas de Angelópolis, San Andrés Cholula, Puebla',
    zone: 'Cascatta',
    price: 7325000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 4,
    bathrooms: 4.5,
    parking: 2,
    landSize: 177,
    constructionSize: 322,
    image: 'images/propiedades/casa-en-esquina-en-venta-lomas-de-angelopolis-cascatta-wk9637/principal.jpg',
    gallery: [
      'images/propiedades/casa-en-esquina-en-venta-lomas-de-angelopolis-cascatta-wk9637/principal.jpg',
      'images/propiedades/casa-en-esquina-en-venta-lomas-de-angelopolis-cascatta-wk9637/01.jpg',
      'images/propiedades/casa-en-esquina-en-venta-lomas-de-angelopolis-cascatta-wk9637/02.jpg',
      'images/propiedades/casa-en-esquina-en-venta-lomas-de-angelopolis-cascatta-wk9637/03.jpg',
      'images/propiedades/casa-en-esquina-en-venta-lomas-de-angelopolis-cascatta-wk9637/04.jpg',
      'images/propiedades/casa-en-esquina-en-venta-lomas-de-angelopolis-cascatta-wk9637/05.jpg',
      'images/propiedades/casa-en-esquina-en-venta-lomas-de-angelopolis-cascatta-wk9637/06.jpg',
      'images/propiedades/casa-en-esquina-en-venta-lomas-de-angelopolis-cascatta-wk9637/07.jpg',
      'images/propiedades/casa-en-esquina-en-venta-lomas-de-angelopolis-cascatta-wk9637/08.jpg',
      'images/propiedades/casa-en-esquina-en-venta-lomas-de-angelopolis-cascatta-wk9637/09.jpg',
      'images/propiedades/casa-en-esquina-en-venta-lomas-de-angelopolis-cascatta-wk9637/10.jpg',
      'images/propiedades/casa-en-esquina-en-venta-lomas-de-angelopolis-cascatta-wk9637/11.jpg',
      'images/propiedades/casa-en-esquina-en-venta-lomas-de-angelopolis-cascatta-wk9637/12.jpg',
      'images/propiedades/casa-en-esquina-en-venta-lomas-de-angelopolis-cascatta-wk9637/13.jpg',
      'images/propiedades/casa-en-esquina-en-venta-lomas-de-angelopolis-cascatta-wk9637/14.jpg',
      'images/propiedades/casa-en-esquina-en-venta-lomas-de-angelopolis-cascatta-wk9637/15.jpg',
      'images/propiedades/casa-en-esquina-en-venta-lomas-de-angelopolis-cascatta-wk9637/16.jpg',
      'images/propiedades/casa-en-esquina-en-venta-lomas-de-angelopolis-cascatta-wk9637/17.jpg'
    ],
    description: 'Casa en venta en Lomas de Angelópolis, San Andrés Cholula, con 322 m² de construcción y terreno de 177 m².',
    features: [
      'Estacionamiento de visitas',
      'Estacionamiento techado',
      'Facilidad para estacionarse',
      'Jardín',
      'Roof garden',
      'Cocina integral',
      'Fraccionamiento privado',
      'Recámara en planta baja',
      'Seguridad 24 horas',
      'Área de juegos infantiles',
      'Salón de usos múltiples'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa en Esquina en Venta Lomas de Angelópolis Cascatta',
      paragraphs: [
        'Casa en venta en Lomas de Angelópolis, San Andrés Cholula, con 322 m² de construcción y terreno de 177 m².'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Detalles',
          items: [
            'Lomas de Angelópolis, Cascatta I',
            'Casa en esquina con vista a área verde'
          ]
        },
        {
          number: '02',
          title: 'Planta Baja',
          items: [
            'Cochera semitechada para 2 vehículos',
            'Cisterna con capacidad de 10,000 litros',
            'Sala a doble altura que brinda mayor amplitud e iluminación natural',
            'Comedor con excelente integración hacia las áreas sociales',
            'Medio baño para visitas',
            'Cocina abierta totalmente equipada con: Isla de granito, torre de hornos, lavavajillas, amplia alacena',
            'Recámara en planta baja con baño completo y vista al jardín y al área verde'
          ]
        },
        {
          number: '03',
          title: 'Primer Nivel',
          items: [
            'Recámara principal con: vestidor, Baño completo, doble lavabo, balcón, terraza privada',
            'Recámara secundaria con: Baño completo, terraza'
          ]
        },
        {
          number: '04',
          title: 'Segundo Nivel',
          items: [
            'Recámara secundaria con baño completo',
            'Family Room',
            'Roof Garden',
            'Medio baño para área social',
            'Cuarto de lavado',
            'Patio de tendido',
            'Cuarto de servicio con baño completo',
            'Cuarto de máquinas'
          ]
        }
      ]
    }
  },
  {
    id: 53,
    slug: 'departamento-en-renta-lomas-del-pedregal-wp4766',
    title: 'Departamento en Renta Lomas del pedregal',
    location: 'Galaxia la Calera, Puebla',
    zone: 'Puebla',
    price: 7500,
    operation: 'Renta',
    type: 'Departamento',
    bedrooms: 3,
    bathrooms: 1,
    parking: 1,
    landSize: 0,
    constructionSize: 85,
    image: 'images/propiedades/departamento-en-renta-lomas-del-pedregal-wp4766/principal.jpg',
    gallery: [
      'images/propiedades/departamento-en-renta-lomas-del-pedregal-wp4766/principal.jpg',
      'images/propiedades/departamento-en-renta-lomas-del-pedregal-wp4766/01.jpg',
      'images/propiedades/departamento-en-renta-lomas-del-pedregal-wp4766/02.jpg',
      'images/propiedades/departamento-en-renta-lomas-del-pedregal-wp4766/03.jpg',
      'images/propiedades/departamento-en-renta-lomas-del-pedregal-wp4766/04.jpg',
      'images/propiedades/departamento-en-renta-lomas-del-pedregal-wp4766/05.jpg',
      'images/propiedades/departamento-en-renta-lomas-del-pedregal-wp4766/06.jpg',
      'images/propiedades/departamento-en-renta-lomas-del-pedregal-wp4766/07.jpg',
      'images/propiedades/departamento-en-renta-lomas-del-pedregal-wp4766/08.jpg',
      'images/propiedades/departamento-en-renta-lomas-del-pedregal-wp4766/09.jpg',
      'images/propiedades/departamento-en-renta-lomas-del-pedregal-wp4766/10.jpg',
      'images/propiedades/departamento-en-renta-lomas-del-pedregal-wp4766/11.jpg',
      'images/propiedades/departamento-en-renta-lomas-del-pedregal-wp4766/12.jpg',
      'images/propiedades/departamento-en-renta-lomas-del-pedregal-wp4766/13.jpg',
      'images/propiedades/departamento-en-renta-lomas-del-pedregal-wp4766/14.jpg',
      'images/propiedades/departamento-en-renta-lomas-del-pedregal-wp4766/15.jpg',
      'images/propiedades/departamento-en-renta-lomas-del-pedregal-wp4766/16.jpg',
      'images/propiedades/departamento-en-renta-lomas-del-pedregal-wp4766/17.jpg'
    ],
    description: 'Departamento en renta en Galaxia la Calera, con 85 m² de construcción.',
    features: [
      'Balcón',
      'Clóset',
      'Cocina integral',
      'Fraccionamiento privado',
      'Alberca',
      'Área de juegos infantiles'
    ],
    featured: false,
    story: {
      eyebrow: 'El departamento',
      title: 'Departamento en Renta Lomas del pedregal',
      paragraphs: [
        'Departamento en renta en Galaxia la Calera, con 85 m² de construcción.'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Detalles',
          items: [
            'Lomas del pedregal'
          ]
        },
        {
          number: '02',
          title: 'Características',
          items: [
            '3 recámaras, una con balcón',
            '1 baño completo',
            'Sala comedor',
            'Cocina con tarja',
            'Área de lavado',
            '1 lugar de estacionamiento',
            'Piso 3',
            'Vigilancia 24 horas'
          ]
        },
        {
          number: '03',
          title: 'Áreas comunes',
          items: [
            'Alberca techada con baños y vestidor',
            'Salón de fiestas',
            'Jardines con juegos infantiles',
            'Palapas con asador',
            'Estacionamiento de visitas'
          ]
        }
      ]
    }
  },
  {
    id: 54,
    slug: 'nave-industrial-bodega-en-venta-16-de-sept-y-periferico-wp4790',
    title: 'Nave Industrial/Bodega en Venta 16 de sept y Periférico',
    location: 'Arboledas de Loma Bella, Puebla',
    zone: 'Puebla',
    price: 9280000,
    operation: 'Venta',
    type: 'Bodega',
    bedrooms: 0,
    bathrooms: 0,
    parking: 0,
    landSize: 762,
    constructionSize: 0,
    image: 'images/propiedades/nave-industrial-bodega-en-venta-16-de-sept-y-periferico-wp4790/principal.jpg',
    gallery: [
      'images/propiedades/nave-industrial-bodega-en-venta-16-de-sept-y-periferico-wp4790/principal.jpg',
      'images/propiedades/nave-industrial-bodega-en-venta-16-de-sept-y-periferico-wp4790/01.jpg',
      'images/propiedades/nave-industrial-bodega-en-venta-16-de-sept-y-periferico-wp4790/02.jpg',
      'images/propiedades/nave-industrial-bodega-en-venta-16-de-sept-y-periferico-wp4790/03.jpg',
      'images/propiedades/nave-industrial-bodega-en-venta-16-de-sept-y-periferico-wp4790/04.jpg',
      'images/propiedades/nave-industrial-bodega-en-venta-16-de-sept-y-periferico-wp4790/05.jpg',
      'images/propiedades/nave-industrial-bodega-en-venta-16-de-sept-y-periferico-wp4790/06.jpg',
      'images/propiedades/nave-industrial-bodega-en-venta-16-de-sept-y-periferico-wp4790/07.jpg',
      'images/propiedades/nave-industrial-bodega-en-venta-16-de-sept-y-periferico-wp4790/08.jpg',
      'images/propiedades/nave-industrial-bodega-en-venta-16-de-sept-y-periferico-wp4790/09.jpg',
      'images/propiedades/nave-industrial-bodega-en-venta-16-de-sept-y-periferico-wp4790/10.jpg',
      'images/propiedades/nave-industrial-bodega-en-venta-16-de-sept-y-periferico-wp4790/11.jpg',
      'images/propiedades/nave-industrial-bodega-en-venta-16-de-sept-y-periferico-wp4790/12.jpg',
      'images/propiedades/nave-industrial-bodega-en-venta-16-de-sept-y-periferico-wp4790/13.jpg',
      'images/propiedades/nave-industrial-bodega-en-venta-16-de-sept-y-periferico-wp4790/14.jpg',
      'images/propiedades/nave-industrial-bodega-en-venta-16-de-sept-y-periferico-wp4790/15.jpg',
      'images/propiedades/nave-industrial-bodega-en-venta-16-de-sept-y-periferico-wp4790/16.jpg',
      'images/propiedades/nave-industrial-bodega-en-venta-16-de-sept-y-periferico-wp4790/17.jpg'
    ],
    description: 'Nave Industrial/Bodega en venta o renta ubicada Col. Arboledas de Loma Bella, Puebla, Pue',
    features: [

    ],
    featured: false,
    story: {
      eyebrow: 'La propiedad',
      title: 'Nave Industrial/Bodega en Venta 16 de sept y Periférico',
      paragraphs: [
        'Nave Industrial/Bodega en venta o renta ubicada Col. Arboledas de Loma Bella, Puebla, Pue'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Detalles',
          items: [
            '16 de septiembre y periférico',
            'A) área de producción PB = 524 mt2',
            'B) área de producción PA = 99 mt2',
            'C) área de oficinas = 139 mt2',
            'Total= 762 mt2',
            'Planta Baja Oficinas',
            '⁠2 Oficinas',
            'Planta Alta oficinas'
          ]
        },
        {
          number: '02',
          title: 'Características',
          items: [
            'Recibidor',
            'Caseta vigilancia',
            'Sala de atención a clientes y/o proveedores'
          ]
        },
        {
          number: '03',
          title: 'Características',
          items: [
            'Área de escritorios',
            '⁠1 Cuarto de archivo',
            '⁠1 Cocineta',
            'Cisterna 6 mil L'
          ]
        },
        {
          number: '04',
          title: 'Características',
          items: [
            'Sala de juntas',
            'Oficina grande',
            '6 Oficinas',
            '2 Medios baños'
          ]
        }
      ]
    }
  },
  {
    id: 55,
    slug: 'departamento-en-venta-lomas-de-angelopolis-cascatta-wp7615',
    title: 'Departamento en Venta Lomas de Angelópolis Cascatta',
    location: 'Lomas de Angelópolis, San Andrés Cholula, Puebla',
    zone: 'Cascatta',
    price: 3600000,
    operation: 'Venta',
    type: 'Departamento',
    bedrooms: 2,
    bathrooms: 2,
    parking: 2,
    landSize: 0,
    constructionSize: 110,
    image: 'images/propiedades/departamento-en-venta-lomas-de-angelopolis-cascatta-wp7615/principal.jpg',
    gallery: [
      'images/propiedades/departamento-en-venta-lomas-de-angelopolis-cascatta-wp7615/principal.jpg',
      'images/propiedades/departamento-en-venta-lomas-de-angelopolis-cascatta-wp7615/01.jpg',
      'images/propiedades/departamento-en-venta-lomas-de-angelopolis-cascatta-wp7615/02.jpg',
      'images/propiedades/departamento-en-venta-lomas-de-angelopolis-cascatta-wp7615/03.jpg',
      'images/propiedades/departamento-en-venta-lomas-de-angelopolis-cascatta-wp7615/04.jpg',
      'images/propiedades/departamento-en-venta-lomas-de-angelopolis-cascatta-wp7615/05.jpg',
      'images/propiedades/departamento-en-venta-lomas-de-angelopolis-cascatta-wp7615/06.jpg',
      'images/propiedades/departamento-en-venta-lomas-de-angelopolis-cascatta-wp7615/07.jpg',
      'images/propiedades/departamento-en-venta-lomas-de-angelopolis-cascatta-wp7615/08.jpg',
      'images/propiedades/departamento-en-venta-lomas-de-angelopolis-cascatta-wp7615/09.jpg',
      'images/propiedades/departamento-en-venta-lomas-de-angelopolis-cascatta-wp7615/10.jpg',
      'images/propiedades/departamento-en-venta-lomas-de-angelopolis-cascatta-wp7615/11.jpg',
      'images/propiedades/departamento-en-venta-lomas-de-angelopolis-cascatta-wp7615/12.jpg',
      'images/propiedades/departamento-en-venta-lomas-de-angelopolis-cascatta-wp7615/13.jpg',
      'images/propiedades/departamento-en-venta-lomas-de-angelopolis-cascatta-wp7615/14.jpg',
      'images/propiedades/departamento-en-venta-lomas-de-angelopolis-cascatta-wp7615/15.jpg',
      'images/propiedades/departamento-en-venta-lomas-de-angelopolis-cascatta-wp7615/16.jpg',
      'images/propiedades/departamento-en-venta-lomas-de-angelopolis-cascatta-wp7615/17.jpg'
    ],
    description: 'Departamento en venta en Lomas de Angelópolis, San Andrés Cholula, con 110 m² de construcción.',
    features: [
      'Estacionamiento de visitas',
      'Balcón',
      'Estacionamiento techado',
      'Terraza',
      'Accesible para adultos mayores',
      'Accesible para personas con discapacidad',
      'Bodega',
      'Clóset',
      'Cocina',
      'Cocina integral',
      'Fraccionamiento privado',
      'Seguridad 24 horas',
      'Alberca',
      'Área de juegos infantiles',
      'Gimnasio',
      'Salón de usos múltiples'
    ],
    featured: false,
    story: {
      eyebrow: 'El departamento',
      title: 'Departamento en Venta Lomas de Angelópolis Cascatta',
      paragraphs: [
        'Departamento en venta en Lomas de Angelópolis, San Andrés Cholula, con 110 m² de construcción.'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Características',
          items: [
            'Sala',
            'Comedor',
            'Cocina abierta con barra de granito, espacio de almacenamiento',
            'Área de lavado',
            'Recámara principal con walk-in closet, baño completo',
            'Recámaras secundaria con clóset',
            'Baño completo',
            'Terraza de 22 m2 con hermosa vista',
            'Piso 7'
          ]
        },
        {
          number: '02',
          title: 'Amenidades',
          items: [
            'Sky view',
            'Gimnasio',
            'Alberca recreativa',
            'Carril de nado',
            'Ludoteca',
            'Espacio para crossfit',
            'Salón para yoga',
            'Salón social',
            'Juegos infantiles'
          ],
          amenities: true
        }
      ]
    }
  },
  {
    id: 56,
    slug: 'departamento-en-venta-cholula-a-3-min-udlap-wp7897',
    title: 'Departamento en Venta Cholula a 3 min UDLAP',
    location: 'Santiago Xicohtenco, San Andrés Cholula, Puebla',
    zone: 'Cholula',
    price: 2400000,
    operation: 'Venta',
    type: 'Departamento',
    bedrooms: 2,
    bathrooms: 2.5,
    parking: 1,
    landSize: 0,
    constructionSize: 71.11,
    image: 'images/propiedades/departamento-en-venta-cholula-a-3-min-udlap-wp7897/principal.jpg',
    gallery: [
      'images/propiedades/departamento-en-venta-cholula-a-3-min-udlap-wp7897/principal.jpg',
      'images/propiedades/departamento-en-venta-cholula-a-3-min-udlap-wp7897/01.jpg',
      'images/propiedades/departamento-en-venta-cholula-a-3-min-udlap-wp7897/02.jpg',
      'images/propiedades/departamento-en-venta-cholula-a-3-min-udlap-wp7897/03.jpg',
      'images/propiedades/departamento-en-venta-cholula-a-3-min-udlap-wp7897/04.jpg',
      'images/propiedades/departamento-en-venta-cholula-a-3-min-udlap-wp7897/05.jpg',
      'images/propiedades/departamento-en-venta-cholula-a-3-min-udlap-wp7897/06.jpg',
      'images/propiedades/departamento-en-venta-cholula-a-3-min-udlap-wp7897/07.jpg',
      'images/propiedades/departamento-en-venta-cholula-a-3-min-udlap-wp7897/08.jpg',
      'images/propiedades/departamento-en-venta-cholula-a-3-min-udlap-wp7897/09.jpg',
      'images/propiedades/departamento-en-venta-cholula-a-3-min-udlap-wp7897/10.jpg',
      'images/propiedades/departamento-en-venta-cholula-a-3-min-udlap-wp7897/11.jpg',
      'images/propiedades/departamento-en-venta-cholula-a-3-min-udlap-wp7897/12.jpg',
      'images/propiedades/departamento-en-venta-cholula-a-3-min-udlap-wp7897/13.jpg',
      'images/propiedades/departamento-en-venta-cholula-a-3-min-udlap-wp7897/14.jpg',
      'images/propiedades/departamento-en-venta-cholula-a-3-min-udlap-wp7897/15.jpg',
      'images/propiedades/departamento-en-venta-cholula-a-3-min-udlap-wp7897/16.jpg',
      'images/propiedades/departamento-en-venta-cholula-a-3-min-udlap-wp7897/17.jpg'
    ],
    description: 'Departamento en venta en Santiago Xicohtenco, San Andrés Cholula, con 71.11 m² de construcción.',
    features: [
      'Balcón',
      'Estacionamiento techado',
      'Roof garden',
      'Terraza',
      'Clóset',
      'Cocina integral',
      'Conexión para lavadora',
      'Elevador',
      'Fraccionamiento privado',
      'Seguridad 24 horas',
      'Fogatero',
      'Gimnasio',
      'Salón de usos múltiples'
    ],
    featured: false,
    story: {
      eyebrow: 'El departamento',
      title: 'Departamento en Venta Cholula a 3 min UDLAP',
      paragraphs: [
        'Departamento en venta en Santiago Xicohtenco, San Andrés Cholula, con 71.11 m² de construcción.'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Detalles',
          items: [
            'San Andrés, Cholula a unas cuadras de UDLAP'
          ]
        },
        {
          number: '02',
          title: 'Características',
          items: [
            'Sala',
            'Comedor',
            'Cocina',
            'Área de lavado',
            'Medio baño de visitas',
            '2 recámaras, cada una con clóset, baño completo y balcón',
            '1 lugar de estacionamiento techado'
          ]
        },
        {
          number: '03',
          title: 'Amenidades',
          items: [
            'Elevador',
            'Roof garden con asador y hermosa vista con fogatero',
            'Salón de usos múltiples con pizarrones, sillas y mesas',
            'Gimnasio',
            'Baños de hombres y mujeres',
            'Lobby'
          ],
          amenities: true
        }
      ]
    }
  },
  {
    id: 57,
    slug: 'casa-de-lujo-en-venta-lomas-de-angelopolis-cascatta-wp9580',
    title: 'Casa de Lujo en Venta Lomas de Angelópolis Cascatta',
    location: 'Lomas de Angelópolis, San Andrés Cholula, Puebla',
    zone: 'Cascatta',
    price: 15600000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 5,
    bathrooms: 6,
    parking: 3,
    landSize: 299,
    constructionSize: 605,
    image: 'images/propiedades/casa-de-lujo-en-venta-lomas-de-angelopolis-cascatta-wp9580/principal.jpg',
    gallery: [
      'images/propiedades/casa-de-lujo-en-venta-lomas-de-angelopolis-cascatta-wp9580/principal.jpg',
      'images/propiedades/casa-de-lujo-en-venta-lomas-de-angelopolis-cascatta-wp9580/01.jpg',
      'images/propiedades/casa-de-lujo-en-venta-lomas-de-angelopolis-cascatta-wp9580/02.jpg',
      'images/propiedades/casa-de-lujo-en-venta-lomas-de-angelopolis-cascatta-wp9580/03.jpg',
      'images/propiedades/casa-de-lujo-en-venta-lomas-de-angelopolis-cascatta-wp9580/04.jpg',
      'images/propiedades/casa-de-lujo-en-venta-lomas-de-angelopolis-cascatta-wp9580/05.jpg',
      'images/propiedades/casa-de-lujo-en-venta-lomas-de-angelopolis-cascatta-wp9580/06.jpg',
      'images/propiedades/casa-de-lujo-en-venta-lomas-de-angelopolis-cascatta-wp9580/07.jpg',
      'images/propiedades/casa-de-lujo-en-venta-lomas-de-angelopolis-cascatta-wp9580/08.jpg',
      'images/propiedades/casa-de-lujo-en-venta-lomas-de-angelopolis-cascatta-wp9580/09.jpg',
      'images/propiedades/casa-de-lujo-en-venta-lomas-de-angelopolis-cascatta-wp9580/10.jpg',
      'images/propiedades/casa-de-lujo-en-venta-lomas-de-angelopolis-cascatta-wp9580/11.jpg',
      'images/propiedades/casa-de-lujo-en-venta-lomas-de-angelopolis-cascatta-wp9580/12.jpg',
      'images/propiedades/casa-de-lujo-en-venta-lomas-de-angelopolis-cascatta-wp9580/13.jpg',
      'images/propiedades/casa-de-lujo-en-venta-lomas-de-angelopolis-cascatta-wp9580/14.jpg',
      'images/propiedades/casa-de-lujo-en-venta-lomas-de-angelopolis-cascatta-wp9580/15.jpg',
      'images/propiedades/casa-de-lujo-en-venta-lomas-de-angelopolis-cascatta-wp9580/16.jpg',
      'images/propiedades/casa-de-lujo-en-venta-lomas-de-angelopolis-cascatta-wp9580/17.jpg'
    ],
    description: 'Casa en venta en Lomas de Angelópolis, San Andrés Cholula, con 605 m² de construcción y terreno de 299 m².',
    features: [
      'Balcón',
      'Cisterna',
      'Estacionamiento techado',
      'Facilidad para estacionarse',
      'Garaje',
      'Jardín',
      'Roof garden',
      'Terraza',
      'Circuito cerrado',
      'Clóset',
      'Cocina',
      'Cocina integral',
      'Cuarto de servicio',
      'Dormitorio principal',
      'Fraccionamiento privado',
      'Hidroneumático',
      'Recámara en planta baja',
      'Seguridad 24 horas',
      'Área de juegos infantiles',
      'Gimnasio',
      'Salón de usos múltiples'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa de Lujo en Venta Lomas de Angelópolis Cascatta',
      paragraphs: [
        'Casa en venta en Lomas de Angelópolis, San Andrés Cholula, con 605 m² de construcción y terreno de 299 m².'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Detalles',
          items: [
            'Casa equipada, preparación casa inteligente'
          ]
        },
        {
          number: '02',
          title: 'Planta baja',
          items: [
            'Cochera para 3 autos techada',
            'Jardín interior',
            'Cocina con alacena, isla con barra de granito, torre de hornos',
            'Sala con vista al jardín lateral',
            'Comedor',
            'Baño de visitas',
            'Cuarto de servicio'
          ]
        },
        {
          number: '03',
          title: 'Primer nivel',
          items: [
            'Recámara principal con balcón, vestidor, tina, mueble de baño con doble lavamanos, regadera y wc',
            'Dos recámaras con terraza, vestidor y baño completo',
            'Clóset de blancos'
          ]
        },
        {
          number: '04',
          title: 'Segundo nivel',
          items: [
            'Bar y sala de TV',
            'Espacio multifuncional como gimnasio',
            'Terraza',
            'Recámara con clóset y baño completo',
            'Baño de visitas',
            'Patio de servicio',
            'Cuarto de lavado'
          ]
        }
      ]
    }
  },
  {
    id: 58,
    slug: 'casa-en-renta-amueblada-en-zavaleta-wr5010',
    title: 'Casa en Renta Amueblada en Zavaleta',
    location: 'Zavaleta (Zavaleta), Puebla',
    zone: 'Puebla',
    price: 22500,
    operation: 'Renta',
    type: 'Casa',
    bedrooms: 3,
    bathrooms: 2.5,
    parking: 2,
    landSize: 0,
    constructionSize: 160,
    image: 'images/propiedades/casa-en-renta-amueblada-en-zavaleta-wr5010/principal.jpg',
    gallery: [
      'images/propiedades/casa-en-renta-amueblada-en-zavaleta-wr5010/principal.jpg',
      'images/propiedades/casa-en-renta-amueblada-en-zavaleta-wr5010/01.jpg',
      'images/propiedades/casa-en-renta-amueblada-en-zavaleta-wr5010/02.jpg',
      'images/propiedades/casa-en-renta-amueblada-en-zavaleta-wr5010/03.jpg',
      'images/propiedades/casa-en-renta-amueblada-en-zavaleta-wr5010/04.jpg',
      'images/propiedades/casa-en-renta-amueblada-en-zavaleta-wr5010/05.jpg',
      'images/propiedades/casa-en-renta-amueblada-en-zavaleta-wr5010/06.jpg',
      'images/propiedades/casa-en-renta-amueblada-en-zavaleta-wr5010/07.jpg',
      'images/propiedades/casa-en-renta-amueblada-en-zavaleta-wr5010/08.jpg',
      'images/propiedades/casa-en-renta-amueblada-en-zavaleta-wr5010/09.jpg',
      'images/propiedades/casa-en-renta-amueblada-en-zavaleta-wr5010/10.jpg',
      'images/propiedades/casa-en-renta-amueblada-en-zavaleta-wr5010/11.jpg',
      'images/propiedades/casa-en-renta-amueblada-en-zavaleta-wr5010/12.jpg'
    ],
    description: 'Casa en renta en Zavaleta (Zavaleta), con 160 m² de construcción.',
    features: [
      'Cisterna',
      'Estacionamiento techado',
      'Garaje',
      'Amueblado',
      'Clóset',
      'Cocina equipada',
      'Cocina integral',
      'Cuarto de servicio',
      'Dormitorio principal',
      'Fraccionamiento privado',
      'Seguridad 24 horas'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa en Renta Amueblada en Zavaleta',
      paragraphs: [
        'Casa en renta en Zavaleta (Zavaleta), con 160 m² de construcción.'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Planta baja',
          items: [
            'Cochera techada para 2 autos',
            'Sala',
            'Comedor',
            'Cocina con isla',
            'Jardín interior',
            'Baño de visitas con bodega',
            'Área de lavado (conecta con cuarto de servicio)'
          ]
        },
        {
          number: '02',
          title: 'Planta alta',
          items: [
            '2 recámaras secundarias cada una con clóset',
            'Baño completo',
            'Clóset de blancos',
            'Recámara principal con baño completo, jacuzzi y vestidor'
          ]
        }
      ]
    }
  },
  {
    id: 59,
    slug: 'casa-en-venta-lomas-de-angelopolis-cascatta-wr5417',
    title: 'Casa en Venta Lomas de Angelópolis Cascatta',
    location: 'Lomas de Angelópolis, San Andrés Cholula, Puebla',
    zone: 'Cascatta',
    price: 7500000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 5,
    bathrooms: 6,
    parking: 2,
    landSize: 180,
    constructionSize: 338,
    image: 'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-wr5417/principal.jpg',
    gallery: [
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-wr5417/principal.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-wr5417/01.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-wr5417/02.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-wr5417/03.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-wr5417/04.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-wr5417/05.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-wr5417/06.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-wr5417/07.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-wr5417/08.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-wr5417/09.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-wr5417/10.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-wr5417/11.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-wr5417/12.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-wr5417/13.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-wr5417/14.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-wr5417/15.jpg'
    ],
    description: 'Casa en venta en Lomas de Angelópolis, San Andrés Cholula, con 338 m² de construcción y terreno de 180 m².',
    features: [
      'Estacionamiento de visitas',
      'Facilidad para estacionarse',
      'Jardín',
      'Roof garden',
      'Terraza',
      'Cocina integral',
      'Cuarto de servicio',
      'Dormitorio principal',
      'Fraccionamiento privado',
      'Hidroneumático',
      'Recámara en planta baja',
      'Área de juegos infantiles',
      'Salón de usos múltiples'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa en Venta Lomas de Angelópolis Cascatta',
      paragraphs: [
        'Casa en venta en Lomas de Angelópolis, San Andrés Cholula, con 338 m² de construcción y terreno de 180 m².'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Características',
          items: [
            'Cochera para dos autos',
            'Sala',
            'Comedor con vista al jardín',
            'Cocina con isla equipada con granito, torre de hornos, lavavajillas y alacena',
            'Recámara con clóset y baño completo',
            'Baño de visitas'
          ]
        },
        {
          number: '02',
          title: 'Primer nivel',
          items: [
            'Recámara principal con balcón, vestidor con luz indirecta',
            'Dos recámaras secundarias cada una con clóset y baño completo',
            'Sala de TV'
          ]
        },
        {
          number: '03',
          title: 'Segundo nivel',
          items: [
            'Family Room',
            'Bar con tarja',
            'Baño de visitas',
            'Recámara con clóset y baño completo',
            'Área de lavado con cuarto de servicio',
            'Terraza techada con barra y tarja'
          ]
        }
      ]
    }
  },
  {
    id: 60,
    slug: 'casa-en-venta-sur-ciudad-puebla-wu6548',
    title: 'Casa en Venta Sur Ciudad Puebla',
    location: 'Los Héroes de Puebla, Puebla',
    zone: 'Puebla',
    price: 1890000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 3,
    bathrooms: 2.5,
    parking: 1,
    landSize: 80,
    constructionSize: 120,
    image: 'images/propiedades/casa-en-venta-sur-ciudad-puebla-wu6548/principal.jpg',
    gallery: [
      'images/propiedades/casa-en-venta-sur-ciudad-puebla-wu6548/principal.jpg',
      'images/propiedades/casa-en-venta-sur-ciudad-puebla-wu6548/01.jpg',
      'images/propiedades/casa-en-venta-sur-ciudad-puebla-wu6548/02.jpg',
      'images/propiedades/casa-en-venta-sur-ciudad-puebla-wu6548/03.jpg',
      'images/propiedades/casa-en-venta-sur-ciudad-puebla-wu6548/04.jpg',
      'images/propiedades/casa-en-venta-sur-ciudad-puebla-wu6548/05.jpg',
      'images/propiedades/casa-en-venta-sur-ciudad-puebla-wu6548/06.jpg',
      'images/propiedades/casa-en-venta-sur-ciudad-puebla-wu6548/07.jpg',
      'images/propiedades/casa-en-venta-sur-ciudad-puebla-wu6548/08.jpg',
      'images/propiedades/casa-en-venta-sur-ciudad-puebla-wu6548/09.jpg',
      'images/propiedades/casa-en-venta-sur-ciudad-puebla-wu6548/10.jpg',
      'images/propiedades/casa-en-venta-sur-ciudad-puebla-wu6548/11.jpg',
      'images/propiedades/casa-en-venta-sur-ciudad-puebla-wu6548/12.jpg',
      'images/propiedades/casa-en-venta-sur-ciudad-puebla-wu6548/13.jpg',
      'images/propiedades/casa-en-venta-sur-ciudad-puebla-wu6548/14.jpg',
      'images/propiedades/casa-en-venta-sur-ciudad-puebla-wu6548/15.jpg',
      'images/propiedades/casa-en-venta-sur-ciudad-puebla-wu6548/16.jpg',
      'images/propiedades/casa-en-venta-sur-ciudad-puebla-wu6548/17.jpg'
    ],
    description: 'Casa en venta en Los Héroes de Puebla, con 120 m² de construcción y terreno de 80 m².',
    features: [
      'Estacionamiento techado',
      'Clóset',
      'Cocina integral'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa en Venta Sur Ciudad Puebla',
      paragraphs: [
        'Casa en venta en Los Héroes de Puebla, con 120 m² de construcción y terreno de 80 m².'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Detalles',
          items: [
            'Casa nueva Lares de San Alfonso',
            'Cisterna 10 000 lts',
            'Muros independientes'
          ]
        },
        {
          number: '02',
          title: 'Planta baja',
          items: [
            '1 estacionamiento',
            'Baño de visitas',
            'Sala',
            'Jardín interno',
            'Comedor',
            'Cocina integral',
            'Patio trasero y Área de lavado'
          ]
        },
        {
          number: '03',
          title: 'Planta alta',
          items: [
            'Recámara principal con baño y clóset',
            '2 recámaras secundarias, comparten baño'
          ]
        }
      ]
    }
  },
  {
    id: 61,
    slug: 'casa-en-venta-lomas-de-angelopolis-ii-zona-distrito-escolar-wv9852',
    title: 'Casa en Venta Lomas de Angelópolis II Zona Distrito Escolar',
    location: 'Lomas de Angelópolis II, San Andrés Cholula, Puebla',
    zone: 'Lomas de Angelópolis',
    price: 5850000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 4,
    bathrooms: 4,
    parking: 2,
    landSize: 132,
    constructionSize: 287,
    image: 'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-zona-distrito-escolar-wv9852/principal.jpg',
    gallery: [
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-zona-distrito-escolar-wv9852/principal.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-zona-distrito-escolar-wv9852/01.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-zona-distrito-escolar-wv9852/02.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-zona-distrito-escolar-wv9852/03.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-zona-distrito-escolar-wv9852/04.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-zona-distrito-escolar-wv9852/05.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-zona-distrito-escolar-wv9852/06.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-zona-distrito-escolar-wv9852/07.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-zona-distrito-escolar-wv9852/08.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-zona-distrito-escolar-wv9852/09.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-zona-distrito-escolar-wv9852/10.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-zona-distrito-escolar-wv9852/11.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-zona-distrito-escolar-wv9852/12.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-zona-distrito-escolar-wv9852/13.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-zona-distrito-escolar-wv9852/14.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-zona-distrito-escolar-wv9852/15.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-zona-distrito-escolar-wv9852/16.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-zona-distrito-escolar-wv9852/17.jpg'
    ],
    description: 'Casa en venta en Lomas de Angelópolis II, San Andrés Cholula, con 287 m² de construcción y terreno de 132 m².',
    features: [
      'Estacionamiento de visitas',
      'Balcón',
      'Cisterna',
      'Estacionamiento techado',
      'Garaje',
      'Jardín',
      'Roof garden',
      'Terraza',
      'Cocina',
      'Cocina equipada',
      'Cocina integral',
      'Dormitorio principal',
      'Fraccionamiento privado',
      'Seguridad 12 horas',
      'Área de juegos infantiles',
      'Gimnasio',
      'Salón de usos múltiples'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa en Venta Lomas de Angelópolis II Zona Distrito Escolar',
      paragraphs: [
        'Casa en venta en Lomas de Angelópolis II, San Andrés Cholula, con 287 m² de construcción y terreno de 132 m².'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Planta baja',
          items: [
            'Estacionamiento 2 autos',
            'Sala comedor con vista al jardín',
            'Cocina integral con isla y despensa',
            'Baño de visitas',
            'Bar'
          ]
        },
        {
          number: '02',
          title: 'Primer nivel',
          items: [
            'Recámara Principal con vestidor, baño completo y balcón',
            'Recámaras secundarias con walking clóset',
            'Baño completo'
          ]
        },
        {
          number: '03',
          title: 'Segundo nivel',
          items: [
            'Sala de TV',
            'Recámara con walking clóset y baño completo',
            'Baño de visitas',
            'Cuarto de servicio con baño completo',
            'Área de lavado y tendido',
            'Terraza con pergolado, barra con asador'
          ]
        }
      ]
    }
  },
  {
    id: 62,
    slug: 'casa-en-venta-a-4-min-de-universidad-madero-y-7-min-de-ibero-wy8013',
    title: 'Casa en Venta a 4 min de Universidad Madero y 7 min de IBERO',
    location: 'Bosques de Zavaleta, Puebla',
    zone: 'Puebla',
    price: 7500000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 3,
    bathrooms: 3.5,
    parking: 2,
    landSize: 250,
    constructionSize: 412,
    image: 'images/propiedades/casa-en-venta-a-4-min-de-universidad-madero-y-7-min-de-ibero-wy8013/principal.jpg',
    gallery: [
      'images/propiedades/casa-en-venta-a-4-min-de-universidad-madero-y-7-min-de-ibero-wy8013/principal.jpg',
      'images/propiedades/casa-en-venta-a-4-min-de-universidad-madero-y-7-min-de-ibero-wy8013/01.jpg',
      'images/propiedades/casa-en-venta-a-4-min-de-universidad-madero-y-7-min-de-ibero-wy8013/02.jpg',
      'images/propiedades/casa-en-venta-a-4-min-de-universidad-madero-y-7-min-de-ibero-wy8013/03.jpg',
      'images/propiedades/casa-en-venta-a-4-min-de-universidad-madero-y-7-min-de-ibero-wy8013/04.jpg',
      'images/propiedades/casa-en-venta-a-4-min-de-universidad-madero-y-7-min-de-ibero-wy8013/05.jpg',
      'images/propiedades/casa-en-venta-a-4-min-de-universidad-madero-y-7-min-de-ibero-wy8013/06.jpg',
      'images/propiedades/casa-en-venta-a-4-min-de-universidad-madero-y-7-min-de-ibero-wy8013/07.jpg',
      'images/propiedades/casa-en-venta-a-4-min-de-universidad-madero-y-7-min-de-ibero-wy8013/08.jpg',
      'images/propiedades/casa-en-venta-a-4-min-de-universidad-madero-y-7-min-de-ibero-wy8013/09.jpg',
      'images/propiedades/casa-en-venta-a-4-min-de-universidad-madero-y-7-min-de-ibero-wy8013/10.jpg',
      'images/propiedades/casa-en-venta-a-4-min-de-universidad-madero-y-7-min-de-ibero-wy8013/11.jpg',
      'images/propiedades/casa-en-venta-a-4-min-de-universidad-madero-y-7-min-de-ibero-wy8013/12.jpg',
      'images/propiedades/casa-en-venta-a-4-min-de-universidad-madero-y-7-min-de-ibero-wy8013/13.jpg',
      'images/propiedades/casa-en-venta-a-4-min-de-universidad-madero-y-7-min-de-ibero-wy8013/14.jpg',
      'images/propiedades/casa-en-venta-a-4-min-de-universidad-madero-y-7-min-de-ibero-wy8013/15.jpg',
      'images/propiedades/casa-en-venta-a-4-min-de-universidad-madero-y-7-min-de-ibero-wy8013/16.jpg',
      'images/propiedades/casa-en-venta-a-4-min-de-universidad-madero-y-7-min-de-ibero-wy8013/17.jpg'
    ],
    description: 'Casa en venta en Bosques de Zavaleta, con 412 m² de construcción y terreno de 250 m².',
    features: [
      'Balcón',
      'Cisterna',
      'Estacionamiento techado',
      'Garaje',
      'Jardín',
      'Cocina integral',
      'Conexión para lavadora',
      'Fraccionamiento privado',
      'Seguridad 24 horas'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa en Venta a 4 min de Universidad Madero y 7 min de IBERO',
      paragraphs: [
        'Casa en venta en Bosques de Zavaleta, con 412 m² de construcción y terreno de 250 m².'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Detalles',
          items: [
            'Estacionamiento: 2 autos'
          ]
        },
        {
          number: '02',
          title: 'Planta baja',
          items: [
            'Cochera techada para 2 autos',
            'Sala',
            'Comedor',
            'Área familiar y estudio',
            'Cocina con barra y espacio para antecomedor',
            '½ baño',
            'Jardín',
            'Área de lavado con cuarto de servicio'
          ]
        },
        {
          number: '03',
          title: 'Planta alta',
          items: [
            'Recámara principal con vestidor, tina de hidromasaje y balcón',
            '2 recamaras secundarias con clóset, una de ellas con baño completo',
            'Estudio con opción a 4ta recámara',
            'Baño completo'
          ]
        },
        {
          number: '04',
          title: 'Ubicación',
          items: [
            '4 min de Universidad Madero',
            '7 min de IBERO',
            '10 min de Angelópolis',
            'Cerca de Camino Real a Cholula y',
            'Calzada Zavaleta'
          ]
        },
        {
          number: '05',
          title: 'Adicionales',
          items: [
            'Doble acceso controlado',
            'Vigilancia 24 horas',
            'Cercanía a plazas, hospitales, supermercados, bancos, centros deportivos, gimnasios, restaurantes y cine'
          ]
        }
      ]
    }
  },
  {
    id: 63,
    slug: 'casa-en-venta-lomas-de-angelopolis-iii-xa4671',
    title: 'Casa en Venta Lomas de Angelópolis III',
    location: 'Lomas de Angelópolis III, San Andrés Cholula, Puebla',
    zone: 'Lomas de Angelópolis',
    price: 6600000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 4,
    bathrooms: 5,
    parking: 0,
    landSize: 180,
    constructionSize: 355,
    image: 'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xa4671/principal.jpg',
    gallery: [
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xa4671/principal.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xa4671/01.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xa4671/02.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xa4671/03.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xa4671/04.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xa4671/05.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xa4671/06.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xa4671/07.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xa4671/08.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xa4671/09.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xa4671/10.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xa4671/11.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xa4671/12.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xa4671/13.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xa4671/14.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xa4671/15.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xa4671/16.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xa4671/17.jpg'
    ],
    description: 'Casa en venta en Lomas de Angelópolis III, San Andrés Cholula, con 355 m² de construcción y terreno de 180 m².',
    features: [
      'Estacionamiento de visitas',
      'Balcón',
      'Estacionamiento techado',
      'Garaje',
      'Jardín',
      'Roof garden',
      'Terraza',
      'Clóset',
      'Cocina equipada',
      'Cocina integral',
      'Dormitorio principal',
      'Fraccionamiento privado',
      'Hidroneumático',
      'Recámara en planta baja',
      'Seguridad 24 horas',
      'Área de juegos infantiles',
      'Salón de usos múltiples'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa en Venta Lomas de Angelópolis III',
      paragraphs: [
        'Casa en venta en Lomas de Angelópolis III, San Andrés Cholula, con 355 m² de construcción y terreno de 180 m².'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Detalles',
          items: [
            'Lomas de Angelópolis'
          ]
        },
        {
          number: '02',
          title: 'Planta Baja',
          items: [
            'Cochera para 3 vehículos',
            'Sala',
            'Comedor',
            'Cocina integral con cubierta de granito',
            'Amplia alacena',
            'Baño completo',
            'Habitación ideal para oficina o estudio'
          ]
        },
        {
          number: '03',
          title: 'Primer Nivel',
          items: [
            'Recámara principal con: Baño completo, doble vestidor, terraza privada',
            'Dos recámaras secundarias, cada una con: Clóset, baño completo, clóset de blancos'
          ]
        },
        {
          number: '04',
          title: 'Segundo Nivel',
          items: [
            'Habitación de usos múltiples con baño completo',
            'Área de servicio con baño completo',
            'Terraza'
          ]
        }
      ]
    }
  },
  {
    id: 64,
    slug: 'casa-en-venta-col-san-ramon-puebla-xb7995',
    title: 'Casa en Venta Col. San Ramón Puebla',
    location: 'San Ramón 3a Sección, Puebla',
    zone: 'Puebla',
    price: 1550000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 2,
    bathrooms: 1.5,
    parking: 1,
    landSize: 94.7,
    constructionSize: 93.8,
    image: 'images/propiedades/casa-en-venta-col-san-ramon-puebla-xb7995/principal.jpg',
    gallery: [
      'images/propiedades/casa-en-venta-col-san-ramon-puebla-xb7995/principal.jpg',
      'images/propiedades/casa-en-venta-col-san-ramon-puebla-xb7995/01.jpg',
      'images/propiedades/casa-en-venta-col-san-ramon-puebla-xb7995/02.jpg',
      'images/propiedades/casa-en-venta-col-san-ramon-puebla-xb7995/03.jpg',
      'images/propiedades/casa-en-venta-col-san-ramon-puebla-xb7995/04.jpg',
      'images/propiedades/casa-en-venta-col-san-ramon-puebla-xb7995/05.jpg',
      'images/propiedades/casa-en-venta-col-san-ramon-puebla-xb7995/06.jpg',
      'images/propiedades/casa-en-venta-col-san-ramon-puebla-xb7995/07.jpg',
      'images/propiedades/casa-en-venta-col-san-ramon-puebla-xb7995/08.jpg',
      'images/propiedades/casa-en-venta-col-san-ramon-puebla-xb7995/09.jpg',
      'images/propiedades/casa-en-venta-col-san-ramon-puebla-xb7995/10.jpg',
      'images/propiedades/casa-en-venta-col-san-ramon-puebla-xb7995/11.jpg',
      'images/propiedades/casa-en-venta-col-san-ramon-puebla-xb7995/12.jpg',
      'images/propiedades/casa-en-venta-col-san-ramon-puebla-xb7995/13.jpg',
      'images/propiedades/casa-en-venta-col-san-ramon-puebla-xb7995/14.jpg',
      'images/propiedades/casa-en-venta-col-san-ramon-puebla-xb7995/15.jpg'
    ],
    description: 'Acabados con piedra y cristal templado.',
    features: [
      'Clóset',
      'Cocina integral',
      'Dos plantas',
      'Fraccionamiento privado'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa en Venta Col. San Ramón Puebla',
      paragraphs: [
        'Acabados con piedra y cristal templado.'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Detalles',
          items: [
            'Casa al sur de Puebla',
            'Conjunto de solo 20 casas',
            'Protecciones y mosquiteros en toda la casa',
            'Acceso con portón eléctrico'
          ]
        },
        {
          number: '02',
          title: 'Primer nivel',
          items: [
            'Sala comedor',
            'Baño de visitas',
            'Bodega',
            'Cocina integral',
            'Área de lavado',
            'Patio trasero',
            '1 lugar de estacionamiento'
          ]
        },
        {
          number: '03',
          title: 'Segundo nivel',
          items: [
            'Dos recámaras con clóset',
            'Sala de TV',
            'Baño completo'
          ]
        }
      ]
    }
  },
  {
    id: 65,
    slug: 'casa-en-venta-lomas-de-angelopolis-cascatta-xf8575',
    title: 'Casa en Venta Lomas de Angelópolis Cascatta',
    location: 'Lomas de Angelópolis, San Andrés Cholula, Puebla',
    zone: 'Cascatta',
    price: 8400000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 4,
    bathrooms: 5,
    parking: 2,
    landSize: 0,
    constructionSize: 411,
    image: 'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-xf8575/principal.jpg',
    gallery: [
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-xf8575/principal.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-xf8575/01.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-xf8575/02.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-xf8575/03.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-xf8575/04.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-xf8575/05.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-xf8575/06.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-xf8575/07.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-xf8575/08.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-xf8575/09.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-xf8575/10.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-xf8575/11.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-xf8575/12.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-xf8575/13.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-xf8575/14.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-xf8575/15.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-xf8575/16.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-cascatta-xf8575/17.jpg'
    ],
    description: 'Casa en venta en Lomas de Angelópolis, San Andrés Cholula, con 411 m² de construcción.',
    features: [
      'Garaje',
      'Jardín',
      'Roof garden',
      'Terraza',
      'Cocina integral',
      'Dormitorio principal',
      'Fraccionamiento privado',
      'Recámara en planta baja',
      'Área de juegos infantiles',
      'Salón de usos múltiples'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa en Venta Lomas de Angelópolis Cascatta',
      paragraphs: [
        'Casa en venta en Lomas de Angelópolis, San Andrés Cholula, con 411 m² de construcción.'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Detalles',
          items: [
            'Jardín trasero: 70 m²',
            'Recámaras: 4',
            'Baños completos: 5',
            'Estacionamiento: 2 vehículos grandes',
            'Planta Baja',
            'Primer Nivel',
            'Segundo Nivel / Roof Garden'
          ]
        },
        {
          number: '02',
          title: 'Características',
          items: [
            'Cochera amplia para 2 vehículos grandes',
            'Recámara con baño completo',
            'Jardín ornamental interior',
            'Jardín frontal',
            'Jardín trasero de 70 m²',
            'Pasillo lateral con acceso independiente',
            'Cocina amplia con isla',
            'Encimera de cuarzo',
            'Parrilla, campana y hornos',
            'Alacena independiente',
            'Triturador de alimentos'
          ]
        },
        {
          number: '03',
          title: 'Características',
          items: [
            'Recámara principal con amplio vestidor',
            'Baño con doble lavamanos',
            'Terraza con vista a los volcanes',
            'Recámaras secundarias',
            'Sala de TV',
            'Clóset de blancos'
          ]
        },
        {
          number: '04',
          title: 'Características',
          items: [
            'Roof Garden doble',
            'Uno de los Roof Garden techado',
            'Espacios exteriores ideales para reuniones y descanso'
          ]
        }
      ]
    }
  },
  {
    id: 66,
    slug: 'casa-en-venta-lomas-de-angelopolis-ii-xf8597',
    title: 'Casa en Venta Lomas de Angelópolis II',
    location: 'Lomas de Angelópolis II, San Andrés Cholula, Puebla',
    zone: 'Lomas de Angelópolis',
    price: 7250000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 3,
    bathrooms: 3,
    parking: 3,
    landSize: 208,
    constructionSize: 252,
    image: 'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xf8597/principal.jpg',
    gallery: [
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xf8597/principal.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xf8597/01.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xf8597/02.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xf8597/03.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xf8597/04.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xf8597/05.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xf8597/06.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xf8597/07.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xf8597/08.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xf8597/09.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xf8597/10.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xf8597/11.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xf8597/12.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xf8597/13.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xf8597/14.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xf8597/15.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xf8597/16.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xf8597/17.jpg'
    ],
    description: 'Casa en venta en Lomas de Angelópolis II, San Andrés Cholula, con 252 m² de construcción y terreno de 208 m².',
    features: [
      'Cisterna',
      'Garaje',
      'Cocina integral',
      'Dos plantas',
      'Seguridad 24 horas',
      'Área de juegos infantiles',
      'Terraza',
      'Recámara en planta baja',
      'Salón de usos múltiples'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa en Venta Lomas de Angelópolis II',
      paragraphs: [
        'Casa en venta en Lomas de Angelópolis II, San Andrés Cholula, con 252 m² de construcción y terreno de 208 m².'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Detalles',
          items: [
            'Recámaras: 3',
            'Baños completos: 3',
            'Estacionamiento: 3 vehículos',
            'Niveles: 2',
            'Estatus: Venta sin amueblar',
            'Planta Baja',
            'Planta Alta'
          ]
        },
        {
          number: '02',
          title: 'Características',
          items: [
            'Cochera con capacidad para 3 vehículos',
            'Sala amplia a doble altura con excelente iluminación natural',
            'Cocina abierta e integrada',
            'Barra de servicio',
            'Comedor',
            'Jardín posterior tipo terraza',
            '1 recámara en planta baja',
            '1 baño completo para servicio de la recámara y visitas'
          ]
        },
        {
          number: '03',
          title: 'Características',
          items: [
            'Recámara principal amplia',
            'Vestidor independiente',
            'Baño completo',
            'Recámara secundaria con clóset',
            'Baño completo privado',
            'Terraza social para reuniones o descanso',
            'Cuarto de lavado independiente',
            'Instalaciones para centro de lavado'
          ]
        }
      ]
    }
  },
  {
    id: 67,
    slug: 'casa-en-venta-lomas-de-angelopolis-ii-xf8679',
    title: 'Casa en Venta Lomas de Angelópolis II',
    location: 'Lomas de Angelópolis II, San Andrés Cholula, Puebla',
    zone: 'Lomas de Angelópolis',
    price: 7950000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 4,
    bathrooms: 6,
    parking: 2,
    landSize: 200,
    constructionSize: 352,
    image: 'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xf8679/principal.jpg',
    gallery: [
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xf8679/principal.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xf8679/01.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xf8679/02.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xf8679/03.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xf8679/04.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xf8679/05.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xf8679/06.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xf8679/07.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xf8679/08.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xf8679/09.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xf8679/10.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xf8679/11.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xf8679/12.jpg'
    ],
    description: 'Casa en venta en Lomas de Angelópolis II, San Andrés Cholula, con 352 m² de construcción y terreno de 200 m².',
    features: [
      'Cisterna',
      'Garaje',
      'Muelle de carga',
      'Roof garden',
      'Terraza',
      'Cocina integral',
      'Fraccionamiento privado',
      'Hidroneumático',
      'Salón de usos múltiples'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa en Venta Lomas de Angelópolis II',
      paragraphs: [
        'Casa en venta en Lomas de Angelópolis II, San Andrés Cholula, con 352 m² de construcción y terreno de 200 m².'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Detalles',
          items: [
            'Recámaras: 4',
            'Baños completos: 5',
            'Medios baños: 2',
            'Estacionamiento: 2 autos',
            'Jardín: 30 m²',
            'Planta Baja',
            'Primer Nivel',
            'Segundo Nivel / Roof Garden',
            'Equipamiento y Acabados'
          ]
        },
        {
          number: '02',
          title: 'Características',
          items: [
            'Cochera para 2 autos',
            'Recámara en planta baja de aproximadamente 20 m²',
            'Sala',
            'Comedor',
            'Cocina abierta de 35 m²',
            'Barra desayunadora',
            'Jardín de 30 m²',
            'Acabados en porcelanato español de 60 x 60',
            'Cocina con madera en alto brillo e iluminación LED',
            'Barra e isla de cocina en granito',
            'Puerta principal de herrería con madera, cristal solar y aluminio'
          ]
        },
        {
          number: '03',
          title: 'Características',
          items: [
            'Recámara principal de aproximadamente 50 m²',
            'Recámaras secundarias',
            'Escaleras de madera de pino entintada',
            'Baños con acabados en granito',
            'Lavamanos y bases de baño con acabados de granito'
          ]
        },
        {
          number: '04',
          title: 'Características',
          items: [
            'Family Room de aproximadamente 50 m²',
            'Doble Roof Garden',
            'Primer Roof Garden de aproximadamente 20 m²',
            'Segundo Roof Garden de aproximadamente 70 m²',
            'Cuarto de lavado de aproximadamente 30 m²',
            'Bar'
          ]
        },
        {
          number: '05',
          title: 'Características',
          items: [
            '4 recámaras en total',
            '5 baños completos',
            '2 medios baños',
            'Cisterna de 10,000 litros',
            'Sistema hidroneumático',
            'Gas natural',
            'Fachada moderna de estilo contemporáneo',
            'Frente de 10 m',
            'Fondo de 20 m',
            'Porcelanato español de 60 x 60 en sala, comedor, hall y cocina',
            'Acabados de granito en baños y cocina'
          ]
        }
      ]
    }
  },
  {
    id: 68,
    slug: 'casa-en-venta-haras-del-bosque-puebla-xg9119',
    title: 'Casa en Venta Harás del Bosque Puebla',
    location: 'Álamos Haras, Puebla',
    zone: 'Puebla',
    price: 3700000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 4,
    bathrooms: 4,
    parking: 2,
    landSize: 144,
    constructionSize: 237,
    image: 'images/propiedades/casa-en-venta-haras-del-bosque-puebla-xg9119/principal.jpg',
    gallery: [
      'images/propiedades/casa-en-venta-haras-del-bosque-puebla-xg9119/principal.jpg',
      'images/propiedades/casa-en-venta-haras-del-bosque-puebla-xg9119/01.jpg',
      'images/propiedades/casa-en-venta-haras-del-bosque-puebla-xg9119/02.jpg',
      'images/propiedades/casa-en-venta-haras-del-bosque-puebla-xg9119/03.jpg',
      'images/propiedades/casa-en-venta-haras-del-bosque-puebla-xg9119/04.jpg',
      'images/propiedades/casa-en-venta-haras-del-bosque-puebla-xg9119/05.jpg',
      'images/propiedades/casa-en-venta-haras-del-bosque-puebla-xg9119/06.jpg',
      'images/propiedades/casa-en-venta-haras-del-bosque-puebla-xg9119/07.jpg',
      'images/propiedades/casa-en-venta-haras-del-bosque-puebla-xg9119/08.jpg',
      'images/propiedades/casa-en-venta-haras-del-bosque-puebla-xg9119/09.jpg',
      'images/propiedades/casa-en-venta-haras-del-bosque-puebla-xg9119/10.jpg',
      'images/propiedades/casa-en-venta-haras-del-bosque-puebla-xg9119/11.jpg',
      'images/propiedades/casa-en-venta-haras-del-bosque-puebla-xg9119/12.jpg',
      'images/propiedades/casa-en-venta-haras-del-bosque-puebla-xg9119/13.jpg',
      'images/propiedades/casa-en-venta-haras-del-bosque-puebla-xg9119/14.jpg',
      'images/propiedades/casa-en-venta-haras-del-bosque-puebla-xg9119/15.jpg',
      'images/propiedades/casa-en-venta-haras-del-bosque-puebla-xg9119/16.jpg',
      'images/propiedades/casa-en-venta-haras-del-bosque-puebla-xg9119/17.jpg'
    ],
    description: 'Una propiedad con espacios amplios, excelente distribución y un plus que pocas casas ofrecen: una recámara completa en planta baja.',
    features: [
      'Cocina integral',
      'Fraccionamiento privado',
      'Recámara en planta baja',
      'Seguridad 24 horas'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa en Venta Harás del Bosque Puebla',
      paragraphs: [
        'Una propiedad con espacios amplios, excelente distribución y un plus que pocas casas ofrecen: una recámara completa en planta baja.'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Características',
          items: [
            '4 recámaras',
            '1 recámara en planta baja con baño completo',
            '4 baños completos',
            'Cocina totalmente equipada',
            'Jardín privado',
            'Roof Garden con pérgola'
          ]
        }
      ]
    }
  },
  {
    id: 69,
    slug: 'terreno-comercial-en-renta-diagonal-defensores-puebla-xg9146',
    title: 'Terreno Comercial en Renta Diagonal Defensores Puebla',
    location: 'Maestro Federal, Puebla',
    zone: 'Puebla',
    price: 30000,
    priceLabel: 'Precio desde',
    operation: 'Renta',
    type: 'Terreno',
    bedrooms: 0,
    bathrooms: 0,
    parking: 0,
    landSize: 318,
    constructionSize: 0,
    image: 'images/propiedades/terreno-comercial-en-renta-diagonal-defensores-puebla-xg9146/principal.jpg',
    gallery: [
      'images/propiedades/terreno-comercial-en-renta-diagonal-defensores-puebla-xg9146/principal.jpg',
      'images/propiedades/terreno-comercial-en-renta-diagonal-defensores-puebla-xg9146/01.jpg',
      'images/propiedades/terreno-comercial-en-renta-diagonal-defensores-puebla-xg9146/02.jpg',
      'images/propiedades/terreno-comercial-en-renta-diagonal-defensores-puebla-xg9146/03.jpg',
      'images/propiedades/terreno-comercial-en-renta-diagonal-defensores-puebla-xg9146/04.jpg',
      'images/propiedades/terreno-comercial-en-renta-diagonal-defensores-puebla-xg9146/05.jpg',
      'images/propiedades/terreno-comercial-en-renta-diagonal-defensores-puebla-xg9146/06.jpg'
    ],
    description: 'Excelente oportunidad para marcas que buscan establecerse en una zona con alta exposición comercial y flujo vehicular constante en Puebla.',
    features: [
      'Facilidad para estacionarse'
    ],
    featured: false,
    story: {
      eyebrow: 'El terreno',
      title: 'Terreno Comercial en Renta Diagonal Defensores Puebla',
      paragraphs: [
        'Excelente oportunidad para marcas que buscan establecerse en una zona con alta exposición comercial y flujo vehicular constante en Puebla.',
        'Su ubicación permite una excelente visibilidad para negocios orientados al consumidor y facilita el acceso desde distintos puntos de la zona norte y centro de Puebla.',
        'El terreno cuenta con una configuración que favorece la exposición hacia vialidades de circulación y ofrece potencial para desarrollar un concepto comercial con área de atención y estacionamiento.',
        'Una ubicación estratégica para marcas que buscan presencia, visibilidad y conexión con una zona consolidada de Puebla.'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Detalles',
          items: [
            'BS Inmobiliaria'
          ]
        },
        {
          number: '02',
          title: 'Ideal para',
          items: [
            'Tiendas de conveniencia',
            'Farmacias',
            'Cafeterías',
            'Restaurantes y comida rápida',
            'Pizzerías',
            'Franquicias de servicios',
            'Consultorios',
            'Sucursales comerciales'
          ]
        }
      ]
    }
  },
  {
    id: 70,
    slug: 'departamentos-en-preventa-recta-a-cholula-xh0263',
    title: 'Departamentos en Venta Recta a Cholula',
    location: 'Bello Horizonte, Puebla',
    zone: 'Puebla',
    price: 2065000,
    operation: 'Venta',
    type: 'Departamento',
    bedrooms: 2,
    bathrooms: 2,
    parking: 1,
    landSize: 0,
    constructionSize: 75,
    image: 'images/propiedades/departamentos-en-preventa-recta-a-cholula-xh0263/principal.jpg',
    gallery: [
      'images/propiedades/departamentos-en-preventa-recta-a-cholula-xh0263/principal.jpg',
      'images/propiedades/departamentos-en-preventa-recta-a-cholula-xh0263/01.jpg',
      'images/propiedades/departamentos-en-preventa-recta-a-cholula-xh0263/02.jpg',
      'images/propiedades/departamentos-en-preventa-recta-a-cholula-xh0263/03.jpg',
      'images/propiedades/departamentos-en-preventa-recta-a-cholula-xh0263/04.jpg',
      'images/propiedades/departamentos-en-preventa-recta-a-cholula-xh0263/05.jpg',
      'images/propiedades/departamentos-en-preventa-recta-a-cholula-xh0263/06.jpg',
      'images/propiedades/departamentos-en-preventa-recta-a-cholula-xh0263/07.jpg',
      'images/propiedades/departamentos-en-preventa-recta-a-cholula-xh0263/08.jpg'
    ],
    description: 'Un desarrollo residencial con excelente conectividad hacia Cholula, Periférico y Zavaleta, pensado para quienes buscan comodidad, ubicación y una opción atractiva de inversión.',
    features: [
      'Roof garden',
      'Terraza',
      'Cocina integral',
      'Conexión para lavadora',
      'Fraccionamiento privado',
      'Portero'
    ],
    featured: false,
    story: {
      eyebrow: 'El departamento',
      title: 'Departamentos en Venta Recta a Cholula',
      paragraphs: [
        'Un desarrollo residencial con excelente conectividad hacia Cholula, Periférico y Zavaleta, pensado para quienes buscan comodidad, ubicación y una opción atractiva de inversión.',
        'Ubicación con fácil acceso a Recta a Cholula, Periférico Ecológico, Camino Real a Cholula, Zavaleta, Blvd. Atlixco y Forjadores.',
        'A minutos de UDLAP, Explanada, Club Volkswagen, Cruz del Sur y Cholula.',
        'Ideal para vivir o invertir en una zona con excelente conectividad y crecimiento.'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Detalles',
          items: [
            'Metrajes desde: 75.45 m²'
          ]
        },
        {
          number: '02',
          title: 'Características',
          items: [
            'Departamentos desde 75.45 m²',
            '2 recámaras',
            '2 baños',
            'Sala',
            'Comedor',
            'Cocina integral',
            'Cuarto de servicio',
            '1 cajón de estacionamiento por departamento',
            'Departamentos en planta baja con jardín',
            'Roof Garden equipado',
            'Áreas verdes',
            'Iluminación y ventilación natural',
            'Acabados residenciales',
            'Cocina equipada con cubiertas de granito'
          ]
        }
      ]
    }
  },
  {
    id: 71,
    slug: 'departamento-amueblado-en-renta-col-la-paz-puebla-xh1164',
    title: 'Departamento Amueblado en Renta Col. La Paz, Puebla',
    location: 'La Paz, Puebla',
    zone: 'Puebla',
    price: 16000,
    operation: 'Renta',
    type: 'Departamento',
    bedrooms: 2,
    bathrooms: 2,
    parking: 1,
    landSize: 0,
    constructionSize: 72,
    image: 'images/propiedades/departamento-amueblado-en-renta-col-la-paz-puebla-xh1164/principal.jpg',
    gallery: [
      'images/propiedades/departamento-amueblado-en-renta-col-la-paz-puebla-xh1164/principal.jpg',
      'images/propiedades/departamento-amueblado-en-renta-col-la-paz-puebla-xh1164/01.jpg',
      'images/propiedades/departamento-amueblado-en-renta-col-la-paz-puebla-xh1164/02.jpg',
      'images/propiedades/departamento-amueblado-en-renta-col-la-paz-puebla-xh1164/03.jpg',
      'images/propiedades/departamento-amueblado-en-renta-col-la-paz-puebla-xh1164/04.jpg',
      'images/propiedades/departamento-amueblado-en-renta-col-la-paz-puebla-xh1164/05.jpg',
      'images/propiedades/departamento-amueblado-en-renta-col-la-paz-puebla-xh1164/06.jpg',
      'images/propiedades/departamento-amueblado-en-renta-col-la-paz-puebla-xh1164/07.jpg',
      'images/propiedades/departamento-amueblado-en-renta-col-la-paz-puebla-xh1164/08.jpg',
      'images/propiedades/departamento-amueblado-en-renta-col-la-paz-puebla-xh1164/09.jpg',
      'images/propiedades/departamento-amueblado-en-renta-col-la-paz-puebla-xh1164/10.jpg',
      'images/propiedades/departamento-amueblado-en-renta-col-la-paz-puebla-xh1164/11.jpg',
      'images/propiedades/departamento-amueblado-en-renta-col-la-paz-puebla-xh1164/12.jpg',
      'images/propiedades/departamento-amueblado-en-renta-col-la-paz-puebla-xh1164/13.jpg',
      'images/propiedades/departamento-amueblado-en-renta-col-la-paz-puebla-xh1164/14.jpg',
      'images/propiedades/departamento-amueblado-en-renta-col-la-paz-puebla-xh1164/15.jpg'
    ],
    description: 'Departamento en renta en La Paz, con 72 m² de construcción.',
    features: [
      'Roof garden',
      'Terraza',
      'Fraccionamiento privado'
    ],
    featured: false,
    story: {
      eyebrow: 'El departamento',
      title: 'Departamento Amueblado en Renta Col. La Paz, Puebla',
      paragraphs: [
        'Departamento en renta en La Paz, con 72 m² de construcción.'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Detalles',
          items: [
            'Recámaras: 2',
            'Baños completos: 2',
            'Estacionamiento: 1 cajón descubierto',
            'Nivel: Cuarto nivel',
            'Ubicación: En esquina',
            'Distribución',
            'Equipamiento',
            'Amenidades y Seguridad',
            'Condiciones de Arrendamiento'
          ]
        },
        {
          number: '02',
          title: 'Características',
          items: [
            'Sala con ventanales de piso a techo',
            'Comedor',
            'Cocina equipada',
            'Barra de granito',
            'Estufa',
            'Recámara principal con clóset y baño completo',
            'Recámara secundaria con clóset',
            'Segundo baño completo',
            'Cuarto de lavado',
            '1 cajón de estacionamiento descubierto'
          ]
        },
        {
          number: '03',
          title: 'Características',
          items: [
            'Departamento amueblado',
            'Persianas y blackout',
            'Pisos cerámicos',
            'Iluminación LED',
            'Canceles de cristal',
            'Carpintería de melamina',
            'Calentador de paso'
          ]
        },
        {
          number: '04',
          title: 'Características',
          items: [
            'Roof Garden',
            'Terrazas',
            'Caseta de vigilancia',
            'Cámaras',
            'Accesos controlados',
            'Portón eléctrico',
            'Malla electrificada'
          ]
        },
        {
          number: '05',
          title: 'Características',
          items: [
            'Contrato mínimo de 12 meses',
            '1 mes de depósito',
            '1 mes de renta adelantada',
            'Contratación de póliza jurídica',
            'Firma de pagarés',
            'No se aceptan mascotas'
          ]
        }
      ]
    }
  },
  {
    id: 72,
    slug: 'casa-en-venta-en-esquina-lomas-de-angelopolis-iii-xh8048',
    title: 'Casa en Venta en esquina Lomas de Angelópolis III',
    location: 'Lomas de Angelópolis III, San Andrés Cholula, Puebla',
    zone: 'Lomas de Angelópolis',
    price: 5500000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 4,
    bathrooms: 4,
    parking: 0,
    landSize: 163.4,
    constructionSize: 280,
    image: 'images/propiedades/casa-en-venta-en-esquina-lomas-de-angelopolis-iii-xh8048/principal.jpg',
    gallery: [
      'images/propiedades/casa-en-venta-en-esquina-lomas-de-angelopolis-iii-xh8048/principal.jpg',
      'images/propiedades/casa-en-venta-en-esquina-lomas-de-angelopolis-iii-xh8048/01.jpg',
      'images/propiedades/casa-en-venta-en-esquina-lomas-de-angelopolis-iii-xh8048/02.jpg',
      'images/propiedades/casa-en-venta-en-esquina-lomas-de-angelopolis-iii-xh8048/03.jpg',
      'images/propiedades/casa-en-venta-en-esquina-lomas-de-angelopolis-iii-xh8048/04.jpg',
      'images/propiedades/casa-en-venta-en-esquina-lomas-de-angelopolis-iii-xh8048/05.jpg',
      'images/propiedades/casa-en-venta-en-esquina-lomas-de-angelopolis-iii-xh8048/06.jpg',
      'images/propiedades/casa-en-venta-en-esquina-lomas-de-angelopolis-iii-xh8048/07.jpg',
      'images/propiedades/casa-en-venta-en-esquina-lomas-de-angelopolis-iii-xh8048/08.jpg',
      'images/propiedades/casa-en-venta-en-esquina-lomas-de-angelopolis-iii-xh8048/09.jpg',
      'images/propiedades/casa-en-venta-en-esquina-lomas-de-angelopolis-iii-xh8048/10.jpg',
      'images/propiedades/casa-en-venta-en-esquina-lomas-de-angelopolis-iii-xh8048/11.jpg',
      'images/propiedades/casa-en-venta-en-esquina-lomas-de-angelopolis-iii-xh8048/12.jpg',
      'images/propiedades/casa-en-venta-en-esquina-lomas-de-angelopolis-iii-xh8048/13.jpg',
      'images/propiedades/casa-en-venta-en-esquina-lomas-de-angelopolis-iii-xh8048/14.jpg',
      'images/propiedades/casa-en-venta-en-esquina-lomas-de-angelopolis-iii-xh8048/15.jpg',
      'images/propiedades/casa-en-venta-en-esquina-lomas-de-angelopolis-iii-xh8048/16.jpg',
      'images/propiedades/casa-en-venta-en-esquina-lomas-de-angelopolis-iii-xh8048/17.jpg'
    ],
    description: 'Casa en venta en Lomas de Angelópolis III, San Andrés Cholula, con 280 m² de construcción y terreno de 163.4 m².',
    features: [
      'Estacionamiento de visitas',
      'Cisterna',
      'Estacionamiento techado',
      'Garaje',
      'Jardín',
      'Roof garden',
      'Terraza',
      'Cocina integral',
      'Fraccionamiento privado',
      'Hidroneumático',
      'Recámara en planta baja',
      'Seguridad 24 horas',
      'Área de juegos infantiles',
      'Salón de usos múltiples'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa en Venta en esquina Lomas de Angelópolis III',
      paragraphs: [
        'Casa en venta en Lomas de Angelópolis III, San Andrés Cholula, con 280 m² de construcción y terreno de 163.4 m².'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Planta Baja',
          items: [
            'Cochera para 2 autos',
            'Recámara en planta baja',
            'Baño completo',
            'Sala',
            'Comedor',
            'Cocina semi abierta'
          ]
        },
        {
          number: '02',
          title: 'Planta Alta',
          items: [
            'Recámara principal con vestidor y baño completo',
            '2 recámaras secundarias con baño privado',
            'Área familiar / Sala de TV'
          ]
        },
        {
          number: '03',
          title: 'Planta Roof',
          items: [
            'Doble Roof Garden',
            'Área de lavado y tendido',
            'Bodega / Clóset de blancos'
          ]
        }
      ]
    }
  },
  {
    id: 73,
    slug: 'terreno-en-venta-cuautlancingo-xh9344',
    title: 'Terreno en Venta Cuautlancingo',
    location: 'Cuautlancingo, Cuautlancingo, Puebla',
    zone: 'Cuautlancingo',
    price: 779000,
    operation: 'Venta',
    type: 'Terreno',
    bedrooms: 0,
    bathrooms: 0,
    parking: 0,
    landSize: 205,
    constructionSize: 0,
    image: 'images/propiedades/terreno-en-venta-cuautlancingo-xh9344/principal.jpg',
    gallery: [
      'images/propiedades/terreno-en-venta-cuautlancingo-xh9344/principal.jpg',
      'images/propiedades/terreno-en-venta-cuautlancingo-xh9344/01.jpg',
      'images/propiedades/terreno-en-venta-cuautlancingo-xh9344/02.jpg'
    ],
    description: 'Excelente oportunidad para adquirir un terreno a pie de calle, con acceso directo y sin estar dentro de fraccionamiento.',
    features: [

    ],
    featured: false,
    story: {
      eyebrow: 'El terreno',
      title: 'Terreno en Venta Cuautlancingo',
      paragraphs: [
        'Excelente oportunidad para adquirir un terreno a pie de calle, con acceso directo y sin estar dentro de fraccionamiento.',
        'Una opción atractiva para quienes buscan terreno en Cuautlancingo con acceso independiente y sin las restricciones propias de un fraccionamiento.',
        'Contáctanos para más información y agenda tu visita.'
      ]
    }
  },
  {
    id: 74,
    slug: 'casa-en-venta-al-sur-ciudad-puebla-16-de-sept-xh9531',
    title: 'Casa en Venta al Sur Ciudad Puebla 16 de Sept',
    location: 'Héroes de Puebla, Puebla',
    zone: 'Puebla',
    price: 2089000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 3,
    bathrooms: 3,
    parking: 2,
    landSize: 78,
    constructionSize: 92,
    image: 'images/propiedades/casa-en-venta-al-sur-ciudad-puebla-16-de-sept-xh9531/principal.jpg',
    gallery: [
      'images/propiedades/casa-en-venta-al-sur-ciudad-puebla-16-de-sept-xh9531/principal.jpg',
      'images/propiedades/casa-en-venta-al-sur-ciudad-puebla-16-de-sept-xh9531/01.jpg',
      'images/propiedades/casa-en-venta-al-sur-ciudad-puebla-16-de-sept-xh9531/02.jpg',
      'images/propiedades/casa-en-venta-al-sur-ciudad-puebla-16-de-sept-xh9531/03.jpg',
      'images/propiedades/casa-en-venta-al-sur-ciudad-puebla-16-de-sept-xh9531/04.jpg',
      'images/propiedades/casa-en-venta-al-sur-ciudad-puebla-16-de-sept-xh9531/05.jpg',
      'images/propiedades/casa-en-venta-al-sur-ciudad-puebla-16-de-sept-xh9531/06.jpg',
      'images/propiedades/casa-en-venta-al-sur-ciudad-puebla-16-de-sept-xh9531/07.jpg',
      'images/propiedades/casa-en-venta-al-sur-ciudad-puebla-16-de-sept-xh9531/08.jpg'
    ],
    description: 'Casa en venta en Héroes de Puebla, con 92 m² de construcción y terreno de 78 m².',
    features: [

    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa en Venta al Sur Ciudad Puebla 16 de Sept',
      paragraphs: [
        'Casa en venta en Héroes de Puebla, con 92 m² de construcción y terreno de 78 m².'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Detalles',
          items: [
            'Planta Baja',
            'Primer Nivel'
          ]
        },
        {
          number: '02',
          title: 'Características',
          items: [
            'Cochera para 2 autos',
            'Sala',
            'Comedor',
            'Estudio con opción a recámara',
            'Baño completo',
            'Área de lavado'
          ]
        },
        {
          number: '03',
          title: 'Características',
          items: [
            'Recámara principal con balcón y baño completo',
            'Recámara secundaria con clóset y baño completo'
          ]
        }
      ]
    }
  },
  {
    id: 75,
    slug: 'casa-en-venta-lomas-de-angelopolis-iii-xi2415',
    title: 'Casa en Venta Lomas de Angelópolis III',
    location: 'Lomas de Angelópolis III, San Andrés Cholula, Puebla',
    zone: 'Lomas de Angelópolis',
    price: 4850000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 3,
    bathrooms: 5,
    parking: 2,
    landSize: 170,
    constructionSize: 280,
    image: 'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xi2415/principal.jpg',
    gallery: [
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xi2415/principal.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xi2415/01.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xi2415/02.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xi2415/03.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xi2415/04.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xi2415/05.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xi2415/06.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xi2415/07.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xi2415/08.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xi2415/09.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xi2415/10.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xi2415/11.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xi2415/12.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xi2415/13.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xi2415/14.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xi2415/15.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xi2415/16.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xi2415/17.jpg'
    ],
    description: 'Casa en venta en Lomas de Angelópolis III, San Andrés Cholula, con 280 m² de construcción y terreno de 170 m².',
    features: [
      'Estacionamiento de visitas',
      'Balcón',
      'Cisterna',
      'Garaje',
      'Jardín',
      'Roof garden',
      'Terraza',
      'Clóset',
      'Cocina',
      'Cocina integral',
      'Fraccionamiento privado',
      'Seguridad 24 horas',
      'Área de juegos infantiles',
      'Salón de usos múltiples'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa en Venta Lomas de Angelópolis III',
      paragraphs: [
        'Casa en venta en Lomas de Angelópolis III, San Andrés Cholula, con 280 m² de construcción y terreno de 170 m².'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Planta Baja',
          items: [
            'Cochera techada para 2 autos',
            'Sala',
            'Comedor',
            'Cocina abierta con isla y barra de granito',
            'Baño completo',
            'Bodega',
            'Jardín',
            'Área de lavado'
          ]
        },
        {
          number: '02',
          title: 'Primer Nivel',
          items: [
            'Recámara principal con vestidor, baño completo privado y balcón',
            '2 recámaras secundarias con clóset y baño completo cada una',
            'Sala de TV'
          ]
        },
        {
          number: '03',
          title: 'Roof Garden',
          items: [
            'Family Room',
            'Baño completo',
            'Terraza con asador y vista a volcanes'
          ]
        }
      ]
    }
  },
  {
    id: 76,
    slug: 'casa-en-venta-en-esquina-lomas-de-angelopolis-iii-xi4073',
    title: 'Casa en Venta en esquina Lomas de Angelópolis III',
    location: 'Lomas de Angelópolis, Ocoyucan, Puebla',
    zone: 'Lomas de Angelópolis',
    price: 6850000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 4,
    bathrooms: 5,
    parking: 2,
    landSize: 204,
    constructionSize: 332,
    image: 'images/propiedades/casa-en-venta-en-esquina-lomas-de-angelopolis-iii-xi4073/principal.jpg',
    gallery: [
      'images/propiedades/casa-en-venta-en-esquina-lomas-de-angelopolis-iii-xi4073/principal.jpg',
      'images/propiedades/casa-en-venta-en-esquina-lomas-de-angelopolis-iii-xi4073/01.jpg',
      'images/propiedades/casa-en-venta-en-esquina-lomas-de-angelopolis-iii-xi4073/02.jpg',
      'images/propiedades/casa-en-venta-en-esquina-lomas-de-angelopolis-iii-xi4073/03.jpg',
      'images/propiedades/casa-en-venta-en-esquina-lomas-de-angelopolis-iii-xi4073/04.jpg',
      'images/propiedades/casa-en-venta-en-esquina-lomas-de-angelopolis-iii-xi4073/05.jpg',
      'images/propiedades/casa-en-venta-en-esquina-lomas-de-angelopolis-iii-xi4073/06.jpg',
      'images/propiedades/casa-en-venta-en-esquina-lomas-de-angelopolis-iii-xi4073/07.jpg',
      'images/propiedades/casa-en-venta-en-esquina-lomas-de-angelopolis-iii-xi4073/08.jpg',
      'images/propiedades/casa-en-venta-en-esquina-lomas-de-angelopolis-iii-xi4073/09.jpg',
      'images/propiedades/casa-en-venta-en-esquina-lomas-de-angelopolis-iii-xi4073/10.jpg'
    ],
    description: 'Casa en venta en Lomas de Angelópolis, Ocoyucan, con 332 m² de construcción y terreno de 204 m².',
    features: [
      'Estacionamiento de visitas',
      'Estacionamiento techado',
      'Facilidad para estacionarse',
      'Garaje',
      'Jardín',
      'Roof garden',
      'Terraza',
      'Cocina equipada',
      'Cocina integral',
      'Dormitorio principal',
      'Estudio',
      'Fraccionamiento privado',
      'Recámara en planta baja',
      'Seguridad 24 horas',
      'Área de juegos infantiles',
      'Salón de usos múltiples'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa en Venta en esquina Lomas de Angelópolis III',
      paragraphs: [
        'Casa en venta en Lomas de Angelópolis, Ocoyucan, con 332 m² de construcción y terreno de 204 m².'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Planta Baja',
          items: [
            'Cochera para 2 autos',
            'Sala',
            'Comedor',
            'Estudio, opción a 4ta recámara',
            'Baño completo',
            'Cocina abierta con barra de granito',
            'Despensa',
            'Jardín'
          ]
        },
        {
          number: '02',
          title: 'Primer Nivel',
          items: [
            'Recámara principal con vestidor y balcón',
            '2 recámaras secundarias'
          ]
        },
        {
          number: '03',
          title: 'Roof Garden',
          items: [
            'Sala de TV',
            'Área de lavado y tendido',
            'Cuarto de servicio con baño completo',
            'Terraza con barra'
          ]
        }
      ]
    }
  },
  {
    id: 77,
    slug: 'casa-en-venta-lomas-de-angelopolis-ii-xj0835',
    title: 'Casa en Venta Lomas de Angelópolis II',
    location: 'Lomas de Angelópolis II, San Andrés Cholula, Puebla',
    zone: 'Lomas de Angelópolis',
    price: 4590000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 4,
    bathrooms: 3,
    parking: 2,
    landSize: 169,
    constructionSize: 223,
    image: 'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xj0835/principal.jpg',
    gallery: [
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xj0835/principal.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xj0835/01.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xj0835/02.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xj0835/03.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xj0835/04.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xj0835/05.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xj0835/06.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xj0835/07.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xj0835/08.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xj0835/09.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xj0835/10.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xj0835/11.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xj0835/12.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xj0835/13.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xj0835/14.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xj0835/15.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xj0835/16.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-ii-xj0835/17.jpg'
    ],
    description: 'Lomas de Angelópolis II, San Andrés Cholula, Puebla',
    features: [
      'Estacionamiento de visitas',
      'Garaje',
      'Patio',
      'Cocina equipada',
      'Cocina integral',
      'Conexión para lavadora',
      'Dormitorio principal',
      'Fraccionamiento privado',
      'Hidroneumático',
      'Recámara en planta baja',
      'Seguridad 24 horas',
      'Área de juegos infantiles',
      'Salón de usos múltiples'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa en Venta Lomas de Angelópolis II',
      paragraphs: [
        'Lomas de Angelópolis II, San Andrés Cholula, Puebla',
        'Excelente oportunidad en Lomas de Angelópolis II, a aproximadamente 2 minutos de Sonata.'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Planta baja',
          items: [
            'Cochera para 2 autos',
            'Jardin delantero',
            'Recámara en planta baja o estudio',
            'Pequeña estancia',
            'Sala',
            'Comedor',
            'Baño completo',
            'Cocina amplia con barra de granito',
            'Área de servicio amplia con baño completo',
            'Patio con acabado de piedra'
          ]
        },
        {
          number: '02',
          title: 'Primer nivel',
          items: [
            'Sala de TV amplia',
            'Recámara principal con espacio para cama King Size, área de clóset y baño completo',
            '2 recámaras secundarias amplias con clóset',
            'Baño compartido para recámaras secundarias'
          ]
        },
        {
          number: '03',
          title: 'Amenidades',
          items: [
            'Casa club',
            'Cancha de voleibol',
            'Cancha de fútbol',
            'Gimnasio equipado',
            'Palapa con área de asador',
            'Salón de fiestas / usos múltiples',
            'Áreas verdes',
            'Área para mascotas',
            'Circuito cerrado'
          ],
          amenities: true
        }
      ]
    }
  },
  {
    id: 78,
    slug: 'casa-en-venta-lomas-de-angelopolis-iii-xk1709',
    title: 'Casa en Venta, Lomas de Angelópolis III',
    location: 'Lomas de Angelópolis, Ocoyucan, Puebla',
    zone: 'Lomas de Angelópolis',
    price: 5200000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 4,
    bathrooms: 4.5,
    parking: 0,
    landSize: 150,
    constructionSize: 283,
    image: 'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xk1709/principal.jpg',
    gallery: [
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xk1709/principal.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xk1709/01.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xk1709/02.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xk1709/03.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xk1709/04.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xk1709/05.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xk1709/06.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xk1709/07.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xk1709/08.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xk1709/09.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xk1709/10.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xk1709/11.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xk1709/12.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xk1709/13.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xk1709/14.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xk1709/15.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xk1709/16.jpg'
    ],
    description: 'Casa en venta en Lomas de Angelópolis, Ocoyucan, con 283 m² de construcción y terreno de 150 m².',
    features: [
      'Estacionamiento de visitas',
      'Estacionamiento techado',
      'Roof garden',
      'Terraza',
      'Cocina integral',
      'Dormitorio principal',
      'Fraccionamiento privado',
      'Hidroneumático',
      'Seguridad 24 horas',
      'Alberca',
      'Área de juegos infantiles',
      'Gimnasio',
      'Salón de usos múltiples'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa en Venta, Lomas de Angelópolis III',
      paragraphs: [
        'Casa en venta en Lomas de Angelópolis, Ocoyucan, con 283 m² de construcción y terreno de 150 m².'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Planta baja',
          items: [
            'Cochera para 2 autos',
            'Entrada con jardín interior',
            'Baño de visitas',
            'Sala',
            'Comedor',
            'Cocina abierta con barra de granito y torre de hornos',
            'Bodega',
            'Jardín posterior'
          ]
        },
        {
          number: '02',
          title: 'Primer nivel',
          items: [
            'Recámara principal con vestidor y baño completo',
            '2 recámaras secundarias, cada una con clóset y baño completo'
          ]
        },
        {
          number: '03',
          title: 'Roof garden',
          items: [
            '4ta recámara con baño completo',
            'Área de lavado',
            'Patio de tendido',
            'Roof Garden con vista a los volcanes'
          ]
        }
      ]
    }
  },
  {
    id: 79,
    slug: 'casas-en-venta-momoxpan-cholula-xk9119',
    title: 'Casas en Venta Momoxpan, Cholula',
    location: 'Ampliación Momoxpan, San Pedro Cholula, Puebla',
    zone: 'Cholula',
    price: 4150000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 3,
    bathrooms: 4.5,
    parking: 2,
    landSize: 100,
    constructionSize: 203,
    image: 'images/propiedades/casas-en-venta-momoxpan-cholula-xk9119/principal.jpg',
    gallery: [
      'images/propiedades/casas-en-venta-momoxpan-cholula-xk9119/principal.jpg',
      'images/propiedades/casas-en-venta-momoxpan-cholula-xk9119/01.jpg',
      'images/propiedades/casas-en-venta-momoxpan-cholula-xk9119/02.jpg',
      'images/propiedades/casas-en-venta-momoxpan-cholula-xk9119/03.jpg',
      'images/propiedades/casas-en-venta-momoxpan-cholula-xk9119/04.jpg',
      'images/propiedades/casas-en-venta-momoxpan-cholula-xk9119/05.jpg',
      'images/propiedades/casas-en-venta-momoxpan-cholula-xk9119/06.jpg',
      'images/propiedades/casas-en-venta-momoxpan-cholula-xk9119/07.jpg',
      'images/propiedades/casas-en-venta-momoxpan-cholula-xk9119/08.jpg',
      'images/propiedades/casas-en-venta-momoxpan-cholula-xk9119/09.jpg',
      'images/propiedades/casas-en-venta-momoxpan-cholula-xk9119/10.jpg',
      'images/propiedades/casas-en-venta-momoxpan-cholula-xk9119/11.jpg',
      'images/propiedades/casas-en-venta-momoxpan-cholula-xk9119/12.jpg',
      'images/propiedades/casas-en-venta-momoxpan-cholula-xk9119/13.jpg'
    ],
    description: 'Casa en venta en Ampliación Momoxpan, San Pedro Cholula, con 203 m² de construcción y terreno de 100 m².',
    features: [
      'Cisterna',
      'Garaje',
      'Jardín',
      'Roof garden',
      'Terraza',
      'Cocina equipada',
      'Cocina integral',
      'Dormitorio principal',
      'Fraccionamiento privado',
      'Seguridad 24 horas'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casas en Venta Momoxpan, Cholula',
      paragraphs: [
        'Casa en venta en Ampliación Momoxpan, San Pedro Cholula, con 203 m² de construcción y terreno de 100 m².'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Planta Baja',
          items: [
            'Cochera para 2 autos',
            'Sala',
            'Comedor',
            'Cocina',
            'Medio baño de visitas',
            'Jardín'
          ]
        },
        {
          number: '02',
          title: 'Primer Nivel',
          items: [
            'Recámara principal con vestidor y baño completo privado',
            '2 recámaras secundarias con baño completo cada una, una con vestidor y otra con clóset'
          ]
        },
        {
          number: '03',
          title: 'Segundo Nivel',
          items: [
            'Family Room',
            'Baño completo',
            'Roof Garden',
            'Área de lavado'
          ]
        }
      ]
    }
  },
  {
    id: 80,
    slug: 'casa-en-venta-momoxpan-puebla-xk9476',
    title: 'Casa en Venta Momoxpan, Puebla',
    location: 'Ampliación Momoxpan, San Pedro Cholula, Puebla',
    zone: 'Cholula',
    price: 4450000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 3,
    bathrooms: 3.5,
    parking: 2,
    landSize: 99,
    constructionSize: 224.5,
    image: 'images/propiedades/casa-en-venta-momoxpan-puebla-xk9476/principal.jpg',
    gallery: [
      'images/propiedades/casa-en-venta-momoxpan-puebla-xk9476/principal.jpg',
      'images/propiedades/casa-en-venta-momoxpan-puebla-xk9476/01.jpg',
      'images/propiedades/casa-en-venta-momoxpan-puebla-xk9476/02.jpg',
      'images/propiedades/casa-en-venta-momoxpan-puebla-xk9476/03.jpg',
      'images/propiedades/casa-en-venta-momoxpan-puebla-xk9476/04.jpg',
      'images/propiedades/casa-en-venta-momoxpan-puebla-xk9476/05.jpg',
      'images/propiedades/casa-en-venta-momoxpan-puebla-xk9476/06.jpg',
      'images/propiedades/casa-en-venta-momoxpan-puebla-xk9476/07.jpg',
      'images/propiedades/casa-en-venta-momoxpan-puebla-xk9476/08.jpg',
      'images/propiedades/casa-en-venta-momoxpan-puebla-xk9476/09.jpg',
      'images/propiedades/casa-en-venta-momoxpan-puebla-xk9476/10.jpg',
      'images/propiedades/casa-en-venta-momoxpan-puebla-xk9476/11.jpg',
      'images/propiedades/casa-en-venta-momoxpan-puebla-xk9476/12.jpg',
      'images/propiedades/casa-en-venta-momoxpan-puebla-xk9476/13.jpg',
      'images/propiedades/casa-en-venta-momoxpan-puebla-xk9476/14.jpg',
      'images/propiedades/casa-en-venta-momoxpan-puebla-xk9476/15.jpg',
      'images/propiedades/casa-en-venta-momoxpan-puebla-xk9476/16.jpg'
    ],
    description: 'Casa en venta en Ampliación Momoxpan, San Pedro Cholula, con 224.5 m² de construcción y terreno de 99 m².',
    features: [
      'Estacionamiento techado',
      'Garaje',
      'Jardín',
      'Roof garden',
      'Terraza',
      'Cocina integral',
      'Fraccionamiento privado'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa en Venta Momoxpan, Puebla',
      paragraphs: [
        'Casa en venta en Ampliación Momoxpan, San Pedro Cholula, con 224.5 m² de construcción y terreno de 99 m².'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Planta baja',
          items: [
            'Cochera para 2 autos',
            'Sala',
            'Comedor',
            'Cocina',
            'Medio baño de visitas',
            'Jardín interior',
            'Bodega debajo de la escalera'
          ]
        },
        {
          number: '02',
          title: 'Primer nivel',
          items: [
            'Recámara principal con vestidor y baño completo privado',
            '2 recámaras secundarias con baño completo cada una, vestidor y clóset'
          ]
        },
        {
          number: '03',
          title: 'Segundo nivel',
          items: [
            'Family Zoom',
            'Roof Garden',
            'Cuarto de servicio con baño completo',
            'Cuarto de lavado'
          ]
        }
      ]
    }
  },
  {
    id: 81,
    slug: 'casa-en-renta-lomas-de-angelopolis-parque-tlaxcala-xn5447',
    title: 'Casa en Renta Lomas de Angelópolis Parque Tlaxcala',
    location: 'Lomas de Angelópolis III, San Andrés Cholula, Puebla',
    zone: 'Lomas de Angelópolis',
    price: 33000,
    operation: 'Renta',
    type: 'Casa',
    bedrooms: 3,
    bathrooms: 4.5,
    parking: 2,
    landSize: 176,
    constructionSize: 308,
    image: 'images/propiedades/casa-en-renta-lomas-de-angelopolis-parque-tlaxcala-xn5447/principal.jpg',
    gallery: [
      'images/propiedades/casa-en-renta-lomas-de-angelopolis-parque-tlaxcala-xn5447/principal.jpg',
      'images/propiedades/casa-en-renta-lomas-de-angelopolis-parque-tlaxcala-xn5447/01.jpg',
      'images/propiedades/casa-en-renta-lomas-de-angelopolis-parque-tlaxcala-xn5447/02.jpg',
      'images/propiedades/casa-en-renta-lomas-de-angelopolis-parque-tlaxcala-xn5447/03.jpg',
      'images/propiedades/casa-en-renta-lomas-de-angelopolis-parque-tlaxcala-xn5447/04.jpg',
      'images/propiedades/casa-en-renta-lomas-de-angelopolis-parque-tlaxcala-xn5447/05.jpg',
      'images/propiedades/casa-en-renta-lomas-de-angelopolis-parque-tlaxcala-xn5447/06.jpg',
      'images/propiedades/casa-en-renta-lomas-de-angelopolis-parque-tlaxcala-xn5447/07.jpg',
      'images/propiedades/casa-en-renta-lomas-de-angelopolis-parque-tlaxcala-xn5447/08.jpg',
      'images/propiedades/casa-en-renta-lomas-de-angelopolis-parque-tlaxcala-xn5447/09.jpg',
      'images/propiedades/casa-en-renta-lomas-de-angelopolis-parque-tlaxcala-xn5447/10.jpg',
      'images/propiedades/casa-en-renta-lomas-de-angelopolis-parque-tlaxcala-xn5447/11.jpg',
      'images/propiedades/casa-en-renta-lomas-de-angelopolis-parque-tlaxcala-xn5447/12.jpg',
      'images/propiedades/casa-en-renta-lomas-de-angelopolis-parque-tlaxcala-xn5447/13.jpg',
      'images/propiedades/casa-en-renta-lomas-de-angelopolis-parque-tlaxcala-xn5447/14.jpg',
      'images/propiedades/casa-en-renta-lomas-de-angelopolis-parque-tlaxcala-xn5447/15.jpg',
      'images/propiedades/casa-en-renta-lomas-de-angelopolis-parque-tlaxcala-xn5447/16.jpg',
      'images/propiedades/casa-en-renta-lomas-de-angelopolis-parque-tlaxcala-xn5447/17.jpg'
    ],
    description: 'Casa en renta en Lomas de Angelópolis III, San Andrés Cholula, con 308 m² de construcción y terreno de 176 m².',
    features: [
      'Estacionamiento de visitas',
      'Balcón',
      'Estacionamiento techado',
      'Garaje',
      'Jardín',
      'Roof garden',
      'Terraza',
      'Bodega',
      'Clóset',
      'Cocina',
      'Cocina integral',
      'Cuarto de servicio',
      'Dormitorio principal',
      'Fraccionamiento privado',
      'Hidroneumático',
      'Seguridad 24 horas',
      'Área de juegos infantiles',
      'Fogatero',
      'Gimnasio',
      'Salón de usos múltiples'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa en Renta Lomas de Angelópolis Parque Tlaxcala',
      paragraphs: [
        'Casa en renta en Lomas de Angelópolis III, San Andrés Cholula, con 308 m² de construcción y terreno de 176 m².'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Detalles',
          items: [
            'Lomas de Angelópolis III',
            'Planta baja',
            '1er nivel',
            '2do nivel'
          ]
        },
        {
          number: '02',
          title: 'Características',
          items: [
            'Sala comedor',
            'Cocina integral semi-cerrada',
            'Medio baño visitas',
            '2 lugares de estacionamiento',
            'Jardín',
            'Área de lavado',
            'Cuarto de servicio con baño'
          ]
        },
        {
          number: '03',
          title: 'Características',
          items: [
            'Recámara principal con vestidor, baño completo y balcón',
            '2 Recámara secundaria con clóset, baño completo y balcón con bonita vista'
          ]
        },
        {
          number: '04',
          title: 'Características',
          items: [
            'Sala de TV',
            'Medio baño',
            'Roof garden'
          ]
        }
      ]
    }
  },
  {
    id: 82,
    slug: 'casa-en-venta-lomas-de-angelopolis-iii-xn5501',
    title: 'Casa en Venta Lomas de Angelópolis III',
    location: 'Lomas de Angelópolis, Ocoyucan, Puebla',
    zone: 'Lomas de Angelópolis',
    price: 5400000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 3,
    bathrooms: 5,
    parking: 2,
    landSize: 145,
    constructionSize: 275,
    image: 'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xn5501/principal.jpg',
    gallery: [
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xn5501/principal.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xn5501/01.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xn5501/02.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xn5501/03.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xn5501/04.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xn5501/05.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xn5501/06.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xn5501/07.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xn5501/08.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xn5501/09.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xn5501/10.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xn5501/11.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xn5501/12.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xn5501/13.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xn5501/14.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xn5501/15.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xn5501/16.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xn5501/17.jpg'
    ],
    description: 'Casa en venta en Lomas de Angelópolis, Ocoyucan, con 275 m² de construcción y terreno de 145 m².',
    features: [
      'Estacionamiento de visitas',
      'Balcón',
      'Estacionamiento techado',
      'Garaje',
      'Jardín',
      'Roof garden',
      'Terraza',
      'Cocina integral',
      'Cuarto de servicio',
      'Dormitorio principal',
      'Estudio',
      'Fraccionamiento privado',
      'Seguridad 24 horas',
      'Área de juegos infantiles',
      'Salón de usos múltiples'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa en Venta Lomas de Angelópolis III',
      paragraphs: [
        'Casa en venta en Lomas de Angelópolis, Ocoyucan, con 275 m² de construcción y terreno de 145 m².'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Planta Baja',
          items: [
            'Cochera para 2 autos',
            'Sala',
            'Comedor',
            'Estudio',
            'Baño completo',
            'Cocina abierta con barra de granito',
            'Despensa',
            'Jardín'
          ]
        },
        {
          number: '02',
          title: 'Primer Nivel',
          items: [
            'Recámara principal con vestidor y balcón',
            '2 recámaras secundarias con clóset y baño completo cada una'
          ]
        },
        {
          number: '03',
          title: 'Roof Garden',
          items: [
            'Sala de TV',
            'Área de lavado y tendido',
            'Cuarto de servicio con baño completo',
            'Terraza con barra',
            'Baño completo'
          ]
        }
      ]
    }
  },
  {
    id: 83,
    slug: 'casa-en-venta-fraccionamiento-arboreto-cholula-xo0077',
    title: 'Casa en Venta Fraccionamiento Arboreto Cholula',
    location: 'Barrio de Jesús Tlatempa, San Pedro Cholula, Puebla',
    zone: 'Cholula',
    price: 5800000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 3,
    bathrooms: 3.5,
    parking: 2,
    landSize: 121,
    constructionSize: 278,
    image: 'images/propiedades/casa-en-venta-fraccionamiento-arboreto-cholula-xo0077/principal.jpg',
    gallery: [
      'images/propiedades/casa-en-venta-fraccionamiento-arboreto-cholula-xo0077/principal.jpg',
      'images/propiedades/casa-en-venta-fraccionamiento-arboreto-cholula-xo0077/01.jpg',
      'images/propiedades/casa-en-venta-fraccionamiento-arboreto-cholula-xo0077/02.jpg',
      'images/propiedades/casa-en-venta-fraccionamiento-arboreto-cholula-xo0077/03.jpg',
      'images/propiedades/casa-en-venta-fraccionamiento-arboreto-cholula-xo0077/04.jpg',
      'images/propiedades/casa-en-venta-fraccionamiento-arboreto-cholula-xo0077/05.jpg',
      'images/propiedades/casa-en-venta-fraccionamiento-arboreto-cholula-xo0077/06.jpg',
      'images/propiedades/casa-en-venta-fraccionamiento-arboreto-cholula-xo0077/07.jpg',
      'images/propiedades/casa-en-venta-fraccionamiento-arboreto-cholula-xo0077/08.jpg',
      'images/propiedades/casa-en-venta-fraccionamiento-arboreto-cholula-xo0077/09.jpg',
      'images/propiedades/casa-en-venta-fraccionamiento-arboreto-cholula-xo0077/10.jpg',
      'images/propiedades/casa-en-venta-fraccionamiento-arboreto-cholula-xo0077/11.jpg',
      'images/propiedades/casa-en-venta-fraccionamiento-arboreto-cholula-xo0077/12.jpg',
      'images/propiedades/casa-en-venta-fraccionamiento-arboreto-cholula-xo0077/13.jpg',
      'images/propiedades/casa-en-venta-fraccionamiento-arboreto-cholula-xo0077/14.jpg',
      'images/propiedades/casa-en-venta-fraccionamiento-arboreto-cholula-xo0077/15.jpg',
      'images/propiedades/casa-en-venta-fraccionamiento-arboreto-cholula-xo0077/16.jpg',
      'images/propiedades/casa-en-venta-fraccionamiento-arboreto-cholula-xo0077/17.jpg'
    ],
    description: 'Zona poniente de Puebla, cerca de Cholula y la UDLAP',
    features: [
      'Estacionamiento de visitas',
      'Cisterna',
      'Estacionamiento techado',
      'Jardín',
      'Roof garden',
      'Terraza',
      'Clóset',
      'Cocina integral',
      'Fraccionamiento privado',
      'Seguridad 24 horas',
      'Área de juegos infantiles',
      'Cancha de tenis'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa en Venta Fraccionamiento Arboreto Cholula',
      paragraphs: [
        'Zona poniente de Puebla, cerca de Cholula y la UDLAP'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Planta baja',
          items: [
            'Cochera techada para 2 autos',
            'Sala',
            'Comedor con excelente iluminación natural',
            'Cocina integral equipada con barra de granito',
            'Alacena',
            'Medio baño de visitas',
            'Jardín privado'
          ]
        },
        {
          number: '02',
          title: 'Primer nivel',
          items: [
            'Recámara principal con vestidor y baño completo privado',
            '2 recámaras secundarias con clóset',
            '2 baños completos'
          ]
        },
        {
          number: '03',
          title: 'Segundo nivel',
          items: [
            'Sala de TV',
            '2 terrazas con vista panorámica',
            'Área de lavado',
            'Bodega'
          ]
        },
        {
          number: '04',
          title: 'Amenidades de fraccionamiento',
          items: [
            'Áreas verdes arboladas',
            'Jardín con juegos infantiles',
            'Terraza para eventos',
            'Fraccionamiento con vigilancia las 24 horas y áreas verdes'
          ],
          amenities: true
        }
      ]
    }
  },
  {
    id: 84,
    slug: 'casa-en-venta-lomas-de-angelopolis-iii-xp3123',
    title: 'Casa en Venta Lomas de Angelópolis III',
    location: 'Lomas de Angelópolis, Ocoyucan, Puebla',
    zone: 'Lomas de Angelópolis',
    price: 4750000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 3,
    bathrooms: 4.5,
    parking: 0,
    landSize: 129,
    constructionSize: 239,
    image: 'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xp3123/principal.jpg',
    gallery: [
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xp3123/principal.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xp3123/01.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xp3123/02.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xp3123/03.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xp3123/04.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xp3123/05.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xp3123/06.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xp3123/07.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xp3123/08.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xp3123/09.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xp3123/10.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xp3123/11.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xp3123/12.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xp3123/13.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xp3123/14.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xp3123/15.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xp3123/16.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xp3123/17.jpg'
    ],
    description: 'Casa en venta en Lomas de Angelópolis, Ocoyucan, con 239 m² de construcción y terreno de 129 m².',
    features: [
      'Estacionamiento de visitas',
      'Estacionamiento techado',
      'Garaje',
      'Jardín',
      'Roof garden',
      'Terraza',
      'Bodega',
      'Clóset',
      'Cocina integral',
      'Dormitorio principal',
      'Fraccionamiento privado',
      'Hidroneumático',
      'Alberca',
      'Área de juegos infantiles',
      'Fogatero',
      'Gimnasio',
      'Salón de usos múltiples'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa en Venta Lomas de Angelópolis III',
      paragraphs: [
        'Casa en venta en Lomas de Angelópolis, Ocoyucan, con 239 m² de construcción y terreno de 129 m².'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Planta baja',
          items: [
            'Cochera techada para 2 autos',
            'Sala',
            'Comedor con excelente iluminación natural',
            'Cocina integral de concepto abierto',
            'Medio baño de visitas',
            'Jardín privado'
          ]
        },
        {
          number: '02',
          title: 'Primer nivel',
          items: [
            'Recámara principal con walk-in clóset, área de vestidor, baño completo, lavabos independientes, WC independiente y doble regadera',
            '2 recámaras secundarias con baño completo cada una'
          ]
        },
        {
          number: '03',
          title: 'Segundo nivel',
          items: [
            'Family room / sala de TV con opción a cuarta recámara',
            'Baño completo',
            'Amplia área de lavado',
            'Terraza frontal',
            'Terraza posterior con tarja',
            'Espacio para asador y reuniones al aire libre'
          ]
        },
        {
          number: '04',
          title: 'Amenidades del fraccionamiento',
          items: [
            'Alberca',
            'Gimnasio',
            'Juegos infantiles',
            'Acceso controlado',
            'Seguridad las 24 horas'
          ],
          amenities: true
        }
      ]
    }
  },
  {
    id: 85,
    slug: 'casa-en-venta-lomas-de-angelopolis-gran-reserva-xp3805',
    title: 'Casa en Venta Lomas de Angelópolis Gran Reserva',
    location: 'Lomas de Angelópolis, Ocoyucan, Puebla',
    zone: 'Lomas de Angelópolis',
    price: 7860000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 4,
    bathrooms: 5,
    parking: 2,
    landSize: 244,
    constructionSize: 324,
    image: 'images/propiedades/casa-en-venta-lomas-de-angelopolis-gran-reserva-xp3805/principal.jpg',
    gallery: [
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-gran-reserva-xp3805/principal.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-gran-reserva-xp3805/01.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-gran-reserva-xp3805/02.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-gran-reserva-xp3805/03.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-gran-reserva-xp3805/04.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-gran-reserva-xp3805/05.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-gran-reserva-xp3805/06.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-gran-reserva-xp3805/07.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-gran-reserva-xp3805/08.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-gran-reserva-xp3805/09.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-gran-reserva-xp3805/10.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-gran-reserva-xp3805/11.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-gran-reserva-xp3805/12.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-gran-reserva-xp3805/13.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-gran-reserva-xp3805/14.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-gran-reserva-xp3805/15.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-gran-reserva-xp3805/16.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-gran-reserva-xp3805/17.jpg'
    ],
    description: 'Casa en venta en Lomas de Angelópolis, Ocoyucan, con 324 m² de construcción y terreno de 244 m².',
    features: [
      'Balcón',
      'Cisterna',
      'Estacionamiento techado',
      'Roof garden',
      'Terraza',
      'Cocina',
      'Cocina equipada',
      'Cocina integral',
      'Conexión para lavadora',
      'Fraccionamiento privado',
      'Hidroneumático',
      'Recámara en planta baja',
      'Seguridad 24 horas',
      'Alberca',
      'Área de juegos infantiles',
      'Gimnasio',
      'Ludoteca',
      'Salón de usos múltiples'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa en Venta Lomas de Angelópolis Gran Reserva',
      paragraphs: [
        'Casa en venta en Lomas de Angelópolis, Ocoyucan, con 324 m² de construcción y terreno de 244 m².'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Detalles',
          items: [
            'Lomas de Angelópolis'
          ]
        },
        {
          number: '02',
          title: 'Planta baja',
          items: [
            'Cochera para 3 autos',
            'Sala con doble altura',
            'Comedor',
            'Cocina con área para desayunador',
            'Recámara con clóset y baño completo',
            'Medio baño de visitas',
            'Área de lavado',
            'Cuarto de alacena',
            'Jardín privado'
          ]
        },
        {
          number: '03',
          title: 'Primer nivel',
          items: [
            '3 recámaras con vestidor y baño completo',
            'Sala de TV u oficina'
          ]
        },
        {
          number: '04',
          title: 'Segundo nivel',
          items: [
            'Amplio Roof Garden',
            'Área de lavado'
          ]
        }
      ]
    }
  },
  {
    id: 86,
    slug: 'casa-en-venta-lomas-de-angelopolis-iii-xp4775',
    title: 'Casa en Venta, Lomas de Angelópolis III',
    location: 'Lomas de Angelópolis, Ocoyucan, Puebla',
    zone: 'Lomas de Angelópolis',
    price: 3700000,
    operation: 'Venta',
    type: 'Casa',
    bedrooms: 3,
    bathrooms: 2.5,
    parking: 2,
    landSize: 124,
    constructionSize: 161,
    image: 'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xp4775/principal.jpg',
    gallery: [
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xp4775/principal.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xp4775/01.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xp4775/02.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xp4775/03.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xp4775/04.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xp4775/05.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xp4775/06.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xp4775/07.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xp4775/08.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xp4775/09.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xp4775/10.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xp4775/11.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xp4775/12.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xp4775/13.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xp4775/14.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xp4775/15.jpg',
      'images/propiedades/casa-en-venta-lomas-de-angelopolis-iii-xp4775/16.jpg'
    ],
    description: 'Casa en venta en Lomas de Angelópolis, Ocoyucan, con 161 m² de construcción y terreno de 124 m².',
    features: [
      'Estacionamiento de visitas',
      'Garaje',
      'Jardín',
      'Cocina equipada',
      'Cocina integral',
      'Dormitorio principal',
      'Fraccionamiento privado',
      'Seguridad 24 horas',
      'Alberca',
      'Área de juegos infantiles',
      'Gimnasio',
      'Salón de usos múltiples'
    ],
    featured: false,
    story: {
      eyebrow: 'La residencia',
      title: 'Casa en Venta, Lomas de Angelópolis III',
      paragraphs: [
        'Casa en venta en Lomas de Angelópolis, Ocoyucan, con 161 m² de construcción y terreno de 124 m².'
      ]
    },
    distribution: {
      eyebrow: 'Distribución',
      title: 'Distribución y detalles',
      levels: [
        {
          number: '01',
          title: 'Planta baja',
          items: [
            'Cochera semitechada para 2 autos',
            'Sala',
            'Comedor',
            'Medio baño de visitas',
            'Jardín privado',
            'Cuarto de lavado'
          ]
        },
        {
          number: '02',
          title: 'Primer nivel',
          items: [
            'Recámara principal con vestidor, baño completo y doble lavamanos',
            'Doa secundarias con clóset cada una, comparten baño'
          ]
        },
        {
          number: '03',
          title: 'Amenidades del fraccionamiento',
          items: [
            'Alberca',
            'Casa club',
            'Área de asadores',
            'Gimnasio'
          ],
          amenities: true
        }
      ]
    }
  }
];
