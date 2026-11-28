/**
 * Contrato de anfitrión de la familia SGA.
 *
 * Un anfitrión (SGATribuWeb, el agente de caja, un shell autónomo) carga plugins
 * de otras aplicaciones SGA con Native Federation y les entrega este contrato
 * por inyección, con el token `CONTRATO_ANFITRION`. El plugin no conoce a su
 * anfitrión: todo lo que necesita de él lo pide aquí.
 *
 * Este paquete se comparte entre el anfitrión y los plugins (`shared` de
 * Native Federation): si cada lado tuviera su propia copia, el token sería
 * otro objeto y el plugin no encontraría lo que el anfitrión le provee.
 *
 * El contrato solo crece con campos opcionales; quitar o cambiar uno rompe a
 * los plugins publicados. `version` dice cuál habla el anfitrión.
 */
import { InjectionToken, type Signal } from '@angular/core';

/** Versión del contrato que implementa el anfitrión. */
export const VERSION_CONTRATO = 1;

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

/** Lo que un plugin puede pedirle al anfitrión que haga. */
export type AccionAnfitrion = 'ver' | 'emitir' | 'administrar';

export interface ContratoAnfitrion {
  version: number;
  /** Nombre visible del anfitrión ("SGATribu Web"). */
  nombre: string;
  usuario: Signal<UsuarioAnfitrion | null>;
  /** `null` mientras no haya una empresa elegida. */
  empresa: Signal<EmpresaAnfitrion | null>;
  /** `true` con el modo oscuro del anfitrión encendido. */
  oscuro: Signal<boolean>;
  /** Si el usuario conectado puede hacer esa acción en la empresa activa. */
  puede(accion: AccionAnfitrion): boolean;
  /**
   * Navega a una ruta del anfitrión o del propio plugin. Una ruta relativa
   * (sin `/` al inicio) es del plugin.
   */
  navegar(ruta: string): void;
  /**
   * URL absoluta de una ruta de la API del anfitrión. La sesión viaja en la
   * cookie del anfitrión: el plugin nunca recibe credenciales.
   */
  urlApi(ruta: string): string;
}

/** Token con el que el anfitrión provee el contrato y el plugin lo inyecta. */
export const CONTRATO_ANFITRION = new InjectionToken<ContratoAnfitrion>('CONTRATO_ANFITRION');

/**
 * Lo que expone cada plugin en su `federation.config.js` bajo `./plugin`:
 * sus rutas, que el anfitrión monta debajo de la suya.
 */
export interface DescripcionPlugin {
  /** Identificador estable (`comercio`). */
  id: string;
  /** Nombre visible en el menú del anfitrión. */
  nombre: string;
  /** Versión mínima del contrato que el plugin necesita. */
  versionContrato: number;
}
