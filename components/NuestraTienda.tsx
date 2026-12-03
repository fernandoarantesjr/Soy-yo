import { site } from "@/content/site";
import { Laurel } from "./icons";
import { Reveal } from "./Reveal";

/**
 * El bloque de texto corrido.
 *
 * Es lo que la referencia que eligió la tienda (riocopamoda.com.br) hace en su
 * sección "NOSSA LOJA", y es lo que más le falta a esta página: hasta acá casi
 * no hay texto, y Google encuentra un negocio por las palabras escritas en la
 * página, no por las fotos.
 *
 * Las palabras de acá son las que la gente escribe en el buscador — souvenirs,
 * recuerdos, remeras, artesanía, ñandutí, Encarnación, Itapúa. Nada inventado:
 * ni cantidad de reseñas ni premios. Eso llega cuando exista la ficha de Google.
 */
export function NuestraTienda() {
  return (
    <section className="border-t border-line px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <Laurel className="text-gold/70" />
          <span className="eyebrow mt-5 block text-gold">Nuestra tienda</span>
          <h2 className="mt-3 font-display text-[clamp(1.75rem,4vw,2.75rem)] leading-[1] font-light tracking-[-0.04em] text-fg">
            Un pedacito del Paraguay{" "}
            <span className="font-extrabold text-gold">en cada detalle</span>
          </h2>

          <div className="mt-7 flex flex-col gap-5 text-[1.0625rem] leading-relaxed font-light text-fg/70">
            <p>
              <strong className="font-semibold text-fg">{site.name}</strong> es una
              tienda de souvenirs y recuerdos en el centro de {site.address.city},{" "}
              {site.address.region}. Acá vas a encontrar remeras y remeritas
              paraguayas, gorras bordadas, llaveros de cuero, banderas, cerámica para
              el tereré, artesanía en madera y en ñandutí, aromaterapia y regalos
              para llevar.
            </p>
            <p>
              Trabajamos con productos hechos en Paraguay, inspirados en nuestra
              fauna, nuestra flora y nuestros paisajes. Cada pieza se elige pensando
              en quien quiere llevarse algo de acá — para regalar, o para que la casa
              tenga un pedacito de este país.
            </p>
            <p>
              Estamos sobre {site.address.street}, a pasos del centro de{" "}
              {site.address.city}. Atendemos de lunes a sábado, y por WhatsApp todos
              los días. Si venís de paso por la ciudad, pasá a vernos: es el lugar
              para llevarte el Paraguay en la valija.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
