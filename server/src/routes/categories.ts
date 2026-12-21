import Express from "express";
import { prisma } from "../prisma.js";
import { HttpError } from "../errors/HttpError.js";
import { validateBody } from "../middlewares/validate.js";
import { createCategorySchema, updateCategorySchema } from "../schemas/categories.js";
import { idParamSchema } from '../schemas/common.js'

const categoriesRouter = Express.Router();

categoriesRouter.get('/', async (req, res, next) => {
    try {
        const categories = await prisma.categories.findMany({
            orderBy: { id: "asc" },
        });
        res.json(categories);
    } catch(error) {
        next(error);
    }
})

categoriesRouter.get('/:id', async (req, res, next) => {
    try {
        const { id } = req.params;
        const category = await prisma.categories.findUnique({
            where: { id: parseInt(id) },
        })

        if (!category) return next(new HttpError(404, "Category not found"));

        res.json(category)
    } catch (error) {
        next(error)
    }
})

categoriesRouter.post('/', validateBody(createCategorySchema), async (req, res, next) => {
    try {
        const { name } = req.body;
        const response = await prisma.categories.create({
            data: {
                name
            }
        });
        res.status(201).json(response);
    } catch (error) {
        next(error)
    }
})

categoriesRouter.delete('/:id', async (req, res, next) => {
    try {
        const { id } = req.params;
        await prisma.categories.delete({
            where: { id: parseInt(id) },
        });
        res.sendStatus(204);
    } catch (error) {
        next(error)
    }
})

categoriesRouter.patch('/:id', validateBody(updateCategorySchema), async (req, res, next) => {
    try {
        const id = idParamSchema.parse(req.params.id);
        const { name } = req.body;
        await prisma.categories.update({
            where: { id },
            data: { name },
        });
        res.sendStatus(204);
    } catch (error) {
        next(error);
    }
})

export default categoriesRouter;