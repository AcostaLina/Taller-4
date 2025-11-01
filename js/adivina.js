window.onload = function() {
    var numeroSecreto = Math.floor(Math.random() * 100) + 1;
    var adivinado = false;

    var titulo = document.createElement("h1");
    titulo.textContent = "Adivina el Número";
    document.body.appendChild(titulo);

    var parrafo = document.createElement("p");
    parrafo.textContent = "He pensado un número entre 1 y 100. ¡Intenta adivinarlo!";
    document.body.appendChild(parrafo);

    while (!adivinado) {
        var intento = prompt("Digita un número entre 1 y 100:");
        
        if (intento === null) {
            break;
        }
        
        intento = Number(intento);

        if (intento === numeroSecreto) {
            alert("¡Felicidades! Adivinaste el número: " + numeroSecreto);
            var resultado = document.createElement("p");
            resultado.textContent = "¡Ganaste! El número era: " + numeroSecreto;
            document.body.appendChild(resultado);
            adivinado = true;
        } else if (intento > numeroSecreto) {
            alert("Muy alto. Intenta con un número más bajo.");
        } else if (intento < numeroSecreto) {
            alert("Muy bajo. Intenta con un número más alto.");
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