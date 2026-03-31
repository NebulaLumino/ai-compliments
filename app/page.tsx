"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";

export default function ComplimentsPage() {
  const [form, setForm] = useState({
    relationshipType: "",
    goal: "",
    recipientPersonality: "",
    specificQuality: "",
    frequency: "",
  });
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    setError("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          input: `**Relationship Type:** ${form.relationshipType || "Not specified"}
**Goal:** ${form.goal || "Not specified"}
**Recipient Personality:** ${form.recipientPersonality || "Not specified"}
**Specific Quality to Celebrate:** ${form.specificQuality || "Not specified"}
**Practice Frequency:** ${form.frequency || "Not specified"}`,
          options: {},
        }),
      });
      if (!res.ok) throw new Error("Generation failed");
      const data = await res.json();
      setOutput(data.output || "");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen text-white" style={{ background: "linear-gradient(135deg, #0a0a0a 0%, #111111 50%, #0a0a0a 100%)" }}>
      <header className="border-b px-6 py-5" style={{ borderColor: "hsl(105, 70%, 40%, 0.3)", backgroundColor: "rgba(0,0,0,0.3)" }}>
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl font-bold" style={{ color: "hsl(105, 70%, 40%)" }}>✨ Compliment Practice Generator</h1>
          <p className="text-gray-400 text-sm mt-1">Learn to give genuine, meaningful compliments that strengthen relationships</p>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <form onSubmit={handleSubmit} className="space-y-5 p-6 rounded-2xl border" style={{ backgroundColor: "rgba(15,15,15,0.8)", borderColor: "rgba(255,255,255,0.08)" }}>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(105, 70%, 40%)" }}>Relationship Type *</label>
                <select name="relationshipType" value={form.relationshipType} onChange={handleChange} required className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-emerald-500/60">
                  <option value="">Select</option>
                  <option value="close-friend">Close Friend</option>
                  <option value="friend">Friend</option>
                  <option value="romantic">Romantic Partner</option>
                  <option value="family">Family Member</option>
                  <option value="colleague">Colleague / Coworker</option>
                  <option value="acquaintance">Acquaintance</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(105, 70%, 40%)" }}>Your Goal *</label>
                <select name="goal" value={form.goal} onChange={handleChange} required className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-emerald-500/60">
                  <option value="">Select</option>
                  <option value="build-friendship">Build a New Friendship</option>
                  <option value="deepen-existing">Deepen an Existing Relationship</option>
                  <option value="confidence">Make Someone Feel Valued</option>
                  <option value="romance">Romantic Interest</option>
                  <option value="professional">Build Professional Rapport</option>
                  <option value="practice">General Practice / Skill Building</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(105, 70%, 40%)" }}>Recipient&apos;s Personality</label>
                <input type="text" name="recipientPersonality" value={form.recipientPersonality} onChange={handleChange} placeholder="e.g., Introverted, creative, sensitive" className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-emerald-500/60" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(105, 70%, 40%)" }}>Specific Quality to Celebrate</label>
                <input type="text" name="specificQuality" value={form.specificQuality} onChange={handleChange} placeholder="e.g., Their creativity, laugh, work ethic" className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-emerald-500/60" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(105, 70%, 40%)" }}>How Often Do You Want to Practice?</label>
                <select name="frequency" value={form.frequency} onChange={handleChange} className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-emerald-500/60">
                  <option value="">Select</option>
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="specific-occasions">Specific Occasions Only</option>
                </select>
              </div>
              <button type="submit" disabled={loading} className="w-full py-3 px-6 rounded-lg font-semibold text-white transition-all disabled:opacity-50 text-sm" style={{ backgroundColor: loading ? "hsl(105, 70%, 30%)" : "hsl(105, 70%, 40%)" }}>
                {loading ? "Generating Practice..." : "Generate Compliment Practice"}
              </button>
            </form>
          </div>
          <div>
            {error && <div className="mb-6 p-4 bg-red-900/20 border border-red-500/40 rounded-xl text-red-300 text-sm">{error}</div>}
            {output ? (
              <div className="p-6 rounded-2xl border" style={{ backgroundColor: "rgba(15,15,15,0.8)", borderColor: "rgba(255,255,255,0.08)" }}>
                <h2 className="text-lg font-semibold mb-4" style={{ color: "hsl(105, 70%, 40%)" }}>Your Compliment Practice Package</h2>
                <div className="prose prose-invert prose-sm max-w-none text-gray-200"><ReactMarkdown>{output}</ReactMarkdown></div>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center rounded-2xl border border-dashed border-white/10 p-12" style={{ backgroundColor: "rgba(15,15,15,0.4)" }}>
                <div className="text-center text-gray-500"><div className="text-4xl mb-4">✨</div><p className="text-sm">Your practice guide will appear here</p></div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
