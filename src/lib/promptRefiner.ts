import { InputItem, RefinedPrompt, InputType } from '@/types/prompt';

// Simulated AI refinement - in production, this would call the AI gateway
export async function refinePrompt(inputs: InputItem[]): Promise<RefinedPrompt> {
  // Simulate processing time
  await new Promise(resolve => setTimeout(resolve, 2000));

  // Extract text content from all inputs
  const textContents = inputs
    .filter(i => i.type === 'text')
    .map(i => i.content);
  
  const imageCount = inputs.filter(i => i.type === 'image').length;
  const documentCount = inputs.filter(i => i.type === 'document').length;

  const combinedText = textContents.join('\n\n');
  
  // Simple validation
  if (!combinedText.trim() && imageCount === 0 && documentCount === 0) {
    throw new Error('No valid input provided. Please add text, images, or documents.');
  }

  // Analyze content for keywords and patterns
  const keywords = extractKeywords(combinedText);
  const hasUI = /ui|interface|design|layout|screen|page|button|form/i.test(combinedText);
  const hasAPI = /api|backend|server|database|endpoint/i.test(combinedText);
  const hasMobile = /mobile|ios|android|app/i.test(combinedText);
  const hasWeb = /web|website|browser|responsive/i.test(combinedText);

  // Build refined prompt structure
  const refined: RefinedPrompt = {
    id: crypto.randomUUID(),
    createdAt: new Date(),
    
    productIntent: {
      title: extractTitle(combinedText) || 'Untitled Project',
      summary: generateSummary(combinedText, imageCount, documentCount),
      targetAudience: extractAudience(combinedText),
      problemSolved: extractProblem(combinedText),
    },
    
    functionalRequirements: {
      core: extractCoreRequirements(combinedText, keywords),
      secondary: extractSecondaryRequirements(combinedText),
      niceToHave: extractNiceToHave(combinedText),
    },
    
    technicalConstraints: {
      platforms: determinePlatforms(hasMobile, hasWeb, combinedText),
      technologies: extractTechnologies(combinedText, hasUI, hasAPI),
      limitations: extractLimitations(combinedText),
      integrations: extractIntegrations(combinedText),
    },
    
    expectedOutputs: {
      deliverables: generateDeliverables(hasUI, hasAPI, hasMobile, hasWeb),
      successCriteria: generateSuccessCriteria(combinedText),
      timeline: extractTimeline(combinedText),
    },
    
    metadata: {
      inputTypes: [...new Set(inputs.map(i => i.type))] as InputType[],
      inputCount: inputs.length,
      confidenceScore: calculateConfidence(combinedText, imageCount, documentCount),
      missingInformation: identifyMissingInfo(combinedText),
      ambiguities: identifyAmbiguities(combinedText),
    },
    
    originalInputs: inputs,
    consolidatedPrompt: generateConsolidatedPrompt(combinedText, imageCount, documentCount),
  };

  return refined;
}

function extractKeywords(text: string): string[] {
  const words = text.toLowerCase().split(/\W+/);
  const stopWords = new Set(['the', 'a', 'an', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should', 'may', 'might', 'must', 'shall', 'can', 'need', 'dare', 'ought', 'used', 'to', 'of', 'in', 'for', 'on', 'with', 'at', 'by', 'from', 'as', 'into', 'through', 'during', 'before', 'after', 'above', 'below', 'between', 'under', 'again', 'further', 'then', 'once', 'and', 'but', 'or', 'nor', 'so', 'yet', 'both', 'either', 'neither', 'not', 'only', 'own', 'same', 'than', 'too', 'very', 'just', 'also']);
  return [...new Set(words.filter(w => w.length > 3 && !stopWords.has(w)))].slice(0, 20);
}

function extractTitle(text: string): string {
  const lines = text.split('\n').filter(l => l.trim());
  if (lines[0] && lines[0].length < 100) {
    return lines[0].replace(/^#*\s*/, '').trim();
  }
  const match = text.match(/(?:build|create|develop|design|make)\s+(?:a|an)?\s*(.+?)(?:\.|,|$)/i);
  return match ? match[1].trim().slice(0, 80) : '';
}

function generateSummary(text: string, imageCount: number, docCount: number): string {
  const textPreview = text.slice(0, 200).trim();
  let summary = textPreview || 'No text description provided.';
  
  if (imageCount > 0) {
    summary += ` [${imageCount} image${imageCount > 1 ? 's' : ''} provided for reference]`;
  }
  if (docCount > 0) {
    summary += ` [${docCount} document${docCount > 1 ? 's' : ''} attached]`;
  }
  
  return summary;
}

function extractAudience(text: string): string {
  const audiencePatterns = [
    /(?:for|target|aimed at|designed for)\s+(.+?)(?:\.|,|$)/i,
    /(?:users?|customers?|audience)\s+(?:are|is|include)\s+(.+?)(?:\.|,|$)/i,
  ];
  
  for (const pattern of audiencePatterns) {
    const match = text.match(pattern);
    if (match) return match[1].trim();
  }
  
  return 'General users (not explicitly specified)';
}

function extractProblem(text: string): string {
  const problemPatterns = [
    /(?:problem|issue|challenge|pain point)\s+(?:is|are)?\s*:?\s*(.+?)(?:\.|$)/i,
    /(?:solve|address|fix|help with)\s+(.+?)(?:\.|,|$)/i,
  ];
  
  for (const pattern of problemPatterns) {
    const match = text.match(pattern);
    if (match) return match[1].trim();
  }
  
  return 'Problem statement not explicitly defined';
}

function extractCoreRequirements(text: string, keywords: string[]): string[] {
  const requirements: string[] = [];
  
  const patterns = [
    /(?:must|should|need to|require)\s+(.+?)(?:\.|,|$)/gi,
    /(?:essential|critical|key|core)\s+(?:feature|requirement|functionality)\s*:?\s*(.+?)(?:\.|,|$)/gi,
  ];
  
  for (const pattern of patterns) {
    let match;
    while ((match = pattern.exec(text)) !== null) {
      requirements.push(match[1].trim());
    }
  }
  
  if (requirements.length === 0) {
    // Generate from keywords
    const keyFeatures = keywords.slice(0, 5).map(k => `Implement ${k} functionality`);
    return keyFeatures.length > 0 ? keyFeatures : ['Core requirements not explicitly specified'];
  }
  
  return [...new Set(requirements)].slice(0, 8);
}

function extractSecondaryRequirements(text: string): string[] {
  const patterns = [
    /(?:also|additionally|plus)\s+(.+?)(?:\.|,|$)/gi,
    /(?:secondary|additional|optional)\s+(?:feature|requirement)\s*:?\s*(.+?)(?:\.|,|$)/gi,
  ];
  
  const requirements: string[] = [];
  for (const pattern of patterns) {
    let match;
    while ((match = pattern.exec(text)) !== null) {
      requirements.push(match[1].trim());
    }
  }
  
  return [...new Set(requirements)].slice(0, 5);
}

function extractNiceToHave(text: string): string[] {
  const patterns = [
    /(?:nice to have|bonus|if possible|optionally)\s*:?\s*(.+?)(?:\.|,|$)/gi,
    /(?:would be great|ideally)\s+(.+?)(?:\.|,|$)/gi,
  ];
  
  const features: string[] = [];
  for (const pattern of patterns) {
    let match;
    while ((match = pattern.exec(text)) !== null) {
      features.push(match[1].trim());
    }
  }
  
  return [...new Set(features)].slice(0, 5);
}

function determinePlatforms(hasMobile: boolean, hasWeb: boolean, text: string): string[] {
  const platforms: string[] = [];
  
  if (hasWeb || /web|website|browser/i.test(text)) platforms.push('Web');
  if (hasMobile || /mobile|app/i.test(text)) platforms.push('Mobile');
  if (/ios|iphone|ipad/i.test(text)) platforms.push('iOS');
  if (/android/i.test(text)) platforms.push('Android');
  if (/desktop/i.test(text)) platforms.push('Desktop');
  
  return platforms.length > 0 ? platforms : ['Platform not specified'];
}

function extractTechnologies(text: string, hasUI: boolean, hasAPI: boolean): string[] {
  const technologies: string[] = [];
  
  const techPatterns: [RegExp, string][] = [
    [/react/i, 'React'],
    [/vue/i, 'Vue.js'],
    [/angular/i, 'Angular'],
    [/node\.?js/i, 'Node.js'],
    [/python/i, 'Python'],
    [/typescript/i, 'TypeScript'],
    [/javascript/i, 'JavaScript'],
    [/postgres|postgresql/i, 'PostgreSQL'],
    [/mongodb/i, 'MongoDB'],
    [/redis/i, 'Redis'],
    [/graphql/i, 'GraphQL'],
    [/rest\s*api/i, 'REST API'],
    [/tailwind/i, 'Tailwind CSS'],
  ];
  
  for (const [pattern, tech] of techPatterns) {
    if (pattern.test(text)) technologies.push(tech);
  }
  
  if (hasUI && technologies.length === 0) technologies.push('Frontend framework (TBD)');
  if (hasAPI && !technologies.some(t => /node|python|api/i.test(t))) {
    technologies.push('Backend technology (TBD)');
  }
  
  return technologies.length > 0 ? technologies : ['Technologies not specified'];
}

function extractLimitations(text: string): string[] {
  const patterns = [
    /(?:limitation|constraint|restriction|cannot|must not)\s*:?\s*(.+?)(?:\.|,|$)/gi,
    /(?:budget|time|resource)\s+(?:limit|constraint)\s*:?\s*(.+?)(?:\.|,|$)/gi,
  ];
  
  const limitations: string[] = [];
  for (const pattern of patterns) {
    let match;
    while ((match = pattern.exec(text)) !== null) {
      limitations.push(match[1].trim());
    }
  }
  
  return limitations;
}

function extractIntegrations(text: string): string[] {
  const integrationPatterns: [RegExp, string][] = [
    [/stripe/i, 'Stripe (Payments)'],
    [/paypal/i, 'PayPal (Payments)'],
    [/oauth|google auth|facebook login/i, 'OAuth/Social Login'],
    [/twilio/i, 'Twilio (SMS/Voice)'],
    [/sendgrid|mailgun/i, 'Email Service'],
    [/aws|amazon web services/i, 'AWS'],
    [/google cloud|gcp/i, 'Google Cloud'],
    [/firebase/i, 'Firebase'],
    [/slack/i, 'Slack'],
    [/github/i, 'GitHub'],
  ];
  
  const integrations: string[] = [];
  for (const [pattern, name] of integrationPatterns) {
    if (pattern.test(text)) integrations.push(name);
  }
  
  return integrations;
}

function generateDeliverables(hasUI: boolean, hasAPI: boolean, hasMobile: boolean, hasWeb: boolean): string[] {
  const deliverables: string[] = [];
  
  if (hasUI || hasWeb) {
    deliverables.push('Responsive web interface');
    deliverables.push('UI/UX design implementation');
  }
  
  if (hasAPI) {
    deliverables.push('Backend API implementation');
    deliverables.push('Database schema and setup');
  }
  
  if (hasMobile) {
    deliverables.push('Mobile application');
  }
  
  deliverables.push('Source code with documentation');
  deliverables.push('Deployment configuration');
  
  return deliverables;
}

function generateSuccessCriteria(text: string): string[] {
  const criteria: string[] = [];
  
  const patterns = [
    /(?:success|goal|objective|kpi)\s*:?\s*(.+?)(?:\.|,|$)/gi,
    /(?:measure|metric)\s*:?\s*(.+?)(?:\.|,|$)/gi,
  ];
  
  for (const pattern of patterns) {
    let match;
    while ((match = pattern.exec(text)) !== null) {
      criteria.push(match[1].trim());
    }
  }
  
  if (criteria.length === 0) {
    criteria.push('Functional implementation of core requirements');
    criteria.push('Clean, maintainable codebase');
    criteria.push('Responsive and performant user experience');
  }
  
  return criteria;
}

function extractTimeline(text: string): string | undefined {
  const patterns = [
    /(?:deadline|due|by|within)\s+(.+?)(?:\.|,|$)/i,
    /(\d+)\s*(?:days?|weeks?|months?)/i,
  ];
  
  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match) return match[0].trim();
  }
  
  return undefined;
}

function calculateConfidence(text: string, imageCount: number, docCount: number): number {
  let score = 30; // Base score
  
  // Text analysis
  if (text.length > 100) score += 15;
  if (text.length > 300) score += 10;
  if (text.length > 500) score += 5;
  
  // Has clear requirements
  if (/must|should|need|require/i.test(text)) score += 10;
  
  // Has target audience
  if (/for|target|audience|users?/i.test(text)) score += 5;
  
  // Has technical details
  if (/api|database|frontend|backend|mobile|web/i.test(text)) score += 10;
  
  // Supporting materials
  if (imageCount > 0) score += 5;
  if (docCount > 0) score += 5;
  
  return Math.min(score, 95);
}

function identifyMissingInfo(text: string): string[] {
  const missing: string[] = [];
  
  if (!/target|audience|users?|customers?/i.test(text)) {
    missing.push('Target audience not specified');
  }
  if (!/deadline|timeline|due|by when/i.test(text)) {
    missing.push('Timeline not provided');
  }
  if (!/budget|cost|price/i.test(text)) {
    missing.push('Budget constraints not mentioned');
  }
  if (!/platform|web|mobile|desktop/i.test(text)) {
    missing.push('Target platform not specified');
  }
  
  return missing;
}

function identifyAmbiguities(text: string): string[] {
  const ambiguities: string[] = [];
  
  if (/maybe|perhaps|possibly|might/i.test(text)) {
    ambiguities.push('Contains uncertain language that needs clarification');
  }
  if (/or|either/i.test(text)) {
    ambiguities.push('Contains alternatives that need decision');
  }
  if (/etc\.?|and so on|and more/i.test(text)) {
    ambiguities.push('Open-ended lists that may need specification');
  }
  
  return ambiguities;
}

function generateConsolidatedPrompt(text: string, imageCount: number, docCount: number): string {
  let prompt = text.trim();
  
  if (imageCount > 0) {
    prompt += `\n\n[Reference Materials: ${imageCount} image(s) provided for visual reference]`;
  }
  if (docCount > 0) {
    prompt += `\n\n[Documentation: ${docCount} document(s) attached with additional specifications]`;
  }
  
  return prompt;
}

// Validation function
export function validateInputs(inputs: InputItem[]): { valid: boolean; reason?: string } {
  if (inputs.length === 0) {
    return { valid: false, reason: 'No inputs provided. Please add at least one input.' };
  }

  const textInputs = inputs.filter(i => i.type === 'text');
  const hasSubstantialText = textInputs.some(i => i.content.trim().length > 10);

  if (!hasSubstantialText && inputs.every(i => i.type === 'text')) {
    return { valid: false, reason: 'Text input is too short. Please provide more details.' };
  }

  // Check for irrelevant content patterns
  const combinedText = textInputs.map(i => i.content).join(' ').toLowerCase();
  const irrelevantPatterns = [
    /^(hello|hi|hey|test|testing)$/,
    /^[0-9]+$/,
    /^[^a-z]*$/i,
  ];

  if (irrelevantPatterns.some(p => p.test(combinedText.trim()))) {
    return { valid: false, reason: 'Input appears to be irrelevant. Please provide a meaningful description.' };
  }

  return { valid: true };
}
