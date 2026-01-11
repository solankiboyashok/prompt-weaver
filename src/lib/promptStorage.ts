import { HistoryEntry, RefinedPrompt } from '@/types/prompt';

const STORAGE_KEY = 'prompt_refinement_history';

export const promptStorage = {
  getHistory(): HistoryEntry[] {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (!data) return [];
      return JSON.parse(data).map((entry: any) => ({
        ...entry,
        refinedPrompt: {
          ...entry.refinedPrompt,
          createdAt: new Date(entry.refinedPrompt.createdAt),
          originalInputs: entry.refinedPrompt.originalInputs.map((input: any) => ({
            ...input,
            addedAt: new Date(input.addedAt),
          })),
        },
      }));
    } catch {
      return [];
    }
  },

  saveEntry(entry: HistoryEntry): void {
    const history = this.getHistory();
    history.unshift(entry);
    // Keep only last 50 entries
    const trimmed = history.slice(0, 50);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
  },

  getEntry(id: string): HistoryEntry | undefined {
    return this.getHistory().find(entry => entry.id === id);
  },

  deleteEntry(id: string): void {
    const history = this.getHistory().filter(entry => entry.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  },

  clearHistory(): void {
    localStorage.removeItem(STORAGE_KEY);
  },
};
