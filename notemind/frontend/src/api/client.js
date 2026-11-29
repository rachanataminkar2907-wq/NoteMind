const BASE = '/api';

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });
  const isJson = (res.headers.get('content-type') || '').includes('application/json');
  const body = isJson ? await res.json() : await res.text();
  if (!res.ok) {
    const message = (body && body.error) || `Request failed (${res.status})`;
    const err = new Error(message);
    err.status = res.status;
    throw err;
  }
  return body;
}

export const api = {
  health: () => request('/health'),
  aiStatus: () => request('/ai/status'),
  aiQuestions: () => request('/ai/questions'),
  chat: (payload) => request('/ai/chat', { method: 'POST', body: JSON.stringify(payload) }),

  listLectures: (q = '') => request(`/lectures${q ? `?q=${encodeURIComponent(q)}` : ''}`),
  getLecture: (id) => request(`/lectures/${id}`),
  createLecture: (payload) => request('/lectures', { method: 'POST', body: JSON.stringify(payload) }),
  updateLecture: (id, payload) => request(`/lectures/${id}`, { method: 'PATCH', body: JSON.stringify(payload) }),
  addLectureSegment: (id, payload) => request(`/lectures/${id}/transcript`, { method: 'POST', body: JSON.stringify(payload) }),
  generateNotes: (id) => request(`/lectures/${id}/generate`, { method: 'POST' }),
  saveNotes: (id, notes) => request(`/lectures/${id}/notes`, { method: 'PUT', body: JSON.stringify(notes) }),
  attachMaterial: (id, materialId) => request(`/lectures/${id}/materials/${materialId}`, { method: 'POST' }),
  deleteLecture: (id) => request(`/lectures/${id}`, { method: 'DELETE' }),

  listMeetings: (q = '') => request(`/meetings${q ? `?q=${encodeURIComponent(q)}` : ''}`),
  getMeeting: (id) => request(`/meetings/${id}`),
  createMeeting: (payload) => request('/meetings', { method: 'POST', body: JSON.stringify(payload) }),
  addMeetingSegment: (id, payload) => request(`/meetings/${id}/transcript`, { method: 'POST', body: JSON.stringify(payload) }),
  generateMinutes: (id) => request(`/meetings/${id}/generate`, { method: 'POST' }),
  saveMinutes: (id, minutes) => request(`/meetings/${id}/minutes`, { method: 'PUT', body: JSON.stringify(minutes) }),
  deleteMeeting: (id) => request(`/meetings/${id}`, { method: 'DELETE' }),

  listMaterials: () => request('/materials'),
  deleteMaterial: (id) => request(`/materials/${id}`, { method: 'DELETE' }),
  uploadMaterial: async (formData) => {
    const res = await fetch(`${BASE}/materials`, { method: 'POST', body: formData });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(body.error || 'Upload failed');
    return body;
  },

  listMindMaps: () => request('/mindmaps'),
  getMindMap: (id) => request(`/mindmaps/${id}`),
  buildMindMap: (refType, refId) => request(`/mindmaps/build/${refType}/${refId}`, { method: 'POST' }),
  deleteMindMap: (id) => request(`/mindmaps/${id}`, { method: 'DELETE' }),

  demoStatus: () => request('/demo/status'),
  seedDemo: () => request('/demo/seed', { method: 'POST' }),
  demoLecture: (payload) => request('/demo/lecture', { method: 'POST', body: JSON.stringify(payload) }),
  demoMeeting: (payload) => request('/demo/meeting', { method: 'POST', body: JSON.stringify(payload) }),
};

export const pdfUrl = {
  lecture: (id) => `${BASE}/lectures/${id}/pdf`,
  meeting: (id) => `${BASE}/meetings/${id}/pdf`,
};
