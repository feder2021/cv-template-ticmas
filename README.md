# Curriculum vitae web page

[Leer en español](README.es.md)

[![CI](https://github.com/feder2021/cv-template-ticmas/actions/workflows/ci.yml/badge.svg)](https://github.com/feder2021/cv-template-ticmas/actions/workflows/ci.yml)

A one-page CV template built with HTML, CSS and JavaScript, with no frameworks or build step. It was made for a web development course at Ticmas in 2023.

The repository keeps two versions:

| Version | Page | Files |
|---|---|---|
| 1, original (2023) | https://feder2021.github.io/cv-template-ticmas/ | `index.html`, `css/estilos.css`, `js/myscript.js` |
| 2, revised | https://feder2021.github.io/cv-template-ticmas/index_v2.html | `index_v2.html`, `css/estilos_v2.css`, `js/myscript_v2.js` |

Version 1 is kept as it was submitted. Version 2 fixes its errors: the page overflowed on mobile screens, the menu stopped working if the API request failed, a call with no argument raised an error on every load, and some skills were repeated. It also makes the menu usable with the keyboard.

## How it works

- On each load, the page requests a random profile from the [Random User Generator](https://randomuser.me) API and fills in the photo, name, age, location, phone and email. The person shown is fictitious and changes on every reload.
- The menu buttons (profile, education, work experience, skills, interests) swap the content of the right-hand panel. Those sections hold placeholder text, and the social icons link to the home page of each site. In version 2, the menu works even if the API request fails.
- The layout uses CSS Grid and Flexbox and changes to a single column below 1150 px. In version 2, the menu uses two columns below 600 px.

## Technologies

- HTML5 and CSS3
- JavaScript (`fetch` and DOM manipulation)
- [Font Awesome 4.7](https://fontawesome.com/v4/) for the icons and Google Fonts (Open Sans)

## Structure

```
index.html          page, version 1
css/estilos.css     styles, version 1
js/myscript.js      API request and menu, version 1
index_v2.html       page, version 2
css/estilos_v2.css  styles, version 2
js/myscript_v2.js   API request and menu, version 2
images/favicon.png  tab icon
images/avatar.svg   placeholder photo, version 2
tests/test_v2.js    browser test of version 2
package.json        test dependencies (not needed to view the page)
```

## Running it locally

Open `index.html` or `index_v2.html` in a browser. It needs an internet connection, because the profile, the icons and the font are loaded from external services.

## Tests

The CI checks, on every push, that:

- version 1 has not changed since 2023;
- `index_v2.html` passes [html-validate](https://html-validate.org) with the recommended rules;
- `js/myscript_v2.js` has no syntax errors;
- the browser test passes. It opens version 2 in headless Chrome with a mocked Random User API and checks 43 cases: the profile data, the five menu sections, the keyboard, the mobile layout without horizontal overflow, the absence of console errors, and the behaviour when the API returns an error or cannot be reached.

To run them locally (Node.js 22 or later):

```sh
npm install
npm run lint:html
npm run lint:js
npm test
```

## License

MIT. See [LICENSE](LICENSE).
