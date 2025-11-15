
export enum ListingType {
  Sale = 'For Sale',
  Rent = 'To Let',
  Auction = 'Auction'
}

export enum PropertyType {
  House = 'House',
  Apartment = 'Apartment',
  Villa = 'Villa',
  Penthouse = 'Penthouse',
  Farm = 'Farm'
}

export interface Agent {
  id: number;
  name: string;
  email: string;
  phone: string;
  photoUrl: string;
}

export interface Property {
  id: number;
  title: string;
  listingType: ListingType;
  propertyType: PropertyType;
  price: number;
  auctionDate?: string;
  location: string;
  bedrooms: number;
  bathrooms: number;
  parking: number;
  size: number;
  description: string;
  features: string[];
  amenities: string[];
  images: string[];
  agentId: number;
  address: string;
}

export interface Testimonial {
  id: number;
  quote: string;
  author: string;
}

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  photoUrl: string;
}
