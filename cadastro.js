const formCadastro = document.getElementById("formCadastro");

formCadastro.addEventListener("submit", async function (event) {
  event.preventDefault();

  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;
  const confirmarSenha = document.getElementById("confirmarSenha").value;

  if (senha !== confirmarSenha) {
    alert("As senhas não conferem");
    return;
  }

  const resposta = await fetch("http://localhost:8080/auth/cadastro", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ nome, email, senha })
  });

  const dados = await resposta.json();

  alert(dados.mensagem);

  if (dados.mensagem === "Usuário cadastrado com sucesso") {
    window.location.href = "index.html";
  }
});