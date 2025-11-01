window.onload = function() {
    var titulo = document.createElement("h1");
    titulo.textContent = "HTML: Lenguaje de Contenido";
    document.body.appendChild(titulo);

    
    var parrafo1 = document.createElement("p");
    parrafo1.innerHTML = "El <strong>HTML</strong> (HyperText Markup Language) es el lenguaje estándar para la creación de páginas web. Su función principal es <em>estructurar y dar formato al contenido</em>, permitiendo que los navegadores lo interpreten correctamente.";
    document.body.appendChild(parrafo1);

    
    var subtitulo1 = document.createElement("h2");
    subtitulo1.textContent = "No es un lenguaje de programación";
    document.body.appendChild(subtitulo1);

  
    var parrafo2 = document.createElement("p");
    parrafo2.innerHTML = "A menudo, los estudiantes confunden HTML con un lenguaje de programación. Sin embargo, HTML <strong>no permite ejecutar lógica</strong>, ni crear algoritmos, ni hacer operaciones matemáticas. Su objetivo es <em>describir el contenido</em> y cómo este se organiza en una página web.";
    document.body.appendChild(parrafo2);

  
    var subtitulo2 = document.createElement("h3");
    subtitulo2.textContent = "El concepto de marcado";
    document.body.appendChild(subtitulo2);

    var parrafo3 = document.createElement("p");
    parrafo3.innerHTML = "HTML funciona mediante <strong>etiquetas</strong> o <em>tags</em> que rodean el contenido y le otorgan significado. Por ejemplo, la etiqueta <code>&lt;p&gt;</code> indica que el texto es un párrafo, mientras que <code>&lt;h1&gt;</code> indica un encabezado principal.";
    document.body.appendChild(parrafo3);

  
    var subtitulo3 = document.createElement("h3");
    subtitulo3.textContent = "Estructura básica";
    document.body.appendChild(subtitulo3);

 
    var parrafo4 = document.createElement("p");
    parrafo4.innerHTML = "Una página HTML comienza con la declaración <code>&lt;!DOCTYPE html&gt;</code>, seguida por las secciones <code>&lt;head&gt;</code> y <code>&lt;body&gt;</code>. En el <em>head</em> se definen los metadatos, mientras que en el <em>body</em> se coloca el contenido visible.";
    document.body.appendChild(parrafo4);

    var subtitulo4 = document.createElement("h4");
    subtitulo4.textContent = "El rol de HTML en la web";
    document.body.appendChild(subtitulo4);


    var parrafo5 = document.createElement("p");
    parrafo5.innerHTML = "En el ecosistema web, HTML es el esqueleto. Luego se complementa con <strong>CSS</strong> para estilos y <strong>JavaScript</strong> para la lógica y la interactividad.";
    document.body.appendChild(parrafo5);

   
    var subtitulo5 = document.createElement("h4");
    subtitulo5.textContent = "Conclusión";
    document.body.appendChild(subtitulo5);

    var parrafo6 = document.createElement("p");
    parrafo6.innerHTML = "Aprender HTML es fundamental para cualquier estudiante de desarrollo web. Recordemos: <strong>HTML no es programación</strong>, sino un <em>lenguaje de marcado</em> que define la estructura del contenido en la web.";
    document.body.appendChild(parrafo6);

   
    var enlaceVolver = document.createElement("a");
    enlaceVolver.href = "../index.html";
    enlaceVolver.textContent = "Volver a la página principal";
    document.body.appendChild(enlaceVolver);

  
    document.body.appendChild(document.createElement("br"));
    document.body.appendChild(document.createElement("br"));

};