import React from 'react';
import { Activity, FileSearch, Leaf, ShieldCheck } from 'lucide-react';

export function ProjectVisual({ projectId }) {
  switch (projectId) {
    case 'pulmocare':
      return (
        <div className="relative h-48 w-full overflow-hidden rounded-t-2xl bg-gradient-to-br from-slate-900 via-blue-950/70 to-cyan-950/60 border-b border-white/10 p-5 flex flex-col justify-between">
          <div className="absolute inset-0 bg-grid-pattern opacity-40" />
          <div className="relative flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/20 border border-blue-400/30 px-2.5 py-1 text-[11px] font-mono text-blue-200">
              <Activity className="h-3.5 w-3.5 text-cyan-400" />
              ConvNeXt + DenseNet
            </span>
            <span className="text-[11px] font-mono text-cyan-300/90">15 Classes</span>
          </div>
          <div className="relative grid grid-cols-3 gap-2.5 my-auto pt-3">
            {['Admin', 'Doctor', 'Patient'].map((role) => (
              <div
                key={role}
                className="rounded-lg bg-white/5 border border-white/10 px-2.5 py-2 text-center backdrop-blur-sm"
              >
                <div className="h-1.5 w-8 mx-auto rounded-full bg-gradient-to-r from-blue-400 to-cyan-400 mb-1.5" />
                <span className="text-[11px] font-medium text-slate-200">{role}</span>
              </div>
            ))}
          </div>
          <div className="relative flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span>FastAPI · PyTorch · React</span>
            <span className="text-emerald-400">X-Ray + AI Chat</span>
          </div>
        </div>
      );

    case 'papermind':
      return (
        <div className="relative h-48 w-full overflow-hidden rounded-t-2xl bg-gradient-to-br from-slate-900 via-violet-950/70 to-indigo-950/60 border-b border-white/10 p-5 flex flex-col justify-between">
          <div className="absolute inset-0 bg-grid-pattern opacity-40" />
          <div className="relative flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-500/20 border border-violet-400/30 px-2.5 py-1 text-[11px] font-mono text-violet-200">
              <FileSearch className="h-3.5 w-3.5 text-violet-300" />
              RAG Pipeline
            </span>
            <span className="text-[11px] font-mono text-violet-300/90">Llama 3 · Groq</span>
          </div>
          <div className="relative grid grid-cols-3 gap-2 my-auto pt-3">
            {[
              { label: 'Metric 1', val: '91%' },
              { label: 'Metric 2', val: '89%' },
              { label: 'Metric 3', val: '87%' },
            ].map((m) => (
              <div
                key={m.label}
                className="rounded-lg bg-white/5 border border-white/10 px-2.5 py-2 text-center backdrop-blur-sm"
              >
                <div className="text-sm font-bold text-white">{m.val}</div>
                <div className="text-[10px] font-mono text-slate-400">{m.label}</div>
              </div>
            ))}
          </div>
          <div className="relative flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span>50 Papers Evaluated</span>
            <span className="text-violet-300">PDF → Q&A + Report</span>
          </div>
        </div>
      );

    case 'crop-disease':
      return (
        <div className="relative h-48 w-full overflow-hidden rounded-t-2xl bg-gradient-to-br from-slate-900 via-emerald-950/50 to-cyan-950/60 border-b border-white/10 p-5 flex flex-col justify-between">
          <div className="absolute inset-0 bg-grid-pattern opacity-40" />
          <div className="relative flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 px-2.5 py-1 text-[11px] font-mono text-emerald-200">
              <Leaf className="h-3.5 w-3.5 text-emerald-400" />
              CNN Vision Model
            </span>
            <span className="text-[11px] font-mono text-cyan-300/90">TensorFlow · Keras</span>
          </div>
          <div className="relative flex items-center justify-center gap-3 my-auto pt-2">
            <div className="rounded-lg bg-white/5 border border-white/10 px-3 py-2 text-xs font-mono text-slate-300">
              Leaf Input
            </div>
            <div className="h-px w-5 bg-gradient-to-r from-emerald-400 to-cyan-400" />
            <div className="rounded-lg bg-white/5 border border-white/10 px-3 py-2 text-xs font-mono text-slate-300">
              OpenCV
            </div>
            <div className="h-px w-5 bg-gradient-to-r from-emerald-400 to-cyan-400" />
            <div className="rounded-lg bg-emerald-500/15 border border-emerald-400/30 px-3 py-2 text-xs font-mono text-emerald-200">
              Diagnosis
            </div>
          </div>
          <div className="relative flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span>Image Preprocessing</span>
            <span className="text-emerald-300">Streamlit App</span>
          </div>
        </div>
      );

    case 'fake-news':
    default:
      return (
        <div className="relative h-48 w-full overflow-hidden rounded-t-2xl bg-gradient-to-br from-slate-900 via-sky-950/60 to-violet-950/60 border-b border-white/10 p-5 flex flex-col justify-between">
          <div className="absolute inset-0 bg-grid-pattern opacity-40" />
          <div className="relative flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/20 border border-sky-400/30 px-2.5 py-1 text-[11px] font-mono text-sky-200">
              <ShieldCheck className="h-3.5 w-3.5 text-sky-400" />
              Hybrid NLP
            </span>
            <span className="text-[11px] font-mono text-violet-300/90">TF-IDF + BERT</span>
          </div>
          <div className="relative grid grid-cols-2 gap-2.5 my-auto pt-3">
            <div className="rounded-lg bg-white/5 border border-white/10 px-3 py-2 backdrop-blur-sm">
              <div className="text-[10px] font-mono text-slate-400">Vectorization</div>
              <div className="text-xs font-semibold text-slate-100 mt-0.5">TF-IDF + LogReg</div>
            </div>
            <div className="rounded-lg bg-white/5 border border-white/10 px-3 py-2 backdrop-blur-sm">
              <div className="text-[10px] font-mono text-slate-400">Transformer</div>
              <div className="text-xs font-semibold text-slate-100 mt-0.5">BERT (PyTorch)</div>
            </div>
          </div>
          <div className="relative flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span>Confidence Scoring</span>
            <span className="text-sky-300">Streamlit Interface</span>
          </div>
        </div>
      );
  }
}
