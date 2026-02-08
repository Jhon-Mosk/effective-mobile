import { SignOptions } from 'jsonwebtoken';
import { env } from './env.js';

export const config = {
  env: env.NODE_ENV,
  port: env.PORT,

  db: {
    host: env.PG_HOST,
    port: env.PG_PORT,
    user: env.PG_USER,
    password: env.PG_PASSWORD,
    database: env.PG_DATABASE,
  },

  jwt: {
    secret: env.JWT_SECRET,
    expiresIn: env.JWT_EXPIRES_IN as SignOptions['expiresIn'],
  },
};
