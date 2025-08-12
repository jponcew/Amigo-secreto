const inputamigo = document.getElementById("amigo");
const listaAmigos = [];
const ulListaAmigos = document.getElementById("listaAmigos");
const ulResultado = document.getElementById("resultado");
function agregarAmigo(){
    if (inputamigo.value == ""){
        alert("debes ingresar un nombre");
    }
  
     listaAmigos.push(inputamigo.value);
    
    ulListaAmigos.innerHTML += `<li>${inputamigo.value}</li>`;
}
function sortearAmigo() {
    const random = Math.floor(Math.random() * listaAmigos.length);
    const amigosecreto = listaAmigos[random]
    ulResultado.innerHTML = `<li> El amigo secreto es :${amigosecreto}</li>`;
};



