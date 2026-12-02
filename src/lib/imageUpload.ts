/**
 * Client-side helpers for preparing local device images before uploading
 * and checking whether a rendered image URL requires unoptimized rendering.
 */

export function isDynamicImageSrc(src?: string | null): boolean {
  if (!src) return false;
  return (
    src.startsWith("data:") ||
    src.startsWith("http://") ||
    src.startsWith("https://") ||
    src.startsWith("blob:")
  );
}

function readAsDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("Could not read image preview."));
      }
    };
    reader.onerror = () => reject(new Error("Failed to read image file."));
    reader.readAsDataURL(blob);
  });
}

function loadImageElement(objectUrl: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Invalid or unsupported image file."));
    img.src = objectUrl;
  });
}

function canvasToBlob(canvas: HTMLCanvasElement, mimeType: string, quality: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error("Failed to process selected image."));
          return;
        }
        resolve(blob);
      },
      mimeType,
      quality
    );
  });
}

export interface PreparedImage {
  file: File;
  previewUrl: string;
  wasCompressed: boolean;
}

/**
 * Resizes and compresses large photos on the client so uploads succeed reliably
 * under serverless payload limits while staying crisp for web cards and modals.
 */
export async function prepareImageUpload(
  inputFile: File,
  options?: { maxDimension?: number; quality?: number; maxSizeBytes?: number }
): Promise<PreparedImage> {
  if (!inputFile.type.startsWith("image/")) {
    throw new Error("Please select an image file (JPG, PNG, or WEBP).");
  }

  const maxDimension = options?.maxDimension ?? 1400;
  const quality = options?.quality ?? 0.82;
  const maxSizeBytes = options?.maxSizeBytes ?? 450 * 1024;
  const allowedMimes = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);

  const objectUrl = URL.createObjectURL(inputFile);
  try {
    const img = await loadImageElement(objectUrl);
    const needsResize = img.width > maxDimension || img.height > maxDimension;
    const needsCompress = inputFile.size > maxSizeBytes || !allowedMimes.has(inputFile.type);

    if (!needsResize && !needsCompress) {
      const previewUrl = await readAsDataUrl(inputFile);
      return { file: inputFile, previewUrl, wasCompressed: false };
    }

    const scale = needsResize ? Math.min(maxDimension / img.width, maxDimension / img.height) : 1;
    const targetWidth = Math.max(1, Math.round(img.width * scale));
    const targetHeight = Math.max(1, Math.round(img.height * scale));

    const canvas = document.createElement("canvas");
    canvas.width = targetWidth;
    canvas.height = targetHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      throw new Error("Could not initialize image processor.");
    }

    ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
    const outputMime = inputFile.type === "image/webp" ? "image/webp" : "image/jpeg";
    const blob = await canvasToBlob(canvas, outputMime, quality);

    const ext = outputMime === "image/webp" ? "webp" : "jpg";
    const baseName = inputFile.name.replace(/\.[^/.]+$/, "") || "upload";
    const outputFile = new File([blob], `${baseName}.${ext}`, { type: outputMime });
    const previewUrl = await readAsDataUrl(outputFile);

    return { file: outputFile, previewUrl, wasCompressed: true };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
