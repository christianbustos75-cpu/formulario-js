const form = document.getElementById("formulario");
form.addEventListener("submit", function(e) {
    e.preventDefault();
    let nombre = document.getElementById("nombre").value;
    let correo = document.getElementById("correo").value;
    let mensaje = document.getElementById("mensaje").value;
    let resultado = document.getElementById("resultado");
    if (nombre === "" || correo === "" || mensaje === "") {
        resultado.textContent = "Todos los campos son obligatorios";
        resultado.className = "error";
        return;
    }
    let regex = /^[^@]+@[^@]+\.[a-zA-Z]{2,}$/;
    if (!regex.test(correo)) {
        resultado.textContent = "Correo inválido";
        resultado.className = "error";
        return;
    }
    resultado.textContent = "Enviando...";
    resultado.className = "";
    new Promise((resolve, reject) => {
        setTimeout(() => {
            let exito = Math.random() > 0.3;
            if (exito) resolve();
            else reject();
        }, 2000);
    })
    .then(() => {
        resultado.textContent = "Mensaje enviado correctamente";
    })
    .catch(() => {
        resultado.textContent = "Error al enviar";
        resultado.className = "error";
    });
});