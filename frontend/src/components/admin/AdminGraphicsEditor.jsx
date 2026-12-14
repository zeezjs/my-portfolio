import { useState } from 'react';
import { usePortfolioContext } from '../../context/PortfolioContext';
import { StatusBadge } from '../Brand';

export function AdminGraphicsEditor() {
  const {
    graphics,
    graphicForm,
    setGraphicForm,
    selectedGraphicId,
    selectGraphic,
    cancelGraphicEdit,
    saveGraphic,
    deleteGraphic,
    uploadImage,
  } = usePortfolioContext();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [imageError, setImageError] = useState('');
  const [uploadingSlide, setUploadingSlide] = useState(false);

  const update = (field, value) =>
    setGraphicForm((previous) => ({ ...previous, [field]: value }));

  const updateSlide = (index, field, value) =>
    setGraphicForm((previous) => ({
      ...previous,
      slides: previous.slides.map((slide, slideIndex) =>
        slideIndex === index ? { ...slide, [field]: value } : slide,
      ),
    }));

  const addSlide = () =>
    setGraphicForm((previous) => ({
      ...previous,
      slides: [
        ...previous.slides,
        { id: `slide-${Date.now()}`, caption: '', imageUrl: '', type: '' },
      ],
    }));

  const moveSlide = (index, direction) => {
    setGraphicForm((previous) => {
      const nextIndex = index + direction;
      if (nextIndex < 0 || nextIndex >= previous.slides.length) return previous;
      const slides = [...previous.slides];
      [slides[index], slides[nextIndex]] = [slides[nextIndex], slides[index]];
      return { ...previous, slides };
    });
  };

  const removeSlide = (index) =>
    setGraphicForm((previous) => ({
      ...previous,
      slides: previous.slides.filter((_, slideIndex) => slideIndex !== index),
    }));

  const handleSlideUpload = async (event, index) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setImageError('');
    setUploadingSlide(true);
    try {
      const { url } = await uploadImage(file);
      updateSlide(index, 'imageUrl', url);
    } catch (error) {
      setImageError(error instanceof Error ? error.message : 'Unable to process the image.');
    } finally {
      setUploadingSlide(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <section>
        <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#A3A8AC] mb-3">
          SELECT A GRAPHIC PROJECT TO EDIT
        </p>
        <div className="space-y-2">
          {graphics.map((graphic) => (
            <button
              key={graphic.id}
              type="button"
              onClick={() => {
                setConfirmDelete(false);
                selectGraphic(graphic.id);
              }}
              className={`w-full p-3 border hairline-border flex items-center justify-between gap-3 text-left ${
                selectedGraphicId === graphic.id ? 'bg-[#262B2F] border-[#1A9C74]' : 'bg-[#202529]'
              }`}
            >
              <span className="min-w-0">
                <span className="block font-mono text-[10px] text-[#A3A8AC]">{graphic.code}</span>
                <span className="block text-[13px] text-[#F7F2E7] truncate">{graphic.title}</span>
              </span>
              <StatusBadge status={graphic.status} />
            </button>
          ))}
        </div>
      </section>

      <form onSubmit={saveGraphic} className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#1A9C74]">
            {selectedGraphicId ? 'EDIT GRAPHIC PROJECT' : 'ADD GRAPHIC PROJECT'}
          </p>
          {selectedGraphicId && (
            <button
              type="button"
              onClick={() => {
                setConfirmDelete(false);
                cancelGraphicEdit();
              }}
              className="font-mono text-[10px] uppercase text-[#A3A8AC]"
            >
              Cancel
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <input
            required
            placeholder="Display code (G-05)"
            value={graphicForm.code}
            onChange={(event) => update('code', event.target.value)}
            className="px-3 py-2 bg-[#202529] border hairline-border text-[13px] text-[#F7F2E7]"
          />
          <select
            value={graphicForm.status}
            onChange={(event) => update('status', event.target.value)}
            className="px-3 py-2 bg-[#202529] border hairline-border text-[12px] font-mono text-[#F7F2E7]"
          >
            <option value="SHIPPED">SHIPPED</option>
            <option value="IN PROGRESS">IN PROGRESS</option>
            <option value="ONGOING">ONGOING</option>
            <option value="ARCHIVED">ARCHIVED</option>
          </select>
        </div>

        <input
          required
          placeholder="Project title"
          value={graphicForm.title}
          onChange={(event) => update('title', event.target.value)}
          className="w-full px-3 py-2 bg-[#202529] border hairline-border text-[13px] text-[#F7F2E7]"
        />
        <textarea
          rows={3}
          required
          placeholder="Project summary"
          value={graphicForm.summary}
          onChange={(event) => update('summary', event.target.value)}
          className="w-full px-3 py-2 bg-[#202529] border hairline-border text-[13px] text-[#F7F2E7]"
        />
        <input
          placeholder="Deliverable / format"
          value={graphicForm.deliverable}
          onChange={(event) => update('deliverable', event.target.value)}
          className="w-full px-3 py-2 bg-[#202529] border hairline-border text-[13px] text-[#F7F2E7]"
        />
        <input
          placeholder="Tools & typefaces"
          value={graphicForm.tools}
          onChange={(event) => update('tools', event.target.value)}
          className="w-full px-3 py-2 bg-[#202529] border hairline-border text-[13px] text-[#F7F2E7]"
        />
        <textarea
          rows={3}
          placeholder="Project intent"
          value={graphicForm.intent}
          onChange={(event) => update('intent', event.target.value)}
          className="w-full px-3 py-2 bg-[#202529] border hairline-border text-[13px] text-[#F7F2E7]"
        />
        <label className="flex items-center gap-2 font-mono text-[11px] uppercase text-[#A3A8AC]">
          <input
            type="checkbox"
            checked={graphicForm.lead}
            onChange={(event) => update('lead', event.target.checked)}
          />
          Lead project
        </label>

        <div className="space-y-3 pt-4 border-t hairline-border">
          <div className="flex items-center justify-between">
            <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#A3A8AC]">
              SLIDES ({graphicForm.slides.length})
            </p>
            <button type="button" onClick={addSlide} className="font-mono text-[10px] uppercase text-[#1A9C74]">
              + Add slide
            </button>
          </div>

          {graphicForm.slides.map((slide, index) => (
            <div key={slide.id || index} className="p-3 bg-[#202529] border hairline-border space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] text-[#A3A8AC]">SLIDE {index + 1}</span>
                <div className="flex gap-3 font-mono text-[10px] uppercase">
                  <button type="button" disabled={index === 0} onClick={() => moveSlide(index, -1)} className="text-[#A3A8AC] disabled:opacity-30">
                    Up
                  </button>
                  <button type="button" disabled={index === graphicForm.slides.length - 1} onClick={() => moveSlide(index, 1)} className="text-[#A3A8AC] disabled:opacity-30">
                    Down
                  </button>
                  <button type="button" onClick={() => removeSlide(index)} className="text-[#E2A03F]">
                    Remove
                  </button>
                </div>
              </div>
              <textarea
                rows={2}
                placeholder="Slide caption"
                value={slide.caption}
                onChange={(event) => updateSlide(index, 'caption', event.target.value)}
                className="w-full px-3 py-2 bg-[#1C2023] border hairline-border text-[12px] text-[#F7F2E7]"
              />
              <input
                type="url"
                placeholder="Slide image URL"
                value={slide.imageUrl?.startsWith('data:') ? '' : slide.imageUrl || ''}
                onChange={(event) => updateSlide(index, 'imageUrl', event.target.value)}
                className="w-full px-3 py-2 bg-[#1C2023] border hairline-border text-[12px] text-[#F7F2E7]"
              />
              <input
                type="file"
                accept="image/*"
                onChange={(event) => handleSlideUpload(event, index)}
                disabled={uploadingSlide}
                className="w-full text-[11px] text-[#A3A8AC]"
              />
              {uploadingSlide && <p className="font-mono text-[10px] text-[#A3A8AC]">Uploading slide image…</p>}
              {slide.imageUrl && (
                <img src={slide.imageUrl} alt="" className="w-full aspect-video object-cover border hairline-border" />
              )}
            </div>
          ))}
          {imageError && <p className="font-mono text-[10px] text-[#E2A03F]">{imageError}</p>}
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <button
            type="submit"
            onClick={() => setConfirmDelete(false)}
            className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] px-5 py-2.5 bg-[#E2A03F] text-[#1C2023]"
          >
            {selectedGraphicId ? 'Save changes' : 'Publish project'}
          </button>
          {selectedGraphicId && (
            confirmDelete ? (
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] text-[#E2A03F]">Delete permanently?</span>
                <button type="button" onClick={() => deleteGraphic(selectedGraphicId)} className="font-mono text-[10px] uppercase px-3 py-2 border border-[#E2A03F] text-[#E2A03F]">
                  Confirm
                </button>
                <button type="button" onClick={() => setConfirmDelete(false)} className="font-mono text-[10px] uppercase text-[#A3A8AC]">
                  Cancel
                </button>
              </div>
            ) : (
              <button type="button" onClick={() => setConfirmDelete(true)} className="font-mono text-[10px] uppercase tracking-[0.08em] px-3 py-2 border border-[#E2A03F]/60 text-[#E2A03F]">
                Delete project
              </button>
            )
          )}
        </div>
      </form>
    </div>
  );
}
