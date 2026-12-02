/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import BuddesharPicks from './components/BuddesharPicks';
import CategoryShowcase from './components/CategoryShowcase';
import Footer from './components/Footer';
import HeroSearch from './components/HeroSearch';
import HinglishAssistant from './components/HinglishAssistant';
import Navbar from './components/Navbar';

export default function App() {
  const [externalPrompt, setExternalPrompt] = useState<{
    id: number;
    text: string;
  } | null>(null);
  const [focusTrigger, setFocusTrigger] = useState(0);

  const scrollToAssistant = (shouldFocus = true) => {
    const el = document.getElementById('assistant');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (shouldFocus) {
      setTimeout(() => {
        setFocusTrigger((prev) => prev + 1);
      }, 350);
    }
  };

  const handleAskQuestion = (question: string) => {
    setExternalPrompt({ id: Date.now(), text: question });
    scrollToAssistant(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#060E1E] text-slate-100">
      <Navbar onAskAiClick={() => scrollToAssistant(true)} />

      <main className="flex-1">
        <HeroSearch onSearchSubmit={handleAskQuestion} />
        <CategoryShowcase onAskSpot={handleAskQuestion} />
        <BuddesharPicks onAskPick={handleAskQuestion} />
        <HinglishAssistant
          externalPrompt={externalPrompt}
          focusTrigger={focusTrigger}
        />
      </main>

      <Footer />
    </div>
  );
}
