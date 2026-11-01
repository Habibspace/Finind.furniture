import { useState } from 'react';
import { PageId } from '../types';
import { Mail, Phone, MapPin, Clock, Calendar, Check, Send, ChevronDown } from 'lucide-react';

interface ContactPageProps {
  onNavigate: (page: PageId) => void;
  onToast: (msg: string) => void;
}

export default function ContactPage({ onNavigate, onToast }: ContactPageProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    atelier: 'los-angeles',
    inquiryType: 'private',
    message: '',
    date: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const ateliers = [
    {
      city: 'LOS ANGELES',
      name: 'Finind Design Workshop & Showroom',
      address: '5108 W Adams Blvd, Los Angeles, CA 90016, United States',
      hours: 'Mon – Fri: 08:30 – 17:30 · Sat: By Appointment',
      phone: '+1 (310) 597-0877',
      email: 'info@fininddesign.com',
      notes: 'Custom furniture manufacturing studio, hardwood lumber selection, mockups and bespoke finishing.',
    },
    {
      city: 'NEW YORK',
      name: 'Manhattan Trade Consultation Studio',
      address: '420 W Broadway, New York, NY 10012, United States',
      hours: 'Tue – Fri: 10:00 – 18:00 · Sat: 11:00 – 15:00',
      phone: '+1 (310) 597-0877',
      email: 'nyc@fininddesign.com',
      notes: 'Architectural finishes gallery, tactile textile sample library, trade consulting.',
    },
    {
      city: 'SAN FRANCISCO',
      name: 'Pacific Heights Presentation Space',
      address: '2150 Sacramento St, San Francisco, CA 94109, United States',
      hours: 'Monday – Friday: By private appointment',
      phone: '+1 (310) 597-0877',
      email: 'sf@fininddesign.com',
      notes: 'Trade and architectural contract consultations, bespoke dimension planning.',
    },
  ];

  const faqs = [
    {
      q: 'WHAT DOES CUSTOM FURNITURE MANUFACTURING ENTAIL?',
      a: 'At Finind Design in Los Angeles, every piece is built to specification. We craft custom dimensions, bespoke finishes, and hand-selected hardwoods for residential clients, interior designers, and commercial projects.',
    },
    {
      q: 'WHAT ARE YOUR STANDARD LEAD TIMES FOR CUSTOM ORDERS?',
      a: 'In-stock archive editions ship within 3 to 5 business days. Bespoke commissioned pieces and custom table/seating dimensions generally require 4 to 8 weeks depending on wood curing and hand-applied finishes.',
    },
    {
      q: 'HOW DOES THE 10-YEAR STRUCTURAL WARRANTY WORK?',
      a: 'Every Finind Design piece includes an engraved serial plate. We guarantee the structural integrity of our solid wood joinery, dowel connections, and seating spring systems for ten full years.',
    },
    {
      q: 'DO YOU PROVIDE TRADE PRICING FOR ARCHITECTS & INTERIOR DESIGNERS?',
      a: 'Yes. We partner extensively with interior designers, architects, and hospitality groups across Southern California and nationwide, offering dedicated project management, 3D CAD/BIM models, and custom finishes.',
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
      onToast(`Thank you, ${formData.name}. Our atelier concierge will contact you within 24 hours.`);
      setTimeout(() => {
        setFormData({
          name: '',
          email: '',
          phone: '',
          atelier: 'copenhagen',
          inquiryType: 'private',
          message: '',
          date: '',
        });
        setSubmitted(false);
      }, 5000);
    }
  };

  return (
    <div className="pt-16 sm:pt-20 pb-20 bg-[#F4F1EA] text-[#1A1A1A] select-none min-h-screen">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Editorial Page Header */}
        <div className="pt-6 sm:pt-10 pb-8 border-b border-[#D31D21]/30">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="text-sm sm:text-base font-condensed tracking-[0.2em] text-[#D31D21] uppercase mb-1 font-normal">
                STUDIOS & APPOINTMENTS · DIRECT ATELIER CONTACT
              </div>
              <h1
                style={{ fontFamily: "'Anton', sans-serif" }}
                className="text-[#D31D21] text-[15vw] sm:text-[11vw] lg:text-[7.5rem] leading-[0.88] tracking-[-0.01em] uppercase m-0 p-0"
              >
                CONTACT
              </h1>
            </div>

            <div className="text-sm sm:text-base font-condensed tracking-[0.14em] text-[#D31D21] uppercase text-left md:text-right leading-relaxed font-normal">
              <div>LOS ANGELES HEADQUARTERS · 5108 W ADAMS BLVD</div>
              <div>CUSTOM FURNITURE MANUFACTURING & TRADE COMMISSIONS</div>
              <div className="mt-1 text-[#1A1A1A]/70">PHONE: +1 (310) 597-0877 · RESPONSE WITHIN 24 HOURS</div>
            </div>
          </div>
        </div>

        {/* Atelier Locations Grid */}
        <div className="py-12 border-b border-[#D31D21]/20">
          <div className="text-sm font-condensed tracking-[0.2em] text-[#D31D21] uppercase mb-8 font-normal">
            OUR WORKSHOP & CONSULTATION ATELIERS
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ateliers.map((atelier) => (
              <div
                key={atelier.city}
                className="p-6 sm:p-8 bg-[#EAE6DD] border border-[#D31D21]/25 flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-condensed tracking-[0.2em] text-[#D31D21] uppercase mb-1 font-normal">
                    {atelier.city}
                  </div>
                  <h3 className="text-xl font-serif font-medium text-[#1A1A1A] mb-3">
                    {atelier.name}
                  </h3>

                  <div className="space-y-3 text-xs font-sans text-[#1A1A1A]/85 pb-4 border-b border-[#D31D21]/15">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-3.5 h-3.5 text-[#D31D21] shrink-0 mt-0.5" />
                      <span>{atelier.address}</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Clock className="w-3.5 h-3.5 text-[#D31D21] shrink-0 mt-0.5" />
                      <span>{atelier.hours}</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Phone className="w-3.5 h-3.5 text-[#D31D21] shrink-0 mt-0.5" />
                      <span>{atelier.phone}</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Mail className="w-3.5 h-3.5 text-[#D31D21] shrink-0 mt-0.5" />
                      <span>{atelier.email}</span>
                    </div>
                  </div>

                  <p className="mt-3 text-[11px] font-sans text-[#1A1A1A]/70 leading-relaxed italic">
                    "{atelier.notes}"
                  </p>
                </div>

                <div className="mt-6 pt-4">
                  <button
                    onClick={() => {
                      setFormData((prev) => ({
                        ...prev,
                        atelier: atelier.city.toLowerCase(),
                      }));
                      const formEl = document.getElementById('inquiry-form');
                      formEl?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="w-full py-2 border border-[#D31D21] text-[#D31D21] hover:bg-[#D31D21] hover:text-white transition-colors text-xs font-condensed tracking-[0.16em] uppercase cursor-pointer"
                  >
                    [ BOOK APPOINTMENT HERE ]
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Consultation & Inquiry Form */}
        <div id="inquiry-form" className="py-14 sm:py-18 border-b border-[#D31D21]/20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Column: Form Narrative */}
            <div className="lg:col-span-5">
              <span className="text-xs font-condensed tracking-[0.25em] text-[#D31D21] uppercase font-normal">
                DIRECT INQUIRY & APPOINTMENT
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif text-[#1A1A1A] mt-2 mb-4 leading-tight">
                Schedule a Consultation or Request Guidance
              </h2>
              <p className="text-xs sm:text-sm text-[#1A1A1A]/80 font-sans leading-relaxed space-y-3 mb-6">
                Whether you are curating a single reading corner, furnishing an entire residence, or seeking commercial trade collaboration, our architectural concierge provides bespoke guidance.
              </p>
              
              <div className="p-5 bg-[#EAE6DD] border-l-2 border-[#D31D21] text-xs font-sans text-[#1A1A1A]/85 space-y-2">
                <div className="font-condensed tracking-wider uppercase text-[#D31D21] font-medium">
                  DIRECT CONCIERGE & WORKSHOP
                </div>
                <div>Workshop: 5108 W Adams Blvd, Los Angeles, CA 90016</div>
                <div>Hours: Monday – Friday: 08:30 – 17:30 PST</div>
                <div>Direct Telephone: <a href="tel:+13105970877" className="underline hover:text-[#D31D21]">+1 (310) 597-0877</a></div>
                <div>Direct Email: <a href="mailto:info@fininddesign.com" className="underline hover:text-[#D31D21]">info@fininddesign.com</a></div>
              </div>
            </div>

            {/* Right Column: Form Inputs */}
            <div className="lg:col-span-7 bg-[#EAE6DD] p-8 sm:p-10 border border-[#D31D21]/25">
              {submitted ? (
                <div className="py-12 text-center">
                  <div className="w-12 h-12 bg-[#D31D21] text-white flex items-center justify-center mx-auto mb-4">
                    <Check className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-serif text-[#1A1A1A] mb-2">
                    Inquiry Received
                  </h3>
                  <p className="text-xs sm:text-sm font-sans text-[#1A1A1A]/80 max-w-md mx-auto leading-relaxed">
                    Thank you for reaching out to Finind Design. A design consultant from our Los Angeles workshop will review your request and get in touch within 24 business hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-condensed tracking-wider uppercase text-[#D31D21] mb-1">
                        YOUR NAME *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Freja Møller"
                        className="w-full bg-[#F4F1EA] border border-[#D31D21]/30 px-3 py-2 text-xs font-sans text-[#1A1A1A] placeholder-[#1A1A1A]/40 focus:outline-hidden focus:border-[#D31D21]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-condensed tracking-wider uppercase text-[#D31D21] mb-1">
                        EMAIL ADDRESS *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="freja@studio.dk"
                        className="w-full bg-[#F4F1EA] border border-[#D31D21]/30 px-3 py-2 text-xs font-sans text-[#1A1A1A] placeholder-[#1A1A1A]/40 focus:outline-hidden focus:border-[#D31D21]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-condensed tracking-wider uppercase text-[#D31D21] mb-1">
                        TELEPHONE (OPTIONAL)
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+45 00 00 00 00"
                        className="w-full bg-[#F4F1EA] border border-[#D31D21]/30 px-3 py-2 text-xs font-sans text-[#1A1A1A] placeholder-[#1A1A1A]/40 focus:outline-hidden focus:border-[#D31D21]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-condensed tracking-wider uppercase text-[#D31D21] mb-1">
                        ATELIER LOCATION
                      </label>
                      <select
                        value={formData.atelier}
                        onChange={(e) => setFormData({ ...formData, atelier: e.target.value })}
                        className="w-full bg-[#F4F1EA] border border-[#D31D21]/30 px-3 py-2 text-xs font-condensed tracking-wider uppercase text-[#1A1A1A] focus:outline-hidden focus:border-[#D31D21] cursor-pointer"
                      >
                        <option value="copenhagen">COPENHAGEN (BREDGADE 42)</option>
                        <option value="stockholm">STOCKHOLM (STRANDVÄGEN 18)</option>
                        <option value="london">LONDON (CLERKENWELL)</option>
                        <option value="digital">DIGITAL VIDEO CONSULTATION</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-condensed tracking-wider uppercase text-[#D31D21] mb-1">
                        NATURE OF INQUIRY
                      </label>
                      <select
                        value={formData.inquiryType}
                        onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                        className="w-full bg-[#F4F1EA] border border-[#D31D21]/30 px-3 py-2 text-xs font-condensed tracking-wider uppercase text-[#1A1A1A] focus:outline-hidden focus:border-[#D31D21] cursor-pointer"
                      >
                        <option value="private">PRIVATE RESIDENTIAL PURCHASE</option>
                        <option value="trade">ARCHITECTURAL TRADE & CONTRACT</option>
                        <option value="custom">CUSTOM DIMENSIONS & BESPOKE FINISH</option>
                        <option value="press">PRESS & MEDIA INQUIRY</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-condensed tracking-wider uppercase text-[#D31D21] mb-1">
                        PREFERRED DATE (FOR APPOINTMENTS)
                      </label>
                      <input
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className="w-full bg-[#F4F1EA] border border-[#D31D21]/30 px-3 py-2 text-xs font-sans text-[#1A1A1A] focus:outline-hidden focus:border-[#D31D21]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-condensed tracking-wider uppercase text-[#D31D21] mb-1">
                      PROJECT NOTES OR QUESTIONS *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Please tell us about your space, pieces of interest, or custom dimensions required..."
                      className="w-full bg-[#F4F1EA] border border-[#D31D21]/30 px-3 py-2 text-xs font-sans text-[#1A1A1A] placeholder-[#1A1A1A]/40 focus:outline-hidden focus:border-[#D31D21]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-[#D31D21] hover:bg-[#b8181b] text-white font-condensed font-normal tracking-[0.18em] uppercase transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs text-xs sm:text-sm"
                  >
                    <span>[ TRANSMIT INQUIRY TO ATELIER ]</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>

        {/* Frequently Asked Questions Accordion */}
        <div className="py-14 sm:py-18">
          <div className="text-xs font-condensed tracking-[0.2em] text-[#D31D21] uppercase mb-8 font-normal">
            FREQUENTLY ASKED QUESTIONS
          </div>

          <div className="space-y-3 max-w-4xl mx-auto">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="bg-[#EAE6DD] border border-[#D31D21]/25 overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-4 sm:p-5 flex items-center justify-between text-left cursor-pointer hover:bg-[#E0DDD5]/60 transition-colors"
                  >
                    <span className="text-xs sm:text-sm font-condensed tracking-[0.14em] uppercase text-[#1A1A1A] font-medium pr-4">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#D31D21] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 sm:px-5 pb-5 text-xs sm:text-sm font-sans text-[#1A1A1A]/80 leading-relaxed border-t border-[#D31D21]/15 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
