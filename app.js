//Array para almacenar los nombres
let amigos = []

//Implementa una función para agregar amigos

//Capturar el valor del campo de entrada
function agregarAmigo(){
    // Expresión regular: solo letras y espacios
    let soloLetras = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;
    
    let input = document.getElementById("amigo")
    let amigo = input.value.trim();

    if (amigo === "" || !soloLetras.test(amigo)){
        alert("Por favor inserte un nombre")
        input.value = "";
    }else{
        amigos.push(amigo);
        console.log(amigos);
        input.value = "";
        mostrarLista();
    }
}

//FUNCION PARA MOSTRAR LISTA
function mostrarLista(){
    //Obtener el elemento de la lista
    let listaAmigos = document.querySelector('#listaAmigos');
    listaAmigos.innerHTML = "";

    for (let i = 0 ; i<(amigos.length); i++){
        let item = document.createElement('li');
        item.textContent = amigos[i];
        listaAmigos.appendChild(item);
    }
}

//FUNCION PARA SORTEAR AMIGO

function sortearAmigo(){
    //Validar que haya amigos disponibles
    if (amigos.length === 0){
        alert("No hay ningun amigo en la lista");
        return;
    } 

    //Indice Aleatorio
    let indiceAleatorio = Math.floor(Math.random() * amigos.length);
    //Obtener Nombre Sorteado
    let amigoGanador = amigos[indiceAleatorio];
    resultadoGanador = document.querySelector('#resultado');
    resultadoGanador.innerHTML = `El amigo sorteado es: <strong>${amigoGanador}</strong>`;
    document.querySelector('.button-draw').disabled = true;
    document.querySelector('.button-add').disabled = true;
}
