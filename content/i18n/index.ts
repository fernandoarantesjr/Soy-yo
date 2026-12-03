import { de } from "./de";
import { en } from "./en";
import { es } from "./es";
import { pt } from "./pt";
import type { Diccionario, Idioma } from "./types";

const diccionarios: Record<Idioma, Diccionario> = { es, pt, en, de };

/**
 * El diccionario de un idioma.
 *
 * Los cuatro comparten el tipo `Diccionario`, así que si a uno le falta una
 * clave el build no pasa. Es la red que evita que una traducción quede a medias
 * sin que nadie se entere.
 */
export function getDiccionario(lang: Idioma): Diccionario {
  return diccionarios[lang];
}

export {
  IDIOMAS,
  IDIOMA_POR_DEFECTO,
  esIdioma,
  fmt,
  type Diccionario,
  type Idioma,
  type TextoCategoria,
} from "./types";
