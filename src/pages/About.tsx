import React from 'react';
import { CheckCircle2, Star, Target, Shield, Users } from 'lucide-react';

export default function About() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="bg-brand-blue text-white py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">About Our Institute</h1>
          <p className="text-xl text-brand-gold max-w-2xl mx-auto">Transforming Hesitation into Confidence</p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="md:w-1/2">
              <h2 className="text-3xl font-display font-bold text-brand-blue mb-6">Our Story</h2>
              <p className="text-gray-600 mb-4 text-lg leading-relaxed">
                Founded with a vision to empower students and professionals in Bhopal, British English Institute has grown into Kolar Road's most trusted destination for spoken English and personality development.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                We observed that many talented individuals from Hindi-medium backgrounds or those lacking a confident communicative environment were missing out on lifetime opportunities. We decided to bridge this gap.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3"><CheckCircle2 className="text-brand-gold" /> 300+ Successful Students</li>
                <li className="flex items-center gap-3"><CheckCircle2 className="text-brand-gold" /> Top Rated on Google (4.8 Stars)</li>
                <li className="flex items-center gap-3"><CheckCircle2 className="text-brand-gold" /> Job Interview Success Rate</li>
              </ul>
            </div>
            <div className="md:w-1/2">
              <img 
                src="https://res.cloudinary.com/dxvsqh2jw/image/upload/v1776430400/wmremove-transformed_x3e2cj.png" 
                alt="Institute history" 
                className="rounded-[1.5rem] shadow-xl w-full"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-display font-bold text-brand-blue mb-4">Our Core Values</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">What drives us every single day to deliver the best training.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-[1.5rem] shadow-sm hover:shadow-md border border-gray-100 text-center">
              <div className="w-16 h-16 bg-brand-blue/5 rounded-full flex items-center justify-center mx-auto mb-6">
                <Target className="text-brand-gold" size={32} />
              </div>
              <h3 className="text-xl font-bold text-brand-blue mb-3">Practical Approach</h3>
              <p className="text-gray-600">We believe in learning by doing. 80% practical speaking, 20% theory.</p>
            </div>
            <div className="bg-white p-8 rounded-[1.5rem] shadow-sm hover:shadow-md border border-gray-100 text-center">
              <div className="w-16 h-16 bg-brand-blue/5 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="text-brand-gold" size={32} />
              </div>
              <h3 className="text-xl font-bold text-brand-blue mb-3">Student First</h3>
              <p className="text-gray-600">Every student gets personal attention and a tailored learning path.</p>
            </div>
            <div className="bg-white p-8 rounded-[1.5rem] shadow-sm hover:shadow-md border border-gray-100 text-center">
              <div className="w-16 h-16 bg-brand-blue/5 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="text-brand-gold" size={32} />
              </div>
              <h3 className="text-xl font-bold text-brand-blue mb-3">Safe Environment</h3>
              <p className="text-gray-600">A non-judgmental space where making mistakes is the first step to learning.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
