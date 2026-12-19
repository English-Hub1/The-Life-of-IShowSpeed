import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Minus, Plus, Search } from 'lucide-react';
import { ChapterFull } from '../types';

interface BookReaderProps {
  activeChapterId: string;
  onSelectChapter: (id: string) => void;
}

export function BookReader({ activeChapterId, onSelectChapter }: BookReaderProps) {
  const [chapters, setChapters] = useState<ChapterFull[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [fontSize, setFontSize] = useState(18);

  useEffect(() => {
    let cancelled = false;
    fetch('/book-files/chapters.json')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load manuscript chapters.');
        return res.json() as Promise<ChapterFull[]>;
      })
      .then((data) => {
        if (!cancelled) {
          setChapters(data);
          setLoading(false);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Unable to load book.');
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return chapters;
    return chapters.filter((c) => c.title.toLowerCase().includes(q));
  }, [chapters, query]);

  const currentIdx = Math.max(
    0,
    chapters.findIndex((c) => c.id === activeChapterId)
  );
  const current = chapters[currentIdx];

  const handleSelect = (id: string) => {
    onSelectChapter(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) {
    return (
      <div className="py-20 text-center text-stone-500 font-serif">
        Loading expanded manuscript...
      </div>
    );
  }

  if (error || !current) {
    return (
      <div className="py-20 text-center text-red-700 font-serif">
        {error ?? 'No chapter selected.'}
      </div>
    );
  }

  const blocks = current.body.split(/\n{2,}/).filter(Boolean);
  const progressPct = Math.round(((currentIdx + 1) / chapters.length) * 100);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
      {/* Chapter Index Sidebar */}
      <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5 border-b lg:border-b-0 lg:border-r border-stone-200 pb-6 lg:pb-0 lg:pr-8">
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs font-mono text-stone-500">
            <span>Chapters ({chapters.length})</span>
            <span className="tabular-nums">{progressPct}%</span>
          </div>
          <div className="h-0.5 w-full bg-stone-200 overflow-hidden">
            <div
              className="h-full bg-red-700 transition-transform duration-200 origin-left"
              style={{ transform: `scaleX(${progressPct / 100})` }}
            />
          </div>
        </div>

        <label className="relative block">
          <span className="sr-only">Filter chapters</span>
          <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Find a chapter..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-stone-200 rounded-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-stone-500"
          />
        </label>

        <nav className="max-h-[420px] lg:max-h-[62vh] overflow-y-auto divide-y divide-stone-200/70 pr-1">
          {filtered.map((ch) => {
            const active = ch.id === current.id;
            return (
              <button
                key={ch.id}
                onClick={() => handleSelect(ch.id)}
                className={`w-full py-2.5 text-left transition-colors cursor-pointer ${
                  active
                    ? 'text-red-700 font-semibold'
                    : 'text-stone-700 hover:text-stone-950'
                }`}
              >
                <div className="text-sm leading-snug">{ch.title}</div>
                <div className="text-[11px] font-mono text-stone-400 mt-0.5 tabular-nums">
                  {ch.wordCount.toLocaleString()} words
                </div>
              </button>
            );
          })}
          {filtered.length === 0 && (
            <p className="py-4 text-sm text-stone-500">No chapters match that title.</p>
          )}
        </nav>
      </aside>

      {/* Main Reading Column */}
      <article className="lg:col-span-8 max-w-[68ch] space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-6">
          <div className="space-y-2">
            {current.part && (
              <p className="text-xs font-mono uppercase tracking-widest text-red-700">
                {current.part}
              </p>
            )}
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-stone-900 leading-tight">
              {current.title}
            </h2>
            <p className="text-xs font-mono text-stone-500 tabular-nums">
              Section {currentIdx + 1} of {chapters.length} · {current.wordCount.toLocaleString()} words · ~{Math.max(1, Math.round(current.wordCount / 230))} min read
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setFontSize((s) => Math.max(15, s - 1))}
              aria-label="Decrease text size"
              className="p-2 border border-stone-200 bg-white rounded-sm text-stone-700 hover:border-stone-500 cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="text-xs font-mono text-stone-500 tabular-nums w-8 text-center">
              {fontSize}
            </span>
            <button
              onClick={() => setFontSize((s) => Math.min(24, s + 1))}
              aria-label="Increase text size"
              className="p-2 border border-stone-200 bg-white rounded-sm text-stone-700 hover:border-stone-500 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div
          className="space-y-5 text-stone-800 leading-[1.82] font-serif"
          style={{ fontSize: `${fontSize}px` }}
        >
          {blocks.map((block, i) => {
            if (block.startsWith('### ')) {
              return (
                <h3
                  key={i}
                  className="font-display text-2xl font-bold text-stone-900 pt-6 pb-1"
                >
                  {block.slice(4)}
                </h3>
              );
            }
            if (block.startsWith('Quote ')) {
              const lines = block.split('\n');
              return (
                <div
                  key={i}
                  className="py-4 border-y border-stone-200/80 space-y-2 my-4"
                >
                  <p className="italic text-stone-900 font-serif">{lines[0]}</p>
                  {lines[1] && (
                    <p className="text-sm text-stone-600">{lines[1]}</p>
                  )}
                </div>
              );
            }
            return (
              <p
                key={i}
                className={
                  i === 0
                    ? 'first-letter:text-5xl first-letter:font-display first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.88] first-letter:text-stone-900'
                    : ''
                }
              >
                {block}
              </p>
            );
          })}
        </div>

        {/* Previous / Next Navigation */}
        <div className="flex items-center justify-between gap-4 pt-10 border-t border-stone-200">
          <button
            disabled={currentIdx === 0}
            onClick={() => handleSelect(chapters[currentIdx - 1].id)}
            className="inline-flex items-center gap-2 text-sm font-medium text-stone-800 hover:text-red-700 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>
          <span className="text-xs font-mono text-stone-500 tabular-nums">
            {currentIdx + 1} / {chapters.length}
          </span>
          <button
            disabled={currentIdx === chapters.length - 1}
            onClick={() => handleSelect(chapters[currentIdx + 1].id)}
            className="inline-flex items-center gap-2 text-sm font-medium text-stone-800 hover:text-red-700 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </article>
    </div>
  );
}
