import { afterAll, describe, expect, it } from '@jest/globals';
import request from "supertest"
import app from '../src/app.js';
import { prisma } from '../src/prisma.js';
import { afterEach } from 'node:test';

describe('Categories endpoint', () => {
    const suffix = Date.now().toString();

    it('inserts category', async () => {
        const category = {
            name: `test-category-to-create-${suffix}`,
        };

        const response = await request(app).post('/api/v1/categories').send(category).expect(201)
        const prismaResponse = await prisma.categories.findUnique({ where: { id: response.body.id } });
        if (!prismaResponse) return;

        expect(prismaResponse).toMatchObject({
            id: response.body.id,
            name: category.name,
        });
    })

    it('returns category', async () => {
        const prismaResponse = await prisma.categories.create({
            data: { name: `test-category-to-display-${suffix}` }
        })
        const response = await request(app).get(`/api/v1/categories/${prismaResponse.id}`);

        expect(response.body).toMatchObject({
            id: prismaResponse.id,
            name: prismaResponse.name
        });
    })

    it('changes category name', async () => {
        const category = await prisma.categories.create({
            data: { name: `test-category-to-change-name-${suffix}` }
        });

        const newCategory = {
            id: category.id,
            name: `new-name-for-test-category-${suffix}`
        }
        await request(app).patch(`/api/v1/categories/`).send(newCategory).expect(204);
        
        const response = await prisma.categories.findUnique({
            where: { id: category.id }
        });
        expect(response).toMatchObject({
            id: category.id,
            name: `new-name-for-test-category-${suffix}`
        });
    })

    it('deletes category', async () => {
        const { id } = await prisma.categories.create({
            data: { name: `test-category-to-delete-${suffix}` }
        });
        await request(app).delete(`/api/v1/categories/${id}`).expect(204);

        const category = await prisma.categories.findUnique({
            where: { id }
        });
        expect(category).toBe(null);
    })

    afterEach(async () => {
        await prisma.categories.deleteMany();
    })

    afterAll(async () => {
        await prisma.$disconnect()
    })
})