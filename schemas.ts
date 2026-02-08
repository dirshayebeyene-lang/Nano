
import { FunctionDeclaration, Type } from '@google/genai';

export const AUDIO_INGEST_SCHEMA: FunctionDeclaration = {
  name: "process_audio_instructions",
  description: "Extracts rules, QA checks, and required PVSA actions from a transcribed audio file.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      rules_registry: {
        type: Type.ARRAY,
        description: "A list of explicit rules, requirements, or reporting cadences mentioned in the audio.",
        items: { type: Type.STRING }
      },
      qa_checks: {
        type: Type.ARRAY,
        description: "A list of quality assurance checks derived from the audio, including PASS/FAIL logic.",
        items: {
          type: Type.OBJECT,
          properties: {
            check: { type: Type.STRING, description: "The description of the QA check to be performed." },
            logic: { type: Type.STRING, description: "The simple PASS/FAIL logic for the check (e.g., 'Ensure value is not empty')." }
          },
          required: ["check", "logic"]
        }
      },
      widget_requirements: {
          type: Type.ARRAY,
          description: "A list of new dashboard widgets, cards, or filters suggested or implied by the audio instructions.",
          items: { type: Type.STRING }
      },
      pvsa_actions: {
        type: Type.ARRAY,
        description: "A list of ambiguous rules or items that need manual confirmation from the PVSA.",
        items: { type: Type.STRING }
      }
    }
  }
};

// --- Reusable Schema Definitions ---

const partnerDetailsSchema = {
    type: Type.OBJECT,
    properties: {
        mandates: {
            type: Type.OBJECT,
            properties: {
                completed: { type: Type.NUMBER, description: "Number of completed mandates." },
                ongoing: { type: Type.NUMBER, description: "Number of ongoing mandates." },
                planned: { type: Type.NUMBER, description: "Number of planned mandates." }
            },
            required: ["completed", "ongoing", "planned"]
        },
        policiesAdopted: { type: Type.NUMBER, description: "Number of new policies adopted." },
        trainingsDelivered: { type: Type.NUMBER, description: "Number of trainings delivered." },
        financeAbsorption: { type: Type.NUMBER, description: "Financial absorption rate as a decimal (e.g., 0.92 for 92%)." },
        risks: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "A list of identified risks for the partner."
        },
        stories: { type: Type.STRING, description: "A success story or key result." }
    },
    required: ["mandates", "policiesAdopted", "trainingsDelivered", "financeAbsorption", "risks", "stories"]
};

const eventInfoSchema = {
    type: Type.OBJECT,
    properties: {
        name: { type: Type.STRING },
        reach: { type: Type.NUMBER },
        outcomes: { type: Type.STRING }
    },
    required: ["name", "reach", "outcomes"]
};


export const VCP_DASHBOARD_SCHEMA: FunctionDeclaration = {
  name: "update_vcp_dashboard",
  description: "Grounded update of the VCP Ethiopia Living Dashboard using uploaded documents",
  parameters: {
    type: Type.OBJECT,
    properties: {
      action: {
        type: Type.STRING,
        enum: [
          "ingest_files",
          "update_volunteers",
          "update_projects",
          "update_pmf",
          "update_finance",
          "update_learning",
          "full_refresh"
        ]
      },
      sources: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: "List of uploaded file names used as evidence"
      },
      VCP_HUB: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          vision: { type: Type.STRING },
          fiap_pillars: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          compliance: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        }
      },
      VOLUNTEERS: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          required: ["name", "mandate", "status"],
          properties: {
            name: { type: Type.STRING },
            mandate: { type: Type.STRING },
            partner: { type: Type.STRING },
            period: { type: Type.STRING },
            type: {
              type: Type.STRING,
              enum: ["ANCHOR", "TECHNICAL", "SHORT"]
            },
            status: {
              type: Type.STRING,
              enum: ["PLANNED", "PRIORITIZED", "COMPLETED", "ACTIVE"]
            },
            outputs: { type: Type.NUMBER },
            tools: { type: Type.NUMBER },
            dashboards: { type: Type.NUMBER },
            tors: { type: Type.NUMBER },
            daysInCountry: { type: Type.NUMBER },
            source: { type: Type.STRING }
          }
        }
      },
      PARTNERS: {
        type: Type.OBJECT,
        properties: {
          ECYDO: partnerDetailsSchema,
          NEWA: partnerDetailsSchema,
          PROGYNIST: partnerDetailsSchema,
          ACSO: partnerDetailsSchema,
        }
      },
      PMF: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            indicator: { type: Type.STRING },
            level: {
              type: Type.STRING,
              enum: ["Output", "Immediate Outcome", "Intermediate Outcome"]
            },
            value: { type: Type.NUMBER },
            project: { type: Type.STRING },
            fiap: { type: Type.STRING },
            source: { type: Type.STRING }
          }
        }
      },
      FINANCE: {
        type: Type.OBJECT,
        properties: {
          exchange_rate_rule: { type: Type.STRING },
          reconciliation_status: { type: Type.STRING },
          variance: { type: Type.STRING },
          budgetVsActual: { 
              type: Type.OBJECT,
              properties: {
                  budget: { type: Type.NUMBER },
                  actual: { type: Type.NUMBER },
              }
          },
          inflationBuffer: { type: Type.NUMBER },
          source: { type: Type.STRING }
        }
      },
      LDA_LOG: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            evidence: { type: Type.STRING },
            decision: { type: Type.STRING },
            adaptation: { type: Type.STRING },
            source: { type: Type.STRING }
          }
        }
      },
      SECURITY: {
        type: Type.OBJECT,
        properties: {
            riskWatch: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        date: { type: Type.STRING },
                        event: { type: Type.STRING },
                        level: { type: Type.STRING, enum: ["High", "Medium", "Low"] }
                    },
                    required: ["date", "event", "level"]
                }
            },
            incidents: { type: Type.NUMBER },
            mobility: { type: Type.STRING },
            internetShutdowns: { type: Type.NUMBER },
            mitigation: { type: Type.STRING }
        },
        required: ["riskWatch", "incidents", "mobility", "internetShutdowns", "mitigation"]
      },
      CAPACITY: {
        type: Type.OBJECT,
        properties: {
            odaBaseline: { type: Type.NUMBER },
            gdiActions: { type: Type.NUMBER },
            mealDigitalization: { type: Type.NUMBER },
            environmentalPolicies: { type: Type.NUMBER }
        },
        required: ["odaBaseline", "gdiActions", "mealDigitalization", "environmentalPolicies"]
      },
      EVENTS: {
        type: Type.OBJECT,
        properties: {
            idg: eventInfoSchema,
            '16days': eventInfoSchema,
            pilotJimma: eventInfoSchema
        },
        required: ["idg", "16days", "pilotJimma"]
      },
      DONOR: {
        type: Type.OBJECT,
        properties: {
            ivco: { type: Type.STRING },
            gac: { type: Type.STRING },
            multiDonor: { type: Type.STRING }
        },
        required: ["ivco", "gac", "multiDonor"]
      },
      GAPS: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: "A list of identified data gaps or missing information."
      },
      fiap_gate: {
        type: Type.BOOLEAN,
        description: "Ensures feminist language compliance"
      },
      change_log: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: "A log of changes made in this update."
      }
    }
  }
};