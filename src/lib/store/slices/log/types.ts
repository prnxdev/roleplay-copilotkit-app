export interface LogSlice {
  eventLog: string[];
  logEvent: (text: string) => void;
}
