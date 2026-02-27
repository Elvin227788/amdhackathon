"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, ArrowRight, Upload, Sparkles, Wand2, ShieldCheck, Scale, FileType2 } from "lucide-react";

export default function Home() {
  const [inputText, setInputText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [isTranslating, setIsTranslating] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  const handleTranslate = async () => {
    if (!inputText.trim()) return;

    setIsTranslating(true);
    // Call the actual API route we will build
    try {
      const response = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: inputText }),
      });
      const data = await response.json();
      setTranslatedText(data.translatedText);
    } catch (error) {
      setTranslatedText("Error occurred during translation. Please try again.");
    } finally {
      setIsTranslating(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 text-slate-800 dark:text-slate-200 selection:bg-indigo-500/30 font-sans">
      {/* Header */}
      <nav className="w-full px-8 py-6 flex items-center justify-between border-b border-slate-200/50 dark:border-slate-800/50 backdrop-blur-sm sticky top-0 z-50">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-600"
        >
          <Scale className="w-8 h-8 text-indigo-500" />
          Legalese Translator
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex gap-4"
        >
          <button className="px-4 py-2 text-sm font-medium hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors bg-transparent border-none cursor-pointer">
            Features
          </button>
          <button className="px-5 py-2.5 text-sm font-medium bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-all shadow-lg hover:shadow-indigo-500/25 border-none cursor-pointer hidden sm:block">
            Get Started
          </button>
        </motion.div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col items-center">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center w-full max-w-4xl mx-auto mb-16"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 text-sm font-medium mb-8 border border-indigo-200 dark:border-indigo-800/50 shadow-sm"
          >
            <Sparkles className="w-4 h-4" />
            AI-Powered Legal Translation
          </motion.div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-8 leading-[1.1]">
            Stop guessing what <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
              contracts really mean.
            </span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed font-medium">
            Instantly translate complex legal jargon, terms of service, and contracts into plain English that anyone can understand. No law degree required.
          </p>
        </motion.div>

        {/* Translation App UI */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="w-full max-w-5xl bg-white dark:bg-slate-900 rounded-[2rem] shadow-2xl overflow-hidden border border-slate-200/50 dark:border-slate-800/50"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200 dark:divide-slate-800 h-auto md:h-[600px]">
            {/* Input Side */}
            <div className="p-8 flex flex-col h-full relative group">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold flex items-center gap-2 text-slate-800 dark:text-slate-200">
                  <FileText className="w-5 h-5 text-indigo-500" />
                  Legal Text
                </h3>
                <button
                  className="flex items-center gap-2 text-sm text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors bg-transparent border-none cursor-pointer"
                  onMouseEnter={() => setIsHovering(true)}
                  onMouseLeave={() => setIsHovering(false)}
                >
                  <Upload className="w-4 h-4" />
                  <span className="hidden sm:inline">Upload Document</span>
                </button>
              </div>

              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Paste your legal jargon here or drag and drop a document..."
                className="w-full h-48 md:h-full resize-none bg-transparent outline-none text-lg text-slate-700 dark:text-slate-300 placeholder:text-slate-400 dark:placeholder:text-slate-600 mb-4"
              />

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleTranslate}
                disabled={!inputText.trim() || isTranslating}
                className="mt-auto w-full py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium text-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-indigo-500/30 transition-all border-none cursor-pointer"
              >
                {isTranslating ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                  >
                    <Wand2 className="w-5 h-5" />
                  </motion.div>
                ) : (
                  <>
                    Translate to Plain English
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </motion.button>
            </div>

            {/* Output Side */}
            <div className="p-8 flex flex-col h-full bg-slate-50/50 dark:bg-slate-900/30">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold flex items-center gap-2 text-slate-800 dark:text-slate-200">
                  <ShieldCheck className="w-5 h-5 text-emerald-500" />
                  Plain English
                </h3>
              </div>

              <div className="h-64 md:h-full flex flex-col relative">
                <AnimatePresence mode="wait">
                  {!translatedText && !isTranslating ? (
                    <motion.div
                      key="empty"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 flex flex-col items-center justify-center text-center px-8"
                    >
                      <FileType2 className="w-16 h-16 text-slate-300 dark:text-slate-700 mb-6" />
                      <p className="text-slate-500 dark:text-slate-400 text-lg">
                        Your simplified translation will appear here. No more hidden catches or confusing clauses.
                      </p>
                    </motion.div>
                  ) : isTranslating ? (
                    <motion.div
                      key="loading"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 flex flex-col items-center justify-center gap-6"
                    >
                      <div className="flex gap-2">
                        {[0, 1, 2].map((i) => (
                          <motion.div
                            key={i}
                            animate={{
                              y: ["0%", "-50%", "0%"],
                              opacity: [0.5, 1, 0.5]
                            }}
                            transition={{
                              repeat: Infinity,
                              duration: 0.8,
                              delay: i * 0.15
                            }}
                            className="w-3 h-3 rounded-full bg-indigo-500"
                          />
                        ))}
                      </div>
                      <p className="text-indigo-600 dark:text-indigo-400 font-medium animate-pulse">
                        Analyzing legal text...
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="result"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-lg leading-relaxed text-slate-800 dark:text-slate-200 overflow-y-auto"
                    >
                      {translatedText}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 mb-16 w-full max-w-5xl">
          {[
            { title: "Ironclad Accuracy", desc: "Trained on millions of legal documents to catch what others miss. We highlight the risks." },
            { title: "Lightning Fast", desc: "Get comprehensible translations in seconds, not hours. Save money on legal fees." },
            { title: "Privacy First", desc: "Your documents are never stored or used to train our public models. Enterprise-grade security." }
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 + 0.5 }}
              className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 shadow-xl shadow-slate-200/20 dark:shadow-none hover:border-indigo-500/50 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-6">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold mb-3 text-slate-800 dark:text-slate-200">{feature.title}</h4>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-medium">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
