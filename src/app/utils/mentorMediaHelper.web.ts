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
  accept = "image/*,.pdf"
): Promise<SelectedDocumentResult | null> {
  return new Promise((resolve) => {
    if (typeof document === "undefined") {
      resolve(null);
      return;
    }

    const input = document.createElement("input");
    input.type = "file";
    input.accept = accept;
    input.onchange = () => {
      const file = input.files?.[0];
      if (!file) {
        resolve(null);
        return;
      }
      const uri = URL.createObjectURL(file);
      resolve({
        name: file.name,
        uri,
        sizeBytes: file.size,
      });
    };
    input.click();
  });
}

export async function pickVideoFile(
  maxSeconds = 180
): Promise<SelectedVideoResult | null> {
  return new Promise((resolve, reject) => {
    if (typeof document === "undefined") {
      resolve(null);
      return;
    }

    const input = document.createElement("input");
    input.type = "file";
    input.accept = "video/*";
    input.onchange = () => {
      const file = input.files?.[0];
      if (!file) {
        resolve(null);
        return;
      }

      const objectUrl = URL.createObjectURL(file);
      const video = document.createElement("video");
      video.preload = "metadata";
      video.onloadedmetadata = () => {
        const duration = Math.ceil(video.duration || 0);
        if (duration <= 0) {
          URL.revokeObjectURL(objectUrl);
          reject(new Error("Could not read video duration. Please try another video."));
          return;
        }
        if (duration > maxSeconds) {
          URL.revokeObjectURL(objectUrl);
          reject(
            new Error(
              `Video is ${duration}s long. Maximum allowed duration is 3 minutes (${maxSeconds}s).`
            )
          );
          return;
        }
        resolve({
          name: file.name,
          durationSec: duration,
          uri: objectUrl,
          source: "upload",
        });
      };
      video.onerror = () => {
        URL.revokeObjectURL(objectUrl);
        reject(new Error("Unsupported video format. Try MP4 or WebM."));
      };
      video.src = objectUrl;
    };
    input.click();
  });
}
