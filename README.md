# Reloj de Marte en Virgo · Karbonarts

Demo público: cualquier persona escribe su fecha, hora y ciudad de nacimiento y ve cómo Marte en Virgo (25 de noviembre de 2026 al 14 de julio de 2027) cruza su carta natal, día por día.

- `index.html`: la página completa, lista para GitHub Pages. Todo el cálculo ocurre en el navegador; no se envían datos a ningún lado.
- `src/`: piezas con las que se arma `index.html` (motor de carta natal, cálculo de cruces, formulario).

Cálculo: astronomy-engine para planetas, casas Placidus, tablas diarias de Swiss Ephemeris para Nodo verdadero, Lilith media y Quirón (1920 a 2030). Zodiaco tropical.
