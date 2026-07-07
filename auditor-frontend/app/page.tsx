"use client";

import { useState } from "react";
import { ShieldAlert, Zap, Code2, UploadCloud, CheckCircle, AlertTriangle, FileWarning, TerminalSquare } from "lucide-react";

export default function AuditorDashboard() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<any>(null);
  const [error, setError] = useState("");

  const handleAudit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    setLoading(true);
    setError("");
    setReport(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("http://127.0.0.1:8000/api/v1/analyze", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) throw new Error("Auditing pipeline failed. Check backend connection.");

      const data = await response.json();
      setReport(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity.toLowerCase()) {
      case "critical": return "text-red-400 bg-red-500/10 border-red-500/20";
      case "high": return "text-orange-400 bg-orange-500/10 border-orange-500/20";
      case "medium": return "text-yellow-400 bg-yellow-500/10 border-yellow-500/20";
      default: return "text-blue-400 bg-blue-500/10 border-blue-500/20";
    }
  };

  return (
    <main className="min-h-screen bg-[#0B0F19] text-slate-300 font-sans selection:bg-blue-500/30">
      
      {/* Navbar */}
      <nav className="border-b border-white/5 bg-black/20 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-white font-bold tracking-tight text-lg">
            <ShieldAlert className="w-6 h-6 text-blue-500" />
            Gemini<span className="text-blue-500">Sec</span>
          </div>
          <div className="flex gap-4 text-sm font-medium text-slate-400">
            <a href="#" className="hover:text-white transition-colors">Documentation</a>
            <a href="#" className="hover:text-white transition-colors">GitHub</a>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-12 md:py-24 space-y-20">
        
        {/* Hero Section */}
        <div className="text-center space-y-6 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-semibold mb-4">
            <Zap className="w-4 h-4" /> Powered by Slither & Gemini 2.5 Flash
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-tight">
            Smart Contract Audits at <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Light Speed.</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 leading-relaxed">
            Upload your Solidity code. Our hybrid AI engine uses deterministic AST parsing alongside LLM reasoning to detect Reentrancy, MEV vectors, and logic flaws in seconds.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: TerminalSquare, title: "Deterministic Parsing", desc: "Native Slither integration extracts exact function trees before AI analysis." },
            { icon: Code2, title: "Structured Reasoning", desc: "Gemini 2.5 outputs strict Pydantic-validated JSON for zero hallucinations." },
            { icon: CheckCircle, title: "Actionable Fixes", desc: "Get exact line numbers and mathematically sound remediation code." }
          ].map((feat, i) => (
            <div key={i} className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-colors">
              <feat.icon className="w-8 h-8 text-blue-400 mb-4" />
              <h3 className="text-lg font-bold text-white mb-2">{feat.title}</h3>
              <p className="text-sm text-slate-400">{feat.desc}</p>
            </div>
          ))}
        </div>

        {/* Interactive App Section */}
        <div className="max-w-3xl mx-auto">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-emerald-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
            
            <div className="relative p-8 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl">
              <form onSubmit={handleAudit} className="space-y-6">
                <div className="text-center space-y-2 mb-8">
                  <h2 className="text-2xl font-bold text-white">Initialize Audit</h2>
                  <p className="text-slate-400 text-sm">Target must be a valid .sol file</p>
                </div>

                <div className="flex items-center justify-center w-full">
                  <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed rounded-xl cursor-pointer border-slate-700 bg-slate-900/50 hover:bg-slate-800 hover:border-blue-500/50 transition-all">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <UploadCloud className="w-10 h-10 text-slate-500 mb-3" />
                      <p className="mb-2 text-sm text-slate-400">
                        <span className="font-semibold text-blue-400">Click to upload</span> or drag and drop
                      </p>
                      <p className="text-xs text-slate-500">{file ? file.name : "MAX SIZE: 5MB"}</p>
                    </div>
                    <input type="file" className="hidden" accept=".sol" onChange={(e) => setFile(e.target.files?.[0] || null)} />
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={!file || loading}
                  className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-[0_0_20px_rgba(37,99,235,0.4)] flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <><Zap className="w-5 h-5 animate-pulse" /> Executing Neural Audit...</>
                  ) : (
                    "Launch Analysis Pipeline"
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Error State */}
        {error && (
          <div className="max-w-3xl mx-auto p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 flex-shrink-0" />
            <p className="text-sm font-medium">{error}</p>
          </div>
        )}

        {/* Results Dashboard */}
        {report && (
          <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700 pb-24">
            
            <div className="flex flex-col md:flex-row md:items-center justify-between bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl">
              <div className="flex items-center gap-4 mb-4 md:mb-0">
                <div className="p-3 bg-blue-500/10 rounded-lg border border-blue-500/20">
                  <FileWarning className="w-8 h-8 text-blue-400" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">{report.contract_name}</h2>
                  <p className="text-slate-500 text-sm mt-1 font-mono">Compiler: {report.compiler_version}</p>
                </div>
              </div>
              <div className="text-left md:text-right bg-black/40 px-6 py-3 rounded-xl border border-white/5">
                <div className="text-4xl font-black text-red-500">{report.total_findings}</div>
                <div className="text-slate-500 text-xs font-bold uppercase tracking-widest mt-1">Vulnerabilities Detected</div>
              </div>
            </div>

            <div className="space-y-4">
              {report.findings.map((finding: any, idx: number) => (
                <div key={idx} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-lg transition-all hover:border-slate-700">
                  <div className="flex items-center justify-between bg-black/40 p-5 border-b border-slate-800">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-slate-500" />
                      {finding.vulnerability_name}
                    </h3>
                    <span className={`px-4 py-1.5 rounded-full text-xs font-black tracking-widest uppercase border ${getSeverityColor(finding.severity)}`}>
                      {finding.severity}
                    </span>
                  </div>
                  
                  <div className="p-6 space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-[#0B0F19] p-4 rounded-xl border border-slate-800/50">
                        <span className="text-slate-500 block mb-1 text-xs font-bold uppercase tracking-wider">Target Function</span>
                        <code className="text-blue-400 font-mono text-sm">{finding.function_name}</code>
                      </div>
                      <div className="bg-[#0B0F19] p-4 rounded-xl border border-slate-800/50">
                        <span className="text-slate-500 block mb-1 text-xs font-bold uppercase tracking-wider">Location</span>
                        <code className="text-slate-300 font-mono text-sm">Lines {finding.line_start} - {finding.line_start + 10}</code>
                      </div>
                    </div>
                    
                    <div>
                      <span className="text-slate-500 block mb-2 text-xs font-bold uppercase tracking-wider">Attack Vector Analysis</span>
                      <p className="text-slate-300 leading-relaxed text-sm">{finding.description}</p>
                    </div>
                    
                    <div>
                      <span className="text-slate-500 block mb-2 text-xs font-bold uppercase tracking-wider">Recommended Remediation</span>
                      <div className="bg-[#0B0F19] p-5 rounded-xl border border-emerald-500/20 relative overflow-hidden">
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-500/50"></div>
                        <p className="text-emerald-400 font-mono text-sm leading-relaxed whitespace-pre-wrap pl-2">
                          {finding.remediation}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
          </div>
        )}
      </div>
    </main>
  );
}