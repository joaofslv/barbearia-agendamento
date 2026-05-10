const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'barbearia',
  password: '12345678', // ajuste
  port: 5432,
});

module.exports = pool;