# Página web de currículum vitae

[Read in English](README.md)

Plantilla de currículum de una sola página hecha con HTML, CSS y JavaScript, sin frameworks ni compilación. Fue realizada para un curso de desarrollo web de Ticmas, en 2023.

Sitio publicado: https://feder2021.github.io

## Funcionamiento

- Al cargar, la página pide un perfil al azar a la API [Random User Generator](https://randomuser.me) y completa la foto, el nombre, la edad, la ubicación, el teléfono y el correo. La persona que aparece es ficticia y cambia en cada recarga.
- Los botones del menú (perfil, educación, experiencia laboral, habilidades e intereses) cambian el contenido del panel derecho. Esas secciones tienen texto de relleno, y los íconos de redes llevan a la portada de cada sitio. El menú funciona aunque falle el pedido a la API.
- El diseño usa CSS Grid y Flexbox. Pasa a una sola columna por debajo de 1150 px, y el menú usa dos columnas por debajo de 600 px.

## Tecnologías

- HTML5 y CSS3
- JavaScript (`fetch` y manipulación del DOM)
- [Font Awesome 4.7](https://fontawesome.com/v4/) para los íconos y Google Fonts (Open Sans)

## Estructura

```
index.html          página
css/estilos.css     estilos
js/myscript.js      pedido a la API y menú
images/favicon.png  ícono de la pestaña
```

## Ejecución local

Abrir `index.html` en un navegador. Requiere conexión a internet, porque el perfil, los íconos y la fuente se cargan desde servicios externos.

## Licencia

MIT. Ver [LICENSE](LICENSE).
