window.onload = function() {
    var estudiantes = [];

    var titulo = document.createElement("h1");
    titulo.textContent = "Sistema de Registro de Estudiantes";
    document.body.appendChild(titulo);

    var continuar = true;

    while (continuar) {
        var opcion = prompt("Seleccione una opción:\n1. Agregar estudiante\n2. Buscar estudiante\n3. Salir");

        if (opcion === "1") {
            var nombre = prompt("Agregar un estudiante:");
            var edad = prompt("Edad:");
            var identificacion = prompt("Número de identificación:");

            var estudiante = {
                nombre: nombre,
                edad: Number(edad),
                identificacion: identificacion
            };

            estudiantes.push(estudiante);
            alert("Estudiante agregado exitosamente");

        } else if (opcion === "2") {
            var buscarId = prompt("Ingrese el número de identificación a buscar:");
            var encontrado = false;

            for (var i = 0; i < estudiantes.length; i++) {
                if (estudiantes[i].identificacion === buscarId) {
                    var info = "Nombre: " + estudiantes[i].nombre + 
                               ", Edad: " + estudiantes[i].edad + 
                               ", Número de Identificación: " + estudiantes[i].identificacion;
                    alert(info);
                    
                    var resultado = document.createElement("p");
                    resultado.textContent = info;
                    document.body.appendChild(resultado);
                    
                    encontrado = true;
                    break;
                }
            }

            if (!encontrado) {
                alert("Estudiante no encontrado");
            }

        } else if (opcion === "3") {
            continuar = false;
        }
    }

    var br = document.createElement("br");
    document.body.appendChild(br);

    var botonVolver = document.createElement("button");
    botonVolver.textContent = "Volver al Menú";
    botonVolver.onclick = function() {
        window.location.href = "../index.html";
    };
    document.body.appendChild(botonVolver);
};