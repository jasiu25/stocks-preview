import { describe, expect, it, jest } from "@jest/globals";
import type { NextFunction, Request, Response } from "express";
import { errorHandler } from "../src/middlewares/errorHandler.js";
import { HttpError } from "../src/errors/HttpError.js";

describe("Error handler", () => {
    it("Respond with status 500", () => {
        const error = new HttpError(500, "Something went wrong");
        const req = {} as Request;
        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn().mockReturnThis(),
        } as unknown as Response;
        const next = jest.fn() as unknown as NextFunction;

        errorHandler(error, req, res, next);

        expect(res.status).toHaveBeenCalledWith(500);
    })
});