import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import { CitationNode } from '../components/editor/CitationNode';
import { ComplianceMark } from '../components/editor/ComplianceMark';
import { Link } from 'react-router-dom';
import { useState } from 'react';

export default function DraftEditor() {
  const [isGenerating, setIsGenerating] = useState(false);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({
        placeholder: 'Begin drafting or use AI to generate content...',
      }),
      CitationNode,
      ComplianceMark,
    ],
    content: `
      <h2>2.5 Clinical Overview</h2>
      <p>This document presents a critical analysis of the clinical data for Pembrolizumab.</p>
    `,
    editorProps: {
      attributes: {
        class: 'prose prose-invert max-w-none focus:outline-none min-h-[500px]',
      },
    },
  });

  const handleAIGenerate = () => {
    setIsGenerating(true);
    // Simulation of streaming...
    setTimeout(() => {
      editor?.commands.insertContent('<p>The safety profile has been established across multiple Phase 3 trials. <span data-type="citation" chunk_id="abc" authority="FDA" doc_id="NDA-202" section="2.7.4"></span></p>');
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <div className="flex h-screen bg-[#000000] text-white overflow-hidden font-sans">
      
      {/* Left Panel: Module Tree Navigation */}
      <aside className="w-64 glass-card m-4 flex flex-col border-white/5">
        <div className="p-4 border-b border-white/5">
          <Link to="/dashboard" className="text-sm text-white/50 hover:text-white flex items-center mb-4">
            ← Back to Dashboard
          </Link>
          <h2 className="font-bold">Keytruda NDA</h2>
          <p className="text-xs text-blue-400">FDA • M2.5 Clinical Overview</p>
        </div>
        
        <div className="p-4 overflow-y-auto space-y-1">
          <div className="text-xs uppercase tracking-wider text-white/40 mb-2 font-bold">Module 2</div>
          <div className="px-3 py-2 rounded-md hover:bg-white/5 text-sm text-white/60 cursor-pointer flex items-center">
            <div className="w-2 h-2 rounded-full bg-green-500 mr-3" /> 2.2 Introduction
          </div>
          <div className="px-3 py-2 rounded-md bg-blue-500/20 text-blue-400 border border-blue-500/30 text-sm cursor-pointer flex items-center">
            <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse mr-3" /> 2.5 Clinical Overview
          </div>
          <div className="px-3 py-2 rounded-md hover:bg-white/5 text-sm text-white/60 cursor-pointer flex items-center">
            <div className="w-2 h-2 rounded-full bg-white/20 mr-3" /> 2.7 Clinical Summary
          </div>
        </div>
      </aside>

      {/* Center: The Paper Editor */}
      <main className="flex-1 my-4 bg-white rounded-xl shadow-[0_0_40px_rgba(255,255,255,0.05)] overflow-hidden flex flex-col relative transition-all">
        {/* Editor Toolbar */}
        <div className="h-14 border-b border-zinc-200 bg-zinc-50 flex items-center px-4 justify-between text-black">
          <div className="flex space-x-2">
            <button className="p-2 hover:bg-zinc-200 rounded font-bold">B</button>
            <button className="p-2 hover:bg-zinc-200 rounded italic">I</button>
            <div className="w-px h-6 bg-zinc-300 mx-2 self-center" />
            <button className="p-2 hover:bg-zinc-200 rounded text-sm font-medium text-red-600">H1</button>
            <button className="p-2 hover:bg-zinc-200 rounded text-sm font-medium">H2</button>
          </div>
          <div>
            <button className="px-4 py-1.5 bg-green-600 text-white rounded-full text-sm font-medium hover:bg-green-700">
              Submit for Approval
            </button>
          </div>
        </div>
        
        {/* Editor Canvas */}
        <div className="flex-1 overflow-y-auto p-12 bg-white text-zinc-900">
          <div className={`max-w-3xl mx-auto ${isGenerating ? 'opacity-50 pointer-events-none' : ''}`}>
            <EditorContent editor={editor} />
          </div>
          
          {/* AI Generating Overlay */}
          {isGenerating && (
            <div className="absolute inset-0 bg-blue-500/5 backdrop-blur-[1px] flex flex-col items-center justify-center z-10 pointer-events-none">
              <div className="w-16 h-16 rounded-full bg-blue-500/20 border-t-2 border-blue-500 animate-spin mb-4" />
              <p className="text-blue-600 font-medium">AI Drafting from RAG sources...</p>
            </div>
          )}
        </div>
      </main>

      {/* Right Panel: AI Co-Pilot */}
      <aside className="w-80 glass-card m-4 flex flex-col border-white/5">
        <div className="p-4 border-b border-white/5 flex items-center justify-between">
          <h2 className="font-bold flex items-center">
            <span className="text-xl mr-2">✨</span> AI Co-Pilot
          </h2>
        </div>
        
        <div className="p-4 flex-1 overflow-y-auto">
          {/* AI Action Button */}
          <button 
            onClick={handleAIGenerate}
            disabled={isGenerating}
            className="w-full py-3 mb-6 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white rounded-lg font-medium shadow-[0_0_15px_rgba(10,132,255,0.4)] transition-all disabled:opacity-50"
          >
            {isGenerating ? 'Generating...' : 'Generate Section Draft'}
          </button>

          <div className="space-y-6">
            {/* Citations Panel */}
            <div>
              <h3 className="text-xs uppercase tracking-wider text-white/40 mb-3 font-bold">Citations in View</h3>
              <div className="p-3 bg-white/5 rounded-lg border border-white/5 text-sm">
                <span className="text-blue-400 font-mono text-xs block mb-1">[FDA NDA-202 §2.7.4]</span>
                <p className="text-white/70 line-clamp-3">"The safety profile is well established. Analysis of 1,200 subjects showed no new safety signals..."</p>
              </div>
            </div>

            {/* Compliance Panel */}
            <div>
              <h3 className="text-xs uppercase tracking-wider text-white/40 mb-3 font-bold">Compliance Checks</h3>
              <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-sm">
                <div className="flex items-center text-red-400 font-bold mb-1">
                  <span className="mr-2">⚠️</span> Blocker Issue
                </div>
                <p className="text-white/70">Missing mandated summary of cardiovascular risk (per FDA Guidance 2018).</p>
                <button className="mt-2 text-xs text-red-400 hover:text-red-300 underline">Apply Fix</button>
              </div>
            </div>
          </div>
        </div>
      </aside>
      
    </div>
  );
}
