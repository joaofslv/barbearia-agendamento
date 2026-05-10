const API = 'http://localhost:3010';

carregarServicos();

/* =========================
   FLATPICKR
========================= */

flatpickr("#data", {

  locale: "pt",

  dateFormat: "Y-m-d",

  minDate: "today",

  disableMobile: true
});

/* =========================
   CARREGAR SERVIÇOS
========================= */

async function carregarServicos() {

  try {

    const resposta = await fetch(
      `${API}/servicos`
    );

    const servicos = await resposta.json();

    const select =
      document.getElementById('servico');

    select.innerHTML = '';

    servicos.forEach(servico => {

      const option =
        document.createElement('option');

      option.value = servico.id;

      option.innerText = servico.nome;

      select.appendChild(option);
    });

  } catch (erro) {

    console.log(erro);

    alert('Erro ao carregar serviços');
  }
}

/* =========================
   BUSCAR HORÁRIOS
========================= */

async function buscarHorarios() {

  const data =
    document.getElementById('data').value;

  const servicoId =
    document.getElementById('servico').value;

  if (!data) {

    alert('Selecione uma data');

    return;
  }

  const container =
    document.getElementById('horarios');

  container.innerHTML = `
    <p>Carregando horários...</p>
  `;

  try {

    const resposta = await fetch(
      `${API}/disponibilidade?data=${data}&servicoId=${servicoId}`
    );

    const horarios = await resposta.json();

    container.innerHTML = '';

    if (horarios.length === 0) {

      container.innerHTML = `
        <p>Nenhum horário disponível.</p>
      `;

      return;
    }

    horarios.forEach(horario => {

      const btn =
        document.createElement('button');

      btn.innerText = horario;

      btn.classList.add('horario-btn');

      btn.onclick = () => {

        document
          .querySelectorAll('.horario-btn')
          .forEach(b => {
            b.classList.remove('selecionado');
          });

        btn.classList.add('selecionado');

        /* DATA FORMATADA */

        const partes = data.split('-');

        const dataFormatada =
          `${partes[2]}/${partes[1]}/${partes[0]}`;

        /* MOSTRA AO USUÁRIO */

        document.getElementById('dataHora').value =
          `${dataFormatada} às ${horario}`;

        /* SALVA DATA ORIGINAL */

        document.getElementById('dataHora')
          .dataset.original =
            `${data}T${horario}:00`;

      };

      container.appendChild(btn);
    });

  } catch (erro) {

    console.log(erro);

    container.innerHTML = `
      <p>Erro ao carregar horários.</p>
    `;
  }
}

/* =========================
   AGENDAR
========================= */

async function agendar() {

  const cliente =
    document.getElementById('cliente').value;

  const servicoId = Number(
    document.getElementById('servico').value
  );

  const dataHora =
    document.getElementById('dataHora')
      .dataset.original;

  if (!cliente || !dataHora) {

    alert('Preencha todos os campos');

    return;
  }

  try {

    const resposta = await fetch(
      `${API}/agendamentos`,
      {
        method: 'POST',

        headers: {
          'Content-Type': 'application/json'
        },

        body: JSON.stringify({
          cliente,
          servicoId,
          dataHora
        })
      }
    );

    const dados = await resposta.json();

    console.log(dados);

    alert('Agendamento realizado com sucesso');

    document.getElementById('cliente').value = '';

    document.getElementById('dataHora').value = '';

    buscarHorarios();

  } catch (erro) {

    console.log(erro);

    alert('Erro ao realizar agendamento');
  }
}