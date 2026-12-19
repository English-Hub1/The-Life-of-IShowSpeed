import { ArrowRight, BookOpen, Download } from 'lucide-react';
import { BookManifest, COVER_IMAGES } from '../types';

interface OverviewSectionProps {
  manifest: BookManifest;
  onReadChapter: (chapterId: string) => void;
  onNavigateTab: (tab: 'reader' | 'audiobooks' | 'files') => void;
}

export function OverviewSection({
  manifest,
  onReadChapter,
  onNavigateTab,
}: OverviewSectionProps) {
  const totalMinutes = manifest.parts.reduce((acc, p) => acc + p.estMinutesAt085, 0);
  const totalHours = (totalMinutes / 60).toFixed(1);

  const groupedChapters: { part: string; items: BookManifest['chapters'] }[] = [];
  for (const ch of manifest.chapters) {
    const existing = groupedChapters.find((g) => g.part === ch.part);
    if (existing) {
      existing.items.push(ch);
    } else {
      groupedChapters.push({ part: ch.part, items: [ch] });
    }
  }

  return (
    <div className="space-y-16">
      {/* Exhibition Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch border-b border-stone-200 pb-14">
        <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
          <div className="space-y-5">
            <p className="text-xs font-mono tracking-widest uppercase text-stone-500">
              {manifest.collection} · {manifest.author}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-stone-900 leading-[1.08]">
              {manifest.title}
            </h1>
            <p className="text-lg sm:text-xl text-stone-600 leading-relaxed max-w-2xl">
              {manifest.subtitle}. Expanded beyond 50,000 words with new chapters on global virality, mobile live production, international tours, business leadership, and the full four-part Kokoro audiobook package.
            </p>
          </div>

          <div className="space-y-8">
            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={() => onReadChapter(manifest.chapters[0]?.id ?? 'sec-1')}
                className="inline-flex items-center gap-2 px-6 py-3 bg-red-700 text-white text-sm font-medium rounded-sm hover:bg-red-800 transition-colors cursor-pointer whitespace-nowrap"
              >
                <BookOpen className="w-4 h-4" />
                Start Reading
              </button>
              <button
                onClick={() => onNavigateTab('audiobooks')}
                className="inline-flex items-center gap-2 px-6 py-3 border border-stone-300 text-stone-900 text-sm font-medium rounded-sm hover:border-stone-900 transition-colors cursor-pointer whitespace-nowrap"
              >
                View 4 Audiobook Parts
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="/book-files/Marketing cover.jpg"
                download="Marketing cover.jpg"
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-stone-700 hover:text-stone-950 transition-colors whitespace-nowrap"
              >
                <Download className="w-4 h-4" />
                Marketing cover.jpg
              </a>
            </div>

            <div className="pt-6 border-t border-stone-200 text-xs font-mono text-stone-500 flex flex-wrap gap-x-3 gap-y-1">
              <span>Voice: {manifest.tts.voice}</span>
              <span aria-hidden="true">·</span>
              <span>Speed: {manifest.tts.speed}</span>
              <span aria-hidden="true">·</span>
              <span>Bitrate: {manifest.tts.bitrate}</span>
              <span aria-hidden="true">·</span>
              <span>{manifest.license}</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 flex items-stretch justify-center lg:justify-end">
          <figure className="w-full max-w-sm lg:max-w-none flex flex-col">
            <div className="relative flex-1 bg-stone-900 rounded-sm overflow-hidden shadow-md border border-stone-200 aspect-[3/4] lg:aspect-auto lg:min-h-[460px]">
              <img
                src={COVER_IMAGES.marketing}
                alt="The Life of IShowSpeed Marketing Book Cover by Walusimbi Leon"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="mt-2.5 text-xs font-serif italic text-stone-500 text-right">
              Marketing cover.jpg — Primary print &amp; digital edition cover
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Full-Width Key Figures Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-8 pb-12 border-b border-stone-200">
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-stone-500">Manuscript Length</p>
          <p className="mt-2 font-display text-3xl font-bold text-stone-900 tabular-nums">
            {manifest.totalWords.toLocaleString()}
          </p>
          <p className="mt-1 text-sm text-stone-600">Total words across manuscript.txt</p>
        </div>
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-stone-500">Book Structure</p>
          <p className="mt-2 font-display text-3xl font-bold text-stone-900 tabular-nums">
            {manifest.totalChapters}
          </p>
          <p className="mt-1 text-sm text-stone-600">Chapters, foreword &amp; appendices</p>
        </div>
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-stone-500">Audiobook Runtime</p>
          <p className="mt-2 font-display text-3xl font-bold text-stone-900 tabular-nums">
            ~{totalHours} hrs
          </p>
          <p className="mt-1 text-sm text-stone-600">4 parts at {manifest.tts.speed} speed</p>
        </div>
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-stone-500">Kokoro Cleaned Text</p>
          <p className="mt-2 font-display text-3xl font-bold text-stone-900 tabular-nums">
            {manifest.totalKokoroWords.toLocaleString()}
          </p>
          <p className="mt-1 text-sm text-stone-600">Spoken words ready for {manifest.tts.voice}</p>
        </div>
      </section>

      {/* Complete Table of Contents */}
      <section className="space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-bold text-stone-900">
              Table of Contents
            </h2>
            <p className="mt-1 text-stone-600">
              Select any chapter to open it directly inside the full-text reader.
            </p>
          </div>
          <button
            onClick={() => onNavigateTab('files')}
            className="text-sm font-medium text-red-700 hover:text-red-900 underline underline-offset-4 cursor-pointer self-start sm:self-auto whitespace-nowrap"
          >
            Inspect repository files
          </button>
        </div>

        <div className="space-y-10">
          {groupedChapters.map((group) => (
            <div key={group.part} className="space-y-3">
              <h3 className="text-xs font-mono uppercase tracking-widest text-stone-500 border-b border-stone-200 pb-2">
                {group.part}
              </h3>
              <ul className="divide-y divide-stone-200/80">
                {group.items.map((ch) => (
                  <li key={ch.id}>
                    <button
                      onClick={() => onReadChapter(ch.id)}
                      className="w-full py-3.5 text-left flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 group cursor-pointer"
                    >
                      <span className="font-serif text-base text-stone-900 group-hover:text-red-700 transition-colors">
                        {ch.title}
                      </span>
                      <span className="text-xs font-mono text-stone-500 tabular-nums shrink-0">
                        {ch.wordCount.toLocaleString()} words
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
