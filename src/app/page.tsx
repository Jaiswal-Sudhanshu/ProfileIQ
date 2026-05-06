"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Sparkles, Target, Zap, ChevronRight, ShieldCheck, LineChart, Cpu } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useAnalysisStore } from "@/store/useAnalysisStore";
import { useRouter } from "next/navigation";

export default function Home() {
  const [url, setUrl] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const { startAnalysis } = useAnalysisStore();

  const router = useRouter();

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;
    setIsAnalyzing(true);
    
    // Start backend processing globally
    startAnalysis(url);
    
    // Route to dashboard using Next.js client router to preserve Zustand state
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col bg-[#050505]">
      {/* Background Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/10 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-accent/10 blur-[150px] pointer-events-none" />

      {/* Header */}
      <header className="w-full glass z-50 sticky top-0 px-6 py-4 flex items-center justify-between border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="bg-gradient-to-tr from-primary to-accent p-2 rounded-lg shadow-[0_0_15px_rgba(59,130,246,0.5)]">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight text-white">ProfileIQ</span>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#analytics" className="hover:text-white transition-colors">Analytics</a>
          <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
        </nav>
        <div className="flex items-center gap-4">
          <Link href="/login" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">Log in</Link>
          <Link href="/register" className="bg-primary hover:bg-primary/90 text-white px-5 py-2 rounded-lg text-sm font-medium transition-all shadow-[0_0_20px_rgba(59,130,246,0.4)]">
            Get Started
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 pt-24 pb-32 text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card text-xs font-medium text-primary mb-8 border border-primary/30"
        >
          <Sparkles className="w-4 h-4" />
          <span>ProfileIQ AI Engine 3.0 is now live</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight max-w-5xl mb-6 leading-tight text-white"
        >
          Decode the hidden algorithm of your <span className="text-gradient">LinkedIn Profile</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg md:text-xl text-muted-foreground max-w-3xl mb-12"
        >
          Upload your LinkedIn URL and let our multi-agent AI instantly analyze your headline, bio, skills, and ATS discoverability against 10M+ successful profiles.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="w-full max-w-2xl relative"
        >
          <form onSubmit={handleAnalyze} className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-xl blur-lg opacity-20 group-hover:opacity-40 transition duration-500"></div>
            <div className="relative glass-card rounded-xl p-2 flex items-center shadow-2xl border border-white/10">
              <div className="pl-4 pr-2 text-muted-foreground">
                <Search className="w-5 h-5" />
              </div>
              <input 
                type="url" 
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Paste your LinkedIn Profile URL..."
                required
                className="flex-1 bg-transparent border-none outline-none text-white placeholder:text-muted-foreground/50 py-3 px-2 focus:ring-0 text-lg"
              />
              <button 
                type="submit"
                disabled={isAnalyzing}
                className="bg-white text-black hover:bg-gray-200 px-8 py-3.5 rounded-lg font-semibold transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(255,255,255,0.2)]"
              >
                {isAnalyzing ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                  >
                    <Zap className="w-5 h-5" />
                  </motion.div>
                ) : (
                  <>
                    Analyze <ChevronRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </div>
          </form>
          <div className="mt-6 flex items-center justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Bank-level Security</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" />
              <span>Instant AI Insights</span>
            </div>
          </div>
        </motion.div>

        {/* Features Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-32 max-w-6xl w-full"
        >
          <div className="glass-card p-8 rounded-2xl text-left border border-white/5 hover:border-primary/30 hover:bg-white/[0.03] transition-all group">
            <div className="bg-primary/10 w-14 h-14 rounded-xl flex items-center justify-center mb-6 border border-primary/20 group-hover:scale-110 transition-transform">
              <Target className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-white">Keyword Optimization</h3>
            <p className="text-muted-foreground leading-relaxed">
              Discover exactly what recruiters in your industry are searching for. We analyze skill gaps and suggest critical additions for ATS visibility.
            </p>
          </div>
          
          <div className="glass-card p-8 rounded-2xl text-left border border-white/5 hover:border-accent/30 hover:bg-white/[0.03] transition-all relative overflow-hidden group">
            <div className="bg-accent/10 w-14 h-14 rounded-xl flex items-center justify-center mb-6 border border-accent/20 group-hover:scale-110 transition-transform">
              <Cpu className="w-7 h-7 text-accent" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-white">AI Headline Generator</h3>
            <p className="text-muted-foreground leading-relaxed">
              Instantly generate high-converting headlines and bio rewrites tailored to your specific role, industry, and career aspirations.
            </p>
          </div>

          <div className="glass-card p-8 rounded-2xl text-left border border-white/5 hover:border-emerald-500/30 hover:bg-white/[0.03] transition-all group">
            <div className="bg-emerald-500/10 w-14 h-14 rounded-xl flex items-center justify-center mb-6 border border-emerald-500/20 group-hover:scale-110 transition-transform">
              <LineChart className="w-7 h-7 text-emerald-400" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-white">Growth Analytics</h3>
            <p className="text-muted-foreground leading-relaxed">
              Track your profile performance, creator brand strength, and receive a 30-day personalized content strategy to boost engagement.
            </p>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
