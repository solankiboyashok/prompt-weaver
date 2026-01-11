// Core types for the Prompt Refinement System

export type InputType = 'text' | 'image' | 'document';

export interface InputItem {
  id: string;
  type: InputType;
  content: string; // For text, the actual text. For files, the data URL or filename
  fileName?: string;
  mimeType?: string;
  preview?: string;
  addedAt: Date;
}

export interface RefinedPrompt {
  id: string;
  createdAt: Date;
  
  // Core Intent
  productIntent: {
    title: string;
    summary: string;
    targetAudience: string;
    problemSolved: string;
  };
  
  // Functional Requirements
  functionalRequirements: {
    core: string[];
    secondary: string[];
    niceToHave: string[];
  };
  
  // Technical Constraints
  technicalConstraints: {
    platforms: string[];
    technologies: string[];
    limitations: string[];
    integrations: string[];
  };
  
  // Expected Outputs
  expectedOutputs: {
    deliverables: string[];
    successCriteria: string[];
    timeline?: string;
  };
  
  // Metadata
  metadata: {
    inputTypes: InputType[];
    inputCount: number;
    confidenceScore: number; // 0-100
    missingInformation: string[];
    ambiguities: string[];
  };
  
  // Original inputs reference
  originalInputs: InputItem[];
  
  // Raw consolidated prompt
  consolidatedPrompt: string;
}

export interface HistoryEntry {
  id: string;
  refinedPrompt: RefinedPrompt;
  status: 'success' | 'partial' | 'rejected';
  rejectionReason?: string;
}
