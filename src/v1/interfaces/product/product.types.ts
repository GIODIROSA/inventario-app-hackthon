/**
 * @fileoverview Definiciones de tipos para el módulo de productos
 */

import { Product } from '@prisma/client';

/**
 * DTO para la creación de un producto
 */
export interface CreateProductDTO {
    nombre: string;
    descripcion?: string;
    precio: number;
    stock: number;
    activo?: boolean;
}

/**
 * DTO para la actualización de un producto
 */
export interface UpdateProductDTO {
    nombre?: string;
    descripcion?: string;
    precio?: number;
    stock?: number;
    activo?: boolean;
}

/**
 * DTO para la respuesta de un producto
 */
export interface ProductDTO extends Omit<Product, 'createdAt' | 'updatedAt'> {
    createdAt: Date;
    updatedAt: Date;
}
