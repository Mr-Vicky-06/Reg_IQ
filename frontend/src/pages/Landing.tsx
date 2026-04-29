import { Canvas } from '@react-three/fiber';
import { HeroScene } from '../components/three/HeroScene';
import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <div className="relative min-h-screen bg-black text-white overflow-hidden font-sans">
      
      {/* Absolute Background Canvas for DNA */}
      <div className="absolute inset-0 z-0 opacity-80">
        <Canvas camera={{ position: [0, 0, 15], fov: 45 }}>
          <ambientLight intensity={0.2} />
          <pointLight position={[10, 10, 10]} intensity={2.0} color="#0a84ff" />
          <pointLight position={[-10, -10, -10]} intensity={1.0} color="#ff453a" />
          <HeroScene />
        </Canvas>
      </div>

      {/* Top Navigation */}
      <header className="relative z-10 flex items-center justify-between px-8 py-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center font-bold text-lg shadow-[0_0_20px_rgba(10,132,255,0.4)]">
            R
          </div>
          <span className="text-2xl font-bold tracking-tight">RegIQ</span>
        </div>
        
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-white/60">
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#compliance" className="hover:text-white transition-colors">Compliance</a>
          <a href="#security" className="hover:text-white transition-colors">Security</a>
        </nav>

        <div className="flex items-center space-x-4">
          <Link to="/login" className="text-sm font-medium hover:text-blue-400 transition-colors">
            Sign In
          </Link>
          <Link to="/dashboard" className="glass-card px-5 py-2 text-sm font-medium hover:bg-white/10 transition-colors rounded-full border border-white/20">
            Go to Dashboard
          </Link>
        </div>
      </header>

      {/* Main Hero Content */}
      <main className="relative z-10 flex flex-col items-center justify-center min-h-[80vh] px-6 text-center mt-[-40px] pointer-events-none">
        
        <div className="inline-flex items-center px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-8 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse mr-2"></span>
          Now supporting eCTD v4.0
        </div>

        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter max-w-4xl leading-[1.1] mb-6">
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60">
            Regulatory Intelligence.
          </span>
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">
            Powered by AI.
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-white/50 max-w-2xl mb-12 font-light tracking-wide">
          Draft, validate, and submit pharmaceutical dossiers 10x faster. 
          Grounded in actual FDA and ICH guidelines.
        </p>
        
        <div className="flex items-center space-x-6 pointer-events-auto">
          <Link to="/dashboard" className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-full font-semibold transition-all hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(10,132,255,0.4)]">
            Initialize Workspace
          </Link>
          <button className="px-8 py-4 glass-card text-white rounded-full font-semibold transition-all hover:bg-white/10">
            View Architecture
          </button>
        </div>
      </main>

      {/* Fade out gradient at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black to-transparent z-0 pointer-events-none" />
    </div>
  );
}
