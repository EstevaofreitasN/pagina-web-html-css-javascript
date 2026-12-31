// JavaScript: cuida da interação (o clique no botão)
const botao = document.getElementById("botao");
const mensagem = document.getElementById("mensagem");

botao.addEventListener("click", function () {
  mensagem.textContent = "Você clicou! JavaScript funcionando.";
});
