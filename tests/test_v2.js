// Browser test for version 2 of the CV page (index_v2.html).
// The Random User API is mocked, so the result does not depend on the network.
// Run: npm test  (CHROME_PATH can point to a local Chrome instead of Puppeteer's)

const path = require('path');
const { pathToFileURL } = require('url');
const puppeteer = require('puppeteer');

const PAGE = pathToFileURL(path.join(__dirname, '..', 'index_v2.html')).href;

const PROFILE = {
  results: [{
    name: { first: '<b>Ana</b>', last: 'Prueba' },
    picture: { large: 'https://randomuser.me/api/portraits/women/1.jpg' },
    cell: '011-1234-5678',
    location: { city: 'Rosario', state: 'Santa Fe', country: 'Argentina' },
    email: 'ana.prueba@example.com',
    dob: { age: 30 }
  }]
};

// 1x1 transparent PNG, served instead of the portrait
const PIXEL = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=', 'base64');

// Expected content of each section: title and number of items
const SECTIONS = {
  perfil: ['Perfil', '#resultado_datos_texto p', 2],
  educacion: ['Educación', '#resultado_datos_texto .box', 3],
  experiencia: ['Experiencia laboral', '#resultado_datos_texto .box', 3],
  habilidades: ['Habilidades', '#resultado_datos_texto .box_habilidades', 5],
  intereses: ['Intereses', '#resultado_datos_texto .intereses li', 5]
};

const results = [];
function check(name, ok, detail = '') {
  results.push({ name, ok: Boolean(ok), detail });
}

// apiMode: 'ok' (mocked profile), 'error' (HTTP 500) or 'down' (request aborted)
async function openPage(browser, { width, mobile, apiMode }) {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  page.on('console', m => {
    // the API failure itself is logged on purpose
    if (m.type() === 'error' && apiMode === 'ok') errors.push(m.text());
  });
  await page.setRequestInterception(true);
  page.on('request', req => {
    const url = req.url();
    if (url.includes('randomuser.me/api/portraits')) {
      return req.respond({ status: 200, contentType: 'image/png', body: PIXEL });
    }
    if (url.includes('randomuser.me/api')) {
      if (apiMode === 'down') return req.abort();
      if (apiMode === 'error') return req.respond({ status: 500, headers: { 'Access-Control-Allow-Origin': '*' }, body: '' });
      return req.respond({
        status: 200,
        contentType: 'application/json',
        headers: { 'Access-Control-Allow-Origin': '*' },
        body: JSON.stringify(PROFILE)
      });
    }
    return req.continue();
  });
  await page.setViewport({ width, height: 900, isMobile: mobile, hasTouch: mobile });
  await page.goto(PAGE, { waitUntil: 'networkidle0' });
  return { page, errors };
}

const text = (page, sel) => page.$eval(sel, e => e.textContent.trim());

async function checkMenu(page, label) {
  for (const [key, [title, itemSel, count]] of Object.entries(SECTIONS)) {
    await page.click(`button[data-seccion="${key}"]`);
    const got = await text(page, '#resultado_datos_titulo');
    const items = await page.$$eval(itemSel, e => e.length);
    const pressed = await page.$$eval('[aria-pressed="true"]', e => e.map(b => b.dataset.seccion));
    check(`${label}: section ${key}`, got === title && items === count && pressed.length === 1 && pressed[0] === key,
      `title "${got}", ${items} items, pressed ${pressed.join(',')}`);
  }
}

async function noOverflow(page) {
  return page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
}

(async () => {
  const browser = await puppeteer.launch({
    executablePath: process.env.CHROME_PATH || undefined,
    headless: true,
    args: process.env.CI ? ['--no-sandbox'] : []
  });

  // Desktop, API available
  {
    const { page, errors } = await openPage(browser, { width: 1280, mobile: false, apiMode: 'ok' });
    check('desktop: name from the API, as text', await text(page, '#encabezado') === '<b>Ana</b> Prueba'
      && await page.$('#encabezado b') === null);
    check('desktop: age', await text(page, '#edad') === '30 años');
    check('desktop: address joined with commas', await text(page, '#direccion') === 'Rosario, Santa Fe, Argentina');
    check('desktop: phone', await text(page, '#telefono') === '011-1234-5678');
    check('desktop: email', await text(page, '#email') === 'ana.prueba@example.com');
    check('desktop: photo from the API', (await page.$eval('#autoretrato', e => e.src)).includes('randomuser.me/api/portraits'));
    check('desktop: photo alt text', await page.$eval('#autoretrato', e => e.alt) === 'Foto de <b>Ana</b> Prueba');
    check('desktop: initial section is the profile', await text(page, '#resultado_datos_titulo') === 'Perfil');
    await checkMenu(page, 'desktop');
    check('desktop: two columns', await page.$eval('.contenedor', e => getComputedStyle(e).gridTemplateColumns.split(' ').length) === 2);

    // Keyboard: focus a button and press Enter
    await page.focus('button[data-seccion="habilidades"]');
    await page.keyboard.press('Enter');
    check('desktop: keyboard (Enter) opens a section', await text(page, '#resultado_datos_titulo') === 'Habilidades');
    await page.keyboard.down('Shift');
    await page.keyboard.press('Tab');
    await page.keyboard.up('Shift');
    await page.keyboard.press('Space');
    check('desktop: keyboard (Shift+Tab, Space) opens the previous one', await text(page, '#resultado_datos_titulo') === 'Experiencia laboral');

    const links = await page.$$eval('.redes_sociales a', a => a.map(e => [e.getAttribute('aria-label'), e.rel]));
    check('desktop: social links have a label and rel=noopener', links.length === 4 && links.every(([l, r]) => l && r.includes('noopener')));
    check('desktop: no errors in the console', errors.length === 0, errors.join(' | '));
    await page.close();
  }

  // Mobile, API available
  {
    const { page, errors } = await openPage(browser, { width: 390, mobile: true, apiMode: 'ok' });
    check('mobile: no horizontal overflow (profile)', await noOverflow(page));
    for (const key of Object.keys(SECTIONS)) {
      await page.click(`button[data-seccion="${key}"]`);
      check(`mobile: no horizontal overflow (${key})`, await noOverflow(page));
    }
    check('mobile: one column', await page.$eval('.contenedor', e => getComputedStyle(e).gridTemplateColumns.split(' ').length) === 1);
    check('mobile: menu in two columns', await page.$eval('.menu_seleccionable ul', e => getComputedStyle(e).gridTemplateColumns.split(' ').length) === 2);
    check('mobile: no errors in the console', errors.length === 0, errors.join(' | '));
    await page.close();
  }

  // API failures: the page shows a message and the menu still works
  for (const apiMode of ['error', 'down']) {
    const label = apiMode === 'error' ? 'API returns 500' : 'API unreachable';
    const { page, errors } = await openPage(browser, { width: 1280, mobile: false, apiMode });
    check(`${label}: message shown`, await text(page, '#encabezado') === 'Perfil no disponible');
    check(`${label}: placeholder photo kept`, (await page.$eval('#autoretrato', e => e.src)).endsWith('images/avatar.svg'));
    await checkMenu(page, label);
    check(`${label}: no uncaught errors`, errors.length === 0, errors.join(' | '));
    await page.close();
  }

  await browser.close();

  // Report
  const width = Math.max(...results.map(r => r.name.length));
  console.log('Browser test of version 2 (index_v2.html)\n');
  for (const r of results) {
    console.log(`${r.name.padEnd(width)}  ${r.ok ? 'OK' : 'FAIL'}${r.ok ? '' : '  ' + r.detail}`);
  }
  const failed = results.filter(r => !r.ok).length;
  console.log(`\n${results.length} cases, ${results.length - failed} passed, ${failed} failed`);
  console.log(failed === 0 ? 'RESULT: OK' : 'RESULT: FAIL');
  process.exit(failed === 0 ? 0 : 1);
})().catch(e => {
  console.error(e);
  console.log('RESULT: FAIL');
  process.exit(1);
});
