
import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Building, Gold } from 'lucide-react';

const Header: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinkClasses = ({ isActive }: { isActive: boolean }) =>
        `text-sm font-medium transition-colors hover:text-brand-gold ${isActive ? 'text-brand-gold' : 'text-white'}`;

    return (
        <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-brand-blue shadow-lg' : 'bg-transparent'}`}>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <Link to="/" className="flex items-center space-x-2 text-white hover:text-brand-gold transition-colors">
                        <Building size={32} />
                        <div className="flex flex-col">
                            <span className="font-serif text-xl font-bold tracking-wider">RYAN'S</span>
                            <span className="text-xs tracking-widest -mt-1">AUCTION & PRIVATE PROPERTY</span>
                        </div>
                    </Link>
                    <nav className="hidden md:flex items-center space-x-8">
                        <NavLink to="/" className={navLinkClasses}>Home</NavLink>
                        <NavLink to="/about" className={navLinkClasses}>About Us</NavLink>
                        <NavLink to="/properties" className={navLinkClasses}>Properties</NavLink>
                        <NavLink to="/contact" className={navLinkClasses}>Contact</NavLink>
                    </nav>
                    <div className="md:hidden">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-white">
                            {isOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>
            {isOpen && (
                <div className="md:hidden bg-brand-blue/95 backdrop-blur-sm absolute top-20 left-0 w-full">
                    <nav className="flex flex-col items-center space-y-4 py-8">
                        <NavLink to="/" className={navLinkClasses} onClick={() => setIsOpen(false)}>Home</NavLink>
                        <NavLink to="/about" className={navLinkClasses} onClick={() => setIsOpen(false)}>About Us</NavLink>
                        <NavLink to="/properties" className={navLinkClasses} onClick={() => setIsOpen(false)}>Properties</NavLink>
                        <NavLink to="/contact" className={navLinkClasses} onClick={() => setIsOpen(false)}>Contact</NavLink>
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Header;
