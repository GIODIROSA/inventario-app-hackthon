/**
 * @fileoverview Tipos estandarizados para respuestas de la API
 *
 * Define la estructura consistente que todas las respuestas de la API
 * deben seguir, incluyendo respuestas exitosas y de error.
 *
 * @module v1/types/api-response.type
 *
 * @author Claudio Navarrete / Líder Técnico
 * @version 1.0.0
 */

/**
 * Estructura estandarizada para todas las respuestas de la API
 *
 * @template T - Tipo de datos que se retorna en la respuesta
 *
 * @property {boolean} success - Indica si la operación fue exitosa
 * @property {T} data - Datos de la respuesta (tipo genérico)
 * @property {string} message - Mensaje descriptivo de la operación
 *
 * @example
 * ```typescript
 * // Respuesta exitosa con datos
 * const response: ApiResponse<User> = {
 *   success: true,
 *   data: { id: 1, name: 'John' },
 *   message: 'Usuario obtenido exitosamente'
 * };
 *
 * // Respuesta exitosa sin datos
 * const response: ApiResponse<null> = {
 *   success: true,
 *   data: null,
 *   message: 'Operación completada'
 * };
 * ```
 */
export interface ApiResponse<T = unknown> {
  success: boolean;
  data: T;
  message: string;
}

/**
 * Detalles de un error de validación individual
 *
 * @property {string} field - Nombre del campo que falló la validación
 * @property {string} message - Mensaje de error descriptivo
 * @property {unknown} [value] - Valor que causó el error (opcional)
 *
 * @example
 * ```typescript
 * const error: ValidationError = {
 *   field: 'email',
 *   message: 'El email no tiene un formato válido',
 *   value: 'invalid-email'
 * };
 * ```
 */
export interface ValidationError {
  field: string;
  message: string;
  value?: unknown;
}

/**
 * Estructura estandarizada para respuestas de error
 *
 * Extiende la estructura base de ApiResponse con un campo adicional
 * para errores de validación.
 *
 * @property {false} success - Siempre false para errores
 * @property {null} data - Siempre null para errores
 * @property {string} message - Mensaje de error principal
 * @property {ValidationError[]} [errors] - Array de errores de validación (opcional)
 *
 * @example
 * ```typescript
 * // Error de validación
 * const response: ErrorResponse = {
 *   success: false,
 *   data: null,
 *   message: 'Errores de validación',
 *   errors: [
 *     {
 *       field: 'email',
 *       message: 'El email es requerido',
 *       value: undefined
 *     }
 *   ]
 * };
 *
 * // Error genérico
 * const response: ErrorResponse = {
 *   success: false,
 *   data: null,
 *   message: 'Error al procesar la solicitud'
 * };
 * ```
 */
export interface ErrorResponse {
  success: false;
  data: null;
  message: string;
  errors?: ValidationError[];
}
