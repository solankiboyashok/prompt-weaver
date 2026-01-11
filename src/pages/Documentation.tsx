import { Header } from '@/components/Header';
import { 
  FileText, 
  Target, 
  Zap, 
  Settings, 
  Package, 
  AlertCircle,
  CheckCircle2,
  Sparkles,
  Brain,
  Layers
} from 'lucide-react';

export default function Documentation() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="pt-24 pb-16 px-4">
        <div className="container mx-auto max-w-4xl">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Documentation
            </h1>
            <p className="text-lg text-muted-foreground">
              Understanding the Multi-Modal Prompt Refinement System
            </p>
          </div>

          {/* Template Structure */}
          <section className="glass-card p-8 mb-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center">
                <Layers className="w-5 h-5 text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-foreground">Output Template Structure</h2>
            </div>
            
            <p className="text-muted-foreground mb-6">
              The refined prompt follows a carefully designed template that captures all essential 
              information while maintaining flexibility for various input types.
            </p>

            <div className="space-y-6">
              <TemplateSection
                icon={Target}
                title="Product Intent"
                fields={[
                  { name: 'title', desc: 'Concise project title extracted from input' },
                  { name: 'summary', desc: 'Brief overview of the project scope' },
                  { name: 'targetAudience', desc: 'Who will use this product' },
                  { name: 'problemSolved', desc: 'The core problem being addressed' },
                ]}
              />

              <TemplateSection
                icon={Zap}
                title="Functional Requirements"
                fields={[
                  { name: 'core', desc: 'Must-have features (highest priority)' },
                  { name: 'secondary', desc: 'Important but not critical features' },
                  { name: 'niceToHave', desc: 'Optional enhancements' },
                ]}
              />

              <TemplateSection
                icon={Settings}
                title="Technical Constraints"
                fields={[
                  { name: 'platforms', desc: 'Target platforms (Web, Mobile, etc.)' },
                  { name: 'technologies', desc: 'Specified tech stack' },
                  { name: 'limitations', desc: 'Constraints and restrictions' },
                  { name: 'integrations', desc: 'Third-party services needed' },
                ]}
              />

              <TemplateSection
                icon={Package}
                title="Expected Outputs"
                fields={[
                  { name: 'deliverables', desc: 'What will be produced' },
                  { name: 'successCriteria', desc: 'How success is measured' },
                  { name: 'timeline', desc: 'Time constraints if specified' },
                ]}
              />

              <TemplateSection
                icon={AlertCircle}
                title="Metadata"
                fields={[
                  { name: 'inputTypes', desc: 'Types of inputs processed' },
                  { name: 'confidenceScore', desc: 'AI confidence in extraction (0-100)' },
                  { name: 'missingInformation', desc: 'What data wasn\'t provided' },
                  { name: 'ambiguities', desc: 'Areas needing clarification' },
                ]}
              />
            </div>
          </section>

          {/* Design Decisions */}
          <section className="glass-card p-8 mb-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center">
                <Brain className="w-5 h-5 text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-foreground">Design Rationale</h2>
            </div>

            <div className="space-y-6">
              <DecisionCard
                title="Hierarchical Requirements"
                description="Requirements are split into core/secondary/nice-to-have to help prioritize development and scope management."
              />
              
              <DecisionCard
                title="Confidence Scoring"
                description="A numeric confidence score helps users understand how complete their input was and whether refinement was successful."
              />
              
              <DecisionCard
                title="Missing Information Tracking"
                description="Explicitly identifying gaps helps users know what additional context would improve results."
              />
              
              <DecisionCard
                title="Original Input Preservation"
                description="Storing original inputs allows for re-processing and audit trails."
              />
              
              <DecisionCard
                title="Validation & Rejection"
                description="Invalid or irrelevant inputs are rejected with clear explanations rather than producing low-quality output."
              />
            </div>
          </section>

          {/* Supported Inputs */}
          <section className="glass-card p-8 mb-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center">
                <FileText className="w-5 h-5 text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-foreground">Supported Input Types</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <InputTypeCard
                title="Text"
                formats={['Plain text', 'Markdown', 'Natural language']}
                bestFor="Describing requirements, features, and constraints"
              />
              <InputTypeCard
                title="Images"
                formats={['PNG', 'JPEG', 'GIF', 'WebP']}
                bestFor="UI mockups, sketches, reference designs"
              />
              <InputTypeCard
                title="Documents"
                formats={['PDF', 'DOC/DOCX', 'TXT']}
                bestFor="Specifications, PRDs, technical docs"
              />
            </div>
          </section>

          {/* Unique Contributions */}
          <section className="glass-card p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-foreground">Implementation Approach</h2>
            </div>

            <div className="space-y-4 text-muted-foreground">
              <p>
                <strong className="text-foreground">Template Design:</strong> The output structure was 
                designed to balance comprehensiveness with usability. Each section addresses a specific 
                aspect of product development needs.
              </p>
              
              <p>
                <strong className="text-foreground">Multi-Modal Processing:</strong> The system treats 
                each input type appropriately - text is analyzed for keywords and patterns, while images 
                and documents are noted as reference materials.
              </p>
              
              <p>
                <strong className="text-foreground">Validation Layer:</strong> Input validation prevents 
                garbage-in-garbage-out scenarios by rejecting clearly irrelevant inputs upfront.
              </p>
              
              <p>
                <strong className="text-foreground">Extensibility:</strong> The architecture supports 
                easy addition of new input types and refinement rules without restructuring.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function TemplateSection({ 
  icon: Icon, 
  title, 
  fields 
}: { 
  icon: React.ElementType; 
  title: string; 
  fields: { name: string; desc: string }[] 
}) {
  return (
    <div className="border-l-2 border-primary/30 pl-4">
      <div className="flex items-center gap-2 mb-3">
        <Icon className="w-4 h-4 text-primary" />
        <h3 className="font-semibold text-foreground">{title}</h3>
      </div>
      <div className="grid gap-2">
        {fields.map((field, i) => (
          <div key={i} className="flex items-start gap-3 text-sm">
            <code className="px-2 py-0.5 rounded bg-muted font-mono text-primary shrink-0">
              {field.name}
            </code>
            <span className="text-muted-foreground">{field.desc}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function DecisionCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex items-start gap-3">
      <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
      <div>
        <h4 className="font-medium text-foreground">{title}</h4>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}

function InputTypeCard({ 
  title, 
  formats, 
  bestFor 
}: { 
  title: string; 
  formats: string[]; 
  bestFor: string 
}) {
  return (
    <div className="p-4 rounded-lg bg-secondary/30 border border-border/50">
      <h4 className="font-semibold text-foreground mb-2">{title}</h4>
      <div className="flex flex-wrap gap-1 mb-3">
        {formats.map((f, i) => (
          <span key={i} className="text-xs px-2 py-0.5 rounded bg-muted text-muted-foreground">
            {f}
          </span>
        ))}
      </div>
      <p className="text-xs text-muted-foreground">{bestFor}</p>
    </div>
  );
}
