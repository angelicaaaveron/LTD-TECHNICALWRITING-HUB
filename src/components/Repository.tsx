import React, { useState } from 'react';
import { Search, Filter, Calendar, User, FileText, Download, Plus, ExternalLink, Hash, AlertCircle, Wand2, Folder, Edit2, Trash2, ChevronRight } from 'lucide-react';
import { MOCK_DOCUMENTS } from '../constants';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';
import { Document } from '../types';

interface RepositoryProps {
  onReview?: (doc: Document) => void;
}

export function Repository({ onReview }: RepositoryProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFolder, setSelectedFolder] = useState('All');

  const folders = ['All', 'Technical', 'Memos', 'Reports', 'Maintenance'];

  const filteredDocs = MOCK_DOCUMENTS.filter(doc => {
    const matchesSearch = doc.docNumber.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         doc.sender.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         doc.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFolder = selectedFolder === 'All' || doc.folder === selectedFolder;
    return matchesSearch && matchesFolder;
  });

  return (
    <div className="p-8 space-y-8 h-full overflow-y-auto bg-slate-50/50">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Document Repository</h2>
          <p className="text-slate-500 mt-1">Centralized storage for all LTD technical documents.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-white text-slate-600 px-5 py-2.5 rounded-xl font-semibold border border-slate-200 hover:bg-slate-50 transition-all flex items-center gap-2">
            <Filter className="w-4 h-4" />
            Filter
          </button>
          <button className="bg-ltd-red text-white px-5 py-2.5 rounded-xl font-semibold shadow-lg shadow-ltd-red/20 hover:bg-ltd-red-dark transition-all flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Upload Document
          </button>
        </div>
      </header>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Folders Sidebar */}
        <aside className="w-full md:w-64 space-y-4">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest px-4">Folders</h3>
          <div className="space-y-1">
            {folders.map(folder => (
              <button
                key={folder}
                onClick={() => setSelectedFolder(folder)}
                className={cn(
                  "w-full flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-bold transition-all",
                  selectedFolder === folder 
                    ? "bg-ltd-red text-white shadow-lg shadow-ltd-red/20" 
                    : "text-slate-600 hover:bg-white hover:shadow-sm"
                )}
              >
                <div className="flex items-center gap-3">
                  <Folder className={cn("w-4 h-4", selectedFolder === folder ? "text-white" : "text-ltd-gold")} />
                  {folder}
                </div>
                {selectedFolder === folder && <ChevronRight className="w-4 h-4" />}
              </button>
            ))}
          </div>
        </aside>

        <div className="flex-1 space-y-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by doc number, title, sender, or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-ltd-red focus:border-transparent transition-all text-sm font-medium"
            />
          </div>

          <div className="bg-white rounded-[2rem] shadow-sm border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-slate-400 text-[10px] uppercase tracking-[0.2em] font-bold border-b border-slate-100 bg-slate-50/50">
                    <th className="py-5 pl-8">Document Number</th>
                    <th className="py-5">Sent By</th>
                    <th className="py-5">Date</th>
                    <th className="py-5">Docs Title</th>
                    <th className="py-5">Short Description</th>
                    <th className="py-5 pr-8 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filteredDocs.map((doc, i) => (
                    <motion.tr 
                      key={doc.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="group hover:bg-slate-50/50 transition-colors"
                    >
                      <td className="py-6 pl-8">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-ltd-red/5 rounded-lg">
                            <FileText className="w-4 h-4 text-ltd-red" />
                          </div>
                          <span className="text-sm font-bold text-slate-900">{doc.docNumber}</span>
                        </div>
                      </td>
                      <td className="py-6">
                        <span className="text-sm font-medium text-slate-600">{doc.sender}</span>
                      </td>
                      <td className="py-6">
                        <span className="text-sm font-medium text-slate-500">{doc.date}</span>
                      </td>
                      <td className="py-6">
                        <span className="text-sm font-bold text-slate-900">{doc.title}</span>
                      </td>
                      <td className="py-6">
                        <p className="text-sm font-medium text-slate-500 max-w-xs truncate">{doc.shortDescription}</p>
                      </td>
                      <td className="py-6 pr-8 text-right">
                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          {onReview && (
                            <button 
                              onClick={() => onReview(doc)}
                              className="p-2 hover:bg-ltd-red/10 rounded-lg transition-colors text-ltd-red border border-transparent hover:border-ltd-red/20 group/btn"
                              title="Review with AI"
                            >
                              <Wand2 className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                            </button>
                          )}
                          <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-400 hover:text-ltd-gold" title="Edit">
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button className="p-2 hover:bg-red-50 rounded-lg transition-colors text-slate-400 hover:text-red-500" title="Delete">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
            {filteredDocs.length === 0 && (
              <div className="py-20 text-center">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-slate-300" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">No documents found</h3>
                <p className="text-slate-500 text-sm">Try adjusting your search or filters.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
