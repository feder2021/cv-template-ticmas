// Contenido de las secciones del menú (texto de relleno de la plantilla)
const LOREM_CORTO = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi facilisis in risus semper venenatis. Morbi dui felis, accumsan quis dignissim sit amet, molestie eu tortor.';

const PERFIL = [
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras cursus at neque ac maximus. Maecenas sollicitudin id sem at porta. Pellentesque tincidunt, ipsum at mattis rhoncus, felis ante fermentum mi, sit amet maximus neque mauris et eros. Morbi elementum hendrerit tortor, quis vestibulum eros malesuada ut. Cras vel nunc hendrerit, viverra ex id, maximus nibh. Donec ac ligula dui. Mauris enim tortor, pharetra et iaculis sed, consequat vitae erat. Aliquam lacinia tempor sem. Vivamus a malesuada eros. Proin in cursus orci. Interdum et malesuada fames ac ante ipsum primis in faucibus. Praesent pulvinar, mi in ornare congue, risus augue sodales tortor, at commodo tortor leo id nunc. Duis lacinia consectetur efficitur.',
  'Donec egestas mauris at justo facilisis bibendum. Donec fringilla eget lacus sollicitudin imperdiet. In rutrum malesuada auctor. Morbi ultrices gravida mauris sed lobortis. Pellentesque diam est, fermentum ultrices libero nec, consectetur ornare urna. Nam et ex a velit scelerisque lobortis id et massa. Pellentesque imperdiet tellus elit, vitae maximus orci lacinia vel. Etiam ac odio cursus, mattis odio vitae, viverra tortor. Nulla ac egestas justo. Nulla sit amet nisl vitae nisl ultrices ullamcorper sed a turpis. Ut ipsum lectus, maximus vel porta a, sagittis vitae sem. Vestibulum auctor magna et orci sodales pretium ac rhoncus odio. Nam auctor, risus ac blandit efficitur, orci magna volutpat orci, quis lobortis dui nibh a nisi. Phasellus fringilla pellentesque tempor.'
];

const HABILIDADES = [
  { nombre: 'HTML', nivel: 95 },
  { nombre: 'CSS', nivel: 85 },
  { nombre: 'JavaScript', nivel: 65 },
  { nombre: 'Python', nivel: 75 },
  { nombre: 'C++', nivel: 95 }
];

const INTERESES = [
  { nombre: 'Excursiones', icono: 'fa-plane' },
  { nombre: 'Videojuegos', icono: 'fa-gamepad' },
  { nombre: 'Fútbol', icono: 'fa-futbol-o' },
  { nombre: 'Ciclismo', icono: 'fa-bicycle' },
  { nombre: 'Lectura', icono: 'fa-book' }
];

function cajas(lugar, titulo) {
  const caja = `<div class="box"><div class="años"><h5>Fecha inicial - Fecha final</h5><h5>${lugar}</h5></div><div class="texto"><h4>${titulo}</h4><p>${LOREM_CORTO}</p></div></div>`;
  return caja.repeat(3);
}

const SECCIONES = {
  perfil: {
    titulo: 'Perfil',
    html: () => PERFIL.map(p => `<p>${p}</p>`).join('')
  },
  educacion: {
    titulo: 'Educación',
    html: () => cajas('Universidad', 'Carrera')
  },
  experiencia: {
    titulo: 'Experiencia laboral',
    html: () => cajas('Compañía', 'Puesto')
  },
  habilidades: {
    titulo: 'Habilidades',
    html: () => HABILIDADES.map(h =>
      `<div class="box_habilidades"><h4>${h.nombre}</h4><div class="porcentaje" role="img" aria-label="${h.nombre}: ${h.nivel} %"><div class="nivel" style="width: ${h.nivel}%"></div></div></div>`
    ).join('')
  },
  intereses: {
    titulo: 'Intereses',
    html: () => '<div class="intereses"><ul>' + INTERESES.map(i =>
      `<li><i class="fa ${i.icono}" aria-hidden="true"></i>${i.nombre}</li>`
    ).join('') + '</ul></div>'
  }
};

const botones = document.querySelectorAll('.menu_seleccionable button');

function mostrarSeccion(clave) {
  const seccion = SECCIONES[clave];
  document.getElementById('resultado_datos_titulo').textContent = seccion.titulo;
  document.getElementById('resultado_datos_texto').innerHTML = seccion.html();
  botones.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.seccion === clave)));
}

// El menú funciona aunque falle el pedido a la API
botones.forEach(boton => {
  boton.addEventListener('click', () => mostrarSeccion(boton.dataset.seccion));
});
mostrarSeccion('perfil');

// Perfil ficticio al azar, desde Random User Generator
function texto(id, valor) {
  document.getElementById(id).textContent = valor;
}

fetch('https://randomuser.me/api/?nat=us,fr')
  .then(response => {
    if (!response.ok) {
      throw new Error(`Respuesta ${response.status} de la API`);
    }
    return response.json();
  })
  .then(data => {
    const persona = data.results[0];
    const nombre = `${persona.name.first} ${persona.name.last}`;
    const foto = document.getElementById('autoretrato');
    foto.src = persona.picture.large;
    foto.alt = `Foto de ${nombre}`;
    texto('encabezado', nombre);
    texto('edad', `${persona.dob.age} años`);
    texto('direccion', [persona.location.city, persona.location.state, persona.location.country].join(', '));
    texto('telefono', persona.cell);
    texto('email', persona.email);
  })
  .catch(error => {
    console.error(error);
    texto('encabezado', 'Perfil no disponible');
  });
