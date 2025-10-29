const form = document.getElementById("cadastroForm");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  // Captura os dados
  const aluno = {
    nome: document.getElementById("nome").value,
    nascimento: document.getElementById("nascimento").value,
    rg: document.getElementById("rg").value,
    email: document.getElementById("email").value,
    telefone: document.getElementById("telefone").value,
    cidade: document.getElementById("cidade").value,
  };

  // Pega lista atual do localStorage
  const alunos = JSON.parse(localStorage.getItem("alunos")) || [];

  // Adiciona novo aluno
  alunos.push(aluno);

  // Salva de volta
  localStorage.setItem("alunos", JSON.stringify(alunos));

  alert("✅ Aluno cadastrado com sucesso!");
  form.reset();
});
