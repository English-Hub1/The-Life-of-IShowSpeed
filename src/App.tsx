import { useState } from 'react';
import { Download } from 'lucide-react';
import manifestData from './data/bookManifest.json';
import { OverviewSection } from './components/OverviewSection';
import { BookReader } from './components/BookReader';
import { AudiobooksSection } from './components/AudiobooksSection';
import { FilesSection } from './components/FilesSection';
import { ActiveTab, BookManifest } from './types';

const manifest = manifestData as BookManifest;

const NAV_ITEMS: { id: ActiveTab; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'reader', label: 'Read Book' },
  { id: 'audiobooks', label: 'Audiobooks' },
  { id: 'files', label: 'Files' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('overview');
  const [activeChapterId, setActiveChapterId] = useState<string>(
    manifest.chapters[0]?.id ?? 'sec-1'
  );

  const handleReadChapter = (chapterId: string) => {
    setActiveChapterId(chapterId);
    setActiveTab('reader');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#faf8f5] text-stone-900">
      {/* Top Bar Contract: Brand wordmark — 4 concise nav links — 1 primary CTA */}
      <header className="sticky top-0 z-30 bg-[#faf8f5]/95 backdrop-blur-sm border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <button
            onClick={() => setActiveTab('overview')}
            className="font-display text-lg font-bold tracking-tight text-stone-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            The Life of IShowSpeed
          </button>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer pb-0.5 ${
                  activeTab === item.id
                    ? 'text-stone-950 border-b border-red-700'
                    : 'hover:text-stone-950'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <a
            href="/book-files/manuscript.txt"
            download="manuscript.txt"
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-stone-900 rounded-sm hover:bg-red-700 transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            Download Manuscript
          </a>
        </div>

        {/* Mobile navigation row */}
        <nav className="flex md:hidden items-center gap-5 px-6 py-2 border-t border-stone-200/70 overflow-x-auto text-xs font-medium text-stone-600">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === item.id ? 'text-red-700 font-semibold' : 'hover:text-stone-950'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-12 sm:py-16">
        {activeTab === 'overview' && (
          <OverviewSection
            manifest={manifest}
            onReadChapter={handleReadChapter}
            onNavigateTab={(tab) => {
              setActiveTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}
        {activeTab === 'reader' && (
          <BookReader
            activeChapterId={activeChapterId}
            onSelectChapter={setActiveChapterId}
          />
        )}
        {activeTab === 'audiobooks' && <AudiobooksSection manifest={manifest} />}
        {activeTab === 'files' && <FilesSection manifest={manifest} />}
      </main>

      <footer className="border-t border-stone-200 py-8 mt-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <span>
            {manifest.collection} · {manifest.author} · {manifest.license}
          </span>
          <span className="font-mono tabular-nums">
            {manifest.totalWords.toLocaleString()} words · 4 Audiobook Parts · Kokoro {manifest.tts.voice}
          </span>
        </div>
      </footer>
    </div>
  );
}
