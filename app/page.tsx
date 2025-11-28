import React from 'react';
import { 
  Phone, Globe, Mic, ShieldCheck, Activity, Clock, ChevronRight, Mail, MapPin, 
  CheckSquare, Server, Truck, FileText, Users, Cpu, Radio, BarChart3, Layers 
} from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-gray-200">
      
      {/* Top Utility Bar */}
      <div className="bg-slate-900 text-slate-300 text-xs py-2 border-b border-slate-800">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center gap-2 hover:text-white cursor-pointer transition"><Phone className="h-3 w-3" /> +1 (800) 909-0000</span>
            <span className="flex items-center gap-2 hover:text-white cursor-pointer transition"><Mail className="h-3 w-3" /> dispatch@apexservices.com</span>
          </div>
          <div className="hidden md:flex items-center space-x-6">
            <span className="flex items-center gap-1"><ShieldCheck className="h-3 w-3 text-blue-500" /> ISO 9001:2015</span>
            <span>HIPAA Compliant</span>
            <span className="text-white font-semibold cursor-pointer hover:text-blue-400 transition">Client Portal Login</span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="border-b border-gray-200 bg-white sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-slate-900 p-2 rounded-sm">
              <Activity className="text-white h-6 w-6" />
            </div>
            <div className="leading-tight">
              <h1 className="text-lg font-bold tracking-tight text-slate-900 uppercase">Apex<span className="text-slate-500">Global</span></h1>
              <p className="text-[10px] text-slate-500 tracking-widest uppercase">Logistics & BPO</p>
            </div>
          </div>
          
          <div className="hidden lg:flex items-center space-x-8 text-sm font-medium text-gray-600">
            <a href="#solutions" className="hover:text-slate-900 transition-colors">Capabilities</a>
            <a href="#tech" className="hover:text-slate-900 transition-colors">Technology</a>
            <a href="#industries" className="hover:text-slate-900 transition-colors">Industries</a>
            <a href="#compliance" className="hover:text-slate-900 transition-colors">Compliance</a>
          </div>

          <button className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-2.5 text-sm font-semibold rounded-sm transition-colors border-2 border-transparent hover:border-slate-900">
            Request Proposal
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-slate-50 py-24 lg:py-32 border-b border-gray-200">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl">
            <div className="flex items-center gap-2 mb-4">
              <span className="h-px w-8 bg-blue-700"></span>
              <h5 className="text-blue-700 font-bold tracking-widest uppercase text-xs">Critical Infrastructure Services</h5>
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
              Precision Logistics & <br />
              Enterprise Communication.
            </h1>
            <p className="text-lg text-slate-600 mb-8 max-w-2xl leading-relaxed">
              We provide mission-critical dispatch, linguistic support, and BPO services. 
              Acting as the central nervous system for supply chains, emergency response, and corporate operations.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-blue-700 hover:bg-blue-800 text-white px-8 py-3.5 text-sm font-bold uppercase tracking-wide rounded-sm transition flex items-center justify-center gap-2 shadow-lg shadow-blue-900/10">
                View Service Capabilities <ChevronRight className="h-4 w-4" />
              </button>
              <button className="bg-white border border-gray-300 hover:bg-gray-50 text-slate-700 px-8 py-3.5 text-sm font-bold uppercase tracking-wide rounded-sm transition">
                Talk to Sales
              </button>
            </div>
          </div>
        </div>
        
        {/* Background Element */}
        <div className="absolute right-0 top-0 h-full w-1/3 hidden lg:flex border-l border-gray-200">
  <img
    src="/hero.jpg"
    alt="Hero"
    className="h-full w-full object-cover"
  />
</div>



      </section>

      {/* Metrics Bar */}
      <div className="bg-slate-900 text-white py-12 border-b-4 border-blue-700">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-slate-700">
            <div className="px-6">
              <div className="text-3xl font-bold text-blue-400">99.99%</div>
              <div className="text-xs text-slate-400 uppercase tracking-wider mt-1">Uptime SLA</div>
            </div>
            <div className="px-6">
              <div className="text-3xl font-bold text-blue-400">2M+</div>
              <div className="text-xs text-slate-400 uppercase tracking-wider mt-1">Dispatches Annually</div>
            </div>
            <div className="px-6">
              <div className="text-3xl font-bold text-blue-400">24/7/365</div>
              <div className="text-xs text-slate-400 uppercase tracking-wider mt-1">Operations Center</div>
            </div>
            <div className="px-6">
              <div className="text-3xl font-bold text-blue-400">SOC 2</div>
              <div className="text-xs text-slate-400 uppercase tracking-wider mt-1">Type II Certified</div>
            </div>
          </div>
        </div>
      </div>

      {/* EXPANDED Service Lines */}
      <section id="solutions" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-gray-100 pb-4">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">Operational Divisions</h2>
              <p className="text-slate-500 mt-2 max-w-xl">
                Deploying specialized teams and technology to manage complex workflows.
              </p>
            </div>
            <a href="#" className="text-blue-700 font-semibold text-sm hover:underline mt-4 md:mt-0 flex items-center gap-1">
              Download Full Service Catalog <FileText className="h-4 w-4"/>
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-px bg-gray-200 border border-gray-200 shadow-sm">
            
            {/* 1. Language */}
            <div className="bg-white p-10 hover:bg-gray-50 transition duration-200 group">
              <Globe className="h-10 w-10 text-slate-800 mb-6 group-hover:text-blue-700 transition-colors" />
              <h3 className="text-xl font-bold text-slate-900 mb-3">Language Interpretation</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                Certified medical (HIPAA) and legal interpreters via OPI and VRI. Supporting 200+ languages.
              </p>
              <ul className="text-sm text-slate-500 space-y-2">
                <li className="flex items-center"><CheckSquare className="h-3.5 w-3.5 mr-2 text-blue-700" /> Rare Dialect Support</li>
                <li className="flex items-center"><CheckSquare className="h-3.5 w-3.5 mr-2 text-blue-700" />  15s Connect Time</li>
              </ul>
            </div>

            {/* 2. Dispatch */}
            <div className="bg-white p-10 hover:bg-gray-50 transition duration-200 group">
              <Truck className="h-10 w-10 text-slate-800 mb-6 group-hover:text-blue-700 transition-colors" />
              <h3 className="text-xl font-bold text-slate-900 mb-3">Freight & Fleet Dispatch</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                Centralized dispatching for trucking, field service, and last-mile delivery. 
              </p>
              <ul className="text-sm text-slate-500 space-y-2">
                <li className="flex items-center"><CheckSquare className="h-3.5 w-3.5 mr-2 text-blue-700" /> Route Optimization</li>
                <li className="flex items-center"><CheckSquare className="h-3.5 w-3.5 mr-2 text-blue-700" /> Driver Tracking (ELD)</li>
              </ul>
            </div>

            {/* 3. BPO */}
            <div className="bg-white p-10 hover:bg-gray-50 transition duration-200 group">
              <Mic className="h-10 w-10 text-slate-800 mb-6 group-hover:text-blue-700 transition-colors" />
              <h3 className="text-xl font-bold text-slate-900 mb-3">Corporate BPO</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                Scalable answering services and Tier-1 technical support acting as a seamless extension of HQ.
              </p>
              <ul className="text-sm text-slate-500 space-y-2">
                <li className="flex items-center"><CheckSquare className="h-3.5 w-3.5 mr-2 text-blue-700" /> Omni-channel Support</li>
                <li className="flex items-center"><CheckSquare className="h-3.5 w-3.5 mr-2 text-blue-700" /> CRM Integration</li>
              </ul>
            </div>

            {/* 4. Telematics (New) */}
            <div className="bg-white p-10 hover:bg-gray-50 transition duration-200 group">
              <Radio className="h-10 w-10 text-slate-800 mb-6 group-hover:text-blue-700 transition-colors" />
              <h3 className="text-xl font-bold text-slate-900 mb-3">Remote Monitoring</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                Live monitoring of alarm systems, cold-chain logistics sensors, and facility security feeds.
              </p>
              <ul className="text-sm text-slate-500 space-y-2">
                <li className="flex items-center"><CheckSquare className="h-3.5 w-3.5 mr-2 text-blue-700" /> Incident Escalation</li>
                <li className="flex items-center"><CheckSquare className="h-3.5 w-3.5 mr-2 text-blue-700" /> Asset Protection</li>
              </ul>
            </div>

             {/* 5. Back Office (New) */}
             <div className="bg-white p-10 hover:bg-gray-50 transition duration-200 group">
              <Layers className="h-10 w-10 text-slate-800 mb-6 group-hover:text-blue-700 transition-colors" />
              <h3 className="text-xl font-bold text-slate-900 mb-3">Claims & Admin</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                High-volume data entry, insurance claims processing, and billing audit services.
              </p>
              <ul className="text-sm text-slate-500 space-y-2">
                <li className="flex items-center"><CheckSquare className="h-3.5 w-3.5 mr-2 text-blue-700" /> 99% Accuracy Guarantee</li>
                <li className="flex items-center"><CheckSquare className="h-3.5 w-3.5 mr-2 text-blue-700" /> Overnight Processing</li>
              </ul>
            </div>

             {/* 6. Crisis Management (New) */}
             <div className="bg-white p-10 hover:bg-gray-50 transition duration-200 group">
              <Activity className="h-10 w-10 text-slate-800 mb-6 group-hover:text-blue-700 transition-colors" />
              <h3 className="text-xl font-bold text-slate-900 mb-3">Crisis Response</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                Emergency hotlines for natural disasters, product recalls, and utility outages.
              </p>
              <ul className="text-sm text-slate-500 space-y-2">
                <li className="flex items-center"><CheckSquare className="h-3.5 w-3.5 mr-2 text-blue-700" /> 1-Hour Setup Time</li>
                <li className="flex items-center"><CheckSquare className="h-3.5 w-3.5 mr-2 text-blue-700" /> Surge Capacity</li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* NEW SECTION: Technology Infrastructure */}
      <section id="tech" className="py-24 bg-slate-900 text-white border-t border-slate-800">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h5 className="text-blue-400 font-bold tracking-widest uppercase text-xs mb-4">The Apex Tech Stack</h5>
              <h2 className="text-3xl lg:text-4xl font-bold text-white leading-tight mb-6">
                Seamless API Integration & <br /> Real-Time Telematics.
              </h2>
              <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                We don't just answer phones; we plug directly into your ERP and Dispatch software. 
                Our systems are compatible with Salesforce, Samsara, SAP, and custom REST APIs.
              </p>
              <div className="grid grid-cols-2 gap-6">
                 <div className="flex flex-col gap-2">
                    <Cpu className="h-8 w-8 text-blue-500" />
                    <h4 className="font-bold">Automated Workflows</h4>
                    <p className="text-sm text-slate-500">Triggers based on GPS location or call status.</p>
                 </div>
                 <div className="flex flex-col gap-2">
                    <Server className="h-8 w-8 text-blue-500" />
                    <h4 className="font-bold">Data Sovereignty</h4>
                    <p className="text-sm text-slate-500">US-based Tier-4 data centers with encryption.</p>
                 </div>
              </div>
            </div>
            {/* Abstract Tech Visual */}
            <div className="relative bg-slate-800 rounded-sm p-8 border border-slate-700">
               <div className="flex justify-between items-center border-b border-slate-600 pb-4 mb-4">
                  <span className="text-xs font-mono text-blue-400">LIVE_STATUS: OPERATIONAL</span>
                  <span className="text-xs font-mono text-slate-500">LATENCY: 12ms</span>
               </div>
               <div className="space-y-4 font-mono text-xs text-slate-300">
                  <div className="flex justify-between">
                    <span> API.Connect(CRM_Endpoints)</span>
                    <span className="text-green-400">SUCCESS</span>
                  </div>
                                    <div className="flex justify-between">
                    <span> Voice.Stream(SIP_Trunk_04)</span>
                    <span className="text-green-400">ESTABLISHED</span>
                  </div>
                  <div className="flex justify-between">
                    <span> Dispatch.Geofence(Fleet_Group_A)</span>
                    <span className="text-blue-400">ACTIVE</span>
                  </div>
                  <div className="flex justify-between">
                    <span> Data.Sync(Salesforce_CRM)</span>
                    <span className="text-green-400">COMPLETE</span>
                  </div>
               </div>
               {/* Visual progress bar representation */}
               <div className="mt-8">
                  <div className="flex justify-between text-[10px] text-slate-500 mb-1 uppercase tracking-widest">
                    <span>System Load</span>
                    <span>34%</span>
                  </div>
                  <div className="h-1 bg-slate-700 w-full">
                    <div className="h-full bg-blue-500 w-1/3"></div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW SECTION: Industries Served */}
      <section id="industries" className="py-24 bg-white border-b border-gray-200">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Sector Expertise</h2>
            <p className="text-slate-600">
              Our operational protocols are tailored to the specific regulatory and speed requirements of high-stakes industries.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="p-6 border border-gray-100 bg-gray-50 rounded-sm">
              <Activity className="h-8 w-8 text-blue-700 mb-4" />
              <h4 className="font-bold text-slate-900 mb-2">Healthcare</h4>
              <p className="text-sm text-slate-600">HIPAA-compliant answering, patient scheduling, and nurse triage support.</p>
            </div>
            <div className="p-6 border border-gray-100 bg-gray-50 rounded-sm">
              <Truck className="h-8 w-8 text-blue-700 mb-4" />
              <h4 className="font-bold text-slate-900 mb-2">Logistics & Freight</h4>
              <p className="text-sm text-slate-600">24/7 Dispatch, driver check-ins, brokerage negotiation support, and claims.</p>
            </div>
            <div className="p-6 border border-gray-100 bg-gray-50 rounded-sm">
              <Users className="h-8 w-8 text-blue-700 mb-4" />
              <h4 className="font-bold text-slate-900 mb-2">Government</h4>
              <p className="text-sm text-slate-600">311 municipal lines, emergency linguistic services, and disaster response.</p>
            </div>
            <div className="p-6 border border-gray-100 bg-gray-50 rounded-sm">
              <Zap className="h-8 w-8 text-blue-700 mb-4" />
              <h4 className="font-bold text-slate-900 mb-2">Utilities & Energy</h4>
              <p className="text-sm text-slate-600">Outage reporting, field technician dispatch, and safety monitoring.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Compliance & Request Form */}
      <section id="compliance" className="bg-slate-50 py-24">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h4 className="text-blue-700 font-bold uppercase tracking-widest text-xs mb-2">The Apex Standard</h4>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Built for High-Compliance Environments.</h2>
              <p className="text-slate-600 mb-6">
                In logistics and emergency contexts, errors are not an option. Our infrastructure is built on redundancy, security, and rigorous operator training.
              </p>
              
              <div className="space-y-6 mt-8">
                <div className="flex gap-4">
                  <div className="bg-white p-3 shadow-sm border border-gray-200 h-fit">
                    <ShieldCheck className="h-6 w-6 text-slate-900" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Security & Encryption</h4>
                    <p className="text-sm text-slate-600 mt-1">Full encryption at rest and in transit. ISO 27001 & SOC 2 Type II Audited.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="bg-white p-3 shadow-sm border border-gray-200 h-fit">
                    <Clock className="h-6 w-6 text-slate-900" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Zero-Downtime Architecture</h4>
                    <p className="text-sm text-slate-600 mt-1">Automatic failover systems ensure your dispatch lines remain open during power outages or ISP failures.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="bg-white p-3 shadow-sm border border-gray-200 h-fit">
                    <BarChart3 className="h-6 w-6 text-slate-900" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Transparent Reporting</h4>
                    <p className="text-sm text-slate-600 mt-1">Real-time access to call logs, recordings, and GPS timestamps via our Client Portal.</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Contact Form */}
            <div className="bg-white p-8 border border-gray-200 shadow-xl shadow-slate-200/50 relative">
              <div className="absolute top-0 left-0 w-full h-1 bg-blue-700"></div>
              <h3 className="text-lg font-bold text-slate-900 mb-6">Request Operational Proposal</h3>
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">First Name</label>
                    <input type="text" className="w-full border border-gray-300 p-2 text-sm focus:outline-none focus:border-blue-700 focus:ring-1 focus:ring-blue-700 transition" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Last Name</label>
                    <input type="text" className="w-full border border-gray-300 p-2 text-sm focus:outline-none focus:border-blue-700 focus:ring-1 focus:ring-blue-700 transition" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Company Email</label>
                  <input type="email" className="w-full border border-gray-300 p-2 text-sm focus:outline-none focus:border-blue-700 focus:ring-1 focus:ring-blue-700 transition" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Service Interest</label>
                  <select className="w-full border border-gray-300 p-2 text-sm focus:outline-none focus:border-blue-700 bg-white">
                    <option>Logistics / Dispatch Services</option>
                    <option>BPO / Call Center Support</option>
                    <option>Interpretation / Linguistics</option>
                    <option>Other / Custom Solution</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Estimated Volume (Monthly)</label>
                  <select className="w-full border border-gray-300 p-2 text-sm focus:outline-none focus:border-blue-700 bg-white">
                    <option>Under 1,000 interactions</option>
                    <option>1,000 - 10,000 interactions</option>
                    <option>10,000+ interactions</option>
                  </select>
                </div>
                <button className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-3 uppercase tracking-wide text-sm mt-4 transition shadow-md">
                  Submit Request
                </button>
                <p className="text-[10px] text-gray-400 text-center mt-4">
                  By submitting this form, you agree to our Privacy Policy. Your data is encrypted.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-16 text-sm border-t-4 border-blue-900">
        <div className="container mx-auto px-6 grid md:grid-cols-4 gap-12">
          <div>
            <h5 className="text-white font-bold uppercase tracking-widest mb-6 flex items-center gap-2">
              <Activity className="h-4 w-4 text-blue-500"/> Apex Global
            </h5>
            <p className="mb-6 leading-relaxed text-xs">
              The premier provider of outsourced dispatch, logistics coordination, and linguistic services.
              Headquartered in Houston, TX with operations globally.
            </p>
            <div className="space-y-3 text-xs">
              <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-slate-500" /> 100 Corporate Drive, Suite 500</p>
              <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-slate-500" /> +1 (800) 909-0000</p>
              <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-slate-500" /> sales@apexservices.com</p>
            </div>
          </div>

          <div>
            <h5 className="text-white font-bold uppercase tracking-widest mb-6">Solutions</h5>
            <ul className="space-y-3 text-xs">
              <li><a href="#" className="hover:text-blue-400 transition">Freight Dispatch</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">Fleet Telematics</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">After-Hours Support</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">Medical Interpretation</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">Claims Processing</a></li>
            </ul>
          </div>

          <div>
            <h5 className="text-white font-bold uppercase tracking-widest mb-6">Company</h5>
            <ul className="space-y-3 text-xs">
              <li><a href="#" className="hover:text-blue-400 transition">About Us</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">Careers</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">Compliance Center</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">System Status</a></li>
            </ul>
          </div>

          <div>
            <h5 className="text-white font-bold uppercase tracking-widest mb-6">Client Portal</h5>
            <p className="mb-4 text-xs">Access real-time usage reports, billing, and call recording archives.</p>
            <div className="flex gap-2">
              <button className="border border-slate-600 text-white px-4 py-2 hover:bg-slate-800 transition text-xs uppercase font-bold w-full">
                Admin Login
              </button>
              <button className="bg-blue-700 text-white px-4 py-2 hover:bg-blue-600 transition text-xs uppercase font-bold w-full">
                Driver App
              </button>
            </div>
          </div>
        </div>
        <div className="container mx-auto px-6 mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-xs">
          <p>© {new Date().getFullYear()} Apex Global Services Inc. All Rights Reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">SLA Agreement</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Icon component stub for 'Zap' if not imported earlier
function Zap({ className }:{className:any}) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
    </svg>
  );
}