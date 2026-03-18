"use client";

import { useState } from "react";
import { Target, Flag, Layers, Plus, Loader2 } from "lucide-react";
import { addYearlyGoal } from "../actions";

export default function Goals() {
  const [isAdding, setIsAdding] = useState(false);
  const [newTarget, setNewTarget] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const handleAddGoal = async () => {
    if (!newTarget.trim()) return;
    setIsSaving(true);
    try {
      await addYearlyGoal(newTarget);
      setNewTarget("");
      setIsAdding(false);
    } catch (error) {
      console.error(error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-12 animate-in slide-in-from-bottom-4 duration-500">
      <header className="flex items-center justify-between border-b border-neutral-800 pb-6">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight mb-2">The North Star</h1>
          <p className="text-neutral-400">Your hierarchical goals: Yearly → Monthly → Weekly.</p>
        </div>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="flex items-center gap-2 bg-neutral-800 hover:bg-neutral-700 text-white px-5 py-2.5 rounded-xl font-medium transition-all"
        >
          <Plus className={`w-5 h-5 transition-transform ${isAdding ? "rotate-45" : ""}`} /> 
          {isAdding ? "Cancel" : "Add Goal"}
        </button>
      </header>

      {/* Add Goal Modal */}
      {isAdding && (
        <section className="bg-indigo-500/10 border border-indigo-500/30 rounded-2xl p-6">
          <h3 className="text-xl font-bold mb-4 text-white">Create New Focus</h3>
          <div className="flex gap-4">
               <input
                type="text"
                autoFocus
                placeholder="e.g. Master system design interviews..."
                className="flex-1 bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3 text-neutral-200 placeholder-neutral-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                value={newTarget}
                onChange={(e) => setNewTarget(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') handleAddGoal() }}
              />
              <button 
                onClick={handleAddGoal} 
                disabled={isSaving}
                className="bg-indigo-500 hover:bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold disabled:opacity-50 flex items-center gap-2"
              >
                {isSaving ? <Loader2 className="w-5 h-5 animate-spin" /> : "Save Target"}
              </button>
          </div>
        </section>
      )}

      {/* Yearly Goals */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <Target className="w-6 h-6 text-purple-400" />
          <h2 className="text-2xl font-semibold text-white">Yearly Focus</h2>
        </div>
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 hover:border-purple-500/50 transition-colors">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-xl font-medium text-white">Transition to Senior SRE</h3>
            <span className="bg-indigo-500/20 text-indigo-300 text-sm px-3 py-1 rounded-full font-medium">IN PROGRESS</span>
          </div>
          <p className="text-neutral-400 mb-6">Master container orchestration, DevOps workflows, and system reliability.</p>
        </div>
      </section>

      {/* Monthly Goals */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <Flag className="w-6 h-6 text-indigo-400" />
          <h2 className="text-2xl font-semibold text-white">Monthly Quests (October)</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { title: "Pass CKA Certification", status: "IN PROGRESS" },
            { title: "Build Internal Developer Platform", status: "PLANNING" },
          ].map((goal, i) => (
            <div key={i} className="bg-neutral-900/50 border border-neutral-800 rounded-2xl p-6 hover:bg-neutral-800/50 transition-colors">
              <h3 className="text-lg font-medium text-white mb-2">{goal.title}</h3>
              <span className="text-xs font-mono bg-neutral-800 text-neutral-300 px-2 py-1 rounded-md">{goal.status}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Weekly Setup */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <Layers className="w-6 h-6 text-emerald-400" />
          <h2 className="text-2xl font-semibold text-white">Weekly Targets</h2>
        </div>
        <div className="bg-neutral-900/40 border border-neutral-800 border-dashed rounded-2xl p-6">
          <ul className="space-y-4">
            {[
              "Complete Mock Exam 1 & 2 for CKA",
              "Read Google SRE Book Chapters 3-4",
              "Implement CI/CD pipeline for the new app"
            ].map((task, i) => (
              <li key={i} className="flex items-center gap-4">
                <input type="checkbox" className="w-5 h-5 rounded border-neutral-600 bg-neutral-800 text-indigo-500 focus:ring-indigo-500" />
                <span className="text-neutral-300 text-lg">{task}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
