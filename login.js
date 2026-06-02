const formLogin = document.getElementById("formLogin");

formLogin.addEventListener("submit", async function (event) {
  event.preventDefault();

  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;

  const resposta = await fetch("http://localhost:8080/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ email, senha })
  });

  const dados = await resposta.json();

  alert(dados.mensagem);

  if (dados.mensagem === "Login realizado com sucesso") {
    localStorage.setItem("emailUsuario", email);
    window.location.href = "dashboard.html";
  }
});