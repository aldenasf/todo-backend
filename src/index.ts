import { Elysia } from "elysia";
import { db } from "./db/knex";
import { todo } from "./modules/todo/handler";

const app = new Elysia()
    .use(todo)
    .get("/", () => "Hello Elysia")
    .listen(Number(process.env.PORT));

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
