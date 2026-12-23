# Página web de currículum vitae

[Read in English](README.md)

Plantilla de currículum de una sola página hecha con HTML, CSS y JavaScript, sin frameworks ni compilación. Fue realizada para un curso de desarrollo web de Ticmas, en 2023.

El repositorio conserva dos versiones:

| Versión | Página | Archivos |
|---|---|---|
| 1, original (2023) | https://feder2021.github.io/cv-template-ticmas/ | `index.html`, `css/estilos.css`, `js/myscript.js` |
| 2, corregida | https://feder2021.github.io/cv-template-ticmas/index_v2.html | `index_v2.html`, `css/estilos_v2.css`, `js/myscript_v2.js` |

La versión 1 se conserva tal como se entregó. La versión 2 corrige sus errores: la página se desbordaba en pantallas de celular, el menú dejaba de funcionar si fallaba el pedido a la API, una llamada sin argumento daba un error en cada carga y algunas habilidades estaban repetidas. Además, el menú se puede usar con el teclado.

## Funcionamiento

- Al cargar, la página pide un perfil al azar a la API [Random User Generator](https://randomuser.me) y completa la foto, el nombre, la edad, la ubicación, el teléfono y el correo. La persona que aparece es ficticia y cambia en cada recarga.
- Los botones del menú (perfil, educación, experiencia laboral, habilidades e intereses) cambian el contenido del panel derecho. Esas secciones tienen texto de relleno, y los íconos de redes llevan a la portada de cada sitio. En la versión 2, el menú funciona aunque falle el pedido a la API.
- El diseño usa CSS Grid y Flexbox y pasa a una sola columna por debajo de 1150 px. En la versión 2, el menú usa dos columnas por debajo de 600 px.

## Tecnologías

- HTML5 y CSS3
- JavaScript (`fetch` y manipulación del DOM)
- [Font Awesome 4.7](https://fontawesome.com/v4/) para los íconos y Google Fonts (Open Sans)

## Estructura

```
index.html          página, versión 1
css/estilos.css     estilos, versión 1
js/myscript.js      pedido a la API y menú, versión 1
index_v2.html       página, versión 2
css/estilos_v2.css  estilos, versión 2
js/myscript_v2.js   pedido a la API y menú, versión 2
images/favicon.png  ícono de la pestaña
```

## Ejecución local

Abrir `index.html` o `index_v2.html` en un navegador. Requiere conexión a internet, porque el perfil, los íconos y la fuente se cargan desde servicios externos.

## Licencia

MIT. Ver [LICENSE](LICENSE).
