// Une los textos de cada sección del panel en un único objeto para las plantillas.
import type { ImageMetadata } from 'astro';
import general from './general.json';
import portada from './portada.json';
import perfil from './perfil.json';
import proyectos from './proyectos.json';
import trayectoria from './trayectoria.json';
import contacto from './contacto.json';

const site = { ...general, ...portada, ...perfil, ...proyectos, ...trayectoria, ...contacto };
export default site;

// Las fotos se suben desde el panel a src/assets y se guardan por nombre de archivo.
const fotos = import.meta.glob<{ default: ImageMetadata }>('../assets/*.{jpg,jpeg,png,webp,avif}', { eager: true });
export function foto(nombre: string, porDefecto: string): ImageMetadata {
  const limpio = (nombre || '').split('/').pop();
  return (fotos[`../assets/${limpio}`] ?? fotos[`../assets/${porDefecto}`]).default;
}
