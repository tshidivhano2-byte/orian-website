
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Linkedin, Instagram, Building } from 'lucide-react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-brand-blue text-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="md:col-span-1">
                        <Link to="/" className="flex items-center space-x-2 mb-4">
                            <Building size={32} />
                            <div className="flex flex-col">
                               <span className="font-serif text-xl font-bold tracking-wider">RYAN'S</span>
                               <span className="text-xs tracking-widest -mt-1">AUCTION & PRIVATE PROPERTY</span>
                            </div>
                        </Link>
                        <p className="text-sm text-gray-300">Your trusted partner in Cape Town real estate.</p>
                        <div className="flex space-x-4 mt-6">
                            <a href="#" className="hover:text-brand-gold transition-colors"><Facebook size={20} /></a>
                            <a href="#" className="hover:text-brand-gold transition-colors"><Twitter size={20} /></a>
                            <a href="#" className="hover:text-brand-gold transition-colors"><Linkedin size={20} /></a>
                            <a href="#" className="hover:text-brand-gold transition-colors"><Instagram size={20} /></a>
                        </div>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold mb-4 tracking-wider">Quick Links</h3>
                        <ul className="space-y-2">
                            <li><Link to="/about" className="hover:text-brand-gold transition-colors text-sm">About Us</Link></li>
                            <li><Link to="/properties" className="hover:text-brand-gold transition-colors text-sm">Properties</Link></li>
                            <li><a href="#" className="hover:text-brand-gold transition-colors text-sm">Book a Valuation</a></li>
                            <li><Link to="/contact" className="hover:text-brand-gold transition-colors text-sm">Contact</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold mb-4 tracking-wider">Services</h3>
                        <ul className="space-y-2">
                            <li><a href="#" className="hover:text-brand-gold transition-colors text-sm">Buy</a></li>
                            <li><a href="#" className="hover:text-brand-gold transition-colors text-sm">Rent</a></li>
                            <li><a href="#" className="hover:text-brand-gold transition-colors text-sm">Auction</a></li>
                            <li><a href="#" className="hover:text-brand-gold transition-colors text-sm">Commercial</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold mb-4 tracking-wider">Contact Us</h3>
                        <ul className="space-y-2 text-sm">
                            <li className="text-gray-300">123 Prestwich Street, Cape Town</li>
                            <li className="text-gray-300">Phone: +27 21 123 4567</li>
                            <li className="text-gray-300">Email: info@ryansproperty.co.za</li>
                        </ul>
                    </div>
                </div>
                <div className="mt-12 border-t border-gray-700 pt-8 text-center text-sm text-gray-400">
                    <p>&copy; {new Date().getFullYear()} Ryan’s Auction and Private Property. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
