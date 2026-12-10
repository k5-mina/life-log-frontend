export interface NoiseRecordSearchCondition {
  occurrenceDateFrom: string | null;
  occurrenceDateTo: string | null;
  occurrenceTimeFrom: string | null;
  occurrenceTimeTo: string | null;
  durationCategories: number[];
  occurrenceSources: string[];
  soundLevels: number[];
  soundTypes: string[];
}
