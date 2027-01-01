export interface PropertiesInquiry {
  page: number;
  limit: number;
  search: {
    locationList?: string[];
    typeList?: string[];
    roomsList?: number[];
    bedsList?: number[];
    options?: string[];
    text?: string;
    squaresRange?: { start: number; end: number };
    pricesRange?: { start: number; end: number };
    periodsRange?: { start: number; end: number };
  };
}
