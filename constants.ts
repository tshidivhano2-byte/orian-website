
import { Property, Agent, Testimonial, TeamMember, ListingType, PropertyType } from './types';

export const agents: Agent[] = [
  { id: 1, name: 'Ryan Williams', email: 'ryan@ryansproperty.co.za', phone: '+27 82 123 4567', photoUrl: 'https://picsum.photos/seed/agent1/200/200' },
  { id: 2, name: 'Jessica Chen', email: 'jessica@ryansproperty.co.za', phone: '+27 83 765 4321', photoUrl: 'https://picsum.photos/seed/agent2/200/200' },
];

export const properties: Property[] = [
  {
    id: 1,
    title: 'Modern Villa in Camps Bay',
    listingType: ListingType.Sale,
    propertyType: PropertyType.Villa,
    price: 35000000,
    location: 'Camps Bay, Cape Town',
    bedrooms: 5,
    bathrooms: 5,
    parking: 3,
    size: 600,
    description: 'Breathtaking, modern home with uninterrupted ocean views. This architectural masterpiece offers the ultimate in luxury living, with expansive entertainment areas, a rim-flow pool, and state-of-the-art finishes. Perfect for the discerning buyer seeking privacy and elegance on the Atlantic Seaboard.',
    features: ['Ocean Views', 'Rim-flow Pool', 'Home Cinema', 'Gourmet Kitchen'],
    amenities: ['Air Conditioning', 'Underfloor Heating', 'Security System', 'Wine Cellar'],
    images: [
      'https://picsum.photos/seed/prop1-1/1200/800',
      'https://picsum.photos/seed/prop1-2/1200/800',
      'https://picsum.photos/seed/prop1-3/1200/800',
      'https://picsum.photos/seed/prop1-4/1200/800'
    ],
    agentId: 1,
    address: '123 Ocean View Drive, Camps Bay, Cape Town, 8005'
  },
  {
    id: 2,
    title: 'Luxury Penthouse on the Waterfront',
    listingType: ListingType.Rent,
    propertyType: PropertyType.Penthouse,
    price: 150000,
    location: 'V&A Waterfront, Cape Town',
    bedrooms: 3,
    bathrooms: 3,
    parking: 2,
    size: 320,
    description: 'Experience unparalleled luxury in this V&A Waterfront penthouse. Offering spectacular views of the marina and Table Mountain, this residence features a private rooftop terrace, high-end appliances, and direct access to world-class shopping and dining. Available for long-term rental.',
    features: ['Mountain Views', 'Marina Views', 'Rooftop Terrace', '24-Hour Security'],
    amenities: ['Concierge Service', 'Communal Pool', 'Gym Access', 'Direct Elevator Access'],
    images: [
      'https://picsum.photos/seed/prop2-1/1200/800',
      'https://picsum.photos/seed/prop2-2/1200/800',
      'https://picsum.photos/seed/prop2-3/1200/800'
    ],
    agentId: 2,
    address: '45 Dock Road, V&A Waterfront, Cape Town, 8001'
  },
  {
    id: 3,
    title: 'Historic Wine Farm in Constantia',
    listingType: ListingType.Auction,
    price: 50000000,
    auctionDate: '2024-09-15T14:00:00Z',
    propertyType: PropertyType.Farm,
    location: 'Constantia, Cape Town',
    bedrooms: 8,
    bathrooms: 7,
    parking: 10,
    size: 2500,
    description: 'A rare opportunity to acquire a piece of Cape history. This magnificent wine farm in the heart of Constantia Valley boasts a historic manor house, established vineyards, and boutique wine-making facilities. An iconic estate going on auction, offering a unique lifestyle and investment potential.',
    features: ['Historic Manor House', 'Working Vineyard', 'Wine Cellar', 'Mountain Views'],
    amenities: ['Guest Cottages', 'Tennis Court', 'Equestrian Facilities', 'Borehole Water'],
    images: [
      'https://picsum.photos/seed/prop3-1/1200/800',
      'https://picsum.photos/seed/prop3-2/1200/800',
      'https://picsum.photos/seed/prop3-3/1200/800',
      'https://picsum.photos/seed/prop3-4/1200/800'
    ],
    agentId: 1,
    address: '789 Constantia Main Road, Constantia, Cape Town, 7806'
  },
  {
    id: 4,
    title: 'Chic Apartment in De Waterkant',
    listingType: ListingType.Sale,
    propertyType: PropertyType.Apartment,
    price: 8500000,
    location: 'De Waterkant, Cape Town',
    bedrooms: 2,
    bathrooms: 2,
    parking: 2,
    size: 120,
    description: 'Stylish and modern two-bedroom apartment in the vibrant De Waterkant village. This property features an open-plan living area, a balcony with city views, and designer finishes throughout. Perfect for young professionals or as a high-yield investment property.',
    features: ['City Views', 'Balcony', 'Modern Finishes', 'Secure Parking'],
    amenities: ['Rooftop Pool', '24-hour Security', 'Close to Restaurants', 'Fibre Ready'],
    images: [
      'https://picsum.photos/seed/prop4-1/1200/800',
      'https://picsum.photos/seed/prop4-2/1200/800'
    ],
    agentId: 2,
    address: '10 Dixon Street, De Waterkant, Cape Town, 8001'
  },
  {
    id: 5,
    title: 'Family Home in Bishopscourt',
    listingType: ListingType.Sale,
    propertyType: PropertyType.House,
    price: 28000000,
    location: 'Bishopscourt, Cape Town',
    bedrooms: 6,
    bathrooms: 5,
    parking: 4,
    size: 1100,
    description: 'An elegant and spacious family home set in lush, manicured gardens in the prestigious suburb of Bishopscourt. This property offers ample accommodation, superb entertainment flow, a sparkling pool, and a tennis court. A sanctuary of peace and tranquility with magnificent mountain views.',
    features: ['Large Garden', 'Tennis Court', 'Swimming Pool', 'Mountain Views'],
    amenities: ['Staff Quarters', 'Borehole', 'Excellent Security', 'Home Office'],
    images: [
      'https://picsum.photos/seed/prop5-1/1200/800',
      'https://picsum.photos/seed/prop5-2/1200/800',
      'https://picsum.photos/seed/prop5-3/1200/800',
    ],
    agentId: 1,
    address: '24 Kirstenbosch Drive, Bishopscourt, Cape Town, 7708'
  },
  {
    id: 6,
    title: 'Beachfront Bungalow in Clifton',
    listingType: ListingType.Rent,
    propertyType: PropertyType.House,
    price: 250000,
    location: 'Clifton, Cape Town',
    bedrooms: 4,
    bathrooms: 4,
    parking: 1,
    size: 350,
    description: 'The ultimate beach lifestyle awaits in this exclusive Clifton bungalow. With direct access to the world-famous Clifton 4th beach, this property offers incredible sunsets, stylish interiors, and a relaxed atmosphere. Ideal for summer rentals or a luxurious long-term lease.',
    features: ['Direct Beach Access', 'Sunset Views', 'Plunge Pool', 'Outdoor Deck'],
    amenities: ['Air Conditioning', 'Housekeeping services', 'Secure', 'Fully Furnished'],
    images: [
      'https://picsum.photos/seed/prop6-1/1200/800',
      'https://picsum.photos/seed/prop6-2/1200/800',
    ],
    agentId: 2,
    address: '1 Ridge Road, Clifton, Cape Town, 8005'
  }
];

export const testimonials: Testimonial[] = [
    { id: 1, quote: "Ryan's team provided an exceptional, professional service from start to finish. Their knowledge of the Cape Town market is unparalleled. We couldn't be happier with our new home.", author: "The Ndlovu Family" },
    { id: 2, quote: "The auction process was seamless and transparent. Ryan achieved a price for our property that far exceeded our expectations. Highly recommended!", author: "John & Mary Smith" },
    { id: 3, quote: "As international investors, we needed a trustworthy partner on the ground. Ryan’s Auction and Private Property delivered on every promise. Their expertise was invaluable.", author: "Mr. H. Schmidt" }
];

export const teamMembers: TeamMember[] = [
    { id: 1, name: 'Ryan Williams', role: 'Founder & Principal Auctioneer', photoUrl: 'https://picsum.photos/seed/team1/400/400' },
    { id: 2, name: 'Jessica Chen', role: 'Head of Private Sales', photoUrl: 'https://picsum.photos/seed/team2/400/400' },
    { id: 3, name: 'David Miller', role: 'Commercial Property Specialist', photoUrl: 'https://picsum.photos/seed/team3/400/400' },
    { id: 4, name: 'Sarah Jones', role: 'Client Relations Manager', photoUrl: 'https://picsum.photos/seed/team4/400/400' },
];

export const useProperties = () => {
    return {
        properties,
        getPropertyById: (id: number) => properties.find(p => p.id === id),
    };
};

export const useAgents = () => {
    return {
        agents,
        getAgentById: (id: number) => agents.find(a => a.id === id),
    };
};
