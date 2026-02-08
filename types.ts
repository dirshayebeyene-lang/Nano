
import React from 'react';

// --- Google Drive Integration ---
export interface GoogleDriveFile {
    id: string;
    name: string;
    iconUrl?: string; // From Picker
    iconLink?: string; // From API
    url?: string; // From Picker
    webViewLink?: string; // From API
    mimeType: string;
    thumbnailLink?: string;
    status: 'downloading' | 'queued' | 'failed';
    error?: string;
}


// --- Audio Ingest Types ---
export interface QACheck {
    check: string;
    logic: string;
}

// --- Dashboard Data Structures ---

export interface VCPHubData {
    title: string;
    vision: string;
    fiap_pillars: string[];
    compliance: string[];
}

export interface Volunteer {
    name: string;
    mandate: string;
    partner: string;
    period: string;
    type: 'ANCHOR' | 'TECHNICAL' | 'SHORT';
    status: 'PLANNED' | 'PRIORITIZED' | 'COMPLETED' | 'ACTIVE';
    outputs: number;
    tools: number;
    dashboards: number;
    tors: number;
    daysInCountry: number;
}

export type PartnerName = "ECYDO" | "NEWA" | "PROGYNIST" | "ACSO";

export interface PartnerDetails {
    mandates: {
        completed: number;
        ongoing: number;
        planned: number;
    };
    policiesAdopted: number;
    trainingsDelivered: number;
    financeAbsorption: number; // e.g., 0.85 for 85%
    risks: string[];
    stories: string;
    reportUrl?: string;
}

export type PartnersData = Record<PartnerName, PartnerDetails>;

export interface PMFIndicator {
    indicator: string;
    level: 'Output' | 'Immediate Outcome' | 'Intermediate Outcome';
    value: number | string | null;
    project: string;
    fiap: string;
    source: string;
}

export interface FinanceData {
    exchange_rate_rule: string;
    reconciliation_status: string;
    variance: string;
    budgetVsActual: { budget: number; actual: number };
    inflationBuffer: number;
    source: string;
}

export interface LDALogEntry {
    evidence: string;
    decision: string;
    adaptation: string;
    source: string;
}

export interface SecurityData {
    riskWatch: { date: string; event: string; level: 'High' | 'Medium' | 'Low' | string }[];
    incidents: number;
    mobility: string;
    internetShutdowns: number;
    mitigation: string;
}

export interface CapacityData {
    odaBaseline: number;
    gdiActions: number;
    mealDigitalization: number;
    environmentalPolicies: number;
}

export interface EventInfo {
    name: string;
    reach: number;
    outcomes: string;
}

export interface EventsData {
    idg: EventInfo;
    '16days': EventInfo;
    pilotJimma: EventInfo;
}

export interface DonorData {
    ivco: string;
    gac: string;
    multiDonor: string;
}

// --- Main Dashboard Data Object ---
export interface DashboardData {
    VCP_HUB: VCPHubData;
    VOLUNTEERS: Volunteer[];
    PARTNERS: PartnersData;
    PMF: PMFIndicator[];
    FINANCE: FinanceData;
    LDA_LOG: LDALogEntry[];
    SECURITY: SecurityData;
    CAPACITY: CapacityData;
    EVENTS: EventsData;
    DONOR: DonorData;
    change_log: string[];
    GAPS?: string[];
}

declare global {
    interface Window {
        VCP_DATA?: DashboardData;
    }
}