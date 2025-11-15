
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useProperties, useAgents } from '../constants';
import { Property, Agent, ListingType } from '../types';
import { MapPin, BedDouble, Bath, CarFront, Maximize, CheckCircle, Mail, Phone, Download, Building } from 'lucide-react';

const AgentContactCard: React.FC<{ agent?: Agent }> = ({ agent }) => {
    if (!agent) return null;
    return (
        <div className="bg-brand-light p-6 rounded-lg shadow-md sticky top-28">
            <h3 className="text-2xl font-serif font-bold text-brand-blue mb-4">Contact Agent</h3>
            <div className="flex items-center space-x-4 mb-4">
                <img src={agent.photoUrl} alt={agent.name} className="w-20 h-20 rounded-full object-cover" />
                <div>
                    <p className="font-bold text-lg text-brand-dark">{agent.name}</p>
                    <p className="text-sm text-gray-600">Property Specialist</p>
                </div>
            </div>
            <div className="space-y-3 text-sm">
                <p className="flex items-center"><Mail size={16} className="mr-3 text-brand-gold" />{agent.email}</p>
                <p className="flex items-center"><Phone size={16} className="mr-3 text-brand-gold" />{agent.phone}</p>
            </div>
            <button className="w-full bg-brand-gold text-brand-blue font-bold py-3 mt-6 rounded-md hover:opacity-90 transition-opacity">Book a Viewing</button>
        </div>
    );
};


const PropertyDetailsPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const { getPropertyById } = useProperties();
    const { getAgentById } = useAgents();
    const [mainImage, setMainImage] = useState(0);

    const property = getPropertyById(Number(id));

    if (!property) {
        return <div className="text-center py-20">Property not found.</div>;
    }

    const agent = getAgentById(property.agentId);
    
    const formatPrice = (price: number, listingType: ListingType) => {
        if (listingType === ListingType.Rent) return `R ${price.toLocaleString('en-ZA')} / month`;
        return `R ${price.toLocaleString('en-ZA')}`;
    };

    const FeatureIcon: React.FC<{ Icon: React.ElementType, value: string | number, label: string }> = ({ Icon, value, label }) => (
        <div className="flex flex-col items-center text-center p-4 bg-brand-light rounded-lg">
            <Icon size={32} className="text-brand-blue mb-2" />
            <p className="font-bold text-lg">{value}</p>
            <p className="text-sm text-gray-600">{label}</p>
        </div>
    );

    return (
        <div className="bg-white">
            {/* Header */}
            <div className="relative h-96 bg-gray-800">
                <img src={property.images[0]} alt={property.title} className="w-full h-full object-cover opacity-80" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-0 left-0 container mx-auto px-4 sm:px-6 lg:px-8 py-8 text-white">
                    <h1 className="text-4xl font-serif font-bold">{property.title}</h1>
                    <p className="flex items-center mt-2"><MapPin size={18} className="mr-2" />{property.location}</p>
                </div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-2">
                        {/* Gallery */}
                        <div>
                            <img src={property.images[mainImage]} alt={`View ${mainImage + 1}`} className="w-full h-auto rounded-lg shadow-lg mb-4" />
                            <div className="grid grid-cols-4 gap-2">
                                {property.images.map((img, index) => (
                                    <img key={index} src={img} onClick={() => setMainImage(index)} className={`w-full h-24 object-cover rounded-md cursor-pointer transition-opacity ${mainImage === index ? 'opacity-100 border-2 border-brand-gold' : 'opacity-60 hover:opacity-100'}`} />
                                ))}
                            </div>
                        </div>

                        {/* Price & Details */}
                        <div className="border-b pb-6 my-8">
                             <p className="text-4xl font-bold text-brand-dark mb-4">
                                {property.listingType === ListingType.Auction ? `Auction: ${new Date(property.auctionDate!).toLocaleString('en-ZA', { dateStyle: 'long', timeStyle: 'short' })}` : formatPrice(property.price, property.listingType)}
                            </p>
                        </div>
                        
                        {/* Features */}
                         <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                            <FeatureIcon Icon={BedDouble} value={property.bedrooms} label="Bedrooms" />
                            <FeatureIcon Icon={Bath} value={property.bathrooms} label="Bathrooms" />
                            <FeatureIcon Icon={CarFront} value={property.parking} label="Garages" />
                            <FeatureIcon Icon={Maximize} value={`${property.size} m²`} label="Property Size" />
                        </div>

                        {/* Description */}
                        <div className="my-8">
                            <h2 className="text-2xl font-serif font-bold text-brand-blue mb-4">Property Description</h2>
                            <p className="text-gray-700 leading-relaxed">{property.description}</p>
                        </div>

                        {/* Amenities */}
                        <div className="grid md:grid-cols-2 gap-x-8 gap-y-4 my-8">
                           {property.amenities.map(amenity => (
                               <div key={amenity} className="flex items-center">
                                   <CheckCircle size={20} className="text-brand-gold mr-3" />
                                   <span>{amenity}</span>
                               </div>
                           ))}
                        </div>
                         <button className="flex items-center space-x-2 bg-gray-100 text-gray-800 font-bold py-3 px-6 rounded-md hover:bg-gray-200 transition-colors">
                            <Download size={20} />
                            <span>Download PDF Brochure</span>
                        </button>

                        {/* Map */}
                        <div className="my-12">
                             <h2 className="text-2xl font-serif font-bold text-brand-blue mb-4">Location</h2>
                            <div className="bg-gray-200 h-96 rounded-lg flex items-center justify-center">
                                <p className="text-gray-500">Google Map Placeholder for: {property.address}</p>
                            </div>
                        </div>

                    </div>
                    <div>
                        <AgentContactCard agent={agent} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PropertyDetailsPage;
