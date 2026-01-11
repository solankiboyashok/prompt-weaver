import { useState, useRef, useCallback } from 'react';
import { Upload, X, FileText, Image as ImageIcon, File, Plus, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { InputItem, InputType } from '@/types/prompt';
import { cn } from '@/lib/utils';

interface InputSectionProps {
  inputs: InputItem[];
  onAddInput: (input: InputItem) => void;
  onRemoveInput: (id: string) => void;
  onRefine: () => void;
  isProcessing: boolean;
}

export function InputSection({ inputs, onAddInput, onRemoveInput, onRefine, isProcessing }: InputSectionProps) {
  const [textInput, setTextInput] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAddText = () => {
    if (!textInput.trim()) return;
    
    const input: InputItem = {
      id: crypto.randomUUID(),
      type: 'text',
      content: textInput.trim(),
      addedAt: new Date(),
    };
    
    onAddInput(input);
    setTextInput('');
  };

  const handleFileChange = useCallback((files: FileList | null) => {
    if (!files) return;
    
    Array.from(files).forEach(file => {
      const reader = new FileReader();
      
      reader.onload = (e) => {
        const content = e.target?.result as string;
        const isImage = file.type.startsWith('image/');
        const isDocument = file.type.includes('pdf') || 
                          file.type.includes('word') || 
                          file.type.includes('document');
        
        const type: InputType = isImage ? 'image' : isDocument ? 'document' : 'document';
        
        const input: InputItem = {
          id: crypto.randomUUID(),
          type,
          content,
          fileName: file.name,
          mimeType: file.type,
          preview: isImage ? content : undefined,
          addedAt: new Date(),
        };
        
        onAddInput(input);
      };
      
      reader.readAsDataURL(file);
    });
  }, [onAddInput]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFileChange(e.dataTransfer.files);
  };

  const getInputIcon = (type: InputType) => {
    switch (type) {
      case 'text': return FileText;
      case 'image': return ImageIcon;
      case 'document': return File;
    }
  };

  return (
    <div className="space-y-6">
      {/* Text Input */}
      <div className="glass-card p-6">
        <label className="block text-sm font-medium text-foreground mb-3">
          Text Description
        </label>
        <Textarea
          value={textInput}
          onChange={(e) => setTextInput(e.target.value)}
          placeholder="Describe your project, product, or idea. Include requirements, constraints, target audience, and any specific features you need..."
          className="min-h-[140px] bg-muted/50 border-border/50 focus:border-primary/50 input-glow resize-none"
        />
        <div className="flex justify-end mt-3">
          <Button
            onClick={handleAddText}
            disabled={!textInput.trim()}
            variant="glass"
            size="sm"
          >
            <Plus className="w-4 h-4" />
            Add Text
          </Button>
        </div>
      </div>

      {/* File Upload */}
      <div
        className={cn(
          "upload-zone cursor-pointer",
          isDragging && "active border-primary"
        )}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*,.pdf,.doc,.docx,.txt"
          className="hidden"
          onChange={(e) => handleFileChange(e.target.files)}
        />
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
            <Upload className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="text-foreground font-medium">Drop files here or click to upload</p>
            <p className="text-sm text-muted-foreground mt-1">
              Images, PDFs, Word documents, or text files
            </p>
          </div>
        </div>
      </div>

      {/* Added Inputs */}
      {inputs.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-muted-foreground">
            Added Inputs ({inputs.length})
          </h3>
          <div className="grid gap-3">
            {inputs.map((input) => {
              const Icon = getInputIcon(input.type);
              return (
                <div
                  key={input.id}
                  className="glass-card-subtle p-4 flex items-start gap-4 animate-fade-in"
                >
                  {input.type === 'image' && input.preview ? (
                    <img
                      src={input.preview}
                      alt="Preview"
                      className="w-16 h-16 object-cover rounded-lg border border-border/50"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-muted-foreground" />
                    </div>
                  )}
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="tag">{input.type}</span>
                      {input.fileName && (
                        <span className="text-sm text-muted-foreground truncate">
                          {input.fileName}
                        </span>
                      )}
                    </div>
                    {input.type === 'text' && (
                      <p className="text-sm text-foreground/80 line-clamp-2">
                        {input.content}
                      </p>
                    )}
                  </div>
                  
                  <Button
                    variant="ghost"
                    size="icon"
                    className="shrink-0 text-muted-foreground hover:text-destructive"
                    onClick={() => onRemoveInput(input.id)}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Refine Button */}
      <Button
        onClick={onRefine}
        disabled={inputs.length === 0 || isProcessing}
        variant="glow"
        size="xl"
        className="w-full"
      >
        {isProcessing ? (
          <>
            <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
            Processing...
          </>
        ) : (
          <>
            <Sparkles className="w-5 h-5" />
            Refine Prompt
          </>
        )}
      </Button>
    </div>
  );
}
