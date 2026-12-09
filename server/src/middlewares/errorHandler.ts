import type { NextFunction, Request, Response } from "express";
import { HttpError } from "../errors/HttpError.js";

export const errorHandler = (error: Error, _req: Request, res: Response, _next: NextFunction) => {
    console.log(error);

    if (error instanceof HttpError) {
        res.status(error.statusCode).json({ error: error.message });
        return;
    }

    res.sendStatus(500);
}