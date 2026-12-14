import type { Knex } from "knex";

process.loadEnvFile?.(".env.local");

const config: Knex.Config = {
    client: "pg",
    connection: process.env.DATABASE_URL
        ? process.env.DATABASE_URL
        : {
              host: process.env.DB_HOST,
              port: Number(process.env.DB_PORT),
              user: process.env.DB_USER,
              password: process.env.DB_PASSWORD,
              database: process.env.DB_NAME,
          },
    migrations: {
        directory: "./src/db/migrations",
        extension: "ts",
    },
};

export default config;
