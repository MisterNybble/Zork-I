
export interface HistoryLine {
  type: 'input' | 'output' | 'error' | 'info';
  text: string;
}
