import type { NextFunction, Request, Response } from "express";
import { HttpError } from "../errors/HttpError.js";
import { ZodError } from "zod";
import { Prisma } from "../../generated/prisma/client.js";

export const errorHandler = (error: Error, _req: Request, res: Response, next: NextFunction) => {
    if (res.headersSent) return next(error);

    // HTTP errors
    if (error instanceof HttpError) {
        res.status(error.statusCode).json({ error: error.message });
        return;
    }

    // Validation errors
    if (error instanceof ZodError) {
        res.status(400).json({ error: "Validation failed", details: error.issues });
        return;
    }

    // DB errors
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === "P2025") {
            res.status(404).json({ error: "Not found" });
            return;
        }
    }

    // Unknown error will be logged
    console.dir(error, { depth: 8 });
    res.status(500).json({ error: "Internal server error" });
}