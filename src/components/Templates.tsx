import React, { useState } from 'react';
import { Search, FileText, Download, Plus, ExternalLink, Copy, Tag } from 'lucide-react';
import { MOCK_TEMPLATES } from '../constants';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

export function Templates() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Technical', 'Administrative', 'Project Alpha'];

  const filteredTemplates = MOCK_TEMPLATES.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         template.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || template.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleCopy = (content: string) => {
    navigator.clipboard.writeText(content);
    // In a real app, we'd show a toast here
  };

  return (
    <div className="p-8 space-y-8 h-full overflow-y-auto bg-slate-50/50">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Document Templates</h2>
          <p className="text-slate-500 mt-1">Standardized formats and headers for LTD technical writing.</p>
        </div>
        <button className="bg-ltd-red text-white px-6 py-3 rounded-2xl font-bold shadow-lg shadow-ltd-red/20 hover:bg-ltd-red-dark transition-all flex items-center gap-2">
          <Plus className="w-5 h-5" />
          Create Template
        </button>
      </header>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search templates..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-ltd-red focus:border-transparent transition-all text-sm font-medium"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "px-5 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all",
                selectedCategory === cat 
                  ? "bg-ltd-gold text-white shadow-lg shadow-ltd-gold/20" 
                  : "bg-white text-slate-500 border border-slate-200 hover:border-ltd-gold/50"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.map((template, i) => (
          <motion.div
            key={template.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-200 hover:border-ltd-gold/50 transition-all hover:shadow-xl hover:shadow-ltd-red/5 flex flex-col group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-ltd-red/5 rounded-2xl group-hover:bg-ltd-red group-hover:text-white transition-colors">
                <FileText className="w-6 h-6 text-ltd-red group-hover:text-white transition-colors" />
              </div>
              <span className="text-[10px] font-bold text-ltd-gold bg-ltd-gold/5 px-3 py-1 rounded-full uppercase tracking-wider border border-ltd-gold/10">
                {template.category}
              </span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">{template.name}</h3>
            <p className="text-sm text-slate-500 mb-6 flex-1">{template.description}</p>
            
            <div className="flex items-center gap-2 pt-4 border-t border-slate-50">
              <button 
                onClick={() => handleCopy(template.content)}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-slate-50 text-slate-600 rounded-xl font-bold hover:bg-slate-100 transition-all text-xs"
              >
                <Copy className="w-3.5 h-3.5" />
                Copy Content
              </button>
              <button className="p-2.5 bg-ltd-red/5 text-ltd-red rounded-xl hover:bg-ltd-red hover:text-white transition-all">
                <Download className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredTemplates.length === 0 && (
        <div className="py-20 text-center">
          <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <FileText className="w-8 h-8 text-slate-300" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">No templates found</h3>
          <p className="text-slate-500 text-sm">Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
}
