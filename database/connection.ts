import { Sequelize } from 'sequelize';

const sequelize = new Sequelize({
  database: 'sistutorias',
  host: 'dpg-chmet0aqoli40ek2mjmg-a.oregon-postgres.render.com',
  port: 5432,
  username: 'admin',
  password: 'SA9dV1Sq3ejTB96MeB5Yuboi1vb2aVve',
  dialect: 'postgres',
  logging: false,
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false
    }
  }
});

export default sequelize;
