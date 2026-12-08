import { test, mock, before, after } from "node:test";
import assert from "node:assert";
import express from "express";
import type { AddressInfo } from "node:net";
import type { Server } from "node:http";
import { errorHandler } from "../middleware/errorHandler.js";

process.env.ADMIN_API_TOKEN = "test-admin-token";

// The router (and the db module it imports) is loaded for every test file in
// this process, so stub out the Supabase-backed db layer before importing
// the router — these tests are about authorization, not database behavior.
mock.module("../db/contact.js", {
    namedExports: {
        getAllContacts: async () => [
            { id: "1", first_name: "A", last_name: "B", email: "a@b.com", created_at: "now" },
        ],
        getContactByLastName: async () => [],
        addContact: async (body: Record<string, unknown>) => ({ id: "2", ...body }),
        editContact: async () => ({ id: "1", first_name: "A", last_name: "B", email: "a@b.com" }),
        deleteContact: async () => undefined,
    },
});

let server: Server;
let baseUrl: string;

before(async () => {
    const { default: contactRouter } = await import("./contact.js");

    const app = express();
    app.use(express.json());
    app.use("/api/v1/contact", contactRouter);
    app.use(errorHandler);

    server = app.listen(0);
    await new Promise<void>((resolve) => server.once("listening", resolve));
    const { port } = server.address() as AddressInfo;
    baseUrl = `http://127.0.0.1:${port}/api/v1/contact`;
});

after(async () => {
    await new Promise<void>((resolve) => server.close(() => resolve()));
});

const guardedRoutes: Array<{ name: string; method: string; path: string; body?: unknown }> = [
    { name: "list all contacts", method: "GET", path: "/all" },
    { name: "search by last name", method: "GET", path: "/Smith" },
    { name: "update a contact", method: "PUT", path: "/Smith", body: { email: "new@example.com" } },
    { name: "delete a contact", method: "DELETE", path: "/Smith" },
];

for (const route of guardedRoutes) {
    test(`${route.name}: unauthenticated request is rejected`, async () => {
        const res = await fetch(`${baseUrl}${route.path}`, {
            method: route.method,
            headers: { "content-type": "application/json" },
            body: route.body ? JSON.stringify(route.body) : undefined,
        });
        assert.strictEqual(res.status, 401);
    });

    test(`${route.name}: wrong token is rejected`, async () => {
        const res = await fetch(`${baseUrl}${route.path}`, {
            method: route.method,
            headers: { "content-type": "application/json", authorization: "Bearer not-the-right-token" },
            body: route.body ? JSON.stringify(route.body) : undefined,
        });
        assert.strictEqual(res.status, 401);
    });

    test(`${route.name}: correct admin token is accepted`, async () => {
        const res = await fetch(`${baseUrl}${route.path}`, {
            method: route.method,
            headers: { "content-type": "application/json", authorization: "Bearer test-admin-token" },
            body: route.body ? JSON.stringify(route.body) : undefined,
        });
        assert.notStrictEqual(res.status, 401);
        assert.notStrictEqual(res.status, 403);
        assert.ok(res.status < 500, `expected a non-5xx response, got ${res.status}`);
    });
}

test("create (POST /) succeeds without any token — public contact-form submission", async () => {
    const res = await fetch(baseUrl, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ firstName: "A", lastName: "B", email: "a@b.com" }),
    });
    assert.strictEqual(res.status, 201);
});
