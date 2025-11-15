
import React from 'react';
import { Link } from 'react-router-dom';
import { Property, ListingType } from '../types';
import { MapPin, BedDouble, Bath, CarFront } from 'lucide-react';

interface PropertyCardProps {
    property: Property;
}

const formatPrice = (price: number, listingType: ListingType) => {
    if (listingType === ListingType.Rent) {
        return `R ${price.toLocaleString('en-ZA')} / month`;
    }
    return `R ${price.toLocaleString('en-ZA')}`;
};

const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
    const getBadgeColor = () => {
        switch (property.listingType) {
            case ListingType.Sale: return 'bg-brand-blue';
            case ListingType.Rent: return 'bg-green-700';
            case ListingType.Auction: return 'bg-brand-gold';
            default: return 'bg-gray-500';
        }
    };

    return (
        <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 group">
            <div className="relative">
                <img src={property.images[0]} alt={property.title} className="w-full h-56 object-cover" />
                <div className={`absolute top-4 left-4 text-white text-xs font-bold uppercase px-3 py-1 rounded-full ${getBadgeColor()}`}>
                    {property.listingType}
                </div>
            </div>
            <div className="p-6">
                <h3 className="text-xl font-serif font-bold text-brand-blue mb-2 truncate">{property.title}</h3>
                <div className="flex items-center text-gray-500 mb-4">
                    <MapPin size={16} className="mr-2 text-brand-gold" />
                    <span>{property.location}</span>
                </div>
                <p className="text-2xl font-bold text-brand-dark mb-4">
                    {property.listingType === ListingType.Auction ? `Auction: ${new Date(property.auctionDate!).toLocaleDateString('en-ZA')}` : formatPrice(property.price, property.listingType)}
                </p>
                <div className="flex justify-between items-center text-gray-600 border-t pt-4">
                    <div className="flex items-center space-x-2">
                        <BedDouble size={20} className="text-brand-blue" />
                        <span>{property.bedrooms}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Bath size={20} className="text-brand-blue" />
                        <span>{property.bathrooms}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <CarFront size={20} className="text-brand-blue" />
                        <span>{property.parking}</span>
                    </div>
                </div>
                 <Link to={`/properties/${property.id}`} className="block w-full text-center bg-brand-blue text-white font-bold py-3 mt-6 rounded-md hover:bg-opacity-90 transition-colors duration-300 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0">
                    View Details
                </Link>
            </div>
        </div>
    );
};

export default PropertyCard;
