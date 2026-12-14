import { useState } from 'react';
import { usePortfolioContext } from '../../context/PortfolioContext';

export function AdminWritingEditor() {
  const {
    writing,
    writingForm,
    setWritingForm,
    selectedWritingId,
    selectWriting,
    cancelWritingEdit,
    saveWriting,
    deleteWriting,
  } = usePortfolioContext();
  const [confirmDelete, setConfirmDelete] = useState(false);

  const update = (field, value) =>
    setWritingForm((previous) => ({ ...previous, [field]: value }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <section>
        <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#A3A8AC] mb-3">
          SELECT AN ARTICLE TO EDIT
        </p>
        <div className="space-y-2">
          {writing.map((article) => (
            <button
              key={article.id}
              type="button"
              onClick={() => {
                setConfirmDelete(false);
                selectWriting(article.id);
              }}
              className={`w-full p-3 border hairline-border text-left ${
                selectedWritingId === article.id ? 'bg-[#262B2F] border-[#1A9C74]' : 'bg-[#202529]'
              }`}
            >
              <span className="block font-mono text-[10px] text-[#A3A8AC]">
                {article.code} · {article.date}
              </span>
              <span className="block text-[13px] text-[#F7F2E7] truncate">{article.title}</span>
            </button>
          ))}
        </div>
      </section>

      <form onSubmit={saveWriting} className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#1A9C74]">
            {selectedWritingId ? 'EDIT SUBSTACK ARTICLE' : 'ADD SUBSTACK ARTICLE'}
          </p>
          {selectedWritingId && (
            <button
              type="button"
              onClick={() => {
                setConfirmDelete(false);
                cancelWritingEdit();
              }}
              className="font-mono text-[10px] uppercase text-[#A3A8AC]"
            >
              Cancel
            </button>
          )}
        </div>
        <div className="grid grid-cols-2 gap-3">
          <input
            placeholder="Field-note code"
            value={writingForm.code}
            onChange={(event) => update('code', event.target.value)}
            className="px-3 py-2 bg-[#202529] border hairline-border text-[13px] text-[#F7F2E7]"
          />
          <input
            placeholder="Publication date"
            value={writingForm.date}
            onChange={(event) => update('date', event.target.value)}
            className="px-3 py-2 bg-[#202529] border hairline-border text-[13px] text-[#F7F2E7]"
          />
        </div>
        <input
          placeholder="Topic"
          value={writingForm.topic}
          onChange={(event) => update('topic', event.target.value)}
          className="w-full px-3 py-2 bg-[#202529] border hairline-border text-[13px] text-[#F7F2E7]"
        />
        <input
          required
          placeholder="Article title"
          value={writingForm.title}
          onChange={(event) => update('title', event.target.value)}
          className="w-full px-3 py-2 bg-[#202529] border hairline-border text-[13px] text-[#F7F2E7]"
        />
        <textarea
          rows={4}
          required
          placeholder="Article excerpt"
          value={writingForm.excerpt}
          onChange={(event) => update('excerpt', event.target.value)}
          className="w-full px-3 py-2 bg-[#202529] border hairline-border text-[13px] text-[#F7F2E7]"
        />
        <input
          type="url"
          placeholder="Substack URL"
          value={writingForm.url}
          onChange={(event) => update('url', event.target.value)}
          className="w-full px-3 py-2 bg-[#202529] border hairline-border text-[13px] text-[#F7F2E7]"
        />
        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            onClick={() => setConfirmDelete(false)}
            className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] px-5 py-2.5 bg-[#E2A03F] text-[#1C2023]"
          >
            {selectedWritingId ? 'Save changes' : 'Publish article'}
          </button>
          {selectedWritingId && (
            confirmDelete ? (
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] text-[#E2A03F]">Delete permanently?</span>
                <button type="button" onClick={() => deleteWriting(selectedWritingId)} className="font-mono text-[10px] uppercase px-3 py-2 border border-[#E2A03F] text-[#E2A03F]">
                  Confirm
                </button>
                <button type="button" onClick={() => setConfirmDelete(false)} className="font-mono text-[10px] uppercase text-[#A3A8AC]">
                  Cancel
                </button>
              </div>
            ) : (
              <button type="button" onClick={() => setConfirmDelete(true)} className="font-mono text-[10px] uppercase tracking-[0.08em] px-3 py-2 border border-[#E2A03F]/60 text-[#E2A03F]">
                Delete article
              </button>
            )
          )}
        </div>
      </form>
    </div>
  );
}
