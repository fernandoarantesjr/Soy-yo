import type { CategoriaSlug } from "@/content/categorias";

/**
 * Los cuatro idiomas del sitio.
 *
 * La tienda está en la frontera: buena parte de quien compra souvenirs en
 * Encarnación cruza el puente desde Brasil, y en Paraguay hay colonia y turismo
 * alemán. Cada idioma tiene su URL propia porque el objetivo del sitio es
 * aparecer en la búsqueda, y se busca en el idioma de uno.
 */
export const IDIOMAS = ["es", "pt", "en", "de"] as const;

export type Idioma = (typeof IDIOMAS)[number];

/** El idioma del dominio pelado: `/` redirige acá. */
export const IDIOMA_POR_DEFECTO: Idioma = "es";

export function esIdioma(valor: string): valor is Idioma {
  return (IDIOMAS as readonly string[]).includes(valor);
}

/**
 * Reemplaza `{clave}` por su valor.
 *
 * Los textos guardan huecos en vez de funciones para que el diccionario siga
 * siendo datos: se puede leer, comparar y traducir sin mirar código.
 */
export function fmt(plantilla: string, valores: Record<string, string | number>) {
  return plantilla.replace(/\{(\w+)\}/g, (_, clave: string) =>
    valores[clave] !== undefined ? String(valores[clave]) : `{${clave}}`,
  );
}

export type TextoCategoria = {
  /** Nombre corto: el del menú y el del icono. */
  nombre: string;
  /** Título de la página, el que lee Google. */
  titulo: string;
  /** Descripción para Google y para el encabezado. */
  descripcion: string;
  /** Una línea suelta. */
  blurb: string;
};

export type Diccionario = {
  /** Para `<html lang>`. */
  htmlLang: string;
  /** Para Open Graph. */
  ogLocale: string;
  /** El nombre del idioma en su propio idioma, para el selector. */
  nombre: string;
  /** Las dos letras del botón del selector. */
  corto: string;

  meta: {
    titulo: string;
    descripcion: string;
    keywords: string[];
  };

  nav: {
    menu: string;
    inicio: string;
    dondeEstamos: string;
    contacto: string;
    hacerPedido: string;
    pedir: string;
    abrirMenu: string;
    cerrarMenu: string;
    idioma: string;
    irAInicio: string;
  };

  hero: {
    subtitulo: string;
    frases: [string, string, string];
    verCategorias: string;
    escribinos: string;
    nuestraPuerta: string;
    porDentro: string;
    faltaFachada: string;
    faltaInterior: string;
    altFachada: string;
    altInterior: string;
    recorridoInterior: string;
    dondeEstamos: string;
    seguinos: string;
  };

  categorias: {
    eyebrow: string;
    tituloA: string;
    tituloB: string;
    bajada: string;
  };

  tienda: {
    eyebrow: string;
    tituloA: string;
    tituloB: string;
    p1: string;
    p2: string;
  };

  visitanos: {
    eyebrow: string;
    titulo: string;
    direccion: string;
    comoLlegar: string;
    /** El título del bloque de horarios. */
    horarios: string;
    /** Por qué no hay horario fijo acá. Lo dijo la tienda: cambia con la
     *  temporada y con los eventos de la ciudad, y lo avisan en sus redes. */
    horariosTexto: string;
    consultar: string;
    mapaTitulo: string;
  };

  canales: {
    eyebrow: string;
    titulo: string;
    bajada: string;
    whatsappDetalle: string;
    instagramDetalle: string;
    facebookDetalle: string;
  };

  contacto: {
    eyebrow: string;
    tituloA: string;
    tituloB: string;
    bajada: string;
    whatsappDetalle: string;
    facebookDetalle: string;
  };

  categoria: {
    migas: string;
    consultarPor: string;
    seAbreWhatsApp: string;
    seguiMirando: string;
    sinFotos1: string;
    sinFotos2: string;
  };

  galeria: {
    fotoAnterior: string;
    fotoSiguiente: string;
    foto: string;
    altFoto: string;
  };

  footer: {
    escribinosWhatsApp: string;
    seguinosInstagram: string;
    seguinosFacebook: string;
    hechoEn: string;
  };

  /** Los mensajes que se abren en WhatsApp, ya escritos. */
  whatsapp: {
    general: string;
    categoria: string;
  };

  comun: {
    abreWhatsApp: string;
    tagline: string;
    cambiarTema: string;
  };

  /** Los textos de las ocho categorías del cartel. */
  categoriasTexto: Record<CategoriaSlug, TextoCategoria>;
};
