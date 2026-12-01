require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });

const required = ['DB_USER', 'DB_PASSWORD', 'DB_DATABASE', 'DB_HOST', 'DB_PORT', 'DB_DIALECT'];
required.forEach((key) => {
  if (!process.env[key]) throw new Error(`Env ${key} belum di-set di .env`);
});

const development = {
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  dialect: process.env.DB_DIALECT
}

module.exports = { development }