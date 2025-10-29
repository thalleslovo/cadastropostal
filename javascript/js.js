document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('cadastroForm');
  const tabela = document.querySelector('#tabelaAlunos tbody');
  const campoPesquisa = document.getElementById('pesquisar');

  // --- CADASTRAR ALUNO ---
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const aluno = {
        nome: document.getElementById('nome').value.trim(),
        nascimento: document.getElementById('nascimento').value,
        rg: document.getElementById('rg').value.trim(),
        email: document.getElementById('email').value.trim(),
        telefone: document.getElementById('telefone').value.trim(),
        cidade: document.getElementById('cidade').value.trim(),
      };

      const alunos = JSON.parse(localStorage.getItem('alunos')) || [];
      alunos.push(aluno);
      localStorage.setItem('alunos', JSON.stringify(alunos));

      form.reset();
      alert('✅ Aluno cadastrado com sucesso!');
    });
  }

  // --- EXIBIR LISTA DE ALUNOS ---
  if (tabela) {
    carregarAlunos();

    // Filtro de pesquisa
    campoPesquisa.addEventListener('input', (e) => {
      const termo = e.target.value.toLowerCase();
      const linhas = tabela.querySelectorAll('tr');

      linhas.forEach(linha => {
        const nome = linha.querySelector('td').textContent.toLowerCase();
        linha.style.display = nome.includes(termo) ? '' : 'none';
      });
    });
  }

  // --- FUNÇÃO PARA CARREGAR ALUNOS NA TABELA ---
  function carregarAlunos() {
    tabela.innerHTML = '';
    const alunos = JSON.parse(localStorage.getItem('alunos')) || [];

    if (alunos.length === 0) {
      tabela.innerHTML = '<tr><td colspan="7">Nenhum aluno cadastrado.</td></tr>';
      return;
    }

    alunos.forEach((aluno, index) => {
      const linha = document.createElement('tr');
      linha.innerHTML = `
        <td>${aluno.nome}</td>
        <td>${aluno.nascimento}</td>
        <td>${aluno.rg}</td>
        <td>${aluno.email}</td>
        <td>${aluno.telefone}</td>
        <td>${aluno.cidade}</td>
        <td>
          <button class="excluir" data-index="${index}">Excluir</button>
        </td>
      `;
      tabela.appendChild(linha);
    });

    // Adiciona evento aos botões de exclusão
    document.querySelectorAll('.excluir').forEach(botao => {
      botao.addEventListener('click', (e) => {
        const indice = e.target.getAttribute('data-index');
        excluirAluno(indice);
      });
    });
  }

  // --- FUNÇÃO PARA EXCLUIR ALUNO ---
  function excluirAluno(indice) {
    const alunos = JSON.parse(localStorage.getItem('alunos')) || [];
    const nome = alunos[indice].nome;

    if (confirm(`Deseja realmente excluir o aluno "${nome}"?`)) {
      alunos.splice(indice, 1);
      localStorage.setItem('alunos', JSON.stringify(alunos));
      carregarAlunos();
    }
  }
});
