import { DRIVE_SCOPES } from '../constants';
import type { GoogleDriveFile } from '../types';
import { CONFIG } from '../config';

declare const gapi: any;
declare const google: any;

let isGapiLoaded = false;
let isGisLoaded = false;
let tokenClient: any;

const SUPPORTED_DOCS_MIME_TYPES = "application/vnd.google-apps.document,application/vnd.google-apps.spreadsheet,application/vnd.google-apps.presentation,application/pdf,application/vnd.google-apps.folder";
const SUPPORTED_IMAGE_MIME_TYPES = "image/jpeg,image/png,image/gif";


// Loads the Google API client script
const loadGapiScript = () => {
  return new Promise<void>((resolve, reject) => {
    if (isGapiLoaded) {
      resolve();
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://apis.google.com/js/api.js';
    script.onload = () => {
      gapi.load('client:picker:drive', {
        callback: () => {
            isGapiLoaded = true;
            resolve();
        },
        onerror: () => reject(new Error("Failed to load Google API client libraries.")),
      });
    };
    script.onerror = () => reject(new Error("Failed to load Google API script. Check network connection or ad blockers."));
    document.body.appendChild(script);
  });
};

// Loads the Google Identity Services script for OAuth
const loadGisScript = () => {
  return new Promise<void>((resolve) => {
    if (isGisLoaded) {
      resolve();
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.onload = () => {
      isGisLoaded = true;
      resolve();
    };
    document.body.appendChild(script);
  });
};

// Initializes the OAuth client
const initTokenClient = () => {
  return new Promise<void>((resolve, reject) => {
    if (!CONFIG.CLIENT_ID || CONFIG.CLIENT_ID.includes('...')) {
        return reject(new Error("Google Client ID is not configured in config.ts"));
    }
    tokenClient = google.accounts.oauth2.initTokenClient({
      client_id: CONFIG.CLIENT_ID,
      scope: DRIVE_SCOPES,
      callback: '', // The callback is handled by the promise flow
    });
    resolve();
  });
};

const loadGoogleScripts = async () => {
    if (isGapiLoaded && isGisLoaded) return;
    await Promise.all([loadGapiScript(), loadGisScript()]);
};

export const getAccessToken = (): Promise<any> => {
    return new Promise((resolve, reject) => {
        if (!tokenClient) {
            return reject(new Error("Token client not initialized."));
        }
        tokenClient.callback = (resp: any) => {
            if (resp.error) {
                return reject(new Error(resp.error.message || "An unknown authentication error occurred."));
            }
            gapi.client.setToken(resp);
            resolve(resp);
        };

        if (gapi.client.getToken() === null) {
            tokenClient.requestAccessToken({ prompt: 'consent' });
        } else {
            tokenClient.requestAccessToken({ prompt: '' });
        }
    });
};


export const showPicker = (): Promise<GoogleDriveFile[]> => {
  return new Promise(async (resolve, reject) => {
    if (!CONFIG.API_KEY || CONFIG.API_KEY.includes('...')) {
        return reject(new Error("Google API Key is not configured in config.ts"));
    }
    try {
        const tokenResponse = await getAccessToken();
        const accessToken = tokenResponse.access_token;

        if (!accessToken) {
            throw new Error("Authentication failed.");
        }

        const docsView = new google.picker.View(google.picker.ViewId.DOCS);
        docsView.setMimeTypes(SUPPORTED_DOCS_MIME_TYPES);

        const photosView = new google.picker.View(google.picker.ViewId.PHOTOS);
        photosView.setMimeTypes(SUPPORTED_IMAGE_MIME_TYPES);

        const picker = new google.picker.PickerBuilder()
            .setAppId(CONFIG.CLIENT_ID.split('-')[0])
            .setOAuthToken(accessToken)
            .addView(docsView)
            .addView(photosView)
            .addView(new google.picker.DocsUploadView())
            .setDeveloperKey(CONFIG.API_KEY)
            .setCallback((data: any) => {
                if (data.action === google.picker.Action.PICKED) {
                    const files: GoogleDriveFile[] = data.docs.map((doc: any) => ({
                        id: doc.id,
                        name: doc.name,
                        iconUrl: doc.iconUrl,
                        url: doc.url,
                        mimeType: doc.mimeType,
                    }));
                    resolve(files);
                } else if (data.action === google.picker.Action.CANCEL) {
                    reject(new Error("Picker closed."));
                }
            })
            .build();
        picker.setVisible(true);

    } catch(err) {
       console.error("Picker Error:", err);
       reject(err);
    }
  });
};

export const showFolderPicker = (): Promise<string> => {
  return new Promise(async (resolve, reject) => {
    if (!CONFIG.API_KEY || CONFIG.API_KEY.includes('...')) {
        return reject(new Error("Google API Key is not configured in config.ts"));
    }
    try {
        const tokenResponse = await getAccessToken();
        const accessToken = tokenResponse.access_token;

        if (!accessToken) {
            throw new Error("Authentication failed.");
        }

        const folderView = new google.picker.View(google.picker.ViewId.FOLDERS);
        folderView.setMimeTypes('application/vnd.google-apps.folder');
        folderView.setSelectFolderEnabled(true);

        const picker = new google.picker.PickerBuilder()
            .setAppId(CONFIG.CLIENT_ID.split('-')[0])
            .setOAuthToken(accessToken)
            .addView(folderView)
            .setDeveloperKey(CONFIG.API_KEY)
            .setCallback((data: any) => {
                if (data.action === google.picker.Action.PICKED) {
                    if (data.docs && data.docs.length > 0) {
                        resolve(data.docs[0].id);
                    } else {
                        reject(new Error("No folder was selected."));
                    }
                } else if (data.action === google.picker.Action.CANCEL) {
                    reject(new Error("Picker closed."));
                }
            })
            .build();
        picker.setVisible(true);

    } catch(err) {
       console.error("Folder Picker Error:", err);
       reject(err);
    }
  });
};


const listDriveFolderFiles = async (folderId: string): Promise<GoogleDriveFile[]> => {
    await gapi.client.init({
        apiKey: CONFIG.API_KEY,
        discoveryDocs: ["https://www.googleapis.com/discovery/v1/apis/drive/v3/rest"],
    });

    const response = await gapi.client.drive.files.list({
        q: `'${folderId}' in parents and trashed = false`,
        fields: 'files(id, name, mimeType, iconLink, webViewLink, thumbnailLink)',
        pageSize: 100
    });

    return response.result.files;
};

export const connectAndListFiles = async (folderId: string): Promise<GoogleDriveFile[]> => {
    await loadGoogleScripts();
    await initTokenClient();
    await getAccessToken();
    return listDriveFolderFiles(folderId);
};


/**
 * Orchestrator function that handles the entire Google Drive Picker flow,
 * from loading scripts to showing the picker.
 */
export const connectAndShowPicker = async (): Promise<GoogleDriveFile[]> => {
    await loadGoogleScripts();
    await initTokenClient();
    return showPicker();
};

/**
 * Orchestrator function that handles the Google Drive Folder Picker flow.
 */
export const connectAndShowFolderPicker = async (): Promise<string> => {
    await loadGoogleScripts();
    await initTokenClient();
    return showFolderPicker();
};


/**
 * Downloads the content of a file from Google Drive.
 * For Google Workspace files, it exports them into a standard format.
 * @param file The GoogleDriveFile metadata object.
 * @returns A Promise that resolves to a File object.
 */
export const downloadFileContent = async (file: GoogleDriveFile): Promise<File> => {
    const token = gapi.client.getToken();
    if (!token || !token.access_token) {
        throw new Error("User not authenticated or token is missing. Please try connecting to Drive again.");
    }
    const accessToken = token.access_token;

    let downloadUrl: string;
    let targetMimeType: string = file.mimeType;
    let fileName = file.name;

    // For Google Workspace files, we need to export them to a common format
    if (file.mimeType.includes('google-apps.document')) {
        downloadUrl = `https://www.googleapis.com/drive/v3/files/${file.id}/export?mimeType=application/pdf`;
        targetMimeType = 'application/pdf';
        fileName = `${file.name}.pdf`;
    } else if (file.mimeType.includes('google-apps.spreadsheet')) {
        downloadUrl = `https://www.googleapis.com/drive/v3/files/${file.id}/export?mimeType=text/csv`;
        targetMimeType = 'text/csv';
        fileName = `${file.name}.csv`;
    } else if (file.mimeType.includes('google-apps.presentation')) {
        downloadUrl = `https://www.googleapis.com/drive/v3/files/${file.id}/export?mimeType=application/pdf`;
        targetMimeType = 'application/pdf';
        fileName = `${file.name}.pdf`;
    } else {
        // For other files (PDF, images, etc.), use the media download link
        downloadUrl = `https://www.googleapis.com/drive/v3/files/${file.id}?alt=media`;
    }

    const response = await fetch(downloadUrl, {
        headers: {
            'Authorization': `Bearer ${accessToken}`
        }
    });

    if (!response.ok) {
        const errorText = await response.text();
        console.error("Download failed response:", errorText);
        throw new Error(`Failed to download file '${file.name}': ${response.statusText}`);
    }

    const blob = await response.blob();
    return new File([blob], fileName, { type: targetMimeType });
};