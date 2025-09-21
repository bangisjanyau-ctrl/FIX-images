
export interface ImageFile {
  name: string;
  dataUrl: string;
  base64: string;
  mimeType: string;
}

export interface AppState {
  imageFile: ImageFile | null;
  prompt: string;
  isLoading: boolean;
  error: string | null;
  outputImage: string | null;
  outputText: string | null;
}

export enum OperationType {
  ENHANCE = 'ENHANCE',
  ANALYZE = 'ANALYZE',
}
