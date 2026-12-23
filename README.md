# Curriculum vitae web page

[Leer en español](README.es.md)

A one-page CV template built with HTML, CSS and JavaScript, with no frameworks or build step. It was made for a web development course at Ticmas in 2023.

Live site: https://feder2021.github.io

## How it works

- On each load, the page requests a random profile from the [Random User Generator](https://randomuser.me) API and fills in the photo, name, age, location, phone and email. The person shown is fictitious and changes on every reload.
- The menu buttons (profile, education, work experience, skills, interests) swap the content of the right-hand panel. Those sections hold placeholder text, and the social icons link to the home page of each site. The menu works even if the API request fails.
- The layout uses CSS Grid and Flexbox. It changes to a single column below 1150 px, and the menu uses two columns below 600 px.

## Technologies

- HTML5 and CSS3
- JavaScript (`fetch` and DOM manipulation)
- [Font Awesome 4.7](https://fontawesome.com/v4/) for the icons and Google Fonts (Open Sans)

## Structure

```
index.html          page
css/estilos.css     styles
js/myscript.js      API request and menu
images/favicon.png  tab icon
```

## Running it locally

Open `index.html` in a browser. It needs an internet connection, because the profile, the icons and the font are loaded from external services.

## License

MIT. See [LICENSE](LICENSE).
