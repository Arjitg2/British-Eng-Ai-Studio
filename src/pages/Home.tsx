import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Phone, MessageCircle, Star, CheckCircle2, MapPin, XCircle, ArrowRight, 
  Languages, UserCheck, Briefcase, MessageSquare, Rocket, Users, 
  Monitor, BookText, Mic2, Send, X, Trophy, Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const BookingPopup = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hasShown, setHasShown] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 1000 && !hasShown) {
        setIsVisible(true);
        setHasShown(true);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [hasShown]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const text = `Hi! My name is ${formData.get('name')}. I want to join BEI. I struggle with: ${formData.get('fear')}. My work: ${formData.get('occupation')}. Contact me: ${formData.get('phone')}`;
    window.open(`https://wa.me/919993055045?text=${encodeURIComponent(text)}`, '_blank');
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div 
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 100 }}
          className="fixed bottom-6 left-6 z-[60] w-[90%] max-w-[400px]"
        >
          <div className="bg-white rounded-[1.5rem] shadow-2xl border-4 border-brand-gold overflow-hidden">
            <div className="bg-brand-blue p-4 flex justify-between items-center text-white">
              <h3 className="font-display font-bold">Book Free Demo Class</h3>
              <button onClick={() => setIsVisible(false)} className="hover:text-brand-gold transition"><X size={24}/></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <input name="name" required placeholder="Your Name" className="w-full px-4 py-2 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-brand-gold" />
              <input name="phone" required placeholder="Mobile Number" className="w-full px-4 py-2 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-brand-gold" />
              <input name="occupation" required placeholder="Occupation (Student/Job)" className="w-full px-4 py-2 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-brand-gold" />
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Fear to overcome:</label>
                <select name="fear" className="w-full px-4 py-2 rounded-xl border border-gray-200 bg-white">
                  <option>Stage Fear</option>
                  <option>Hesitation</option>
                  <option>Grammar</option>
                  <option>Confidence</option>
                  <option>Interview Anxiety</option>
                  <option>Public Speaking</option>
                </select>
              </div>
              <button type="submit" className="w-full bg-brand-gold text-brand-blue font-bold py-3 rounded-xl hover:bg-brand-gold-light transition flex items-center justify-center gap-2">
                Join Confidence Journey <Send size={18} />
              </button>
            </form>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default function Home() {
  return (
    <div className="w-full">
      <BookingPopup />
      {/* 1. HERO SECTION */}
      <section className="relative bg-brand-blue text-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img 
            src="https://lh3.googleusercontent.com/gps-cs-s/APNQkAFLFPUiLDOUP6A1g11PlqsRSpAVt2YPE3yEnhwVwQUYi7xhRicak5n7spL37Lf8ZPysOtnwVqi7ecSQKIkjIT0Zd5gdGnRKJhLSLQIkxc-2lAokQHTsbN1yox1JDx3EMVnQkHLS4A=w1080" 
            alt="British English Institute Bhopal Classroom" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 flex flex-col md:flex-row items-center">
          <div className="md:w-3/5 space-y-8">
            <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full border border-white/20">
              <div className="flex text-brand-gold">
                {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
              </div>
              <span className="text-sm font-semibold tracking-wide">4.8 Rating • 300+ Reviews</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight">
              Speak English Confidently in Just 90 Days — <span className="text-brand-gold">Even If You're Starting from Zero</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-200 max-w-2xl leading-relaxed">
              Join Bhopal's Most Trusted Spoken English & Personality Development Institute with 300+ Happy Students. Located in Kolar Road.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a 
                href="tel:09993055045"
                className="bg-brand-gold hover:bg-brand-gold-light text-brand-blue font-bold text-lg px-8 py-4 rounded-full transition text-center shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                <Phone size={20} />
                Call Now
              </a>
              <a 
                href="https://wa.me/919993055045"
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white font-bold text-lg px-8 py-4 rounded-full transition text-center flex items-center justify-center gap-2"
              >
                <MessageCircle size={20} />
                WhatsApp Enquiry
              </a>
            </div>
            <p className="text-sm text-gray-300 font-medium">⚡ Limited seats available in the current batch. Try 1 FREE class!</p>
          </div>
          
          <div className="md:w-2/5 mt-12 md:mt-0 lg:pl-12">
            <div className="bg-white p-2 rounded-[1.5rem] shadow-2xl transform md:rotate-2">
              <img 
                src="https://res.cloudinary.com/dxvsqh2jw/image/upload/f_auto,q_auto/Gemini_Generated_Image_z8godjz8godjz8go_qzzpqq" 
                alt="British English Institute" 
                className="rounded-[1.5rem] w-full h-auto object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. PROBLEM SECTION */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16 px-4">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-blue mb-6">Do you feel this?</h2>
            <p className="text-lg text-gray-600">Many talented people struggle to grow in their careers just because of one small barrier.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto px-4">
            <div className="bg-white p-8 rounded-[1.5rem] shadow-sm border border-gray-100 flex flex-col gap-4">
              <div className="flex items-start gap-4">
                <XCircle className="text-red-500 shrink-0 mt-1" size={24} />
                <p className="text-lg font-medium text-gray-800">Stage pe bolne se darr lagta hai (Stage fear)</p>
              </div>
              <div className="flex items-start gap-4">
                <XCircle className="text-red-500 shrink-0 mt-1" size={24} />
                <p className="text-lg font-medium text-gray-800">English samajh aati hai but bol nahi paate</p>
              </div>
              <div className="flex items-start gap-4">
                <XCircle className="text-red-500 shrink-0 mt-1" size={24} />
                <p className="text-lg font-medium text-gray-800">Interviews mein confidence down ho jata hai</p>
              </div>
              <div className="flex items-start gap-4">
                <XCircle className="text-red-500 shrink-0 mt-1" size={24} />
                <p className="text-lg font-medium text-gray-800">Log judge karenge ye fear rehta hai</p>
              </div>
            </div>
            
            <div className="bg-brand-blue text-white p-8 rounded-[1.5rem] shadow-lg flex items-center justify-center text-center">
              <div>
                <h3 className="text-2xl font-display font-bold mb-4 text-brand-gold">You are not alone.</h3>
                <p className="text-xl">And this is exactly what we solve at British English Institute.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SOLUTION SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
              <div className="relative">
                <img 
                  src="https://lh3.googleusercontent.com/p/AF1QipOrMzAKzMgW5jP2XJt69bQmTrEOcL_rBxlTZWRD=w1080" 
                  alt="British English Institute Bhopal Classroom View" 
                  className="rounded-[1.5rem] shadow-xl w-full"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -bottom-8 -right-8 bg-brand-gold text-brand-blue p-6 rounded-[1.5rem] shadow-xl hidden md:block">
                  <p className="font-display font-bold text-4xl mb-1">90<span className="text-2xl"> Days</span></p>
                  <p className="font-semibold text-sm uppercase tracking-wider">To Confidence</p>
                </div>
              </div>
            </div>
            
            <div className="md:w-1/2 space-y-8">
              <div className="inline-flex items-center gap-2 bg-brand-gold/10 text-brand-blue px-4 py-1.5 rounded-full border border-brand-gold/20">
                <Sparkles size={16} className="text-brand-gold" />
                <span className="text-sm font-bold uppercase tracking-wider">Top Rated in Bhopal</span>
              </div>

              <h2 className="text-4xl md:text-5xl font-display font-bold text-brand-blue leading-tight">Welcome to British English Institute</h2>
              
              <div className="space-y-4">
                <h3 className="text-2xl font-display font-semibold text-gray-800">We don't just teach English — we transform your personality.</h3>
                <div className="h-1.5 w-32 bg-brand-gold rounded-full"></div>
              </div>
              
              <div className="grid sm:grid-cols-2 gap-6 pt-4">
                {[
                  { title: "Combined Training", desc: "English + PD together", icon: <Trophy size={18} /> },
                  { title: "Practical Focus", desc: "Activity based modules", icon: <Rocket size={18} /> },
                  { title: "Real Conversations", desc: "No more boring theory", icon: <MessageSquare size={18} /> },
                  { title: "Confidence Work", desc: "Fear removal sessions", icon: <Star size={18} /> }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="bg-brand-gold/10 p-2 rounded-lg text-brand-gold shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-brand-blue leading-tight">{item.title}</h4>
                      <p className="text-sm text-gray-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-8 border-t border-gray-100 flex flex-col sm:flex-row items-center gap-6">
                <button 
                  onClick={() => window.location.href="tel:09993055045"}
                  className="w-full sm:w-auto bg-brand-blue text-white hover:bg-brand-blue-light font-bold px-10 py-4 rounded-full transition-all shadow-lg hover:shadow-brand-blue/20 flex items-center justify-center gap-2"
                >
                  Book a Free Demo <ArrowRight size={20} />
                </button>
                <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                      <img src={`https://picsum.photos/seed/student${i}/100/100`} alt="student" className="w-full h-full object-cover" />
                    </div>
                  ))}
                  <div className="pl-5 text-sm">
                    <p className="font-bold text-brand-blue">300+ Students</p>
                    <p className="text-gray-500 italic">Transformed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-brand-blue rounded-[1.5rem] p-12 md:p-20 text-white shadow-2xl shadow-brand-blue/20">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-display font-bold text-brand-gold mb-4 uppercase tracking-wider">Benefits of Enrolling</h2>
              <p className="text-lg text-gray-300">Start your transformation with the right guidance.</p>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { title: "Supportive Faculty", desc: "Shailesh Sir and his team understand your initial hesitation deeply.", icon: <UserCheck size={32} /> },
                { title: "Practical Learning", desc: "No more boring theory. We focus heavily on real-life speaking practice.", icon: <Languages size={32} /> },
                { title: "Communication Mastery", desc: "Learn to articulate your thoughts clearly in any social or professional setting.", icon: <MessageSquare size={32} /> },
                { title: "Fear Removal", desc: "Specifically designed modules to remove stage fear and public speaking anxiety.", icon: <Rocket size={32} /> },
                { title: "Confidence Boost", desc: "Watch your confidence skyrocket with our unique personality transformation methods.", icon: <Sparkles size={32} /> },
                { title: "Career Ready", desc: "Be prepared for interviews, GDs, and professional presentations.", icon: <Briefcase size={32} /> }
              ].map((feature, idx) => (
                <div key={idx} className="bg-white/5 border border-white/10 p-8 rounded-[1.5rem] hover:bg-white/10 transition group">
                  <div className="text-brand-gold mb-6 group-hover:scale-110 transition-transform inline-block p-3 bg-white/5 rounded-2xl">{feature.icon}</div>
                  <h3 className="text-xl font-display font-bold mb-3">{feature.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* NEW SERVICES SECTION */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-brand-blue mb-6">Services Offered</h2>
            <p className="text-lg text-gray-600">Complete communication and personality solutions.</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-10">
            {/* Core training Card */}
            <div className="bg-white rounded-[1.5rem] p-10 shadow-2xl shadow-gray-300/50 border border-gray-100 flex flex-col relative overflow-hidden group hover:shadow-brand-blue/10 transition-all duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/5 rounded-bl-[5rem] -mr-10 -mt-10 group-hover:scale-110 transition-transform"></div>
              
              <div className="flex items-center gap-4 mb-10 relative">
                <div className="bg-brand-blue p-4 rounded-2xl text-white shadow-lg shadow-brand-blue/20">
                  <Trophy size={32} />
                </div>
                <div>
                  <h3 className="text-3xl font-display font-bold text-brand-blue">Core Training</h3>
                  <p className="text-brand-gold font-bold text-sm tracking-widest uppercase">The Foundation</p>
                </div>
              </div>

              <div className="space-y-6 flex-grow relative">
                {[
                  { icon: <Languages />, title: "Spoken English", desc: "End-to-end fluency focus with daily practical drills." },
                  { icon: <UserCheck />, title: "Personality Development", desc: "Behavior, grooming, and mindset transformation." },
                  { icon: <Briefcase />, title: "Personal Interview Prep", desc: "Mock interviews & confidence in communication focus." },
                  { icon: <Mic2 />, title: "Fluency & Pronunciation", desc: "Correcting accents and building smooth speech patterns." }
                ].map((s, i) => (
                  <div key={i} className="flex gap-5 group items-center">
                    <div className="shrink-0 text-brand-gold group-hover:scale-125 transition-transform duration-300">{s.icon}</div>
                    <div>
                      <h4 className="font-bold text-lg text-brand-blue mb-0.5">{s.title}</h4>
                      <p className="text-sm text-gray-500">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Skill Development Card */}
            <div className="bg-white rounded-[1.5rem] p-10 shadow-2xl shadow-gray-300/50 border border-gray-100 flex flex-col relative overflow-hidden group hover:shadow-green-600/10 transition-all duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-green-50 rounded-bl-[5rem] -mr-10 -mt-10 group-hover:scale-110 transition-transform"></div>

              <div className="flex items-center gap-4 mb-10 relative">
                <div className="bg-green-600 p-4 rounded-2xl text-white shadow-lg shadow-green-600/20">
                  <Rocket size={32} />
                </div>
                <div>
                  <h3 className="text-3xl font-display font-bold text-green-700">Skill Development</h3>
                  <p className="text-green-500 font-bold text-sm tracking-widest uppercase">Expert Modules</p>
                </div>
              </div>

              <div className="space-y-6 flex-grow relative">
                {[
                  { icon: <MessageSquare />, title: "Communication Mastery", desc: "Speak confidently in any social or work circle." },
                  { icon: <Sparkles />, title: "Fear Removal", desc: "Stage fear & public speaking anxiety elimination." },
                  { icon: <Users />, title: "Group Discussion", desc: "Practice sessions focused on group interaction." },
                  { icon: <Monitor />, title: "Presentation Skills", desc: "Structuring and delivering impactful presentations." }
                ].map((s, i) => (
                  <div key={i} className="flex gap-5 group items-center">
                    <div className="shrink-0 text-brand-gold group-hover:scale-125 transition-transform duration-300">{s.icon}</div>
                    <div>
                      <h4 className="font-bold text-lg text-brand-blue mb-0.5">{s.title}</h4>
                      <p className="text-sm text-gray-500">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY SECTION */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-blue mb-4">Our Gallery</h2>
            <p className="text-lg text-gray-600">Glimpses of sessions and student achievements at BEI.</p>
          </div>
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {[
              "https://res.cloudinary.com/dxvsqh2jw/image/upload/v1776425393/APNQkAEAx4gWzIH5EhWy_kPRtxcHhrHf0_LGe6AhEPHgauVzyIb75ncXeGM5D0nl2rRRGDN16NlitIf7iH2r6pTgJlO064rkzkx0WLdwQts85O3uchXTlC2HSuY_FCGL9u56eZBFMSBFkw_s1360-w1360-h1020-rw_tba4zb.webp",
              "https://res.cloudinary.com/dxvsqh2jw/image/upload/v1776425445/APNQkAGaxTp5wR2KXbW1koHNGGsrEdv1kxcTdlX30cEendfP4RoR7EerCgA5d1KQDibdjQGBvky91cudUOHTBAyNw1u-DhuXymNki07qcmUJH-FOoshTDkgHOwQ0XuiScoiblIR5fknf_s1360-w1360-h1020-rw_il3sjy.webp",
              "https://res.cloudinary.com/dxvsqh2jw/image/upload/v1776425461/APNQkAFyBgLVjs-ZK3-RWAJvYuRbPbaV8raNs6Vp45t8X8oe60iANJywcYUB4VAylXVA-jSDwsAc0jDMTGdq61ybESzJRrt5RqQaCP2OunZT6z_k2Vz8U8j6o7Wy45vxhiRzU5-ngqmM_Q_s1360-w1360-h1020-rw_piptbq.webp",
              "https://res.cloudinary.com/dxvsqh2jw/image/upload/v1776425500/AF1QipPJlhyC8nEhaKm9KYfxj-dThpfZOXnQoZ_ND21W_s1360-w1360-h1020-rw_icxyve.webp",
              "https://res.cloudinary.com/dxvsqh2jw/image/upload/v1776425556/APNQkAE6NE70B4taee8G8ZtthhGcJD3azJNRa2rDWZPu6V80A3yOLeA-IhEVNCGHfhEiqb2CkwIvkmFph8YrhcYJ2K5xzEEKC72nwKtm3_stk1AeYELKtrgu6cfeyJQgALY82xD8f_4_s1360-w1360-h1020-rw_dyldrc.webp",
              "https://res.cloudinary.com/dxvsqh2jw/image/upload/v1776425617/APNQkAEkaS8Gh2JqtyXV3AO9ry7Y0yQkaLv8JE3ltWBa3TTErDDfqzOHwysXeBE9Rxc34RrmR_6xd-XIb7Yb-taKqrrsYZTePxSTbmNWJEyZ6-aIxz9HpkS2a3WO9ipkStFZqLGaUtA_s1360-w1360-h1020-rw_xiwync.webp",
              "https://res.cloudinary.com/dxvsqh2jw/image/upload/v1776425587/AF1QipMV4Q8Q680noQK2shT_m06jNsnKCVhKaB0Lsntf_s1360-w1360-h1020-rw_fidtqd.webp"
            ].map((img, i) => (
              <motion.div 
                key={i} 
                whileHover={{ scale: 1.02 }}
                className="break-inside-avoid rounded-[1.5rem] overflow-hidden shadow-sm"
              >
                <img src={img} alt={`Gallery ${i}`} className="w-full h-auto object-cover" referrerPolicy="no-referrer" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. REVIEWS / SOCIAL PROOF */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#1a2b4b] rounded-[1.5rem] p-12 md:p-20 text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            
            <div className="relative z-10">
              <div className="flex flex-col items-center mb-16">
                <div className="flex text-brand-gold mb-2">
                  {[...Array(5)].map((_, i) => <Star key={i} size={24} fill="currentColor" />)}
                </div>
                <h2 className="text-3xl md:text-5xl font-display font-bold text-white text-center mb-4">300+ Students Improved Confidence</h2>
                <p className="text-brand-gold font-bold px-4 py-1 bg-white/10 rounded-full border border-brand-gold/20">Google Rating 4.8 / 5.0</p>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  {
                    text: "I was scared to even go on stage, but after joining, my confidence improved a lot.",
                    name: "Tarun Yogi",
                    role: "Student"
                  },
                  {
                    text: "Best institute for communication skills and personality development.",
                    name: "Preeti Joshi",
                    role: "Working Professional"
                  },
                  {
                    text: "Practical communication training helped me boost my confidence.",
                    name: "Priyanka Baghel",
                    role: "Student"
                  },
                  {
                    text: "Supportive teachers and excellent learning experience. Highly recommended.",
                    name: "Anjali Malviya",
                    role: "Student"
                  }
                ].map((review, idx) => (
                  <div key={idx} className="bg-white/10 backdrop-blur-sm p-6 rounded-[1.5rem] border border-white/10 flex flex-col justify-between hover:bg-white/20 transition-all duration-300">
                    <div>
                      <div className="flex text-brand-gold mb-4">
                        {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                      </div>
                      <p className="text-gray-200 italic mb-6 leading-relaxed">"{review.text}"</p>
                    </div>
                    <div>
                      <p className="font-bold text-white">{review.name}</p>
                      <p className="text-xs text-brand-gold font-medium uppercase tracking-wide mt-1">{review.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. COURSES */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-blue mb-4">Our Core Programs</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">Focused, practical, and designed to give you results.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-50 rounded-[1.5rem] p-8 border border-gray-100 hover:shadow-xl transition-shadow relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-2 bg-brand-gold transform origin-left transition-transform group-hover:scale-x-100" />
              <div className="bg-white w-14 h-14 rounded-full flex items-center justify-center shadow-sm mb-6 text-brand-blue text-2xl">📘</div>
              <h3 className="text-2xl font-display font-bold text-brand-blue mb-4">Spoken English</h3>
              <ul className="space-y-3 mb-8 text-gray-600">
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-brand-gold" /> Beginner to Advanced</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-brand-gold" /> Applied Grammar</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-brand-gold" /> Speaking Practice</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-brand-gold" /> Vocabulary Building</li>
              </ul>
            </div>
            
            <div className="bg-brand-blue text-white rounded-[1.5rem] p-8 shadow-xl relative overflow-hidden transform md:-translate-y-4">
              <div className="absolute top-0 right-0 bg-brand-gold text-brand-blue text-xs font-bold px-3 py-1 rounded-bl-lg">POPULAR</div>
              <div className="bg-white/10 w-14 h-14 rounded-full flex items-center justify-center mb-6 text-brand-gold text-2xl">🎤</div>
              <h3 className="text-2xl font-display font-bold text-white mb-4">Personality Development</h3>
              <ul className="space-y-3 mb-8 text-gray-300">
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-brand-gold" /> Confidence Building</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-brand-gold" /> Public Speaking & Stage</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-brand-gold" /> Body Language</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-brand-gold" /> Presentation Skills</li>
              </ul>
            </div>
            
            <div className="bg-gray-50 rounded-[1.5rem] p-8 border border-gray-100 hover:shadow-xl transition-shadow relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-2 bg-brand-gold transform origin-left transition-transform group-hover:scale-x-100" />
              <div className="bg-white w-14 h-14 rounded-full flex items-center justify-center shadow-sm mb-6 text-brand-blue text-2xl">💼</div>
              <h3 className="text-2xl font-display font-bold text-brand-blue mb-4">Interview Prep</h3>
              <ul className="space-y-3 mb-8 text-gray-600">
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-brand-gold" /> Core HR Questions</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-brand-gold" /> Professional Communication</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-brand-gold" /> Mock Interviews</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-brand-gold" /> Confidence in Answers</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 7. TRANSFORMATION */}
      <section className="py-20 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-brand-blue rounded-[1.5rem] p-8 md:p-20 text-white shadow-2xl shadow-brand-blue/20">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-brand-gold mb-4 uppercase tracking-wider break-words leading-tight">The Transformation</h2>
              <p className="text-lg text-gray-300">Where you are vs Where you will be</p>
            </div>
            
            <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
              {/* Before */}
              <div className="bg-white/5 border border-white/10 rounded-[1.5rem] p-8 w-full md:w-96">
                <h3 className="text-2xl font-display font-bold mb-6 text-center text-gray-400">Before Joining</h3>
                <ul className="space-y-4">
                  <li className="flex items-center gap-3 text-lg"><XCircle className="text-red-400" /> Fear of speaking</li>
                  <li className="flex items-center gap-3 text-lg"><XCircle className="text-red-400" /> Broken English</li>
                  <li className="flex items-center gap-3 text-lg"><XCircle className="text-red-400" /> Low confidence</li>
                  <li className="flex items-center gap-3 text-lg"><XCircle className="text-red-400" /> Hesitation in groups</li>
                </ul>
              </div>
              
              <div className="hidden md:flex items-center justify-center p-4 bg-brand-gold rounded-full text-brand-blue shadow-lg shadow-brand-gold/20">
                <ArrowRight size={32} />
              </div>
              
              {/* After */}
              <div className="bg-white/10 border-4 border-brand-gold rounded-[1.5rem] p-8 w-full md:w-96 shadow-2xl shadow-brand-gold/10 transform md:scale-110">
                <h3 className="text-2xl font-display font-bold mb-6 text-center text-brand-gold">After 90 Days</h3>
                <ul className="space-y-4">
                  <li className="flex items-center gap-3 text-lg font-bold"><CheckCircle2 className="text-green-400" /> Confident communication</li>
                  <li className="flex items-center gap-3 text-lg font-bold"><CheckCircle2 className="text-green-400" /> Fluent conversation</li>
                  <li className="flex items-center gap-3 text-lg font-bold"><CheckCircle2 className="text-green-400" /> Strong personality</li>
                  <li className="flex items-center gap-3 text-lg font-bold"><CheckCircle2 className="text-green-400" /> Interview ready</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. OWNER SECTION & LOCATION */}
      <section className="py-20 bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-blue mb-6">Meet Your Mentor</h2>
              <div className="bg-white p-8 rounded-[1.5rem] shadow-xl flex flex-col md:flex-row gap-8 items-center md:items-start mb-12 border-2 border-brand-gold/10">
                <div className="shrink-0 w-32 h-32 md:w-48 md:h-48 rounded-[1.5rem] overflow-hidden border-4 border-brand-gold shadow-lg rotate-3">
                  <img src="https://res.cloudinary.com/dxvsqh2jw/image/upload/v1776424171/Gemini_Generated_Image_z8godjz8godjz8go_qzzpqq.png" alt="Shailesh Agrawal Sir" className="w-full h-full object-cover object-top scale-110" />
                </div>
                <div>
                  <h3 className="text-2xl font-display font-bold text-brand-blue mb-1">Shailesh Agrawal Sir</h3>
                  <p className="text-brand-gold font-bold uppercase text-xs tracking-widest mb-4">Founder & Lead Personal Transformation Coach</p>
                  <p className="text-lg text-gray-600 italic leading-relaxed">"My goal is simple: To eliminate the fear of speaking English from your mind and replace it with unshakable confidence."</p>
                </div>
              </div>

              <h2 className="text-3xl font-display font-bold text-brand-blue mb-6">Visit Us</h2>
              <div className="space-y-6 bg-white p-8 rounded-[1.5rem] shadow-sm border border-gray-100">
                <div className="flex items-start gap-4">
                  <MapPin className="text-brand-gold shrink-0 mt-1" size={24} />
                  <div>
                    <h4 className="font-bold text-lg text-brand-blue">Address</h4>
                    <p className="text-gray-600">Infront of Canara Bank, Kolar Main Road, Bhopal</p>
                    <p className="text-sm text-gray-500 mt-1">Easy to reach from all Kolar areas</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="text-brand-gold shrink-0 mt-1" size={24} />
                  <div>
                    <h4 className="font-bold text-lg text-brand-blue">Phone</h4>
                    <a href="tel:09993055045" className="text-gray-600 hover:text-brand-blue font-medium">099930 55045</a>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="h-[500px] rounded-[1.5rem] overflow-hidden shadow-2xl shadow-gray-300/50 border border-gray-200 relative">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3667.491244498305!2d77.41524177519198!3d23.17835597906537!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397c42667aaaaaab%3A0x89f1e6afa72fe95b!2sBritish%20English%20Institute%20!%20Spoken%20English%20and%20personality%20development%20!%20Kolar%20road%20Bhopal!5e0!3m2!1sen!2sin!4v1709140000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="British English Institute Kolar Road Bhopal"
                className="w-full h-full"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FINAL CTA */}
      <section className="py-24 bg-white text-center relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-brand-blue rounded-[1.5rem] p-12 md:p-20 text-white shadow-2xl shadow-brand-blue/20 relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
            <div className="relative z-10 max-w-4xl mx-auto">
              <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">Don't wait. Start your confidence journey today.</h2>
              <p className="text-2xl text-brand-gold font-medium mb-12 italic">Try 1 FREE demo class before joining!</p>
              
              <div className="flex flex-col sm:flex-row justify-center gap-6">
                <a 
                  href="tel:09993055045"
                  className="bg-brand-gold hover:bg-white text-brand-blue font-bold text-2xl px-12 py-6 rounded-full transition shadow-xl hover:-translate-y-1 flex items-center justify-center gap-3"
                >
                  <Phone size={28} />
                  Book FREE Demo
                </a>
                <a 
                  href="https://wa.me/919993055045"
                  className="bg-white/10 hover:bg-white text-white hover:text-green-600 font-bold text-2xl px-12 py-6 rounded-full transition border-2 border-white/20 hover:border-white shadow-xl hover:-translate-y-1 flex items-center justify-center gap-3"
                >
                  <MessageCircle size={28} />
                  WhatsApp Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* 10. CONTACT FORM SECTION */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[1.5rem] shadow-xl border border-gray-100 overflow-hidden flex flex-col md:flex-row">
            <div className="md:w-1/3 bg-brand-blue p-10 text-white flex flex-col justify-center">
              <h3 className="text-2xl font-display font-bold mb-4">Have Questions?</h3>
              <p className="text-gray-300 mb-8">Fill out the form and our team will get back to you shortly.</p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Phone size={18} className="text-brand-gold" />
                  <span className="text-sm">099930 55045</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin size={18} className="text-brand-gold" />
                  <span className="text-sm text-gray-300">Kolar Road, Bhopal</span>
                </div>
              </div>
            </div>
            <div className="md:w-2/3 p-10">
              <form className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 uppercase">Full Name</label>
                  <input type="text" placeholder="Your Name" className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-brand-gold" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 uppercase">Phone Number</label>
                  <input type="tel" placeholder="Mobile Number" className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-brand-gold" />
                </div>
                <div className="sm:col-span-2 space-y-2">
                  <label className="text-sm font-bold text-gray-700 uppercase">What are you looking for?</label>
                  <textarea rows={4} placeholder="Tell us about your goals..." className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-brand-gold resize-none"></textarea>
                </div>
                <div className="sm:col-span-2">
                  <button type="submit" className="w-full bg-brand-gold text-brand-blue font-bold text-lg py-4 rounded-xl hover:bg-brand-gold-light transition shadow-lg shadow-brand-gold/20 flex items-center justify-center gap-2">
                    Send Message <Send size={20} />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
