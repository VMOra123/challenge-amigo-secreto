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
    }
}

