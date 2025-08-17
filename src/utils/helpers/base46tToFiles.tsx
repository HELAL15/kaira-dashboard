

import { TSinglePdf } from "../../store/features/ModelSlice";

/**
 * Converts various formats of base64 input into an array of File objects.
 *
 * @param base64Strings - Can be a base64 string, array of strings, TSinglePdf, array of TSinglePdf, or a key-value object of base64 strings.
 * @param filenames - Single filename or array of filenames.
 * @param mimeTypes - Single MIME type or array of MIME types.
 * @returns An array of File objects.
 */
export function base64ToFiles(
  base64Strings: string | string[] | TSinglePdf | TSinglePdf[] | Record<string, string>,
  filenames: string | string[],
  mimeTypes: string | string[] = 'application/octet-stream'
): File[] {
  let base64Array: string[] = [];

  // Handle null/undefined
  if (!base64Strings) {
    console.warn("base64ToFiles received null or undefined input.");
    return [];
  }

  // Case: Array (string[] or TSinglePdf[])
  if (Array.isArray(base64Strings)) {
    base64Array = base64Strings.map((val) => {
      if (typeof val === 'string') return val;
      if (typeof val === 'object' && val && 'data' in val && typeof val.data === 'string') {
        return val.data;
      }
      return null;
    }).filter((val): val is string => typeof val === 'string');
  }

  // Case: Single TSinglePdf
  else if (typeof base64Strings === 'object' && 'data' in base64Strings && typeof base64Strings.data === 'string') {
    base64Array = [base64Strings.data];
  }

  // Case: Record<string, string>
  else if (typeof base64Strings === 'object') {
    base64Array = Object.values(base64Strings).filter((val): val is string => typeof val === 'string');
  }

  // Case: Single base64 string
  else if (typeof base64Strings === 'string') {
    base64Array = [base64Strings];
  }

  // Invalid input
  else {
    console.error("Invalid input for base64Strings:", base64Strings);
    return [];
  }

  // Normalize filenames and MIME types
  const filenameArray = Array.isArray(filenames) ? filenames : [filenames];
  const mimeTypeArray = Array.isArray(mimeTypes) ? mimeTypes : [mimeTypes];

  return base64Array.map((base64, index) => {
    let base64Data = base64;
    let mime = mimeTypeArray[index] || mimeTypeArray[0] || 'application/octet-stream';
    const filename = filenameArray[index] || filenameArray[0] || `file_${index}`;

    // Extract base64 data and MIME type if prefixed (e.g., "data:application/pdf;base64,...")
    if (base64.includes(',')) {
      const parts = base64.split(',');
      base64Data = parts[1];
      const match = parts[0].match(/:(.*?);/);
      if (match) {
        mime = match[1];
      }
    }

    try {
      const binary = atob(base64Data);
      const byteArray = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        byteArray[i] = binary.charCodeAt(i);
      }

      return new File([byteArray], filename, { type: mime });
    } catch (err) {
      console.error(`Error decoding base64 at index ${index}:`, err);
      return new File([], filename, { type: mime }); // fallback empty file
    }
  });
}
