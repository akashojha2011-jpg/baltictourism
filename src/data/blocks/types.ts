export interface QuickFactItem {
  label: string;
  value: string;
  note?: string;
}

export interface PriceRow {
  item: string;
  priceEur: string;
  notes?: string;
  sourceLabel?: string;
  sourceUrl?: string;
  dateChecked: string;
  verified?: boolean;
}

export interface AreaRow {
  area: string;
  bestFor: string;
  nightlyEur: string;
  atmosphere: string;
  pros: string;
  tradeOffs: string;
}

export interface ComparisonRow {
  option: string;
  highlights: string[];
  cost: string;
  bestFor: string;
  skipIf?: string;
}

export interface TransportRow {
  mode: string;
  operator: string;
  duration: string;
  distanceKm?: number;
  priceEur: string;
  frequency: string;
  bookingLabel?: string;
  bookingUrl?: string;
  dateChecked: string;
  verified?: boolean;
  notes?: string;
}

export interface TrailRow {
  name: string;
  distanceKm: number;
  duration: string;
  difficulty: 'Easy' | 'Moderate' | 'Challenging';
  surface: string;
  transitAccess: string;
  notes?: string;
}

export interface MapPoint {
  name: string;
  lat: number;
  lng: number;
  description?: string;
  order?: number;
  category?: string;
}

export interface MapConfig {
  mode: 'pins' | 'route';
  center: [number, number];
  zoom: number;
  caption?: string;
  points: MapPoint[];
}

export interface GuideBlockData {
  quickFacts?: QuickFactItem[];
  quickFactsChecked?: string;
  priceTable?: {
    title?: string;
    caption?: string;
    rows: PriceRow[];
  };
  areaTable?: {
    title?: string;
    caption?: string;
    rows: AreaRow[];
  };
  comparisonTable?: {
    title?: string;
    caption?: string;
    rows: ComparisonRow[];
  };
  transportTable?: {
    title?: string;
    caption?: string;
    rows: TransportRow[];
  };
  trailTable?: {
    title?: string;
    caption?: string;
    rows: TrailRow[];
  };
  map?: MapConfig;
  accordion?: {
    title: string;
    items: { heading: string; body: string }[];
  };
}
