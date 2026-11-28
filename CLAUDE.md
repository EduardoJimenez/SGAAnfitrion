# CLAUDE.md

Guía para Claude Code (claude.ai/code) al trabajar en este repositorio.

## Qué es esto

`@sga/anfitrion`: el **contrato de anfitrión** de la familia SGA. Un anfitrión (hoy SGATribuWeb;
después el agente de caja y el shell autónomo de SGAComercio) carga plugins de otras aplicaciones
SGA con Native Federation y les entrega este contrato por inyección (`CONTRATO_ANFITRION`). Es
neutral: no pertenece a ninguna aplicación. El porqué, en `c:\SGA\SGAComercio\docs\CONCEPTO.md`.

Todo en español, como el resto de la familia.

## Comandos

```powershell
npm install
npm run build        # tsc: dist/index.js y dist/index.d.ts
```

Cada anfitrión y cada plugin lo instalan como dependencia local
(`"@sga/anfitrion": "file:../../SGAAnfitrion"`) y Native Federation lo comparte entre los dos lados.

## Reglas

- **Un solo paquete compartido.** Si el anfitrión y el plugin tuvieran copias distintas, el token
  sería otro objeto y el plugin no recibiría nada. Por eso va en `shared` de los dos
  `federation.config.js`, con `singleton: true`.
- **Solo crece con campos opcionales.** Quitar o cambiar un campo rompe a los plugins publicados;
  un cambio incompatible sube `VERSION_CONTRATO` y el anfitrión rechaza al plugin que pida una
  versión que no habla.
- **Sin credenciales.** La sesión viaja en la cookie del anfitrión; el contrato nunca entrega una
  llave ni un token.
- Solo tipos y el token: nada de lógica de negocio ni de llamadas a la API.
