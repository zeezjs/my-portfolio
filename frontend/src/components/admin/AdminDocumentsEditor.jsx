import { useState } from 'react';
import { usePortfolioContext } from '../../context/PortfolioContext';

const DOCUMENT_TYPES = [
  { kind: 'cv', label: 'CV / Résumé', title: 'Hamed Abdul-Azeez — CV' },
  { kind: 'graphics', label: 'Graphics Portfolio', title: 'Hamed Abdul-Azeez — Graphics Portfolio' },
];

export function AdminDocumentsEditor() {
  const { documents, uploadDocument } = usePortfolioContext();
  const [kind, setKind] = useState('cv');
  const [title, setTitle] = useState(DOCUMENT_TYPES[0].title);
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');

  const selectKind = (nextKind) => {
    setKind(nextKind);
    setTitle(DOCUMENT_TYPES.find((item) => item.kind === nextKind)?.title || '');
  };

  const submit = async (event) => {
    event.preventDefault();
    if (!file) {
      setMessage('Choose a PDF document to upload.');
      return;
    }
    setUploading(true);
    setMessage('');
    try {
      await uploadDocument({ kind, title, file });
      setMessage(`${DOCUMENT_TYPES.find((item) => item.kind === kind)?.label} uploaded successfully.`);
      setFile(null);
    } catch {
      setMessage('The document could not be uploaded. Check the API error above.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <section>
        <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#A3A8AC] mb-3">
          PUBLISHED DOCUMENTS
        </p>
        <div className="space-y-3">
          {DOCUMENT_TYPES.map((item) => {
            const document = documents.find((entry) => entry.kind === item.kind);
            return (
              <article key={item.kind} className="p-4 bg-[#202529] border hairline-border">
                <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#1A9C74]">
                  {item.label}
                </p>
                {document ? (
                  <>
                    <p className="mt-2 text-[13px] text-[#F7F2E7]">{document.title}</p>
                    <p className="mt-1 font-mono text-[9px] text-[#A3A8AC] break-all">{document.fileName}</p>
                    <a href={document.url} target="_blank" rel="noreferrer" className="mt-3 inline-block font-mono text-[10px] uppercase text-[#E2A03F] hover:text-[#F7F2E7]">
                      Open published PDF
                    </a>
                  </>
                ) : (
                  <p className="mt-2 text-[13px] text-[#A3A8AC]">No document published yet.</p>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <form onSubmit={submit} className="space-y-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#1A9C74]">
          UPLOAD / REPLACE DOCUMENT
        </p>
        <label className="block">
          <span className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[#A3A8AC] mb-2">
            Document type
          </span>
          <select value={kind} onChange={(event) => selectKind(event.target.value)} className="w-full px-3 py-2 bg-[#202529] border hairline-border text-[12px] font-mono text-[#F7F2E7]">
            {DOCUMENT_TYPES.map((item) => (
              <option key={item.kind} value={item.kind}>{item.label}</option>
            ))}
          </select>
        </label>
        <input value={title} onChange={(event) => setTitle(event.target.value)} required placeholder="Document title" className="w-full px-3 py-2 bg-[#202529] border hairline-border text-[13px] text-[#F7F2E7]" />
        <input type="file" accept="application/pdf,.pdf" onChange={(event) => setFile(event.target.files?.[0] || null)} className="w-full text-[12px] text-[#A3A8AC]" />
        <p className="font-mono text-[9px] uppercase tracking-[0.08em] text-[#A3A8AC]">
          PDF only · maximum 25 MB · uploads directly to Supabase Storage
        </p>
        {message && <p role="status" className="font-mono text-[10px] text-[#E2A03F]">{message}</p>}
        <button type="submit" disabled={uploading} className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] px-5 py-2.5 bg-[#E2A03F] text-[#1C2023] disabled:opacity-50">
          {uploading ? 'Uploading…' : 'Upload / replace PDF'}
        </button>
      </form>
    </div>
  );
}
