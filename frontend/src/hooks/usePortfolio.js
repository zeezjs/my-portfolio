import { useCallback, useEffect, useState } from 'react';
import { INITIAL_BUILDS, INITIAL_DOCUMENTS, INITIAL_GRAPHICS, INITIAL_WRITING } from '../data/portfolioData';
import { api, clearAdminToken, getAdminToken } from '../services/api';
import { parseGitHubRepository } from '../utils/portfolio';

const EMPTY_CASE_STUDY = {
  role: '',
  timeframe: '',
  overview: '',
  architecture: '',
  fieldNotes: '',
  outcomes: '',
};

const EMPTY_BUILD = {
  code: '',
  title: '',
  category: 'web',
  status: 'IN PROGRESS',
  featured: false,
  summary: '',
  linkType: 'repo',
  repoUrl: '',
  liveUrl: '',
  previewImage: '',
  technologies: [],
  caseStudy: EMPTY_CASE_STUDY,
};

const EMPTY_GRAPHIC = {
  code: '',
  title: '',
  status: 'IN PROGRESS',
  lead: false,
  summary: '',
  deliverable: '',
  tools: '',
  intent: '',
  slides: [],
};

const EMPTY_WRITING = {
  code: '',
  date: '',
  topic: '',
  title: '',
  excerpt: '',
  url: '',
};

function normalizeBuild(build) {
  const caseStudy = build.caseStudy;
  return {
    ...EMPTY_BUILD,
    ...build,
    category: build.category === 'embedded' ? 'embedded' : 'web',
    technologies: Array.isArray(build.technologies)
      ? build.technologies
      : Array.isArray(build.tags)
        ? build.tags
        : [],
    repoUrl: build.repoUrl || (
      build.linkType === 'repo' || build.linkType === 'case-study'
        ? build.outboundUrl || ''
        : ''
    ),
    liveUrl: build.liveUrl || '',
    previewImage: build.previewImage || '',
    caseStudy: caseStudy
      ? {
          ...EMPTY_CASE_STUDY,
          ...caseStudy,
          architecture: Array.isArray(caseStudy.architecture)
            ? caseStudy.architecture.join('\n')
            : caseStudy.architecture || '',
          outcomes: Array.isArray(caseStudy.outcomes)
            ? caseStudy.outcomes.join('\n')
            : caseStudy.outcomes || '',
        }
      : null,
  };
}

function normalizeGraphic(graphic) {
  return {
    ...EMPTY_GRAPHIC,
    ...graphic,
    slides: Array.isArray(graphic.slides) ? graphic.slides : [],
  };
}

function createBuildPayload(form, id) {
  const technologies = [...new Set(form.technologies.map((item) => item.trim()).filter(Boolean))];
  const caseStudy = form.caseStudy
    ? {
        role: form.caseStudy.role.trim(),
        timeframe: form.caseStudy.timeframe.trim(),
        overview: form.caseStudy.overview.trim(),
        architecture: form.caseStudy.architecture.split('\n').map((item) => item.trim()).filter(Boolean),
        fieldNotes: form.caseStudy.fieldNotes.trim(),
        outcomes: form.caseStudy.outcomes.split('\n').map((item) => item.trim()).filter(Boolean),
      }
    : null;

  return {
    id,
    code: form.code.trim(),
    title: form.title.trim(),
    status: form.status,
    category: form.category === 'embedded' ? 'embedded' : 'web',
    featured: Boolean(form.featured),
    summary: form.summary.trim(),
    linkType: form.linkType,
    repoUrl: ['repo', 'case-study'].includes(form.linkType) ? form.repoUrl.trim() : '',
    liveUrl: ['repo', 'case-study'].includes(form.linkType) ? form.liveUrl.trim() : '',
    previewImage: form.previewImage.trim(),
    technologies,
    tags: technologies,
    outboundUrl: form.repoUrl.trim() || form.liveUrl.trim(),
    outboundLabel: form.repoUrl.trim() ? 'Code Repo' : 'Live Site',
    caseStudy,
  };
}

function getErrorMessage(error) {
  return error instanceof Error ? error.message : 'The request could not be completed.';
}

export function usePortfolio() {
  const [builds, setBuilds] = useState(INITIAL_BUILDS.map(normalizeBuild));
  const [graphics, setGraphics] = useState(INITIAL_GRAPHICS.map(normalizeGraphic));
  const [writing, setWriting] = useState(INITIAL_WRITING);
  const [documents, setDocuments] = useState(INITIAL_DOCUMENTS);
  const [isLoading, setIsLoading] = useState(true);
  const [apiError, setApiError] = useState('');
  const [activeCaseStudy, setActiveCaseStudy] = useState(null);
  const [lightboxState, setLightboxState] = useState({ open: false, item: null, slideIndex: 0 });
  const [pdfModal, setPdfModal] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [inquiryForm, setInquiryForm] = useState({
    name: '',
    email: '',
    message: '',
    focus: [],
    timeline: '',
    reference: '',
  });
  const [inquiryError, setInquiryError] = useState('');
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [inquiryLoading, setInquiryLoading] = useState(false);
  const [cmsTab, setCmsTab] = useState('builds');
  const [buildForm, setBuildForm] = useState(EMPTY_BUILD);
  const [selectedBuildId, setSelectedBuildId] = useState(null);
  const [graphicForm, setGraphicForm] = useState(EMPTY_GRAPHIC);
  const [selectedGraphicId, setSelectedGraphicId] = useState(null);
  const [writingForm, setWritingForm] = useState(EMPTY_WRITING);
  const [selectedWritingId, setSelectedWritingId] = useState(null);
  const [githubStatus, setGithubStatus] = useState({ loading: false, error: '' });
  const [adminAuthenticated, setAdminAuthenticated] = useState(false);
  const [authLoading, setAuthLoading] = useState(() => Boolean(getAdminToken()));
  const [authError, setAuthError] = useState('');
  const [inquiries, setInquiries] = useState([]);
  const [inquiriesLoading, setInquiriesLoading] = useState(false);

  const refreshData = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await api.getPortfolio();
      let documentData = INITIAL_DOCUMENTS;
      try {
        documentData = await api.getDocuments();
      } catch {
        documentData = INITIAL_DOCUMENTS;
      }
      setBuilds((data.builds || []).map(normalizeBuild));
      setGraphics((data.graphics || []).map(normalizeGraphic));
      setWriting(data.writing || []);
      setDocuments(documentData.length > 0 ? documentData : INITIAL_DOCUMENTS);
      setApiError('');
      setIsLoading(false);
      return true;
    } catch (error) {
      setApiError(getErrorMessage(error));
      setIsLoading(false);
      return false;
    }
  }, []);

  useEffect(() => {
    let active = true;
    const loadPortfolio = async () => {
      try {
        const data = await api.getPortfolio();
        if (!active) return;
        let documentData = INITIAL_DOCUMENTS;
        try {
          documentData = await api.getDocuments();
        } catch {
          documentData = INITIAL_DOCUMENTS;
        }
        setBuilds((data.builds || []).map(normalizeBuild));
        setGraphics((data.graphics || []).map(normalizeGraphic));
        setWriting(data.writing || []);
        setDocuments(documentData.length > 0 ? documentData : INITIAL_DOCUMENTS);
        setApiError('');
      } catch (error) {
        if (active) setApiError(getErrorMessage(error));
      } finally {
        if (active) setIsLoading(false);
      }
    };

    loadPortfolio();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const handleUnauthorized = () => {
      setAdminAuthenticated(false);
      setAuthError('Your admin session expired. Please sign in again.');
    };
    window.addEventListener('portfolio:unauthorized', handleUnauthorized);
    return () => window.removeEventListener('portfolio:unauthorized', handleUnauthorized);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxState({ open: false, item: null, slideIndex: 0 });
  }, []);

  const stepSlide = useCallback((direction) => {
    setLightboxState((previous) => {
      if (!previous.open || !previous.item) return previous;
      const total = previous.item.slides.length;
      const nextIndex = (previous.slideIndex + direction + total) % total;
      return { ...previous, slideIndex: nextIndex };
    });
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (lightboxState.open) {
        if (event.key === 'Escape') closeLightbox();
        if (event.key === 'ArrowRight') stepSlide(1);
        if (event.key === 'ArrowLeft') stepSlide(-1);
      } else if (event.key === 'Escape' && activeCaseStudy) {
        setActiveCaseStudy(null);
      } else if (event.key === 'Escape' && pdfModal) {
        setPdfModal(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeCaseStudy, closeLightbox, lightboxState.open, pdfModal, stepSlide]);

  const handleCopyEmail = () => {
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText('hello@zeez.build').catch(() => {});
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2200);
  };

  const toggleFocusChip = (chip) => {
    setInquiryForm((previous) => ({
      ...previous,
      focus: previous.focus.includes(chip)
        ? previous.focus.filter((item) => item !== chip)
        : [...previous.focus, chip],
    }));
  };

  const handleInquirySubmit = async (event) => {
    event.preventDefault();
    if (!inquiryForm.name.trim() || !inquiryForm.email.trim() || !inquiryForm.message.trim()) {
      setInquiryError('Please complete the three required fields: Name, Email, and Message.');
      return;
    }

    setInquiryLoading(true);
    setInquiryError('');
    try {
      await api.submitInquiry({
        name: inquiryForm.name,
        email: inquiryForm.email,
        message: inquiryForm.message,
        focus: inquiryForm.focus,
        timeline: inquiryForm.timeline,
        reference: inquiryForm.reference,
      });
      setInquirySubmitted(true);
    } catch (error) {
      setInquiryError(getErrorMessage(error));
    } finally {
      setInquiryLoading(false);
    }
  };

  const loginAdmin = async (email, password) => {
    setAuthLoading(true);
    setAuthError('');
    try {
      await api.login(email, password);
      setAdminAuthenticated(true);
      return true;
    } catch (error) {
      setAuthError(getErrorMessage(error));
      return false;
    } finally {
      setAuthLoading(false);
    }
  };

  const verifyAdmin = useCallback(async () => {
    if (!getAdminToken()) {
      setAdminAuthenticated(false);
      return false;
    }
    setAuthLoading(true);
    setAuthError('');
    try {
      await api.verify();
      setAdminAuthenticated(true);
      return true;
    } catch (error) {
      clearAdminToken();
      setAdminAuthenticated(false);
      setAuthError(getErrorMessage(error));
      return false;
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const logoutAdmin = () => {
    clearAdminToken();
    setAdminAuthenticated(false);
    setInquiries([]);
  };

  const runAdminMutation = async (operation, successCallback) => {
    setApiError('');
    try {
      const result = await operation();
      if (successCallback) successCallback(result);
      await refreshData();
      return result ?? true;
    } catch (error) {
      setApiError(getErrorMessage(error));
      return null;
    }
  };

  const selectBuild = (id) => {
    const build = builds.find((item) => item.id === id);
    if (!build) return;
    setSelectedBuildId(id);
    setBuildForm(normalizeBuild(build));
    setGithubStatus({ loading: false, error: '' });
  };

  const cancelBuildEdit = () => {
    setSelectedBuildId(null);
    setBuildForm(EMPTY_BUILD);
    setGithubStatus({ loading: false, error: '' });
  };

  const saveBuild = async (event) => {
    event.preventDefault();
    if (!buildForm.title.trim() || !buildForm.summary.trim()) return;

    const payload = createBuildPayload(buildForm, selectedBuildId || crypto.randomUUID());
    const featuredOthers = payload.featured
      ? builds.filter((build) => build.featured && build.id !== selectedBuildId)
      : [];
    for (const other of featuredOthers) {
      const { id, ...record } = other;
      const result = await runAdminMutation(() =>
        api.admin(`/builds/${encodeURIComponent(id)}`, 'PATCH', { ...record, featured: false }),
      );
      if (!result) return;
    }

    const result = await runAdminMutation(() =>
      api.admin(
        selectedBuildId ? `/builds/${encodeURIComponent(selectedBuildId)}` : '/builds',
        selectedBuildId ? 'PATCH' : 'POST',
        payload,
      ),
    );
    if (result) cancelBuildEdit();
  };

  const deleteBuild = async (id) => {
    const result = await runAdminMutation(() =>
      api.admin(`/builds/${encodeURIComponent(id)}`, 'DELETE'),
    );
    if (!result && builds.some((build) => build.id === id)) return;
    if (activeCaseStudy?.id === id) setActiveCaseStudy(null);
    cancelBuildEdit();
  };

  const fetchGithubTechnologies = async () => {
    if (!parseGitHubRepository(buildForm.repoUrl)) {
      setGithubStatus({ loading: false, error: 'Enter a valid GitHub repository URL.' });
      return;
    }

    setGithubStatus({ loading: true, error: '' });
    try {
      const result = await api.githubTech(buildForm.repoUrl);
      setBuildForm((previous) => ({
        ...previous,
        technologies: [...new Set([...previous.technologies, ...(result.technologies || [])])],
      }));
      setGithubStatus({
        loading: false,
        error: result.technologies?.length ? '' : 'No languages or topics were returned.',
      });
    } catch (error) {
      setGithubStatus({ loading: false, error: getErrorMessage(error) });
    }
  };

  const cycleBuildStatus = async (id) => {
    const order = ['SHIPPED', 'IN PROGRESS', 'ONGOING', 'ARCHIVED'];
    const build = builds.find((item) => item.id === id);
    if (!build) return;
    const nextIndex = (order.indexOf(build.status) + 1) % order.length;
    await runAdminMutation(() =>
      api.admin(`/builds/${encodeURIComponent(id)}`, 'PATCH', {
        ...build,
        status: order[nextIndex],
      }),
    );
  };

  const selectGraphic = (id) => {
    const graphic = graphics.find((item) => item.id === id);
    if (!graphic) return;
    setSelectedGraphicId(id);
    setGraphicForm(normalizeGraphic(graphic));
  };

  const cancelGraphicEdit = () => {
    setSelectedGraphicId(null);
    setGraphicForm(EMPTY_GRAPHIC);
  };

  const saveGraphic = async (event) => {
    event.preventDefault();
    if (!graphicForm.title.trim() || !graphicForm.summary.trim()) return;
    const payload = {
      ...graphicForm,
      id: selectedGraphicId || crypto.randomUUID(),
      slides: graphicForm.slides.map((slide, index) => ({
        ...slide,
        id: slide.id || `slide-${Date.now()}-${index}`,
      })),
    };
    const result = await runAdminMutation(() =>
      api.admin(
        selectedGraphicId ? `/graphics/${encodeURIComponent(selectedGraphicId)}` : '/graphics',
        selectedGraphicId ? 'PATCH' : 'POST',
        payload,
      ),
    );
    if (result) cancelGraphicEdit();
  };

  const deleteGraphic = async (id) => {
    const result = await runAdminMutation(() =>
      api.admin(`/graphics/${encodeURIComponent(id)}`, 'DELETE'),
    );
    if (!result && graphics.some((graphic) => graphic.id === id)) return;
    cancelGraphicEdit();
  };

  const selectWriting = (id) => {
    const article = writing.find((item) => item.id === id);
    if (!article) return;
    setSelectedWritingId(id);
    setWritingForm({ ...EMPTY_WRITING, ...article });
  };

  const cancelWritingEdit = () => {
    setSelectedWritingId(null);
    setWritingForm(EMPTY_WRITING);
  };

  const saveWriting = async (event) => {
    event.preventDefault();
    if (!writingForm.title.trim() || !writingForm.excerpt.trim()) return;
    const payload = { ...writingForm, id: selectedWritingId || crypto.randomUUID() };
    const result = await runAdminMutation(() =>
      api.admin(
        selectedWritingId ? `/writing/${encodeURIComponent(selectedWritingId)}` : '/writing',
        selectedWritingId ? 'PATCH' : 'POST',
        payload,
      ),
    );
    if (result) cancelWritingEdit();
  };

  const deleteWriting = async (id) => {
    const result = await runAdminMutation(() =>
      api.admin(`/writing/${encodeURIComponent(id)}`, 'DELETE'),
    );
    if (!result && writing.some((article) => article.id === id)) return;
    cancelWritingEdit();
  };

  const uploadImage = async (file) => {
    setApiError('');
    try {
      return await api.uploadImage(file);
    } catch (error) {
      setApiError(getErrorMessage(error));
      throw error;
    }
  };

  const uploadDocument = async ({ kind, title, file }) => {
    setApiError('');
    try {
      const document = await api.uploadDocument({ kind, title, file });
      setDocuments((previous) => [
        ...previous.filter((item) => item.kind !== kind),
        document,
      ]);
      return document;
    } catch (error) {
      setApiError(getErrorMessage(error));
      throw error;
    }
  };

  const loadInquiries = useCallback(async () => {
    setInquiriesLoading(true);
    setApiError('');
    try {
      setInquiries(await api.admin('/inquiries'));
    } catch (error) {
      setApiError(getErrorMessage(error));
    } finally {
      setInquiriesLoading(false);
    }
  }, []);

  const updateInquiry = async (id, status) => {
    const updated = await runAdminMutation(() =>
      api.admin(`/inquiries/${encodeURIComponent(id)}`, 'PATCH', { status }),
    );
    if (updated) setInquiries((previous) => previous.map((item) => item.id === id ? updated : item));
  };

  const deleteInquiry = async (id) => {
    const result = await runAdminMutation(() =>
      api.admin(`/inquiries/${encodeURIComponent(id)}`, 'DELETE'),
    );
    if (result || !inquiries.some((inquiry) => inquiry.id === id)) {
      setInquiries((previous) => previous.filter((item) => item.id !== id));
    }
  };

  const featuredBuild = builds.find((build) => build.featured) || builds[0];
  const secondaryBuilds = builds.filter((build) => build.id !== featuredBuild?.id);

  return {
    builds,
    graphics,
    writing,
    documents,
    featuredBuild,
    secondaryBuilds,
    isLoading,
    apiError,
    refreshData,
    activeCaseStudy,
    setActiveCaseStudy,
    lightboxState,
    setLightboxState,
    closeLightbox,
    stepSlide,
    pdfModal,
    setPdfModal,
    copiedEmail,
    handleCopyEmail,
    inquiryForm,
    setInquiryForm,
    inquiryError,
    inquirySubmitted,
    setInquirySubmitted,
    inquiryLoading,
    toggleFocusChip,
    handleInquirySubmit,
    cmsTab,
    setCmsTab,
    buildForm,
    setBuildForm,
    selectedBuildId,
    selectBuild,
    cancelBuildEdit,
    saveBuild,
    deleteBuild,
    fetchGithubTechnologies,
    githubStatus,
    cycleBuildStatus,
    graphicForm,
    setGraphicForm,
    selectedGraphicId,
    selectGraphic,
    cancelGraphicEdit,
    saveGraphic,
    deleteGraphic,
    writingForm,
    setWritingForm,
    selectedWritingId,
    selectWriting,
    cancelWritingEdit,
    saveWriting,
    deleteWriting,
    uploadImage,
    uploadDocument,
    adminAuthenticated,
    authLoading,
    authError,
    loginAdmin,
    verifyAdmin,
    logoutAdmin,
    inquiries,
    inquiriesLoading,
    loadInquiries,
    updateInquiry,
    deleteInquiry,
  };
}
