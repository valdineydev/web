const emailUsuario = localStorage.getItem("emailUsuario");

if (!emailUsuario) {
  window.location.href = "index.html";
}

document.getElementById("emailUsuario").textContent = emailUsuario;
document.getElementById("mensagemBoasVindas").textContent = "Bem-vindo!";

document.getElementById("btnSair").addEventListener("click", function () {
  localStorage.removeItem("emailUsuario");
  window.location.href = "index.html";
});