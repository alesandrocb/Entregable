// AdVibe - funciones generales
(function () {
  'use strict';

  const CATS = ['Tecnología','Moda','Comida','Deportes','Viajes','Hogar','Salud','Entretenimiento'];
  const KEY_INTERESES = 'av-intereses';
  const KEY_FAVORITOS = 'av-favoritos';

  // Catálogo de anuncios de ejemplo. Cada categoría tiene al menos seis anuncios principales.
  const anuncios = [
    {
        "id": "laptop",
        "nombre": "Laptop Ultra",
        "desc": "Potencia ligera para trabajar y crear.",
        "img": "tecnologia/tec_01_laptop_ultra.jpg",
        "cats": [
            "Tecnología"
        ],
        "detalle": "Una laptop práctica para estudiar, trabajar y desarrollar tus proyectos.",
        "caracteristicas": [
            "Diseño ligero",
            "Buen rendimiento",
            "Pantalla amplia",
            "Ideal para estudiar"
        ]
    },
    {
        "id": "smartphone",
        "nombre": "Smartphone Pro",
        "desc": "Conecta, crea y comparte desde cualquier lugar.",
        "img": "tecnologia/tec_02_smartphone_pro.jpg",
        "cats": [
            "Tecnología"
        ],
        "detalle": "Un smartphone moderno para comunicarte, crear contenido y disfrutar tus aplicaciones.",
        "caracteristicas": [
            "Pantalla de alta resolución",
            "Cámara avanzada",
            "Batería de larga duración",
            "Diseño moderno"
        ]
    },
    {
        "id": "audifonos",
        "nombre": "Audífonos Wave",
        "desc": "Sonido de alta calidad y gran comodidad.",
        "img": "tecnologia/tec_03_audifonos_wave.jpg",
        "cats": [
            "Tecnología",
            "Entretenimiento"
        ],
        "detalle": "Disfruta de un sonido claro y cómodo para escuchar música, estudiar o jugar.",
        "caracteristicas": [
            "Sonido envolvente",
            "Diseño cómodo",
            "Conexión inalámbrica",
            "Batería de larga duración"
        ]
    },
    {
        "id": "reloj",
        "nombre": "Reloj Chrono Smart",
        "desc": "Elegancia y control de tu día en la muñeca.",
        "img": "tecnologia/tec_04_reloj_chrono.jpg",
        "cats": [
            "Tecnología",
            "Salud"
        ],
        "detalle": "Un reloj inteligente para revisar tus actividades y mantenerte conectado.",
        "caracteristicas": [
            "Pantalla táctil",
            "Registro de actividad",
            "Notificaciones",
            "Diseño moderno"
        ]
    },
    {
        "id": "tablet",
        "nombre": "Tablet Nova",
        "desc": "Estudia, dibuja y trabaja desde cualquier lugar.",
        "img": "tecnologia/tec_05_tablet_nova.png",
        "cats": [
            "Tecnología"
        ],
        "detalle": "Una tablet versátil para estudiar, dibujar y trabajar donde quieras.",
        "caracteristicas": [
            "Pantalla táctil",
            "Ligera y portátil",
            "Compatible con lápiz digital",
            "Batería recargable"
        ]
    },
    {
        "id": "camara",
        "nombre": "Cámara Vlog Z",
        "desc": "Graba en 4K donde quieras.",
        "img": "tecnologia/tec_06_camara_vlog.jpg",
        "cats": [
            "Tecnología",
            "Entretenimiento"
        ],
        "detalle": "Captura tus mejores momentos y crea contenido con gran calidad.",
        "caracteristicas": [
            "Grabación 4K",
            "Diseño compacto",
            "Enfoque automático",
            "Ideal para creadores"
        ]
    },
    {
        "id": "ropa",
        "nombre": "Ropa Urbana",
        "desc": "Estilo y comodidad para ti.",
        "img": "moda/mod_01_ropa_urbana.jpg",
        "cats": [
            "Moda"
        ],
        "detalle": "Prendas urbanas para crear un estilo cómodo y moderno.",
        "caracteristicas": [
            "Diseño actual",
            "Tela cómoda",
            "Varios modelos",
            "Fácil combinación"
        ]
    },
    {
        "id": "zapatillas",
        "nombre": "Zapatillas Runner Pro",
        "desc": "Comodidad y rendimiento en cada paso.",
        "img": "moda/mod_02_zapatillas_runner.jpg",
        "cats": [
            "Moda",
            "Deportes"
        ],
        "detalle": "Zapatillas deportivas con mayor comodidad, soporte y estilo.",
        "caracteristicas": [
            "Suela ligera con amortiguación",
            "Tela transpirable",
            "Disponible en 3 colores",
            "Envío gratis desde 99 soles"
        ]
    },
    {
        "id": "chaqueta",
        "nombre": "Gorra Street",
        "desc": "Un accesorio urbano para completar tu estilo.",
        "img": "moda/mod_03_gorra_street.jpg",
        "cats": [
            "Moda"
        ],
        "detalle": "Una gorra de estilo urbano para acompañar tus looks diarios.",
        "caracteristicas": [
            "Visera curva",
            "Ajuste regulable",
            "Tela resistente",
            "Diseño urbano"
        ]
    },
    {
        "id": "mochila",
        "nombre": "Mochila Nómada",
        "desc": "Espacio y estilo para acompañarte.",
        "img": "moda/mod_04_mochila_nomada.jpg",
        "cats": [
            "Moda",
            "Viajes"
        ],
        "detalle": "Una mochila práctica para llevar tus objetos con comodidad.",
        "caracteristicas": [
            "Compartimentos amplios",
            "Correas ajustables",
            "Material resistente",
            "Diseño moderno"
        ]
    },
    {
        "id": "gafas",
        "nombre": "Gafas Solaris",
        "desc": "Un estilo moderno para cada ocasión.",
        "img": "moda/mod_05_gafas_solaris.jpg",
        "cats": [
            "Moda"
        ],
        "detalle": "Gafas de estilo moderno para complementar tu imagen.",
        "caracteristicas": [
            "Diseño ligero",
            "Montura resistente",
            "Estilo versátil",
            "Fáciles de combinar"
        ]
    },
    {
        "id": "bolso",
        "nombre": "Reloj Clásico",
        "desc": "Un diseño elegante para acompañarte cada día.",
        "img": "moda/mod_06_reloj_clasico.jpg",
        "cats": [
            "Moda"
        ],
        "detalle": "Un reloj clásico que combina elegancia y sencillez.",
        "caracteristicas": [
            "Diseño clásico",
            "Correa cómoda",
            "Lectura sencilla",
            "Ideal para uso diario"
        ]
    },
    {
        "id": "burger",
        "nombre": "Burger House",
        "desc": "Sabor casero, listo en minutos.",
        "img": "comida/com_01_burger_house.jpg",
        "cats": [
            "Comida"
        ],
        "detalle": "Hamburguesas preparadas con ingredientes seleccionados y mucho sabor.",
        "caracteristicas": [
            "Pan fresco",
            "Carne a la parrilla",
            "Ingredientes seleccionados",
            "Opciones para compartir"
        ]
    },
    {
        "id": "pizza",
        "nombre": "Pizza Napoli",
        "desc": "Una deliciosa pizza para compartir.",
        "img": "comida/com_02_pizza_napoli.jpg",
        "cats": [
            "Comida"
        ],
        "detalle": "Una pizza preparada para compartir en cualquier ocasión.",
        "caracteristicas": [
            "Masa horneada",
            "Ingredientes frescos",
            "Variedad de sabores",
            "Ideal para compartir"
        ]
    },
    {
        "id": "tacos",
        "nombre": "Pollo Crispy",
        "desc": "Crujiente por fuera y delicioso por dentro.",
        "img": "comida/com_03_pollo_crispy.jpg",
        "cats": [
            "Comida"
        ],
        "detalle": "Una porción de pollo crujiente para disfrutar en cualquier momento.",
        "caracteristicas": [
            "Cobertura crocante",
            "Preparación al momento",
            "Porciones para compartir",
            "Sabor intenso"
        ]
    },
    {
        "id": "sushi",
        "nombre": "Sushi Zen",
        "desc": "Disfruta una combinación de sabores.",
        "img": "comida/com_04_sushi_zen.jpg",
        "cats": [
            "Comida"
        ],
        "detalle": "Una selección de sushi con una combinación equilibrada de sabores.",
        "caracteristicas": [
            "Variedad de piezas",
            "Ingredientes frescos",
            "Presentación cuidada",
            "Ideal para compartir"
        ]
    },
    {
        "id": "cafe",
        "nombre": "Café Aroma",
        "desc": "El mejor momento comienza con un café.",
        "img": "comida/com_05_cafe_aroma.jpg",
        "cats": [
            "Comida"
        ],
        "detalle": "Café preparado para acompañar tus momentos de descanso.",
        "caracteristicas": [
            "Aroma intenso",
            "Sabor equilibrado",
            "Granos seleccionados",
            "Ideal para cualquier momento"
        ]
    },
    {
        "id": "postres",
        "nombre": "Postres Sweet",
        "desc": "Postres para endulzar tu día.",
        "img": "comida/com_06_postres_sweet.jpg",
        "cats": [
            "Comida"
        ],
        "detalle": "Postres dulces para compartir o disfrutar en cualquier momento.",
        "caracteristicas": [
            "Variedad de sabores",
            "Presentación especial",
            "Ingredientes seleccionados",
            "Perfectos para compartir"
        ]
    },
    {
        "id": "camiseta",
        "nombre": "Camiseta Fútbol",
        "desc": "Lleva tus colores al siguiente partido.",
        "img": "deportes/dep_01_camiseta_futbol.jpg",
        "cats": [
            "Deportes"
        ],
        "detalle": "Una camiseta deportiva cómoda para entrenar o alentar a tu equipo.",
        "caracteristicas": [
            "Tela ligera",
            "Secado rápido",
            "Corte deportivo",
            "Varios tamaños"
        ]
    },
    {
        "id": "balon",
        "nombre": "Balón Pro",
        "desc": "Mejora tu juego en cada partido.",
        "img": "deportes/dep_02_balon_pro.jpg",
        "cats": [
            "Deportes"
        ],
        "detalle": "Un balón resistente para disfrutar partidos y entrenamientos.",
        "caracteristicas": [
            "Buen agarre",
            "Material resistente",
            "Control estable",
            "Para entrenamiento y recreación"
        ]
    },
    {
        "id": "raqueta",
        "nombre": "Zapatillas Deportivas",
        "desc": "Comodidad y soporte para tus entrenamientos.",
        "img": "deportes/dep_03_zapatillas_deportivas.jpg",
        "cats": [
            "Deportes"
        ],
        "detalle": "Zapatillas deportivas diseñadas para acompañarte en tus rutinas.",
        "caracteristicas": [
            "Suela antideslizante",
            "Amortiguación cómoda",
            "Material transpirable",
            "Diseño ligero"
        ]
    },
    {
        "id": "pesas",
        "nombre": "Mancuernas Fit",
        "desc": "Entrena fuerza desde casa.",
        "img": "deportes/dep_04_pesas_fit.jpg",
        "cats": [
            "Deportes"
        ],
        "detalle": "Un set de mancuernas para complementar tus ejercicios diarios.",
        "caracteristicas": [
            "Agarre cómodo",
            "Fácil almacenamiento",
            "Para rutinas variadas",
            "Diseño compacto"
        ]
    },
    {
        "id": "bicicleta",
        "nombre": "Bicicleta MTB",
        "desc": "Explora nuevos caminos y rutas.",
        "img": "deportes/dep_05_bicicleta_mtb.jpg",
        "cats": [
            "Deportes"
        ],
        "detalle": "Una bicicleta para recorrer rutas urbanas y caminos al aire libre.",
        "caracteristicas": [
            "Cuadro resistente",
            "Llantas de agarre",
            "Asiento ajustable",
            "Para paseos y rutas"
        ]
    },
    {
        "id": "patines",
        "nombre": "Suplemento Fit",
        "desc": "Complementa tu rutina deportiva.",
        "img": "deportes/dep_06_suplemento_fit.jpg",
        "cats": [
            "Deportes"
        ],
        "detalle": "Un producto de nutrición deportiva de ejemplo para acompañar una rutina activa.",
        "caracteristicas": [
            "Envase práctico",
            "Fácil de transportar",
            "Información visible",
            "Uso según indicaciones"
        ]
    },
    {
        "id": "vuelos",
        "nombre": "Islas de Grecia",
        "desc": "Descubre paisajes y pueblos junto al mar.",
        "img": "viajes/via_01_islas_grecia.jpg",
        "cats": [
            "Viajes"
        ],
        "detalle": "Inspírate con una escapada a las islas griegas y sus paisajes costeros.",
        "caracteristicas": [
            "Paisajes mediterráneos",
            "Pueblos junto al mar",
            "Experiencias culturales",
            "Ideal para vacaciones"
        ]
    },
    {
        "id": "hotel",
        "nombre": "Machu Picchu",
        "desc": "Vive una aventura entre historia y montañas.",
        "img": "viajes/via_02_machu_picchu.jpg",
        "cats": [
            "Viajes"
        ],
        "detalle": "Descubre uno de los destinos más emblemáticos de los Andes.",
        "caracteristicas": [
            "Visita guiada",
            "Paisajes históricos",
            "Experiencia cultural",
            "Rutas panorámicas"
        ]
    },
    {
        "id": "tour",
        "nombre": "Patagonia",
        "desc": "Explora montañas, lagos y naturaleza.",
        "img": "viajes/via_03_patagonia.jpg",
        "cats": [
            "Viajes"
        ],
        "detalle": "Una aventura para descubrir paisajes naturales y rutas de montaña.",
        "caracteristicas": [
            "Paisajes naturales",
            "Rutas de senderismo",
            "Lagos y montañas",
            "Experiencias al aire libre"
        ]
    },
    {
        "id": "maleta",
        "nombre": "Miami Beach",
        "desc": "Disfruta días de sol junto al mar.",
        "img": "viajes/via_04_miami_beach.jpg",
        "cats": [
            "Viajes"
        ],
        "detalle": "Una propuesta de viaje para disfrutar playas, ciudad y descanso.",
        "caracteristicas": [
            "Playas amplias",
            "Ambiente urbano",
            "Actividades al aire libre",
            "Ideal para vacaciones"
        ]
    },
    {
        "id": "guia",
        "nombre": "Tour a París",
        "desc": "Descubre la ciudad de la luz.",
        "img": "viajes/via_05_paris_tour.jpg",
        "cats": [
            "Viajes"
        ],
        "detalle": "Un recorrido por los lugares más conocidos de París.",
        "caracteristicas": [
            "Lugares emblemáticos",
            "Rutas culturales",
            "Experiencia gastronómica",
            "Recorridos guiados"
        ]
    },
    {
        "id": "mochila-aventura",
        "nombre": "Tokio",
        "desc": "Conoce una ciudad llena de cultura y tecnología.",
        "img": "viajes/via_06_tokio_tour.jpg",
        "cats": [
            "Viajes"
        ],
        "detalle": "Una experiencia para explorar la cultura, gastronomía y modernidad de Tokio.",
        "caracteristicas": [
            "Cultura japonesa",
            "Barrios modernos",
            "Gastronomía local",
            "Lugares tradicionales"
        ]
    },
    {
        "id": "sofa",
        "nombre": "Sofá Confort",
        "desc": "Comodidad y diseño para tu sala.",
        "img": "hogar/hog_01_sofa_confort.jpg",
        "cats": [
            "Hogar"
        ],
        "detalle": "Un sofá cómodo para crear un espacio acogedor en casa.",
        "caracteristicas": [
            "Asientos confortables",
            "Diseño moderno",
            "Tapizado suave",
            "Ideal para sala"
        ]
    },
    {
        "id": "lampara",
        "nombre": "Smart TV 4K",
        "desc": "Disfruta tus películas y series con gran nitidez.",
        "img": "hogar/hog_02_smart_tv_4k.jpg",
        "cats": [
            "Hogar",
            "Entretenimiento"
        ],
        "detalle": "Un televisor de alta resolución para disfrutar contenido en casa.",
        "caracteristicas": [
            "Resolución 4K",
            "Pantalla amplia",
            "Conexión inteligente",
            "Imagen nítida"
        ]
    },
    {
        "id": "aspiradora",
        "nombre": "Refrigeradora Inverter",
        "desc": "Conserva tus alimentos por más tiempo.",
        "img": "hogar/hog_03_refrigeradora_inverter.jpg",
        "cats": [
            "Hogar"
        ],
        "detalle": "Una refrigeradora moderna para organizar y conservar alimentos.",
        "caracteristicas": [
            "Espacio interior amplio",
            "Estantes ajustables",
            "Diseño moderno",
            "Uso eficiente"
        ]
    },
    {
        "id": "cafetera",
        "nombre": "Lavadora Automática",
        "desc": "Facilita el lavado de tu ropa en casa.",
        "img": "hogar/hog_04_lavadora_automatica.jpg",
        "cats": [
            "Hogar"
        ],
        "detalle": "Una lavadora automática pensada para facilitar las tareas del hogar.",
        "caracteristicas": [
            "Programas de lavado",
            "Panel sencillo",
            "Capacidad familiar",
            "Diseño práctico"
        ]
    },
    {
        "id": "cojines",
        "nombre": "Cafetera Express",
        "desc": "Prepara tu café favorito en casa.",
        "img": "hogar/hog_05_cafetera_express.jpg",
        "cats": [
            "Hogar"
        ],
        "detalle": "Una cafetera para preparar bebidas calientes en tu cocina.",
        "caracteristicas": [
            "Preparación rápida",
            "Diseño compacto",
            "Fácil limpieza",
            "Ideal para el hogar"
        ]
    },
    {
        "id": "repisas",
        "nombre": "Lámpara LED",
        "desc": "Ilumina tus espacios con un estilo cálido.",
        "img": "hogar/hog_06_lampara_led.jpg",
        "cats": [
            "Hogar"
        ],
        "detalle": "Una lámpara decorativa para aportar luz y ambiente a tus espacios.",
        "caracteristicas": [
            "Luz LED",
            "Diseño decorativo",
            "Bajo consumo",
            "Fácil de ubicar"
        ]
    },
    {
        "id": "colchoneta",
        "nombre": "Smartband Salud",
        "desc": "Consulta tu actividad diaria de un vistazo.",
        "img": "salud/sal_01_smartband_salud.jpg",
        "cats": [
            "Salud"
        ],
        "detalle": "Una pulsera inteligente de ejemplo para revisar actividad y movimiento.",
        "caracteristicas": [
            "Registro de actividad",
            "Diseño ligero",
            "Pantalla sencilla",
            "Correa ajustable"
        ]
    },
    {
        "id": "balanza",
        "nombre": "Balanza Inteligente",
        "desc": "Controla tu progreso y cuida tu bienestar.",
        "img": "salud/sal_02_balanza_inteligente.jpg",
        "cats": [
            "Salud"
        ],
        "detalle": "Una balanza digital para llevar un seguimiento personal.",
        "caracteristicas": [
            "Pantalla digital",
            "Superficie estable",
            "Lectura sencilla",
            "Diseño compacto"
        ]
    },
    {
        "id": "botella",
        "nombre": "Botella Hidratante",
        "desc": "Mantente hidratado durante el día.",
        "img": "salud/sal_03_botella_hidratante.jpg",
        "cats": [
            "Salud"
        ],
        "detalle": "Una botella reutilizable para llevar agua a tus actividades.",
        "caracteristicas": [
            "Tapa segura",
            "Fácil de transportar",
            "Material resistente",
            "Uso diario"
        ]
    },
    {
        "id": "vitaminas",
        "nombre": "Vitaminas Plus",
        "desc": "Complementa tu rutina de bienestar.",
        "img": "salud/sal_04_vitaminas_plus.jpg",
        "cats": [
            "Salud"
        ],
        "detalle": "Un producto de ejemplo para mostrar la categoría de bienestar.",
        "caracteristicas": [
            "Envase práctico",
            "Información del producto",
            "Fácil almacenamiento",
            "Revisar indicaciones"
        ]
    },
    {
        "id": "yoga",
        "nombre": "Kit de Yoga",
        "desc": "Encuentra comodidad en tus ejercicios.",
        "img": "salud/sal_05_kit_yoga.jpg",
        "cats": [
            "Salud"
        ],
        "detalle": "Un kit para acompañar ejercicios suaves y estiramientos.",
        "caracteristicas": [
            "Colchoneta cómoda",
            "Accesorios básicos",
            "Fácil de guardar",
            "Para uso en casa"
        ]
    },
    {
        "id": "masajeador",
        "nombre": "Masajeador Eléctrico",
        "desc": "Disfruta un momento de descanso en casa.",
        "img": "salud/sal_06_masajeador_electrico.jpg",
        "cats": [
            "Salud"
        ],
        "detalle": "Un masajeador de ejemplo para relajarte después de un día activo.",
        "caracteristicas": [
            "Diseño portátil",
            "Agarre cómodo",
            "Uso sencillo",
            "Fácil almacenamiento"
        ]
    },
    {
        "id": "consola",
        "nombre": "Consola Game X",
        "desc": "Vive la mejor experiencia de juego.",
        "img": "entretenimiento/ent_01_consola_game_x.jpg",
        "cats": [
            "Entretenimiento",
            "Tecnología"
        ],
        "detalle": "Disfruta tus videojuegos favoritos con una experiencia divertida.",
        "caracteristicas": [
            "Controles ergonómicos",
            "Gráficos de alta calidad",
            "Gran catálogo de juegos",
            "Fácil configuración"
        ]
    },
    {
        "id": "juegos",
        "nombre": "GTA 6",
        "desc": "Descubre una aventura de mundo abierto llena de acción en Vice City.",
        "img": "entretenimiento/ent_02_gta6.png",
        "cats": [
            "Entretenimiento"
        ],
        "detalle": "Explora Vice City y el estado de Leonida en una historia de acción y aventura. Recorre una ciudad llena de vida, conoce distintos personajes y disfruta de la libertad de descubrir nuevos lugares y situaciones a tu propio ritmo.",
        "caracteristicas": [
            "Mundo abierto para explorar",
            "Ambientación inspirada en Vice City",
            "Historia de acción y aventura",
            "Personajes y actividades variadas"
        ]
    },
    {
        "id": "streaming",
        "nombre": "Streaming Premium",
        "desc": "Películas y series para disfrutar.",
        "img": "entretenimiento/ent_03_streaming_premium.jpg",
        "cats": [
            "Entretenimiento"
        ],
        "detalle": "Una plataforma de entretenimiento de ejemplo para ver contenido en pantalla.",
        "caracteristicas": [
            "Películas y series",
            "Perfiles personalizados",
            "Reproducción en pantalla",
            "Contenido variado"
        ]
    },
    {
        "id": "proyector",
        "nombre": "Parlante Bluetooth",
        "desc": "Lleva tu música a donde quieras.",
        "img": "entretenimiento/ent_04_parlante_bluetooth.jpg",
        "cats": [
            "Entretenimiento",
            "Tecnología"
        ],
        "detalle": "Un parlante portátil para escuchar música en distintos espacios.",
        "caracteristicas": [
            "Conexión Bluetooth",
            "Diseño portátil",
            "Sonido claro",
            "Batería recargable"
        ]
    },
    {
        "id": "microfono",
        "nombre": "Boleto de Concierto",
        "desc": "Disfruta música en vivo y grandes presentaciones.",
        "img": "entretenimiento/ent_05_boleto_concierto.jpg",
        "cats": [
            "Entretenimiento"
        ],
        "detalle": "Una entrada de ejemplo para un evento musical en vivo.",
        "caracteristicas": [
            "Acceso al evento",
            "Música en directo",
            "Experiencia en vivo",
            "Revisar fecha y lugar"
        ]
    },
    {
        "id": "karaoke",
        "nombre": "Evento de Cine",
        "desc": "Disfruta una experiencia especial en pantalla grande.",
        "img": "entretenimiento/ent_06_evento_cine.jpg",
        "cats": [
            "Entretenimiento"
        ],
        "detalle": "Una propuesta de entretenimiento para disfrutar una función de cine.",
        "caracteristicas": [
            "Función en pantalla grande",
            "Opciones de horarios",
            "Experiencia compartida",
            "Consulta la cartelera"
        ]
    }
];

  const get = (key, fallback) => {
    try { const v = JSON.parse(localStorage.getItem(key)); return v ?? fallback; }
    catch (_) { return fallback; }
  };
  const save = (key, value) => localStorage.setItem(key, JSON.stringify(value));
  const norm = s => (s || '').toLocaleLowerCase('es').normalize('NFD').replace(/[\\u0300-\\u036f]/g,'');

  function interesesActuales() {
    const saved = get(KEY_INTERESES, null);
    return Array.isArray(saved) ? CATS.filter(c => saved.includes(c)) : [];
  }
  function favoritosActuales() {
    const saved = get(KEY_FAVORITOS, []);
    return Array.isArray(saved) ? saved : [];
  }
  function tarjeta(a, showFav = true) {
    const fav = favoritosActuales().includes(a.id);
    return `<article class="card" data-ad-id="${a.id}">
      <div class="media"><a href="detalle.html?anuncio=${encodeURIComponent(a.id)}"><img src="img/${a.img}" alt="${a.nombre}"></a>
      <button class="snd" type="button" aria-label="Escuchar anuncio">🔊</button></div>
      <a class="info" href="detalle.html?anuncio=${encodeURIComponent(a.id)}"><h3>${a.nombre}</h3><p>${a.desc}</p></a>
      ${showFav ? `<button class="fav-toggle ${fav?'active':''}" data-fav="${a.id}" type="button" aria-label="Cambiar favorito">${fav?'♥':'♡'}</button>` : ''}
    </article>`;
  }
  function conectarFavoritos(scope = document) {
    // Un solo manejador delegado: también funciona con tarjetas que se vuelven
    // a dibujar al filtrar, buscar o entrar a Favoritos.
    if (document.documentElement.dataset.favClickReady === 'true') return;
    document.documentElement.dataset.favClickReady = 'true';
    document.addEventListener('click', event => {
      const btn = event.target.closest('button[data-fav]');
      if (!btn) return;
      event.preventDefault();
      event.stopPropagation();
      const id = btn.dataset.fav;
      if (!id) return;
      let favs = favoritosActuales();
      favs = favs.includes(id) ? favs.filter(x => x !== id) : [...favs, id];
      save(KEY_FAVORITOS, favs);
      if (document.getElementById('lista-favoritos')) {
        renderFavoritos();
      } else {
        btn.classList.toggle('active', favs.includes(id));
        btn.textContent = favs.includes(id) ? '♥' : '♡';
        btn.setAttribute('aria-pressed', favs.includes(id) ? 'true' : 'false');
      }
    });
  }
  const AUDIO_POR_CATEGORIA = {
    'Tecnología': 'audio/tecnologia.mp3', 'Moda': 'audio/moda.mp3',
    'Comida': 'audio/comida.mp3', 'Deportes': 'audio/deportes.mp3',
    'Viajes': 'audio/viajes.mp3', 'Hogar': 'audio/hogar.mp3',
    'Salud': 'audio/salud.mp3', 'Entretenimiento': 'audio/entretenimiento.mp3'
  };
  let audioActual = null;
  const AUDIO_CONTINUITY_KEY = 'av-audio-continuity-v1';
  function guardarPosicionAudio() {
    if (!audioActual || audioActual.paused || !audioActual.src) return;
    try {
      sessionStorage.setItem(AUDIO_CONTINUITY_KEY, JSON.stringify({
        src: audioActual.src,
        currentTime: audioActual.currentTime || 0,
        playing: true
      }));
    } catch (error) {}
  }
  function prepararAudioContinuo() {
    if (audioActual) return audioActual;
    audioActual = new Audio();
    audioActual.loop = true;
    audioActual.preload = 'auto';
    audioActual.addEventListener('timeupdate', guardarPosicionAudio);
    window.addEventListener('pagehide', guardarPosicionAudio);
    window.addEventListener('beforeunload', guardarPosicionAudio);

    let saved = null;
    try { saved = JSON.parse(sessionStorage.getItem(AUDIO_CONTINUITY_KEY) || 'null'); } catch (error) {}
    if (saved && saved.playing && saved.src && localStorage.getItem('av-audio') !== 'off') {
      audioActual.src = saved.src;
      audioActual.addEventListener('loadedmetadata', () => {
        try { audioActual.currentTime = Math.max(0, Number(saved.currentTime) || 0); } catch (error) {}
        audioActual.play().catch(() => {
          // Si el navegador bloquea autoplay, reanuda en la primera interacción.
          const reanudar = () => audioActual && audioActual.play().catch(() => {});
          document.addEventListener('pointerdown', reanudar, { once: true });
          document.addEventListener('keydown', reanudar, { once: true });
        });
      }, { once: true });
      audioActual.load();
    }
    return audioActual;
  }
  function conectarAudio(scope = document) {
    prepararAudioContinuo();
    scope.querySelectorAll('.snd').forEach(btn => {
      if (btn.dataset.audioConnected === 'true') return;
      btn.dataset.audioConnected = 'true';
      btn.addEventListener('click', () => {
        if (localStorage.getItem('av-audio') === 'off') return;
        const card = btn.closest('[data-ad-id], .card');
        const id = card?.dataset.adId || card?.querySelector('[data-fav]')?.dataset.fav;
        const anuncio = anuncios.find(item => item.id === id);
        const ruta = AUDIO_POR_CATEGORIA[anuncio?.cats?.[0]];
        if (!ruta) return;
        const player = prepararAudioContinuo();
        const url = new URL(ruta, document.baseURI).href;
        if (player.src !== url) {
          player.src = ruta;
          player.currentTime = 0;
        } else if (!player.paused) {
          player.currentTime = 0;
        }
        player.loop = true;
        player.play().then(guardarPosicionAudio).catch(() => {});
      });
    });
  }
  function seleccionarAnuncios(intereses) {
    // Muestra 6 anuncios por cada categoría seleccionada.
    // Se usa la primera categoría de cada anuncio como categoría principal,
    // así un mismo anuncio no se repite al elegir varias categorías.
    const seleccion = CATS.filter(cat => intereses.includes(cat));
    const resultado = [];

    seleccion.forEach(categoria => {
      const seisDeEstaCategoria = anuncios
        .filter(anuncio => anuncio.cats[0] === categoria)
        .slice(0, 6);
      resultado.push(...seisDeEstaCategoria);
    });

    return resultado;
  }
  function renderParaTi() {
    const box = document.getElementById('para-ti');
    if (!box) return;
    const interests = interesesActuales();
    if (!interests.length) {
      box.innerHTML = '<p class="empty-state">Todavía no has seleccionado intereses. <a href="intereses.html">Elige tus categorías aquí.</a></p>';
      return;
    }
    const selected = seleccionarAnuncios(interests);
    box.innerHTML = selected.map(a => tarjeta(a)).join('');
    conectarAudio(box); conectarFavoritos(box);
  }
  function renderExplorar(filter = '') {
    const requestedAd = new URLSearchParams(location.search).get('anuncio');
    const popular = document.getElementById('anuncios-explorar');
    const recent = document.getElementById('anuncios-recientes');
    const more = document.getElementById('mas-descubrir');
    const term = norm(filter);
    const filtered = anuncios.filter(a => {
      const matchesText = !term || norm([a.nombre,a.desc,...a.cats].join(' ')).includes(term);
      const matchesCat = !window.advibeCategoryFilter || a.cats[0] === window.advibeCategoryFilter;
      return matchesText && matchesCat;
    });
    if (requestedAd) filtered.sort((a,b) => (a.id === requestedAd ? -1 : 0) - (b.id === requestedAd ? -1 : 0));
    const cantidadPopulares = window.advibeCategoryFilter ? 3 : 6;
    if (popular) popular.innerHTML = filtered.slice(0,cantidadPopulares).map(a => tarjeta(a)).join('') || '<p class="empty-state">No se encontraron anuncios.</p>';
    if (requestedAd && popular) {
      const target = popular.querySelector(`[data-ad-id="${CSS.escape(requestedAd)}"]`);
      if (target) { target.classList.add('notification-ad-target'); window.setTimeout(() => target.scrollIntoView({behavior:'smooth',block:'center'}), 120); }
    }
    if (recent) recent.innerHTML = '';
    if (more) more.innerHTML = filtered.slice(cantidadPopulares).map(a => tarjeta(a)).join('');
    [popular,more].filter(Boolean).forEach(box => { conectarAudio(box); conectarFavoritos(box); });
  }
  function renderFavoritos() {
    const box = document.getElementById('lista-favoritos');
    if (!box) return;
    const ids = favoritosActuales();
    const saved = ids.map(id => anuncios.find(a => a.id === id)).filter(Boolean);
    box.innerHTML = saved.length ? saved.map(a => tarjeta(a)).join('') : '<p class="empty-state">Aún no tienes anuncios guardados. Explora y presiona ♡ para agregarlos.</p>';
    conectarAudio(box); conectarFavoritos(box);
  }
  function renderDetalle() {
    const box = document.getElementById('detalle-anuncio');
    if (!box) return;
    const params = new URLSearchParams(location.search);
    const id = params.get('anuncio') || 'zapatillas';
    const a = anuncios.find(item => item.id === id) || anuncios[0];
    document.title = 'AdVibe - ' + a.nombre;
    box.innerHTML = `<div><img class="big" src="img/${a.img}" alt="${a.nombre}"></div>
      <div><h1>${a.nombre}</h1><p>${a.detalle || a.desc}</p>
      <a class="btn t" href="oferta.html?anuncio=${encodeURIComponent(a.id)}">Ver oferta ↗</a>
      <h2>Características</h2><ul class="feat">${(a.caracteristicas || ['Diseño práctico','Buena calidad','Fácil de usar','Ideal para tu día a día']).map(x=>`<li>${x}</li>`).join('')}</ul>
      <button class="btn fav-detail" id="favorito-detalle" type="button"></button></div>`;
    const favBtn = document.getElementById('favorito-detalle');
    function update() {
      const active = favoritosActuales().includes(a.id);
      favBtn.textContent = active ? '♥ Quitar de favoritos' : '♡ Guardar en favoritos';
    }
    update();
    favBtn.addEventListener('click', () => {
      let favs = favoritosActuales();
      favs = favs.includes(a.id) ? favs.filter(x => x !== a.id) : [...favs,a.id];
      save(KEY_FAVORITOS, favs); update();
    });
    const related = document.getElementById('relacionados');
    if (related) {
      related.innerHTML = anuncios.filter(x => x.id !== a.id && x.cats.some(c => a.cats.includes(c))).slice(0,3).map(x=>tarjeta(x)).join('');
      conectarAudio(related); conectarFavoritos(related);
    }
  }


  function renderOferta() {
    const box = document.getElementById('oferta-anuncio');
    if (!box) return;
    const params = new URLSearchParams(location.search);
    const id = params.get('anuncio');
    const index = anuncios.findIndex(item => item.id === id);
    const a = anuncios[index >= 0 ? index : 0];
    const category = a.cats && a.cats[0] ? a.cats[0] : 'Anuncios';
    // Precios de ejemplo ajustados a rangos habituales del mercado peruano.
    // Cada producto conserva su propio precio y unidad; no se calcula al azar.
    const precios = {
      "laptop": { actual: 2899.00, anterior: 3199.00, etiqueta: "Precio referencial" },
      "smartphone": { actual: 1199.00, anterior: 1399.00, etiqueta: "Precio referencial" },
      "audifonos": { actual: 169.90, anterior: 199.90, etiqueta: "Precio referencial" },
      "reloj": { actual: 229.90, anterior: 269.90, etiqueta: "Precio referencial" },
      "tablet": { actual: 899.00, anterior: 999.00, etiqueta: "Precio referencial" },
      "camara": { actual: 1899.00, anterior: 2199.00, etiqueta: "Precio referencial" },
      "ropa": { actual: 79.90, anterior: 99.90, etiqueta: "Precio referencial" },
      "zapatillas": { actual: 219.90, anterior: 259.90, etiqueta: "Precio referencial" },
      "chaqueta": { actual: 49.90, anterior: 59.90, etiqueta: "Precio referencial" },
      "mochila": { actual: 119.90, anterior: 149.90, etiqueta: "Precio referencial" },
      "gafas": { actual: 89.90, anterior: 109.90, etiqueta: "Precio referencial" },
      "bolso": { actual: 159.90, anterior: 189.90, etiqueta: "Precio referencial" },
      "burger": { actual: 24.90, anterior: 29.90, etiqueta: "Precio por combo" },
      "pizza": { actual: 39.90, anterior: 46.90, etiqueta: "Precio referencial" },
      "tacos": { actual: 22.90, anterior: 27.90, etiqueta: "Precio por porción" },
      "sushi": { actual: 42.90, anterior: 49.90, etiqueta: "Precio por combo" },
      "cafe": { actual: 10.90, anterior: 13.90, etiqueta: "Precio por bebida" },
      "postres": { actual: 16.90, anterior: 19.90, etiqueta: "Precio por porción" },
      "camiseta": { actual: 69.90, anterior: 84.90, etiqueta: "Precio referencial" },
      "balon": { actual: 79.90, anterior: 94.90, etiqueta: "Precio referencial" },
      "raqueta": { actual: 189.90, anterior: 229.90, etiqueta: "Precio referencial" },
      "pesas": { actual: 129.90, anterior: 159.90, etiqueta: "Precio por par" },
      "bicicleta": { actual: 1199.00, anterior: 1399.00, etiqueta: "Precio referencial" },
      "patines": { actual: 59.90, anterior: 69.90, etiqueta: "Precio por envase" },
      "vuelos": { actual: 3890.00, anterior: 4290.00, etiqueta: "Desde / por persona" },
      "hotel": { actual: 1190.00, anterior: 1390.00, etiqueta: "Paquete referencial / por persona" },
      "tour": { actual: 3290.00, anterior: 3690.00, etiqueta: "Paquete referencial / por persona" },
      "maleta": { actual: 2490.00, anterior: 2790.00, etiqueta: "Paquete referencial / por persona" },
      "guia": { actual: 2690.00, anterior: 2990.00, etiqueta: "Paquete referencial / por persona" },
      "mochila-aventura": { actual: 4590.00, anterior: 4990.00, etiqueta: "Paquete referencial / por persona" },
      "sofa": { actual: 1499.00, anterior: 1799.00, etiqueta: "Precio referencial" },
      "lampara": { actual: 1399.00, anterior: 1599.00, etiqueta: "Precio referencial" },
      "aspiradora": { actual: 2199.00, anterior: 2499.00, etiqueta: "Precio referencial" },
      "cafetera": { actual: 1099.00, anterior: 1299.00, etiqueta: "Precio referencial" },
      "cojines": { actual: 299.90, anterior: 349.90, etiqueta: "Precio referencial" },
      "repisas": { actual: 79.90, anterior: 99.90, etiqueta: "Precio referencial" },
      "colchoneta": { actual: 149.90, anterior: 179.90, etiqueta: "Precio referencial" },
      "balanza": { actual: 89.90, anterior: 109.90, etiqueta: "Precio referencial" },
      "botella": { actual: 39.90, anterior: 49.90, etiqueta: "Precio referencial" },
      "vitaminas": { actual: 49.90, anterior: 59.90, etiqueta: "Precio referencial" },
      "yoga": { actual: 99.90, anterior: 129.90, etiqueta: "Precio referencial" },
      "masajeador": { actual: 179.90, anterior: 219.90, etiqueta: "Precio referencial" },
      "consola": { actual: 2199.00, anterior: 2499.00, etiqueta: "Precio referencial" },
      "juegos": { actual: 299.90, anterior: 349.90, etiqueta: "Precio referencial" },
      "streaming": { actual: 29.90, anterior: 39.90, etiqueta: "Mensual" },
      "proyector": { actual: 149.90, anterior: 179.90, etiqueta: "Precio referencial" },
      "microfono": { actual: 189.00, anterior: 229.00, etiqueta: "Desde" },
      "karaoke": { actual: 24.90, anterior: 29.90, etiqueta: "Entrada referencial" },
    };
    const precio = precios[a.id] || { actual: 49.90, anterior: 59.90, etiqueta: 'Precio referencial' };
    const discount = Math.round((1 - precio.actual / precio.anterior) * 100);
    const offerPrice = precio.actual.toFixed(2);
    const basePrice = precio.anterior.toFixed(2);
    const features = (a.caracteristicas || []).map(item => `<li>${item}</li>`).join('');
    document.title = 'AdVibe - Oferta ' + a.nombre;
    const backUrl = `detalle.html?anuncio=${encodeURIComponent(a.id)}`;
    const promoText = `Oferta especial de ${category.toLowerCase()}`;
    box.innerHTML = `
      <section class="offer-hero">
        <div class="offer-image-wrap"><img class="offer-image" src="img/${a.img}" alt="${a.nombre}"></div>
        <div class="offer-copy">
          <span class="offer-kicker">${promoText}</span>
          <h1>${a.nombre}</h1>
          <p>${a.detalle || a.desc}</p>
          <div class="offer-price-panel">
            <span class="offer-discount">-${discount}%</span>
            <div><small>${precio.etiqueta} · Perú</small><strong>S/ ${offerPrice}</strong><del>S/ ${basePrice}</del></div>
          </div>
          <p class="offer-note">Precio referencial de demostración para AdVibe. Puede variar según marca, tienda, presentación, temporada o disponibilidad; no es una cotización ni una oferta vigente.</p>
          <a class="btn t offer-back" href="${backUrl}">Volver al anuncio</a>
        </div>
      </section>
      <section class="offer-information">
        <h2>¿Qué ofrece ${a.nombre}?</h2>
        <p>${a.desc} ${a.detalle || ''}</p>
        <h2>Características destacadas</h2>
        <ul class="feat">${features}</ul>
        <div class="offer-benefit">
          <strong>Una oferta pensada para ti</strong>
          <p>Revisa los detalles del anuncio, compara sus características y guarda tu favorito para encontrarlo fácilmente después.</p>
        </div>
      </section>`;
    const back = document.querySelector('.top .back');
    if (back) back.href = backUrl;
  }

  // Preferencias de tamaño
  const fs = localStorage.getItem('av-fs') || '16';
  document.documentElement.style.fontSize = fs + 'px';
  document.querySelectorAll('.sizes button').forEach(btn => {
    btn.classList.toggle('on', btn.dataset.s === fs);
    btn.addEventListener('click', () => {
      localStorage.setItem('av-fs', btn.dataset.s);
      document.documentElement.style.fontSize = btn.dataset.s + 'px';
      document.querySelectorAll('.sizes button').forEach(b => b.classList.toggle('on', b === btn));
    });
  });

  // Selector de intereses
  const interestButtons = document.querySelectorAll('.pick .chip[data-category]');
  if (interestButtons.length) {
    const current = interesesActuales();
    interestButtons.forEach(btn => {
      btn.classList.toggle('on', current.includes(btn.dataset.category));
      btn.addEventListener('click', () => btn.classList.toggle('on'));
    });
    const continueBtn = document.getElementById('guardar-intereses');
    if (continueBtn) continueBtn.addEventListener('click', event => {
      const selected = Array.from(interestButtons).filter(b=>b.classList.contains('on')).map(b=>b.dataset.category);
      if (!selected.length) {
        event.preventDefault();
        alert('Selecciona al menos una categoría para continuar.');
        return;
      }
      save(KEY_INTERESES, selected);
    });
  }

  // Audio toggle
  const audioSwitch = document.getElementById('audio');
  if (audioSwitch) {
    audioSwitch.checked = localStorage.getItem('av-audio') !== 'off';
    audioSwitch.addEventListener('change', () => localStorage.setItem('av-audio', audioSwitch.checked ? 'on' : 'off'));
  }

  // Notificaciones toggle
  const notif = document.getElementById('notificaciones');
  if (notif) {
    notif.checked = localStorage.getItem('av-notificaciones') !== 'off';
    notif.addEventListener('change', () => {
      localStorage.setItem('av-notificaciones', notif.checked ? 'on' : 'off');
      // Al desactivar, oculta inmediatamente cualquier aviso visible.
      if (!notif.checked) {
        const toast = document.getElementById('notification-toast');
        if (toast) toast.classList.remove('is-visible');
        if (window.advibeToastTimer) window.clearTimeout(window.advibeToastTimer);
      }
    });
  }

  // Buscador: filtra la página actual sin enviar al usuario a otra sección.
  const searchInputs = document.querySelectorAll('.top input[type="search"], .qs');
  const initialQuery = new URLSearchParams(location.search).get('q') || '';

  function filtrarPaginaActual(value) {
    const term = norm(value.trim());
    // Explorar tiene secciones que se generan desde el catálogo.
    if (document.getElementById('anuncios-explorar')) {
      renderExplorar(value);
      applyLanguage();
      return;
    }
    // En Inicio, Favoritos y Detalle se filtran las tarjetas que ya están en pantalla.
    document.querySelectorAll('main .card').forEach(card => {
      const text = norm(card.innerText || card.textContent || '');
      card.style.display = !term || text.includes(term) ? '' : 'none';
    });
    // Las tiras de imágenes no tienen texto completo; se ocultan mientras se busca.
    document.querySelectorAll('main .strip, main #anuncios-recientes').forEach(strip => {
      strip.style.display = term ? 'none' : '';
    });
  }

  searchInputs.forEach(input => {
    input.value = initialQuery;
    input.addEventListener('input', () => {
      searchInputs.forEach(other => {
        if (other !== input) other.value = input.value;
      });
      filtrarPaginaActual(input.value);
    });
  });

  // Filtros de categorías en Explorar
  document.querySelectorAll('.category-filter').forEach(btn => {
    btn.addEventListener('click', () => {
      const same = window.advibeCategoryFilter === btn.dataset.filter;
      window.advibeCategoryFilter = same ? '' : btn.dataset.filter;
      document.querySelectorAll('.category-filter').forEach(b=>b.classList.toggle('on', !same && b===btn));
      const search = document.querySelector('.qs');
      renderExplorar(search ? search.value : '');
      applyLanguage();
    });
  });

  // Idioma: cambia los textos de todas las páginas y conserva la elección.
  const KEY_LANGUAGE = 'av-language';
  const translations = {
    'Datos personales':'Personal details','Completa tu país y edad para personalizar tu perfil.':'Add your country and age to personalize your profile.','País':'Country','Escribe tu país':'Enter your country','Edad':'Age','Escribe tu edad':'Enter your age','Guardar datos':'Save details','Datos del perfil guardados.':'Profile details saved.','Escribe un país y una edad válida (1–120).':'Enter a country and a valid age (1–120).',
    'Nombre de usuario':'Username','Escribe el nombre que quieres que aparezca en AdVibe.':'Enter the name you want to appear in AdVibe.','Tu nombre':'Your name','Guardar nombre':'Save name','Nombre guardado correctamente.':'Name saved successfully.','Escribe un nombre antes de guardar.':'Please enter a name.',
    'AdVibe - Inicio':'AdVibe - Home','AdVibe - Intereses':'AdVibe - Interests','AdVibe - Explorar':'AdVibe - Explore','AdVibe - Favoritos':'AdVibe - Favorites','AdVibe - Perfil':'AdVibe - Profile','AdVibe - Detalle':'AdVibe - Ad details',
    'Buscar anuncios...':'Search ads...','Buscar anuncios, marcas o categorías...':'Search ads, brands or categories...','Buscar anuncios':'Search ads',
    'Inicio':'Home','Explorar':'Explore','Favoritos':'Favorites','Perfil':'Profile','Detalle del anuncio':'Ad details',
    '¡Hola, Usuario!':'Hello, User!','Aquí tienes anuncios especiales para ti.':'Here are special ads for you.','Para ti':'For you','20% en tecnología':'20% off technology','Ofertas por tiempo limitado en audio, relojes y laptops.':'Limited-time offers on audio, watches and laptops.','Ofertas del día':'Deals of the day',
    'Elige tus intereses':'Choose your interests','Selecciona las categorías que más te gustan para ver mejores anuncios.':'Select the categories you like most to see better ads.','Continuar ›':'Continue ›','← Volver':'← Back',
    'Explorar anuncios':'Explore ads','Categorías':'Categories','Anuncios populares':'Popular ads','Anuncios recientes':'Recent ads','Más para descubrir':'More to discover',
    '♡ Mis favoritos':'♡ My favorites','Aquí están los anuncios que guardaste.':'Here are the ads you saved.','¿Buscas más?':'Looking for more?','Explora nuevos anuncios':'Explore new ads','Aún no tienes anuncios guardados. Explora y presiona ♡ para agregarlos.':'You have no saved ads yet. Explore and tap ♡ to add them.','No se encontraron anuncios.':'No ads found.','No hay más anuncios para mostrar.':'There are no more ads to show.',
    '👤 Mi perfil':'👤 My profile','Ajusta la app a tu gusto.':'Customize the app to your liking.','Audio de anuncios':'Ad audio','Activa o desactiva el sonido.':'Turn sound on or off.','Tamaño de texto':'Text size','Elige cómo quieres ver el texto.':'Choose how you want text to appear.','Notificaciones':'Notifications','Recibe novedades y ofertas.':'Receive updates and offers.','Mis intereses':'My interests','Gestiona tus categorías.':'Manage your categories.','Idioma':'Language','Selecciona el idioma de la aplicación.':'Choose the app language.','Español':'Spanish','Ayuda y soporte':'Help and support','Preguntas frecuentes.':'Frequently asked questions.','Preguntas frecuentes y contacto.':'Frequently asked questions and contact.','Centro de ayuda':'Help Center','Encuentra respuestas sobre el uso de AdVibe.':'Find answers about using AdVibe.','¿En qué podemos ayudarte?':'How can we help you?','Revisa las preguntas frecuentes o envíanos tu consulta.':'Browse the frequently asked questions or send us your question.','Preguntas frecuentes':'Frequently asked questions','¿Cómo selecciono mis intereses?':'How do I select my interests?','Entra a Perfil, pulsa Mis intereses, marca las categorías que te gustan y presiona Continuar. AdVibe mostrará anuncios relacionados.':'Go to Profile, select My interests, choose the categories you like, and press Continue. AdVibe will show related ads.','¿Cuántos anuncios aparecen por categoría?':'How many ads appear per category?','Se muestran hasta seis anuncios por cada categoría seleccionada. Si eliges dos categorías, verás hasta doce anuncios.':'Up to six ads are shown for each selected category. If you choose two categories, you will see up to twelve ads.','¿Cómo guardo o quito un favorito?':'How do I save or remove a favorite?','Pulsa el corazón de una tarjeta para guardar el anuncio. Vuelve a pulsarlo para quitarlo. Puedes revisar tus anuncios en Favoritos.':'Tap the heart on a card to save the ad. Tap it again to remove it. You can review your ads in Favorites.','¿Cómo cambio el idioma?':'How do I change the language?','Ve a Perfil, abre Idioma y selecciona Español o English. La preferencia se guarda automáticamente.':'Go to Profile, open Language, and select Español or English. Your preference is saved automatically.','¿Cómo funciona el buscador?':'How does search work?','Escribe el nombre de un producto o una palabra en el buscador. Los resultados se filtran dentro de la sección en la que estás.':'Type a product name or keyword in the search bar. Results are filtered within the section you are viewing.','¿Puedo desactivar el sonido?':'Can I turn off the sound?','Sí. En Perfil, apaga la opción Audio de anuncios. Puedes volver a activarla cuando quieras.':'Yes. In Profile, turn off Ad audio. You can turn it back on whenever you like.','No encontramos preguntas que coincidan.':'No matching questions were found.','¿Necesitas más ayuda?':'Need more help?','Déjanos tu consulta. Te mostraremos una confirmación para que sepas que quedó registrada en esta demostración.':'Send us your question. We will show a confirmation that it was recorded in this demo.','Tu nombre':'Your name','Escribe tu nombre':'Enter your name','Correo electrónico':'Email address','Tema de consulta':'Topic','Selecciona un tema':'Select a topic','Cuenta y perfil':'Account and profile','Anuncios y favoritos':'Ads and favorites','Idioma y configuración':'Language and settings','Otro':'Other','Describe tu consulta':'Describe your question','Cuéntanos cómo podemos ayudarte...':'Tell us how we can help...','Enviar consulta':'Send question','¡Gracias! Tu consulta quedó registrada en esta demostración.':'Thank you! Your question has been recorded in this demo.','Cerrar sesión':'Log out','Notificaciones':'Notifications','Borrar todas':'Clear all','Todavía no tienes notificaciones.':'You do not have any notifications yet.','Borrar notificación':'Delete notification','Nuevo anuncio: ':'New ad: ',
    'Descubre anuncios interactivos y ofertas pensadas para ti.':'Discover interactive ads and offers made for you.','Comenzar ›':'Get started ›','Guardar en favoritos':'Save to favorites','Quitar de favoritos':'Remove from favorites','Ver oferta ↗':'View offer ↗','Características':'Features','Opiniones':'Reviews','Anuncios relacionados':'Related ads','Suela ligera con amortiguación':'Lightweight cushioned sole','Tela transpirable':'Breathable fabric','Disponible en 3 colores':'Available in 3 colors','Envío gratis desde 99 soles':'Free shipping on orders over 99 soles','★★★★★ Muy cómodas para correr.':'★★★★★ Very comfortable for running.','★★★★☆ Buen precio y calidad.':'★★★★☆ Good price and quality.','Diseño práctico':'Practical design','Buena calidad':'Good quality','Fácil de usar':'Easy to use','Ideal para tu día a día':'Ideal for everyday use','Todavía no has seleccionado intereses.':'You have not selected any interests yet.','Elige tus categorías aquí.':'Choose your categories here.','Selecciona al menos una categoría para continuar.':'Select at least one category to continue.',
    '💻 Tecnología':'💻 Technology','👕 Moda':'👕 Fashion','🍔 Comida':'🍔 Food','⚽ Deportes':'⚽ Sports','✈️ Viajes':'✈️ Travel','🏠 Hogar':'🏠 Home','❤️ Salud':'❤️ Health','🎮 Entretenimiento':'🎮 Entertainment',
    'Zapatillas Runner Pro':'Runner Pro Sneakers','Comodidad y rendimiento en cada paso.':'Comfort and performance with every step.','Audífonos Wave':'Wave Headphones','Sonido de alta calidad y gran comodidad.':'High-quality sound and great comfort.','Reloj Chrono Smart':'Chrono Smart Watch','Elegancia y control de tu día en la muñeca.':'Elegance and control of your day on your wrist.','Consola Game X':'Game X Console','Vive la mejor experiencia de juego.':'Enjoy the ultimate gaming experience.','Ropa Urbana':'Urban Clothing','Estilo y comodidad para ti.':'Style and comfort for you.','Laptop Ultra':'Ultra Laptop','Potencia ligera para trabajar y crear.':'Lightweight power to work and create.','Burger House':'Burger House','Sabor casero, listo en minutos.':'Homemade flavor, ready in minutes.','Cámara Vlog Z':'Vlog Z Camera','Graba en 4K donde quieras.':'Record in 4K wherever you go.',
    'Tablet Nova':'Nova Tablet','Estudia, dibuja y trabaja desde cualquier lugar.':'Study, draw and work from anywhere.','Gafas Solaris':'Solaris Sunglasses','Un estilo moderno para cada ocasión.':'A modern style for every occasion.','Mochila Nómada':'Nomad Backpack','Espacio y estilo para acompañarte.':'Space and style to go with you.','Chaqueta Street':'Street Jacket','Diseño urbano para destacar.':'Urban design that stands out.','Bolso Elegance':'Elegance Handbag','Un complemento práctico y moderno.':'A practical, modern accessory.','Gorra Urban':'Urban Cap','Completa tu estilo todos los días.':'Complete your style every day.',
    'Pizza Napoli':'Napoli Pizza','Una deliciosa pizza para compartir.':'A delicious pizza to share.','Sushi Zen':'Zen Sushi','Disfruta una combinación de sabores.':'Enjoy a combination of flavors.','Café Aroma':'Aroma Coffee','El mejor momento comienza con un café.':'The best moments start with coffee.','Tacos Mexicanos':'Mexican Tacos','Una explosión de sabor en cada bocado.':'An explosion of flavor in every bite.','Dulce Tentación':'Sweet Temptation','Postres para endulzar tu día.':'Desserts to sweeten your day.','Pollería El Buen Sabor':'El Buen Sabor Chicken','Pollo a la brasa para disfrutar en familia.':'Rotisserie chicken to enjoy with family.','Heladería Frozen':'Frozen Ice Cream','Refresca tus días con nuevos sabores.':'Refresh your days with new flavors.',
    'Balón Pro':'Pro Soccer Ball','Mejora tu juego en cada partido.':'Improve your game in every match.','Bicicleta Trail X':'Trail X Bicycle','Explora nuevos caminos y rutas.':'Explore new paths and routes.','Pesas Fit Set':'Fit Set Weights','Entrena desde casa y alcanza tus metas.':'Work out at home and reach your goals.','Raqueta Power':'Power Racket','Precisión y potencia para tu próximo partido.':'Precision and power for your next match.','Casco Sport':'Sport Helmet','Protección para tus recorridos y entrenamientos.':'Protection for your rides and workouts.','Patines Urban':'Urban Skates','Muévete y disfruta cada recorrido.':'Get moving and enjoy every ride.',
    'Vuelos Cielo Azul':'Blue Sky Flights','Descubre nuevos destinos y aventuras.':'Discover new destinations and adventures.','Hotel Playa Azul':'Playa Azul Hotel','Descansa frente al mar y disfruta tus vacaciones.':'Relax by the sea and enjoy your vacation.','Tour Aventura Andes':'Andes Adventure Tour','Conoce paisajes increíbles.':'Discover incredible landscapes.','Maleta Viajera':'Travel Suitcase','Prepara tu equipaje para tu próxima aventura.':'Pack for your next adventure.','Guía Viajera':'Travel Guide','Planea tus recorridos y descubre nuevos lugares.':'Plan your trips and discover new places.','Mochila Adventure':'Adventure Backpack','Lleva lo necesario para tus escapadas.':'Carry what you need for your getaways.',
    'Sofá Confort':'Comfort Sofa','Comodidad y diseño para tu sala.':'Comfort and design for your living room.','Lámpara Luz Cálida':'Warm Light Lamp','Dale un ambiente acogedor a tu hogar.':'Give your home a cozy atmosphere.','Robot Clean':'Clean Robot','Mantén tus espacios limpios fácilmente.':'Keep your spaces clean with ease.','Cafetera Home':'Home Coffee Maker','Prepara tu café favorito en casa.':'Make your favorite coffee at home.','Cojines Soft':'Soft Cushions','Un toque cómodo y moderno para tu hogar.':'A comfortable, modern touch for your home.','Repisas Deco':'Deco Shelves','Organiza tus espacios con un toque moderno.':'Organize your spaces with a modern touch.',
    'Balanza Smart Fit':'Smart Fit Scale','Controla tu progreso y cuida tu bienestar.':'Track your progress and take care of your well-being.','Vitaminas Vida+':'Vida+ Vitamins','Complementa tu rutina de bienestar.':'Complement your wellness routine.','Mat Yoga Comfort':'Comfort Yoga Mat','Encuentra comodidad en tus ejercicios.':'Find comfort in your workouts.','Botella Hidratante':'Hydration Bottle','Mantente hidratado durante el día.':'Stay hydrated throughout the day.','Masajeador Relax':'Relax Massager','Disfruta un momento de descanso en casa.':'Enjoy a moment of relaxation at home.','Colchoneta Active':'Active Exercise Mat','Comodidad para estiramientos y ejercicios diarios.':'Comfort for daily stretching and exercise.',
    'Streaming Max':'Max Streaming','Películas y series para disfrutar.':'Movies and shows to enjoy.','Juegos de Mesa Fun':'Fun Board Games','Diversión para compartir con amigos.':'Fun to share with friends.','Proyector Cinema':'Cinema Projector','Convierte tu espacio en un cine.':'Turn your space into a movie theater.','Micrófono Studio':'Studio Microphone','Graba y comparte tus mejores contenidos.':'Record and share your best content.','Karaoke Party':'Karaoke Party','Canta y diviértete con tus amigos.':'Sing and have fun with your friends.','Parlante Boom':'Boom Speaker','Disfruta tu música favorita con gran sonido.':'Enjoy your favorite music with great sound.'
  };
  Object.assign(translations, {
    'Smartphone Pro':'Smartphone Pro','Tablet Nova':'Nova Tablet','Gorra Street':'Street Cap','Mochila Nómada':'Nomad Backpack','Gafas Solaris':'Solaris Sunglasses','Reloj Clásico':'Classic Watch',
    'Pollo Crispy':'Crispy Chicken','Postres Sweet':'Sweet Desserts','Camiseta Fútbol':'Football Jersey','Balón Pro':'Pro Soccer Ball','Zapatillas Deportivas':'Sports Sneakers','Mancuernas Fit':'Fit Dumbbells','Bicicleta MTB':'MTB Bicycle','Suplemento Fit':'Fit Supplement',
    'Islas de Grecia':'Greek Islands','Machu Picchu':'Machu Picchu','Patagonia':'Patagonia','Miami Beach':'Miami Beach','Tour a París':'Paris Tour','Tokio':'Tokyo',
    'Sofá Confort':'Comfort Sofa','Smart TV 4K':'4K Smart TV','Refrigeradora Inverter':'Inverter Refrigerator','Lavadora Automática':'Automatic Washer','Cafetera Express':'Espresso Maker','Lámpara LED':'LED Lamp',
    'Smartband Salud':'Health Smartband','Balanza Inteligente':'Smart Scale','Botella Hidratante':'Hydration Bottle','Vitaminas Plus':'Plus Vitamins','Kit de Yoga':'Yoga Kit','Masajeador Eléctrico':'Electric Massager',
    'GTA 6':'GTA 6','Streaming Premium':'Premium Streaming','Parlante Bluetooth':'Bluetooth Speaker','Boleto de Concierto':'Concert Ticket','Evento de Cine':'Movie Event',
    'Camiseta Fútbol':'Football Jersey','Tour a París':'Paris Tour'
  });
  const reverseTranslations = Object.fromEntries(Object.entries(translations).map(([es,en])=>[en,es]));
  function currentLanguage(){ return localStorage.getItem(KEY_LANGUAGE) === 'en' ? 'en' : 'es'; }
  function translateText(value, lang){
    const clean = value.trim();
    if (!clean) return value;
    const translated = lang === 'en' ? (translations[clean] || clean) : (reverseTranslations[clean] || clean);
    return value.replace(clean, translated);
  }
  function applyLanguage(){
    const lang = currentLanguage();
    document.documentElement.lang = lang;
    document.title = translateText(document.title, lang);
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes=[]; while(walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => { node.nodeValue = translateText(node.nodeValue, lang); });
    document.querySelectorAll('input[placeholder],input[aria-label],button[aria-label],img[alt]').forEach(el=>{
      ['placeholder','aria-label','alt'].forEach(attr=>{ if(el.hasAttribute(attr)) el.setAttribute(attr, translateText(el.getAttribute(attr), lang)); });
    });
    const select=document.getElementById('language-select');
    if(select) select.value=lang;
    updateHomeGreeting();
    if (typeof updateUserMiniCard === 'function') updateUserMiniCard();
    if (typeof renderCountryOptions === 'function') renderCountryOptions();
    const nameStatus = document.getElementById('profile-name-status');
    if (nameStatus && nameStatus.textContent) nameStatus.textContent = getProfileName() ? (lang === 'en' ? 'Name saved successfully.' : 'Nombre guardado correctamente.') : '';
  }
  // Nombre personalizado: se conserva entre páginas y recargas.
  const KEY_PROFILE_NAME = 'av-profile-name';
  function getProfileName(){ return (localStorage.getItem(KEY_PROFILE_NAME) || '').trim(); }
  function updateHomeGreeting(){
    const greeting = document.getElementById('home-greeting');
    if (!greeting) return;
    const name = getProfileName();
    const lang = currentLanguage();
    greeting.textContent = lang === 'en'
      ? (name ? `Hello, ${name}!` : 'Hello, User!')
      : (name ? `¡Hola, ${name}!` : '¡Hola, Usuario!');
  }
  const profileNameInput = document.getElementById('profile-name');
  const saveProfileNameButton = document.getElementById('save-profile-name');
  const profileNameStatus = document.getElementById('profile-name-status');
  if (profileNameInput) {
    profileNameInput.value = getProfileName();
    if (saveProfileNameButton) saveProfileNameButton.addEventListener('click', () => {
      const name = profileNameInput.value.trim().replace(/\s+/g, ' ');
      if (!name) {
        if (profileNameStatus) profileNameStatus.textContent = currentLanguage() === 'en' ? 'Please enter a name.' : 'Escribe un nombre antes de guardar.';
        profileNameInput.focus();
        return;
      }
      localStorage.setItem(KEY_PROFILE_NAME, name.slice(0,30));
      profileNameInput.value = name.slice(0,30);
      if (profileNameStatus) profileNameStatus.textContent = currentLanguage() === 'en' ? 'Name saved successfully.' : 'Nombre guardado correctamente.';
      updateHomeGreeting();
      updateUserMiniCard();
    });
  }
  updateHomeGreeting();

  // Datos personales y tarjeta rápida del icono de usuario.
  const KEY_PROFILE_COUNTRY = 'av-profile-country-v2';
  try { localStorage.removeItem('av-profile-country'); } catch (e) {}
  const KEY_PROFILE_AGE = 'av-profile-age-v2';
  try { localStorage.removeItem('av-profile-age'); } catch (e) {}
  const countryInput = document.getElementById('profile-country');
  const ageInput = document.getElementById('profile-age');
  const saveDetailsButton = document.getElementById('save-profile-details');
  const detailsStatus = document.getElementById('profile-details-status');
  function getProfileCountry(){ return (localStorage.getItem(KEY_PROFILE_COUNTRY) || '').trim(); }
  function countryFlag(code){ return /^[A-Z]{2}$/.test(code) ? [...code].map(ch=>String.fromCodePoint(ch.charCodeAt(0)+127397)).join('') : ''; }
  function countryName(code){
    if (!code) return '';
    const lang = currentLanguage();
    try { return new Intl.DisplayNames([lang === 'en' ? 'en' : 'es'], {type:'region'}).of(code) || code; }
    catch(e){ const opt = countryInput && countryInput.querySelector('option[value="'+code+'"]'); return opt ? opt.dataset.country : code; }
  }
  function renderCountryOptions(){
    if (!countryInput) return;
    const lang = currentLanguage();
    const first = lang === 'en' ? '🌍 Select your country' : '🌍 Selecciona tu país';
    countryInput.options[0].textContent = first;
    Array.from(countryInput.options).slice(1).forEach(opt=>{
      const name = countryName(opt.value);
      opt.textContent = countryFlag(opt.value)+' '+name;
    });
  }
  function getProfileAge(){ return (localStorage.getItem(KEY_PROFILE_AGE) || '').trim(); }
  if (countryInput) {
    const savedCountry = getProfileCountry();
    // Migra el texto libre de versiones anteriores al código ISO cuando coincide.
    if (savedCountry && savedCountry.length !== 2) {
      const match = Array.from(countryInput.options).find(o => o.dataset.country && o.dataset.country.toLowerCase() === savedCountry.toLowerCase());
      if (match) localStorage.setItem(KEY_PROFILE_COUNTRY, match.value);
    }
    countryInput.value = getProfileCountry();
    renderCountryOptions();
  }
  if (ageInput) ageInput.value = getProfileAge();
  if (saveDetailsButton) saveDetailsButton.addEventListener('click', () => {
    const country = countryInput ? countryInput.value : '';
    const age = ageInput ? ageInput.value.trim() : '';
    const validAge = age === '' || (Number.isInteger(Number(age)) && Number(age) >= 1 && Number(age) <= 120);
    if (!validAge) {
      if (detailsStatus) detailsStatus.textContent = currentLanguage() === 'en' ? 'Enter an age from 1 to 120.' : 'Escribe una edad entre 1 y 120.';
      if (ageInput) ageInput.focus();
      return;
    }
    localStorage.setItem(KEY_PROFILE_COUNTRY, country);
    localStorage.setItem(KEY_PROFILE_AGE, age);
    if (detailsStatus) detailsStatus.textContent = currentLanguage() === 'en' ? 'Personal details saved.' : 'Datos personales guardados.';
    updateUserMiniCard();
  });
  function updateUserMiniCard(){
    const name = getProfileName();
    const nameEl = document.getElementById('user-mini-name');
    const ageEl = document.getElementById('user-mini-age');
    const countryEl = document.getElementById('user-mini-country');
    const title = document.querySelector('[data-user-card-title]');
    const ageLabel = document.querySelector('[data-user-label-age]');
    const countryLabel = document.querySelector('[data-user-label-country]');
    const en = currentLanguage() === 'en';
    if (nameEl) nameEl.textContent = name || (en ? 'User' : 'Usuario');
    if (ageEl) ageEl.textContent = getProfileAge() ? (getProfileAge() + (en ? ' years' : ' años')) : '—';
    if (countryEl) { const code=getProfileCountry(); countryEl.textContent = code ? countryFlag(code)+' '+countryName(code) : '—'; }
    if (title) title.textContent = en ? 'User information' : 'Mi información';
    if (ageLabel) ageLabel.textContent = en ? 'Age' : 'Edad';
    if (countryLabel) countryLabel.textContent = en ? 'Country' : 'País';
  }
  const userCardToggle = document.getElementById('user-card-toggle');
  const userMiniCard = document.getElementById('user-mini-card');
  const userCardClose = document.getElementById('user-card-close');
  function setUserCardOpen(open){
    if (!userMiniCard || !userCardToggle) return;
    userMiniCard.hidden = !open;
    userCardToggle.setAttribute('aria-expanded', String(open));
    if (open) updateUserMiniCard();
  }
  if (userCardToggle) userCardToggle.addEventListener('click', () => setUserCardOpen(userMiniCard.hidden));
  if (userCardClose) userCardClose.addEventListener('click', () => setUserCardOpen(false));
  document.addEventListener('click', event => {
    if (userMiniCard && !userMiniCard.hidden && !userMiniCard.contains(event.target) && !userCardToggle.contains(event.target)) setUserCardOpen(false);
  });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') setUserCardOpen(false); });
  updateUserMiniCard();

  const languageSelect=document.getElementById('language-select');
  if(languageSelect){
    languageSelect.value=currentLanguage();
    languageSelect.addEventListener('change',()=>{
      localStorage.setItem(KEY_LANGUAGE, languageSelect.value);
      applyLanguage();
    });
  }

  // Centro de ayuda: búsqueda de preguntas frecuentes y formulario de demostración.
  const helpSearch = document.getElementById('help-search');
  const faqItems = Array.from(document.querySelectorAll('.faq-item'));
  const faqEmpty = document.getElementById('faq-empty');
  if (helpSearch) {
    helpSearch.addEventListener('input', () => {
      const term = norm(helpSearch.value);
      let visible = 0;
      faqItems.forEach(item => {
        const match = !term || norm(item.textContent).includes(term);
        item.hidden = !match;
        if (match) visible++;
      });
      if (faqEmpty) faqEmpty.hidden = visible !== 0;
    });
  }
  const supportForm = document.getElementById('support-form');
  if (supportForm) {
    supportForm.addEventListener('submit', event => {
      event.preventDefault();
      if (!supportForm.reportValidity()) return;
      const confirmation = document.getElementById('support-confirmation');
      if (confirmation) confirmation.hidden = false;
      supportForm.reset();
    });
  }

  // Centro de notificaciones: una notificación aleatoria cada 4 minutos.
  // Cada aviso caduca exactamente 2 horas después de su propia creación.
  const KEY_NOTIFICATIONS = 'av-notification-items';
  const KEY_NOTIFICATION_LAST = 'av-notification-last-created';
  const NOTIFICATION_INTERVAL = 4 * 60 * 1000;
  const NOTIFICATION_LIFETIME = 2 * 60 * 60 * 1000;
  const notificationBell = document.getElementById('notification-bell');

  function readNotifications() {
    const items = get(KEY_NOTIFICATIONS, []);
    return Array.isArray(items) ? items : [];
  }
  function cleanExpiredNotifications() {
    const now = Date.now();
    const active = readNotifications().filter(item => item && Number(item.createdAt) && now - Number(item.createdAt) < NOTIFICATION_LIFETIME);
    save(KEY_NOTIFICATIONS, active);
    return active;
  }
  function notificationTranslation(text) {
    if (currentLanguage() === 'en') return translations[text] || text;
    return reverseTranslations[text] || text;
  }
  function notificationTime(createdAt) {
    const minutes = Math.max(0, Math.floor((Date.now() - createdAt) / 60000));
    if (currentLanguage() === 'en') return minutes < 1 ? 'Just now' : `${minutes} min ago`;
    return minutes < 1 ? 'Ahora' : `Hace ${minutes} min`;
  }
  function renderNotificationPanel() {
    if (!notificationBell) return;
    let panel = document.getElementById('notification-panel');
    if (!panel) {
      panel = document.createElement('section');
      panel.className = 'notification-panel';
      panel.id = 'notification-panel';
      panel.hidden = true;
      panel.setAttribute('aria-label', 'Centro de notificaciones');
      panel.innerHTML = '<div class="notification-panel-head"><h2 data-notification-heading>Notificaciones</h2><button type="button" class="notification-clear-all" id="notification-clear-all">Borrar todas</button></div><div class="notification-list" id="notification-list"></div>';
      document.body.appendChild(panel);
      panel.querySelector('#notification-clear-all').addEventListener('click', () => {
        save(KEY_NOTIFICATIONS, []);
        renderNotificationPanel();
      });
    }
    const items = cleanExpiredNotifications().sort((a,b) => b.createdAt - a.createdAt);
    const list = panel.querySelector('#notification-list');
    const heading = panel.querySelector('[data-notification-heading]');
    const clearAll = panel.querySelector('#notification-clear-all');
    heading.textContent = notificationTranslation('Notificaciones');
    clearAll.textContent = notificationTranslation('Borrar todas');
    if (!items.length) {
      list.innerHTML = `<div class="notification-empty">${notificationTranslation('Todavía no tienes notificaciones.')}</div>`;
    } else {
      list.innerHTML = items.map(item => `<article class="notification-item"><a class="notification-item-content" href="explorar.html?anuncio=${encodeURIComponent(item.adId || '')}"><strong>${escapeHTML(notificationTranslation(item.title))}</strong><p>${escapeHTML(notificationTranslation(item.desc))}</p><span class="notification-time">${notificationTime(item.createdAt)}</span></a><button type="button" class="notification-delete" data-delete-notification="${item.id}" aria-label="${notificationTranslation('Borrar notificación')}">×</button></article>`).join('');
      list.querySelectorAll('[data-delete-notification]').forEach(btn => btn.addEventListener('click', () => {
        const updated = readNotifications().filter(item => item.id !== btn.dataset.deleteNotification);
        save(KEY_NOTIFICATIONS, updated);
        renderNotificationPanel();
      }));
    }
    const count = document.getElementById('notification-count');
    if (count) {
      count.textContent = String(items.length);
      count.hidden = items.length === 0;
    }
  }
  function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  }
  // Aviso emergente: aparece arriba y al centro durante 4 segundos.
  // Solo se muestra cuando las notificaciones están activadas.
  function showNotificationToast(item) {
    // Los avisos emergentes solo se muestran en Explorar y Favoritos.
    const isExploreOrFavorites = Boolean(document.getElementById('anuncios-explorar') || document.getElementById('lista-favoritos'));
    if (!isExploreOrFavorites || localStorage.getItem('av-notificaciones') === 'off') return;
    let toast = document.getElementById('notification-toast');
    if (!toast) {
      toast = document.createElement('aside');
      toast.id = 'notification-toast';
      toast.className = 'notification-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    if (window.advibeToastTimer) window.clearTimeout(window.advibeToastTimer);
    toast.innerHTML = `<a class="notification-toast-copy" href="explorar.html?anuncio=${encodeURIComponent(item.adId || '')}"><strong>${escapeHTML(notificationTranslation(item.title))}</strong><span>${escapeHTML(notificationTranslation(item.desc))}</span></a><button type="button" class="notification-toast-close" aria-label="${currentLanguage() === 'en' ? 'Dismiss notification' : 'Cerrar aviso'}">×</button>`;
    toast.classList.remove('is-visible');
    // Reinicia la animación incluso si llega otro aviso mientras el anterior está visible.
    void toast.offsetWidth;
    toast.classList.add('is-visible');
    toast.querySelector('.notification-toast-close').addEventListener('click', () => {
      toast.classList.remove('is-visible');
      if (window.advibeToastTimer) window.clearTimeout(window.advibeToastTimer);
    });
    window.advibeToastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 5000);
  }
  function createRandomNotification() {
    if (!anuncios.length) return;
    const ad = anuncios[Math.floor(Math.random() * anuncios.length)];
    const item = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2,8)}`,
      adId: ad.id,
      title: `Nuevo anuncio: ${ad.nombre}`,
      desc: ad.desc,
      createdAt: Date.now()
    };
    const items = cleanExpiredNotifications();
    items.push(item);
    save(KEY_NOTIFICATIONS, items);
    localStorage.setItem(KEY_NOTIFICATION_LAST, String(item.createdAt));
    renderNotificationPanel();
    showNotificationToast(item);
  }
  function checkNotificationSchedule() {
    cleanExpiredNotifications();
    // La preferencia controla solo el aviso emergente; el centro de la campanita
    // sigue recibiendo notificaciones aunque el usuario desactive los avisos.
    let last = Number(localStorage.getItem(KEY_NOTIFICATION_LAST));
    if (!last) {
      localStorage.setItem(KEY_NOTIFICATION_LAST, String(Date.now()));
    } else if (Date.now() - last >= NOTIFICATION_INTERVAL) {
      // Si la pestaña estuvo cerrada, genera solo un aviso al volver; no una ráfaga.
      createRandomNotification();
    }
    renderNotificationPanel();
  }
  if (notificationBell) {
    renderNotificationPanel();
    notificationBell.addEventListener('click', () => {
      const panel = document.getElementById('notification-panel');
      const willOpen = panel.hidden;
      panel.hidden = !willOpen;
      notificationBell.setAttribute('aria-expanded', String(willOpen));
      if (willOpen) renderNotificationPanel();
    });
    document.addEventListener('click', event => {
      const panel = document.getElementById('notification-panel');
      if (panel && !panel.hidden && !panel.contains(event.target) && !notificationBell.contains(event.target)) {
        panel.hidden = true;
        notificationBell.setAttribute('aria-expanded','false');
      }
    });
    checkNotificationSchedule();
    window.setInterval(checkNotificationSchedule, 15000);
    window.addEventListener('storage', event => {
      if ([KEY_NOTIFICATIONS, KEY_NOTIFICATION_LAST, 'av-notificaciones'].includes(event.key)) renderNotificationPanel();
    });
  }

  prepararAudioContinuo();
  renderParaTi();
  renderExplorar(initialQuery);
  renderFavoritos();
  renderDetalle();
  renderOferta();
  applyLanguage();
  if (initialQuery && !document.getElementById('anuncios-explorar')) filtrarPaginaActual(initialQuery);
  conectarAudio();
  conectarFavoritos();
})();
