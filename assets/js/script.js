
const toggle = document.getElementById("p3-toggle");
const menu = document.getElementById("p3-menu");
const overlay = document.getElementById("p3-overlay");
const links = document.querySelectorAll(".p3-menu a");

// abrir/cerrar
function toggleMenu() {
  toggle.classList.toggle("active");
  menu.classList.toggle("active");
  overlay.classList.toggle("active");
  document.body.classList.toggle("no-scroll");
}

toggle.addEventListener("click", toggleMenu);

// cerrar al hacer click en link
links.forEach(link => {
  link.addEventListener("click", toggleMenu);
});

// cerrar al hacer click fuera
overlay.addEventListener("click", toggleMenu);


// --- AUTO-DUPLICAR LOGOS PARA BUCLE INFINITO ---
const track = document.querySelector('.carousel-track');

if (track) {
    // Clonamos el contenido actual del track
    const clone = track.innerHTML;
    // Lo pegamos justo después del original
    track.innerHTML += clone;
}

function openLightbox(src, type) {
    const lightbox = document.getElementById('lightbox');
    const container = lightbox.querySelector('.lightbox-content');
    
    if (type === 'img') {
        container.innerHTML = `<img src="${src}" class="reveal">`;
    } else {
        container.innerHTML = `
            <video controls autoplay style="width:100%; border-radius:15px;">
                <source src="${src}" type="video/mp4">
            </video>`;
    }
    
    lightbox.style.display = 'flex';
    document.body.style.overflow = 'hidden'; // Bloquea el scroll
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.style.display = 'none';
    lightbox.querySelector('.lightbox-content').innerHTML = ''; 
    document.body.style.overflow = 'auto'; // Devuelve el scroll
}

const swiper = new Swiper('.swiper-container-8824', {
  loop: true,               // Infinito
  grabCursor: true,         // Cursor de mano
  slidesPerView: 'auto',    // Detecta cuántos caben según el tamaño del logo
  centeredSlides: false,
  spaceBetween: 60,         // Espacio entre logos (ajusta si quieres más o menos)
  
  // Configuración de auto-movimiento fluido
  autoplay: {
    delay: 0,               // Sin pausa entre transiciones
    disableOnInteraction: false, // Sigue moviéndose después de tocarlo
  },
  speed: 5000,              // Velocidad constante (5 segundos por tramo)
  freeMode: true,           // Movimiento libre, no se pega a los bordes
  freeModeMomentum: true,   // Permite que "vuele" un poco al soltar el dedo
});

const v3Swiper = new Swiper('.swiper-med-v3', {
    slidesPerView: 'auto', // Muy importante: permite anchos variables
    centeredSlides: true,  // Centra la card activa
    spaceBetween: 20,      // Espacio entre slides
    loop: true,
    grabCursor: true,      // Mejora la experiencia de usuario
    autoplay: {
        delay: 4500,
        disableOnInteraction: false,
    },
    pagination: {
        el: '.dots-v3',
        clickable: true,
        dynamicBullets: true, // Hace que los puntitos se vean mejor si hay muchos médicos
    },
    breakpoints: {
        // En escritorio quitamos el centrado forzado para que se vean alineadas
        768: {
            slidesPerView: 2,
            centeredSlides: false,
        },
        1024: {
            slidesPerView: 3,
            centeredSlides: false,
        }
    }
});