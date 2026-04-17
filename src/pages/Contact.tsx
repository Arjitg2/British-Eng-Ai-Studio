import React, { useState } from 'react';
import { MapPin, Phone, MessageCircle, Clock, Send, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Note: Since we only have frontend, we'll simulate a form submission
  // and redirect the user to WhatsApp practically for high conversion.
  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      
      const formData = new FormData(e.currentTarget);
      const name = formData.get('name');
      const phone = formData.get('phone');
      const course = formData.get('course');
      
      const text = `Hi, I am ${name}. My number is ${phone}. I am interested in the ${course} course.`;
      const waUrl = `https://wa.me/919993055045?text=${encodeURIComponent(text)}`;
      window.open(waUrl, '_blank');
      
    }, 800);
  };

  return (
    <div className="w-full bg-gray-50 min-h-screen">
      <section className="bg-brand-blue text-white py-20 mb-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Contact Us</h1>
          <p className="text-xl text-brand-gold max-w-xl mx-auto">We are here to help you get started.</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid lg:grid-cols-2 gap-12">
          
          {/* Contact Info */}
          <div>
            <h2 className="text-3xl font-display font-bold text-brand-blue mb-8">Get in Touch</h2>
            
            <div className="space-y-8">
              <div className="bg-white p-6 rounded-[1.5rem] shadow-sm border border-gray-100 flex items-start gap-4">
                <div className="bg-brand-blue/5 p-3 rounded-full">
                  <MapPin className="text-brand-gold" size={28} />
                </div>
                <div>
                  <h3 className="font-bold text-xl text-brand-blue mb-2">Visit Our Institute</h3>
                  <p className="text-gray-600">Infront of Canara Bank, Kolar Main Road<br/>Bhopal, Madhya Pradesh</p>
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-[1.5rem] shadow-sm border border-gray-100 flex items-start gap-4">
                <div className="bg-brand-blue/5 p-3 rounded-full">
                   <Phone className="text-brand-gold" size={28} />
                </div>
                <div>
                  <h3 className="font-bold text-xl text-brand-blue mb-2">Call or WhatsApp</h3>
                  <p className="text-gray-600 mb-2">We are available during working hours.</p>
                  <div className="flex gap-4">
                    <a href="tel:09993055045" className="font-bold text-brand-blue hover:text-brand-gold transition text-lg">099930 55045</a>
                  </div>
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-[1.5rem] shadow-sm border border-gray-100 flex items-start gap-4">
                <div className="bg-brand-blue/5 p-3 rounded-full">
                  <Clock className="text-brand-gold" size={28} />
                </div>
                <div>
                  <h3 className="font-bold text-xl text-brand-blue mb-2">Working Hours</h3>
                  <p className="text-gray-600">Monday - Saturday: 8:00 AM – 8:00 PM<br/>Sunday: Closed</p>
                </div>
              </div>
            </div>
            
            <div className="mt-12">
               <a 
                href="https://wa.me/919993055045"
                className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-lg px-8 py-4 rounded-xl transition shadow-lg flex items-center justify-center gap-2"
              >
                <MessageCircle size={24} />
                Chat with us on WhatsApp
              </a>
            </div>
          </div>
          
          {/* Form */}
          <div className="bg-white p-8 md:p-10 rounded-[1.5rem] shadow-xl border border-gray-100">
            <h2 className="text-2xl font-display font-bold text-brand-blue mb-6">Book a Free Demo Class</h2>
            
            {submitted ? (
              <div className="bg-green-50 border border-green-200 text-green-700 p-6 rounded-xl text-center">
                <CheckCircle2 className="mx-auto mb-4" size={48} />
                <h3 className="text-xl font-bold mb-2">Request Sent!</h3>
                <p>We are opening WhatsApp so you can send us your details directly.</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-sm underline text-green-800"
                >
                   Submit another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    required 
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-gold focus:border-brand-gold outline-none transition"
                    placeholder="Enter your name"
                  />
                </div>
                
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    name="phone" 
                    required 
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-gold focus:border-brand-gold outline-none transition"
                    placeholder="10-digit mobile number"
                  />
                </div>
                
                <div>
                  <label htmlFor="course" className="block text-sm font-semibold text-gray-700 mb-2">Interested In</label>
                  <select 
                    id="course" 
                    name="course" 
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-gold focus:border-brand-gold outline-none transition bg-white"
                  >
                    <option value="Spoken English">Spoken English Foundation</option>
                    <option value="Personality Development">Advanced Communication & Personality</option>
                    <option value="Interview Prep">Interview Mastery</option>
                    <option value="Not Sure">Not sure, need counseling</option>
                  </select>
                </div>
                
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-brand-blue hover:bg-brand-blue-light disabled:bg-gray-400 text-white font-bold text-lg px-8 py-4 rounded-xl transition shadow-md flex items-center justify-center gap-2 mt-4"
                >
                  {isSubmitting ? 'Processing...' : (
                    <>
                      Book My Demo <Send size={20} />
                    </>
                  )}
                </button>
                <p className="text-center text-xs text-gray-500 mt-4">We respect your privacy. No spam.</p>
              </form>
            )}
          </div>
          
        </div>
      </div>
    </div>
  );
}
