import { Download, Volume2 } from 'lucide-react';
import { BookManifest, COVER_IMAGES } from '../types';

interface AudiobooksSectionProps {
  manifest: BookManifest;
}

export function AudiobooksSection({ manifest }: AudiobooksSectionProps) {
  return (
    <div className="space-y-12">
      <div className="border-b border-stone-200 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-widest text-stone-500">
            YouTube/Audiobooks · Photos &amp; Cleaned Scripts
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-stone-900">
            Four-Part Audiobook Package
          </h2>
          <p className="text-stone-600 leading-relaxed">
            Balanced chapters split evenly from manuscript.txt, stripped of disruptive characters for clean Kokoro TTS narration, and paired with 1920x1080 static YouTube cover artwork.
          </p>
        </div>

        <div className="text-xs font-mono text-stone-600 space-y-1 shrink-0 border border-stone-200 bg-white px-4 py-3 rounded-sm">
          <div className="flex items-center gap-2 font-medium text-stone-900">
            <Volume2 className="w-3.5 h-3.5 text-red-700" />
            <span>Kokoro TTS Configuration</span>
          </div>
          <div>Voice: {manifest.tts.voice}</div>
          <div>Speed: {manifest.tts.speed} · Bitrate: {manifest.tts.bitrate}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {manifest.parts.map((part, idx) => {
          const coverSrc = COVER_IMAGES.parts[idx];
          return (
            <article
              key={part.part}
              className="flex flex-col border-b border-stone-200 pb-8 space-y-5"
            >
              <div className="bg-stone-900 rounded-sm overflow-hidden border border-stone-200 aspect-video">
                <img
                  src={coverSrc}
                  alt={`The Life of Ishowspeed Audiobook-part ${part.part} cover photo by Walusimbi Leon`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-2">
                <div className="text-xs font-mono text-stone-500 flex flex-wrap items-center gap-2 tabular-nums">
                  <span>Part {part.part} of 4</span>
                  <span aria-hidden="true">·</span>
                  <span>{part.kokoroWords.toLocaleString()} spoken words</span>
                  <span aria-hidden="true">·</span>
                  <span>~{part.estMinutesAt085} min</span>
                </div>
                <h3 className="font-display text-xl font-bold text-stone-900">
                  {part.filename.replace('.txt', '')}
                </h3>
              </div>

              <ul className="text-sm text-stone-600 space-y-1 leading-relaxed flex-1">
                {part.chapters.map((ch) => (
                  <li key={ch} className="truncate" title={ch}>
                    — {ch}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={`/book-files/part-${part.part}-kokoro.txt`}
                  download={part.filename}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-stone-900 text-white text-xs font-medium rounded-sm hover:bg-red-700 transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" />
                  Kokoro Script (.txt)
                </a>
                <a
                  href={`/book-files/part-${part.part}-raw.txt`}
                  download={`raw-${part.filename}`}
                  className="inline-flex items-center gap-2 px-3 py-2 border border-stone-300 text-stone-800 text-xs font-medium rounded-sm hover:border-stone-900 transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" />
                  Raw Split (.txt)
                </a>
                <a
                  href={coverSrc}
                  download={`The Life of Ishowspeed Audiobook-part ${part.part}.jpg`}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-600 hover:text-stone-900 underline underline-offset-4 whitespace-nowrap"
                >
                  Cover JPG
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
