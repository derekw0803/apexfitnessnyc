import { Request, Response, NextFunction } from "express";
import crypto from "node:crypto";
import { AppError } from "./errorHandler.js";

/**
 * Constant-time string comparison. Avoids leaking information about how many
 * leading bytes matched via response timing (unlike `===`).
 */
function timingSafeEqualStrings(a: string, b: string): boolean {
    const aBuf = Buffer.from(a, "utf8");
    const bBuf = Buffer.from(b, "utf8");

    if (aBuf.length !== bBuf.length) {
        // Still run a timingSafeEqual comparison (against itself) so the
        // length-mismatch branch takes a comparable amount of time to the
        // equal-length branch below, instead of returning immediately.
        crypto.timingSafeEqual(aBuf, aBuf);
        return false;
    }

    return crypto.timingSafeEqual(aBuf, bBuf);
}

/**
 * Guards privileged admin operations (listing/searching/updating/deleting
 * contact records) behind a single shared bearer token set via the
 * ADMIN_API_TOKEN env var. This is intentionally simple: this router has no
 * per-user accounts, just one trusted operator (the site owner) who needs to
 * manage submitted leads.
 *
 * Fails closed: if ADMIN_API_TOKEN isn't configured, every request is
 * rejected rather than silently allowed through.
 */
export function requireAdminAuth(req: Request, _res: Response, next: NextFunction): void {
    const adminToken = process.env.ADMIN_API_TOKEN;
    if (!adminToken) {
        next(new AppError("Admin API token is not configured", 500, "ADMIN_TOKEN_NOT_CONFIGURED"));
        return;
    }

    const header = req.header("authorization") ?? "";
    const [scheme, token] = header.split(" ");

    if (scheme !== "Bearer" || !token || !timingSafeEqualStrings(token, adminToken)) {
        next(new AppError("Unauthorized", 401, "UNAUTHORIZED"));
        return;
    }

    next();
}
