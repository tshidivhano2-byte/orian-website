
import React, { useState, useMemo } from 'react';
import PropertyCard from '../components/PropertyCard';
import { useProperties } from '../constants';
import { Property, ListingType, PropertyType } from '../types';

const PropertiesPage: React.FC = () => {
    const { properties } = useProperties();
    const [currentPage, setCurrentPage] = useState(1);
    const [filters, setFilters] = useState({
        listingType: 'All',
        propertyType: 'All',
        location: 'All',
        priceRange: 'All',
        bedrooms: 'All',
    });
    const propertiesPerPage = 9;

    const locations = useMemo(() => ['All', ...Array.from(new Set(properties.map(p => p.location)))], [properties]);
    
    const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFilters(prev => ({ ...prev, [name]: value }));
        setCurrentPage(1); // Reset to first page on filter change
    };

    const filteredProperties = useMemo(() => {
        return properties.filter(property => {
            if (filters.listingType !== 'All' && property.listingType !== filters.listingType) return false;
            if (filters.propertyType !== 'All' && property.propertyType !== filters.propertyType) return false;
            if (filters.location !== 'All' && property.location !== filters.location) return false;
            if (filters.bedrooms !== 'All' && property.bedrooms < parseInt(filters.bedrooms, 10)) return false;
            if (filters.priceRange !== 'All') {
                const [min, max] = filters.priceRange.split('-').map(Number);
                if (property.price < min || (max && property.price > max)) return false;
            }
            return true;
        });
    }, [properties, filters]);

    const indexOfLastProperty = currentPage * propertiesPerPage;
    const indexOfFirstProperty = indexOfLastProperty - propertiesPerPage;
    const currentProperties = filteredProperties.slice(indexOfFirstProperty, indexOfLastProperty);
    const totalPages = Math.ceil(filteredProperties.length / propertiesPerPage);

    const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

    return (
        <div className="bg-brand-light">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <h1 className="text-4xl font-serif font-bold text-brand-blue mb-8 text-center">Our Properties</h1>
                
                {/* Filters */}
                <div className="bg-white p-6 rounded-lg shadow-md mb-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 items-end">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Type</label>
                        <select name="listingType" value={filters.listingType} onChange={handleFilterChange} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-brand-blue focus:border-brand-blue sm:text-sm rounded-md">
                            <option value="All">All</option>
                            {Object.values(ListingType).map(t => <option key={t} value={t}>{t}</option>)}
                        </select>
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-700">Property Type</label>
                        <select name="propertyType" value={filters.propertyType} onChange={handleFilterChange} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-brand-blue focus:border-brand-blue sm:text-sm rounded-md">
                            <option value="All">All</option>
                            {Object.values(PropertyType).map(t => <option key={t} value={t}>{t}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Location</label>
                        <select name="location" value={filters.location} onChange={handleFilterChange} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-brand-blue focus:border-brand-blue sm:text-sm rounded-md">
                            {locations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Price Range</label>
                        <select name="priceRange" value={filters.priceRange} onChange={handleFilterChange} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-brand-blue focus:border-brand-blue sm:text-sm rounded-md">
                            <option value="All">All</option>
                            <option value="0-5000000">Up to R5m</option>
                            <option value="5000000-10000000">R5m - R10m</option>
                            <option value="10000000-20000000">R10m - R20m</option>
                            <option value="20000000-999999999">R20m+</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Bedrooms</label>
                        <select name="bedrooms" value={filters.bedrooms} onChange={handleFilterChange} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-brand-blue focus:border-brand-blue sm:text-sm rounded-md">
                            <option value="All">Any</option>
                            <option value="1">1+</option>
                            <option value="2">2+</option>
                            <option value="3">3+</option>
                            <option value="4">4+</option>
                            <option value="5">5+</option>
                        </select>
                    </div>
                </div>

                {/* Property Grid */}
                {currentProperties.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {currentProperties.map(prop => <PropertyCard key={prop.id} property={prop} />)}
                    </div>
                ) : (
                    <div className="text-center py-16">
                        <p className="text-xl text-gray-600">No properties match your criteria.</p>
                    </div>
                )}
                

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="mt-12 flex justify-center">
                        <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                            {Array.from({ length: totalPages }, (_, i) => i + 1).map(number => (
                                <button
                                    key={number}
                                    onClick={() => paginate(number)}
                                    className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                                        currentPage === number 
                                        ? 'z-10 bg-brand-blue border-brand-blue text-white' 
                                        : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50'
                                    }`}
                                >
                                    {number}
                                </button>
                            ))}
                        </nav>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PropertiesPage;
