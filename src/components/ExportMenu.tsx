import { RefinedPrompt } from '@/types/prompt';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from '@/components/ui/dropdown-menu';
import { Download, FileJson, FileText, Copy, Check } from 'lucide-react';
import { exportToMarkdown, exportToPlainText, downloadFile } from '@/lib/exportUtils';
import { toast } from 'sonner';
import { useState } from 'react';

interface ExportMenuProps {
  prompt: RefinedPrompt;
}

export function ExportMenu({ prompt }: ExportMenuProps) {
  const [copied, setCopied] = useState(false);

  const handleExportJSON = () => {
    const content = JSON.stringify(prompt, null, 2);
    downloadFile(content, `refined-prompt-${prompt.id.slice(0, 8)}.json`, 'application/json');
    toast.success('Downloaded as JSON');
  };

  const handleExportMarkdown = () => {
    const content = exportToMarkdown(prompt);
    downloadFile(content, `refined-prompt-${prompt.id.slice(0, 8)}.md`, 'text/markdown');
    toast.success('Downloaded as Markdown');
  };

  const handleExportPlainText = () => {
    const content = exportToPlainText(prompt);
    downloadFile(content, `refined-prompt-${prompt.id.slice(0, 8)}.txt`, 'text/plain');
    toast.success('Downloaded as Plain Text');
  };

  const handleCopyJSON = async () => {
    const content = JSON.stringify(prompt, null, 2);
    await navigator.clipboard.writeText(content);
    setCopied(true);
    toast.success('Copied JSON to clipboard');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyMarkdown = async () => {
    const content = exportToMarkdown(prompt);
    await navigator.clipboard.writeText(content);
    setCopied(true);
    toast.success('Copied Markdown to clipboard');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyConsolidated = async () => {
    await navigator.clipboard.writeText(prompt.consolidatedPrompt);
    setCopied(true);
    toast.success('Copied consolidated prompt to clipboard');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="glass" size="sm">
          <Download className="w-4 h-4" />
          Export
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>Download</DropdownMenuLabel>
        <DropdownMenuItem onClick={handleExportJSON}>
          <FileJson className="w-4 h-4 mr-2" />
          Download JSON
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleExportMarkdown}>
          <FileText className="w-4 h-4 mr-2" />
          Download Markdown
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleExportPlainText}>
          <FileText className="w-4 h-4 mr-2" />
          Download Plain Text
        </DropdownMenuItem>
        
        <DropdownMenuSeparator />
        
        <DropdownMenuLabel>Copy to Clipboard</DropdownMenuLabel>
        <DropdownMenuItem onClick={handleCopyJSON}>
          {copied ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
          Copy as JSON
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleCopyMarkdown}>
          {copied ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
          Copy as Markdown
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleCopyConsolidated}>
          {copied ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
          Copy Consolidated Prompt
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
