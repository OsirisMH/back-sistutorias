import { Sequelize } from 'sequelize';
import logger from '../utils/logger';

const logQuery = (sql: string, timing?: number) => {
  logger.debug(sql);
};

const sequelize = new Sequelize({
  database: process.env.DB_NAME,
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  dialect: 'postgres',
  // logging: process.env.NODE_ENV === 'development' ? logQuery : false,
  logging: false,
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false
    }
  },
});

export default sequelize;
