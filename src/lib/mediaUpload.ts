import { upload } from '@vercel/blob/client';

const MAX_IMAGE_SIDE = 2400;
const MAX_VIDEO_BYTES = 150 * 1024 * 1024;
const RESIZABLE = ['image/jpeg', 'image/png', 'image/webp'];

function canvasToBlob(canvas: HTMLCanvasElement, type: string, quality?: number) {
  return new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, quality));
}

/** Smanjuje velike fotografije sa telefona prije slanja (brži sajt, manje prostora). */
async function prepareImage(file: File): Promise<File> {
  if (!RESIZABLE.includes(file.type) || typeof createImageBitmap !== 'function') return file;
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, MAX_IMAGE_SIDE / Math.max(bitmap.width, bitmap.height));
    if (scale === 1 && file.size < 1.5 * 1024 * 1024) {
      bitmap.close();
      return file;
    }
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    const ctx = canvas.getContext('2d');
    if (!ctx) return file;
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const keepPng = file.type === 'image/png';
    const blob = await canvasToBlob(canvas, keepPng ? 'image/png' : 'image/jpeg', 0.85);
    if (!blob || blob.size >= file.size) return file;
    const baseName = file.name.replace(/\.[^.]+$/, '');
    return new File([blob], `${baseName}.${keepPng ? 'png' : 'jpg'}`, { type: blob.type });
  } catch {
    return file;
  }
}

function safeFileName(name: string): string {
  const cleaned = name
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  return (cleaned || 'fajl').slice(-80);
}

export function isVideoFile(file: File): boolean {
  return file.type.startsWith('video/');
}

export async function uploadMediaFile(
  file: File,
  token: string,
  onProgress?: (percentage: number) => void
): Promise<string> {
  const isVideo = isVideoFile(file);
  if (!isVideo && !file.type.startsWith('image/')) {
    throw new Error('Dozvoljene su samo slike i video snimci.');
  }
  if (isVideo && file.size > MAX_VIDEO_BYTES) {
    throw new Error(
      'Snimak je veći od 150 MB. Postavite ga na YouTube i ovdje zalijepite link.'
    );
  }
  const prepared = isVideo ? file : await prepareImage(file);
  try {
    const result = await upload(`media/${safeFileName(prepared.name)}`, prepared, {
      access: 'public',
      handleUploadUrl: '/api/admin/upload',
      clientPayload: token,
      contentType: prepared.type || undefined,
      multipart: prepared.size > 8 * 1024 * 1024,
      onUploadProgress: (event) => onProgress?.(Math.round(event.percentage)),
    });
    return result.url;
  } catch (error) {
    const message = error instanceof Error ? error.message : '';
    if (/token|401|sesija/i.test(message)) {
      throw new Error('Sesija je istekla ili upload nije dozvoljen. Prijavite se ponovo.');
    }
    if (/content type|contentType/i.test(message)) {
      throw new Error('Ovaj tip fajla nije dozvoljen. Koristite JPG, PNG, WEBP ili MP4.');
    }
    throw new Error(`Upload nije uspio. ${message}`.trim());
  }
}
