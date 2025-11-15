
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import PropertyCard from '../components/PropertyCard';
import { useProperties } from '../constants';
import { Testimonial } from '../types';
import { testimonials } from '../constants';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const TestimonialSlider: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextTestimonial = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    };

    const prevTestimonial = () => {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
    };

    return (
        <div className="relative w-full max-w-3xl mx-auto text-center">
            <p className="text-xl md:text-2xl italic text-brand-dark mb-4">"{testimonials[currentIndex].quote}"</p>
            <p className="font-bold text-brand-gold text-lg">{testimonials[currentIndex].author}</p>
            <button onClick={prevTestimonial} className="absolute top-1/2 -left-4 md:-left-16 transform -translate-y-1/2 bg-white/50 hover:bg-white rounded-full p-2 transition">
                <ChevronLeft className="text-brand-blue" />
            </button>
            <button onClick={nextTestimonial} className="absolute top-1/2 -right-4 md:-right-16 transform -translate-y-1/2 bg-white/50 hover:bg-white rounded-full p-2 transition">
                <ChevronRight className="text-brand-blue" />
            </button>
        </div>
    );
};


const HomePage: React.FC = () => {
    const { properties } = useProperties();
    const featuredProperties = properties.slice(0, 3);

    return (
        <div>
            {/* Hero Section */}
            <section className="relative h-[80vh] min-h-[600px] text-white -mt-20">
                <div className="absolute inset-0 bg-black opacity-50 z-10"></div>
                <img src="https://picsum.photos/seed/capetown/1920/1080" alt="Cape Town Luxury Property" className="absolute inset-0 w-full h-full object-cover"/>
                <div className="relative z-20 flex flex-col items-center justify-center h-full text-center px-4">
                    <h1 className="text-4xl md:text-6xl font-serif font-extrabold tracking-tight mb-4">Find Your Home. Discover Your Investment. Secure Your Future.</h1>
                    <p className="text-lg md:text-xl max-w-3xl mb-8">Real Estate & Property Auctions Across Cape Town.</p>
                    <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                        <Link to="/properties" className="bg-brand-gold text-brand-blue font-bold py-3 px-8 rounded-md hover:opacity-90 transition-opacity duration-300">View Properties</Link>
                        <a href="#contact" className="bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-md hover:bg-white hover:text-brand-blue transition-colors duration-300">Book a Valuation</a>
                    </div>
                </div>
            </section>
            
            {/* Quick Search Bar */}
            <section className="bg-brand-light -mt-16 relative z-30 max-w-5xl mx-auto p-6 rounded-lg shadow-2xl">
                <form className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700">Location</label>
                        <select className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-brand-blue focus:border-brand-blue sm:text-sm rounded-md">
                            <option>Camps Bay</option>
                            <option>Constantia</option>
                            <option>V&A Waterfront</option>
                            <option>Bishopscourt</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Property Type</label>
                         <select className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-brand-blue focus:border-brand-blue sm:text-sm rounded-md">
                            <option>Any</option>
                            <option>House</option>
                            <option>Apartment</option>
                            <option>Villa</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Price Range</label>
                         <select className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-brand-blue focus:border-brand-blue sm:text-sm rounded-md">
                            <option>Any</option>
                            <option>R5m - R10m</option>
                            <option>R10m - R20m</option>
                            <option>R20m+</option>
                        </select>
                    </div>
                    <button type="submit" className="w-full bg-brand-blue text-white font-bold py-2 px-4 rounded-md hover:bg-opacity-90 transition-colors">Search</button>
                </form>
            </section>

            {/* Intro Section */}
             <section className="py-20 bg-white">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-blue mb-4">Premier Real Estate in Cape Town</h2>
                    <p className="text-lg text-gray-600 mb-6">
                        At Ryan's Auction and Private Property, we combine deep local expertise with a commitment to exceptional service. Specializing in both private sales and high-stakes auctions, we offer a transparent and professional journey, whether you are buying, selling, or investing in Cape Town's finest properties. Our unique approach ensures maximum value and a seamless experience for every client.
                    </p>
                    <Link to="/about" className="text-brand-gold font-bold hover:underline">Learn More About Us &rarr;</Link>
                </div>
            </section>

            {/* Featured Properties */}
            <section className="py-20 bg-brand-light">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-blue text-center mb-12">Featured Properties</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {featuredProperties.map(prop => <PropertyCard key={prop.id} property={prop} />)}
                    </div>
                     <div className="text-center mt-12">
                        <Link to="/properties" className="bg-brand-blue text-white font-bold py-3 px-8 rounded-md hover:bg-opacity-90 transition-colors">View All Properties</Link>
                    </div>
                </div>
            </section>
            
            {/* Testimonials */}
            <section className="py-20 bg-white">
                 <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-blue text-center mb-12">What Our Clients Say</h2>
                    <TestimonialSlider />
                </div>
            </section>
        </div>
    );
};

export default HomePage;
