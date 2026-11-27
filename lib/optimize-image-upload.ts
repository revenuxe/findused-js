/** Compress raster uploads before sending them to Storage; retain vector logos. */
export async function optimizeImageUpload(file: File, maxSize = 1024, quality = 0.84): Promise<File> {
  if (file.type === 'image/svg+xml') return file;
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const scale = Math.min(1, maxSize / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Unable to prepare this image. Try another file.');
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(result => result?.type === 'image/webp' ? resolve(result) : reject(new Error('WebP conversion is unavailable in this browser.')), 'image/webp', quality);
    });
    if (file.type === 'image/webp' && scale === 1 && blob.size >= file.size) return file;
    return new File([blob], file.name.replace(/\.[^.]+$/, '') + '.webp', { type: 'image/webp', lastModified: file.lastModified });
  } finally {
    URL.revokeObjectURL(url);
  }
}
