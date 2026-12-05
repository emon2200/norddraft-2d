import React, { useState, useRef } from 'react';
import {
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  Mail,
  Upload,
  Check,
  Menu,
  X,
  SlidersHorizontal,
  Building2,
  Loader2,
} from 'lucide-react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Before/After Slider State
  const [sliderPos, setSliderPos] = useState(50);
  const sliderContainerRef = useRef(null);

  // Deliverable Style Showcase State
  const [activeStyle, setActiveStyle] = useState('marketing');

  // B2B Partner Inquiry Form State
  const [selectedTier, setSelectedTier] = useState('Growth Partner ($7 / plan • 100–499/mo)');
  const [formData, setFormData] = useState({
    contactName: '',
    companyName: '',
    workEmail: '',
    scanPlatform: 'CubiCasa / Magicplan',
    sampleLink: '',
    notes: '',
  });
  const [isSending, setIsSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // এখানে Web3Forms থেকে পাওয়া আপনার Access Key বসান
  const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;

  const handleSliderMove = (clientX) => {
    if (!sliderContainerRef.current) return;
    const rect = sliderContainerRef.current.getBoundingClientRect();
    const x = Math.max(5, Math.min(clientX - rect.left, rect.width - 5));
    setSliderPos(Math.round((x / rect.width) * 100));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setIsSending(true);
    setErrorMsg('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New B2B Sample Request from ${formData.companyName} (${selectedTier})`,
          from_name: 'NordDraft 2D B2B Portal',
          replyto: formData.workEmail,
          Contact_Name: formData.contactName,
          Company_Name: formData.companyName,
          Work_Email: formData.workEmail,
          Selected_Tier: selectedTier,
          Scan_Platform: formData.scanPlatform,
          Sample_File_Link: formData.sampleLink || 'Not provided',
          Notes: formData.notes || 'None',
        }),
      });

      const result = await response.json();
      if (result.success) {
        setSubmitted(true);
        setFormData({
          contactName: '',
          companyName: '',
          workEmail: '',
          scanPlatform: 'CubiCasa / Magicplan',
          sampleLink: '',
          notes: '',
        });
      } else {
        setErrorMsg('Failed to send request. Please email partner@norddraft.tech directly.');
      }
    } catch (err) {
      setErrorMsg('Network error. Please email partner@norddraft.tech directly.');
    } finally {
      setIsSending(false);
    }
  };

  const b2bTiers = [
    {
      name: 'Starter B2B',
      volume: '20 – 99 Plans / Month',
      price: '$9',
      unit: 'per floor plan',
      turnaround: '24 Hours SLA',
      badge: 'For Growing Agencies',
      features: [
        '2D Clean B&W or Branded Marketing Plan',
        '300 DPI Print PDF, JPG & PNG Formats',
        'Custom Agency Logo, Colors & Fonts',
        'Metric (m²) & Imperial (sq.ft) Support',
        'Free Unlimited QA Revisions',
      ],
    },
    {
      name: 'Growth Partner',
      volume: '100 – 499 Plans / Month',
      price: '$7',
      unit: 'per floor plan',
      turnaround: '12–24 Hours SLA',
      badge: 'Most Popular B2B Tier',
      highlight: true,
      features: [
        'Everything in Starter B2B',
        'Editable AutoCAD (.DWG / .DXF) Included',
        'Direct CubiCasa, Magicplan & Matterport Intake',
        'Dedicated CAD Drafter & QA Lead',
        'Consolidated Monthly B2B Invoice',
      ],
    },
    {
      name: 'Enterprise Vendor',
      volume: '500+ Plans / Month',
      price: '$5',
      unit: 'per floor plan',
      turnaround: 'Priority 12h SLA',
      badge: 'PropTech & Scan Platforms',
      features: [
        'Everything in Growth Partner',
        'Dedicated 24/7 Production Pod (150+ plans/day)',
        '100% White-Label Delivery Under Strict NDA',
        'Custom ISO / AIA Layer Standards',
        'Direct Shared Drive / Portal Workflow',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased">
      {/* Top Official B2B Verification Strip */}
      <div className="bg-slate-950 text-slate-300 text-xs border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-emerald-400 font-medium">
              <ShieldCheck className="w-3.5 h-3.5" />
              B2B Only • White-Label 2D Floor Plan Production Partner
            </span>
            <span className="hidden md:inline text-slate-600">|</span>
            <span className="hidden md:inline text-slate-400">
              Volume Pricing: $5 – $9 / Plan • NDA Protected
            </span>
          </div>
          <a
            href="mailto:partner@norddraft.tech"
            className="inline-flex items-center gap-1.5 text-slate-200 hover:text-white transition"
          >
            <Mail className="w-3.5 h-3.5 text-blue-400" />
            partners@norddraft.tech
          </a>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-slate-900 text-white flex items-center justify-center font-bold tracking-tighter">
              N2D
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-lg tracking-tight text-slate-900">
                  NordDraft 2D
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                  B2B Partner
                </span>
              </div>
              <p className="text-[11px] text-slate-500 -mt-0.5">
                Dedicated 2D Floor Plan & CAD Drafting Team
              </p>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a href="#services" className="hover:text-slate-950 transition">
              B2B Services
            </a>
            <a href="#styles" className="hover:text-slate-950 transition">
              2D Styles
            </a>
            <a href="#pricing" className="hover:text-slate-950 transition">
              Volume Pricing
            </a>
            <a href="#partner" className="hover:text-slate-950 transition">
              Vendor Onboarding
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="#partner"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-slate-900 text-white hover:bg-blue-700 transition"
            >
              Start B2B Trial
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-5 space-y-2 text-sm font-medium text-slate-700">
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="block py-1.5">
              B2B Services
            </a>
            <a href="#styles" onClick={() => setMobileMenuOpen(false)} className="block py-1.5">
              2D Styles
            </a>
            <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="block py-1.5">
              Volume Pricing ($5–$9)
            </a>
            <a
              href="#partner"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 inline-block px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold"
            >
              Start B2B Trial
            </a>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-800">
                <Building2 className="w-3.5 h-3.5 text-blue-600" />
                Exclusively Serving B2B PropTech, Scanning & Real Estate Companies
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-950 leading-[1.15]">
                High-Volume 2D Floor Plan Drafting Starting at{' '}
                <span className="text-blue-700">$5 / Plan.</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                We operate strictly as a B2B back-office drafting team. Send raw exports or sketches from{' '}
                <span className="font-semibold text-slate-900">
                  CubiCasa, Magicplan, Matterport, or iGUIDE
                </span>{' '}
                and get clean, brand-matched 2D floor plans & <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">.DWG</code> files in 12–24 hours.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <a
                  href="#partner"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg text-sm font-semibold bg-slate-900 text-white hover:bg-blue-700 transition"
                >
                  Request Free B2B Sample Test
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#pricing"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg text-sm font-semibold bg-white text-slate-800 border border-slate-300 hover:bg-slate-50 transition"
                >
                  View Volume Rates ($5–$9)
                </a>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200">
                <div>
                  <div className="text-xl sm:text-2xl font-extrabold text-slate-950">$5 – $9</div>
                  <div className="text-xs text-slate-500">Flat B2B Per-Plan Rate</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-extrabold text-slate-950">12–24h</div>
                  <div className="text-xs text-slate-500">Guaranteed Turnaround</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-extrabold text-slate-950">150+/Day</div>
                  <div className="text-xs text-slate-500">Daily Drafting Capacity</div>
                </div>
              </div>
            </div>

            {/* Interactive Before/After Slider */}
            <div className="lg:col-span-6">
              <div className="bg-slate-900 rounded-2xl p-3 sm:p-4 shadow-lg border border-slate-800">
                <div className="flex items-center justify-between text-xs text-slate-300 pb-3 px-1">
                  <span className="font-semibold text-white flex items-center gap-1.5">
                    <SlidersHorizontal className="w-3.5 h-3.5 text-blue-400" />
                    CubiCasa / Magicplan Scan → 24h Finished 2D Plan
                  </span>
                  <span className="text-slate-400">Drag ↔</span>
                </div>

                <div
                  ref={sliderContainerRef}
                  onMouseMove={(e) => e.buttons === 1 && handleSliderMove(e.clientX)}
                  onMouseDown={(e) => handleSliderMove(e.clientX)}
                  onTouchMove={(e) => handleSliderMove(e.touches[0].clientX)}
                  className="relative w-full h-[290px] sm:h-[340px] rounded-xl overflow-hidden select-none cursor-ew-resize bg-white border border-slate-700"
                >
                  <div className="absolute inset-0 bg-[#f8fafc] p-4 flex flex-col justify-between">
                    <div className="flex justify-between items-center text-[11px] font-mono text-slate-500 border-b border-slate-200 pb-1.5">
                      <span>NORDDRAFT 2D • WHITE-LABEL OUTPUT</span>
                      <span>142.5 m² / 1,534 sq.ft</span>
                    </div>

                    <svg viewBox="0 0 500 250" className="w-full h-full my-1">
                      <rect x="30" y="18" width="440" height="214" fill="#ffffff" stroke="#0f172a" strokeWidth="6" />
                      <rect x="33" y="21" width="250" height="130" fill="#fefce8" stroke="#0f172a" strokeWidth="3" />
                      <rect x="283" y="21" width="184" height="130" fill="#f1f5f9" stroke="#0f172a" strokeWidth="3" />
                      <rect x="33" y="151" width="215" height="78" fill="#eff6ff" stroke="#0f172a" strokeWidth="3" />
                      <rect x="248" y="151" width="219" height="78" fill="#ecfeff" stroke="#0f172a" strokeWidth="3" />

                      <rect x="55" y="40" width="90" height="30" rx="3" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
                      <rect x="180" y="50" width="65" height="35" rx="2" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
                      <rect x="320" y="70" width="95" height="28" fill="#cbd5e1" stroke="#334155" strokeWidth="1.5" />
                      <rect x="52" y="165" width="68" height="50" rx="2" fill="#dbeafe" stroke="#3b82f6" strokeWidth="1.5" />

                      <text x="155" y="118" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a">
                        LIVING & DINING
                      </text>
                      <text x="375" y="50" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a">
                        KITCHEN
                      </text>
                      <text x="165" y="195" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0f172a">
                        MASTER BEDROOM
                      </text>
                      <text x="355" y="195" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0f172a">
                        BEDROOM 2 & BATH
                      </text>
                    </svg>

                    <div className="flex justify-between items-center text-[10px] text-slate-500 border-t border-slate-200 pt-1">
                      <span>Deliverables: Branded PDF + PNG + AutoCAD .DWG</span>
                      <span className="text-emerald-700 font-semibold">QA Checked ✓</span>
                    </div>
                  </div>

                  <div
                    style={{ width: `${sliderPos}%` }}
                    className="absolute inset-y-0 left-0 overflow-hidden bg-[#1e293b] border-r-2 border-blue-500"
                  >
                    <div className="w-[500px] sm:w-[560px] h-full p-4 flex flex-col justify-between text-slate-300">
                      <div className="flex justify-between items-center text-[11px] font-mono text-amber-300 border-b border-slate-700 pb-1.5">
                        <span>INPUT: CUBICASA / MAGICPLAN RAW SCAN</span>
                        <span>CLIENT UPLOAD</span>
                      </div>

                      <svg viewBox="0 0 500 250" className="w-full h-full my-1 opacity-85">
                        <path
                          d="M34 22 L468 18 L472 230 L28 234 Z"
                          fill="none"
                          stroke="#94a3b8"
                          strokeWidth="2.5"
                          strokeDasharray="6 4"
                        />
                        <path
                          d="M280 20 L285 152 M31 148 L469 154 M245 150 L249 231"
                          fill="none"
                          stroke="#94a3b8"
                          strokeWidth="2"
                        />
                        <text x="110" y="90" fontSize="13" fontFamily="monospace" fill="#fcd34d">
                          Living 7.4m x 6.5m
                        </text>
                        <text x="320" y="85" fontSize="13" fontFamily="monospace" fill="#fcd34d">
                          Kitchen
                        </text>
                        <text x="85" y="195" fontSize="12" fontFamily="monospace" fill="#fcd34d">
                          Master Bed
                        </text>
                        <text x="300" y="195" fontSize="12" fontFamily="monospace" fill="#fcd34d">
                          Bed 2 + Bath
                        </text>
                      </svg>

                      <div className="text-[10px] font-mono text-slate-400 border-t border-slate-700 pt-1">
                        Compatible: CubiCasa, Magicplan, Matterport, iGUIDE, LiDAR
                      </div>
                    </div>
                  </div>

                  <div
                    style={{ left: `${sliderPos}%` }}
                    className="absolute top-0 bottom-0 -ml-4 w-8 flex items-center justify-center pointer-events-none"
                  >
                    <div className="w-8 h-8 rounded-full bg-blue-600 text-white shadow-lg border-2 border-white flex items-center justify-center text-xs font-bold">
                      ↔
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Supported Scan Platforms Strip */}
      <section className="bg-slate-900 text-white py-5 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
            Supported B2B Input Formats:
          </span>
          <div className="flex flex-wrap gap-2.5 text-xs font-semibold">
            {[
              'CubiCasa Raw Data',
              'Magicplan DXF / PDF',
              'Matterport TruePlan',
              'iGUIDE Exports',
              'Mobile LiDAR Scans',
              'AutoCAD (.DWG / .DXF)',
            ].map((item) => (
              <span
                key={item}
                className="px-3 py-1 rounded bg-slate-800 border border-slate-700 text-slate-200 flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* B2B Services Section */}
      <section id="services" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-700 mb-1.5">
            100% B2B Drafting Services
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950">
            White-Label 2D Floor Plan & CAD Production
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            We do not take individual homeowner orders. Our team works exclusively with companies, platforms, and agencies needing reliable daily floor plan drafting.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: '2D Real Estate Marketing Plans',
              desc: 'Clean black-and-white or full-color furnished 2D floor plans matched to your exact company brand template, fonts, and color codes.',
              points: [
                '300 DPI Print PDF, JPG & PNG',
                'Custom Brand Header & Watermark',
                'Metric (m²) or Imperial (sq.ft) Labels',
              ],
            },
            {
              title: 'Scan-to-CAD (.DWG / .DXF) Redraw',
              desc: 'We convert CubiCasa, Magicplan, Matterport, and LiDAR exports into clean, 1:1 scaled, multi-layered AutoCAD files.',
              points: [
                'Editable AutoCAD .DWG & .DXF',
                'Organized AIA / ISO Layer Standards',
                'Accurate Wall Thicknesses & Door Swings',
              ],
            },
            {
              title: 'Dedicated Vendor Production Pod',
              desc: 'Scale your drafting capacity without hiring in-house. Get assigned drafters and a QA lead handling 20 to 500+ plans every month.',
              points: [
                'Strict NDA & White-Label Confidentiality',
                '12–24 Hour Guaranteed Turnaround',
                'Consolidated Monthly B2B Invoicing',
              ],
            },
          ].map((srv) => (
            <div
              key={srv.title}
              className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-lg font-bold text-slate-950">{srv.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{srv.desc}</p>
                <ul className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                  {srv.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-2 text-xs text-slate-700">
                      <Check className="w-4 h-4 text-blue-600 shrink-0" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3-Style Deliverable Preview */}
      <section id="styles" className="py-16 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-blue-700 mb-1.5">
                Standardized Output Styles
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950">
                Preview Our 2D Deliverable Formats
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { id: 'marketing', label: '1. Color Textured + Furniture' },
                { id: 'bw', label: '2. Clean B&W Marketing' },
                { id: 'cad', label: '3. AutoCAD Vector (.DWG)' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveStyle(tab.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition ${
                    activeStyle === tab.id
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div
            className={`rounded-2xl border p-5 sm:p-8 ${
              activeStyle === 'cad'
                ? 'bg-[#0b192c] border-blue-900 text-blue-100'
                : 'bg-slate-50 border-slate-200 text-slate-900'
            }`}
          >
            <div className="w-full overflow-x-auto">
              <svg viewBox="0 0 720 260" className="w-full min-w-[560px] h-auto max-h-[290px]">
                {activeStyle === 'cad' && (
                  <g stroke="#1e3a5f" strokeWidth="0.7">
                    {Array.from({ length: 18 }).map((_, i) => (
                      <line key={`v-${i}`} x1={i * 40} y1="0" x2={i * 40} y2="260" />
                    ))}
                    {Array.from({ length: 7 }).map((_, i) => (
                      <line key={`h-${i}`} x1="0" y1={i * 40} x2="720" y2={i * 40} />
                    ))}
                  </g>
                )}

                <rect
                  x="40"
                  y="24"
                  width="640"
                  height="210"
                  fill={
                    activeStyle === 'marketing'
                      ? '#fefce8'
                      : activeStyle === 'cad'
                      ? '#0f2542'
                      : '#ffffff'
                  }
                  stroke={activeStyle === 'cad' ? '#38bdf8' : '#0f172a'}
                  strokeWidth="6"
                />

                <rect
                  x="43"
                  y="27"
                  width="260"
                  height="204"
                  fill={activeStyle === 'marketing' ? '#fef9c3' : 'none'}
                  stroke={activeStyle === 'cad' ? '#38bdf8' : '#0f172a'}
                  strokeWidth="3"
                />
                <rect
                  x="303"
                  y="27"
                  width="180"
                  height="120"
                  fill={activeStyle === 'marketing' ? '#f1f5f9' : 'none'}
                  stroke={activeStyle === 'cad' ? '#38bdf8' : '#0f172a'}
                  strokeWidth="3"
                />
                <rect
                  x="483"
                  y="27"
                  width="194"
                  height="204"
                  fill={activeStyle === 'marketing' ? '#eff6ff' : 'none'}
                  stroke={activeStyle === 'cad' ? '#38bdf8' : '#0f172a'}
                  strokeWidth="3"
                />

                {activeStyle !== 'cad' && (
                  <g
                    fill={activeStyle === 'marketing' ? '#cbd5e1' : '#f1f5f9'}
                    stroke="#334155"
                    strokeWidth="1.5"
                  >
                    <rect x="70" y="55" width="110" height="36" rx="3" />
                    <rect x="80" y="115" width="90" height="42" rx="2" />
                    <rect x="335" y="75" width="115" height="30" rx="2" />
                    <rect x="520" y="55" width="95" height="70" rx="3" />
                  </g>
                )}

                <g
                  textAnchor="middle"
                  fill={activeStyle === 'cad' ? '#e0f2fe' : '#0f172a'}
                  fontWeight="700"
                  fontSize="12"
                >
                  <text x="173" y="205">LIVING / LOUNGE</text>
                  <text x="393" y="58">KITCHEN</text>
                  <text x="393" y="198">BATH & HALL</text>
                  <text x="580" y="175">BEDROOM SUITE</text>
                </g>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* B2B Volume Pricing ($5 - $9) */}
      <section id="pricing" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-700 mb-1.5">
            Transparent B2B Volume Pricing
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950">
            Simple Flat-Rate Tiers Under $10 / Plan
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            No hidden setup fees. Choose a monthly volume tier based on your company’s floor plan pipeline.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {b2bTiers.map((tier) => (
            <div
              key={tier.name}
              className={`rounded-2xl p-6 sm:p-8 flex flex-col justify-between border ${
                tier.highlight
                  ? 'bg-slate-950 text-white border-slate-900 shadow-xl'
                  : 'bg-white text-slate-900 border-slate-200'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded ${
                      tier.highlight
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {tier.badge}
                  </span>
                  <span
                    className={`text-xs font-semibold ${
                      tier.highlight ? 'text-emerald-400' : 'text-emerald-700'
                    }`}
                  >
                    {tier.turnaround}
                  </span>
                </div>

                <h3 className="text-xl font-bold">{tier.name}</h3>
                <p
                  className={`text-xs font-medium mt-1 ${
                    tier.highlight ? 'text-slate-400' : 'text-slate-500'
                  }`}
                >
                  {tier.volume}
                </p>

                <div className="my-6 pb-6 border-b border-current/10 flex items-baseline gap-2">
                  <span className="text-4xl font-extrabold">{tier.price}</span>
                  <span
                    className={`text-xs ${
                      tier.highlight ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    {tier.unit}
                  </span>
                </div>

                <ul className="space-y-3">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-xs sm:text-sm">
                      <Check
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          tier.highlight ? 'text-blue-400' : 'text-blue-600'
                        }`}
                      />
                      <span className={tier.highlight ? 'text-slate-200' : 'text-slate-700'}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#partner"
                onClick={() => setSelectedTier(`${tier.name} (${tier.price} / plan)`)}
                className={`mt-8 w-full py-3 rounded-lg text-xs sm:text-sm font-semibold text-center transition block ${
                  tier.highlight
                    ? 'bg-blue-600 hover:bg-blue-500 text-white'
                    : 'bg-slate-900 hover:bg-blue-700 text-white'
                }`}
              >
                Select {tier.name}
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Working B2B Partner & Free Sample Form */}
      <section id="partner" className="py-16 bg-slate-900 text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-1.5">
              Vendor & Agency Onboarding
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              Request a Free Sample Test or B2B Account
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              Send us a sample scan link (Google Drive, Dropbox, Matterport, or CubiCasa link) and we will draft it free in your brand style within 24 hours.
            </p>
          </div>

          <div className="bg-white text-slate-900 rounded-2xl p-6 sm:p-8 shadow-xl">
            {submitted ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-bold text-slate-950">
                  Free Sample Request Sent to partner@norddraft.tech
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  We have received your B2B request and dispatched a notification directly to{' '}
                  <span className="font-semibold text-blue-700">partner@norddraft.tech</span>. Our team will reply within 2 business hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-2 px-4 py-2 rounded-lg text-xs font-semibold bg-slate-900 text-white"
                >
                  Send Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                {errorMsg && (
                  <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
                    {errorMsg}
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Henrik Lindqvist"
                      value={formData.contactName}
                      onChange={(e) =>
                        setFormData({ ...formData, contactName: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs sm:text-sm focus:outline-none focus:border-blue-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Company Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. NordHaus PropTech"
                      value={formData.companyName}
                      onChange={(e) =>
                        setFormData({ ...formData, companyName: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs sm:text-sm focus:outline-none focus:border-blue-600"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Company Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="name@company.com"
                      value={formData.workEmail}
                      onChange={(e) =>
                        setFormData({ ...formData, workEmail: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs sm:text-sm focus:outline-none focus:border-blue-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Selected Volume Tier
                    </label>
                    <select
                      value={selectedTier}
                      onChange={(e) => setSelectedTier(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs sm:text-sm bg-white focus:outline-none focus:border-blue-600"
                    >
                      <option>Starter B2B ($9 / plan • 20–99/mo)</option>
                      <option>Growth Partner ($7 / plan • 100–499/mo)</option>
                      <option>Enterprise Vendor ($5 / plan • 500+/mo)</option>
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Primary Scan / Input Source
                    </label>
                    <select
                      value={formData.scanPlatform}
                      onChange={(e) =>
                        setFormData({ ...formData, scanPlatform: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs sm:text-sm bg-white focus:outline-none focus:border-blue-600"
                    >
                      <option>CubiCasa / Magicplan</option>
                      <option>Matterport / iGUIDE</option>
                      <option>Mobile LiDAR / Field Sketches</option>
                      <option>PDF / AutoCAD (.DWG) Redraw</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Sample Scan Link (Drive / Dropbox / Matterport)
                    </label>
                    <input
                      type="text"
                      placeholder="https://drive.google.com/..."
                      value={formData.sampleLink}
                      onChange={(e) =>
                        setFormData({ ...formData, sampleLink: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs sm:text-sm focus:outline-none focus:border-blue-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Brand Style or CAD Requirements
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Tell us about your preferred floor plan colors, DWG layer standards, or turnaround SLA..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-xs sm:text-sm focus:outline-none focus:border-blue-600"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSending}
                  className="w-full py-3.5 rounded-lg bg-slate-950 hover:bg-blue-700 disabled:bg-slate-400 text-white text-sm font-semibold transition flex items-center justify-center gap-2"
                >
                  {isSending ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending to partner@norddraft.tech...
                    </>
                  ) : (
                    'Request Free Sample & B2B Onboarding'
                  )}
                </button>

                <p className="text-[11px] text-center text-slate-500">
                  Direct Partner Desk:{' '}
                  <a href="mailto:partner@norddraft.tech" className="font-semibold text-slate-700">
                    partners@norddraft.tech
                  </a>{' '}
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2.5 text-white">
            <div className="w-7 h-7 rounded bg-blue-600 flex items-center justify-center font-bold text-xs">
              N2D
            </div>
            <span className="font-bold text-sm">NordDraft 2D (norddraft.tech)</span>
            <span className="text-slate-500 hidden md:inline">
              • B2B 2D Floor Plan & CAD Drafting Partner
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a href="mailto:partner@norddraft.tech" className="hover:text-white">
              partners@norddraft.tech
            </a>
            <a href="mailto:support@norddraft.tech" className="hover:text-white">
              support@norddraft.tech
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}