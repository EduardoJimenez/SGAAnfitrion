/**
 * Contrato de anfitrión de la familia SGA.
 *
 * Un plugin es un Web Component (por ejemplo `<sga-comercio>`) con su propio
 * Angular. El anfitrión (SGATribuWeb, el agente de caja, un shell autónomo o
 * un sistema que ni siquiera sea Angular) lo carga con `import()` y se
 * comunica con él solo por el DOM, en tres partes:
 *
 * 1. **Valores que cambian** (`PropiedadesPlugin`): el anfitrión los escribe
 *    como propiedades del elemento cada vez que cambian (en Angular, dentro de
 *    un `effect`); en el plugin son `input()`, o sea señales.
 * 2. **Avisos del plugin** (`EventosPlugin`): eventos del DOM (`CustomEvent`)
 *    que el anfitrión escucha; en el plugin son `output()`.
 * 3. **Servicios fijos** (`ServiciosAnfitrion`): un objeto de funciones que el
 *    anfitrión entrega una vez.
 *
 * No hay señales de Angular en el contrato: cada lado tiene su propio Angular
 * y una señal de uno no le avisa nada al otro.
 *
 * El contrato solo crece con campos opcionales; quitar o cambiar uno rompe a
 * los plugins publicados. Un cambio incompatible sube `VERSION_CONTRATO`.
 */

/** Versión del contrato. La 1 (con Native Federation) se descartó. */
export const VERSION_CONTRATO = 2;

/** Quien está conectado en el anfitrión. */
export interface UsuarioAnfitrion {
  id: number;
  /** Como se le muestra a la persona. */
  nombre: string;
  /** El rol tal como lo nombra el anfitrión (`operador`, `lector`...). */
  rol: string;
}

/** La empresa con la que se está trabajando. */
export interface EmpresaAnfitrion {
  id: number;
  nombre: string;
  /** Cédula física o jurídica. */
  identificacion: string;
}

/** Lo que el plugin puede preguntar si el usuario tiene permitido. */
export type AccionAnfitrion = 'ver' | 'emitir' | 'administrar';

/** Parte 3: lo que el anfitrión ofrece y no cambia mientras el plugin vive. */
export interface ServiciosAnfitrion {
  /** Versión del contrato que habla el anfitrión. */
  version: number;
  /** Nombre visible del anfitrión ("SGATribu Web"). */
  nombre: string;
  /** Si el usuario conectado puede hacer esa acción en la empresa activa. */
  puede(accion: AccionAnfitrion): boolean;
  /**
   * URL absoluta de una ruta de la API del anfitrión, relativa a su raíz (sin el
   * prefijo `/api/v1`: `/empresas/2/...`). La sesión viaja en la
   * cookie del anfitrión: el plugin nunca recibe credenciales.
   */
  urlApi(ruta: string): string;
}

/**
 * Parte 1: propiedades que el anfitrión escribe en el elemento. Las que
 * cambian se vuelven a escribir en cada cambio.
 */
export interface PropiedadesPlugin {
  servicios: ServiciosAnfitrion;
  usuario: UsuarioAnfitrion | null;
  /** `null` mientras no haya una empresa elegida. */
  empresa: EmpresaAnfitrion | null;
  /** `true` con el modo oscuro del anfitrión encendido. */
  oscuro: boolean;
  /**
   * El ambiente con el que el anfitrión emite: pruebas (`test`) o producción (`prod`). Opcional:
   * un plugin que emite no lo hace mientras el anfitrión no lo diga, para no emitir en producción
   * por descuido.
   */
  ambiente?: 'test' | 'prod';
  /**
   * La parte de la URL que le toca al plugin (`caja`, `articulos/15`). El
   * anfitrión es dueño de la URL: el plugin no usa un router propio sobre ella.
   */
  subruta: string;
}

/** Parte 2: eventos que emite el plugin, con lo que lleva cada `detail`. */
export interface EventosPlugin {
  /**
   * Pide navegar. Una ruta relativa (sin `/` al inicio) es una subruta del
   * plugin; una absoluta es del anfitrión.
   */
  navegar: string;
}

/** El elemento de un plugin, visto desde el anfitrión. */
export type ElementoPlugin = HTMLElement & Partial<PropiedadesPlugin>;

/** Cómo se describe un plugin para que un anfitrión lo cargue. */
export interface DescripcionPlugin {
  /** Identificador estable (`comercio`). */
  id: string;
  /** Nombre visible en el menú del anfitrión. */
  nombre: string;
  /** Etiqueta del Web Component (`sga-comercio`). */
  etiqueta: string;
  /** URL del módulo que registra el elemento al importarse. */
  url: string;
  /** Versión mínima del contrato que el plugin necesita. */
  versionContrato: number;
}
