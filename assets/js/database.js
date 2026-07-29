document.addEventListener('DOMContentLoaded', () => {
    // URL ÚNICA DE TU IMPLEMENTACIÓN (Copiada de Google Apps Script)
    const scriptURL = 'https://script.google.com/macros/s/AKfycbwxvT7ZIIlXQdh6TZoa4_Q3DByzmsr7YTHqPhOaDtrKe3Z2XrrwDdZvWFd44sdGRui0Fg/exec';

    // ---------------------------------------------------------
    // 1. LÓGICA DEL MURO DE GRATITUD (Para el Index)
    // ---------------------------------------------------------
    async function iniciarMuroLive() {
        const track = document.getElementById('ticker-track');
        if (!track) return; // Solo ejecuta si el elemento existe en el HTML

        try {
            const response = await fetch(`${scriptURL}?action=readDonations`);
            const datos = await response.json();
            
            if (!datos || datos.length === 0) {
                track.innerHTML = "<p class='loading-msg'>Esperando el primer corazón... ❤️</p>";
                return;
            }

            track.innerHTML = ""; // Limpiar mensaje de carga

            const crearBurbuja = (d) => {
                const bubble = document.createElement('div');
                bubble.className = 'donation-bubble';
                
                // Formato en USD para Yaracuy
                const montoFormateado = Number(d.monto).toLocaleString('en-US', {
                    style: 'currency', currency: 'USD', minimumFractionDigits: 0
                });

                bubble.innerHTML = `
                    <span class="donante-name">${d.nombre}</span>
                    <span class="donante-amount">Donó ${montoFormateado}</span>
                    ${d.mensaje ? `<span class="donante-msg">"${d.mensaje}"</span>` : ''}
                `;
                return bubble;
            };

            datos.forEach(donante => track.appendChild(crearBurbuja(donante)));

            // Clonar para el loop infinito
            if (datos.length > 0) {
                const clones = track.innerHTML;
                track.innerHTML += clones;
            }

            const duracion = Math.max(15, datos.length * 3); 
            track.style.animationDuration = `${duracion}s`;

        } catch (error) {
            console.error("Error en el muro:", error);
            track.innerHTML = "<p class='loading-msg'>Conectando con la red solidaria...</p>";
        }
    }

    // ---------------------------------------------------------
   // 2. LÓGICA DE INSCRIPCIONES (Para inscripcion.html)
    // ---------------------------------------------------------
    const formInscripcion = document.getElementById('registrationForm');
    
    if (formInscripcion) {
        const btnSubmit = document.getElementById('submitBtn');
        const selectAcomp = document.getElementById('quien_acompana');
        const divExtra = document.getElementById('nombre_acomp_extra');
        const formNotice = document.querySelector('.form-notice');

        // Verificar Cupos al cargar
        async function verificarCupos() {
            try {
                const response = await fetch(`${scriptURL}?action=getCount`);
                const data = await response.json();
                const cuposMaximos = 18;

                if (data.count >= cuposMaximos) {
                    formNotice.innerHTML = `<div style="color: #e74c3c; font-weight: 800; text-align:center;">⚠️ CUPOS AGOTADOS PARA ESTA ACTIVIDAD</div>`;
                    formInscripcion.style.opacity = '0.5';
                    formInscripcion.style.pointerEvents = 'none';
                    btnSubmit.disabled = true;
                    btnSubmit.innerText = 'Inscripciones Cerradas';
                } else {
                    const disponibles = cuposMaximos - data.count;
                    formNotice.innerHTML = `✅ ¡Aún tenemos cupos! Quedan <strong>${disponibles} lugares</strong> disponibles en San Felipe.`;
                }
            } catch (e) { console.log("Error cupos:", e); }
        }

        // Mostrar/Ocultar acompañante extra
        selectAcomp.addEventListener('change', function() {
            divExtra.style.display = (this.value === 'Otro acompañante') ? 'block' : 'none';
            const inputExtra = divExtra.querySelector('input');
            if(this.value === 'Otro acompañante') inputExtra.setAttribute('required', 'true');
            else inputExtra.removeAttribute('required');
        });

        // Envío del Formulario
        formInscripcion.addEventListener('submit', e => {
            e.preventDefault();
            btnSubmit.disabled = true;
            btnSubmit.innerText = 'Enviando a Planeta 3.21...';

            // Usamos FormData para enviar todos los campos automáticamente (incluyendo Género y Talla)
            fetch(scriptURL, { method: 'POST', body: new FormData(formInscripcion) })
            .then(() => {
                formNotice.innerHTML = `<div style="background:#d4edda; color:#155724; padding:15px; border-radius:10px; text-align:center; font-weight:700;">¡Inscripción Exitosa! Redirigiendo...</div>`;
                formInscripcion.reset();
                setTimeout(() => { window.location.href = 'index.html'; }, 3000);
            })
            .catch(err => {
                console.error('Error al enviar:', err);
                alert('Hubo un problema de conexión. Por favor intenta de nuevo.');
                btnSubmit.disabled = false;
                btnSubmit.innerText = 'Completar Inscripción';
            });
        });

        verificarCupos();
    }

    // Ejecutar muro si estamos en el index
    iniciarMuroLive();
});