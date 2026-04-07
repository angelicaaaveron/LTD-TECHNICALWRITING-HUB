import React, { useState } from 'react';
import { Mail, Search, Filter, Star, Trash2, Archive, Reply, Forward, MoreVertical, Wand2, Clock, CheckCircle2, FileText } from 'lucide-react';
import { MOCK_EMAILS } from '../constants';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { Email } from '../types';

interface EmailStreamProps {
  onReviewEmail?: (email: Email) => void;
}

export function EmailStream({ onReviewEmail }: EmailStreamProps) {
  const [selectedEmail, setSelectedEmail] = useState<Email | null>(MOCK_EMAILS[0]);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredEmails = MOCK_EMAILS.filter(email => 
    email.from.toLowerCase().includes(searchQuery.toLowerCase()) ||
    email.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
    email.preview.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="h-full flex flex-col bg-slate-50/50 overflow-hidden">
      <header className="bg-white border-b border-slate-200 p-6 flex items-center justify-between shadow-sm shrink-0">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Email Stream</h2>
          <p className="text-slate-500 mt-1">Integrated Gmail stream for document review requests.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-100 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Connected to Gmail</span>
          </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Email List */}
        <aside className="w-full md:w-96 bg-white border-r border-slate-200 flex flex-col shrink-0">
          <div className="p-4 border-b border-slate-100">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search emails..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-ltd-red focus:border-transparent transition-all"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {filteredEmails.map((email) => (
              <button
                key={email.id}
                onClick={() => setSelectedEmail(email)}
                className={cn(
                  "w-full text-left p-4 border-b border-slate-50 transition-all hover:bg-slate-50 relative group",
                  selectedEmail?.id === email.id ? "bg-slate-50 border-l-4 border-l-ltd-red" : "border-l-4 border-l-transparent"
                )}
              >
                <div className="flex justify-between items-start mb-1">
                  <span className={cn("text-sm font-bold truncate", email.isRead ? "text-slate-600" : "text-slate-900")}>
                    {email.from}
                  </span>
                  <span className="text-[10px] font-medium text-slate-400 whitespace-nowrap ml-2">
                    {email.date}
                  </span>
                </div>
                <h4 className={cn("text-xs mb-1 truncate", !email.isRead && "font-bold text-slate-900")}>
                  {email.subject}
                </h4>
                <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                  {email.preview}
                </p>
                {!email.isRead && (
                  <div className="absolute top-4 right-4 w-2 h-2 bg-ltd-red rounded-full" />
                )}
              </button>
            ))}
          </div>
        </aside>

        {/* Email Content */}
        <main className="flex-1 bg-white overflow-y-auto flex flex-col">
          <AnimatePresence mode="wait">
            {selectedEmail ? (
              <motion.div
                key={selectedEmail.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex-1 flex flex-col"
              >
                {/* Email Header Actions */}
                <div className="p-4 border-b border-slate-100 flex items-center justify-between sticky top-0 bg-white z-10">
                  <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-slate-50 rounded-lg text-slate-400 hover:text-ltd-red transition-colors">
                      <Archive className="w-5 h-5" />
                    </button>
                    <button className="p-2 hover:bg-slate-50 rounded-lg text-slate-400 hover:text-red-500 transition-colors">
                      <Trash2 className="w-5 h-5" />
                    </button>
                    <div className="w-px h-6 bg-slate-100 mx-2" />
                    <button className="p-2 hover:bg-slate-50 rounded-lg text-slate-400 hover:text-ltd-gold transition-colors">
                      <Star className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="flex items-center gap-3">
                    {onReviewEmail && (
                      <button 
                        onClick={() => onReviewEmail(selectedEmail)}
                        className="bg-ltd-red text-white px-5 py-2 rounded-xl font-bold shadow-lg shadow-ltd-red/20 hover:bg-ltd-red-dark transition-all flex items-center gap-2 text-sm"
                      >
                        <Wand2 className="w-4 h-4" />
                        Review with AI
                      </button>
                    )}
                    <button className="p-2 hover:bg-slate-50 rounded-lg text-slate-400">
                      <MoreVertical className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Email Body */}
                <div className="p-8 max-w-4xl mx-auto w-full">
                  <div className="mb-8">
                    <h1 className="text-2xl font-bold text-slate-900 mb-4">{selectedEmail.subject}</h1>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-ltd-red/10 rounded-full flex items-center justify-center text-ltd-red font-bold">
                          {selectedEmail.from[0].toUpperCase()}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-900">{selectedEmail.from}</p>
                          <p className="text-xs text-slate-500">to me</p>
                        </div>
                      </div>
                      <span className="text-xs text-slate-400 font-medium">{selectedEmail.date}</span>
                    </div>
                  </div>

                  <div className="prose prose-slate max-w-none">
                    <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">
                      {selectedEmail.preview}
                      {"\n\n"}
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                      {"\n\n"}
                      Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                      {"\n\n"}
                      Best regards,{"\n"}
                      {selectedEmail.from}
                    </p>
                  </div>

                  {/* Attachments Placeholder */}
                  <div className="mt-12 pt-8 border-t border-slate-100">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Attachments (1)</h4>
                    <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100 w-fit group cursor-pointer hover:border-ltd-red/30 transition-all">
                      <div className="p-3 bg-white rounded-xl shadow-sm group-hover:scale-110 transition-transform">
                        <FileText className="w-6 h-6 text-ltd-red" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">technical_report_v1.pdf</p>
                        <p className="text-xs text-slate-500">2.4 MB</p>
                      </div>
                    </div>
                  </div>

                  {/* Quick Reply */}
                  <div className="mt-12 flex gap-3">
                    <button className="flex-1 flex items-center justify-center gap-2 py-3 border-2 border-slate-100 rounded-2xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all">
                      <Reply className="w-4 h-4" />
                      Reply
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-2 py-3 border-2 border-slate-100 rounded-2xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all">
                      <Forward className="w-4 h-4" />
                      Forward
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-8 opacity-40">
                <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-6">
                  <Mail className="w-10 h-10 text-slate-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Select an email to read</h3>
                <p className="text-sm font-medium text-slate-500 mt-2">Choose an email from the list to view its content.</p>
              </div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
