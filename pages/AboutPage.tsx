
import React from 'react';
import { teamMembers } from '../constants';
import { Award, Target, Eye, Home, Users } from 'lucide-react';

const AboutPage: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative bg-brand-blue text-white py-32">
        <div className="absolute inset-0">
          <img src="https://picsum.photos/seed/about-hero/1920/500" alt="Cape Town skyline" className="w-full h-full object-cover opacity-20" />
        </div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold">About Ryan's Auction & Private Property</h1>
          <p className="mt-4 text-lg max-w-3xl mx-auto">Your dedicated partner in navigating the Cape Town property market with integrity and expertise.</p>
        </div>
      </div>

      {/* Mission and Values Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-serif font-bold text-brand-blue mb-4">Our Mission & What Sets Us Apart</h2>
              <p className="text-gray-600 mb-6">
                Our mission is to provide an unparalleled real estate experience built on transparency, deep local knowledge, and a client-first approach. We are not just agents; we are advisors and partners dedicated to achieving your property goals.
              </p>
              <div className="space-y-4">
                <div className="flex items-start">
                  <Award className="text-brand-gold h-6 w-6 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-brand-dark">Cape Town Expertise</h3>
                    <p className="text-gray-600">With decades of combined experience, our team possesses an intimate understanding of Cape Town's diverse suburbs and market trends.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Target className="text-brand-gold h-6 w-6 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-brand-dark">Auction Specialization</h3>
                    <p className="text-gray-600">We are masters of the auction floor, creating competitive environments that unlock the true market value of your property.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Eye className="text-brand-gold h-6 w-6 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-brand-dark">Transparent & Professional Service</h3>
                    <p className="text-gray-600">We believe in clear communication and ethical practices, ensuring you are informed and confident every step of the way.</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <img src="https://picsum.photos/seed/about-img/600/500" alt="Professional handshake" className="rounded-lg shadow-xl w-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Company Highlights Section */}
      <section className="bg-brand-light py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-8">
              <Home className="mx-auto h-12 w-12 text-brand-gold mb-4" />
              <p className="text-4xl font-bold text-brand-blue">500+</p>
              <p className="text-gray-600">Properties Sold</p>
            </div>
            <div className="p-8">
              <Award className="mx-auto h-12 w-12 text-brand-gold mb-4" />
              <p className="text-4xl font-bold text-brand-blue">150+</p>
              <p className="text-gray-600">Successful Auctions</p>
            </div>
            <div className="p-8">
              <Users className="mx-auto h-12 w-12 text-brand-gold mb-4" />
              <p className="text-4xl font-bold text-brand-blue">98%</p>
              <p className="text-gray-600">Client Satisfaction Rate</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-blue text-center mb-12">Meet Our Expert Team</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map(member => (
              <div key={member.id} className="text-center">
                <img src={member.photoUrl} alt={member.name} className="w-48 h-48 rounded-full mx-auto mb-4 shadow-lg object-cover" />
                <h3 className="text-xl font-bold text-brand-dark">{member.name}</h3>
                <p className="text-brand-gold">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
