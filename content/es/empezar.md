---
title: Instalar Kinquiria en Linux y empezar a usarlo
description: Instala Kinquiria en Linux, crea tu primer proyecto e importa tu bibliografía. Software libre para la investigación científica, en español.
h1: Empezar con Kinquiria
name: Empezar
lead: Escribes unos comandos una sola vez. Después es una aplicación como cualquier otra, y está en español.
short: Instálalo, crea un proyecto y trae tu bibliografía.
updated: 2026-12-24
order: 41
next: /es/extraer-datos-de-una-grafica
also: /help/get-started
---

> Kinquiria es una versión temprana. Funciona en Linux, se arranca desde su código y poca gente lo ha usado en una investigación real. Guarda una copia de tu trabajo.

## 1. Instálalo

Necesitas [Git](https://git-scm.com/), [Node.js](https://nodejs.org/) 22.19 o posterior y [pnpm](https://pnpm.io/installation) 11. En una terminal:

```
git clone https://github.com/efirvida/kinquiria.git
cd kinquiria
pnpm install
pnpm ui
```

La primera vez tarda más, porque se construye la aplicación y se descarga lo que necesita. Después, `pnpm ui` la abre. El idioma se cambia en los ajustes, en la apariencia.

## 2. Crea un proyecto

Un proyecto es una carpeta de tu ordenador. Tus artículos, datos, cuadernos y manuscritos se quedan en ella, como archivos normales. Kinquiria guarda sus registros en una carpeta oculta, `.kinquiria`.

## 3. Trae tu bibliografía

Importa un archivo `.bib`, que casi todos los gestores de referencias exportan, o una carpeta de PDF. Si aún no tienes nada, busca en OpenAlex, Crossref, arXiv, Semantic Scholar y PubMed a la vez.

!shot library | La biblioteca, con la lista de artículos y los detalles de uno | La biblioteca. Las capturas de esta web están en inglés; la aplicación, también en español.

## 4. Sigue por donde quieras

- *Leer:* subraya, escribe notas y convierte tablas en CSV y ecuaciones en LaTeX.
- *Analizar:* cuadernos de Jupyter y scripts, con un entorno para cada proyecto.
- *Defender:* escribe cada resultado como una afirmación, con lo que la apoya y lo que la contradice.
- *Escribir:* un editor de LaTeX con el PDF al lado, las citas de tu biblioteca y una comprobación antes de enviar.

El agente de IA es opcional. Se conecta con tu propia cuenta o clave, y lo que trabaja con él se envía a ese proveedor. No hay servidor de Kinquiria.

## Si algo falla

[Cuéntanos](https://github.com/efirvida/kinquiria/issues/new/choose) qué hiciste, qué esperabas y qué pasó. Puedes escribir en español. Lo que escribas ahí es público: no incluyas datos ni textos sin publicar.

La [ayuda completa](/help) está por ahora en inglés.
