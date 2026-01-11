import { RefinedPrompt, InputItem } from '@/types/prompt';
import { 
  ArrowRight, 
  FileText, 
  Image, 
  File, 
  Sparkles,
  ChevronDown 
} from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface ComparisonViewProps {
  originalInputs: InputItem[];
  refinedPrompt: RefinedPrompt;
}

export function ComparisonView({ originalInputs, refinedPrompt }: ComparisonViewProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const getInputIcon = (type: string) => {
    switch (type) {
      case 'text': return FileText;
      case 'image': return Image;
      case 'document': return File;
      default: return FileText;
    }
  };

  return (
    <div className="glass-card p-6">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between"
      >
        <h3 className="font-semibold text-foreground flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary" />
          Original vs Refined Comparison
        </h3>
        <ChevronDown 
          className={cn(
            "w-5 h-5 text-muted-foreground transition-transform duration-200",
            isExpanded && "rotate-180"
          )}
        />
      </button>

      <div
        className={cn(
          "overflow-hidden transition-all duration-300",
          isExpanded ? "max-h-[2000px] opacity-100 mt-6" : "max-h-0 opacity-0"
        )}
      >
        <div className="grid md:grid-cols-2 gap-6">
          {/* Original Inputs */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-border/50">
              <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center">
                <FileText className="w-4 h-4 text-muted-foreground" />
              </div>
              <h4 className="font-medium text-muted-foreground">Original Inputs</h4>
            </div>
            
            <div className="space-y-3">
              {originalInputs.map((input, i) => {
                const Icon = getInputIcon(input.type);
                return (
                  <div key={i} className="p-4 rounded-lg bg-secondary/30 border border-border/50">
                    <div className="flex items-center gap-2 mb-2">
                      <Icon className="w-4 h-4 text-muted-foreground" />
                      <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                        {input.type} {input.fileName && `- ${input.fileName}`}
                      </span>
                    </div>
                    {input.type === 'text' ? (
                      <p className="text-sm text-foreground/80 whitespace-pre-wrap line-clamp-6">
                        {input.content}
                      </p>
                    ) : input.type === 'image' && input.preview ? (
                      <img 
                        src={input.preview} 
                        alt="Input preview" 
                        className="w-full h-32 object-cover rounded-md"
                      />
                    ) : (
                      <p className="text-sm text-foreground/80 italic">
                        [Document content extracted]
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Raw Combined Text */}
            {originalInputs.filter(i => i.type === 'text').length > 0 && (
              <div className="p-4 rounded-lg bg-muted/20 border border-border/30">
                <h5 className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
                  Combined Text Input
                </h5>
                <p className="text-sm text-foreground/70 whitespace-pre-wrap">
                  {originalInputs.filter(i => i.type === 'text').map(i => i.content).join('\n\n')}
                </p>
              </div>
            )}
          </div>

          {/* Arrow */}
          <div className="hidden md:flex items-center justify-center absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
              <ArrowRight className="w-5 h-5 text-primary" />
            </div>
          </div>

          {/* Refined Output */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-primary/30">
              <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-primary" />
              </div>
              <h4 className="font-medium text-primary">Refined Structure</h4>
            </div>

            <div className="space-y-3">
              {/* Product Intent */}
              <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                <h5 className="text-xs font-medium text-primary uppercase tracking-wide mb-2">
                  Product Intent
                </h5>
                <p className="text-sm font-medium text-foreground mb-1">
                  {refinedPrompt.productIntent.title}
                </p>
                <p className="text-sm text-foreground/70">
                  {refinedPrompt.productIntent.summary}
                </p>
              </div>

              {/* Core Requirements */}
              <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                <h5 className="text-xs font-medium text-primary uppercase tracking-wide mb-2">
                  Core Requirements ({refinedPrompt.functionalRequirements.core.length})
                </h5>
                <ul className="space-y-1">
                  {refinedPrompt.functionalRequirements.core.slice(0, 3).map((req, i) => (
                    <li key={i} className="text-sm text-foreground/70 flex items-start gap-2">
                      <span className="text-primary">•</span>
                      {req}
                    </li>
                  ))}
                  {refinedPrompt.functionalRequirements.core.length > 3 && (
                    <li className="text-sm text-muted-foreground italic">
                      +{refinedPrompt.functionalRequirements.core.length - 3} more...
                    </li>
                  )}
                </ul>
              </div>

              {/* Technical Stack */}
              <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                <h5 className="text-xs font-medium text-primary uppercase tracking-wide mb-2">
                  Technical Stack
                </h5>
                <div className="flex flex-wrap gap-2">
                  {refinedPrompt.technicalConstraints.technologies.slice(0, 5).map((tech, i) => (
                    <span key={i} className="tag">{tech}</span>
                  ))}
                  {refinedPrompt.technicalConstraints.technologies.length > 5 && (
                    <span className="text-xs text-muted-foreground">
                      +{refinedPrompt.technicalConstraints.technologies.length - 5} more
                    </span>
                  )}
                </div>
              </div>

              {/* Confidence */}
              <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                <h5 className="text-xs font-medium text-primary uppercase tracking-wide mb-2">
                  Refinement Confidence
                </h5>
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-2 rounded-full bg-secondary overflow-hidden">
                    <div 
                      className={cn(
                        "h-full rounded-full transition-all duration-500",
                        refinedPrompt.metadata.confidenceScore >= 70 
                          ? "bg-gradient-to-r from-primary/70 to-primary" 
                          : refinedPrompt.metadata.confidenceScore >= 50 
                            ? "bg-gradient-to-r from-accent/70 to-accent"
                            : "bg-gradient-to-r from-destructive/70 to-destructive"
                      )}
                      style={{ width: `${refinedPrompt.metadata.confidenceScore}%` }}
                    />
                  </div>
                  <span className={cn(
                    "font-bold",
                    refinedPrompt.metadata.confidenceScore >= 70 
                      ? "text-primary" 
                      : refinedPrompt.metadata.confidenceScore >= 50 
                        ? "text-accent"
                        : "text-destructive"
                  )}>
                    {refinedPrompt.metadata.confidenceScore}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Transformation Summary */}
        <div className="mt-6 p-4 rounded-lg bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20">
          <h5 className="text-sm font-medium text-foreground mb-2">Transformation Summary</h5>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold text-primary">{originalInputs.length}</p>
              <p className="text-xs text-muted-foreground">Inputs Processed</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-primary">
                {refinedPrompt.functionalRequirements.core.length + 
                 refinedPrompt.functionalRequirements.secondary.length + 
                 refinedPrompt.functionalRequirements.niceToHave.length}
              </p>
              <p className="text-xs text-muted-foreground">Requirements Extracted</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-primary">
                {refinedPrompt.technicalConstraints.technologies.length}
              </p>
              <p className="text-xs text-muted-foreground">Technologies Identified</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-primary">
                {refinedPrompt.expectedOutputs.deliverables.length}
              </p>
              <p className="text-xs text-muted-foreground">Deliverables Defined</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
