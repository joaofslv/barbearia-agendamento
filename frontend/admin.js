const API = 'http://localhost:3010';

carregarAgendamentos();

async function carregarAgendamentos() {

  const tbody =
    document.getElementById(
      'listaAgendamentos'
    );

  tbody.innerHTML =
    `<tr><td colspan="5">Carregando...</td></tr>`;

  try {

    const resposta =
      await fetch(`${API}/agendamentos`);

    const agendamentos =
      await resposta.json();

    tbody.innerHTML = '';

    let faturamento = 0;

    agendamentos.forEach(ag => {

      faturamento += ag.preco || 0;

      const tr =
        document.createElement('tr');

      const data =
        new Date(
          ag.data_hora
        ).toLocaleString('pt-BR');

      tr.innerHTML = `
        <td>${ag.cliente}</td>

        <td>${ag.servico}</td>

        <td>${data}</td>

        <td>
          <span class="
            status-${ag.status}
          ">
            ${ag.status}
          </span>
        </td>

        <td>

          <div class="acoes">

            <button
              class="btn-editar"
              onclick="editarAgendamento(${ag.id})"
            >
              Editar
            </button>

            <button
              class="btn-excluir"
              onclick="excluirAgendamento(${ag.id})"
            >
              Excluir
            </button>

          </div>

        </td>
      `;

      tbody.appendChild(tr);
    });

    document.getElementById(
      'totalHoje'
    ).innerText =
      agendamentos.length;

    document.getElementById(
      'totalSemana'
    ).innerText =
      agendamentos.length;

    document.getElementById(
      'faturamento'
    ).innerText =
      `R$ ${faturamento}`;

  } catch (erro) {

    console.log(erro);
  }
}

/* EDITAR */

async function editarAgendamento(id) {

  const cliente =
    prompt('Novo nome');

  if (!cliente) return;

  const dataHora =
    prompt(
      'Nova data/hora\n\nFormato:\n2025-12-25T14:00:00'
    );

  if (!dataHora) return;

  const status =
    prompt(
      'Status:\n\nagendado\nconcluido\ncancelado'
    );

  try {

    await fetch(
      `${API}/agendamentos/${id}`,
      {
        method: 'PUT',

        headers: {
          'Content-Type': 'application/json'
        },

        body: JSON.stringify({
          cliente,
          dataHora,
          status
        })
      }
    );

    carregarAgendamentos();

  } catch (erro) {

    console.log(erro);

    alert('Erro ao editar');
  }
}

/* EXCLUIR */

async function excluirAgendamento(id) {

  const confirmar =
    confirm(
      'Deseja excluir este agendamento?'
    );

  if (!confirmar) return;

  try {

    await fetch(
      `${API}/agendamentos/${id}`,
      {
        method: 'DELETE'
      }
    );

    carregarAgendamentos();

  } catch (erro) {

    console.log(erro);

    alert('Erro ao excluir');
  }
}