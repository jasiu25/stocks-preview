import type { Category } from './Category'

export type Item = {
    id: number,
    name: string,
    quantity: number,
    lowThreshold: number,
    categoryId: number,
    category: Category
}