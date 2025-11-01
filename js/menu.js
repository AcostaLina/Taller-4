window.onload = function() {
    var titulo = document.createElement("h1");
    titulo.textContent = "Guía Definitiva: HTML";
    document.body.appendChild(titulo);

 
    var descripcion = document.createElement("p");
    descripcion.textContent = "Seleccione un ejercicio para practicar las etiquetas solicitadas en clase.";
    document.body.appendChild(descripcion);


    var linea = document.createElement("hr");
    document.body.appendChild(linea);

    var subtitulo = document.createElement("h2");
    subtitulo.textContent = "Ejercicios";
    document.body.appendChild(subtitulo);


    var lista = document.createElement("ul");


    var item1 = document.createElement("li");
    var enlace1 = document.createElement("a");
    enlace1.href = "html/ejercicio1.html";
    enlace1.textContent = "Ejercicio #1";
    item1.appendChild(enlace1);
    lista.appendChild(item1);

  
    var item3 = document.createElement("li");
    var enlace3 = document.createElement("a");
    enlace3.href = "html/ejercicio3.html";
    enlace3.textContent = "Ejercicio #3";
    item3.appendChild(enlace3);
    lista.appendChild(item3);

    var item4 = document.createElement("li");
    var enlace4 = document.createElement("a");
    enlace4.href = "html/ejercicio4.html";
    enlace4.textContent = "Ejercicio #4";
    item4.appendChild(enlace4);
    lista.appendChild(item4);


    document.body.appendChild(lista);

   
    var nota = document.createElement("p");
    nota.innerHTML = "H1–H6, varios &lt;p&gt;, &lt;strong&gt;, &lt;em&gt;. Tema: HTML como lenguaje de marcado (no programación).";
    document.body.appendChild(nota);
};
