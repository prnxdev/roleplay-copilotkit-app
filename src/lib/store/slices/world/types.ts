export interface WorldSlice {
  location: string;
  locationHistory: string[];
  isInCombat: boolean;
  setLocation: (location: string) => void;
  setInCombat: (value: boolean) => void;
}
