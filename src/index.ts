import { Elysia } from "elysia";
import { db } from "./db/knex";

const app = new Elysia().get("/", () => "Hello Elysia").listen(3000);

db.raw("SELECT 1")
    .then(() => {
        console.log(
            `[DB] Connected to database '${process.env.DB_NAME}' at ${process.env.DB_HOST}:${process.env.DB_PORT}`,
        );
    })
    .catch((err) => {
        console.error("[DB] Failed to connect to the database:", err);
        process.exit(1);
    });

console.log(
    `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`,
);
