export interface NoiseRecordSearchResponse {
  id: number;
  occurrenceDate: string;
  occurrenceTime: string | null;
  durationCategory: number | null;
  occurrenceSource: string;
  soundLevel: number;
  soundTypes: string[];
  memo: string | null;
}
