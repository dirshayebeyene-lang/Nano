
import React, { useState } from 'react';

const CodeBlock: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <pre className="bg-gray-800 text-white p-4 rounded-md text-sm overflow-x-auto my-2">
        <code>{children}</code>
    </pre>
);

const backendCodeExample = `
// Example for a Node.js server using the Express framework
const express = require('express');
const app = express();

// --- START: Add this CORS middleware ---
app.use((req, res, next) => {
  // This line allows your dashboard's website to make requests.
  // For better security, you can replace '*' with your dashboard's actual URL.
  res.setHeader('Access-Control-Allow-Origin', '*');
  
  // These lines specify which HTTP methods and headers are allowed.
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  // The browser sends an 'OPTIONS' request first to check permissions.
  // This handles that "preflight" request.
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  
  next();
});
// --- END: Add this CORS middleware ---

// Your existing API endpoint to serve dashboard data
app.get('/', (req, res) => {
  // Your logic to get and return dashboardData
  const dashboardData = { /* ... */ };
  res.json(dashboardData);
});

// Your existing server start logic
const port = process.env.PORT || 8080;
app.listen(port, () => {
  console.log(\`Server is live on port \${port}\`);
});
`;

const ServerFixGuide: React.FC<{ error: string | null; backendUrl: string }> = ({ error, backendUrl }) => {
    const [step, setStep] = useState(1);

    const Step: React.FC<{ stepNumber: number; title: string; children: React.ReactNode; }> = ({ stepNumber, title, children }) => (
        <div className="mt-6 border-t pt-6 text-left text-sm text-gray-700 space-y-4">
            <h3 className="font-bold text-xl text-gray-900">
                <span className="text-teal-600">Step {stepNumber}:</span> {title}
            </h3>
            {children}
        </div>
    );
    
    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
            <div className="max-w-4xl w-full bg-white p-8 rounded-lg shadow-xl">
                <h2 className="text-3xl font-bold text-red-600">Backend Connection Failed</h2>
                <p className="mt-2 text-gray-600">
                    Let's fix this together. The dashboard can't load data because a security feature in the browser is blocking the connection to your backend service. We will walk through the steps to resolve this.
                </p>
                {error && (
                    <div className="mt-4 bg-red-50 text-red-800 p-3 rounded-md text-sm">
                        <strong>Technical Detail:</strong> {error}. This is a common Cross-Origin Resource Sharing (CORS) issue.
                    </div>
                )}

                {step === 1 && (
                    <Step stepNumber={1} title="Grant Public Access">
                        <p className="text-base">
                           <strong>The 'Why':</strong> By default, your Google Cloud Run service is private. We need to tell it to accept connections from the public internet.
                        </p>
                        <p><strong>The 'How':</strong> Please follow these steps in your Google Cloud Console:</p>
                        <ol className="list-decimal list-inside space-y-2 pl-4 bg-gray-50 p-4 rounded-md">
                           <li>Navigate to your Cloud Run services and select <strong><code>{backendUrl.split('/')[2]}</code></strong>.</li>
                           <li>Go to the <strong>SECURITY</strong> tab for that service.</li>
                           <li>Under the "Authentication" section, select <strong>"Allow unauthenticated invocations"</strong>.</li>
                           <li>Click <strong>SAVE</strong>.</li>
                        </ol>
                        <div className="text-center pt-4">
                            <button 
                                onClick={() => setStep(2)} 
                                className="bg-teal-600 hover:bg-teal-700 text-white font-bold py-2 px-6 rounded-lg shadow-md transition-transform transform hover:scale-105"
                            >
                                I have enabled public access
                            </button>
                        </div>
                    </Step>
                )}

                {step === 2 && (
                    <Step stepNumber={2} title="Add CORS Headers to Your Backend">
                        <p className="text-base">
                           <strong>The 'Why':</strong> Now that your service is public, we need to add code that tells the browser it's okay for *this specific dashboard* to access it. This is a crucial security step.
                        </p>
                        <p>
                           <strong>The 'How':</strong> This requires a small code change in your backend application. The example below is for a <strong>Node.js with Express</strong> backend. If you use a different language, the concept is the same: add headers to your HTTP response.
                        </p>
                        <CodeBlock>{backendCodeExample}</CodeBlock>
                        <div className="text-center pt-4">
                             <button 
                                onClick={() => setStep(3)} 
                                className="bg-teal-600 hover:bg-teal-700 text-white font-bold py-2 px-6 rounded-lg shadow-md transition-transform transform hover:scale-105"
                            >
                                I have added the CORS code
                            </button>
                        </div>
                    </Step>
                )}

                 {step === 3 && (
                    <Step stepNumber={3} title="Redeploy Your Backend Service">
                        <p className="text-base">
                           <strong>The 'Why':</strong> Your code changes won't take effect until you create a new version of your service with the updated code.
                        </p>
                        <p>
                           <strong>The 'How':</strong> In your Google Cloud Run service, click <strong>"EDIT & DEPLOY NEW REVISION"</strong>. Ensure you are deploying the container image that contains your new CORS code.
                        </p>
                         <div className="text-center pt-4">
                             <button 
                                onClick={() => setStep(4)} 
                                className="bg-teal-600 hover:bg-teal-700 text-white font-bold py-2 px-6 rounded-lg shadow-md transition-transform transform hover:scale-105"
                            >
                                I have redeployed the service
                            </button>
                        </div>
                    </Step>
                )}

                {step === 4 && (
                    <Step stepNumber={4} title="Refresh and Verify">
                        <p className="text-base">
                           <strong>The 'Why':</strong> All the configuration should now be complete. Let's refresh the dashboard to see if it can successfully connect to your backend.
                        </p>
                         <p>
                           <strong>The 'How':</strong> Click the button below to reload the page.
                        </p>
                        <p className="font-mono bg-gray-100 p-2 rounded text-xs mt-1 text-center">Backend URL: {backendUrl}</p>

                         <div className="text-center pt-4">
                            <button 
                                onClick={() => window.location.reload()} 
                                className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-lg shadow-md text-lg transition-transform transform hover:scale-105"
                            >
                                Refresh Dashboard
                            </button>
                        </div>
                    </Step>
                )}
            </div>
        </div>
    );
};

export default ServerFixGuide;
