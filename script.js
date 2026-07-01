const formulario = document.getElementById("formCanciones");
const tabla = document.getElementById("tablaDatos");

formulario.addEventListener("submit", (e)=>{

    //Detener el envío
    e.preventDefault();

    //Limpiar errores anteriores
    limpiarErrores();

    let formularioValido = true;

    //Obtener campos
    const nombre = document.getElementById("nombre");
    const cancion = document.getElementById("cancion");
    const artista = document.getElementById("artista");
    const genero = document.getElementById("genero");
    const comentario = document.getElementById("comentario");
    const terminos = document.getElementById("terminos");
    const origen = document.querySelector('input[name="origen"]:checked');

    // Validaciones
    if (nombre.value === "") {
        mostrarError(nombre, "Ingrese su nombre");
        formularioValido = false;
    }

    if (cancion.value === "") {
        mostrarError(cancion, "Ingrese el nombre de la cancion");
        formularioValido = false;
    }

    if (artista.value === "") {
        mostrarError(artista, "Ingrese el nombre del artista(s)");
        formularioValido = false;
    }

    if (genero.value === "") {
        mostrarError(genero, "Seleccione un genero");
        formularioValido = false;
    }

    // Validar radio
    const errorRadio = document.getElementById("errorRadio");

    if (!origen) {
        errorRadio.textContent = "Seleccione una opcion";
        formularioValido = false;
    }

    if (comentario.value.length < 10) {
        mostrarError(comentario, "Escribe al menos 10 caracteres");
        formularioValido = false;
    }

    // Validar checkbox
    const errorCheck = document.getElementById("errorCheck");

    if (!terminos.checked) {
        errorCheck.textContent = "Debe aceptar los terminos";
        formularioValido = false;
    }

    // Si todo está correcto
    if (formularioValido) {

        const fila = document.createElement("tr");

        fila.innerHTML = `
            <td>${nombre.value}</td>
            <td>${cancion.value}</td>
            <td>${artista.value}</td>
            <td>${genero.value}</td>
            <td>${origen.value}</td>
            <td>${comentario.value}</td>
        `;

        tabla.appendChild(fila);

        formulario.reset();
    }

});

function mostrarError(campo, mensaje) {

    campo.classList.add("invalido");

    campo.nextElementSibling.textContent = mensaje;

}

function limpiarErrores() {

    const errores = document.querySelectorAll(".error");

    errores.forEach(error => {
        error.textContent = "";
    });

    const campos = document.querySelectorAll("input[type=text], textarea, select");

    campos.forEach(campo => {
        campo.classList.remove("invalido");
    });

}