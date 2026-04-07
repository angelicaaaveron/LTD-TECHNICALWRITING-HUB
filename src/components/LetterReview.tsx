import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Sparkles, CheckCircle2, AlertCircle, Type, AlignLeft, Save, Send, FileCheck, Wand2, RefreshCw, MessageSquare, UserCheck, XCircle, ThumbsUp, Plus } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { MOCK_PARTIES } from '../constants';
import { Document } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

interface LetterReviewProps {
  initialDocument?: Document | null;
}

export function LetterReview({ initialDocument }: LetterReviewProps) {
  const [content, setContent] = useState(initialDocument?.content || '');
  const [title, setTitle] = useState(initialDocument?.title || 'New Letter for Review');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [comments, setComments] = useState(initialDocument?.comments || []);
  const [newComment, setNewComment] = useState('');

  useEffect(() => {
    if (initialDocument) {
      setContent(initialDocument.content || '');
      setTitle(initialDocument.title);
      setComments(initialDocument.comments || []);
    }
  }, [initialDocument]);

  const handleAddComment = () => {
    if (!newComment.trim()) return;
    const comment = {
      id: Date.now().toString(),
      author: 'Angelica', // Current user
      text: newComment,
      date: new Date().toISOString().split('T')[0]
    };
    setComments([...comments, comment]);
    setNewComment('');
  };
  const [analysis, setAnalysis] = useState<{
    tone: string;
    suggestions: string[];
    grammarIssues: number;
  } | null>(null);
  const [activeTab, setActiveTab] = useState<'editor' | 'preview'>('editor');
  const [verificationResult, setVerificationResult] = useState<{
    found: string[];
    missing: string[];
  } | null>(null);

  const handleVerifyParties = async () => {
    if (!content.trim()) return;
    setIsAnalyzing(true);
    setVerificationResult(null);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Extract all names of individuals or parties mentioned in the following text. 
        Return them as a JSON array of strings.
        
        Text: "${content}"`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: "ARRAY",
            items: { type: "STRING" }
          }
        }
      });

      const mentionedNames: string[] = JSON.parse(response.text || '[]');
      const found: string[] = [];
      const missing: string[] = [];

      mentionedNames.forEach(name => {
        const isFound = MOCK_PARTIES.some(p => 
          p.name.toLowerCase().includes(name.toLowerCase()) || 
          name.toLowerCase().includes(p.name.toLowerCase())
        );
        if (isFound) {
          found.push(name);
        } else {
          missing.push(name);
        }
      });

      setVerificationResult({ found, missing });
    } catch (error) {
      console.error("AI Verification failed:", error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleAnalyze = async () => {
    if (!content.trim()) return;
    setIsAnalyzing(true);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Analyze the following technical text for LTD (Lancaster Technology and Development) standards. 
        Provide:
        1. Tone detection (e.g., Professional, Too Technical, Casual).
        2. A list of 3-5 specific suggestions for clarity and grammar.
        3. Estimated number of grammar/style issues.
        
        Text: "${content}"`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: "OBJECT",
            properties: {
              tone: { type: "STRING" },
              suggestions: { type: "ARRAY", items: { type: "STRING" } },
              grammarIssues: { type: "INTEGER" }
            },
            required: ["tone", "suggestions", "grammarIssues"]
          }
        }
      });

      const result = JSON.parse(response.text || '{}');
      setAnalysis(result);
    } catch (error) {
      console.error("AI Analysis failed:", error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleFormat = async () => {
    if (!content.trim()) return;
    setIsAnalyzing(true);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Reformat the following text to follow professional LTD (Lancaster Technology and Development) technical writing standards. 
        Ensure proper headers, professional tone, and clear structure.
        
        Text: "${content}"`,
      });

      if (response.text) {
        setContent(response.text);
      }
    } catch (error) {
      console.error("AI Formatting failed:", error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="h-full flex flex-col bg-slate-50/50">
      {/* Toolbar */}
      <header className="bg-white border-b border-slate-200 p-4 flex items-center justify-between shadow-sm sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <div className="p-2 bg-ltd-red rounded-lg text-white">
            <FileCheck className="w-5 h-5" />
          </div>
          <input 
            type="text" 
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="text-lg font-bold text-slate-900 bg-transparent border-none focus:ring-0 p-0 w-64"
          />
        </div>
        <div className="flex items-center gap-2">
          <div className="flex bg-slate-100 p-1 rounded-xl mr-4">
            <button 
              onClick={() => setActiveTab('editor')}
              className={cn(
                "px-4 py-1.5 rounded-lg text-xs font-bold transition-all",
                activeTab === 'editor' ? "bg-white text-ltd-red shadow-sm" : "text-slate-500 hover:text-slate-700"
              )}
            >
              Editor
            </button>
            <button 
              onClick={() => setActiveTab('preview')}
              className={cn(
                "px-4 py-1.5 rounded-lg text-xs font-bold transition-all",
                activeTab === 'preview' ? "bg-white text-ltd-red shadow-sm" : "text-slate-500 hover:text-slate-700"
              )}
            >
              Preview
            </button>
          </div>
          <button className="p-2.5 text-slate-500 hover:bg-slate-100 rounded-xl transition-colors">
            <Save className="w-5 h-5" />
          </button>
          <button className="bg-emerald-500 text-white px-6 py-2.5 rounded-xl font-bold shadow-lg shadow-emerald-500/20 hover:bg-emerald-600 transition-all flex items-center gap-2">
            <ThumbsUp className="w-4 h-4" />
            FOR APPROVAL
          </button>
          <button className="bg-ltd-red text-white px-6 py-2.5 rounded-xl font-bold shadow-lg shadow-ltd-red/20 hover:bg-ltd-red-dark transition-all flex items-center gap-2">
            <Send className="w-4 h-4" />
            Send for Review
          </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Main Editor Area */}
        <main className="flex-1 overflow-y-auto p-8 flex flex-col items-center">
          <div className="w-full max-w-4xl bg-white min-h-[800px] shadow-2xl shadow-slate-200/50 rounded-3xl border border-slate-200 p-12 flex flex-col">
            {activeTab === 'editor' ? (
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Start writing your technical document here..."
                className="flex-1 w-full resize-none border-none focus:ring-0 text-slate-800 leading-relaxed text-lg placeholder:text-slate-300 font-serif"
              />
            ) : (
              <div className="flex-1 prose prose-slate max-w-none font-serif text-lg leading-relaxed text-slate-800 whitespace-pre-wrap">
                {content || <span className="text-slate-300 italic">No content to preview</span>}
              </div>
            )}
          </div>
        </main>

        {/* AI Sidebar */}
        <aside className="w-96 bg-white border-l border-slate-200 p-6 flex flex-col gap-6 overflow-y-auto">
          <div className="flex items-center gap-2 text-ltd-gold mb-2">
            <Sparkles className="w-5 h-5" />
            <h3 className="font-bold uppercase tracking-widest text-xs">AI Writing Assistant</h3>
          </div>

          <div className="space-y-4">
            <button 
              onClick={handleAnalyze}
              disabled={isAnalyzing || !content.trim()}
              className="w-full flex items-center justify-center gap-3 py-4 bg-ltd-red text-white rounded-2xl font-bold hover:bg-ltd-red-dark transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
            >
              {isAnalyzing ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Wand2 className="w-5 h-5 group-hover:scale-110 transition-transform" />}
              Analyze Content
            </button>
            <button 
              onClick={handleFormat}
              disabled={isAnalyzing || !content.trim()}
              className="w-full flex items-center justify-center gap-3 py-4 bg-white border-2 border-slate-200 text-slate-700 rounded-2xl font-bold hover:border-ltd-gold/50 hover:text-ltd-red transition-all disabled:opacity-50"
            >
              <AlignLeft className="w-5 h-5" />
              LTD Format Validator
            </button>
            <button 
              onClick={handleVerifyParties}
              disabled={isAnalyzing || !content.trim()}
              className="w-full flex items-center justify-center gap-3 py-4 bg-white border-2 border-slate-200 text-slate-700 rounded-2xl font-bold hover:border-ltd-gold/50 hover:text-ltd-red transition-all disabled:opacity-50"
            >
              <UserCheck className="w-5 h-5" />
              Verify Parties
            </button>
          </div>

          <AnimatePresence>
            {verificationResult && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="space-y-4"
              >
                <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                  <h4 className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider mb-2">Verified Parties</h4>
                  {verificationResult.found.length > 0 ? (
                    <div className="space-y-1">
                      {verificationResult.found.map((name, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm text-emerald-700">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {name}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-emerald-600 italic">No registered parties found.</p>
                  )}
                </div>

                <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100">
                  <h4 className="text-[10px] font-bold text-amber-600 uppercase tracking-wider mb-2">Missing from Parties Section</h4>
                  {verificationResult.missing.length > 0 ? (
                    <div className="space-y-1">
                      {verificationResult.missing.map((name, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm text-amber-700">
                          <XCircle className="w-3.5 h-3.5" />
                          {name}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-amber-600 italic">All mentioned parties are registered.</p>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {analysis && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6 mt-4"
              >
                <div className="p-5 bg-ltd-gold/5 rounded-2xl border border-ltd-gold/10">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-ltd-gold uppercase tracking-wider">Tone Detection</span>
                    <span className="px-2 py-1 bg-ltd-gold text-white text-[10px] font-bold rounded-lg">{analysis.tone}</span>
                  </div>
                  <p className="text-sm text-ltd-gold-light font-medium">The current tone is <span className="font-bold">{analysis.tone}</span>. This is appropriate for LTD internal memos.</p>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                    <MessageSquare className="w-3.5 h-3.5" />
                    AI Suggestions
                  </h4>
                  {analysis.suggestions.map((suggestion, i) => (
                    <div key={i} className="p-4 bg-white border border-slate-100 rounded-xl flex gap-3 shadow-sm hover:border-ltd-gold/30 transition-colors">
                      <div className="mt-0.5">
                        <Sparkles className="w-4 h-4 text-ltd-gold" />
                      </div>
                      <p className="text-sm text-slate-600 leading-snug">{suggestion}</p>
                    </div>
                  ))}
                </div>

                <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Grammar Check</span>
                    <div className="flex items-center gap-1.5">
                      <AlertCircle className={cn("w-4 h-4", analysis.grammarIssues > 0 ? "text-amber-500" : "text-emerald-500")} />
                      <span className="text-sm font-bold text-slate-900">{analysis.grammarIssues} Issues</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Comments Section */}
          <div className="mt-auto pt-6 border-t border-slate-100">
            <div className="flex items-center gap-2 text-slate-900 mb-4">
              <MessageSquare className="w-5 h-5 text-ltd-red" />
              <h3 className="font-bold text-sm">Comments</h3>
            </div>
            
            <div className="space-y-4 mb-4 max-h-64 overflow-y-auto pr-2">
              {comments.map(comment => (
                <div key={comment.id} className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-bold text-ltd-red uppercase">{comment.author}</span>
                    <span className="text-[10px] text-slate-400">{comment.date}</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{comment.text}</p>
                </div>
              ))}
              {comments.length === 0 && (
                <p className="text-xs text-slate-400 italic text-center py-4">No comments yet.</p>
              )}
            </div>

            <div className="relative">
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Add a comment..."
                className="w-full p-3 pr-10 bg-white border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-ltd-red focus:border-transparent transition-all resize-none"
                rows={2}
              />
              <button 
                onClick={handleAddComment}
                disabled={!newComment.trim()}
                className="absolute right-2 bottom-2 p-1.5 bg-ltd-red text-white rounded-lg hover:bg-ltd-red-dark transition-colors disabled:opacity-50"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
