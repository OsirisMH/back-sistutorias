const fs = require('fs');
const SequelizeAuto = require('sequelize-auto');
const dotenv = require('dotenv');
dotenv.config();

if (!fs.existsSync('./auto')) { fs.mkdirSync('./auto'); }

const auto = new SequelizeAuto(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASS, {
  host: process.env.DB_HOST,
  dialect: 'postgres',
  directory: './auto',
  port: process.env.DB_PORT,
  caseModel: 'p',
  caseFile: 'p',
  caseProp: 'c',
  schema: 'administracion',
  lang: 'ts',
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false
    }
  }
});

auto.run().then(data => { console.log(data.tables) });