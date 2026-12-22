// ===== CONFIGURACIÓN PERSONALIZABLE =====
const CLAVE_CORRECTA = '0811'; // Cambia aquí tu clave
const FONDO_DESBLOQUEO = 'assets/fondo.jpg'; // Imagen de fondo tras desbloquear
const TEMA_INICIAL_BLANCO = false; // false = fondo negro, true = fondo blanco

// Fondo de la pantalla de carga (usa VIDEO_CARGA si tienes .mp4, o IMAGEN_CARGA)
const IMAGEN_CARGA = 'assets/carga-fondo.jpg';
const VIDEO_CARGA = ''; // Ej: 'assets/carga-fondo.mp4' (déjalo vacío '' si usarás imagen + audio)
const AUDIO_CARGA = 'assets/carga-sonido.mp3'; // Sonido al entrar a la carga

// Fondo personalizado para la pantalla del panel de clave (Snoopy + corazones)
const FONDO_PANEL_CLAVE = 'assets/clave-fondo.jpg';

// Hasta 7 músicas (puedes agregar o quitar)
const CANCIONES = [
  { titulo: 'PLVO BLNCO', artista: 'Artista', archivo: 'assets/polvo_blanco.mp3' },
  { titulo: 'Coincidir', artista: 'Artista', archivo: 'assets/coincidir.mp3' },
  { titulo: 'Ella', artista: 'Artista', archivo: 'assets/ella.mp3' },
  { titulo: 'FRANCIA', artista: 'Artista', archivo: 'assets/francia.mp3' },
  { titulo: 'My Mundo', artista: 'Artista', archivo: 'assets/mi_mundo.mp3' },
  { titulo: 'DIAMANTES', artista: 'Artista', archivo: 'assets/diamantes.mp3' },
  { titulo: 'TODO A SU TIEMPO', artista: 'Artista', archivo: 'assets/todo_a_su_tiempo.mp3' }
];

// Texto largo de la carta (agrega tantos párrafos como quieras)
const PARRAFOS_CARTA = [
  'Bienvenida a este rinconcito que armé pensando solo en ti, mvd 🤍. Celebrar nuestro aniversario se siente como abrir una puerta donde el tiempo deja de correr y todo lo bueno cobra sentido. Gracias por cada conversación que se alarga, por cada risa que me desarma y por hacer que los días normales se vuelvan recuerdos que quiero guardar para siempre. A veces me detengo a mirar todo lo que hemos construido y no me cabe en el pecho lo agradecido que estoy de haberte encontrado; contigo aprendí que el amor real no necesita ruido, solo presencia, paciencia y ganas de quedarse. Hoy te entrego esta carta como un abrazo largo que cruza la pantalla para recordarte que te elijo hoy, mañana y en cada etapa que venga 🤍.',
  'En este video estamos los dos juntos y cada vez que lo reproduzco me vuelve exactamente la misma calma 🤍. Me encanta ver cómo nos miramos, los gestos chiquitos que nadie más nota y esa complicidad natural que tenemos cuando estamos cerquita. No importa si el clip dura unos segundos o si la cámara no es perfecta: ahí está la verdad de lo que somos, dos personas compartiendo un pedazo real de vida. Ojalá cuando le des play sientas lo mismo que siento yo al recordarlo, porque tenerte a mi lado es mi escena favorita 🤍.',
  'Esta foto agarrados de la mano resume mejor que cualquier palabra lo que significas para mí 🤍. Sentir tus dedos entrelazados con los míos me da una seguridad que no encuentro en ningún otro lado, como si pase lo que pase afuera, mientras estemos así nada nos puede tumbar. Me gusta pensar en todas las calles, madrugadas y caminos que todavía nos faltan por recorrer de la mano, sin apuro, disfrutando cada paso. Que esta imagen sea una promesa silenciosa: pase lo que pase, yo sigo aquí apretando tu mano 🤍.'
];

// Imágenes debajo del texto
const FOTOS_CARTA = [
  { src: 'assets/pareja.jpeg', pie: 'Nuestro momento favorito' },
  { src: 'assets/juntos.jpeg', pie: 'Otra foto especial de nosotros donde con nervios y con dulsura nos llegamos a ver recuerdo que fue en un dia tan especial y importante como lo es hoy 🤍' }
];

// Videos debajo de las fotos (comprimidos con FFmpeg para que carguen rápido)
const VIDEOS_CARTA = [
  { src: 'assets/momentos.mp4', pie: 'Un video corto para recordar los momentos felices que pasamos ' }
];

// Texto final / despedida larga
const CIERRE_CARTA = 'Gracias por cada día.\nCon todo mi cariño especialmente para ti te amo .';
// ========================================

const canvas = document.getElementById('estrellas');
const ctx = canvas.getContext('2d');
let puntos = [];
let ancho = 0;
let alto = 0;

function ajustarEstrellas() {
  ancho = document.documentElement.clientWidth || window.innerWidth || 390;
  alto = document.documentElement.clientHeight || window.innerHeight || 844;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(ancho * dpr);
  canvas.height = Math.round(alto * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (!puntos.length) {
    puntos = Array.from({ length: 110 }, () => ({
      x: Math.random() * ancho,
      y: Math.random() * alto,
      r: Math.random() * 1.5 + 0.5,
      a: Math.random() * 0.7 + 0.2,
      va: (Math.random() * 0.015 + 0.004) * (Math.random() < 0.5 ? 1 : -1)
    }));
  }
}

function animarEstrellas() {
  ctx.clearRect(0, 0, ancho, alto);
  for (const p of puntos) {
    p.a += p.va;
    if (p.a <= 0.15 || p.a >= 0.95) p.va *= -1;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${p.a})`;
    ctx.fill();
  }
  requestAnimationFrame(animarEstrellas);
}

window.addEventListener('resize', ajustarEstrellas);
ajustarEstrellas();
animarEstrellas();

// 1. Fondos de carga/clave + luces que vienen del fondo y cargan el corazón hasta 100%
const fondoCargaImg = document.getElementById('fondo-carga-img');
const fondoCargaVideo = document.getElementById('fondo-carga-video');
const audioCarga = document.getElementById('audio-carga');
const btnAudioCarga = document.getElementById('btn-audio-carga');
const fondoClaveCapa = document.getElementById('fondo-clave-capa');

const canvasLuces = document.getElementById('luces-corazon');
const ctxLuces = canvasLuces ? canvasLuces.getContext('2d') : null;
const corazonWrap = document.querySelector('.corazon-carga-wrap');
const rellenoCorazon = document.getElementById('relleno-corazon');
const porcentajeCarga = document.getElementById('porcentaje-carga');
const pantallaCarga = document.getElementById('pantalla-carga');
const pantallaClave = document.getElementById('pantalla-clave');
const pantallaCarta = document.getElementById('pantalla-carta');

let hacesLuz = [];
let progreso = 0;
let cargaTerminada = false;

function configurarFondosEntrada() {
  if (VIDEO_CARGA) {
    fondoCargaImg.style.display = 'none';
    fondoCargaVideo.style.display = 'block';
    fondoCargaVideo.src = VIDEO_CARGA;
    fondoCargaVideo.play().catch(() => {});
  } else if (IMAGEN_CARGA) {
    fondoCargaImg.src = IMAGEN_CARGA;
    fondoCargaImg.onerror = () => { fondoCargaImg.style.display = 'none'; };
  }

  if (AUDIO_CARGA) {
    audioCarga.src = AUDIO_CARGA;
    audioCarga.loop = true;
    audioCarga.play().then(() => {
      btnAudioCarga.classList.add('oculto');
    }).catch(() => {
      btnAudioCarga.classList.remove('oculto');
    });
  } else {
    btnAudioCarga.classList.add('oculto');
  }

  if (FONDO_PANEL_CLAVE) {
    const imgClave = new Image();
    imgClave.onload = () => {
      fondoClaveCapa.style.backgroundImage =
        `linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.68)), url('${FONDO_PANEL_CLAVE}')`;
    };
    imgClave.src = FONDO_PANEL_CLAVE;
  }
}

btnAudioCarga.addEventListener('click', () => {
  audioCarga.play().then(() => {
    btnAudioCarga.classList.add('oculto');
  }).catch(() => {});
});

document.addEventListener('pointerdown', function desbloquearSonidoCarga() {
  if (!cargaTerminada && AUDIO_CARGA && audioCarga.paused) {
    audioCarga.play().then(() => {
      btnAudioCarga.classList.add('oculto');
    }).catch(() => {});
  }
  document.removeEventListener('pointerdown', desbloquearSonidoCarga);
}, { once: true });

function detenerAudioYVideoCarga() {
  audioCarga.pause();
  audioCarga.currentTime = 0;
  fondoCargaVideo.pause();
  fondoCargaVideo.currentTime = 0;
  btnAudioCarga.classList.add('oculto');
}

function ajustarLuces() {
  if (!canvasLuces || !ctxLuces) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvasLuces.width = Math.round(ancho * dpr);
  canvasLuces.height = Math.round(alto * dpr);
  ctxLuces.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function crearHazLuz() {
  const lado = Math.floor(Math.random() * 4);
  let x = 0;
  let y = 0;
  if (lado === 0) { x = Math.random() * ancho; y = -14; }
  if (lado === 1) { x = ancho + 14; y = Math.random() * alto; }
  if (lado === 2) { x = Math.random() * ancho; y = alto + 14; }
  if (lado === 3) { x = -14; y = Math.random() * alto; }

  hacesLuz.push({
    x,
    y,
    prevX: x,
    prevY: y,
    curva: (Math.random() - 0.5) * 0.9,
    t: 0,
    velocidad: 0.045 + Math.random() * 0.03,
    tamano: 1.4 + Math.random() * 1.6
  });
}

function actualizarProgresoCorazon(aporte) {
  if (cargaTerminada) return;
  progreso = Math.min(100, progreso + aporte);
  const valor = Math.floor(progreso);
  porcentajeCarga.textContent = `${valor}%`;
  rellenoCorazon.setAttribute('y', String(90 - (progreso * 0.9)));

  if (corazonWrap) {
    corazonWrap.classList.add('pulso');
    setTimeout(() => corazonWrap.classList.remove('pulso'), 120);
  }

  if (progreso >= 100) {
    cargaTerminada = true;
    detenerAudioYVideoCarga();
    setTimeout(() => {
      if (canvasLuces) canvasLuces.style.display = 'none';
      pantallaCarga.classList.remove('activa');
      pantallaClave.classList.add('activa');
      iniciarSecuenciaSnoopy();
    }, 450);
  }
}

function bucleLuces() {
  if (cargaTerminada || !ctxLuces) return;
  const cx = ancho / 2;
  const cy = alto / 2 - 14;

  ctxLuces.clearRect(0, 0, ancho, alto);
  if (hacesLuz.length < 18 && Math.random() < 0.65) crearHazLuz();

  for (let i = hacesLuz.length - 1; i >= 0; i--) {
    const haz = hacesLuz[i];
    haz.prevX = haz.x;
    haz.prevY = haz.y;
    haz.t += haz.velocidad;

    const perpX = -(cy - haz.y) * haz.curva * (1 - haz.t);
    const perpY = (cx - haz.x) * haz.curva * (1 - haz.t);
    haz.x += (cx - haz.x) * (0.07 + haz.t * 0.14) + perpX * 0.018;
    haz.y += (cy - haz.y) * (0.07 + haz.t * 0.14) + perpY * 0.018;

    const grad = ctxLuces.createLinearGradient(haz.prevX, haz.prevY, haz.x, haz.y);
    grad.addColorStop(0, 'rgba(255,255,255,0)');
    grad.addColorStop(1, `rgba(255,255,255,${Math.min(1, 0.3 + haz.t)})`);

    ctxLuces.beginPath();
    ctxLuces.moveTo(haz.prevX, haz.prevY);
    ctxLuces.lineTo(haz.x, haz.y);
    ctxLuces.strokeStyle = grad;
    ctxLuces.lineWidth = haz.tamano;
    ctxLuces.lineCap = 'round';
    ctxLuces.stroke();

    ctxLuces.beginPath();
    ctxLuces.arc(haz.x, haz.y, haz.tamano * 1.15, 0, Math.PI * 2);
    ctxLuces.fillStyle = '#ffffff';
    ctxLuces.fill();

    if (Math.hypot(cx - haz.x, cy - haz.y) < 22 || haz.t >= 1) {
      actualizarProgresoCorazon(2.5);
      hacesLuz.splice(i, 1);
    }
  }

  requestAnimationFrame(bucleLuces);
}

window.addEventListener('resize', ajustarLuces);
configurarFondosEntrada();
ajustarLuces();
bucleLuces();

// 2. Snoopy + burbuja + teclado de corazones con números visibles
const burbujaSnoopy = document.getElementById('burbuja-snoopy');
const panelClave = document.getElementById('panel-clave');
const snoopyImg = document.getElementById('snoopy-img');
const snoopyFallback = document.getElementById('snoopy-fallback');

snoopyImg.addEventListener('error', () => {
  snoopyImg.style.display = 'none';
  snoopyFallback.style.display = 'block';
});

function iniciarSecuenciaSnoopy() {
  setTimeout(() => burbujaSnoopy.classList.add('visible'), 180);
  setTimeout(() => panelClave.classList.remove('oculto'), 3000);
}

const teclado = document.getElementById('teclado-corazones');
const displayClave = document.getElementById('display-clave');
const errorClave = document.getElementById('error-clave');
let entrada = '';

const ordenTeclas = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
const corazonPath = 'M50 86 C50 86 6 57 6 28 C6 13 18 5 30 5 C39 5 46 10 50 18 C54 10 61 5 70 5 C82 5 94 13 94 28 C94 57 50 86 50 86 Z';

ordenTeclas.forEach((num) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'btn-corazon';
  btn.setAttribute('aria-label', `Número ${num}`);
  if (num === '0') btn.style.gridColumn = '2';

  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 100 92');
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', corazonPath);
  svg.appendChild(path);

  const label = document.createElement('span');
  label.textContent = num;

  btn.append(svg, label);
  btn.addEventListener('click', () => pulsarNumero(num));
  teclado.appendChild(btn);
});

function renderDisplay() {
  displayClave.innerHTML = '';
  for (let i = 0; i < CLAVE_CORRECTA.length; i++) {
    const dot = document.createElement('span');
    dot.className = `punto-clave ${i < entrada.length ? 'lleno' : ''}`;
    displayClave.appendChild(dot);
  }
}
renderDisplay();

function pulsarNumero(num) {
  if (entrada.length >= CLAVE_CORRECTA.length) return;
  errorClave.textContent = '';
  entrada += num;
  renderDisplay();

  if (entrada.length === CLAVE_CORRECTA.length) {
    if (entrada === CLAVE_CORRECTA) {
      desbloquearCarta();
    } else {
      errorClave.textContent = 'Clave incorrecta, intenta de nuevo';
      setTimeout(() => {
        entrada = '';
        renderDisplay();
      }, 450);
    }
  }
}

document.getElementById('btn-borrar').addEventListener('click', () => {
  entrada = entrada.slice(0, -1);
  errorClave.textContent = '';
  renderDisplay();
});

document.getElementById('btn-limpiar').addEventListener('click', () => {
  entrada = '';
  errorClave.textContent = '';
  renderDisplay();
});

// 3. Desbloqueo, isla desplegable de música (hasta 7) y carta con fotos/videos
function desbloquearCarta() {
  canvas.style.display = 'none';
  pantallaClave.classList.remove('activa');
  pantallaCarta.classList.add('activa');

  const imgFondo = new Image();
  imgFondo.onload = () => {
    pantallaCarta.style.backgroundImage =
      `linear-gradient(rgba(0,0,0,0.48), rgba(0,0,0,0.68)), url('${FONDO_DESBLOQUEO}')`;
  };
  imgFondo.src = FONDO_DESBLOQUEO;

  renderCarta();
  renderMusica();
}

const isla = document.getElementById('isla-musica');
const islaTitulo = document.getElementById('isla-titulo');
const listaMusica = document.getElementById('lista-musica');
const audio = document.getElementById('reproductor-audio');
const btnPausaMusica = document.getElementById('btn-pausa-musica');

function actualizarIconoPausa() {
  if (!btnPausaMusica) return;
  const estaPausado = audio.paused || !audio.src;
  btnPausaMusica.textContent = estaPausado ? '▶' : '❚❚';
}

if (btnPausaMusica) {
  btnPausaMusica.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!audio.src) {
      const primera = listaMusica.querySelector('.item-cancion');
      if (primera) primera.click();
      return;
    }
    if (audio.paused) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
    actualizarIconoPausa();
  });
}

audio.addEventListener('play', actualizarIconoPausa);
audio.addEventListener('pause', actualizarIconoPausa);
actualizarIconoPausa();

isla.addEventListener('click', (e) => {
  if (e.target.closest('.item-cancion') || e.target.closest('#btn-pausa-musica')) return;
  const abierta = isla.classList.toggle('abierta');
  isla.setAttribute('aria-expanded', String(abierta));
});

function renderMusica() {
  listaMusica.innerHTML = '';
  CANCIONES.slice(0, 7).forEach((cancion) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'item-cancion';
    btn.innerHTML = `<span>${cancion.titulo} — ${cancion.artista}</span><span>▶</span>`;
    btn.addEventListener('click', () => {
      document.querySelectorAll('.item-cancion').forEach((el) => el.classList.remove('activa'));
      btn.classList.add('activa');
      audio.src = cancion.archivo;
      audio.play().catch(() => {});
      islaTitulo.textContent = cancion.titulo;
      actualizarIconoPausa();
    });
    listaMusica.appendChild(btn);
  });
}

function renderCarta() {
  const textoCont = document.getElementById('texto-carta');
  textoCont.innerHTML = PARRAFOS_CARTA.map((p) => `<p>${p}</p>`).join('');

  const galeria = document.getElementById('galeria-carta');
  galeria.innerHTML = FOTOS_CARTA.map((f) => `
    <figure>
      <img src="${f.src}" alt="${f.pie || 'Foto'}">
      ${f.pie ? `<figcaption>${f.pie}</figcaption>` : ''}
    </figure>
  `).join('');

  const videosCont = document.getElementById('videos-carta');
  videosCont.innerHTML = VIDEOS_CARTA.map((v) => `
    <figure>
      <video src="${v.src}" controls playsinline preload="metadata"></video>
      ${v.pie ? `<figcaption>${v.pie}</figcaption>` : ''}
    </figure>
  `).join('');

  const cierreCont = document.getElementById('cierre-carta');
  cierreCont.textContent = CIERRE_CARTA;

  let blanco = TEMA_INICIAL_BLANCO;
  const btnTema = document.getElementById('btn-tema-carta');

  function aplicarTema() {
    pantallaCarta.classList.toggle('carta-tema-blanco', blanco);
    pantallaCarta.classList.toggle('carta-tema-negro', !blanco);
    btnTema.textContent = blanco ? 'Fondo negro' : 'Fondo blanco';
  }

  aplicarTema();
  btnTema.addEventListener('click', () => {
    blanco = !blanco;
    aplicarTema();
  });
}
