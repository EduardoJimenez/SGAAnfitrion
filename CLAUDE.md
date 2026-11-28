# CLAUDE.md

Guía para Claude Code (claude.ai/code) al trabajar en este repositorio.

## Qué es esto

`@sga/anfitrion`: el **contrato de anfitrión** de la familia SGA. Un plugin es un Web Component
con su propio Angular (hoy, la caja de SGAComercio). Un anfitrión (SGATribuWeb, el agente de caja,
un shell autónomo o cualquier sistema, aunque no sea Angular) lo carga con `import()` y se comunica
con él solo por el DOM. Es neutral: no pertenece a ninguna aplicación. El porqué y las mediciones
que decidieron el Web Component sobre Native Federation, en `c:\SGA\SGAComercio\docs\CONCEPTO.md`.

Todo en español, como el resto de la familia.

## Comandos

```powershell
npm install
npm run build        # tsc: dist/index.js y dist/index.d.ts
```

## Reglas

- **Cada aplicación sigue operando sola.** Ser anfitrión o plugin se agrega, nunca se exige: un
  anfitrión sin plugins funciona igual que antes, un plugin que no carga solo quita su entrada del
  menú, y una aplicación que expone pantallas como plugin conserva su propia URL, su inicio de
  sesión y su despliegue.
- **Tres partes, solo por el DOM:** valores que cambian como propiedades del elemento
  (`PropiedadesPlugin`), avisos del plugin como eventos (`EventosPlugin`) y servicios fijos como
  un objeto de funciones (`ServiciosAnfitrion`). **Sin señales de Angular** en el contrato: cada
  lado tiene su propio Angular y una señal de uno no le avisa nada al otro.
- **El anfitrión es dueño de la URL.** El plugin recibe su `subruta` y pide navegar con el evento
  `navegar`; no monta un router propio sobre la URL.
- **Solo crece con campos opcionales.** Quitar o cambiar un campo rompe a los plugins publicados;
  un cambio incompatible sube `VERSION_CONTRATO`.
- **Sin credenciales.** La sesión viaja en la cookie del anfitrión; el contrato nunca entrega una
  llave ni un token.
- Solo tipos y constantes: nada de lógica de negocio ni de dependencias en tiempo de ejecución.
