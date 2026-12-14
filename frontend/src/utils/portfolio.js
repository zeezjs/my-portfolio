export function parseGitHubRepository(url) {
  try {
    const parsed = new URL(url);
    if (parsed.hostname !== 'github.com') return null;

    const segments = parsed.pathname.split('/').filter(Boolean);
    if (segments.length < 2) return null;

    const owner = segments[0];
    const repository = segments[1].replace(/\.git$/i, '');
    if (!owner || !repository) return null;

    return { owner, repository };
  } catch {
    return null;
  }
}

export function getBuildLinks(build) {
  return {
    repoUrl: build.repoUrl || (build.linkType === 'repo' || build.linkType === 'case-study'
      ? build.outboundUrl
      : ''),
    liveUrl: build.liveUrl || '',
  };
}
