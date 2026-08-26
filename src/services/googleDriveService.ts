import mammoth from "mammoth";

declare const gapi: any;
declare const google: any;

export async function loadGooglePickerApi(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (typeof gapi === "undefined") {
      reject(new Error("Google API script not loaded. Check index.html."));
      return;
    }
    gapi.load("picker", {
      callback: () => resolve(),
      onerror: () => reject(new Error("Failed to load Google Picker.")),
    });
  });
}

export function openGooglePicker(
  accessToken: string,
  apiKey: string,
  onFileLoaded: (content: string, fileName: string) => void
): void {
  if (typeof (window as any).google === "undefined" || !(window as any).google.picker) {
    console.error("Google Picker library not ready.");
    return;
  }

  const googleObj = (window as any).google;

  const docsView = new googleObj.picker.DocsView(googleObj.picker.ViewId.DOCS)
    .setIncludeFolders(true)
    .setMimeTypes(
      "application/vnd.google-apps.document,text/plain,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    );

  const picker = new googleObj.picker.PickerBuilder()
    .setAppId("194780394153")
    .setOAuthToken(accessToken)
    .setDeveloperKey(apiKey)
    .addView(docsView)
    .setOrigin(window.location.protocol + "//" + window.location.host)
    .setCallback(async (data: any) => {
      if (data.action === googleObj.picker.Action.PICKED) {
        const file = data.docs[0];
        const fileId = file.id;
        const fileName = file.name;
        const mimeType = file.mimeType;

        try {
          let downloadUrl = `https://www.googleapis.com/drive/v3/files/${fileId}?alt=media`;
          if (mimeType === "application/vnd.google-apps.document") {
            downloadUrl = `https://www.googleapis.com/drive/v3/files/${fileId}/export?mimeType=text/plain`;
          }

          const res = await fetch(downloadUrl, {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          });

          if (!res.ok) {
            const errText = await res.text();
            console.error("Download failed:", res.status, errText);
            return;
          }

          if (mimeType === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
            // Client-side extraction directly from ArrayBuffer
            const arrayBuffer = await res.arrayBuffer();
            const result = await mammoth.extractRawText({ arrayBuffer });
            onFileLoaded(result.value || "", fileName);
          } else {
            const text = await res.text();
            onFileLoaded(text, fileName);
          }
        } catch (err) {
          console.error("Error reading file content from Google Drive:", err);
        }
      }
    })
    .build();

  picker.setVisible(true);
}