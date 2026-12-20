/** next/image が要求する幅（next.config の deviceSizes と imageSizes の合計）。build-images.mjs と共有 */
export const DEVICE_SIZES = [640, 828, 1200, 1920];
export const IMAGE_SIZES = [96, 256, 384];
export const IMAGE_WIDTHS = [...IMAGE_SIZES, ...DEVICE_SIZES];
