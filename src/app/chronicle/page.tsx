"use client";

import { useState } from "react";
import { Send, FileText, CheckCircle2, Loader2, Sparkles } from "lucide-react";
import { saveQuickLog, triggerEveningReview } from "../actions";

export default function Chronicle() {
  const [content, setContent] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [isReviewing, setIsReviewing] = useState(false);
  const [reviewResult, setReviewResult] = useState<any>(null);

  const days = ["Today", "Yesterday", "Oct 22", "Oct 21"];
  const [activeDay, setActiveDay] = useState(0);

  const handleReview = async () => {
    try {
      if (content.trim()) {
        setIsSaving(true);
        await saveQuickLog(content);
        setIsSaving(false);
        setContent("");
      }
      
      setIsReviewing(true);
      const result = await triggerEveningReview();
      if (result.briefing) {
          setReviewResult(result.briefing);
      } else {
          setReviewResult(result.message || result.error || "Review complete but no briefing found.");
      }
    } catch (error) {
       console.error(error);
       setReviewResult("An error occurred. Check browser console.");
    } finally {
      setIsReviewing(false);
      setIsSaving(false);
    }
  };

  return (
    <div className="flex h-full animate-in fade-in duration-500">
      <div className="w-64 border-r border-neutral-800 bg-neutral-900/20 hidden lg:block p-4 overflow-y-auto">
        <h3 className="text-sm font-bold tracking-wider text-neutral-500 mb-4 px-2">RECENT ENTRIES</h3>
        <div className="space-y-1">
          {days.map((day, i) => (
            <button
              key={i}
              onClick={() => setActiveDay(i)}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                activeDay === i
                  ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/20"
                  : "text-neutral-400 hover:bg-neutral-800/50 hover:text-neutral-200"
              }`}
            >
              {day}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 max-w-4xl mx-auto p-8 flex flex-col pt-12 md:pt-24 min-h-screen">
        <div className="flex items-center gap-3 text-neutral-400 mb-8 font-mono text-sm uppercase tracking-widest pl-2">
          <FileText className="w-5 h-5 text-indigo-400" />
          <span>{days[activeDay]}</span>
        </div>

        {reviewResult ? (
            <div className="flex-1 w-full bg-indigo-500/5 border border-indigo-500/20 rounded-2xl p-6 text-neutral-200 text-lg leading-relaxed whitespace-pre-wrap font-sans">
                <h3 className="text-indigo-400 flex items-center gap-2 font-bold mb-4">
                    <Sparkles className="w-5 h-5" /> AI Evening Briefing
                </h3>
                {reviewResult}
            </div>
        ) : (
            <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Start writing your daily log... (Markdown supported)"
                className="flex-1 w-full bg-transparent border-none outline-none resize-none text-neutral-200 text-lg leading-relaxed font-sans placeholder-neutral-700"
                spellCheck="false"
            ></textarea>
        )}

        {activeDay === 0 && !reviewResult && (
          <div className="flex justify-between items-center py-6 border-t border-neutral-800/50 mt-8">
            <span className="text-neutral-500 text-sm flex gap-2 items-center">
              {isSaving ? (
                <Loader2 className="w-4 h-4 animate-spin text-indigo-500" /> 
              ) : (
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              )}
               {isSaving ? 'Saving...' : 'Auto-saved'}
            </span>
            <button 
                onClick={handleReview}
                disabled={isReviewing}
                className="bg-indigo-500 hover:bg-indigo-600 active:scale-95 text-white flex items-center gap-2 px-6 py-2.5 rounded-xl font-medium transition-all shadow-lg shadow-indigo-500/20 disabled:opacity-50"
            >
              {isReviewing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              {isReviewing ? "Generating Review..." : "Evening Review"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
