/**
 * @file imageUtils.js
 * @description Utilidad para generar URLs de imágenes apuntando a Pilgrim API.
 * Elimina cualquier puerto o IP hardcodeada.
 */
import { PILGRIM_API_URL } from '../config/pilgrim.config';

export const getImageUrl = (path) => {
  if (!path) return 'https://placehold.co/400x200?text=Sin+Imagen';

  let cleanPath = String(path).trim();

  // Normalizar doble /api/
  cleanPath = cleanPath.replace(/\/api\/api\//g, '/api/');

  // Derivar base de Pilgrim (eliminando '/api' final; si PILGRIM_API_URL es '/api', queda '')
  const pilgrimOrigin = PILGRIM_API_URL.replace(/\/api\/?$/, '');

  // Self-healing: si la BD tiene rutas con localhost/127.0.0.1 o rutas relativas a uploads/, normalizar
  const uploadIdx = cleanPath.indexOf('uploads/');
  if (uploadIdx !== -1 && (
    cleanPath.startsWith('/uploads/') ||
    cleanPath.startsWith('uploads/') ||
    cleanPath.includes('localhost') ||
    cleanPath.includes('127.0.0.1')
  )) {
    return `${pilgrimOrigin}/${cleanPath.substring(uploadIdx)}`;
  }

  // Si ya es una URL absoluta externa o blob/data URI, devolver directamente
  if (cleanPath.startsWith('http://') || cleanPath.startsWith('https://') || cleanPath.startsWith('blob:') || cleanPath.startsWith('data:')) {
    return cleanPath;
  }

  // Asegurar diagonal inicial
  const finalPath = cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`;
  return `${pilgrimOrigin}${finalPath}`;
};

export default getImageUrl;
