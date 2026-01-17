
import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Users, 
  Calendar, 
  Image as ImageIcon, 
  Phone, 
  Award, 
  FileText, 
  Briefcase,
  GraduationCap,
  Megaphone,
  Bell,
  Clock,
  PlayCircle,
  Mail,
  MapPin,
  ChevronRight,
  Send,
  UserCheck,
  Building2,
  CalendarCheck
} from 'lucide-react';
import { NAVIGATION, NOTICES, FACULTY, TOP_STUDENTS, GALLERY } from './constants';
import { SectionTitle } from './components/SectionTitle';
import { getSchoolAssistantResponse } from './services/geminiService';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<{ role: 'user' | 'ai', text: string }[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleChatSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = chatInput;
    setChatMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setChatInput('');
    setIsLoading(true);

    const aiResponse = await getSchoolAssistantResponse(userMsg);
    setChatMessages(prev => [...prev, { role: 'ai', text: aiResponse }]);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Bar */}
      <div className="bg-blue-900 text-white py-2 px-4 text-sm hidden md:block">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex gap-4">
            <span className="flex items-center gap-1"><Phone size={14}/> +1 234 567 890</span>
            <span className="flex items-center gap-1"><Mail size={14}/> info@eduvision.edu</span>
          </div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-blue-200">Online Admission</a>
            <a href="#" className="hover:text-blue-200">Pay Fees</a>
            <a href="#" className="hover:text-blue-200">Result Portal</a>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-white shadow-md">
        <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 text-white p-2 rounded-lg">
              <GraduationCap size={28} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-blue-900 leading-none">EDUVISION</h1>
              <p className="text-[10px] uppercase tracking-widest text-slate-500">Modern School Portal</p>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-8">
            {NAVIGATION.map((item) => (
              <div key={item.name} className="group relative">
                <a href={item.href} className="text-slate-700 font-medium hover:text-blue-600 transition-colors">
                  {item.name}
                </a>
                {item.sub && (
                  <div className="absolute top-full left-0 mt-2 w-48 bg-white shadow-xl rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all border border-slate-100 p-2">
                    {item.sub.map(s => (
                      <a key={s} href="#" className="block px-4 py-2 text-sm text-slate-600 hover:bg-blue-50 hover:text-blue-600 rounded">
                        {s}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <button className="bg-blue-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-700 transition-colors">
              Admission Open
            </button>
          </div>

          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="lg:hidden p-2">
            <div className="w-6 h-0.5 bg-slate-800 mb-1.5"></div>
            <div className="w-6 h-0.5 bg-slate-800 mb-1.5"></div>
            <div className="w-6 h-0.5 bg-slate-800"></div>
          </button>
        </nav>
      </header>

      {/* Notice Ticker */}
      <div className="bg-red-600 text-white overflow-hidden py-1.5">
        <div className="flex whitespace-nowrap animate-ticker">
          {NOTICES.map((n, i) => (
            <span key={i} className="mx-8 font-medium">
              🔔 {n.title} ({n.date})
            </span>
          ))}
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative h-[500px] md:h-[650px] overflow-hidden bg-slate-900">
        <img 
          src="https://picsum.photos/seed/schoolhero/1920/1080" 
          alt="School Building" 
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-transparent flex items-center">
          <div className="container mx-auto px-4 text-white">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 max-w-3xl leading-tight">
              Empowering Students for a <span className="text-blue-400">Brighter Tomorrow</span>
            </h2>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl">
              We provide a world-class environment for students to discover their potential through 
              innovative learning and character building.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-blue-700 transition-all shadow-lg">
                Explore Programs
              </button>
              <button className="bg-white/10 backdrop-blur border border-white/30 px-8 py-3 rounded-lg font-bold hover:bg-white/20 transition-all">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 -mt-16 relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: <Users/>, count: '1,200+', label: 'Students' },
          { icon: <Briefcase/>, count: '85+', label: 'Expert Faculty' },
          { icon: <Award/>, count: '45+', label: 'Awards Won' },
          { icon: <BookOpen/>, count: '20+', label: 'Special Courses' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-xl shadow-xl text-center border-t-4 border-blue-600 hover:transform hover:-translate-y-1 transition-all">
            <div className="text-blue-600 flex justify-center mb-3">{stat.icon}</div>
            <div className="text-2xl font-bold text-slate-800">{stat.count}</div>
            <div className="text-sm text-slate-500 font-medium uppercase">{stat.label}</div>
          </div>
        ))}
      </section>

      {/* Speech Section & About Us */}
      <section id="about" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionTitle title="Message from the Principal" centered={false} />
              <div className="relative mb-8">
                <img 
                  src={FACULTY[0].imageUrl} 
                  alt="Principal" 
                  className="w-48 h-48 rounded-2xl object-cover shadow-2xl float-left mr-6 mb-4 border-4 border-white"
                />
                <p className="text-slate-600 leading-relaxed text-lg italic">
                  "At EduVision, we believe that education is not just about academic excellence, but about 
                  nurturing curiosity, integrity, and a passion for lifelong learning. Our mission is to 
                  empower every student with the tools they need to navigate the complexities of the 21st century."
                </p>
              </div>
              <div className="clear-both">
                <h4 className="text-xl font-bold text-slate-800">{FACULTY[0].name}</h4>
                <p className="text-blue-600 font-medium">Principal, EduVision School</p>
                <button className="mt-6 text-blue-600 font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                  Read Full Speech <ChevronRight size={18} />
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-8">
                <img src="https://picsum.photos/seed/abt1/400/500" className="rounded-2xl shadow-lg w-full h-64 object-cover" />
                <img src="https://picsum.photos/seed/abt2/400/300" className="rounded-2xl shadow-lg w-full h-48 object-cover" />
              </div>
              <div className="space-y-4">
                <img src="https://picsum.photos/seed/abt3/400/300" className="rounded-2xl shadow-lg w-full h-48 object-cover" />
                <img src="https://picsum.photos/seed/abt4/400/500" className="rounded-2xl shadow-lg w-full h-64 object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Notice Board & Calendar */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-blue-600 p-4 text-white flex justify-between items-center">
                  <h3 className="text-xl font-bold flex items-center gap-2"><Megaphone size={20}/> Latest Notices</h3>
                  <button className="text-sm bg-blue-500/30 px-3 py-1 rounded hover:bg-blue-500/50 transition-all">View All</button>
                </div>
                <div className="divide-y divide-slate-100">
                  {NOTICES.map(notice => (
                    <div key={notice.id} className="p-4 hover:bg-slate-50 transition-colors flex gap-4 group cursor-pointer">
                      <div className="min-w-[60px] h-[60px] bg-slate-100 rounded-lg flex flex-col items-center justify-center text-slate-500 group-hover:bg-blue-100 group-hover:text-blue-600 transition-all">
                        <span className="text-xs font-bold uppercase">{new Date(notice.date).toLocaleString('default', { month: 'short' })}</span>
                        <span className="text-xl font-bold leading-none">{new Date(notice.date).getDate()}</span>
                      </div>
                      <div>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                          notice.category === 'Exam' ? 'bg-red-100 text-red-600' : 
                          notice.category === 'Holiday' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'
                        }`}>
                          {notice.category}
                        </span>
                        <h4 className="font-bold text-slate-800 mt-1 line-clamp-1">{notice.title}</h4>
                        <p className="text-xs text-slate-500 flex items-center gap-1 mt-1"><Clock size={12}/> Published on {notice.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
                  <CalendarCheck size={20} className="text-blue-600"/> Academic Calendar
                </h3>
                <div className="space-y-4">
                  {[
                    { label: 'Admission Starts', date: 'Jan 01, 2024' },
                    { label: 'Annual Sports', date: 'Feb 15, 2024' },
                    { label: 'Exam Session', date: 'May 20, 2024' },
                    { label: 'Summer Break', date: 'Jun 10, 2024' },
                  ].map((evt, i) => (
                    <div key={i} className="flex justify-between items-center text-sm border-b border-slate-100 pb-2">
                      <span className="text-slate-600">{evt.label}</span>
                      <span className="font-bold text-slate-800">{evt.date}</span>
                    </div>
                  ))}
                </div>
                <button className="w-full mt-6 py-2 bg-slate-100 text-slate-700 rounded-lg font-semibold hover:bg-slate-200 transition-all">
                  Download Calendar (PDF)
                </button>
              </div>

              <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-6 text-white shadow-lg">
                <h3 className="text-xl font-bold mb-2">Student Portal</h3>
                <p className="text-blue-100 text-sm mb-4">Check results, routines, and pay fees online through our integrated portal.</p>
                <div className="grid grid-cols-2 gap-2">
                  <button className="bg-white/10 hover:bg-white/20 py-2 rounded text-xs font-bold transition-all">Class Routine</button>
                  <button className="bg-white/10 hover:bg-white/20 py-2 rounded text-xs font-bold transition-all">Exam Result</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Special Corner & Faculty */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <SectionTitle title="Our Academic Stars" subtitle="Recognizing our dedicated faculty members and high-achieving students." />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {FACULTY.map((teacher) => (
              <div key={teacher.id} className="group overflow-hidden rounded-2xl bg-slate-50 border border-slate-100">
                <div className="relative h-64 overflow-hidden">
                  <img src={teacher.imageUrl} alt={teacher.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                    <p className="text-white text-sm">{teacher.bio}</p>
                  </div>
                </div>
                <div className="p-6 text-center">
                  <h4 className="text-xl font-bold text-slate-800">{teacher.name}</h4>
                  <p className="text-blue-600 text-sm font-medium uppercase tracking-wide">{teacher.designation}</p>
                  <p className="text-slate-500 text-sm mt-1">{teacher.department}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-blue-50 rounded-3xl p-8 lg:p-12">
            <h3 className="text-2xl font-bold text-slate-800 mb-8 flex items-center gap-2">
              <Award className="text-yellow-500"/> Wall of Fame: Top Students
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {TOP_STUDENTS.map((student, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl shadow-sm flex items-center gap-4 border border-blue-100">
                  <img src={student.imageUrl} className="w-16 h-16 rounded-full object-cover border-2 border-blue-500" />
                  <div>
                    <h5 className="font-bold text-slate-800">{student.name}</h5>
                    <p className="text-xs text-slate-500">Class {student.class} • {student.position}</p>
                    <p className="text-sm font-bold text-blue-600 mt-1">{student.achievement}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 bg-slate-900 text-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-3xl font-bold mb-4">Glimpses of EduVision</h2>
              <p className="text-slate-400 max-w-xl">Take a tour of our vibrant campus life through our curated collection of photos and videos.</p>
            </div>
            <div className="flex gap-4">
              <button className="px-6 py-2 bg-blue-600 rounded-full font-bold">Photos</button>
              <button className="px-6 py-2 bg-slate-800 rounded-full font-bold hover:bg-slate-700 transition-all">Videos</button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {GALLERY.map((item, i) => (
              <div key={item.id} className={`relative group overflow-hidden rounded-xl h-64 ${i === 0 ? 'lg:col-span-2' : ''}`}>
                <img src={item.url} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-blue-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button className="p-3 bg-white/20 backdrop-blur rounded-full text-white hover:bg-white/40">
                    <ImageIcon size={24} />
                  </button>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                  <h4 className="text-sm font-bold">{item.title}</h4>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button className="border-2 border-white/20 px-8 py-3 rounded-full font-bold hover:bg-white hover:text-slate-900 transition-all">
              Browse Entire Archive
            </button>
          </div>
        </div>
      </section>

      {/* Courses & Information */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <SectionTitle title="Our Curriculum & Resources" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: <BookOpen/>, title: 'National Curriculum', desc: 'Following the standard national education framework with integrated modern pedagogies.' },
              { icon: <PlayCircle/>, title: 'Digital Classrooms', desc: 'Equipped with smart boards and interactive tools to enhance learning engagement.' },
              { icon: <Users/>, title: 'Skill Development', desc: 'Focus on coding, public speaking, and leadership through dedicated clubs.' },
              { icon: <Calendar/>, title: 'Holiday List', desc: 'Stay updated with our comprehensive holiday and exam schedules.' },
              { icon: <FileText/>, title: 'Syllabus & Routine', desc: 'Access class-wise syllabus, routines and previous years exam papers.' },
              { icon: <GraduationCap/>, title: 'Scholarship Programs', desc: 'Merit-based scholarships available for outstanding students across all levels.' },
            ].map((box, i) => (
              <div key={i} className="p-8 bg-slate-50 rounded-2xl hover:bg-blue-600 hover:text-white transition-all group shadow-sm">
                <div className="text-blue-600 group-hover:text-white mb-6 transform group-hover:scale-110 transition-transform">{box.icon}</div>
                <h4 className="text-xl font-bold mb-3">{box.title}</h4>
                <p className="text-slate-600 group-hover:text-blue-100 leading-relaxed">{box.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden grid lg:grid-cols-2">
            <div className="p-10 lg:p-16">
              <h2 className="text-3xl font-bold text-slate-800 mb-6">Get In Touch</h2>
              <p className="text-slate-600 mb-8">Have questions? Our administrative office is here to help with any inquiries regarding admissions or school events.</p>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                    <MapPin size={24}/>
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-800">Campus Location</h5>
                    <p className="text-slate-600 text-sm">123 Education Lane, Knowledge District, NY 10001</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                    <Phone size={24}/>
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-800">Phone Support</h5>
                    <p className="text-slate-600 text-sm">+1 (234) 567 890 / +1 (234) 567 891</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                    <Mail size={24}/>
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-800">Email Address</h5>
                    <p className="text-slate-600 text-sm">admissions@eduvision.edu / help@eduvision.edu</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-blue-600 p-10 lg:p-16 text-white">
              <form className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase opacity-80">Full Name</label>
                    <input type="text" className="w-full bg-white/10 border border-white/20 rounded-lg p-3 outline-none focus:bg-white/20 transition-all placeholder-white/40" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase opacity-80">Email</label>
                    <input type="email" className="w-full bg-white/10 border border-white/20 rounded-lg p-3 outline-none focus:bg-white/20 transition-all placeholder-white/40" placeholder="john@example.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase opacity-80">Subject</label>
                  <input type="text" className="w-full bg-white/10 border border-white/20 rounded-lg p-3 outline-none focus:bg-white/20 transition-all placeholder-white/40" placeholder="Admission Inquiry" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase opacity-80">Message</label>
                  <textarea className="w-full bg-white/10 border border-white/20 rounded-lg p-3 outline-none focus:bg-white/20 transition-all placeholder-white/40 h-32" placeholder="Tell us how we can help..."></textarea>
                </div>
                <button className="w-full bg-white text-blue-600 py-3 rounded-lg font-bold hover:bg-blue-50 transition-all shadow-xl">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer / Widget Section */}
      <footer className="bg-slate-900 text-white pt-20 pb-10 border-t border-slate-800">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-blue-600 text-white p-2 rounded-lg">
                <GraduationCap size={24} />
              </div>
              <h1 className="text-xl font-bold">EDUVISION</h1>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Established in 1995, we are dedicated to academic brilliance and personal growth. 
              Our holistic approach creates global citizens ready for tomorrow.
            </p>
            <div className="flex gap-4">
              {/* Brand Icons / Socials */}
              <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-all cursor-pointer">F</div>
              <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-blue-400 transition-all cursor-pointer">T</div>
              <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-red-600 transition-all cursor-pointer">Y</div>
              <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-blue-800 transition-all cursor-pointer">I</div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 relative pb-2 after:absolute after:bottom-0 after:left-0 after:w-12 after:h-1 after:bg-blue-600">Quick Links</h4>
            <ul className="space-y-3 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-white hover:translate-x-1 inline-block transition-all">About Our School</a></li>
              <li><a href="#" className="hover:text-white hover:translate-x-1 inline-block transition-all">Managing Committee</a></li>
              <li><a href="#" className="hover:text-white hover:translate-x-1 inline-block transition-all">Academic Calendar</a></li>
              <li><a href="#" className="hover:text-white hover:translate-x-1 inline-block transition-all">Admission Procedure</a></li>
              <li><a href="#" className="hover:text-white hover:translate-x-1 inline-block transition-all">Result Portal</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 relative pb-2 after:absolute after:bottom-0 after:left-0 after:w-12 after:h-1 after:bg-blue-600">Special Corner</h4>
            <ul className="space-y-3 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-white hover:translate-x-1 inline-block transition-all">Ex Headmaster List</a></li>
              <li><a href="#" className="hover:text-white hover:translate-x-1 inline-block transition-all">Alumni Association</a></li>
              <li><a href="#" className="hover:text-white hover:translate-x-1 inline-block transition-all">Digital Library</a></li>
              <li><a href="#" className="hover:text-white hover:translate-x-1 inline-block transition-all">Student Blog</a></li>
              <li><a href="#" className="hover:text-white hover:translate-x-1 inline-block transition-all">Holiday List 2024</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 relative pb-2 after:absolute after:bottom-0 after:left-0 after:w-12 after:h-1 after:bg-blue-600">Newsletter</h4>
            <p className="text-slate-400 text-sm mb-4">Subscribe to receive the latest updates, event news, and announcements.</p>
            <div className="flex bg-slate-800 rounded-lg p-1">
              <input type="email" placeholder="Your Email" className="bg-transparent text-sm px-3 py-2 outline-none flex-grow" />
              <button className="bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 transition-all">Join</button>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-slate-500 text-xs">
          <p>© 2024 EduVision Modern School. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Use</a>
            <a href="#" className="hover:text-white">Sitemap</a>
          </div>
        </div>
      </footer>

      {/* AI Assistant Button & Widget */}
      <div className="fixed bottom-6 right-6 z-[60]">
        {!chatOpen ? (
          <button 
            onClick={() => setChatOpen(true)}
            className="w-16 h-16 bg-blue-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all animate-bounce"
          >
            <Send size={24} />
          </button>
        ) : (
          <div className="w-80 md:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col h-[500px] overflow-hidden">
            <div className="bg-blue-600 p-4 text-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center"><UserCheck size={18}/></div>
                <div>
                  <h5 className="font-bold text-sm">EduBot Assistant</h5>
                  <p className="text-[10px] text-blue-100">AI Powered School Guide</p>
                </div>
              </div>
              <button onClick={() => setChatOpen(false)} className="text-white hover:text-blue-100">✕</button>
            </div>
            
            <div className="flex-grow overflow-y-auto p-4 space-y-4 scroll-hide bg-slate-50">
              <div className="bg-blue-100 text-blue-800 p-3 rounded-2xl rounded-tl-none text-sm max-w-[85%]">
                Hello! I'm your virtual school assistant. How can I help you today with admission info, class schedules, or general school inquiries?
              </div>
              {chatMessages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`p-3 rounded-2xl text-sm max-w-[85%] shadow-sm ${
                    msg.role === 'user' 
                      ? 'bg-blue-600 text-white rounded-tr-none' 
                      : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-200 flex gap-1">
                    <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                    <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                  </div>
                </div>
              )}
            </div>

            <form onSubmit={handleChatSubmit} className="p-4 bg-white border-t border-slate-100 flex gap-2">
              <input 
                type="text" 
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask something..."
                className="flex-grow bg-slate-100 rounded-lg px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-600/20"
              />
              <button type="submit" className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-all">
                <Send size={18} />
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[100] bg-white lg:hidden">
          <div className="p-6">
            <div className="flex justify-between items-center mb-12">
              <div className="flex items-center gap-2">
                <GraduationCap className="text-blue-600" size={32} />
                <span className="text-xl font-bold">EDUVISION</span>
              </div>
              <button onClick={() => setIsMenuOpen(false)} className="text-slate-800 text-2xl">✕</button>
            </div>
            <div className="space-y-6">
              {NAVIGATION.map(item => (
                <div key={item.name}>
                  <a href={item.href} onClick={() => setIsMenuOpen(false)} className="text-2xl font-bold text-slate-800 block">
                    {item.name}
                  </a>
                  {item.sub && (
                    <div className="mt-2 ml-4 space-y-3">
                      {item.sub.map(s => (
                        <a key={s} href="#" className="text-slate-500 block">{s}</a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg mt-8 shadow-lg shadow-blue-600/20">
                Apply for Admission
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
