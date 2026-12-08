import { test } from "node:test";
import assert from "node:assert";
import type { Request, Response, NextFunction } from "express";
import { requireAdminAuth } from "./auth.js";
import { AppError } from "./errorHandler.js";

function fakeReq(authorization?: string): Request {
    return {
        header: (name: string) => (name.toLowerCase() === "authorization" ? authorization : undefined),
    } as unknown as Request;
}

function callNext(req: Request): { error: unknown } {
    const result: { error: unknown } = { error: undefined };
    const next: NextFunction = ((err?: unknown) => {
        result.error = err;
    }) as NextFunction;
    requireAdminAuth(req, {} as Response, next);
    return result;
}

test("rejects when ADMIN_API_TOKEN is not configured (fails closed)", () => {
    delete process.env.ADMIN_API_TOKEN;
    const { error } = callNext(fakeReq("Bearer anything"));
    assert.ok(error instanceof AppError);
    assert.strictEqual((error as AppError).statusCode, 500);
});

test("rejects a request with no Authorization header", () => {
    process.env.ADMIN_API_TOKEN = "correct-token";
    const { error } = callNext(fakeReq(undefined));
    assert.ok(error instanceof AppError);
    assert.strictEqual((error as AppError).statusCode, 401);
});

test("rejects a non-Bearer scheme", () => {
    process.env.ADMIN_API_TOKEN = "correct-token";
    const { error } = callNext(fakeReq("Basic correct-token"));
    assert.ok(error instanceof AppError);
    assert.strictEqual((error as AppError).statusCode, 401);
});

test("rejects an incorrect token", () => {
    process.env.ADMIN_API_TOKEN = "correct-token";
    const { error } = callNext(fakeReq("Bearer wrong-token"));
    assert.ok(error instanceof AppError);
    assert.strictEqual((error as AppError).statusCode, 401);
});

test("rejects a token that only differs in length", () => {
    process.env.ADMIN_API_TOKEN = "correct-token";
    const { error } = callNext(fakeReq("Bearer correct-token-but-longer"));
    assert.ok(error instanceof AppError);
    assert.strictEqual((error as AppError).statusCode, 401);
});

test("allows the correct bearer token through", () => {
    process.env.ADMIN_API_TOKEN = "correct-token";
    const { error } = callNext(fakeReq("Bearer correct-token"));
    assert.strictEqual(error, undefined);
});
