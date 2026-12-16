# Music (Cara B) — pulido t615

Base: `main` f187631. Página: `cara-b/work/sonido/index.html`. Nada publicado; solo rama `preview/t615`.

## Diagnóstico (estado actual)

La sección está bien: portada equilibrada, texto largo con buena tipografía, reglas ya aprobadas (aire sobre la foto del concierto = aire entre esa foto y «Análisis»; más aire tras «He tratado temas como…»; imágenes de cierre). No hay motivo para reinventarla. Los detalles que sí restan:

1. **«Earth without art is just a rock» pegada al párrafo anterior.** Entre el párrafo «Mi paso por @weloveurban…» y la cita hay 21 px (23 px a 1440), pero entre la cita y «A lo largo de los últimos meses…» hay 40 px. Medido a 360, 390, 820, 821, 1024, 1100, 1280 y 1440. La cita queda colgada del párrafo de arriba en vez de respirar como pausa entre los dos bloques. Igualar los dos aires la convierte en una pausa real, sin tocar tamaño ni texto.
2. **Cierre en móvil: «world.» sola en la segunda línea.** A 390 y 414 px, «— me and my mixed music taste against the world.» deja «world.» huérfana en la segunda línea. A 360 y 375 la segunda línea es «the world.», aceptable pero desigual. Equilibrar las dos líneas cierra mejor la frase.
3. **Carrusel de 3 fotos (móvil y tableta ≤820 px): hueco grande en la foto 2.** Las tres fotos no tienen la misma altura y la tira toma la de la más alta, así que la foto apaisada (02) queda centrada con un vacío encima y debajo, antes del contador y los números. Es visible, pero no propongo cambio: alinear arriba solo mueve el vacío debajo de la foto, y la prueba de altura adaptable por foto (con JS) rompió la primera foto (quedó recortada a una franja). Queda anotado, sin tocar.

Descartado tras probarlo: forzar «cautivadora de corazones.» en una sola línea a 360 px. Deja «MÚSICA» sola al final de la línea anterior y la raya empieza la siguiente; queda peor que el corte actual. No se incluye.

## Cambios propuestos (dirección principal: pulido)

1. Aire simétrico alrededor de «Earth without art is just a rock»: el aire de encima pasa de 21 px (23 px a 1440) a 40 px, igual que el de debajo. Todos los anchos (móvil, tableta y escritorio). Solo CSS.
2. Cierre «— me and my mixed music taste against the world.» con líneas equilibradas solo en móvil ≤599 px: a 390 px queda «— me and my mixed music / taste against the world.» en vez de «…against the / world.». Tableta y escritorio no cambian (ahí cabe en una línea). Solo CSS. El texto no cambia.

No hay cambio de texto. No hay recortes. No hay cajas. Estructura y carácter intactos.

No propongo reinvento: ningún fragmento gana claramente con un replanteamiento; los dos cambios son de detalle y visibles.

## Imagen nueva earth-rock.jpg (516×387)

**Veredicto: en contra.**
- Lleva texto incrustado («Earth is just a Rock without the voices of art») que repite, con otras palabras, la cita «Earth without art is just a rock» que iría justo debajo. Dice dos veces lo mismo.
- La tipografía incrustada (monoespaciada, de máquina de escribir) choca con la serif en cursiva de la cita y con la tipografía de la página.
- La cara está pixelada y la imagen es pequeña: a 390 px ya se ve blanda, y en escritorio habría que mostrarla a su tamaño nativo o ampliarla y perder nitidez.
- En móvil ocupa casi una pantalla y separa la cita de su contexto.

Alternativa buscada en el repo: `mcc-museo` es la propia portada de Music, así que repetirla antes de la cita sería redundante. No encontré otra imagen del repo que encaje mejor ahí sin repetir algo ya visible.

**Recomendación: ninguna imagen** antes de la cita. El cambio 1 ya le da a la cita el aire de pausa que una imagen intentaría aportar.

## Verificación

- Copia «actual» de la preview = página publicada: 0 píxeles de diferencia a 360, 390, 820, 1024 y 1440 (con animaciones detenidas; sin detenerlas solo varía el halo animado del punto verde del pie).
- Pulido frente a actual: por encima de la cita ningún elemento cambia de posición ni de tamaño; desde la cita hacia abajo todo baja 18–19 px (el aire añadido). En móvil ≤599 px cambia además el corte de línea del cierre. Texto idéntico.
- La tableta (821–1100) sí cambia, solo por el cambio 1, que se aplica a todos los anchos.
- Sin errores de consola, sin recursos 4xx y sin scroll horizontal a 360, 390, 820, 821, 1024, 1100, 1280 y 1440.
