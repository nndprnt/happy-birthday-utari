import React, { useState } from 'react';
import { PageId } from './types';
import { defaultBirthdayData } from './data/birthdayData';
import { BackgroundEffects } from './components/BackgroundEffects';
import { AudioController } from './components/AudioController';
import { NavigationControls } from './components/NavigationControls';

import { LoadingScreen } from './components/pages/LoadingScreen';
import { Page1Start } from './components/pages/Page1Start';
import { Page2Welcome } from './components/pages/Page2Welcome';
import { Page3Memories } from './components/pages/Page3Memories';
import { Page4Envelope } from './components/pages/Page4Envelope';
import { Page5Letter } from './components/pages/Page5Letter';
import { Page6Wishes } from './components/pages/Page6Wishes';
import { Page7Ending } from './components/pages/Page7Ending';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('loading');
  const [data] = useState(defaultBirthdayData);

  const handleNextPage = (next: PageId) => {
    setCurrentPage(next);
  };

  return (
    <main className="relative min-h-screen overflow-hidden selection:bg-rose-500 selection:text-white">
      {/* Floating Ambient Background */}
      <BackgroundEffects currentPage={currentPage} />

      {/* Floating Music & Sound FX Controller */}
      <AudioController />

      {/* Main Pages Flow */}
      {currentPage === 'loading' && (
        <LoadingScreen onComplete={() => setCurrentPage('page1')} />
      )}

      {currentPage === 'page1' && (
        <Page1Start data={data.page1} onNext={() => handleNextPage('page2')} />
      )}

      {currentPage === 'page2' && (
        <Page2Welcome
          data={data.page2}
          profileImage={data.profileImage}
          onNext={() => handleNextPage('page3')}
        />
      )}

      {currentPage === 'page3' && (
        <Page3Memories
          data={data.page3}
          onNext={() => handleNextPage('page4')}
        />
      )}

      {currentPage === 'page4' && (
        <Page4Envelope
          data={data.page4}
          envelopeImage={data.envelopeImage}
          onNext={() => handleNextPage('page5')}
        />
      )}

      {currentPage === 'page5' && (
        <Page5Letter data={data.page5} onNext={() => handleNextPage('page6')} />
      )}

      {currentPage === 'page6' && (
        <Page6Wishes data={data.page6} onNext={() => handleNextPage('page7')} />
      )}

      {currentPage === 'page7' && (
        <Page7Ending data={data.page7} onRestart={() => setCurrentPage('page1')} />
      )}

      {/* Bottom Step Navigation Bar */}
      <NavigationControls
        currentPage={currentPage}
        onSelectPage={(page) => setCurrentPage(page)}
      />
    </main>
  );
}

