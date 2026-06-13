export interface Vehicle {
  id: string;
  name: string;
  segment: 'Pulsar' | 'Cruiser' | 'Tourer' | 'Eco Innovation' | 'Electric Scooty';
  tagline: string;
  engineCc: string;
  onRoadPrice: number; // in INR
  exShowroomPrice: number; // in INR
  topSpeed: number; // in km/h
  mileage: string; // in km/L or km/charge
  fuelType: 'Petrol' | 'Petrol + CNG' | 'Electric';
  maxPower: string;
  variant: string;
  imageUrl: string;
  colors: string[];
  features: string[];
}

export interface EMISetting {
  id: string; // vehicle id
  downPayment: number;
  tenureMonths: number;
  interestRate: number; // percentage, e.g. 8.5
}
