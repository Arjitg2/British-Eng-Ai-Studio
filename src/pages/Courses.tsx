import React from 'react';
import { 
  ArrowRight, CheckCircle2, Languages, UserCheck, Briefcase, 
  MessageSquare, Rocket, Users, Monitor, BookText, Mic2 
} from 'lucide-react';

export default function Courses() {
  const serviceCategories = [
    {
      name: "Core Training Programs",
      color: "border-brand-blue text-brand-blue",
      items: [
        { icon: <Languages />, title: "Spoken English", desc: "Beginner to advanced English training with a heavy focus on speaking fluency through practical conversation practice and real-life usage." },
        { icon: <UserCheck />, title: "Personality Development", desc: "Complete transformation through body language improvement, grooming, behavior coaching, and confidence building." },
        { icon: <Briefcase />, title: "Personal Interview Training", desc: "Focused specifically on communication mastery for interviews. Practical mock sessions and answer structuring to ensure you speak confidently before HR." }
      ]
    },
    {
      name: "Skill Development Modules",
      color: "border-green-600 text-green-600",
      items: [
        { icon: <MessageSquare />, title: "Communication Skills", desc: "Real-life communication training focused on speaking clearly and confidently in social and professional circles." },
        { icon: <Rocket />, title: "Confidence Boosting", desc: "Fear removal exercises specifically targeting stage fear and hesitation during public interactions." },
        { icon: <Users />, title: "Group Discussion (GD)", desc: "Guided practice sessions to build opinions and learn how to speak in groups with confidence." },
        { icon: <Mic2 />, title: "Presentation Skills", desc: "Professional training on public speaking, presentation delivery, and achieving stage confidence for work or academics." }
      ]
    }
  ];

  return (
    <div className="w-full bg-gray-50 min-h-screen pb-20">
      <section className="bg-brand-blue text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=1920" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Our Services & Skills</h1>
          <p className="text-xl text-brand-gold max-w-xl mx-auto italic">More than just a coaching, it's your personal evolution.</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 pt-10">
        {serviceCategories.map((category, idx) => (
          <div key={idx}>
            <div className={`mb-12 border-l-8 pl-6 ${category.color}`}>
              <h2 className="text-3xl font-display font-bold uppercase tracking-tight">{category.name}</h2>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {category.items.map((item, iIdx) => (
                <div key={iIdx} className="bg-white p-8 rounded-[1.5rem] shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center group">
                  <div className="bg-gray-50 p-5 rounded-[1.5rem] text-brand-gold mb-6 group-hover:bg-brand-gold group-hover:text-white transition-colors duration-300">
                    {React.cloneElement(item.icon as React.ReactElement, { size: 40 })}
                  </div>
                  <h3 className="text-xl font-display font-bold text-brand-blue mb-4">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-6">{item.desc}</p>
                  <div className="mt-auto">
                    <a 
                      href="https://wa.me/919993055045"
                      className="text-brand-gold font-bold flex items-center gap-2 hover:gap-3 transition-all"
                    >
                      Enquire Now <ArrowRight size={18} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Trust Callout */}
      <section className="mt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-blue p-12 rounded-[1.5rem] text-center text-white relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl font-display font-bold mb-6">Ready to start your journey?</h2>
            <p className="text-xl text-brand-gold font-medium mb-10">Book your 1-on-1 counseling session with Shailesh Sir today.</p>
            <a href="tel:09993055045" className="px-10 py-5 bg-brand-gold text-brand-blue rounded-full font-bold text-xl hover:bg-white transition-colors inline-block">
              Call Us Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
