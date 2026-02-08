// =================================================================================================
//  VCP ETHIOPIA DASHBOARD - CONFIGURATION
// =================================================================================================
// IMPORTANT: Replace these placeholder values with your actual Google Cloud credentials.
// This is a one-time setup by the developer.
//
// HOW TO GET THESE VALUES:
// 1. API_KEY & CLIENT_ID:
//    - Go to your Google Cloud Console: https://console.cloud.google.com/
//    - Navigate to "APIs & Services" > "Credentials".
//    - Create or use an existing "API Key" and "OAuth 2.0 Client ID".
//    - **CRITICAL**: For the OAuth Client ID, you MUST add your application's URL to the 
//      "Authorized JavaScript origins" list to prevent "Error 400".
//
// 2. APPS_SCRIPT_URL:
//    - This is the URL for the backend service that provides the dashboard's initial data.
//    - It was originally for a Google Apps Script, but now points to the deployed backend service.
//
// =================================================================================================

export const CONFIG = {
  /**
   * Your Google Cloud API Key.
   * Used for authenticating with the Google Picker API.
   */
  API_KEY: 'AIzaSyA_...Your...API...Key...Here...',

  /**
   * Your Google Cloud OAuth 2.0 Client ID.
   * Used for user authentication and authorization.
   */
  CLIENT_ID: '1234567890-your-client-id.apps.googleusercontent.com',

  /**
   * The URL of the backend service providing the dashboard data.
   */
  APPS_SCRIPT_URL: 'https://vcp-ethiopia-dashboard-agent-499052783456.us-west1.run.app/',

  /**
   * The ID of the Google Drive folder you want to embed in the dashboard.
   * This is now optional and can be set via the UI.
   */
  DRIVE_FOLDER_ID: ''
};