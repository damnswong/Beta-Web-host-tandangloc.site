import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { PotentialSitePanel } from './PotentialSitePanel';
import { CommunityPanel } from './CommunityPanel';
import { FeedbackPanel } from './FeedbackPanel';
import { ContactPanel } from './ContactPanel';

interface DashboardProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('site');

  const tabs = [
    { id: 'site', label: 'Potential Site', icon: '◆' },
    { id: 'community', label: 'Community', icon: '◆' },
    { id: 'feedback', label: 'Feedback', icon: '◆' },
    { id: 'contact', label: 'Contact Us', icon: '◆' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[500] bg-black/95 backdrop-blur-lg flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-10 py-5 border-b border-white/10 shrink-0">
            <div className="font-display text-[1.3rem] font-semibold text-white">
              Tandang<span className="text-amber">Loc</span> 
              <span className="font-cond text-[0.65rem] tracking-[0.15em] text-white/50 font-normal uppercase ml-2">Dashboard</span>
            </div>
            
            <div className="flex gap-0 list-none">
              {tabs.map(tab => (
                <button 
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`font-cond text-[0.75rem] tracking-[0.15em] uppercase bg-transparent border-none px-6 py-[0.6rem] cursor-pointer border-b-2 transition-all whitespace-nowrap ${
                    activeTab === tab.id ? 'text-amber-light border-amber' : 'text-white/50 border-transparent hover:text-white'
                  }`}
                >
                  {tab.icon} {tab.label}
                </button>
              ))}
            </div>

            <button 
              onClick={onClose}
              className="bg-transparent border border-white/10 text-white/50 cursor-pointer w-9 h-9 flex items-center justify-center text-[1.2rem] transition-all hover:text-white hover:border-white/25 shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-hidden relative">
            <div className={`absolute inset-0 transition-opacity duration-300 ${activeTab === 'site' ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
              <PotentialSitePanel />
            </div>
            <div className={`absolute inset-0 transition-opacity duration-300 ${activeTab === 'community' ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
              <CommunityPanel />
            </div>
            <div className={`absolute inset-0 transition-opacity duration-300 ${activeTab === 'feedback' ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
              <FeedbackPanel />
            </div>
            <div className={`absolute inset-0 transition-opacity duration-300 ${activeTab === 'contact' ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
              <ContactPanel />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
