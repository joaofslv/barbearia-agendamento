const express = require('express');

const cors = require('cors');

const pool = require('./db');

const app = express();

app.use(cors());

app.use(express.json());

/* =========================
   BUSCAR SERVIÇOS
========================= */

app.get('/servicos', async (req, res) => {

  try {

    const resultado = await pool.query(`
      SELECT *
      FROM servicos
      ORDER BY id
    `);

    res.json(resultado.rows);

  } catch (erro) {

    console.log(erro);

    res.status(500).json({
      erro: 'Erro ao buscar serviços'
    });
  }
});

/* =========================
   DISPONIBILIDADE
========================= */

app.get('/disponibilidade', async (req, res) => {

  try {

    const { data, servicoId } = req.query;

    if (!data || !servicoId) {

      return res.status(400).json({
        erro: 'Data e serviço são obrigatórios'
      });
    }

    const servicoResultado =
      await pool.query(
        `
        SELECT *
        FROM servicos
        WHERE id = $1
        `,
        [servicoId]
      );

    const servico =
      servicoResultado.rows[0];

    if (!servico) {

      return res.status(404).json({
        erro: 'Serviço não encontrado'
      });
    }

    const horariosBase = [

      '08:00',
      '09:00',
      '10:00',
      '11:00',
      '13:00',
      '14:00',
      '15:00',
      '16:00',
      '17:00'
    ];

    const agendamentosResultado =
      await pool.query(
        `
        SELECT *
        FROM agendamentos
        WHERE DATE(data_hora) = $1
        `,
        [data]
      );

    const agendamentos =
      agendamentosResultado.rows;

    const horariosDisponiveis =
      horariosBase.filter(horario => {

        const horarioAtual =
          new Date(`${data}T${horario}:00`);

        const horarioFimAtual =
          new Date(
            horarioAtual.getTime() +
            servico.duracao * 60000
          );

        const conflito =
          agendamentos.some(agendamento => {

            const inicioExistente =
              new Date(agendamento.data_hora);

            const fimExistente =
              new Date(
                inicioExistente.getTime() +
                agendamento.duracao * 60000
              );

            return (
              horarioAtual < fimExistente &&
              horarioFimAtual > inicioExistente
            );
          });

        return !conflito;
      });

    res.json(horariosDisponiveis);

  } catch (erro) {

    console.log(erro);

    res.status(500).json({
      erro: 'Erro ao buscar disponibilidade'
    });
  }
});

/* =========================
   CRIAR AGENDAMENTO
========================= */

app.post('/agendamentos', async (req, res) => {

  try {

    const {
      cliente,
      servicoId,
      dataHora
    } = req.body;

    if (
      !cliente ||
      !servicoId ||
      !dataHora
    ) {

      return res.status(400).json({
        erro: 'Campos obrigatórios'
      });
    }

    const servicoResultado =
      await pool.query(
        `
        SELECT *
        FROM servicos
        WHERE id = $1
        `,
        [servicoId]
      );

    const servico =
      servicoResultado.rows[0];

    if (!servico) {

      return res.status(404).json({
        erro: 'Serviço não encontrado'
      });
    }

    const data =
      dataHora.split('T')[0];

    const agendamentosResultado =
      await pool.query(
        `
        SELECT *
        FROM agendamentos
        WHERE DATE(data_hora) = $1
        `,
        [data]
      );

    const agendamentos =
      agendamentosResultado.rows;

    const inicioNovo =
      new Date(dataHora);

    const fimNovo =
      new Date(
        inicioNovo.getTime() +
        servico.duracao * 60000
      );

    const conflito =
      agendamentos.some(agendamento => {

        const inicioExistente =
          new Date(agendamento.data_hora);

        const fimExistente =
          new Date(
            inicioExistente.getTime() +
            agendamento.duracao * 60000
          );

        return (
          inicioNovo < fimExistente &&
          fimNovo > inicioExistente
        );
      });

    if (conflito) {

      return res.status(400).json({
        erro: 'Horário indisponível'
      });
    }

    const resultado =
      await pool.query(
        `
        INSERT INTO agendamentos
        (
          cliente,
          servico_id,
          data_hora,
          duracao,
          status
        )

        VALUES ($1, $2, $3, $4, $5)

        RETURNING *
        `,
        [
          cliente,
          servicoId,
          dataHora,
          servico.duracao,
          'agendado'
        ]
      );

    res.status(201).json({
      mensagem: 'Agendamento criado',
      agendamento: resultado.rows[0]
    });

  } catch (erro) {

    console.log(erro);

    res.status(500).json({
      erro: 'Erro ao criar agendamento'
    });
  }
});

/* =========================
   LISTAR AGENDAMENTOS
========================= */

app.get('/agendamentos', async (req, res) => {

  try {

    const resultado =
      await pool.query(`
        SELECT
          a.id,
          a.cliente,
          a.data_hora,
          a.duracao,
          a.status,

          s.nome AS servico,
          s.preco

        FROM agendamentos a

        JOIN servicos s
          ON s.id = a.servico_id

        ORDER BY a.data_hora
      `);

    res.json(resultado.rows);

  } catch (erro) {

    console.log(erro);

    res.status(500).json({
      erro: 'Erro ao listar agendamentos'
    });
  }
});

/* =========================
   EDITAR AGENDAMENTO
========================= */

app.put('/agendamentos/:id', async (req, res) => {

  try {

    const { id } = req.params;

    const {
      cliente,
      dataHora,
      status
    } = req.body;

    const resultado =
      await pool.query(
        `
        UPDATE agendamentos

        SET
          cliente = $1,
          data_hora = $2,
          status = $3

        WHERE id = $4

        RETURNING *
        `,
        [
          cliente,
          dataHora,
          status,
          id
        ]
      );

    res.json({
      mensagem: 'Atualizado',
      agendamento: resultado.rows[0]
    });

  } catch (erro) {

    console.log(erro);

    res.status(500).json({
      erro: 'Erro ao editar'
    });
  }
});
/* =========================
   EXCLUIR AGENDAMENTO
========================= */

app.delete('/agendamentos/:id', async (req, res) => {

  try {

    const { id } = req.params;

    await pool.query(
      `
      DELETE FROM agendamentos
      WHERE id = $1
      `,
      [id]
    );

    res.json({
      mensagem: 'Agendamento excluído'
    });

  } catch (erro) {

    console.log(erro);

    res.status(500).json({
      erro: 'Erro ao excluir'
    });
  }
});
/* =========================
   CRIAR SERVIÇO
========================= */

app.post('/servicos', async (req, res) => {

  try {

    const {
      nome,
      duracao,
      preco
    } = req.body;

    const resultado =
      await pool.query(
        `
        INSERT INTO servicos
        (
          nome,
          duracao,
          preco
        )

        VALUES ($1, $2, $3)

        RETURNING *
        `,
        [
          nome,
          duracao,
          preco
        ]
      );

    res.status(201).json(
      resultado.rows[0]
    );

  } catch (erro) {

    console.log(erro);

    res.status(500).json({
      erro: 'Erro ao criar serviço'
    });
  }
});
/* =========================
   EDITAR SERVIÇO
========================= */

app.put('/servicos/:id', async (req, res) => {

  try {

    const { id } = req.params;

    const {
      nome,
      duracao,
      preco
    } = req.body;

    const resultado =
      await pool.query(
        `
        UPDATE servicos

        SET
          nome = $1,
          duracao = $2,
          preco = $3

        WHERE id = $4

        RETURNING *
        `,
        [
          nome,
          duracao,
          preco,
          id
        ]
      );

    res.json(
      resultado.rows[0]
    );

  } catch (erro) {

    console.log(erro);

    res.status(500).json({
      erro: 'Erro ao editar serviço'
    });
  }
});
/* =========================
   EXCLUIR SERVIÇO
========================= */

app.delete('/servicos/:id', async (req, res) => {

  try {

    const { id } = req.params;

    await pool.query(
      `
      DELETE FROM servicos
      WHERE id = $1
      `,
      [id]
    );

    res.json({
      mensagem: 'Serviço excluído'
    });

  } catch (erro) {

    console.log(erro);

    res.status(500).json({
      erro: 'Erro ao excluir serviço'
    });
  }
});

/* =========================
   SERVIDOR
========================= */

app.listen(3010, () => {

  console.log(`
Servidor rodando:
http://localhost:3010
  `);
});
