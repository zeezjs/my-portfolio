export function TagEditor({ tags, onChange, label = 'Technologies / tags' }) {
  const addTag = (event) => {
    event.preventDefault();
    const input = event.currentTarget.elements.tag;
    const value = input.value.trim();
    if (!value) return;
    onChange([...new Set([...tags, value])]);
    input.value = '';
  };

  return (
    <div className="space-y-2">
      <span className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[#A3A8AC]">
        {label}
      </span>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="font-mono text-[10px] uppercase tracking-[0.08em] px-2 py-1 bg-[#202529] border hairline-border text-[#A3A8AC] inline-flex items-center gap-2"
          >
            {tag}
            <button
              type="button"
              onClick={() => onChange(tags.filter((item) => item !== tag))}
              className="text-[#E2A03F] hover:text-[#F7F2E7]"
              aria-label={`Remove ${tag}`}
            >
              ×
            </button>
          </span>
        ))}
      </div>
      <form onSubmit={addTag} className="flex gap-2">
        <input
          name="tag"
          placeholder="Add technology..."
          className="min-w-0 flex-1 px-3 py-2 bg-[#202529] border hairline-border text-[13px] text-[#F7F2E7]"
        />
        <button
          type="submit"
          className="font-mono text-[10px] uppercase tracking-[0.08em] px-3 border hairline-border text-[#F7F2E7]"
        >
          Add
        </button>
      </form>
    </div>
  );
}
