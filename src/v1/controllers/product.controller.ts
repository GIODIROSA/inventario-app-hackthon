/**
 * @fileoverview Controlador para el módulo de productos
 */

import { Request, Response } from 'express';
import { productService } from '@services/product.service.js';
import { CreateProductDTO, UpdateProductDTO } from '@interfaces/product/product.types.js';
import { ENV } from '@config/constants.js';

class ProductController {
    getAllProducts = async (req: Request, res: Response) => {
        const { limit, offset, search } = req.query;
        const result = await productService.getAllProducts({
            limit: limit ? Number(limit) : undefined,
            offset: offset ? Number(offset) : undefined,
            search: search as string
        });

        return res.status(200).json({
            success: true,
            data: result.products,
            pagination: {
                total: result.total,
                limit: limit ? Number(limit) : 10,
                offset: offset ? Number(offset) : 0
            },
            message: 'Productos obtenidos exitosamente'
        });
    };

    getProductById = async (req: Request, res: Response) => {
        const { id } = req.params;
        const product = await productService.getProductById(id);
        return res.status(200).json({ success: true, data: product });
    };

    createProduct = async (req: Request, res: Response) => {
        const data: CreateProductDTO = req.body;
        const product = await productService.createProduct(data);
        return res.status(201).json({ success: true, data: product, message: 'Producto creado' });
    };

    updateProduct = async (req: Request, res: Response) => {
        const { id } = req.params;
        const data: UpdateProductDTO = req.body;
        const product = await productService.updateProduct(id, data);

        // Lógica de advertencia proactiva
        const threshold = ENV.STOCK_THRESHOLD;
        let warning = undefined;
        if (product.stock <= threshold) {
            warning = `¡Advertencia! El stock de "${product.nombre}" es bajo (${product.stock} unidades). Umbral: ${threshold}.`;
        }

        return res.status(200).json({
            success: true,
            data: product,
            message: 'Producto actualizado',
            ...(warning && { warning })
        });
    };

    deleteProduct = async (req: Request, res: Response) => {
        const { id } = req.params;
        await productService.deleteProduct(id);
        return res.status(200).json({ success: true, message: 'Producto eliminado' });
    };

    getLowStockAlerts = async (_req: Request, res: Response) => {
        const products = await productService.getLowStockProducts();
        return res.status(200).json({
            success: true,
            data: products,
            message: products.length > 0
                ? `Se encontraron ${products.length} productos con bajo stock`
                : 'No hay productos con bajo stock'
        });
    };
}

export const productController = new ProductController();
