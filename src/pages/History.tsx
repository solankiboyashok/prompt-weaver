import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '@/components/Header';
import { promptStorage } from '@/lib/promptStorage';
import { HistoryEntry } from '@/types/prompt';
import { Button } from '@/components/ui/button';
import { 
  History as HistoryIcon, 
  Trash2, 
  ExternalLink, 
  AlertCircle,
  CheckCircle2,
  AlertTriangle,
  Search,
  X
} from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';

export default function History() {
  const [entries, setEntries] = useState<HistoryEntry[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setEntries(promptStorage.getHistory());
  }, []);

  const handleDelete = (id: string) => {
    promptStorage.deleteEntry(id);
    setEntries(promptStorage.getHistory());
    toast.success('Entry deleted');
  };

  const handleClearAll = () => {
    if (confirm('Are you sure you want to clear all history?')) {
      promptStorage.clearHistory();
      setEntries([]);
      toast.success('History cleared');
    }
  };

  const filteredEntries = entries.filter(entry => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      entry.refinedPrompt.productIntent.title.toLowerCase().includes(query) ||
      entry.refinedPrompt.productIntent.summary.toLowerCase().includes(query)
    );
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle2 className="w-4 h-4 text-primary" />;
      case 'partial':
        return <AlertTriangle className="w-4 h-4 text-accent" />;
      case 'rejected':
        return <AlertCircle className="w-4 h-4 text-destructive" />;
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'success':
        return 'Success';
      case 'partial':
        return 'Partial';
      case 'rejected':
        return 'Rejected';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="pt-24 pb-16 px-4">
        <div className="container mx-auto max-w-4xl">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
                <HistoryIcon className="w-8 h-8 text-primary" />
                Refinement History
              </h1>
              <p className="text-muted-foreground mt-1">
                {entries.length} total refinements
              </p>
            </div>
            
            {entries.length > 0 && (
              <Button variant="ghost" onClick={handleClearAll} className="text-destructive hover:text-destructive">
                <Trash2 className="w-4 h-4" />
                Clear All
              </Button>
            )}
          </div>

          {/* Search */}
          {entries.length > 0 && (
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search history..."
                className="pl-10 bg-muted/50"
              />
              {searchQuery && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8"
                  onClick={() => setSearchQuery('')}
                >
                  <X className="w-4 h-4" />
                </Button>
              )}
            </div>
          )}

          {/* Entries List */}
          {filteredEntries.length === 0 ? (
            <div className="glass-card p-12 text-center">
              <HistoryIcon className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h2 className="text-xl font-semibold text-foreground mb-2">
                {searchQuery ? 'No matching entries' : 'No history yet'}
              </h2>
              <p className="text-muted-foreground mb-6">
                {searchQuery 
                  ? 'Try a different search term' 
                  : 'Start refining prompts to see your history here'}
              </p>
              {!searchQuery && (
                <Button asChild>
                  <Link to="/">Start Refining</Link>
                </Button>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredEntries.map((entry, index) => (
                <Link
                  key={entry.id}
                  to={`/result/${entry.id}`}
                  className="block glass-card-subtle p-5 hover:bg-card/80 transition-all duration-200 group animate-fade-in"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        {getStatusIcon(entry.status)}
                        <span className={cn(
                          "text-xs font-medium px-2 py-0.5 rounded",
                          entry.status === 'success' && "bg-primary/15 text-primary",
                          entry.status === 'partial' && "bg-accent/15 text-accent",
                          entry.status === 'rejected' && "bg-destructive/15 text-destructive",
                        )}>
                          {getStatusLabel(entry.status)}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {new Date(entry.refinedPrompt.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      
                      <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors truncate">
                        {entry.refinedPrompt.productIntent.title || 'Untitled'}
                      </h3>
                      
                      <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                        {entry.status === 'rejected' 
                          ? entry.rejectionReason 
                          : entry.refinedPrompt.productIntent.summary}
                      </p>
                      
                      <div className="flex items-center gap-3 mt-3">
                        <span className="text-xs text-muted-foreground">
                          {entry.refinedPrompt.metadata.inputCount} input(s)
                        </span>
                        {entry.status !== 'rejected' && (
                          <span className="text-xs text-muted-foreground">
                            {entry.refinedPrompt.metadata.confidenceScore}% confidence
                          </span>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 shrink-0">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive"
                        onClick={(e) => {
                          e.preventDefault();
                          handleDelete(entry.id);
                        }}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                      <ExternalLink className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
