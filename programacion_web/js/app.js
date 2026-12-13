// Script sencillo para la demostración interactiva en javascript.html
document.addEventListener('DOMContentLoaded', () => {
    const btnSaludar = document.getElementById('btn-saludar');
    const inputNombre = document.getElementById('input-nombre');
    const salidaSaludo = document.getElementById('salida-saludo');

    if (btnSaludar && inputNombre && salidaSaludo) {
        btnSaludar.addEventListener('click', () => {
            const nombre = inputNombre.value.trim();
            if (nombre) {
                salidaSaludo.textContent = `¡Hola, ${nombre}! JavaScript acaba de actualizar el DOM sin recargar la página.`;
            } else {
                salidaSaludo.textContent = 'Escribe tu nombre arriba y presiona el botón para probar el evento.';
            }
        });
    }

    const btnContador = document.getElementById('btn-contador');
    const textoContador = document.getElementById('texto-contador');
    let clics = 0;

    if (btnContador && textoContador) {
        btnContador.addEventListener('click', () => {
            clics += 1;
            textoContador.textContent = `Clics registrados: ${clics}`;
        });
    }
});
