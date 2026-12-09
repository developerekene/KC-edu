export type SelectedDocumentResult = {
  name: string;
  uri?: string;
  sizeBytes?: number;
};

export type SelectedVideoResult = {
  name: string;
  durationSec: number;
  uri?: string;
  source: "upload" | "recording";
};

export async function pickDocumentFile(
  _accept = "image/*,.pdf"
): Promise<SelectedDocumentResult | null> {
  return null;
}

export async function pickVideoFile(
  _maxSeconds = 180
): Promise<SelectedVideoResult | null> {
  return null;
}
