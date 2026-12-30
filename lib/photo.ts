export const PHOTO_SIZE = 512;
export const MAX_PHOTO_BYTES = 800_000;
const MAX_ORIGINAL_BYTES = 20_000_000;

/** Crops to a square and shrinks it in the browser. This also drops hidden details such as where the photo was taken. */
export async function shrinkPhoto(file: File): Promise<Blob | null> {
  if (file.size > MAX_ORIGINAL_BYTES) return null;
  try {
    const image = await createImageBitmap(file);
    const side = Math.min(image.width, image.height);
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = PHOTO_SIZE;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, PHOTO_SIZE, PHOTO_SIZE);
    ctx.drawImage(image, (image.width - side) / 2, (image.height - side) / 2, side, side, 0, 0, PHOTO_SIZE, PHOTO_SIZE);
    image.close();
    return await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.85));
  } catch {
    return null;
  }
}
