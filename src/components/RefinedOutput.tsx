import { RefinedPrompt } from '@/types/prompt';
import { 
  Target, 
  Zap, 
  Settings, 
  Package, 
  AlertCircle, 
  CheckCircle2,
  ChevronDown,
  Copy,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ExportMenu } from '@/components/ExportMenu';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface RefinedOutputProps {
  prompt: RefinedPrompt;
}

export function RefinedOutput({ prompt }: RefinedOutputProps) {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(['intent', 'requirements', 'technical', 'outputs'])
  );

  const toggleSection = (section: string) => {
    setExpandedSections(prev => {
      const next = new Set(prev);
      if (next.has(section)) {
        next.delete(section);
      } else {
        next.add(section);
      }
      return next;
    });
  };

  const copyToClipboard = () => {
    const output = JSON.stringify(prompt, null, 2);
    navigator.clipboard.writeText(output);
    toast.success('Copied to clipboard');
  };

  const sections = [
    {
      id: 'intent',
      title: 'Product Intent',
      icon: Target,
      content: (
        <div className="space-y-4">
          <div>
            <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">Title</h4>
            <p className="text-foreground font-medium">{prompt.productIntent.title}</p>
          </div>
          <div>
            <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">Summary</h4>
            <p className="text-foreground/80">{prompt.productIntent.summary}</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">Target Audience</h4>
              <p className="text-foreground/80 text-sm">{prompt.productIntent.targetAudience}</p>
            </div>
            <div>
              <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">Problem Solved</h4>
              <p className="text-foreground/80 text-sm">{prompt.productIntent.problemSolved}</p>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'requirements',
      title: 'Functional Requirements',
      icon: Zap,
      content: (
        <div className="space-y-4">
          <RequirementList title="Core Requirements" items={prompt.functionalRequirements.core} priority="high" />
          {prompt.functionalRequirements.secondary.length > 0 && (
            <RequirementList title="Secondary" items={prompt.functionalRequirements.secondary} priority="medium" />
          )}
          {prompt.functionalRequirements.niceToHave.length > 0 && (
            <RequirementList title="Nice to Have" items={prompt.functionalRequirements.niceToHave} priority="low" />
          )}
        </div>
      ),
    },
    {
      id: 'technical',
      title: 'Technical Constraints',
      icon: Settings,
      content: (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {prompt.technicalConstraints.platforms.map((platform, i) => (
              <span key={i} className="tag">{platform}</span>
            ))}
          </div>
          {prompt.technicalConstraints.technologies.length > 0 && (
            <div>
              <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">Technologies</h4>
              <div className="flex flex-wrap gap-2">
                {prompt.technicalConstraints.technologies.map((tech, i) => (
                  <span key={i} className="px-3 py-1 rounded-md bg-secondary text-sm">{tech}</span>
                ))}
              </div>
            </div>
          )}
          {prompt.technicalConstraints.integrations.length > 0 && (
            <div>
              <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">Integrations</h4>
              <div className="flex flex-wrap gap-2">
                {prompt.technicalConstraints.integrations.map((int, i) => (
                  <span key={i} className="px-3 py-1 rounded-md bg-accent/20 text-sm">{int}</span>
                ))}
              </div>
            </div>
          )}
          {prompt.technicalConstraints.limitations.length > 0 && (
            <div>
              <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">Limitations</h4>
              <ul className="space-y-1">
                {prompt.technicalConstraints.limitations.map((lim, i) => (
                  <li key={i} className="text-sm text-foreground/80 flex items-center gap-2">
                    <AlertCircle className="w-3 h-3 text-destructive" />
                    {lim}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ),
    },
    {
      id: 'outputs',
      title: 'Expected Outputs',
      icon: Package,
      content: (
        <div className="space-y-4">
          <div>
            <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">Deliverables</h4>
            <ul className="space-y-2">
              {prompt.expectedOutputs.deliverables.map((del, i) => (
                <li key={i} className="text-sm text-foreground/80 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  {del}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">Success Criteria</h4>
            <ul className="space-y-2">
              {prompt.expectedOutputs.successCriteria.map((crit, i) => (
                <li key={i} className="text-sm text-foreground/80 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-accent" />
                  {crit}
                </li>
              ))}
            </ul>
          </div>
          {prompt.expectedOutputs.timeline && (
            <div>
              <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">Timeline</h4>
              <p className="text-foreground/80">{prompt.expectedOutputs.timeline}</p>
            </div>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Confidence & Metadata */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold gradient-text">Refinement Analysis</h2>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={copyToClipboard}>
              <Copy className="w-4 h-4" />
              Copy
            </Button>
            <ExportMenu prompt={prompt} />
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <MetricCard
            label="Confidence"
            value={`${prompt.metadata.confidenceScore}%`}
            color={prompt.metadata.confidenceScore >= 70 ? 'primary' : prompt.metadata.confidenceScore >= 50 ? 'accent' : 'destructive'}
          />
          <MetricCard
            label="Input Types"
            value={prompt.metadata.inputTypes.join(', ')}
          />
          <MetricCard
            label="Total Inputs"
            value={prompt.metadata.inputCount.toString()}
          />
          <MetricCard
            label="Missing Info"
            value={prompt.metadata.missingInformation.length.toString()}
            color={prompt.metadata.missingInformation.length > 0 ? 'destructive' : 'primary'}
          />
        </div>

        {prompt.metadata.missingInformation.length > 0 && (
          <div className="mt-4 p-3 rounded-lg bg-destructive/10 border border-destructive/20">
            <h4 className="text-sm font-medium text-destructive mb-2 flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              Missing Information
            </h4>
            <ul className="text-sm text-destructive/80 space-y-1">
              {prompt.metadata.missingInformation.map((info, i) => (
                <li key={i}>• {info}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Collapsible Sections */}
      {sections.map((section) => (
        <div key={section.id} className="glass-card overflow-hidden">
          <button
            onClick={() => toggleSection(section.id)}
            className="w-full p-4 flex items-center justify-between hover:bg-secondary/20 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/15 flex items-center justify-center">
                <section.icon className="w-4 h-4 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground">{section.title}</h3>
            </div>
            <ChevronDown
              className={cn(
                "w-5 h-5 text-muted-foreground transition-transform duration-200",
                expandedSections.has(section.id) && "rotate-180"
              )}
            />
          </button>
          <div
            className={cn(
              "overflow-hidden transition-all duration-300",
              expandedSections.has(section.id) ? "max-h-[800px] opacity-100" : "max-h-0 opacity-0"
            )}
          >
            <div className="p-4 pt-0 border-t border-border/50">
              {section.content}
            </div>
          </div>
        </div>
      ))}

      {/* Consolidated Prompt */}
      <div className="glass-card p-6">
        <h3 className="font-semibold text-foreground mb-3">Consolidated Prompt</h3>
        <div className="code-block whitespace-pre-wrap">
          {prompt.consolidatedPrompt}
        </div>
      </div>
    </div>
  );
}

function MetricCard({ label, value, color = 'default' }: { label: string; value: string; color?: string }) {
  const colorClasses = {
    default: 'text-foreground',
    primary: 'text-primary',
    accent: 'text-accent',
    destructive: 'text-destructive',
  };

  return (
    <div className="p-3 rounded-lg bg-secondary/30">
      <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">{label}</p>
      <p className={cn("font-semibold", colorClasses[color as keyof typeof colorClasses] || colorClasses.default)}>
        {value}
      </p>
    </div>
  );
}

function RequirementList({ title, items, priority }: { title: string; items: string[]; priority: 'high' | 'medium' | 'low' }) {
  const priorityColors = {
    high: 'bg-primary/20 text-primary border-primary/30',
    medium: 'bg-accent/20 text-accent border-accent/30',
    low: 'bg-muted text-muted-foreground border-border',
  };

  return (
    <div>
      <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">{title}</h4>
      <ul className="space-y-2">
        {items.map((item, i) => (
          <li key={i} className={cn("text-sm p-2 rounded-md border", priorityColors[priority])}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
