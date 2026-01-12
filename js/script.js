// ----------------------
// CADASTRO
// ----------------------
const form = document.getElementById("formTarefa");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const descricao = document.getElementById("descricao").value.trim();
    const prioridade = document.getElementById("prioridade").value;

    if (nome === "" || descricao === "" || prioridade === "") {
      document.getElementById("mensagem").innerText = "Preencha todos os campos!";
      return;
    }

    if (prioridade < 1 || prioridade > 5) {
      document.getElementById("mensagem").innerText = "Prioridade deve ser entre 1 e 5!";
      return;
    }

    fetch("http://localhost:8080/tarefas", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nome: nome,
        descricao: descricao,
        prioridade: prioridade,
        concluida: false
      })
    })
      .then(res => {
        if (!res.ok) throw new Error("Erro ao salvar");
        return res.json();
      })
      .then(() => {
        document.getElementById("mensagem").innerText = "Tarefa salva com sucesso!";
        form.reset();
      })
      .catch(() => {
        document.getElementById("mensagem").innerText = "Erro ao salvar tarefa.";
      });
  });
}

// ----------------------
// LISTAGEM
// ----------------------
const lista = document.getElementById("listaTarefas");
if (lista) {
  carregarTarefas();
}

function carregarTarefas() {
  fetch("http://localhost:8080/tarefas")
    .then(r => r.json())
    .then(tarefas => {
      lista.innerHTML = "";
      tarefas.forEach(t => {
        const estilo = t.concluida ? "text-decoration: line-through; color: gray;" : "";

        const li = document.createElement("li");
        li.innerHTML = `
          <span style="${estilo}">
            ${t.nome} - ${t.descricao} (Prioridade ${t.prioridade})
          </span>
          <div>
            <button onclick="concluirTarefa(${t.id})">Concluir</button>
            <button onclick="removerTarefa(${t.id})">Remover</button>
          </div>
        `;
        lista.appendChild(li);
      });
    });
}

// ----------------------
// CONCLUIR
// ----------------------
function concluirTarefa(id) {
  fetch(`http://localhost:8080/tarefas/${id}/concluir`, {
    method: "PUT"
  }).then(() => carregarTarefas());
}

// ----------------------
// REMOVER
// ----------------------
function removerTarefa(id) {
  fetch(`http://localhost:8080/tarefas/${id}`, {
    method: "DELETE"
  }).then(() => carregarTarefas());
}
