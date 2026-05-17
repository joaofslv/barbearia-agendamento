const API = 'http://localhost:3010';

carregarAgendamentos();
carregarServicos();

/* =========================
   AGENDAMENTOS
========================= */

async function carregarAgendamentos() {

  try {

    const resposta =
      await fetch(
        `${API}/agendamentos`
      );

    const agendamentos =
      await resposta.json();

    const lista =
      document.getElementById(
        'listaAgendamentos'
      );

    lista.innerHTML = '';

    let concluidos = 0;

    let faturamento = 0;

    document.getElementById(
      'totalAgendamentos'
    ).innerText =
      agendamentos.length;

    agendamentos.forEach(ag => {

      if (
        ag.status === 'concluido'
      ) {

        concluidos++;

        faturamento +=
          Number(ag.preco) || 0;
      }

      const data =
        new Date(
          ag.data_hora
        ).toLocaleString(
          'pt-BR',
          {
            dateStyle: 'short',
            timeStyle: 'short'
          }
        );

      lista.innerHTML += `

        <div class="agendamento">

          <div>

            <h3>
              ${ag.cliente}
            </h3>

            <p>
              ${ag.servico}
            </p>

            <p>
              ${data}
            </p>

            <span
              class="
                status
                ${ag.status}
              "
            >
              ${ag.status}
            </span>

          </div>

          <div class="servico-acoes">

            <button
              class="btn-editar"
              onclick="
                editarAgendamento(
                  ${ag.id}
                )
              "
            >
              Editar
            </button>

            <button
              class="btn-concluir"
              onclick="
                concluirAgendamento(
                  ${ag.id}
                )
              "
            >
              Concluir
            </button>

            <button
              class="btn-excluir"
              onclick="
                excluirAgendamento(
                  ${ag.id}
                )
              "
            >
              Excluir
            </button>

          </div>

        </div>

      `;
    });

    document.getElementById(
      'totalConcluidos'
    ).innerText =
      concluidos;

    document.getElementById(
      'faturamento'
    ).innerText =
      `R$ ${faturamento}`;

  } catch (erro) {

    console.log(erro);

    alert(
      'Erro ao carregar agendamentos'
    );
  }
}

/* =========================
   CONCLUIR
========================= */

async function concluirAgendamento(id) {

  try {

    await fetch(
      `${API}/agendamentos/${id}/status`,
      {
        method: 'PUT',

        headers: {
          'Content-Type':
            'application/json'
        },

        body: JSON.stringify({
          status: 'concluido'
        })
      }
    );

    carregarAgendamentos();

  } catch (erro) {

    console.log(erro);
  }
}

/* =========================
   EXCLUIR
========================= */

async function excluirAgendamento(id) {

  const confirmar =
    confirm(
      'Excluir agendamento?'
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
  }
}

/* =========================
   EDITAR AGENDAMENTO
========================= */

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
          'Content-Type':
            'application/json'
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

/* =========================
   SERVIÇOS
========================= */

async function carregarServicos() {

  try {

    const resposta =
      await fetch(
        `${API}/servicos`
      );

    const servicos =
      await resposta.json();

    const lista =
      document.getElementById(
        'listaServicos'
      );

    lista.innerHTML = '';

    servicos.forEach(servico => {

      lista.innerHTML += `

        <div class="servico-item">

          <div class="servico-info">

            <h3>
              ${servico.nome}
            </h3>

            <p>
              ${servico.duracao} min •
              R$ ${servico.preco}
            </p>

          </div>

          <div class="servico-acoes">

            <button
              class="btn-editar"
              onclick="
                editarServico(
                  ${servico.id},
                  '${servico.nome}',
                  ${servico.duracao},
                  ${servico.preco}
                )
              "
            >
              Editar
            </button>

            <button
              class="btn-excluir"
              onclick="
                excluirServico(
                  ${servico.id}
                )
              "
            >
              Excluir
            </button>

          </div>

        </div>

      `;
    });

  } catch (erro) {

    console.log(erro);

    alert('Erro ao carregar serviços');
  }
}

/* =========================
   CRIAR SERVIÇO
========================= */

async function criarServico() {

  const nome =
    document.getElementById(
      'novoServico'
    ).value;

  const duracao =
    Number(
      document.getElementById(
        'novaDuracao'
      ).value
    );

  const preco =
    Number(
      document.getElementById(
        'novoPreco'
      ).value
    );

  if (
    !nome ||
    !duracao ||
    !preco
  ) {

    alert(
      'Preencha todos os campos'
    );

    return;
  }

  try {

    await fetch(
      `${API}/servicos`,
      {
        method: 'POST',

        headers: {
          'Content-Type':
            'application/json'
        },

        body: JSON.stringify({
          nome,
          duracao,
          preco
        })
      }
    );

    document.getElementById(
      'novoServico'
    ).value = '';

    document.getElementById(
      'novaDuracao'
    ).value = '';

    document.getElementById(
      'novoPreco'
    ).value = '';

    carregarServicos();

  } catch (erro) {

    console.log(erro);

    alert(
      'Erro ao criar serviço'
    );
  }
}

/* =========================
   EDITAR SERVIÇO
========================= */

async function editarServico(
  id,
  nomeAtual,
  duracaoAtual,
  precoAtual
) {

  const nome =
    prompt(
      'Nome do serviço',
      nomeAtual
    );

  if (!nome) return;

  const duracao =
    prompt(
      'Duração',
      duracaoAtual
    );

  if (!duracao) return;

  const preco =
    prompt(
      'Preço',
      precoAtual
    );

  if (!preco) return;

  try {

    await fetch(
      `${API}/servicos/${id}`,
      {
        method: 'PUT',

        headers: {
          'Content-Type':
            'application/json'
        },

        body: JSON.stringify({
          nome,
          duracao,
          preco
        })
      }
    );

    carregarServicos();

  } catch (erro) {

    console.log(erro);

    alert(
      'Erro ao editar'
    );
  }
}

/* =========================
   EXCLUIR SERVIÇO
========================= */

async function excluirServico(id) {

  const confirmar =
    confirm(
      'Excluir serviço?'
    );

  if (!confirmar) return;

  try {

    await fetch(
      `${API}/servicos/${id}`,
      {
        method: 'DELETE'
      }
    );

    carregarServicos();

  } catch (erro) {

    console.log(erro);

    alert(
      'Erro ao excluir'
    );
  }
}