import Link from "next/link";
import { categoriasActivas } from "@/content/categorias";

/**
 * El menú vertical del boceto — la lista que la tienda dibujó al costado,
 * fuera del recuadro.
 *
 * Solo aparece de `lg` para arriba: una columna al costado no existe en 375px.
 * En el celular navegan la fila de iconos y el menú del header.
 */
export function MenuCategorias({ activo }: { activo?: string }) {
  const categorias = categoriasActivas();

  return (
    <nav aria-label="Categorías" className="hidden lg:block">
      <div className="sticky top-28">
        <span className="eyebrow block text-gold">Menú</span>
        <ul className="mt-5 flex flex-col gap-1">
          {categorias.map((c) => {
            const esActiva = c.slug === activo;
            return (
              <li key={c.slug}>
                <Link
                  href={`/categoria/${c.slug}`}
                  aria-current={esActiva ? "page" : undefined}
                  className={`block py-1.5 font-display text-[1.0625rem] tracking-[-0.02em] transition-colors ${
                    esActiva
                      ? "font-bold text-gold"
                      : "font-light text-fg/75 hover:text-gold-bright"
                  }`}
                >
                  {c.nombre}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
