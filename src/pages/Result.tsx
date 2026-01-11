import { useParams, useNavigate, Link } from 'react-router-dom';
import { Header } from '@/components/Header';
import { RefinedOutput } from '@/components/RefinedOutput';
import { ComparisonView } from '@/components/ComparisonView';
import { ExportMenu } from '@/components/ExportMenu';
import { promptStorage } from '@/lib/promptStorage';
import { Button } from '@/components/ui/button';
import { ArrowLeft, RefreshCw, Trash2, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

export default function Result() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const entry = id ? promptStorage.getEntry(id) : undefined;

  const handleDelete = () => {
    if (id) {
      promptStorage.deleteEntry(id);
      toast.success('Entry deleted');
      navigate('/history');
    }
  };

  if (!entry) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-24 px-4">
          <div className="container mx-auto max-w-2xl text-center py-16">
            <AlertCircle className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-foreground mb-2">Result Not Found</h1>
            <p className="text-muted-foreground mb-6">
              This refinement result may have been deleted or doesn't exist.
            </p>
            <Button asChild>
              <Link to="/">
                <ArrowLeft className="w-4 h-4" />
                Back to Refiner
              </Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const isRejected = entry.status === 'rejected';

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="pt-24 pb-16 px-4">
        <div className="container mx-auto max-w-4xl">
          {/* Top Navigation */}
          <div className="flex items-center justify-between mb-8">
            <Button variant="ghost" onClick={() => navigate(-1)}>
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
            
            <div className="flex items-center gap-2">
              {!isRejected && <ExportMenu prompt={entry.refinedPrompt} />}
              <Button variant="outline" asChild>
                <Link to="/">
                  <RefreshCw className="w-4 h-4" />
                  New Refinement
                </Link>
              </Button>
              <Button variant="ghost" onClick={handleDelete} className="text-destructive hover:text-destructive">
                <Trash2 className="w-4 h-4" />
                Delete
              </Button>
            </div>
          </div>

          {/* Status Banner */}
          {isRejected ? (
            <div className="glass-card p-6 mb-8 border-destructive/30 bg-destructive/5">
              <div className="flex items-center gap-3 mb-3">
                <AlertCircle className="w-6 h-6 text-destructive" />
                <h2 className="text-xl font-bold text-destructive">Input Rejected</h2>
              </div>
              <p className="text-destructive/80">{entry.rejectionReason}</p>
              <Button asChild className="mt-4">
                <Link to="/">Try Again</Link>
              </Button>
            </div>
          ) : (
            <>
              {/* Page Header */}
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-2">
                  <span className={`tag ${entry.status === 'success' ? '' : 'bg-accent/15 text-accent border-accent/30'}`}>
                    {entry.status === 'success' ? 'Successful' : 'Partial'}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {new Date(entry.refinedPrompt.createdAt).toLocaleString()}
                  </span>
                </div>
                <h1 className="text-3xl font-bold text-foreground">
                  {entry.refinedPrompt.productIntent.title || 'Refined Prompt'}
                </h1>
              </div>

              {/* Comparison View */}
              <div className="mb-6">
                <ComparisonView 
                  originalInputs={entry.refinedPrompt.originalInputs} 
                  refinedPrompt={entry.refinedPrompt} 
                />
              </div>

              {/* Refined Output */}
              <RefinedOutput prompt={entry.refinedPrompt} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
