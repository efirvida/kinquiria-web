---
title: Extraer datos de una gráfica (imagen o PDF), paso a paso
description: Cómo sacar los números de una gráfica de un artículo: herramientas gratuitas, ejes lineales y logarítmicos, qué error tiene y cómo citarlo.
h1: Cómo extraer los datos de una gráfica
name: Extraer datos de una gráfica
lead: Tienes una figura y necesitas sus números. Son unos diez minutos, y sale bien si cuidas tres cosas: los ejes, los puntos que se tapan y el error.
short: Herramientas gratuitas, escalas logarítmicas, error y cita.
updated: 2026-12-24
order: 42
next: /es/empezar
also: /guides/extract-data-from-graph-image
---

## Antes de empezar

*Busca los datos.* Mira el material suplementario y el repositorio que cite el artículo, y escribe a los autores. Un número que te den ellos es mejor que cualquiera que puedas leer.

*Consigue la mejor imagen.* Amplía la figura en el PDF todo lo que puedas antes de copiarla. Si la gráfica está dibujada con líneas y no pegada como una foto, se puede leer casi con exactitud.

## Los pasos, con cualquier herramienta

1. *Abre la imagen.*
2. *Fija los ejes.* Marca en cada uno dos puntos cuyo valor conozcas, lo más separados posible. Usa las marcas, no los extremos de la línea.
3. *Di qué escala es.* Es el error más común. Si las marcas van 10, 100, 1000 a la misma distancia, es logarítmica.
4. *Marca los puntos,* una serie cada vez. A mano si son pocos y por color si son muchos.
5. *Comprueba.* Dibuja lo que has sacado encima del original y busca un valor que el artículo mencione en el texto.
6. *Exporta* a CSV, con el nombre y la unidad de cada columna. Excel lo abre sin problema.

## Qué error tiene

En un eje lineal, equivocarse en un píxel es

```
error = (valor final − valor inicial) / píxeles entre los dos
```

Si un eje va de 0 a 500 MPa en 340 píxeles, cada píxel son 1,5 MPa.

En un eje logarítmico el error es un *porcentaje*, igual en todo el eje. Con cuatro décadas en 528 píxeles, un píxel es 10^(4/528) = 1,018, es decir, un 1,8 %.

Suma lo que dudas al buscar el centro de la marca, que suele ser uno o dos píxeles más. Dilo, y no escribas más cifras de las que tienes.

## Qué herramienta usar

| Herramienta | Para qué | Ten en cuenta |
|---|---|---|
| [WebPlotDigitizer](https://automeris.io/) | La más conocida. Muchos tipos de gráfica, también polares y ternarias | Funciona en el navegador |
| [Engauge Digitizer](https://akhuettel.github.io/engauge-digitizer/) | Programa libre de escritorio que sigue curvas | Su página original ya no existe. La conserva una copia no oficial, y algunas distribuciones de Linux lo empaquetan |
| Kinquiria | Puntos, líneas y barras de un artículo de tu biblioteca, con el ± de cada valor y su origen | Solo en Linux por ahora; aún no lee histogramas, gráficas polares ni mapas de color |

Si es una sola gráfica y una sola vez, abre WebPlotDigitizer y acabarás antes. Kinquiria compensa cuando esos datos van a un análisis o a un artículo y quieres saber después de qué figura salieron.

!shot chart-data | La gráfica de un artículo en Kinquiria con sus puntos y los valores leídos | En Kinquiria: los puntos encontrados y la incertidumbre de cada valor.

## ¿Funciona? Una prueba

Tomamos una figura de un artículo abierto sobre marsupiales ([Munn et al. 2013](https://doi.org/10.1371/journal.pone.0057449)), leímos sus puntos de la imagen y ajustamos una recta. Los autores publican su propio ajuste, así que se puede comparar:

| | En el artículo | Desde la imagen |
|---|---|---|
| Puntos | 36 | 36 |
| Pendiente | 0,21 | 0,211 |
| R² | 0,12 | 0,123 |

Al principio solo salieron 34 puntos, porque algunos se tocaban, y aun así la pendiente parecía buena (0,215). *Cuenta los puntos* y compáralos con los que dice el artículo.

## Cómo citarlos

Los valores son hechos y es práctica normal usarlos con su cita. La figura en sí está protegida, y para reproducirla puede que necesites permiso. Di cómo los obtuviste:

> Los valores de los marsupiales se digitalizaron de una figura de Munn et al. (2013); el error de lectura estimado es de ±0,005 en el logaritmo de la masa y ±0,011 en el del consumo de energía.
