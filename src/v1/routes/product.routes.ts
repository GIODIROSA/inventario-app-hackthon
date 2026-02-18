/**
 * @fileoverview Rutas para el módulo de productos
 */

import { Router } from 'express';
import { productController } from '@controllers/product.controller.js';
import { validate } from '@middlewares/validate.middleware.js';
import {
    createProductValidation,
    updateProductValidation,
    productIdValidation,
} from '@validators/product.validator.js';

const router = Router();

/**
 * @route GET /api/productos
 * @description Listar todos los productos con paginación y búsqueda
 */
router.get('/', productController.getAllProducts);

/**
 * @route GET /api/productos/:id
 * @description Obtener detalle de un producto
 */
router.get('/:id', productIdValidation, validate, productController.getProductById);

/**
 * @route POST /api/productos
 * @description Crear un nuevo producto
 */
router.post('/', createProductValidation, validate, productController.createProduct);

/**
 * @route PUT /api/productos/:id
 * @description Actualizar un producto existente
 */
router.put('/:id', productIdValidation, updateProductValidation, validate, productController.updateProduct);

/**
 * @route DELETE /api/productos/:id
 * @description Eliminar un producto
 */
router.delete('/:id', productIdValidation, validate, productController.deleteProduct);

/**
 * @route GET /api/productos/alertas/bajo-stock
 * @description Listar productos con bajo stock
 */
router.get('/alertas/bajo-stock', productController.getLowStockAlerts);

export default router;
