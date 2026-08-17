# Guía de imágenes

## Estado actual

El sitio usa fotografías reales de la sesión de marca de Jabones Rentables
(30 fotografías generadas, alojadas originalmente en `Descargas/`). Se
seleccionaron **7** para los 7 espacios fotográficos del sitio, siguiendo
un criterio de dirección de arte: cada imagen debe reforzar el mensaje de
su sección, ninguna se coloca solo para llenar espacio, y se evita repetir
el mismo encuadre entre imágenes de una misma página.

Las 23 fotografías restantes no se usaron por ser variaciones redundantes
de la misma escena (mezclar, verter, inspeccionar el mismo lote de jabón
lavanda) — quedan disponibles en `Descargas/` para uso futuro en redes
sociales, blog o nuevas páginas.

## Tabla de imágenes seleccionadas

| # | Ruta | Usada en | Por qué se eligió |
|---|---|---|---|
| 1 | `public/images/hero/home-hero.webp` | Hero de la Home | De las 30 fotos, la única que retrata el gesto completo de "estoy comenzando un camino": cuerpo entero, sosteniendo y oliendo un jabón recién hecho, gran espacio negativo a la derecha para el texto. |
| 2 | `public/images/hero/ebook-hero.webp` | Hero de `/ebook` | Única fotografía que muestra literalmente "aprender leyendo a tu propio ritmo" — un recetario abierto, notas a mano, aceite esencial — en vez de una portada publicitaria inexistente. |
| 3 | `public/images/products/ebook-card.webp` | Tarjeta del Ebook (Home y comparador) | Flatlay de ingredientes sin persona (aceite esencial, lavanda, glicerina, utensilios) — representa el contenido del ebook sin repetir la escena de lectura del hero. |
| 4 | `public/images/hero/curso-hero.webp` | Hero de `/curso` | Captura el instante exacto de "tus primeros jabones": el bloque de glicerina aún sin cortar ni colorear, sobre la tabla de madera. |
| 5 | `public/images/products/curso-card.webp` | Tarjeta del Curso (Home y comparador) | Momento distinto al hero (vertiendo la base líquida en el molde, no cortando) para evitar repetir el mismo encuadre dentro de la misma página de producto. |
| 6 | `public/images/hero/academia-hero.webp` | Hero de `/academia` | Muestra el costado que diferencia a la Academia — planificación, mentalidad emprendedora (cuaderno, té, estantería de libros) — en vez de repetir la elaboración técnica ya representada en el Curso. |
| 7 | `public/images/products/academia-card.webp` | Tarjeta de la Academia (Home y comparador) | Empaquetando jabón con papel kraft: visualiza "presentación y comercialización", el paso adicional que solo ofrece la Academia frente al Curso. |

## Optimización para hosting estático

Las 7 fotografías se convirtieron de PNG a **WebP** (calidad 82) para el
despliegue en hosting estático: mismo contenido visual, mismas
proporciones, ~95% menos peso (de ~13.6MB a ~615KB en total). Los PNG
originales se mantienen en las mismas carpetas como respaldo — no forman
parte de las páginas (ningún componente los referencia), pero conviene
eliminarlos del repositorio más adelante para no subir peso innecesario a
Hostinger.

## Por qué NO hay imagen en ciertas secciones

Esto fue una decisión deliberada, no un olvido:

- **"Nuestro compromiso" (Home) y "Lo que más valoramos" (páginas de
  producto)**: el brief de marca pide explícitamente un bloque limpio con
  ícono, sin fotografía, para que estas secciones no compitan visualmente
  con el mensaje de confianza que comunican.
- **Comparador**: prioriza la información sobre las imágenes grandes; solo
  usa iconografía (check/equis).
- **CTA y sección de WhatsApp**: se mantienen discretas a propósito, sin
  fotografía, para no distraer del llamado a la acción.

## Estilo fotográfico mantenido

Las 7 fotografías comparten intencionalmente:

- **Misma persona, mismo espacio de trabajo** — refuerza que el visitante
  está navegando dentro de una misma marca coherente, no un banco de
  imágenes genérico.
- **Luz natural cálida**, tonos madera y lino, sin saturación artificial.
- **Ningún símbolo de dinero, lujo o urgencia** — consistente con el tono
  de marca (orientación, no venta agresiva).

## Cómo reemplazar o ampliar en el futuro

1. Si se toman fotos propias reales, colócalas en la misma ruta indicada
   en la tabla de arriba (mismo nombre de archivo) — no hay que tocar
   ningún componente ni archivo de datos.
2. Si se quiere usar una de las 23 fotografías descartadas para una nueva
   sección (blog, redes sociales, nueva página), están disponibles en la
   carpeta `Descargas/` del equipo — revisar antes que no repita el
   encuadre de una imagen ya utilizada en el sitio.
3. Mantener siempre el mismo criterio: ¿esta imagen ayuda a comprender la
   sección, o solo la decora? Si la respuesta es decorar, mejor no usarla.
