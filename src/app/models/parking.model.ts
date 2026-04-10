export interface OpeningHours {
  monday: string;
  tuesday: string;
  wednesday: string;
  thursday: string;
  friday: string;
  saturday: string;
  sunday: string;
}

export interface Accessories {
  covered: boolean;
  barrier: boolean;
  cctv: boolean;
}

export interface Poi {
  metroStation: boolean;
  trainStation: boolean;
  busStation: boolean;
  tramStation: boolean;
}

export interface Payment {
  cash: boolean;
  card: boolean;
  sms: boolean;
}

export interface OccupancyTotal {
  free: number;
  occupied: number;
}

export interface Occupancy {
  total: OccupancyTotal;
  disabled?: OccupancyTotal;
}

export interface Accessibility {
  lpgAllowed: boolean;
  disabled: boolean;
  maxLength: number;
  maxHeight: number;
  maxWidth: number;
}

export interface Entrance {
  lat: number;
  lng: number;
  name: string;
}

export interface Parking {
  id: number;
  status: 'Opened' | 'Closed';
  openingHours: OpeningHours;
  provider: string;
  address: string;
  accessories: Accessories;
  ufid: string;
  poi: Poi;
  name: string;
  lng: number;
  payment: Payment;
  exits: Entrance[];
  lat: number;
  occupancy: Occupancy;
  isPaid: boolean;
  accessibility: Accessibility;
  entrances: Entrance[];
  nonstop: boolean;
  type: 'OnStreet' | 'OffStreet';
}