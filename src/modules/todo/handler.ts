import { Elysia, t } from "elysia";
import { db } from "../../db/knex";

function res(success: boolean, message: string, data?: any) {
    return {
        success,
        message,
        data,
    };
}

export const todo = new Elysia({ prefix: "/todo" })
    .get(
        "/",
        async ({ query, set }) => {
            try {
                const todos = await db("todos")
                    .select("*")
                    .orderBy(query.sortBy, query.order);
                return res(true, "Items fetched successfully", todos);
            } catch (err) {
                set.status = "Internal Server Error";
                return res(false, "Failed to fetch items", err);
            }
        },
        {
            query: t.Object({
                sortBy: t.Optional(
                    t.UnionEnum([
                        "id",
                        "title",
                        "completed",
                        "created_at",
                        "updated_at",
                    ]),
                ),
                order: t.Optional(
                    t.UnionEnum(["asc", "desc"], {
                        default: "asc",
                    }),
                ),
            }),
        },
    )
    .post(
        "/",
        async ({ body, set }) => {
            try {
                const result = await db("todos")
                    .insert({
                        title: body.title,
                        completed: body.completed,
                    })
                    .returning("*");

                set.status = "Created";
                return res(true, "Item created successfully", result);
            } catch (err) {
                set.status = "Internal Server Error";
                return res(false, "Failed to create item", err);
            }
        },
        {
            body: t.Object({
                title: t.String(),
                completed: t.Boolean({ default: false }),
            }),
        },
    )
    .get("/:id", async ({ params, set }) => {
        try {
            const id = params.id;

            const row = await db("todos").where({ id }).first().returning("*");

            if (!row) {
                set.status = "Not Found";
                return res(false, "Item not found");
            }

            return res(true, "Item found", row);
        } catch (err) {
            set.status = "Internal Server Error";
            return res(false, "Failed to fetch item", err);
        }
    })
    .patch(
        "/:id",
        async ({ body, params, set }) => {
            try {
                const id = params.id;

                const row = await db("todos").where({ id }).first();

                if (!row) {
                    set.status = "Not Found";
                    return res(false, "Item not found");
                }

                const result = await db("todos")
                    .where({ id })
                    .update({
                        title: body.title ?? row.title,
                        completed: body.completed ?? row.completed,
                    })
                    .returning("*");

                set.status = "OK";
                return res(true, "Item updated successfully", result);
            } catch (err) {
                set.status = "Internal Server Error";
                return res(false, "Failed to edit item", err);
            }
        },
        {
            body: t.Object({
                title: t.Optional(t.String()),
                completed: t.Optional(t.Boolean()),
            }),
        },
    )
    .put(
        "/:id",
        async ({ body, params, set }) => {
            try {
                const id = params.id;

                const row = await db("todos").where({ id }).first();

                if (!row) {
                    set.status = "Not Found";
                    return res(false, "Item not found");
                }

                const result = await db("todos")
                    .where({ id })
                    .update({
                        title: body.title,
                        completed: body.completed,
                    })
                    .returning("*");

                set.status = "OK";
                return res(true, "Item updated successfully", result);
            } catch (err) {
                set.status = "Internal Server Error";
                return res(false, "Failed to update item", err);
            }
        },
        {
            body: t.Object({
                title: t.String(),
                completed: t.Boolean(),
            }),
        },
    )
    .delete("/:id", async ({ params, set }) => {
        try {
            const id = params.id;
            const row = await db("todos").where({ id }).first();

            if (!row) {
                set.status = "Not Found";
                return res(false, "Item not found");
            }

            const result = await db("todos")
                .where({ id })
                .delete()
                .returning("*");

            set.status = "OK";
            return res(true, "Item deleted successfully", result);
        } catch (err) {
            set.status = "Internal Server Error";
            return res(false, "Failed to delete item", err);
        }
    });
