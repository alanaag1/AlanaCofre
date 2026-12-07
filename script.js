const botao = document.getElementById("botao");
let msg;
let textoMensagem = document.getElementById("msg");
const cofrefechado = document.getElementById("cofrefechado");
const cofreaberto = document.getElementById("cofreaberto");
let min = 1;
let max = 50;
let rand = Math.floor(Math.random() * (max - min + 1)) + min;
 var tentativas=7;

botao.addEventListener("click", function() {

    let qtd = document.getElementById("quantity").value;
    let tent = document.getElementById("tentativas");

    if (qtd.length == 0) {
        msg = "Informe um número entre 1 e 50 para começar";
    }
    else if (qtd < 1 || qtd > 50) {
        msg = "O número digitado tem que ser entre 1 e 50.";
    }
    else if (Number(qtd) == rand) {
        msg = "Você acertou! :D";
         cofrefechado.style.display = "none"; 
        cofreaberto.style.display = "block";
    }
    else if (Number(qtd) > rand) {
        msg = "O número é menor!";
    }
    else if (Number(qtd) < rand) {
        msg = "O número é maior :/";

    }

    textoMensagem.textContent = msg;

   
    if(tentativas<=7 && tentativas>0) {
        tentativas = tentativas-1;
    }
    tent.textContent = tentativas;
    if(tentativas == 0){
        alert("você atingiu o limite de tentativas!");
    }
});