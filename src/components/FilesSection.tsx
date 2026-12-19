import { useEffect, useState } from 'react';
import { Check, Copy, Download, FileCode, FileText, Folder } from 'lucide-react';
import { BookManifest } from '../types';

interface FilesSectionProps {
  manifest: BookManifest;
}

interface PreviewTarget {
  label: string;
  repoPath: string;
  fetchUrl: string;
  downloadName: string;
  kind: 'text' | 'yaml';
}

const PREVIEW_FILES: PreviewTarget[] = [
  {
    label: 'YouTube metadata.txt',
    repoPath: 'YouTube/YouTube metadata.txt',
    fetchUrl: '/book-files/YouTube metadata.txt',
    downloadName: 'YouTube metadata.txt',
    kind: 'text',
  },
  {
    label: 'audiobook-video-text-overlay.yml',
    repoPath: '.github/workflows/audiobook-video-text-overlay.yml',
    fetchUrl: '/book-files/audiobook-video-text-overlay.yml',
    downloadName: 'audiobook-video-text-overlay.yml',
    kind: 'yaml',
  },
  {
    label: 'manuscript.txt (excerpt preview)',
    repoPath: 'manuscript.txt',
    fetchUrl: '/book-files/manuscript.txt',
    downloadName: 'manuscript.txt',
    kind: 'text',
  },
  {
    label: 'Part 1 (Kokoro Cleaned)',
    repoPath: 'YouTube/Audiobooks/parts/The Life of Ishowspeed Audiobook-part 1.txt',
    fetchUrl: '/book-files/part-1-kokoro.txt',
    downloadName: 'The Life of Ishowspeed Audiobook-part 1.txt',
    kind: 'text',
  },
];

const TREE_LINES = [
  { depth: 0, type: 'file', label: 'manuscript.txt', meta: '51,555 words · CC BY-ND 4.0' },
  { depth: 0, type: 'file', label: 'Marketing cover.jpg', meta: '896x1200 JPEG' },
  { depth: 0, type: 'dir', label: '.github/workflows/' },
  { depth: 1, type: 'file', label: 'audiobook-video-text-overlay.yml', meta: 'Kokoro af_heart · 0.85 · 128k' },
  { depth: 0, type: 'dir', label: 'YouTube/' },
  { depth: 1, type: 'file', label: 'manuscript.txt', meta: 'Exact copy' },
  { depth: 1, type: 'file', label: 'YouTube metadata.txt', meta: '4 sections · 14 spaced tags each' },
  { depth: 1, type: 'file', label: 'The Life of Ishowspeed Audiobook-part 1.txt', meta: 'Raw split' },
  { depth: 1, type: 'file', label: 'The Life of Ishowspeed Audiobook-part 2.txt', meta: 'Raw split' },
  { depth: 1, type: 'file', label: 'The Life of Ishowspeed Audiobook-part 3.txt', meta: 'Raw split' },
  { depth: 1, type: 'file', label: 'The Life of Ishowspeed Audiobook-part 4.txt', meta: 'Raw split' },
  { depth: 1, type: 'dir', label: 'Audiobooks/' },
  { depth: 2, type: 'file', label: 'generate_audiobook.py, generate_subtitles.py, voices.py, requirements.txt' },
  { depth: 2, type: 'dir', label: 'parts/' },
  { depth: 3, type: 'file', label: 'The Life of Ishowspeed Audiobook-part 1..4.txt', meta: 'Kokoro-cleaned' },
  { depth: 2, type: 'dir', label: 'Photos/' },
  { depth: 3, type: 'file', label: 'The Life of Ishowspeed Audiobook-part 1..4.jpg', meta: '1920x1080 JPEG' },
];

export function FilesSection({ manifest }: FilesSectionProps) {
  const [selected, setSelected] = useState<PreviewTarget>(PREVIEW_FILES[0]);
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetch(selected.fetchUrl)
      .then((res) => res.text())
      .then((txt) => {
        if (!cancelled) {
          setContent(txt.length > 22000 ? txt.slice(0, 22000) + '\n\n[Preview truncated — click Download for full file.]' : txt);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setContent('Unable to preview file.');
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [selected]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard permission errors inside restricted sandboxes
    }
  };

  return (
    <div className="space-y-12">
      <div className="border-b border-stone-200 pb-8 space-y-2 max-w-2xl">
        <p className="text-xs font-mono uppercase tracking-widest text-stone-500">
          Repository Layout &amp; Automation
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-stone-900">
          Publishing Files &amp; GitHub Workflow
        </h2>
        <p className="text-stone-600 leading-relaxed">
          All generated book deliverables live directly at the repository root and under YouTube/ and .github/workflows/, matching your reference repositories and Kokoro TTS voice {manifest.tts.voice}.
        </p>
      </div>

      {/* Directory Tree */}
      <section className="space-y-4">
        <h3 className="text-xs font-mono uppercase tracking-widest text-stone-500">
          Generated Folder Tree
        </h3>
        <div className="bg-white border border-stone-200 rounded-sm p-5 font-mono text-xs sm:text-sm divide-y divide-stone-100">
          {TREE_LINES.map((row, i) => (
            <div
              key={i}
              className="py-2 flex flex-wrap items-center justify-between gap-2"
              style={{ paddingLeft: `${row.depth * 20}px` }}
            >
              <span className="inline-flex items-center gap-2 text-stone-900">
                {row.type === 'dir' ? (
                  <Folder className="w-3.5 h-3.5 text-red-700 shrink-0" />
                ) : row.label.endsWith('.yml') ? (
                  <FileCode className="w-3.5 h-3.5 text-stone-500 shrink-0" />
                ) : (
                  <FileText className="w-3.5 h-3.5 text-stone-500 shrink-0" />
                )}
                <span className={row.type === 'dir' ? 'font-medium' : ''}>{row.label}</span>
              </span>
              {row.meta && (
                <span className="text-xs text-stone-500">{row.meta}</span>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* File Preview Pane */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-stone-200/70 rounded-sm">
            {PREVIEW_FILES.map((file) => {
              const active = selected.repoPath === file.repoPath;
              return (
                <button
                  key={file.repoPath}
                  onClick={() => setSelected(file)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-white text-stone-900 shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {file.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-stone-300 text-xs font-medium text-stone-800 rounded-sm hover:border-stone-900 cursor-pointer whitespace-nowrap"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-red-700" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied' : 'Copy Text'}
            </button>
            <a
              href={selected.fetchUrl}
              download={selected.downloadName}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-stone-900 text-white text-xs font-medium rounded-sm hover:bg-red-700 transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              Download
            </a>
          </div>
        </div>

        <div className="border border-stone-200 rounded-sm bg-stone-950 text-stone-100 overflow-hidden">
          <div className="px-4 py-2 border-b border-stone-800 text-xs font-mono text-stone-400">
            {selected.repoPath}
          </div>
          <pre className="p-5 text-xs leading-relaxed font-mono overflow-x-auto max-h-[520px] overflow-y-auto whitespace-pre-wrap break-words">
            {loading ? 'Loading file...' : content}
          </pre>
        </div>
      </section>
    </div>
  );
}
