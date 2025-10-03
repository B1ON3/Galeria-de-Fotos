interface BarcodeDetectionResult {
  rawValue: string;
  format: string;
  cornerPoints?: DOMPoint[];
  boundingBox?: DOMRectReadOnly;
}

interface BarcodeDetectorOptions {
  formats?: string[];
}

declare class BarcodeDetector {
  constructor(options?: BarcodeDetectorOptions);
  detect(image: HTMLVideoElement | HTMLImageElement | HTMLCanvasElement | ImageBitmap): Promise<BarcodeDetectionResult[]>;
}
