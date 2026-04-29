import { Canvas } from '@react-three/fiber';
import { ModuleOrbs } from '../components/three/ModuleOrbs';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  return (
    <div className="flex h-screen bg-[#000000] text-white font-sans overflow-hidden">
      
      {/* Sidebar */}
      <aside className="w-64 glass-card m-4 flex flex-col justify-between border-white/5">
        <div>
          <div className="flex items-center space-x-3 px-6 py-8 border-b border-white/5">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-sm shadow-[0_0_15px_rgba(10,132,255,0.4)]">
              R
            </div>
            <span className="text-xl font-bold tracking-tight">RegIQ</span>
          </div>
          <nav className="p-4 space-y-2">
            <Link to="/dashboard" className="block px-4 py-3 rounded-lg bg-white/10 text-white font-medium border border-white/5">
              Overview
            </Link>
            <Link to="/submissions" className="block px-4 py-3 rounded-lg text-white/60 hover:bg-white/5 hover:text-white transition-colors">
              Submissions
            </Link>
            <Link to="/guidelines" className="block px-4 py-3 rounded-lg text-white/60 hover:bg-white/5 hover:text-white transition-colors">
              Regulatory Corpus
            </Link>
            <Link to="/audit" className="block px-4 py-3 rounded-lg text-white/60 hover:bg-white/5 hover:text-white transition-colors">
              Audit Trail
            </Link>
          </nav>
        </div>
        <div className="p-4 border-t border-white/5">
          <div className="flex items-center space-x-3 px-4 py-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500" />
            <div>
              <p className="text-sm font-medium">Dr. Sarah Chen</p>
              <p className="text-xs text-white/40">Medical Writer</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="flex justify-between items-end mb-10">
          <div>
            <h1 className="text-3xl font-bold tracking-tight mb-2">Active Submissions</h1>
            <p className="text-white/50">Manage and draft your regulatory dossiers.</p>
          </div>
          <button className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-full font-medium transition-colors shadow-[0_0_20px_rgba(10,132,255,0.3)]">
            + New Submission
          </button>
        </header>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          {[
            { label: 'Active Drafts', value: '3', color: 'from-blue-500/20 to-transparent', border: 'border-blue-500/30' },
            { label: 'Avg Compliance', value: '84%', color: 'from-green-500/20 to-transparent', border: 'border-green-500/30' },
            { label: 'Pending AI Tasks', value: '1', color: 'from-purple-500/20 to-transparent', border: 'border-purple-500/30' },
            { label: 'Upcoming Deadlines', value: '1', color: 'from-orange-500/20 to-transparent', border: 'border-orange-500/30' }
          ].map((stat, i) => (
            <div key={i} className={`glass-card p-6 border-t-2 ${stat.border} bg-gradient-to-b ${stat.color}`}>
              <p className="text-white/50 text-sm font-medium mb-2">{stat.label}</p>
              <p className="text-3xl font-bold">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Submissions & 3D Visualizer Split */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Submission List (2/3 width) */}
          <div className="lg:col-span-2 space-y-4">
            
            {/* Example Submission Card */}
            <div className="glass-card p-6 flex items-center justify-between group interactive-element cursor-pointer">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider bg-blue-500/20 text-blue-400 rounded-md border border-blue-500/30">NDA</span>
                  <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider bg-white/10 text-white/70 rounded-md">FDA 🇺🇸</span>
                </div>
                <h3 className="text-xl font-bold mb-1 group-hover:text-blue-400 transition-colors">Keytruda (Pembrolizumab)</h3>
                <p className="text-sm text-white/50">Melanoma indication expansion</p>
              </div>
              
              {/* Compliance Badge */}
              <div className="mx-8 text-center">
                <div className="text-2xl font-mono text-green-400 font-bold drop-shadow-[0_0_10px_rgba(48,209,88,0.5)]">84</div>
                <div className="text-[10px] uppercase tracking-wider text-white/40">Score</div>
              </div>

              {/* Module Status Dots */}
              <div className="flex space-x-2">
                <div className="w-3 h-3 rounded-full bg-white/20" title="M1: Empty" />
                <div className="w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(10,132,255,0.8)] animate-pulse" title="M2: AI Generating" />
                <div className="w-3 h-3 rounded-full bg-orange-500" title="M3: Draft" />
                <div className="w-3 h-3 rounded-full bg-purple-500" title="M4: In Review" />
                <div className="w-3 h-3 rounded-full bg-green-500 shadow-[0_0_8px_rgba(48,209,88,0.8)]" title="M5: Approved" />
              </div>
            </div>

             {/* Example Submission Card 2 */}
             <div className="glass-card p-6 flex items-center justify-between group interactive-element cursor-pointer">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider bg-purple-500/20 text-purple-400 rounded-md border border-purple-500/30">MAA</span>
                  <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider bg-white/10 text-white/70 rounded-md">EMA 🇪🇺</span>
                </div>
                <h3 className="text-xl font-bold mb-1 group-hover:text-blue-400 transition-colors">Project Nova</h3>
                <p className="text-sm text-white/50">Gene therapy for SMA</p>
              </div>
              
              <div className="mx-8 text-center">
                <div className="text-2xl font-mono text-orange-400 font-bold drop-shadow-[0_0_10px_rgba(255,159,10,0.5)]">62</div>
                <div className="text-[10px] uppercase tracking-wider text-white/40">Score</div>
              </div>

              <div className="flex space-x-2">
                <div className="w-3 h-3 rounded-full bg-white/20" />
                <div className="w-3 h-3 rounded-full bg-white/20" />
                <div className="w-3 h-3 rounded-full bg-orange-500" />
                <div className="w-3 h-3 rounded-full bg-white/20" />
                <div className="w-3 h-3 rounded-full bg-white/20" />
              </div>
            </div>

          </div>

          {/* 3D Module Visualizer (1/3 width) */}
          <div className="lg:col-span-1 glass-card border-white/10 relative overflow-hidden flex flex-col">
            <div className="p-6 border-b border-white/5 bg-white/5 z-10">
              <h3 className="font-bold">Live Module Status</h3>
              <p className="text-xs text-white/50">Keytruda (Pembrolizumab)</p>
            </div>
            <div className="flex-1 min-h-[400px] w-full relative">
              <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
                <ModuleOrbs />
              </Canvas>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
