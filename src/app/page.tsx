"use client";

import { useState } from "react";
import { CheckCircle, Clock, Calendar, Zap } from "lucide-react";
import { saveQuickLog } from "./actions";

export default function Dashboard() {
  const [logOpen, setLogOpen] = useState(false);
  const [logContent, setLogContent] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await saveQuickLog(logContent);
      setLogContent("");
      setLogOpen(false);
    } catch (error) {
      console.error(error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500">
      <header className="flex items-center justify-between pb-6 border-b border-neutral-800">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Morning, Rahul</h1>
          <p className="text-neutral-400">Here's your command center for today.</p>
        </div>
        <button
          onClick={() => setLogOpen(true)}
          className="flex items-center gap-2 bg-indigo-500 hover:bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-medium transition-all shadow-lg shadow-indigo-500/20 active:scale-95"
        >
          <Zap className="w-4 h-4" />
          Quick Log
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-neutral-900/40 border border-neutral-800 rounded-2xl p-6 backdrop-blur-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-white flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-emerald-400" />
              Weekly Goal Progress
            </h2>
            <span className="text-sm font-medium text-emerald-400 bg-emerald-400/10 px-3 py-1 rounded-full">
              60% Completed
            </span>
          </div>
          <div className="space-y-4">
            <p className="text-neutral-300 font-medium">Complete CKA Mock Exams 1 & 2</p>
            <div className="w-full bg-neutral-800 rounded-full h-3 max-w-xl">
              <div
                className="bg-gradient-to-r from-emerald-400 to-indigo-500 h-3 rounded-full transition-all duration-1000 ease-out"
                style={{ width: "60%" }}
              ></div>
            </div>
          </div>
        </div>

        <div className="bg-neutral-900/40 border border-neutral-800 rounded-2xl p-6 backdrop-blur-sm">
          <h2 className="text-xl font-semibold text-white flex items-center gap-2 mb-6">
            <Calendar className="w-5 h-5 text-indigo-400" />
            Today's Schedule
          </h2>
          <div className="space-y-4">
            {[
              { time: "10:00 AM", title: "Team Standup", type: "meeting" },
              { time: "11:30 AM", title: "Review IDP PR", type: "work" },
              { time: "02:00 PM", title: "Deep Work: CKA Studies", type: "focus" },
              { time: "05:00 PM", title: "Evening Wrap-up", type: "review" },
            ].map((event, i) => (
              <div key={i} className="flex gap-4 p-3 rounded-xl hover:bg-neutral-800/40 transition-colors">
                <span className="text-neutral-500 text-sm font-mono mt-0.5">{event.time}</span>
                <span className="text-neutral-200 font-medium">{event.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {logOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl w-full max-w-lg shadow-2xl scale-in-center">
            <h3 className="text-2xl font-bold mb-4 text-white">Quick Log</h3>
            <textarea
              className="w-full h-32 bg-neutral-950 border border-neutral-800 rounded-xl p-4 text-neutral-200 placeholder-neutral-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-mono mb-4 resize-none"
              placeholder="What did you solve just now? (Markdown supported)"
              value={logContent}
              onChange={(e) => setLogContent(e.target.value)}
            ></textarea>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setLogOpen(false)}
                className="px-4 py-2 text-neutral-400 hover:text-white transition-colors"
                disabled={isSaving}
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={isSaving}
                className="bg-indigo-500 hover:bg-indigo-600 focus:ring-4 focus:ring-indigo-500/50 text-white px-5 py-2 rounded-xl font-medium transition-all"
              >
                {isSaving ? "Saving..." : "Save Note"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
