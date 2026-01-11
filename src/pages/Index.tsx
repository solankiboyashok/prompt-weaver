import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { InputSection } from '@/components/InputSection';
import { InputItem } from '@/types/prompt';
import { refinePrompt, validateInputs } from '@/lib/promptRefiner';
import { promptStorage } from '@/lib/promptStorage';
import { toast } from 'sonner';
import { Sparkles, FileText, Image, File, ArrowRight } from 'lucide-react';

const Index = () => {
  const navigate = useNavigate();
  const [inputs, setInputs] = useState<InputItem[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleAddInput = (input: InputItem) => {
    setInputs(prev => [...prev, input]);
    toast.success(`Added ${input.type} input`);
  };

  const handleRemoveInput = (id: string) => {
    setInputs(prev => prev.filter(i => i.id !== id));
  };

  const handleRefine = async () => {
    const validation = validateInputs(inputs);
    
    if (!validation.valid) {
      toast.error(validation.reason);
      
      // Save rejected entry
      promptStorage.saveEntry({
        id: crypto.randomUUID(),
        refinedPrompt: {
          id: crypto.randomUUID(),
          createdAt: new Date(),
          productIntent: { title: '', summary: '', targetAudience: '', problemSolved: '' },
          functionalRequirements: { core: [], secondary: [], niceToHave: [] },
          technicalConstraints: { platforms: [], technologies: [], limitations: [], integrations: [] },
          expectedOutputs: { deliverables: [], successCriteria: [] },
          metadata: { inputTypes: [], inputCount: inputs.length, confidenceScore: 0, missingInformation: [], ambiguities: [] },
          originalInputs: inputs,
          consolidatedPrompt: '',
        },
        status: 'rejected',
        rejectionReason: validation.reason,
      });
      
      return;
    }

    setIsProcessing(true);
    
    try {
      const refined = await refinePrompt(inputs);
      
      const status: 'success' | 'partial' = refined.metadata.confidenceScore >= 50 ? 'success' : 'partial';
      
      const entry = {
        id: crypto.randomUUID(),
        refinedPrompt: refined,
        status,
      };
      
      promptStorage.saveEntry(entry);
      
      toast.success('Prompt refined successfully!');
      navigate(`/result/${entry.id}`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to refine prompt');
    } finally {
      setIsProcessing(false);
    }
  };

  const features = [
    { icon: FileText, title: 'Text Analysis', desc: 'Describe your project in natural language' },
    { icon: Image, title: 'Image Processing', desc: 'Upload sketches, mockups, or references' },
    { icon: File, title: 'Document Parsing', desc: 'Extract specs from PDFs and Word docs' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6 animate-fade-in">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Multi-Modal AI Processing</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-fade-in">
            Transform Your Ideas into{' '}
            <span className="gradient-text">Structured Prompts</span>
          </h1>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12 animate-fade-in">
            Upload text, images, or documents. Our AI analyzes and refines them into 
            a comprehensive, actionable prompt structure for any downstream processing.
          </p>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-4 mb-12">
            {features.map((feature, i) => (
              <div
                key={i}
                className="glass-card-subtle p-6 text-left animate-fade-in"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center mb-4">
                  <feature.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Input Section */}
      <section className="pb-24 px-4">
        <div className="container mx-auto max-w-3xl">
          <InputSection
            inputs={inputs}
            onAddInput={handleAddInput}
            onRemoveInput={handleRemoveInput}
            onRefine={handleRefine}
            isProcessing={isProcessing}
          />
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4 border-t border-border/50">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-center mb-12">
            How It <span className="gradient-text">Works</span>
          </h2>
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            {[
              { step: '01', title: 'Add Inputs', desc: 'Text, images, or documents' },
              { step: '02', title: 'AI Analysis', desc: 'Multi-modal processing' },
              { step: '03', title: 'Refined Output', desc: 'Structured prompt template' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-3 border border-primary/30">
                    <span className="text-primary font-bold">{item.step}</span>
                  </div>
                  <h3 className="font-semibold text-foreground">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
                {i < 2 && (
                  <ArrowRight className="hidden md:block w-6 h-6 text-primary/50" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
