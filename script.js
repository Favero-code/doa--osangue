let doadores = [];

let form = document.getElementById("formDoacao");
let mensagem = document.getElementById("mensagem");
let lista = document.getElementById("lista");

form.addEventListener("submit", function(e){

    e.preventDefault();

    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let idade = document.getElementById("idade").value;
    let peso = document.getElementById("peso").value;

    let tipo = document.getElementById("tipoSanguineo").value;
    let telefone = document.getElementById("telefone").value;
    let cidade = document.getElementById("cidade").value;
    let estado = document.getElementById("estado").value;

});

if(email == ""){
mensagem.innerHTML = "Digite email";
return;
}