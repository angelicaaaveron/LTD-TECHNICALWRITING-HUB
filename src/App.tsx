/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { LetterReview } from './components/LetterReview';
import { Templates } from './components/Templates';
import { Parties } from './components/Parties';
import { Repository } from './components/Repository';
import { EmailStream } from './components/EmailStream';
import { motion, AnimatePresence } from 'motion/react';
import { Document, Email } from './types';

export default function App() {
  const [activeView, setActiveView] = useState('dashboard');
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);

  const handleReviewDocument = (doc: Document) => {
    setSelectedDocument(doc);
    setActiveView('inbox');
  };

  const handleReviewEmail = (email: Email) => {
    // Create a temporary document from the email
    const doc: Document = {
      id: `email-${email.id}`,
      docNumber: 'EMAIL-REQ',
      sender: email.from,
      title: email.subject,
      shortDescription: email.preview,
      date: email.date,
      status: 'Pending',
      isUrgent: false,
      tags: ['#EmailRequest'],
      content: email.preview,
      folder: 'Inbox'
    };
    setSelectedDocument(doc);
    setActiveView('inbox');
  };

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'email-stream':
        return <EmailStream onReviewEmail={handleReviewEmail} />;
      case 'inbox':
        return <LetterReview initialDocument={selectedDocument} />;
      case 'documents':
        return <Templates />;
      case 'repository':
        return <Repository onReview={handleReviewDocument} />;
      case 'parties':
        return <Parties />;
      case 'settings':
        return (
          <div className="flex flex-col items-center justify-center h-full text-slate-400 bg-slate-50/50">
            <h3 className="text-xl font-bold text-slate-900">Settings</h3>
            <p className="text-sm font-medium mt-2">System configuration and user preferences.</p>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-white font-sans text-slate-900 overflow-hidden">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      <main className="flex-1 relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeView}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="h-full"
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

