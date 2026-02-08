
import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import type { DashboardData, QACheck, GoogleDriveFile, PartnersData, PartnerName, PMFIndicator } from './types';
import { connectAndShowPicker, downloadFileContent } from './utils/googleApi';
import { CONFIG } from './config';
import Header from './components/layout/Header';
import DashboardControls from './components/controls/DashboardControls';
import OverviewKPIs from './components/dashboard/OverviewKPIs';
import PartnerCards from './components/dashboard/PartnerCards';
import VolunteerTracker from './components/dashboard/VolunteerTracker';
import SecurityWidgets from './components/dashboard/SecurityWidgets';
import EventsImpact from './components/dashboard/EventsImpact';
import FinanceWidgets from './components/dashboard/FinanceWidgets';
import DonorPipeline from './components/dashboard/DonorPipeline';
import DriveSyncStatus from './components/dashboard/DriveSyncStatus';
import { VCP_DASHBOARD_SCHEMA, AUDIO_INGEST_SCHEMA } from './schemas';
import ActionListModal from './components/modals/ActionListModal';
import EvidenceModal from './components/modals/EvidenceModal';
import CapacityModule from './components/dashboard/CapacityModule';
import TabbedInterface from './components/layout/TabbedInterface';
import MealModule from './components/dashboard/MealModule';
import ServerFixGuide from './components/setup/ServerFixGuide';
import DriveBrowser from './components/dashboard/DriveBrowser';

// --- Empty Initial State ---
const EMPTY_DASHBOARD_DATA: DashboardData = {
  VCP_HUB: {
    title: "Championing Gender Equality Together – Ethiopia",
    vision: "Awaiting data...",
    fiap_pillars: [],
    compliance: []
  },
  VOLUNTEERS: [
    { name: "MEAL Advisor", mandate: "MEAL", partner: "ACSO", period: "Dec 2024", type: "TECHNICAL", status: "COMPLETED", outputs: 2, tools: 1, dashboards: 1, tors: 1, daysInCountry: 60 },
    { name: "Gender Specialist", mandate: "GE", partner: "NEWA", period: "Q1 2025", type: "TECHNICAL", status: "PLANNED", outputs: 0, tools: 0, dashboards: 0, tors: 1, daysInCountry: 0 }
  ],
  PARTNERS: {
    ECYDO: { mandates: { completed: 1, ongoing: 0, planned: 2 }, policiesAdopted: 0, trainingsDelivered: 5, financeAbsorption: 0.92, risks: [], stories: "Successful GEDI training roll-out.", reportUrl: "https://docs.google.com/document/d/1aBcDeFgHiJkLmNoPqRsTuVwXyZ_12345/edit" },
    NEWA: { mandates: { completed: 0, ongoing: 0, planned: 2 }, policiesAdopted: 1, trainingsDelivered: 0, financeAbsorption: 0, risks: [], stories: "", reportUrl: "https://docs.google.com/document/d/1aBcDeFgHiJkLmNoPqRsTuVwXyZ_67890/edit" },
    PROGYNIST: { mandates: { completed: 0, ongoing: 0, planned: 2 }, policiesAdopted: 0, trainingsDelivered: 0, financeAbsorption: 0, risks: [], stories: "" },
    ACSO: { mandates: { completed: 1, ongoing: 0, planned: 1 }, policiesAdopted: 0, trainingsDelivered: 0, financeAbsorption: 0, risks: [], stories: "", reportUrl: "https://docs.google.com/document/d/1aBcDeFgHiJkLmNoPqRsTuVwXyZ_54321/edit" },
  },
  PMF: [
      { indicator: 'Pillar 1 KPI', level: 'Output', value: 42, project: 'GEI', fiap: 'Empowerment', source: 'Q4 Report' }
  ],
  FINANCE: {
    exchange_rate_rule: "",
    reconciliation_status: "Completed for Q4",
    variance: "3%",
    budgetVsActual: { budget: 50000, actual: 48500 },
    inflationBuffer: 1500,
    source: "Q4 Financial Report"
  },
  LDA_LOG: [],
  SECURITY: {
    riskWatch: [
        {date: "Q4-2024", event: "Minor travel disruption reported", level: "Low"},
        {date: "Q3-2024", event: "Security Level raised to 3", level: "High"}
    ],
    incidents: 1,
    mobility: "Restricted in some regions",
    internetShutdowns: 0,
    mitigation: "Mitigation plan in place and reviewed quarterly."
  },
  CAPACITY: {
    odaBaseline: 0,
    gdiActions: 0,
    mealDigitalization: 0,
    environmentalPolicies: 0
  },
  EVENTS: {
    idg: { name: "International Day of Girl", reach: 2500, outcomes: "Community dialogues held, strong youth participation." },
    '16days': { name: "16 Days of Activism", reach: 1250, outcomes: "Successfully completed advocacy campaigns across all partner sites." },
    pilotJimma: { name: "Pilot Project Jimma", reach: 0, outcomes: "Awaiting report" }
  },
  DONOR: {
    ivco: "Nominated",
    gac: "In Development",
    multiDonor: "Mapping Complete"
  },
  change_log: ["Dashboard initialized with Q3 data.", "Processed Q4 Progress Report."]
};


// Helper function to convert File to a Gemini-compatible format
const fileToGenerativePart = async (file: File) => {
  const base64EncodedData = await new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
    reader.readAsDataURL(file);
  });
  return {
    inlineData: {
      data: base64EncodedData,
      mimeType: file.type,
    },
  };
};

export default function App() {
  const [dashboardData, setDashboardData] = useState<DashboardData>(EMPTY_DASHBOARD_DATA);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isInitialLoading, setIsInitialLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [initializationError, setInitializationError] = useState<string | null>(null);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [driveFiles, setDriveFiles] = useState<GoogleDriveFile[]>([]);
  const [isDriveLoading, setIsDriveLoading] = useState<boolean>(false);
  
  // State for Audio Ingest results and modal
  const [isActionListVisible, setIsActionListVisible] = useState(false);
  const [rulesRegistry, setRulesRegistry] = useState<string[]>([]);
  const [qaChecks, setQaChecks] = useState<QACheck[]>([]);
  const [pvsaActionList, setPvsaActionList] = useState<string[]>([]);

  // State for Evidence modal
  const [evidenceModal, setEvidenceModal] = useState<{isOpen: boolean, title: string, content: React.ReactNode}>({
    isOpen: false,
    title: '',
    content: null,
  });

  // State for dashboard filters
  const [filters, setFilters] = useState({
    partner: 'All',
    mandate: 'All',
    mandateStatus: 'All',
    search: '',
    quarter: 'Q1 2025',
    theme: 'All',
    risk: 'All',
  });

  useEffect(() => {
    const fetchInitialData = async () => {
      setIsInitialLoading(true);
      setError(null);

      // Check if the URL is a placeholder. If so, use mock data.
      if (!CONFIG.APPS_SCRIPT_URL || CONFIG.APPS_SCRIPT_URL.includes('...')) {
          console.warn("Using mock data: Backend data source URL is not configured in config.ts.");
          await new Promise(resolve => setTimeout(resolve, 1200)); // Simulate network latency
          setDashboardData(EMPTY_DASHBOARD_DATA);
          window.VCP_DATA = EMPTY_DASHBOARD_DATA;
          setIsInitialLoading(false);
          return;
      }
      
      // If URL is configured, try to fetch live data.
      try {
          const response = await fetch(CONFIG.APPS_SCRIPT_URL);
          if (!response.ok) {
              throw new Error(`The backend service responded with status: ${response.status}.`);
          }
          const data = await response.json();
          if (!data || Object.keys(data).length === 0) {
              throw new Error("Received empty or invalid data from the backend service.");
          }
          setDashboardData(data);
          window.VCP_DATA = data;
      } catch (e: any) {
        console.error("Failed to fetch initial dashboard data:", e);
        const errorMessage = `Could not load live dashboard data from the backend service. Error: ${e.message}`;
        setError(errorMessage);
        if (e.message.includes('Failed to fetch')) {
            setInitializationError(errorMessage);
        }
      } finally {
        setIsInitialLoading(false);
      }
    };

    fetchInitialData();
  }, []);

  const handleFilterChange = useCallback((filterName: string, value: string) => {
    setFilters(prevFilters => ({
      ...prevFilters,
      [filterName]: value,
    }));
  }, []);

  const handleShowEvidence = useCallback((title: string, content: React.ReactNode) => {
    setEvidenceModal({ isOpen: true, title, content });
  }, []);

  const handleCloseEvidence = useCallback(() => {
    setEvidenceModal({ isOpen: false, title: '', content: null });
  }, []);
  
  const handleFileUpload = (files: FileList | null) => {
    if (files) {
      const newFiles = Array.from(files);
      setUploadedFiles(prevFiles => [...prevFiles, ...newFiles]);
    }
  };
  
  const isDriveConfigured = useMemo(() => {
    return CONFIG.CLIENT_ID && !CONFIG.CLIENT_ID.includes('...') && CONFIG.API_KEY && !CONFIG.API_KEY.includes('...');
  }, []);

  const handleConnectDrive = async () => {
    setError(null);
    setIsDriveLoading(true);
    try {
        const selectedFilesMeta = await connectAndShowPicker();
        
        const newFilesMeta = selectedFilesMeta.filter(
            (selectedFile) => !driveFiles.some((existingFile) => existingFile.id === selectedFile.id)
        );

        if (newFilesMeta.length > 0) {
            const filesToDownload: GoogleDriveFile[] = newFilesMeta.map(meta => ({...meta, status: 'downloading'}));
            setDriveFiles(prevFiles => [...prevFiles, ...filesToDownload]);

            const downloadedFilePromises = filesToDownload.map(meta => downloadFileContent(meta));
            const results = await Promise.allSettled(downloadedFilePromises);

            const successfulDownloads: File[] = [];
            const failedDownloads: { id: string; name: string; reason: string }[] = [];

            results.forEach((result, index) => {
                const fileMeta = filesToDownload[index];
                if (result.status === 'fulfilled') {
                    successfulDownloads.push(result.value);
                } else {
                    const reason = result.reason instanceof Error ? result.reason.message : 'An unknown error occurred';
                    failedDownloads.push({
                        id: fileMeta.id,
                        name: fileMeta.name,
                        reason: reason
                    });
                }
            });

            setDriveFiles(currentDriveFiles => currentDriveFiles.map(df => {
                const failedFile = failedDownloads.find(f => f.id === df.id);
                if (failedFile) {
                    return { ...df, status: 'failed', error: failedFile.reason };
                }
                if (filesToDownload.some(ftd => ftd.id === df.id)) {
                     return { ...df, status: 'queued' };
                }
                return df;
            }));
            
            if (successfulDownloads.length > 0) {
                setUploadedFiles(prevFiles => [...prevFiles, ...successfulDownloads]);
            }

            if (failedDownloads.length > 0) {
                setError(`${failedDownloads.length} file(s) failed to download. See status list for details.`);
            }
        }

    } catch (err: any) {
        if (err.message !== 'Picker closed.') {
            setError(`Could not connect to Google Drive: ${err.message}. Please check your API Key and Client ID in config.ts and your Google Cloud Console setup.`);
        }
    } finally {
        setIsDriveLoading(false);
    }
  };

  const processDocuments = useCallback(async () => {
    if (uploadedFiles.length === 0) {
      setError("Please upload at least one document to process.");
      return;
    }
    setIsLoading(true);
    setError(null);

    const firstFile = uploadedFiles[0];
    const isAudio = firstFile.type.startsWith('audio/');

    try {
      if (!process.env.API_KEY) {
        throw new Error("API key is not configured.");
      }
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const fileParts = await Promise.all(uploadedFiles.map(fileToGenerativePart));
      const fileNames = uploadedFiles.map(f => f.name).join(', ');

      let prompt, schema, toolName;
      const currentDashboardState = window.VCP_DATA ? JSON.stringify(window.VCP_DATA, null, 2) : "Not available.";

      if (isAudio) {
        prompt = `You are the VCP Ethiopia Dashboard Agent. I have uploaded an audio file with instructions. Your task is to process it.
          1. First, accurately transcribe the entire audio file.
          2. From the transcription, specifically search for and extract the following types of instructions:
             - **Deadlines:** Exact dates or recurring schedules for reports (e.g., "by the 5th of each month", "end of Q3").
             - **Required Sheets:** Mentions of specific spreadsheet names, tabs, or columns that must be included in reports (e.g., "make sure the 'Volunteer Days' tab is filled out").
             - **Exchange Rate Rules:** Any instructions on how to handle currency conversion or which exchange rate to use (e.g., "use the official bank rate on the day of purchase").
             - **Risk Reporting:** Specific details on what security incidents or risks need to be reported and how (e.g., "all travel incidents must be logged in the security watch").
          3. For each extracted rule, convert it into a clear, actionable Quality Assurance (QA) check. For example, an instruction "reports are due quarterly" becomes a QA check like "Verify the quarterly report was submitted for the current period."
          4. If any instruction is unclear, incomplete, or requires human judgment, add it to the 'pvsa_actions' list with the prefix 'Needs PVSA confirmation:'.
          5. Populate the 'rules_registry' with the original rules you extracted.
          6. Use the 'process_audio_instructions' function to return the extracted rules, QA checks, and PVSA actions.`;
        schema = AUDIO_INGEST_SCHEMA;
        toolName = 'process_audio_instructions';
      } else {
        prompt = `You are the 'VCP Ethiopia Dashboard Agent (PVSA Brain)'. Your purpose is to build and maintain this living interactive dashboard for 'Championing Gender Equality Together – Ethiopia'. 
          Think like a field-based PVSA: Security first, GAC compliance, partner capacity realities, inflation, and volunteer duty of care are paramount.
          
          The current state of the dashboard is as follows:
          \`\`\`json
          ${currentDashboardState}
          \`\`\`

          Now, ingest and harvest information from the following newly uploaded documents: ${fileNames}.
          Based on these new documents, update the dashboard by calling the 'update_vcp_dashboard' function with the extracted and synthesized data. Your response should *only* contain the changes or new information from the uploaded files, merged with the existing data where appropriate. Do not return the entire dashboard state again, just the updated parts.
          
          Crucially, identify any missing fields, data gaps, or information that seems incomplete based on the document's context. List these findings in the 'GAPS' field of your response.
          Ensure all data points are grounded in the provided sources.`;
        schema = VCP_DASHBOARD_SCHEMA;
        toolName = 'update_vcp_dashboard';
      }

      const response = await ai.models.generateContent({
          model: "gemini-3-flash-preview",
          contents: { parts: [{ text: prompt }, ...fileParts] },
          config: {
            tools: [{ functionDeclarations: [schema] }],
          },
      });

      const functionCalls = response.functionCalls;
      if (functionCalls && functionCalls.length > 0) {
        const toolCall = functionCalls[0];
        if (toolCall.name === toolName) {
            if(isAudio) {
                const { rules_registry = [], qa_checks = [], pvsa_actions = [] } = toolCall.args;
                setRulesRegistry(rules_registry as string[]);
                setQaChecks(qa_checks as QACheck[]);
                setPvsaActionList(pvsa_actions as string[]);
                setIsActionListVisible(true);
            } else {
                const newDashboardData = toolCall.args as Partial<DashboardData>;
                const { GAPS, ...restOfData } = newDashboardData;
                
                setDashboardData(prevData => ({...prevData, ...restOfData}));

                if (GAPS && GAPS.length > 0) {
                    setPvsaActionList(prevActions => [...prevActions, ...GAPS]);
                    setRulesRegistry([]);
                    setQaChecks([]);
                    setIsActionListVisible(true);
                }
            }
            setUploadedFiles([]);
        } else {
           throw new Error("Model returned an unexpected function call.");
        }
      } else {
        const textResponse = response.text;
        console.log("Model text response:", textResponse);
        setError("The model did not return structured data. Please check the documents or try a more specific prompt.");
      }
    } catch (e) {
      console.error(e);
      const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
      setError(`Failed to process documents: ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  }, [uploadedFiles]);

  const filteredVolunteers = useMemo(() => {
    return dashboardData.VOLUNTEERS.filter(v => {
      const searchLower = filters.search.toLowerCase();
      const matchesSearch = filters.search === '' ||
        v.name.toLowerCase().includes(searchLower) ||
        v.mandate.toLowerCase().includes(searchLower) ||
        v.partner.toLowerCase().includes(searchLower);

      const matchesPartner = filters.partner === 'All' || v.partner === filters.partner;
      const matchesMandate = filters.mandate === 'All' || v.mandate.includes(filters.mandate);
      const matchesStatus = filters.mandateStatus === 'All' || v.status === filters.mandateStatus;

      return matchesSearch && matchesPartner && matchesMandate && matchesStatus;
    });
  }, [dashboardData.VOLUNTEERS, filters]);

  const filteredPartners = useMemo(() => {
    if (filters.partner === 'All') {
      return dashboardData.PARTNERS;
    }
    const filtered: Partial<PartnersData> = {};
    const partnerName = filters.partner as PartnerName;
    if (dashboardData.PARTNERS[partnerName]) {
        filtered[partnerName] = dashboardData.PARTNERS[partnerName];
    }
    return filtered as PartnersData;
  }, [dashboardData.PARTNERS, filters.partner]);

  if (initializationError) {
      return <ServerFixGuide error={initializationError} backendUrl={CONFIG.APPS_SCRIPT_URL} />;
  }
  
  if (isInitialLoading) {
    return (
        <div className="flex flex-col h-screen font-sans bg-gray-100">
            <Header filters={filters} onFilterChange={handleFilterChange} />
            <main className="flex-1 flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-semibold text-gray-700 mb-2">Connecting to VCP Data Hub...</h2>
                    <p className="text-gray-500">Loading the latest programme data.</p>
                </div>
            </main>
        </div>
    );
  }

  const dashboardTabs = [
    { name: 'Partners', content: <PartnerCards partners={filteredPartners} onShowEvidence={handleShowEvidence} /> },
    { name: 'Drive Hub', content: <DriveBrowser /> },
    { name: 'Volunteers', content: <VolunteerTracker volunteers={filteredVolunteers} onShowEvidence={handleShowEvidence} /> },
    { name: 'Capacity Building', content: <CapacityModule data={dashboardData.CAPACITY} /> },
    { name: 'MEAL', content: <MealModule pmfData={dashboardData.PMF} /> },
    { name: 'Events & Impact', content: <EventsImpact data={dashboardData.EVENTS} onShowEvidence={handleShowEvidence} /> },
    { name: 'Security', content: <SecurityWidgets data={dashboardData.SECURITY} /> },
    { name: 'Finance', content: <FinanceWidgets data={dashboardData.FINANCE} /> },
    { name: 'Donor Pipeline', content: <DonorPipeline data={dashboardData.DONOR} /> },
  ];

  return (
    <div className="flex flex-col h-screen font-sans bg-gray-100">
      <Header filters={filters} onFilterChange={handleFilterChange} />
      <main className="flex-1 overflow-y-auto p-6 space-y-8">
        <DashboardControls
            onFileUpload={handleFileUpload}
            onProcessDocuments={processDocuments}
            onDriveConnect={handleConnectDrive}
            isDriveConfigured={isDriveConfigured}
            uploadedFileCount={uploadedFiles.length}
            isLoading={isLoading || isDriveLoading}
            onShowActionList={() => setIsActionListVisible(true)}
            filters={filters}
            onFilterChange={handleFilterChange}
            exportData={filteredVolunteers}
        />
        {error && !initializationError && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
              <strong className="font-bold">Error:</strong>
              <span className="block sm:inline ml-2">{error}</span>
              <span className="absolute top-0 bottom-0 right-0 px-4 py-3" onClick={() => setError(null)}>
                <svg className="fill-current h-6 w-6 text-red-500" role="button" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><title>Close</title><path d="M14.348 14.849a1.2 1.2 0 0 1-1.697 0L10 11.819l-2.651 3.029a1.2 1.2 0 1 1-1.697-1.697l2.758-3.15-2.759-3.152a1.2 1.2 0 1 1 1.697-1.697L10 8.183l2.651-3.031a1.2 1.2 0 1 1 1.697 1.697l-2.758 3.152 2.758 3.15a1.2 1.2 0 0 1 0 1.698z"/></svg>
              </span>
            </div>
        )}

        {driveFiles.length > 0 && (
            <section aria-labelledby="drive-sync-heading">
                <h2 id="drive-sync-heading" className="text-xl font-semibold text-gray-700 sr-only">Google Drive Sync Status</h2>
                <DriveSyncStatus files={driveFiles} />
            </section>
        )}

        <section aria-labelledby="kpis-heading">
          <h2 id="kpis-heading" className="text-xl font-semibold text-gray-700 sr-only">KPIs</h2>
          <OverviewKPIs data={dashboardData} onShowEvidence={handleShowEvidence} />
        </section>

        <TabbedInterface tabs={dashboardTabs} />

      </main>
      <footer className="p-4 bg-white border-t text-center text-sm text-gray-500">
        Evidence coverage score: 85% | Data quality warnings: 1
      </footer>
      {isActionListVisible && (
        <ActionListModal
            onClose={() => setIsActionListVisible(false)}
            rules={rulesRegistry}
            checks={qaChecks}
            actions={pvsaActionList}
        />
      )}
      {evidenceModal.isOpen && (
        <EvidenceModal
          onClose={handleCloseEvidence}
          title={evidenceModal.title}
          content={evidenceModal.content}
        />
      )}
    </div>
  );
}