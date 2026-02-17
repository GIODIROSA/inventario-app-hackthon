/**
 * @fileoverview Validaciones para el módulo de productos
 */

import { body, param } from 'express-validator';

export const createProductValidation = [
    body('nombre').notEmpty().withMessage('El nombre es obligatorio').isString(),
    body('precio').isFloat({ min: 0 }).withMessage('El precio debe ser un número positivo'),
    body('stock').isInt({ min: 0 }).withMessage('El stock debe ser un entero positivo'),
    body('activo').optional().isBoolean().withMessage('Activo debe ser un booleano'),
];

export const updateProductValidation = [
    body('nombre').optional().isString(),
    body('precio').optional().isFloat({ min: 0 }),
    body('stock').optional().isInt({ min: 0 }),
    body('activo').optional().isBoolean(),
];

export const productIdValidation = [
    param('id').isUUID().withMessage('ID inválido (debe ser UUID)'),
];
