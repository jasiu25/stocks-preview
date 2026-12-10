import { afterAll, describe, expect, it } from '@jest/globals';
import request from "supertest"
import app from '../src/app.js';
import { prisma } from '../src/prisma.js';

describe("Items endpoint", () => {
    const suffix = Date.now().toString();

    it("Inserts given item", async () => {
        const { id } = await prisma.categories.create({
            data: { name: `category-for-item-insertion-testing-${suffix}` }
        });

        const item = {
            name: `test-item-${suffix}`,
            quantity: 6,
            lowThreshold: 4,
            categoryId: id
        }
        const response = await request(app).post('/api/v1/items/').send(item).expect(201);
        const prismaResponse = await prisma.items.findUnique({where: { id: response.body.id }});

        expect(prismaResponse).toMatchObject({
            id: response.body.id,
            name: `test-item-${suffix}`,
            quantity: 6,
            lowThreshold: 4,
            categoryId: id
        })
    });

    it("Returns item and it's category", async () => {
        const { id } = await prisma.categories.create({
            data: { name: `category-for-item-returning-test-${suffix}` }
        });

        const prismaResponse = await prisma.items.create({
            data: {
                name: `test-item-to-read-${suffix}`,
                quantity: 1,
                categoryId: id
            }
        })

        const category = await prisma.categories.findUnique({ where: { id: prismaResponse.categoryId } })

        const response = await request(app).get(`/api/v1/items/${prismaResponse.id}`).expect(200);

        expect(response.body).toMatchObject({
            id: prismaResponse.id,
            name: prismaResponse.name,
            quantity: prismaResponse.quantity,
            categoryId: prismaResponse.categoryId,
            category: {
                id: prismaResponse.categoryId,
                name: category?.name,
            }
        });
    });

    it('changes items name and quantity', async () => {
        const response = await prisma.categories.create({
            data: { name: `category-for-item-update-test-${suffix}` }
        });
        const categoryId = response.id;

        const { id } = await prisma.items.create({
            data: {
                name: `test-item-${suffix}`,
                quantity: 2,
                lowThreshold: 3,
                categoryId
            }
        });
        const newItem = {
            id: id,
            name: `new-test-item-${suffix}`,
            quantity: 1,
            categoryId
        };
        
        await request(app).patch(`/api/v1/items/`).send(newItem).expect(204);
        const prismaResponse = await prisma.items.findUnique({ where: { id: newItem.id } });

        expect(prismaResponse).toMatchObject({
            id: newItem.id,
            name: newItem.name,
            quantity: newItem.quantity
        });
    })

    it("Deletes item", async () => {
        const { id } = await prisma.categories.create({
            data: { name: `category-for-item-deletion-test-${suffix}` }
        });

        const prismaResponse = await prisma.items.create({
            data: {
                name: `test-item-to-delete-${suffix}`,
                quantity: 10542,
                lowThreshold: 4,
                categoryId: id,
            }
        })
        await request(app).delete(`/api/v1/items/${prismaResponse.id}`).expect(204);

        const response = await prisma.items.findUnique({ where: { id: prismaResponse.id } })
        console.log(response)
    })

    afterAll(async () => {
        try {
            await prisma.items.deleteMany();
            await prisma.categories.deleteMany();
        } catch (error) {
            return error;
        } finally {
            await prisma.$disconnect();
        }
    });
})