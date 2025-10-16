const BtnGuardar = document.querySelector('.BtnGuardar');
const saludo = document.querySelector('.saludo');
const nombre = document.getElementById('nombre');
const correo = document.getElementById('correo');
const edad = document.getElementById('edad');
const pais = document.getElementById('pais');
const mensaje = document.getElementById('mensaje');

const nombreGuardado = localStorage.getItem('nombre');
const correoGuardado = localStorage.getItem('correo');
const paisGuardado = localStorage.getItem('pais');
const edadGuardado = localStorage.getItem('edad');


BtnGuardar.addEventListener("click", () => {
    const nombre = nombre.value;
    const correo = correo.value;
    const edad = edad.value;
    const pais = pais.value;
    const mensaje = `Nombre: ${nombre}, Correo: ${correo}, Edad: ${edad}, Pais: ${pais}`;
    localStorage.setItem('nombre', nombre);
    localStorage.setItem('correo', correo);
    localStorage.setItem('edad', edad);
    localStorage.setItem('pais', pais);
    saludo.textContent = `Guardado: ${mensaje}`;
    mensaje.textContent = "Datos guardados";

    if (nombre=="" || correo=="" || edad=="" || pais=="") {
    saludo.textContent="Campos incompletos.";
    }
});

