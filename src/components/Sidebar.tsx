import React from 'react';
import { LayoutDashboard, Inbox, FileText, Database, Users, Settings, LogOut, ChevronRight, Mail } from 'lucide-react';
import { cn } from '../lib/utils';

interface SidebarProps {
  activeView: string;
  setActiveView: (view: string) => void;
}

const MENU_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'email-stream', label: 'Email Stream', icon: Mail },
  { id: 'inbox', label: 'Letter Review', icon: Inbox },
  { id: 'documents', label: 'Templates', icon: FileText },
  { id: 'repository', label: 'Doc Repository', icon: Database },
  { id: 'parties', label: 'Parties Section', icon: Users },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function Sidebar({ activeView, setActiveView }: SidebarProps) {
  return (
    <div className="w-64 h-screen bg-ltd-red-dark text-slate-300 flex flex-col border-r border-ltd-red/20">
      <div className="p-6 flex items-center gap-3 border-b border-white/10">
        <div className="w-10 h-10 bg-ltd-red rounded-lg flex items-center justify-center font-bold text-ltd-gold text-xl border border-ltd-gold/30">
          L
        </div>
        <div>
          <h1 className="text-white font-bold text-lg leading-tight">LTD Flow</h1>
          <p className="text-xs text-ltd-gold uppercase tracking-widest font-semibold">Technical Hub</p>
        </div>
      </div>

      <nav className="flex-1 py-6 px-3 space-y-1">
        {MENU_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveView(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative",
              activeView === item.id 
                ? "bg-ltd-gold/10 text-ltd-gold font-medium" 
                : "hover:bg-white/5 hover:text-white"
            )}
          >
            <item.icon className={cn(
              "w-5 h-5 transition-colors",
              activeView === item.id ? "text-ltd-gold" : "text-slate-500 group-hover:text-slate-300"
            )} />
            <span className="flex-1 text-left">{item.label}</span>
            {activeView === item.id && (
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-ltd-gold rounded-l-full shadow-[0_0_12px_rgba(197,160,89,0.5)]" />
            )}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-white/10">
        <div className="bg-white/5 rounded-2xl p-4 mb-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full bg-ltd-red flex items-center justify-center text-xs font-bold text-ltd-gold border border-ltd-gold/30">
              AV
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-medium text-white truncate">Angelica Veron</p>
              <p className="text-xs text-ltd-gold/70 truncate">Technical Writer</p>
            </div>
          </div>
          <button className="w-full flex items-center justify-center gap-2 py-2 text-xs font-medium text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}
