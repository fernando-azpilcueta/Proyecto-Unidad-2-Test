// Arreglo con los enunciados de las preguntas
let preguntas = [
  "¿Cuál es el nombre del vaquero protagonista en Toy Story?",
  "¿Quién es el dueño de los juguetes en la primera película?",
  "¿Qué tipo de juguete es Buzz Lightyear?",
  "¿Cuál es el miedo principal de los juguetes en la película?",
  "¿Qué personaje vive destruyendo juguetes en la primera película?"
];

// Arreglo de 2 dimensiones con las opciones de cada pregunta
let opciones = [
  ["Jessie", "Woody", "Andy", "Rex", "Buzz"],
  ["Sid", "Andy", "Bonnie", "Molly", "Emily"],
  ["Un vaquero", "Un dinosaurio", "Un astronauta", "Un perro", "Un soldado"],
  ["Que los pinten de otro color", "Que Andy los pierda", "Que Andy los reemplace por nuevos juguetes", "Que Sid los arregle", "Que se rompan"],
  ["Andy", "Sid", "Hamm", "Slinky", "Bo Peep"]
];

let puntajePorOpcion = [
  [0, 5, 0, 0, 0],  // Pregunta 1: "Woody" es la correcta
  [0, 5, 0, 0, 0],  // Pregunta 2: "Andy" es la correcta
  [0, 0, 5, 0, 0],  // Pregunta 3: "Un astronauta" es la correcta
  [0, 0, 5, 0, 0],  // Pregunta 4: "Que Andy los reemplace por nuevos juguetes" es la correcta
  [0, 5, 0, 0, 0]   // Pregunta 5: "Sid" es la correcta
];

//let = var
var puntaje = 0; //Irá acumulando el puntaje obtenido pregunta a pregunta
var i = 0; //la variable me indica en cuál pregunta estoy actualmente.

function mostrarResultados(){
    document.getElementById("card").innerHTML = "<h2>Tu puntaje es "+puntaje+"</h2>";
    //si mi puntaje es mayor a 15, que me diga se bastante de toy story
    //si el puntaje es 25, que me diga que soy un fanaticooo
    //y si el puntaje es menor a 15, que me diga que no conozco mucho de la pelicula

}


function actualizarPuntaje(indiceOpcion){
    puntaje = puntaje + puntajePorOpcion[i][indiceOpcion];
    i=i+1; //se cambio a la siguiente pregunta

    if(i<preguntas.length){  //i: 0, 1, 2, 3, 4
        siguientePregunta();
    }
    else{
        mostrarResultados();
    }
}


function siguientePregunta(){ //poner en html la pregunta actual ( la variable i lo indica)
    document.getElementById("pregunta").innerHTML = preguntas[i];

    document.getElementById("op1").innerHTML = opciones[i][0];
    document.getElementById("op2").innerHTML = opciones[i][1];
    document.getElementById("op3").innerHTML = opciones[i][2];
    document.getElementById("op4").innerHTML = opciones[i][3];
    document.getElementById("op5").innerHTML = opciones[i][4];
}

siguientePregunta(); // ejecutamos la primera pregunta

//agregando evento a botones

document.getElementById("op1").addEventListener("click",function(){
    actualizarPuntaje(0);
});

document.getElementById("op2").addEventListener("click",function(){
    actualizarPuntaje(1);
});

document.getElementById("op3").addEventListener("click",function(){
    actualizarPuntaje(2);
});

document.getElementById("op4").addEventListener("click",function(){
    actualizarPuntaje(3);
});

document.getElementById("op5").addEventListener("click",function(){
    actualizarPuntaje(4);
});