import Express from "express";
import { prisma } from "../prisma.js";
import { HttpError } from "../errors/HttpError.js";
import { validateBody } from "../middlewares/validate.js";
import { createItemSchema, updateItemSchema } from "../schemas/items.js";
import { idParamSchema } from "../schemas/common.js";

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
        const id = idParamSchema.parse(req.params.id);
        const item = await prisma.items.findUnique({
            where: { id },
            include: { category: true }
        })

        if (!item) return next(new HttpError(404, "Item not found"));

        res.json(item)
    } catch (error) {
        next(error)
    }
})

itemsRouter.post('/', validateBody(createItemSchema), async (req, res, next) => {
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
        const id = idParamSchema.parse(req.params.id);
        await prisma.items.delete({
            where: { id },
        });
        res.sendStatus(204);
    } catch (error) {
        next(error);
    }
})

itemsRouter.patch('/:id', validateBody(updateItemSchema), async (req, res, next) => {
    try {
        const id = idParamSchema.parse(req.params.id);
        const { name, quantity, lowThreshold, categoryId } = req.body;
        await prisma.items.update({
            where: { id },
            data: { name, quantity, lowThreshold, categoryId },
        });
        res.sendStatus(204);
    } catch (error) {
        next(error)
    }
})

export default itemsRouter;