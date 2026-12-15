export function toBuild(row) {
  return {
    id: row.id,
    code: row.code,
    category: row.category === 'embedded' ? 'embedded' : 'web',
    title: row.title,
    status: row.status,
    featured: row.featured,
    summary: row.summary,
    tags: row.tags || [],
    technologies: row.tags || [],
    linkType: row.link_type,
    repoUrl: row.repo_url || '',
    liveUrl: row.live_url || '',
    outboundUrl: row.outbound_url || '',
    outboundLabel: row.outbound_label || '',
    previewImage: row.preview_image || '',
    caseStudy: row.case_study || undefined,
  };
}

export function toGraphic(row) {
  return {
    id: row.id,
    code: row.code,
    title: row.title,
    status: row.status,
    lead: row.lead_project,
    summary: row.summary,
    deliverable: row.deliverable_details || '',
    tools: Array.isArray(row.tools) ? row.tools.join(' · ') : row.tools || '',
    intent: row.project_intent || '',
    slides: row.slides || [],
  };
}

export function toWriting(row) {
  return {
    id: row.id,
    code: row.code,
    date: row.pub_date || '',
    topic: row.topic || '',
    title: row.title,
    excerpt: row.excerpt,
    url: row.external_url || '',
  };
}

export function buildToRow(item, sortOrder = 0) {
  const technologies = item.technologies || item.tags || [];
  return {
    id: item.id,
    code: item.code,
    category: item.category === 'embedded' ? 'embedded' : 'web',
    title: item.title,
    status: item.status,
    featured: Boolean(item.featured),
    summary: item.summary,
    tags: technologies,
    link_type: item.linkType || 'repo',
    repo_url: item.repoUrl || (item.linkType === 'repo' || item.linkType === 'case-study' ? item.outboundUrl || '' : ''),
    live_url: item.liveUrl || '',
    outbound_url: item.outboundUrl || item.repoUrl || item.liveUrl || '',
    outbound_label: item.outboundLabel || (item.repoUrl ? 'Code Repo' : 'Live Site'),
    preview_image: item.previewImage || '',
    case_study: item.caseStudy || null,
    sort_order: sortOrder,
  };
}

export function graphicToRow(item, sortOrder = 0) {
  return {
    id: item.id,
    code: item.code,
    title: item.title,
    status: item.status,
    lead_project: Boolean(item.lead),
    summary: item.summary,
    deliverable_details: item.deliverable || '',
    tools: typeof item.tools === 'string' ? item.tools.split('·').map((part) => part.trim()).filter(Boolean) : item.tools || [],
    project_intent: item.intent || '',
    slides: item.slides || [],
    sort_order: sortOrder,
  };
}

export function writingToRow(item, sortOrder = 0) {
  return {
    id: item.id,
    code: item.code,
    pub_date: item.date || '',
    topic: item.topic || '',
    title: item.title,
    excerpt: item.excerpt,
    external_url: item.url || '',
    sort_order: sortOrder,
  };
}

export function toDocument(row) {
  return {
    id: row.id,
    kind: row.kind,
    title: row.title,
    fileName: row.file_name,
    url: row.url,
    storagePath: row.storage_path,
  };
}

export function apiError(error, response) {
  console.error(error);
  const status = Number(error?.status) || 500;
  response.status(status).json({
    error: status >= 500 ? 'The request could not be completed.' : error.message,
  });
}
