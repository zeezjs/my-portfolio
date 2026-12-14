import { useState } from 'react';
import { usePortfolioContext } from '../../context/PortfolioContext';
import { StatusBadge } from '../Brand';
import { TagEditor } from './TagEditor';

const EMPTY_CASE_STUDY = {
  role: '',
  timeframe: '',
  overview: '',
  architecture: '',
  fieldNotes: '',
  outcomes: '',
};

export function AdminBuildEditor() {
  const {
    builds,
    buildForm,
    setBuildForm,
    selectedBuildId,
    selectBuild,
    cancelBuildEdit,
    saveBuild,
    deleteBuild,
    fetchGithubTechnologies,
    githubStatus,
    uploadImage,
  } = usePortfolioContext();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [imageError, setImageError] = useState('');
  const [uploadingImage, setUploadingImage] = useState(false);

  const update = (field, value) => setBuildForm((previous) => ({ ...previous, [field]: value }));
  const updateCaseStudy = (field, value) =>
    setBuildForm((previous) => ({
      ...previous,
      caseStudy: { ...(previous.caseStudy || EMPTY_CASE_STUDY), [field]: value },
    }));

  const handleImageUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setImageError('');
    setUploadingImage(true);
    try {
      const { url } = await uploadImage(file);
      update('previewImage', url);
    } catch (error) {
      setImageError(error instanceof Error ? error.message : 'Unable to process the image.');
    } finally {
      setUploadingImage(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <section>
        <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#A3A8AC] mb-3">
          SELECT A BUILD TO EDIT
        </p>
        <div className="space-y-2">
          {builds.map((build) => (
            <button
              key={build.id}
              type="button"
              onClick={() => {
                setConfirmDelete(false);
                selectBuild(build.id);
              }}
              className={`w-full p-3 border hairline-border flex items-center justify-between gap-3 text-left ${
                selectedBuildId === build.id ? 'bg-[#262B2F] border-[#1A9C74]' : 'bg-[#202529]'
              }`}
            >
              <span className="min-w-0">
                <span className="block font-mono text-[10px] text-[#A3A8AC]">{build.code}</span>
                <span className="block text-[13px] text-[#F7F2E7] truncate">{build.title}</span>
              </span>
              <StatusBadge status={build.status} />
            </button>
          ))}
        </div>
      </section>

      <form onSubmit={saveBuild} className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#1A9C74]">
            {selectedBuildId ? 'EDIT TECHNICAL BUILD' : 'ADD NEW TECHNICAL BUILD'}
          </p>
          {selectedBuildId && (
            <button
              type="button"
              onClick={() => {
                setConfirmDelete(false);
                cancelBuildEdit();
              }}
              className="font-mono text-[10px] uppercase text-[#A3A8AC] hover:text-[#F7F2E7]"
            >
              Cancel
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <input
            required
            placeholder="Build code (B-05)"
            value={buildForm.code}
            onChange={(event) => update('code', event.target.value)}
            className="px-3 py-2 bg-[#202529] border hairline-border text-[13px] text-[#F7F2E7]"
          />
          <select
            value={buildForm.status}
            onChange={(event) => update('status', event.target.value)}
            className="px-3 py-2 bg-[#202529] border hairline-border text-[12px] font-mono text-[#F7F2E7]"
          >
            <option value="SHIPPED">SHIPPED</option>
            <option value="IN PROGRESS">IN PROGRESS</option>
            <option value="ONGOING">ONGOING</option>
            <option value="ARCHIVED">ARCHIVED</option>
          </select>
        </div>

        <label className="block">
          <span className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[#A3A8AC] mb-2">
            Build category
          </span>
          <select
            value={buildForm.category}
            onChange={(event) => update('category', event.target.value)}
            className="w-full px-3 py-2 bg-[#202529] border hairline-border text-[12px] font-mono text-[#F7F2E7]"
          >
            <option value="web">Web</option>
            <option value="embedded">Embedded</option>
          </select>
        </label>

        <input
          type="text"
          required
          placeholder="Project Title"
          value={buildForm.title}
          onChange={(event) => update('title', event.target.value)}
          className="w-full px-3 py-2 bg-[#202529] border hairline-border text-[13px] text-[#F7F2E7]"
        />
        <textarea
          rows={3}
          required
          placeholder="Full project summary..."
          value={buildForm.summary}
          onChange={(event) => update('summary', event.target.value)}
          className="w-full px-3 py-2 bg-[#202529] border hairline-border text-[13px] text-[#F7F2E7]"
        />

        <label className="flex items-center gap-2 font-mono text-[11px] uppercase text-[#A3A8AC]">
          <input
            type="checkbox"
            checked={buildForm.featured}
            onChange={(event) => update('featured', event.target.checked)}
          />
          Featured build
        </label>

        <select
          value={buildForm.linkType}
          onChange={(event) => update('linkType', event.target.value)}
          className="w-full px-3 py-2 bg-[#202529] border hairline-border text-[12px] font-mono text-[#F7F2E7]"
        >
          <option value="repo">Code Repo</option>
          <option value="substack">Substack</option>
          <option value="case-study">Case Study</option>
        </select>

        {(buildForm.linkType === 'repo' || buildForm.linkType === 'case-study') && (
          <div className="space-y-3">
            <input
              type="url"
              placeholder="GitHub Repository URL"
              value={buildForm.repoUrl}
              onChange={(event) => update('repoUrl', event.target.value)}
              className="w-full px-3 py-2 bg-[#202529] border hairline-border text-[13px] text-[#F7F2E7]"
            />
            <input
              type="url"
              placeholder="Live Link URL (optional)"
              value={buildForm.liveUrl}
              onChange={(event) => update('liveUrl', event.target.value)}
              className="w-full px-3 py-2 bg-[#202529] border hairline-border text-[13px] text-[#F7F2E7]"
            />
            <button
              type="button"
              onClick={fetchGithubTechnologies}
              disabled={githubStatus.loading}
              className="font-mono text-[10px] uppercase tracking-[0.08em] px-3 py-2 border border-[#1A9C74] text-[#5CE0B3] disabled:opacity-50"
            >
              {githubStatus.loading ? 'Fetching...' : 'Fetch tech from GitHub'}
            </button>
            {githubStatus.error && (
              <p className="font-mono text-[10px] text-[#E2A03F]">{githubStatus.error}</p>
            )}
          </div>
        )}

        <TagEditor
          tags={buildForm.technologies}
          onChange={(technologies) => update('technologies', technologies)}
        />

        <div className="space-y-3 pt-4 border-t hairline-border">
          <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#A3A8AC]">
            BUILD PREVIEW
          </p>
          <input
            type="url"
            placeholder="Preview image URL"
            value={buildForm.previewImage.startsWith('data:') ? '' : buildForm.previewImage}
            onChange={(event) => update('previewImage', event.target.value)}
            className="w-full px-3 py-2 bg-[#202529] border hairline-border text-[13px] text-[#F7F2E7]"
          />
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            disabled={uploadingImage}
            className="w-full text-[12px] text-[#A3A8AC]"
          />
          {uploadingImage && <p className="font-mono text-[10px] text-[#A3A8AC]">Uploading image…</p>}
          {imageError && <p className="font-mono text-[10px] text-[#E2A03F]">{imageError}</p>}
          {buildForm.previewImage && (
            <img src={buildForm.previewImage} alt="" className="w-full aspect-video object-cover border hairline-border" />
          )}
        </div>

        <label className="flex items-center gap-2 font-mono text-[11px] uppercase text-[#A3A8AC]">
          <input
            type="checkbox"
            checked={Boolean(buildForm.caseStudy)}
            onChange={(event) =>
              update('caseStudy', event.target.checked ? EMPTY_CASE_STUDY : null)
            }
          />
          Include formal case study
        </label>

        {buildForm.caseStudy && (
          <div className="space-y-3 pt-4 border-t hairline-border">
            <input
              placeholder="Role"
              value={buildForm.caseStudy.role}
              onChange={(event) => updateCaseStudy('role', event.target.value)}
              className="w-full px-3 py-2 bg-[#202529] border hairline-border text-[13px] text-[#F7F2E7]"
            />
            <input
              placeholder="Timeframe"
              value={buildForm.caseStudy.timeframe}
              onChange={(event) => updateCaseStudy('timeframe', event.target.value)}
              className="w-full px-3 py-2 bg-[#202529] border hairline-border text-[13px] text-[#F7F2E7]"
            />
            <textarea
              rows={3}
              placeholder="Case study overview"
              value={buildForm.caseStudy.overview}
              onChange={(event) => updateCaseStudy('overview', event.target.value)}
              className="w-full px-3 py-2 bg-[#202529] border hairline-border text-[13px] text-[#F7F2E7]"
            />
            <textarea
              rows={3}
              placeholder="Architecture notes (one per line)"
              value={buildForm.caseStudy.architecture}
              onChange={(event) => updateCaseStudy('architecture', event.target.value)}
              className="w-full px-3 py-2 bg-[#202529] border hairline-border text-[13px] text-[#F7F2E7]"
            />
            <textarea
              rows={3}
              placeholder="Field notes"
              value={buildForm.caseStudy.fieldNotes}
              onChange={(event) => updateCaseStudy('fieldNotes', event.target.value)}
              className="w-full px-3 py-2 bg-[#202529] border hairline-border text-[13px] text-[#F7F2E7]"
            />
            <textarea
              rows={3}
              placeholder="Outcomes (one per line)"
              value={buildForm.caseStudy.outcomes}
              onChange={(event) => updateCaseStudy('outcomes', event.target.value)}
              className="w-full px-3 py-2 bg-[#202529] border hairline-border text-[13px] text-[#F7F2E7]"
            />
          </div>
        )}

        <div className="flex flex-wrap gap-3 pt-2">
          <button
            type="submit"
            onClick={() => setConfirmDelete(false)}
            className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] px-5 py-2.5 bg-[#E2A03F] text-[#1C2023]"
          >
            {selectedBuildId ? 'Save changes' : 'Publish build'}
          </button>
          {selectedBuildId && (
            confirmDelete ? (
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] text-[#E2A03F]">Delete permanently?</span>
                <button type="button" onClick={() => deleteBuild(selectedBuildId)} className="font-mono text-[10px] uppercase px-3 py-2 border border-[#E2A03F] text-[#E2A03F]">
                  Confirm
                </button>
                <button type="button" onClick={() => setConfirmDelete(false)} className="font-mono text-[10px] uppercase text-[#A3A8AC]">
                  Cancel
                </button>
              </div>
            ) : (
              <button type="button" onClick={() => setConfirmDelete(true)} className="font-mono text-[10px] uppercase tracking-[0.08em] px-3 py-2 border border-[#E2A03F]/60 text-[#E2A03F]">
                Delete build
              </button>
            )
          )}
        </div>
      </form>
    </div>
  );
}
