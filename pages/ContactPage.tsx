
import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const ContactPage: React.FC = () => {
    return (
        <div className="bg-brand-light">
             <div className="relative bg-brand-blue text-white py-32">
                <div className="absolute inset-0">
                    <img src="https://picsum.photos/seed/contact-hero/1920/500" alt="Office building" className="w-full h-full object-cover opacity-20" />
                </div>
                <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-5xl font-serif font-bold">Get In Touch</h1>
                    <p className="mt-4 text-lg max-w-3xl mx-auto">We're here to help you with all your property needs. Reach out to us today.</p>
                </div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="grid lg:grid-cols-5 gap-12">
                    {/* Contact Form */}
                    <div className="lg:col-span-3 bg-white p-8 rounded-lg shadow-lg">
                        <h2 className="text-3xl font-serif font-bold text-brand-blue mb-6">Send Us a Message</h2>
                        <form className="space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                                <input type="text" id="name" name="name" className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-brand-blue focus:border-brand-blue" />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                                <input type="email" id="email" name="email" className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-brand-blue focus:border-brand-blue" />
                            </div>
                             <div>
                                <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number</label>
                                <input type="tel" id="phone" name="phone" className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-brand-blue focus:border-brand-blue" />
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
                                <textarea id="message" name="message" rows={5} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-brand-blue focus:border-brand-blue"></textarea>
                            </div>
                            <div>
                                <button type="submit" className="w-full bg-brand-gold text-brand-blue font-bold py-3 px-6 rounded-md hover:opacity-90 transition-opacity">Submit</button>
                            </div>
                        </form>
                    </div>

                    {/* Contact Info */}
                    <div className="lg:col-span-2 space-y-8">
                         <div className="bg-white p-8 rounded-lg shadow-lg">
                            <h3 className="text-2xl font-serif font-bold text-brand-blue mb-4">Contact Information</h3>
                            <div className="space-y-4 text-gray-700">
                                <div className="flex items-start">
                                    <MapPin className="text-brand-gold h-5 w-5 mr-4 mt-1 flex-shrink-0" />
                                    <span>123 Prestwich Street, Green Point, Cape Town, 8005</span>
                                </div>
                                <div className="flex items-start">
                                    <Phone className="text-brand-gold h-5 w-5 mr-4 mt-1 flex-shrink-0" />
                                    <span>+27 21 123 4567</span>
                                </div>
                                <div className="flex items-start">
                                    <Mail className="text-brand-gold h-5 w-5 mr-4 mt-1 flex-shrink-0" />
                                    <span>info@ryansproperty.co.za</span>
                                </div>
                                <div className="flex items-start">
                                    <Clock className="text-brand-gold h-5 w-5 mr-4 mt-1 flex-shrink-0" />
                                    <span>Mon - Fri: 9:00 AM - 5:00 PM</span>
                                </div>
                            </div>
                        </div>
                         <div className="bg-white p-8 rounded-lg shadow-lg">
                            <h3 className="text-2xl font-serif font-bold text-brand-blue mb-4">Office Location</h3>
                             <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center mt-4">
                                <p className="text-gray-500">Google Map Placeholder</p>
                            </div>
                         </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;
