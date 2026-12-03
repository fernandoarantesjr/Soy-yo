import type { Diccionario } from "./types";

/** Español — el idioma de la tienda y el que manda si no hay otro. */
export const es: Diccionario = {
  htmlLang: "es",
  ogLocale: "es_PY",
  nombre: "Español",
  corto: "ES",

  meta: {
    titulo: "Soy Yo · Souvenirs y recuerdos paraguayos en Encarnación",
    descripcion:
      "Camisetas, gorras, llaveros, cerámica y artesanía paraguaya. Tienda de souvenirs en el centro de Encarnación, Itapúa.",
    keywords: [
      "souvenirs Encarnación",
      "recuerdos Paraguay",
      "camisetas paraguayas",
      "artesanía paraguaya",
      "ñandutí",
      "regalos Paraguay",
    ],
  },

  nav: {
    menu: "Menú",
    inicio: "Inicio",
    dondeEstamos: "Dónde estamos",
    contacto: "Contacto",
    hacerPedido: "Hacer un pedido",
    pedir: "Pedir",
    abrirMenu: "Abrir menú",
    cerrarMenu: "Cerrar menú",
    idioma: "Idioma",
    irAInicio: "{tienda} — inicio",
  },

  hero: {
    subtitulo: "Tienda de souvenirs en {ciudad}",
    frases: [
      "Recuerdos que nos representan.",
      "Llevá contigo lo mejor de nuestro país.",
      "Productos hechos en Paraguay, inspirados en la fauna, la flora y el paisaje.",
    ],
    verCategorias: "Ver qué tenemos",
    escribinos: "Escribinos",
    nuestraPuerta: "Nuestra puerta",
    porDentro: "Por dentro",
    faltaFachada: "Foto de la fachada",
    faltaInterior: "Foto del interior",
    altFachada: "{tienda} — la fachada de la tienda en {ciudad}",
    altInterior: "{tienda} — el interior de la tienda",
    recorridoInterior: "Recorrido por el interior de {tienda}",
    dondeEstamos: "Dónde estamos",
    horario: "Horario",
    seguinos: "Seguinos",
    horarioCorto: "Lun a sáb · 09–13 / 15–19",
  },

  categorias: {
    eyebrow: "Nuestras categorías",
    tituloA: "Lo que vas a encontrar",
    tituloB: "en la tienda",
    bajada: "Las mismas ocho del cartel. Entrá en cualquiera para ver fotos.",
  },

  tienda: {
    eyebrow: "Nuestra tienda",
    tituloA: "Un pedacito del Paraguay",
    tituloB: "en cada detalle",
    p1: "{tienda} es una tienda de souvenirs y recuerdos en el centro de {ciudad}, {region}. Acá vas a encontrar camisetas y remeras paraguayas, gorras bordadas, llaveros de cuero, pines, cerámica para el tereré, arte ñandutí, banderas y aromaterapia paraguaya.",
    p2: "Estamos sobre {calle}, en el centro de {ciudad}, de lunes a sábado. Todo lo que tenemos está hecho en Paraguay e inspirado en nuestra fauna, nuestra flora y nuestros paisajes. Si venís de paso por la ciudad, pasá a vernos.",
  },

  visitanos: {
    eyebrow: "Visitanos",
    titulo: "Estamos en el centro de {ciudad}",
    direccion: "Dirección",
    comoLlegar: "Cómo llegar",
    horarioAtencion: "Horario de atención",
    consultar: "Consultar por WhatsApp",
    mapaTitulo: "Ubicación de {tienda} en {ciudad}",
    dias: {
      semana: "Lunes a viernes",
      sabado: "Sábado",
      domingo: "Domingo",
      cerrado: "Cerrado",
    },
  },

  canales: {
    eyebrow: "Catálogo actualizado",
    titulo: "Lo que tenemos hoy está en nuestras redes",
    bajada:
      "Las fotos de acá son una muestra. El surtido cambia seguido, así que el catálogo completo y al día lo subimos a nuestros canales — escribinos y te contamos qué hay ahora.",
    whatsappDetalle: "Te pasamos fotos y precios al toque",
    instagramDetalle: "{handle}",
    facebookDetalle: "Catálogo completo",
  },

  contacto: {
    eyebrow: "Contacto",
    tituloA: "Escribinos por donde te quede",
    tituloB: "más cómodo",
    bajada:
      "El catálogo actualizado está en nuestras redes — el surtido cambia seguido y ahí lo subimos primero.",
    whatsappDetalle: "Te respondemos todos los días",
    facebookDetalle: "{tienda}",
  },

  categoria: {
    migas: "Migas de pan",
    consultarPor: "Consultar por {categoria}",
    seAbreWhatsApp: "Se abre WhatsApp con el mensaje ya escrito.",
    seguiMirando: "Seguí mirando",
    sinFotos1:
      "Todavía no subimos fotos de {categoria} a la web, pero sí las tenemos en la tienda.",
    sinFotos2: "Escribinos y te mandamos fotos de lo que hay hoy, o mirá nuestras redes.",
  },

  galeria: {
    fotoAnterior: "Foto anterior",
    fotoSiguiente: "Foto siguiente",
    foto: "Foto {n}",
    altFoto: "{categoria} — foto {n} de {total}",
  },

  footer: {
    escribinosWhatsApp: "Escribinos por WhatsApp",
    seguinosInstagram: "Seguinos en Instagram, {handle}",
    seguinosFacebook: "Seguinos en Facebook, {tienda}",
    hechoEn: "© {tienda}. Hecho en Paraguay 🇵🇾",
  },

  whatsapp: {
    general: "¡Hola {tienda}! 👋 Vi la web y quería hacer una consulta.",
    categoria: "¡Hola {tienda}! 👋 Vi la web y quería consultar por {categoria}. ¿Qué tenés disponible?",
  },

  comun: {
    abreWhatsApp: "Abre WhatsApp en una pestaña nueva",
    tagline: "Recuerdos que nos representan",
    cambiarTema: "Cambiar entre modo claro y oscuro",
  },

  categoriasTexto: {
    camisetas: {
      nombre: "Camisetas",
      titulo: "Camisetas y remeras paraguayas",
      descripcion:
        "Camisetas estampadas con la bandera y diseños de nuestra fauna, y remeritas para los más chicos.",
      blurb: "Estampadas, de todos los talles.",
    },
    gorras: {
      nombre: "Gorras",
      titulo: "Gorras y kepis del Paraguay",
      descripcion:
        "Gorras bordadas con la bandera y el nombre del Paraguay, en rojo, azul, azul marino y blanco.",
      blurb: "Bordadas, en cuatro colores.",
    },
    llaveros: {
      nombre: "Llaveros",
      titulo: "Llaveros de cuero del Paraguay",
      descripcion:
        "Llaveros de cuero grabados con Encarnación y el Paraguay. El recuerdo más fácil de llevar.",
      blurb: "De cuero, con grabado.",
    },
    pines: {
      nombre: "Pines",
      titulo: "Pines del Paraguay",
      descripcion:
        "Pines con la bandera y símbolos paraguayos, en varios tamaños. Para la mochila, el saco o la gorra.",
      blurb: "Chiquitos, para llevar puestos.",
    },
    ceramica: {
      nombre: "Cerámica",
      titulo: "Cerámica paraguaya y piezas para el tereré",
      descripcion:
        "Cántaros, guampas y piezas de cerámica paraguaya, para el tereré y para decorar la casa.",
      blurb: "Para el tereré y para la casa.",
    },
    "arte-nanduti": {
      nombre: "Arte ñandutí",
      titulo: "Arte ñandutí, el encaje paraguayo",
      descripcion:
        "Piezas en ñandutí, el encaje tejido a mano que es el arte más reconocible del Paraguay.",
      blurb: "Tejido a mano, hilo por hilo.",
    },
    banderas: {
      nombre: "Banderas",
      titulo: "Banderas y banderines del Paraguay",
      descripcion:
        "Banderas y banderines paraguayos, para la casa, el auto y la cancha.",
      blurb: "Para la casa y la cancha.",
    },
    aromaterapia: {
      nombre: "Aromaterapia",
      titulo: "Aromaterapia paraguaya",
      descripcion: "Aceites, sahumerios y aromas paraguayos para perfumar la casa.",
      blurb: "Aromas para la casa.",
    },
  },
};
