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

if(
nome == "" ||
email == "" ||
idade == "" ||
peso == "" ||
tipo == "" ||
telefone == "" ||
cidade == "" ||
estado == ""
){
mensagem.innerHTML = "Faltou preencher campos";

if(nome.split(" ").length < 2){
mensagem.innerHTML = "Digite nome e sobrenome";
return;
}

if(email.indexOf("@") == -1){
mensagem.innerHTML = "Email inválido";
return;
}

if(idade < 16){
mensagem.innerHTML = "Precisa ter 16 anos";
return;
}
if(peso < 50){
mensagem.innerHTML = "Peso abaixo do mínimo";
return;
}

if(isNaN(telefone)){
mensagem.innerHTML = "Telefone só número";
return;
}
return;
}

let pessoa = {
nome:nome,
email:email,
idade:idade,
peso:peso,
tipoSanguineo:tipo,
telefone:telefone,
cidade:cidade,
estado:estado
};

doadores.push(pessoa);