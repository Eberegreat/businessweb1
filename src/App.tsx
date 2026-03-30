import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, 
  Home, 
  GraduationCap, 
  ArrowRight, 
  Search, 
  ChevronRight, 
  Menu, 
  X, 
  CheckCircle2,
  TrendingUp,
  ShieldCheck,
  Globe,
  MessageCircle,
  Calculator,
  PieChart,
  BarChart3,
  ArrowUpRight
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

const LOGO_URL = "https://res.cloudinary.com/dn2mgiges/image/upload/v1774856288/maison_logo_gb00s4.png";
const CEO_URL = "https://res.cloudinary.com/dn2mgiges/image/upload/v1774856291/CEO_PICTURE_yfw0ia.png";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Calculator State
  const [district, setDistrict] = useState('Maitama');
  const [investment, setInvestment] = useState(250000000);
  const [propertyType, setPropertyType] = useState('Terrace');
  const [calculationResult, setCalculationResult] = useState<any>(null);

  const ABUJA_DATA: Record<string, { appreciation: number, yield: number }> = {
    'Maitama': { appreciation: 0.142, yield: 0.05 },
    'Asokoro': { appreciation: 0.125, yield: 0.045 },
    'Wuse II': { appreciation: 0.110, yield: 0.06 },
    'Guzape': { appreciation: 0.155, yield: 0.04 },
    'Katampe': { appreciation: 0.130, yield: 0.055 }
  };

  useEffect(() => {
    const data = ABUJA_DATA[district];
    const years = [0, 1, 2, 3, 4, 5];
    const projection = years.map(year => {
      const value = investment * Math.pow(1 + data.appreciation, year);
      return {
        year: `Year ${year}`,
        value: Math.round(value),
        formattedValue: `₦${(value / 1000000).toFixed(1)}M`
      };
    });

    const finalValue = projection[5].value;
    const annualRent = investment * data.yield;
    const totalROI = ((finalValue - investment + (annualRent * 5)) / investment) * 100;

    setCalculationResult({
      projection,
      finalValue,
      annualRent,
      totalROI: totalROI.toFixed(1),
      appreciationRate: (data.appreciation * 100).toFixed(1)
    });
  }, [district, investment]);

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#1A1A1A] font-sans selection:bg-brand-gold selection:text-white">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md py-3 shadow-sm' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <img src={LOGO_URL} alt="Maison One Realty Logo" className="h-10 w-auto" referrerPolicy="no-referrer" />
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            {['Brokerage', 'Shortlets', 'Academy', 'Insights'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-medium hover:text-brand-purple transition-colors uppercase tracking-widest">
                {item}
              </a>
            ))}
            <button className="bg-brand-purple text-white px-6 py-2.5 text-xs font-bold uppercase tracking-widest hover:bg-brand-gold transition-all duration-300 rounded-sm">
              Get Started
            </button>
          </div>

          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-8 text-center">
              {['Brokerage', 'Shortlets', 'Academy', 'Insights'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`} 
                  onClick={() => setIsMenuOpen(false)}
                  className="text-2xl font-serif italic text-brand-purple"
                >
                  {item}
                </a>
              ))}
              <button className="bg-brand-purple text-white py-4 font-bold uppercase tracking-widest">
                Contact Us
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent z-10" />
          <img 
            src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1920&q=80" 
            alt="Luxury Waterfront Property in Abuja" 
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-20 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-purple/10 text-brand-purple rounded-full text-xs font-bold uppercase tracking-tighter mb-6 border border-brand-purple/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-purple opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-purple"></span>
              </span>
              Now Live • Abuja, Nigeria
            </div>
            <h1 className="text-6xl md:text-8xl font-serif leading-[0.9] mb-8 tracking-tighter">
              The New <br />
              <span className="italic text-brand-gold">Standard</span> in <br />
              Abuja Realty.
            </h1>
            <p className="text-lg text-gray-600 max-w-md mb-10 leading-relaxed">
              Maison One Realty is the premier gateway to high-yield property investments in Maitama, Asokoro, and Wuse II. We build legacies through intentionality.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-brand-purple text-white px-8 py-4 text-sm font-bold uppercase tracking-widest flex items-center gap-3 hover:bg-brand-gold transition-all group">
                View Abuja Portfolio <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => document.getElementById('consultation')?.scrollIntoView({ behavior: 'smooth' })}
                className="border border-brand-purple text-brand-purple px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-brand-purple hover:text-white transition-all"
              >
                Book a Consultation
              </button>
              <button className="text-brand-purple px-4 py-4 text-xs font-bold uppercase tracking-widest hover:underline transition-all">
                The Vision
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="aspect-[4/5] bg-gray-100 rounded-2xl overflow-hidden shadow-2xl border-8 border-white">
              <img 
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80" 
                alt="Luxury Mansion in Maitama" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-white p-8 shadow-xl max-w-xs rounded-lg border border-gray-100">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-brand-gold rounded-full flex items-center justify-center text-white">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-bold tracking-tighter">14.2%</div>
                  <div className="text-[10px] uppercase font-bold text-gray-400">Maitama Annual Growth</div>
                </div>
              </div>
              <p className="text-xs text-gray-500 italic">"Abuja is the seat of power and the pinnacle of African luxury."</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Pillars */}
      <section id="pillars" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-brand-gold mb-4">Core Pillars</h2>
              <h3 className="text-4xl md:text-5xl font-serif leading-tight">A structured approach to <br /> property value creation.</h3>
            </div>
            <p className="text-gray-500 max-w-xs text-sm leading-relaxed">
              We've distilled the real estate lifecycle into three specialized divisions to ensure excellence at every touchpoint.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-px bg-gray-100 border border-gray-100">
            {[
              {
                id: 'brokerage',
                title: 'Brokerage',
                icon: Building2,
                desc: 'Strategic property acquisition and investment guidance for high-net-worth portfolios.',
                features: ['Market Analysis', 'Off-Market Access', 'Portfolio Management']
              },
              {
                id: 'shortlets',
                title: 'Shortlets',
                icon: Home,
                desc: 'Premium short-term rental solutions focused on high-yield hospitality management.',
                features: ['Guest Experience', 'Yield Optimization', 'Interior Curation']
              },
              {
                id: 'academy',
                title: 'Major One Academy',
                icon: GraduationCap,
                desc: 'The educational standard for aspiring investors and real estate professionals.',
                features: ['Investment Strategy', 'Market Intelligence', 'Certification']
              }
            ].map((pillar, idx) => (
              <motion.div 
                key={pillar.id}
                whileHover={{ backgroundColor: '#FDFCFB' }}
                className="bg-white p-12 flex flex-col group transition-all duration-500"
              >
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-8 group-hover:bg-brand-purple group-hover:text-white transition-colors duration-500">
                  <pillar.icon className="w-8 h-8" />
                </div>
                <h4 className="text-2xl font-serif mb-4">{pillar.title}</h4>
                <p className="text-gray-500 text-sm mb-8 leading-relaxed">{pillar.desc}</p>
                <ul className="space-y-3 mb-10">
                  {pillar.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400">
                      <CheckCircle2 className="w-3 h-3 text-brand-gold" /> {f}
                    </li>
                  ))}
                </ul>
                <button className="mt-auto flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] group-hover:text-brand-purple transition-colors">
                  Learn More <ChevronRight className="w-4 h-4" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Complexity Moat: Research Hub */}
      <section id="insights" className="py-32 bg-[#1A1A1A] text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-l from-brand-gold to-transparent" />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-brand-gold mb-6">Deep Insights Hub</h2>
              <h3 className="text-4xl md:text-6xl font-serif leading-none mb-8">
                The Architecture of <br />
                <span className="italic">Intelligent</span> Investing.
              </h3>
              <p className="text-gray-400 mb-12 leading-relaxed max-w-lg">
                We don't just follow trends; we define them. Our research hub provides the multi-layered analysis required for complex investment decisions in the 2026 landscape.
              </p>

              <div className="space-y-6">
                {[
                  "How to structure a multi-generational property portfolio in emerging markets?",
                  "The impact of decentralized finance on commercial real estate liquidity in 2026.",
                  "Why intentional shortlet curation outperforms generic hospitality models by 40%."
                ].map((query, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ x: 10 }}
                    className="p-6 border border-white/10 rounded-lg hover:border-brand-gold/50 transition-all cursor-pointer group bg-white/5 backdrop-blur-sm"
                  >
                    <div className="flex justify-between items-center gap-4">
                      <p className="text-sm font-medium leading-relaxed group-hover:text-brand-gold transition-colors">
                        {query}
                      </p>
                      <Search className="w-5 h-5 text-gray-600 group-hover:text-brand-gold" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4 pt-12">
                  <div className="aspect-square bg-gray-800 rounded-lg overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
                    <img src="https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=400&q=80" alt="Abuja Urban Development" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="p-8 bg-brand-gold text-black rounded-lg">
                    <div className="text-4xl font-bold mb-1 tracking-tighter">18%</div>
                    <div className="text-[10px] font-bold uppercase tracking-widest">Asokoro Appreciation</div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="p-8 bg-white text-black rounded-lg">
                    <Globe className="w-8 h-8 mb-4 text-brand-purple" />
                    <div className="text-lg font-serif leading-tight">African Market Intelligence</div>
                  </div>
                  <div className="aspect-[3/4] bg-gray-800 rounded-lg overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
                    <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=400&q=80" alt="Modern Nigerian Architecture" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CEO Section */}
      <section className="py-32 bg-[#FDFCFB]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] bg-gray-200 rounded-2xl overflow-hidden shadow-2xl relative z-10">
                <img 
                  src={CEO_URL} 
                  alt="Harriet Anyadike - CEO Maison One Realty" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-brand-gold/5 rounded-full blur-3xl -z-0" />
              <div className="absolute -bottom-6 -right-6 bg-white p-6 shadow-lg rounded-lg z-20 border border-gray-100">
                <div className="text-sm font-bold uppercase tracking-widest mb-1">Harriet Anyadike</div>
                <div className="text-[10px] text-brand-gold font-bold uppercase tracking-widest">Founder & CEO</div>
              </div>
            </motion.div>

            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-brand-gold mb-6">The Visionary</h2>
              <h3 className="text-4xl md:text-5xl font-serif leading-tight mb-8 italic text-brand-purple">
                "We are not just selling properties; we are curating legacies through intentional investment."
              </h3>
              <div className="space-y-6 text-gray-600 leading-relaxed">
                <p>
                  Harriet Anyadike founded Maison One Realty with a singular mission: to establish a new standard of excellence in the African real estate market. Her approach combines deep market intelligence with a commitment to educational empowerment.
                </p>
                <p>
                  Under her leadership, Maison One has evolved into a multi-faceted entity that bridges the gap between traditional brokerage and modern, high-yield asset management.
                </p>
              </div>
              <div className="mt-12 flex items-center gap-8">
                <div className="flex flex-col">
                  <span className="text-3xl font-bold tracking-tighter text-brand-purple">15+</span>
                  <span className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Years Experience</span>
                </div>
                <div className="w-px h-12 bg-gray-200" />
                <div className="flex flex-col">
                  <span className="text-3xl font-bold tracking-tighter text-brand-purple">500+</span>
                  <span className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Portfolios Managed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Investment Calculator Section */}
      <section id="calculator" className="py-32 bg-[#FDFCFB] border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-gold/10 text-brand-gold rounded-full text-[10px] font-bold uppercase tracking-widest mb-6 border border-brand-gold/20">
              <Calculator className="w-3 h-3" /> Strategic Intelligence Tool
            </div>
            <h2 className="text-4xl md:text-6xl font-serif mb-6 tracking-tighter">
              Abuja <span className="italic text-brand-purple">Strategic</span> Investment Calculator.
            </h2>
            <p className="text-gray-500 leading-relaxed">
              Move beyond speculation. Use Harriet's proprietary market data to project the performance of your Abuja luxury portfolio over a 5-year horizon.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 items-start">
            {/* Inputs */}
            <div className="lg:col-span-4 space-y-8 bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="space-y-4">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400 block">Select District</label>
                <div className="grid grid-cols-2 gap-2">
                  {Object.keys(ABUJA_DATA).map(d => (
                    <button 
                      key={d}
                      onClick={() => setDistrict(d)}
                      className={`py-3 px-4 text-[10px] font-bold uppercase tracking-widest border transition-all rounded-sm ${district === d ? 'bg-brand-purple text-white border-brand-purple' : 'bg-white text-gray-400 border-gray-100 hover:border-brand-purple/30'}`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400 block">Investment Amount (₦)</label>
                <input 
                  type="range" 
                  min="50000000" 
                  max="2000000000" 
                  step="10000000"
                  value={investment}
                  onChange={(e) => setInvestment(parseInt(e.target.value))}
                  className="w-full accent-brand-purple"
                />
                <div className="text-2xl font-bold tracking-tighter text-brand-purple">
                  ₦{(investment / 1000000).toLocaleString()}M
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400 block">Property Type</label>
                <select 
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="w-full border-b border-gray-200 py-3 focus:border-brand-purple outline-none transition-colors bg-transparent font-bold text-sm uppercase tracking-widest"
                >
                  <option value="Terrace">Luxury Terrace</option>
                  <option value="Apartment">Serviced Apartment</option>
                  <option value="Mansion">Detached Mansion</option>
                  <option value="Land">Strategic Land</option>
                </select>
              </div>

              <div className="pt-6 border-t border-gray-50">
                <div className="flex items-center gap-3 text-brand-gold">
                  <TrendingUp className="w-5 h-5" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Historical Data Applied</span>
                </div>
              </div>
            </div>

            {/* Results & Chart */}
            <div className="lg:col-span-8 space-y-8">
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">5-Year Value</div>
                  <div className="text-3xl font-bold tracking-tighter text-brand-purple">
                    ₦{(calculationResult?.finalValue / 1000000).toFixed(1)}M
                  </div>
                  <div className="flex items-center gap-1 text-green-500 text-[10px] font-bold mt-2">
                    <ArrowUpRight className="w-3 h-3" /> +{calculationResult?.appreciationRate}% Annually
                  </div>
                </div>
                <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Est. Annual Rent</div>
                  <div className="text-3xl font-bold tracking-tighter text-brand-gold">
                    ₦{(calculationResult?.annualRent / 1000000).toFixed(1)}M
                  </div>
                  <div className="text-[10px] font-bold text-gray-400 mt-2 uppercase tracking-widest">Yield Optimized</div>
                </div>
                <div className="bg-brand-purple p-8 rounded-2xl shadow-xl text-white">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-white/60 mb-2">Total ROI (5Y)</div>
                  <div className="text-4xl font-bold tracking-tighter">
                    {calculationResult?.totalROI}%
                  </div>
                  <div className="text-[10px] font-bold text-brand-gold mt-2 uppercase tracking-widest">Legacy Performance</div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm h-[400px]">
                <div className="flex justify-between items-center mb-8">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400">Asset Appreciation Curve</h4>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-brand-purple rounded-full" />
                      <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Value Growth</span>
                    </div>
                  </div>
                </div>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={calculationResult?.projection}>
                    <defs>
                      <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#5D1A89" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#5D1A89" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F0F0F0" />
                    <XAxis 
                      dataKey="year" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fontSize: 10, fontWeight: 700, fill: '#9CA3AF' }}
                      dy={10}
                    />
                    <YAxis 
                      hide={true}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        borderRadius: '8px', 
                        border: 'none', 
                        boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                        fontSize: '12px',
                        fontWeight: '700'
                      }}
                      formatter={(value: any) => [`₦${(value / 1000000).toFixed(1)}M`, 'Market Value']}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="value" 
                      stroke="#5D1A89" 
                      strokeWidth={3}
                      fillOpacity={1} 
                      fill="url(#colorValue)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Consultation Section */}
      <section id="consultation" className="py-32 bg-brand-purple text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brand-gold via-transparent to-transparent" />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-brand-gold mb-6">Direct Access</h2>
              <h3 className="text-4xl md:text-6xl font-serif leading-none mb-8">
                Secure Your <br />
                <span className="italic">Strategic</span> Consultation.
              </h3>
              <p className="text-white/60 mb-12 leading-relaxed max-w-lg">
                Our experts are ready to guide your next high-yield investment. Fill out the form to schedule a private session with our strategy team.
              </p>
              
              <div className="flex flex-col gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-brand-gold" />
                  </div>
                  <div>
                    <div className="text-sm font-bold uppercase tracking-widest">Priority Access</div>
                    <div className="text-xs text-white/60">Direct line to senior consultants</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                    <ShieldCheck className="w-6 h-6 text-brand-gold" />
                  </div>
                  <div>
                    <div className="text-sm font-bold uppercase tracking-widest">Confidentiality</div>
                    <div className="text-xs text-white/60">Secure and private investment discussions</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-10 rounded-2xl shadow-2xl text-black">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Full Name</label>
                    <input type="text" className="w-full border-b border-gray-200 py-2 focus:border-brand-purple outline-none transition-colors" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Email Address</label>
                    <input type="email" className="w-full border-b border-gray-200 py-2 focus:border-brand-purple outline-none transition-colors" placeholder="john@example.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Phone Number</label>
                  <input type="tel" className="w-full border-b border-gray-200 py-2 focus:border-brand-purple outline-none transition-colors" placeholder="+234 ..." />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Area of Interest</label>
                  <select className="w-full border-b border-gray-200 py-2 focus:border-brand-purple outline-none transition-colors bg-transparent">
                    <option>Property Brokerage</option>
                    <option>Shortlet Management</option>
                    <option>Major One Academy</option>
                    <option>Investment Insights</option>
                  </select>
                </div>
                <button className="w-full bg-brand-purple text-white py-4 text-sm font-bold uppercase tracking-widest hover:bg-brand-gold transition-all">
                  Submit Request
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp Floating Button */}
      <a 
        href="https://wa.me/234800MAISON" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 group"
      >
        <MessageCircle className="w-8 h-8" />
        <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white text-black px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg border border-gray-100">
          Chat with us
        </span>
      </a>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-2">
              <img src={LOGO_URL} alt="Maison One Realty" className="h-12 mb-8" referrerPolicy="no-referrer" />
              <p className="text-gray-500 max-w-sm text-sm leading-relaxed">
                Establishing the standard in real estate brokerage, shortlet management, and professional education.
              </p>
            </div>
            <div>
              <h5 className="text-xs font-bold uppercase tracking-widest mb-6">Divisions</h5>
              <ul className="space-y-4 text-sm text-gray-500">
                <li><a href="#" className="hover:text-brand-purple transition-colors">Brokerage</a></li>
                <li><a href="#" className="hover:text-brand-purple transition-colors">Shortlets</a></li>
                <li><a href="#" className="hover:text-brand-purple transition-colors">Major One Academy</a></li>
                <li><a href="#" className="hover:text-brand-purple transition-colors">Research Hub</a></li>
              </ul>
            </div>
            <div>
              <h5 className="text-xs font-bold uppercase tracking-widest mb-6">Contact</h5>
              <ul className="space-y-4 text-sm text-gray-500">
                <li>Abuja, Nigeria</li>
                <li>info@maisononerealty.com</li>
                <li>+234 (0) 800 MAISON</li>
              </ul>
            </div>
          </div>
          
          <div className="pt-12 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
              © 2026 Maison One Realty. All Rights Reserved.
            </p>
            <div className="flex gap-8">
              {['Instagram', 'LinkedIn', 'Twitter'].map(social => (
                <a key={social} href="#" className="text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-brand-purple transition-colors">
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );

}
