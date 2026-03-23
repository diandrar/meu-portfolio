document.getElementById("formContato").addEventListener("submit", function(e) {
  e.preventDefault();

  let nome = document.getElementById("nome").value;
  let email = document.getElementById("email").value;
  let msg = document.getElementById("mensagem").value;
  let erro = document.getElementById("msgErro");

  if (nome === "" || email === "" || msg === "") {
    erro.textContent = "Preencha todos os campos!";
    erro.style.color = "red";
  } else {
    erro.textContent = "Mensagem enviada com sucesso!";
    erro.style.color = "green";
  }
});