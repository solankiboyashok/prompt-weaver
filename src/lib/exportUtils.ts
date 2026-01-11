import { RefinedPrompt } from '@/types/prompt';

export function exportToMarkdown(prompt: RefinedPrompt): string {
  const lines: string[] = [];
  
  // Header
  lines.push(`# ${prompt.productIntent.title}`);
  lines.push('');
  lines.push(`**Generated:** ${new Date(prompt.createdAt).toLocaleString()}`);
  lines.push(`**Confidence Score:** ${prompt.metadata.confidenceScore}%`);
  lines.push('');
  lines.push('---');
  lines.push('');

  // Product Intent
  lines.push('## 🎯 Product Intent');
  lines.push('');
  lines.push(`### Summary`);
  lines.push(prompt.productIntent.summary);
  lines.push('');
  lines.push(`### Target Audience`);
  lines.push(prompt.productIntent.targetAudience);
  lines.push('');
  lines.push(`### Problem Solved`);
  lines.push(prompt.productIntent.problemSolved);
  lines.push('');

  // Functional Requirements
  lines.push('## ⚡ Functional Requirements');
  lines.push('');
  
  if (prompt.functionalRequirements.core.length > 0) {
    lines.push('### Core Requirements');
    prompt.functionalRequirements.core.forEach(req => {
      lines.push(`- ${req}`);
    });
    lines.push('');
  }

  if (prompt.functionalRequirements.secondary.length > 0) {
    lines.push('### Secondary Requirements');
    prompt.functionalRequirements.secondary.forEach(req => {
      lines.push(`- ${req}`);
    });
    lines.push('');
  }

  if (prompt.functionalRequirements.niceToHave.length > 0) {
    lines.push('### Nice to Have');
    prompt.functionalRequirements.niceToHave.forEach(req => {
      lines.push(`- ${req}`);
    });
    lines.push('');
  }

  // Technical Constraints
  lines.push('## ⚙️ Technical Constraints');
  lines.push('');

  if (prompt.technicalConstraints.platforms.length > 0) {
    lines.push('### Target Platforms');
    lines.push(prompt.technicalConstraints.platforms.map(p => `\`${p}\``).join(', '));
    lines.push('');
  }

  if (prompt.technicalConstraints.technologies.length > 0) {
    lines.push('### Technologies');
    lines.push(prompt.technicalConstraints.technologies.map(t => `\`${t}\``).join(', '));
    lines.push('');
  }

  if (prompt.technicalConstraints.integrations.length > 0) {
    lines.push('### Integrations');
    prompt.technicalConstraints.integrations.forEach(int => {
      lines.push(`- ${int}`);
    });
    lines.push('');
  }

  if (prompt.technicalConstraints.limitations.length > 0) {
    lines.push('### Limitations');
    prompt.technicalConstraints.limitations.forEach(lim => {
      lines.push(`- ⚠️ ${lim}`);
    });
    lines.push('');
  }

  // Expected Outputs
  lines.push('## 📦 Expected Outputs');
  lines.push('');

  if (prompt.expectedOutputs.deliverables.length > 0) {
    lines.push('### Deliverables');
    prompt.expectedOutputs.deliverables.forEach(del => {
      lines.push(`- [ ] ${del}`);
    });
    lines.push('');
  }

  if (prompt.expectedOutputs.successCriteria.length > 0) {
    lines.push('### Success Criteria');
    prompt.expectedOutputs.successCriteria.forEach(crit => {
      lines.push(`- ✅ ${crit}`);
    });
    lines.push('');
  }

  if (prompt.expectedOutputs.timeline) {
    lines.push('### Timeline');
    lines.push(prompt.expectedOutputs.timeline);
    lines.push('');
  }

  // Metadata
  lines.push('---');
  lines.push('');
  lines.push('## 📊 Metadata');
  lines.push('');
  lines.push(`- **Input Types:** ${prompt.metadata.inputTypes.join(', ')}`);
  lines.push(`- **Input Count:** ${prompt.metadata.inputCount}`);
  lines.push(`- **Confidence Score:** ${prompt.metadata.confidenceScore}%`);
  lines.push('');

  if (prompt.metadata.missingInformation.length > 0) {
    lines.push('### ⚠️ Missing Information');
    prompt.metadata.missingInformation.forEach(info => {
      lines.push(`- ${info}`);
    });
    lines.push('');
  }

  if (prompt.metadata.ambiguities.length > 0) {
    lines.push('### ❓ Ambiguities');
    prompt.metadata.ambiguities.forEach(amb => {
      lines.push(`- ${amb}`);
    });
    lines.push('');
  }

  // Consolidated Prompt
  lines.push('---');
  lines.push('');
  lines.push('## 📝 Consolidated Prompt');
  lines.push('');
  lines.push('```');
  lines.push(prompt.consolidatedPrompt);
  lines.push('```');

  return lines.join('\n');
}

export function exportToPlainText(prompt: RefinedPrompt): string {
  const lines: string[] = [];

  lines.push('=' .repeat(60));
  lines.push(prompt.productIntent.title.toUpperCase());
  lines.push('=' .repeat(60));
  lines.push('');
  lines.push(`Generated: ${new Date(prompt.createdAt).toLocaleString()}`);
  lines.push(`Confidence: ${prompt.metadata.confidenceScore}%`);
  lines.push('');
  lines.push('-'.repeat(60));
  lines.push('');

  lines.push('PRODUCT INTENT');
  lines.push('-'.repeat(20));
  lines.push('');
  lines.push(`Summary: ${prompt.productIntent.summary}`);
  lines.push(`Target Audience: ${prompt.productIntent.targetAudience}`);
  lines.push(`Problem Solved: ${prompt.productIntent.problemSolved}`);
  lines.push('');

  lines.push('FUNCTIONAL REQUIREMENTS');
  lines.push('-'.repeat(20));
  lines.push('');
  
  lines.push('Core:');
  prompt.functionalRequirements.core.forEach((req, i) => {
    lines.push(`  ${i + 1}. ${req}`);
  });
  lines.push('');

  if (prompt.functionalRequirements.secondary.length > 0) {
    lines.push('Secondary:');
    prompt.functionalRequirements.secondary.forEach((req, i) => {
      lines.push(`  ${i + 1}. ${req}`);
    });
    lines.push('');
  }

  lines.push('TECHNICAL CONSTRAINTS');
  lines.push('-'.repeat(20));
  lines.push('');
  lines.push(`Platforms: ${prompt.technicalConstraints.platforms.join(', ')}`);
  lines.push(`Technologies: ${prompt.technicalConstraints.technologies.join(', ')}`);
  lines.push('');

  lines.push('EXPECTED OUTPUTS');
  lines.push('-'.repeat(20));
  lines.push('');
  lines.push('Deliverables:');
  prompt.expectedOutputs.deliverables.forEach((del, i) => {
    lines.push(`  ${i + 1}. ${del}`);
  });
  lines.push('');

  lines.push('=' .repeat(60));
  lines.push('CONSOLIDATED PROMPT');
  lines.push('=' .repeat(60));
  lines.push('');
  lines.push(prompt.consolidatedPrompt);

  return lines.join('\n');
}

export function downloadFile(content: string, filename: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
