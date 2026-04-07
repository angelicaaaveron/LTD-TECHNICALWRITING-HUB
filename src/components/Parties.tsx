import React, { useState } from 'react';
import { Search, Plus, ShieldCheck, ShieldAlert, Building2, Mail, Phone, ExternalLink, UserCheck, UserX } from 'lucide-react';
import { MOCK_PARTIES } from '../constants';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export function Parties() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedParty, setSelectedParty] = useState<typeof MOCK_PARTIES[0] | null>(null);

  const filteredParties = MOCK_PARTIES.filter(party => 
    party.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    party.organization.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-8 space-y-8 h-full overflow-y-auto bg-slate-50/50">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Parties Section</h2>
          <p className="text-slate-500 mt-1">Involved personnel and their designations for LTD OGM Department.</p>
        </div>
        <button className="bg-ltd-red text-white px-6 py-3 rounded-2xl font-bold shadow-lg shadow-ltd-red/20 hover:bg-ltd-red-dark transition-all flex items-center gap-2">
          <Plus className="w-5 h-5" />
          Add Party
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Search & List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="relative w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by name or organization..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-[2rem] shadow-sm focus:ring-2 focus:ring-ltd-red focus:border-transparent transition-all text-sm font-medium"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredParties.map((party, i) => (
              <motion.div
                key={party.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => setSelectedParty(party)}
                className={cn(
                  "p-6 bg-white rounded-3xl border transition-all cursor-pointer group hover:shadow-xl hover:shadow-ltd-red/5",
                  selectedParty?.id === party.id ? "border-ltd-gold ring-1 ring-ltd-gold shadow-xl shadow-ltd-red/5" : "border-slate-200 hover:border-ltd-gold/50"
                )}
              >
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-12 h-12 rounded-2xl flex items-center justify-center text-white font-bold text-lg",
                    party.isAuthorized ? "bg-emerald-500" : "bg-slate-300"
                  )}>
                    {party.name.charAt(0)}
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <h3 className="font-bold text-slate-900 truncate">{party.name}</h3>
                    <p className="text-xs text-slate-500 truncate">{party.designation}</p>
                  </div>
                  <div className={cn(
                    "p-2 rounded-xl",
                    party.isAuthorized ? "bg-emerald-50 text-emerald-600" : "bg-slate-100 text-slate-400"
                  )}>
                    {party.isAuthorized ? <ShieldCheck className="w-5 h-5" /> : <ShieldAlert className="w-5 h-5" />}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Details Panel */}
        <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-200 h-fit sticky top-8">
          <AnimatePresence mode="wait">
            {selectedParty ? (
              <motion.div
                key={selectedParty.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="text-center space-y-4">
                  <div className={cn(
                    "w-24 h-24 rounded-[2rem] mx-auto flex items-center justify-center text-white font-bold text-4xl shadow-2xl",
                    selectedParty.isAuthorized ? "bg-emerald-500 shadow-emerald-500/20" : "bg-slate-300 shadow-slate-300/20"
                  )}>
                    {selectedParty.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900">{selectedParty.name}</h3>
                    <p className="text-sm font-bold text-ltd-red uppercase tracking-widest mt-1">{selectedParty.designation}</p>
                  </div>
                  <div className={cn(
                    "inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider",
                    selectedParty.isAuthorized ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"
                  )}>
                    {selectedParty.isAuthorized ? <UserCheck className="w-4 h-4" /> : <UserX className="w-4 h-4" />}
                    {selectedParty.isAuthorized ? 'Authorized Party' : 'Authorization Pending'}
                  </div>
                </div>

                <div className="space-y-4 pt-8 border-t border-slate-50">
                  <div className="flex items-center gap-4 text-slate-600">
                    <div className="p-2.5 bg-slate-50 rounded-xl">
                      <Building2 className="w-5 h-5 text-slate-400" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Organization</p>
                      <p className="text-sm font-bold text-slate-900">{selectedParty.organization}</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-4">
                  <button className="flex items-center justify-center gap-2 py-3 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-all text-sm">
                    <Mail className="w-4 h-4" />
                    Email
                  </button>
                  <button className="flex items-center justify-center gap-2 py-3 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-all text-sm">
                    <Phone className="w-4 h-4" />
                    Call
                  </button>
                </div>

                <button className="w-full flex items-center justify-center gap-2 py-4 bg-ltd-red text-white rounded-2xl font-bold hover:bg-ltd-red-dark transition-all shadow-lg shadow-ltd-red/20">
                  <ExternalLink className="w-4 h-4" />
                  View Full Profile
                </button>
              </motion.div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center opacity-40">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                  <UserCheck className="w-8 h-8 text-slate-400" />
                </div>
                <p className="text-sm font-medium text-slate-500">Select a party to view their details.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
