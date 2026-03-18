"use client";

import { useState } from "react";
import { Search, BrainCircuit, Sparkles, BookOpen, Loader2 } from "lucide-react";
import { searchLibrary } from "../actions";

export default function Library() {
  const [query, setQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const handleSearch = async (overrideQuery?: string) => {
    const q = overrideQuery || query;
    if (!q.trim()) return;
    
    setQuery(q);
    setIsSearching(true);
    setResult(null);
    const resultObj = await searchLibrary(q);
    setResult(resultObj.text);
    setIsSearching(false);
  };

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500 min-h-screen flex flex-col">
      <header className="text-center pt-24 pb-12">
        <div className="w-16 h-16 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <BrainCircuit className="w-8 h-8 text-indigo-400" />
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-white mb-4">The Library</h1>
        <p className="text-neutral-400 text-lg">Your second brain. Ask anything about your past logs.</p>
      </header>

      {/* RAG Search Engine */}
      <div className="relative max-w-2xl mx-auto w-full group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-neutral-500 group-focus-within:text-indigo-400 transition-colors" />
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') handleSearch(); }}
          placeholder="e.g. How did I fix the connection draining issue in Kubernetes?"
          className="block w-full pl-12 pr-16 py-4 bg-neutral-900/60 border border-neutral-800 rounded-full text-neutral-100 placeholder-neutral-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all shadow-xl backdrop-blur-sm tracking-wide text-lg"
        />
        <div className="absolute inset-y-0 right-2 pr-2 flex items-center">
          <button 
             onClick={() => handleSearch()}
             disabled={isSearching}
             className="bg-indigo-500/10 p-2 rounded-full hover:bg-indigo-500/20 transition-colors disabled:opacity-50"
          >
            {isSearching ? <Loader2 className="h-5 w-5 text-indigo-400 animate-spin" /> : <Sparkles className="h-5 w-5 text-indigo-400" />}
          </button>
        </div>
      </div>

      {result && (
        <div className="max-w-2xl mx-auto w-full mt-8 bg-indigo-500/5 border border-indigo-500/20 rounded-2xl p-8 whitespace-pre-wrap leading-relaxed text-neutral-200">
           {result}
        </div>
      )}

      {!result && !isSearching && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto w-full mt-12 text-sm p-4">
          <span className="text-neutral-500 uppercase tracking-widest font-bold text-xs mb-2 col-span-full">Suggested Queries</span>
          {[
            "Summarize my CKA progress.",
            "List all technical hurdles from last week.",
            "Find the kubernetes proxy configuration command.",
            "When did I last review the DevOps handbook?"
          ].map((suggestion, i) => (
            <button
              key={i}
              onClick={() => handleSearch(suggestion)}
              className="text-left bg-neutral-900 border border-neutral-800 px-4 py-3 rounded-xl text-neutral-400 hover:text-white hover:border-indigo-500/50 transition-colors flex gap-3"
            >
              <BookOpen className="w-4 h-4 flex-shrink-0 mt-0.5 text-indigo-400/50" />
              <span>{suggestion}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
