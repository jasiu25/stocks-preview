import Express from "express";
import { prisma } from "../prisma.js";
import { HttpError } from "../errors/HttpError.js";

const itemsRouter = Express.Router();

itemsRouter.get('/', async (req, res, next) => {
    try {
        const items = await prisma.items.findMany({
            include: { category: true },
            orderBy: { id: "asc" }
        });
        res.json(items);
    } catch(error) {
        next(error);
    }
})

itemsRouter.get('/:id', async (req, res, next) => {
    try {
        const { id } = req.params;
        const item = await prisma.items.findUnique({
            where: { id: parseInt(id) },
            include: { category: true }
        })

        if (!item) return next(new HttpError(404, "Item not found"));

        res.json(item)
    } catch (error) {
        next(error)
    }
})

itemsRouter.post('/', async (req, res, next) => {
    try {
        const { name, quantity, lowThreshold, categoryId } = req.body;
        const response = await prisma.items.create({
            data: { name, quantity, lowThreshold, categoryId },
            select: { id: true },
        });
        res.status(201).json(response);
    } catch (error) {
        next(error);
    }
})

itemsRouter.delete(`/:id`, async (req, res, next) => {
    try {
        const { id } = req.params;
        await prisma.items.delete({
            where: { id: parseInt(id) },
        });
        res.sendStatus(204);
    } catch (error) {
        next(error);
    }
})

itemsRouter.patch('/', async (req, res, next) => {
    try {
        const { id, name, quantity, lowThreshold, categoryId } = req.body;
        await prisma.items.update({
            where: { id: parseInt(id) },
            data: { name, quantity, lowThreshold, categoryId },
        });
        res.sendStatus(204);
    } catch (error) {
        next(error)
    }
})

export default itemsRouter;