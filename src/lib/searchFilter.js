const VISIBLE_STATUSES = new Set(['LIVE', 'FUNDED']);

export function filterProperties(props, query) {
  const q = String(query || '').trim().toLowerCase();
  return props.filter(
    (p) =>
      VISIBLE_STATUSES.has(p.status) &&
      (!q || [p.title, p.city, p.state].filter(Boolean).join(' ').toLowerCase().includes(q)),
  );
}
