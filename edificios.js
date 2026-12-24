const PROYECTOS = [
  {
    id: "voxel-plaza",
    nombre: "Voxel Plaza",
    estado: "Entregado",
    tipo: "Residencial",
    pisos: 14,
    ubicacion: "Sector Centro - Voxel Plaza",
    descripcion: "2 Torres residenciales con terraza superior, PentHouse, Piscina y áreas verdes.",
    portada: "imagenes/voxel-plaza/voxelplaza-fachada.png",
    detalles: [
      { etiqueta: "Torres", valor: "2 torres residenciales" },
      { etiqueta: "Áreas comunes", valor: "Lobby, sala de eventos, casino y bodega" },
      { etiqueta: "Exterior", valor: "Piscina, terraza superior y áreas verdes" },
      { etiqueta: "Seguridad", valor: "Acceso controlado 24/7" }
    ],
    unidades: [
      {
        tipologia: "1D 1B",
        nombre: "Departamento 1 Dormitorio / 1 Baño",
        dimensiones: "12 x 12 bloques",
        bloquesCuadrados: 144,
        precioCompraUF: 900,
        precioArriendoUF: 12,
        pisoInicio: 2,
        pisoFin: 13,
        dptosPorPiso: 1,
        plano: "imagenes/voxel-plaza/voxelplaza-plano1.png"
      },
      {
        tipologia: "Oficinas",
        nombre: "Oficina FreeToBuild",
        dimensiones: "12 x 12 bloques",
        bloquesCuadrados: 144,
        precioCompraUF: 950,
        precioArriendoUF: 18,
        pisoInicio: 2,
        pisoFin: 13,
        dptosPorPiso: 1,
        plano: "imagenes/voxel-plaza/voxelplaza-plano2.png"
      },
      {
        tipologia: "PentHouse",
        nombre: "PentHouse Terraza Superior",
        dimensiones: "12 x 12 bloques",
        bloquesCuadrados: 288,
        precioCompraUF: 3100,
        precioArriendoUF: 28,
        pisoInicio: 14,
        pisoFin: 14,
        dptosPorPiso: 1,
        plano: "imagenes/voxel-plaza/voxelplaza-plano2.png"
      }
    ],
    fotos: [
      { archivo: "imagenes/voxel-plaza/voxelplaza-fachada.png", titulo: "Fachada principal" },
      { archivo: "imagenes/voxel-plaza/voxelplaza-fachadatrasera.png", titulo: "Fachada trasera" },
      { archivo: "imagenes/voxel-plaza/voxelplaza-lobby1.png", titulo: "Lobby (Vista 1)" },
      { archivo: "imagenes/voxel-plaza/voxelplaza-lobby2.png", titulo: "Lobby (Vista 2)" },
      { archivo: "imagenes/voxel-plaza/voxelplaza-salaeventos1.png", titulo: "Sala de eventos (Vista 1)" },
      { archivo: "imagenes/voxel-plaza/voxelplaza-salaeventos2.png", titulo: "Sala de eventos (Vista 2)" },
      { archivo: "imagenes/voxel-plaza/voxelplaza-casino.png", titulo: "Casino / Área común" },
      { archivo: "imagenes/voxel-plaza/voxelplaza-bodega.png", titulo: "Bodega" }
    ],
    planos: [
      { archivo: "imagenes/voxel-plaza/voxelplaza-plano1.png", titulo: "Plano de planta 1" },
      { archivo: "imagenes/voxel-plaza/voxelplaza-plano2.png", titulo: "Plano de planta 2" }
    ]
  },
  {
    id: "altos-llanquihue",
    nombre: "Altos de Llanquihue",
    estado: "Entregado",
    tipo: "Residencial",
    pisos: 37,
    ubicacion: "Metro Sebastián Lara",
    descripcion: "Edificio que resalta por tener 2 torres y terraza subpanorámica en cada una de ellas.",
    portada: "imagenes/altos-llanquihue/altos-fachadafrontal.png",
    detalles: [
      { etiqueta: "Estructura", valor: "2 torres unidas (16 dptos/piso hasta piso 25; 8 en torre izq. pisos 26–37)" },
      { etiqueta: "Metro cercano", valor: "Estación Sebastián Lara" },
      { etiqueta: "Áreas comunes", valor: "Lobby, conserjería y sala de eventos inferior" },
      { etiqueta: "Terrazas", valor: "Terraza subpanorámica en piso 26 y piso 37" }
    ],
    unidades: [
      {
        tipologia: "Estudio",
        nombre: "Departamento Estudio",
        dimensiones: "14 x 7 bloques",
        bloquesCuadrados: 98,
        precioCompraUF: 680,
        precioArriendoUF: 9,
        excluidos: ["111", "112", "210", "211"],
        reglasDepto: [
          { pisoInicio: 1, pisoFin: 25, terminaciones: [3, 4, 9, 10] },
          { pisoInicio: 26, pisoFin: 37, terminaciones: [5, 6] }
        ],
        plano: "imagenes/altos-llanquihue/altos-estudio.png"
      },
      {
        tipologia: "1D 1B",
        nombre: "Departamento 1 Dormitorio / 1 Baño",
        dimensiones: "11 x 14 bloques",
        bloquesCuadrados: 154,
        precioCompraUF: 980,
        precioArriendoUF: 13,
        excluidos: ["111", "112", "210", "211"],
        reglasDepto: [
          { pisoInicio: 1, pisoFin: 25, terminaciones: [5, 6, 7, 8, 13, 14, 15, 16] },
          { pisoInicio: 26, pisoFin: 37, terminaciones: [1, 2, 3, 4] }
        ],
        plano: "imagenes/altos-llanquihue/altos-1d1b.png"
      },
      {
        tipologia: "2D 2B T1",
        nombre: "Departamento 2 Dormitorios / 2 Baños (Tipo 1)",
        dimensiones: "14 x 16 bloques",
        bloquesCuadrados: 224,
        precioCompraUF: 1450,
        precioArriendoUF: 19,
        excluidos: ["111", "112", "210", "211"],
        reglasDepto: [
          { pisoInicio: 1, pisoFin: 25, terminaciones: [2, 11] },
          { pisoInicio: 26, pisoFin: 37, terminaciones: [7] }
        ],
        plano: "imagenes/altos-llanquihue/altos-2d2btipo1.png"
      },
      {
        tipologia: "2D 2B T2",
        nombre: "Departamento 2 Dormitorios / 2 Baños (Tipo 2)",
        dimensiones: "14 x 16 bloques",
        bloquesCuadrados: 224,
        precioCompraUF: 1490,
        precioArriendoUF: 20,
        excluidos: ["111", "112", "210", "211"],
        reglasDepto: [
          { pisoInicio: 1, pisoFin: 25, terminaciones: [1, 12] },
          { pisoInicio: 26, pisoFin: 37, terminaciones: [8] }
        ],
        plano: "imagenes/altos-llanquihue/altos-2d-2btipo2.png"
      }
    ],
    fotos: [
      { archivo: "imagenes/altos-llanquihue/altos-fachadafrontal.png", titulo: "Fachada frontal" },
      { archivo: "imagenes/altos-llanquihue/altos-fachadatrasera.png", titulo: "Fachada trasera" },
      { archivo: "imagenes/altos-llanquihue/altos-lobby.png", titulo: "Lobby / Conserjería" },
      { archivo: "imagenes/altos-llanquihue/altos-salaeventosinferior.png", titulo: "Sala de eventos inferior" },
      { archivo: "imagenes/altos-llanquihue/altos-terrazapiso26.png", titulo: "Terraza subpanorámica (Piso 26)" },
      { archivo: "imagenes/altos-llanquihue/altos-terrazapiso37.png", titulo: "Terraza subpanorámica (Piso 37)" },
      { archivo: "imagenes/altos-llanquihue/altos-cercanias.png", titulo: "Cercanías / Entorno" }
    ],
    planos: [
      { archivo: "imagenes/altos-llanquihue/altos-estudio.png", titulo: "Plano Estudio (14 x 7 bloques)" },
      { archivo: "imagenes/altos-llanquihue/altos-1d1b.png", titulo: "Plano 1D 1B (11 x 14 bloques)" },
      { archivo: "imagenes/altos-llanquihue/altos-2d2btipo1.png", titulo: "Plano 2D 2B Tipo 1 (14 x 16 bloques)" },
      { archivo: "imagenes/altos-llanquihue/altos-2d-2btipo2.png", titulo: "Plano 2D 2B Tipo 2 (14 x 16 bloques)" }
    ]
  }
];