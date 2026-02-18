/**
 * @fileoverview Servicio de lógica de negocio para productos
 */

import { ConflictError, NotFoundError } from '@config/custom-error.js';
import { ENV } from '@config/constants.js';
import prisma from '@config/db/prisma.js';
import Logger from '@config/logger.js';
import {
    CreateProductDTO,
    UpdateProductDTO,
    ProductDTO,
} from '@interfaces/product/product.types.js';
import { Product } from '@prisma/client';

const logger = new Logger('products.service');

class ProductService {
    /**
     * Obtiene todos los productos con paginación y filtro por nombre
     */
    async getAllProducts(query: { limit?: number; offset?: number; search?: string }): Promise<{ products: ProductDTO[], total: number }> {
        const { limit = 10, offset = 0, search } = query;

        try {
            logger.debug(`Listando productos - limit: ${limit}, offset: ${offset}, search: ${search}`);

            const where = search ? {
                nombre: {
                    contains: search,
                    mode: 'insensitive' as const
                }
            } : {};

            const [products, total] = await Promise.all([
                prisma.product.findMany({
                    where,
                    take: Number(limit),
                    skip: Number(offset),
                    orderBy: { createdAt: 'desc' }
                }),
                prisma.product.count({ where })
            ]);

            return {
                products: products.map((p: Product) => this.toProductDTO(p)),
                total
            };
        } catch (error) {
            logger.error('Error al listar productos', {
                action: 'getAllProducts',
                query,
                error: error instanceof Error ? error.message : String(error),
                stack: error instanceof Error ? error.stack : undefined
            });
            throw error;
        }
    }

    /**
     * Obtiene un producto por ID
     */
    async getProductById(id: string): Promise<ProductDTO> {
        try {
            const product = await prisma.product.findUnique({ where: { id } });
            if (!product) throw new NotFoundError('Producto no encontrado');
            return this.toProductDTO(product);
        } catch (error) {
            if (!(error instanceof NotFoundError)) {
                logger.error('Error al obtener producto por ID', {
                    action: 'getProductById',
                    id,
                    error: error instanceof Error ? error.message : String(error)
                });
            }
            throw error;
        }
    }

    /**
     * Crea un nuevo producto
     */
    async createProduct(data: CreateProductDTO): Promise<ProductDTO> {
        try {
            const product = await prisma.product.create({ data });
            logger.info(`Producto creado: ${product.id}`);
            return this.toProductDTO(product);
        } catch (error) {
            logger.error('Error al crear producto', {
                action: 'createProduct',
                data,
                error: error instanceof Error ? error.message : String(error)
            });
            throw error;
        }
    }

    /**
     * Actualiza un producto
     */
    async updateProduct(id: string, data: UpdateProductDTO): Promise<ProductDTO> {
        try {
            await this.getProductById(id);
            const product = await prisma.product.update({ where: { id }, data });
            logger.info(`Producto actualizado: ${id}`);
            return this.toProductDTO(product);
        } catch (error) {
            logger.error('Error al actualizar producto', {
                action: 'updateProduct',
                id,
                data,
                error: error instanceof Error ? error.message : String(error)
            });
            throw error;
        }
    }

    /**
     * Elimina un producto
     */
    async deleteProduct(id: string): Promise<void> {
        try {
            await this.getProductById(id);
            await prisma.product.delete({ where: { id } });
            logger.info(`Producto eliminado: ${id}`);
        } catch (error) {
            logger.error('Error al eliminar producto', {
                action: 'deleteProduct',
                id,
                error: error instanceof Error ? error.message : String(error)
            });
            throw error;
        }
    }

    /**
     * Obtiene productos con stock bajo el umbral configurado
     */
    async getLowStockProducts(): Promise<ProductDTO[]> {
        const threshold = ENV.STOCK_THRESHOLD;
        try {
            logger.debug(`Buscando productos con stock <= ${threshold}`);
            const products = await prisma.product.findMany({
                where: {
                    stock: {
                        lte: threshold
                    }
                },
                orderBy: { stock: 'asc' }
            });

            return products.map((p: Product) => this.toProductDTO(p));
        } catch (error) {
            logger.error('Error al obtener productos con bajo stock', {
                action: 'getLowStockProducts',
                threshold,
                error: error instanceof Error ? error.message : String(error)
            });
            throw error;
        }
    }

    private toProductDTO(product: Product): ProductDTO {
        return {
            ...product,
            createdAt: product.createdAt,
            updatedAt: product.updatedAt,
        };
    }
}

export const productService = new ProductService();
