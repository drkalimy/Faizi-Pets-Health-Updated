/**
 * Typed fetch helpers for the Faizi Pets API.
 * All requests send cookies (credentials: 'include') so the admin
 * session cookie set by POST /api/auth/login is carried along.
 */

export interface CategoryRef {
  id?: string;
  name: string;
  slug: string;
  description?: string | null;
  postCount?: number;
  _count?: { posts?: number };
}

export interface TagRef {
  id?: string;
  name: string;
  slug: string;
  postCount?: number;
  _count?: { posts?: number };
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt?: string | null;
  content?: string;
  featuredImage?: string | null;
  featuredImageAlt?: string | null;
  seoTitle?: string | null;
  seoDescription?: string | null;
  status?: string;
  publishedAt?: string | null;
  createdAt?: string;
  updatedAt?: string;
  category?: CategoryRef | null;
  categoryId?: string | null;
  tags?: TagRef[];
  author?: { id?: string; name: string; email?: string } | null;
}

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: string;
}

export interface Appointment {
  id: string;
  ownerName: string;
  phone: string;
  email?: string | null;
  petName?: string | null;
  petType?: string | null;
  service: string;
  preferredDate?: string | null;
  preferredTime?: string | null;
  notes?: string | null;
  status: string;
  createdAt?: string;
}

export interface PostInput {
  title: string;
  slug: string;
  excerpt?: string;
  content: string;
  featuredImage?: string | null;
  featuredImageAlt?: string;
  seoTitle?: string;
  seoDescription?: string;
  status: 'DRAFT' | 'PUBLISHED';
  categoryId?: string | null;
  tagIds?: string[];
}

export class ApiError extends Error {
  status: number;
  data: Record<string, unknown>;
  constructor(status: number, message: string, data: Record<string, unknown> = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

export async function apiFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  let res: Response;
  try {
    res = await fetch(path, {
      credentials: 'include',
      headers: {
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...(options.headers || {}),
      },
      ...options,
    });
  } catch {
    throw new ApiError(0, 'Could not reach the server. Please check your connection and try again.');
  }

  const text = await res.text();
  let data: Record<string, unknown> = {};
  if (text) {
    try {
      data = JSON.parse(text) as Record<string, unknown>;
    } catch {
      data = { error: text };
    }
  }

  if (!res.ok) {
    const message =
      (typeof data.error === 'string' && data.error) ||
      (typeof data.message === 'string' && data.message) ||
      `Request failed (${res.status}). Please try again.`;
    throw new ApiError(res.status, message, data);
  }
  return data as T;
}

const qs = (params: Record<string, string | number | undefined>) => {
  const sp = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== '') sp.set(k, String(v));
  });
  const s = sp.toString();
  return s ? `?${s}` : '';
};

/* ---------------- Public blog ---------------- */

export interface PostsResponse {
  posts: BlogPost[];
  dbConfigured?: boolean;
  total?: number;
  page?: number;
  totalPages?: number;
  pagination?: { page?: number; totalPages?: number; total?: number };
}

export const getPosts = (params: { category?: string; search?: string; page?: number } = {}) =>
  apiFetch<PostsResponse>(`/api/posts${qs(params)}`);

export const getPost = (slug: string) =>
  apiFetch<{ post: BlogPost }>(`/api/posts/${encodeURIComponent(slug)}`);

export const getCategories = () =>
  apiFetch<{ categories: CategoryRef[] }>('/api/categories');

export const getCategory = (slug: string) =>
  apiFetch<{ category: CategoryRef; posts: BlogPost[] }>(
    `/api/categories/${encodeURIComponent(slug)}`,
  );

/* ---------------- Appointments ---------------- */

export interface AppointmentInput {
  ownerName: string;
  phone: string;
  email?: string;
  petName?: string;
  petType?: string;
  service: string;
  preferredDate?: string;
  preferredTime?: string;
  notes?: string;
}

export const createAppointment = (input: AppointmentInput) =>
  apiFetch<{ ok: boolean; id?: string; whatsappUrl?: string }>('/api/appointments', {
    method: 'POST',
    body: JSON.stringify(input),
  });

/* ---------------- Auth ---------------- */

export const login = (email: string, password: string) =>
  apiFetch<{ user: AdminUser }>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });

export const logout = () => apiFetch<{ ok: boolean }>('/api/auth/logout', { method: 'POST' });

export const getMe = () => apiFetch<{ user: AdminUser }>('/api/auth/me');

/* ---------------- Admin ---------------- */

export const getAdminStats = () =>
  apiFetch<{ stats?: Record<string, unknown> } & Record<string, unknown>>('/api/admin/stats');

export const getAdminPosts = () =>
  apiFetch<{ posts: BlogPost[] }>('/api/admin/posts');

export const getAdminPost = (id: string) =>
  apiFetch<{ post: BlogPost }>(`/api/admin/posts/${encodeURIComponent(id)}`);

export const createAdminPost = (input: PostInput) =>
  apiFetch<{ post: BlogPost }>('/api/admin/posts', {
    method: 'POST',
    body: JSON.stringify(input),
  });

export const updateAdminPost = (id: string, input: PostInput) =>
  apiFetch<{ post: BlogPost }>(`/api/admin/posts/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: JSON.stringify(input),
  });

export const deleteAdminPost = (id: string) =>
  apiFetch<{ ok: boolean }>(`/api/admin/posts/${encodeURIComponent(id)}`, { method: 'DELETE' });

export const publishAdminPost = (id: string) =>
  apiFetch<{ post: BlogPost }>(`/api/admin/posts/${encodeURIComponent(id)}/publish`, {
    method: 'POST',
  });

export const unpublishAdminPost = (id: string) =>
  apiFetch<{ post: BlogPost }>(`/api/admin/posts/${encodeURIComponent(id)}/unpublish`, {
    method: 'POST',
  });

export interface TaxonomyInput {
  name: string;
  slug: string;
  description?: string;
}

export const getAdminCategories = () =>
  apiFetch<{ categories: CategoryRef[] }>('/api/admin/categories');

export const createAdminCategory = (input: TaxonomyInput) =>
  apiFetch<{ category: CategoryRef }>('/api/admin/categories', {
    method: 'POST',
    body: JSON.stringify(input),
  });

export const updateAdminCategory = (id: string, input: TaxonomyInput) =>
  apiFetch<{ category: CategoryRef }>(`/api/admin/categories/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: JSON.stringify(input),
  });

export const deleteAdminCategory = (id: string) =>
  apiFetch<{ ok: boolean }>(`/api/admin/categories/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });

export const getAdminTags = () => apiFetch<{ tags: TagRef[] }>('/api/admin/tags');

export const createAdminTag = (input: TaxonomyInput) =>
  apiFetch<{ tag: TagRef }>('/api/admin/tags', {
    method: 'POST',
    body: JSON.stringify({ name: input.name, slug: input.slug }),
  });

export const updateAdminTag = (id: string, input: TaxonomyInput) =>
  apiFetch<{ tag: TagRef }>(`/api/admin/tags/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: JSON.stringify({ name: input.name, slug: input.slug }),
  });

export const deleteAdminTag = (id: string) =>
  apiFetch<{ ok: boolean }>(`/api/admin/tags/${encodeURIComponent(id)}`, { method: 'DELETE' });

export const getAdminAppointments = () =>
  apiFetch<{ appointments: Appointment[] }>('/api/admin/appointments');

export const updateAppointmentStatus = (id: string, status: string) =>
  apiFetch<{ appointment: Appointment }>(`/api/admin/appointments/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });

/* ---------------- Media (signed Cloudinary upload) ---------------- */

export interface MediaSignature {
  timestamp: number | string;
  signature: string;
  apiKey: string;
  cloudName: string;
  folder?: string;
}

export const signMediaUpload = () =>
  apiFetch<MediaSignature>('/api/admin/media/sign', { method: 'POST', body: JSON.stringify({}) });

export const recordMedia = (record: {
  url: string;
  publicId?: string;
  alt?: string;
  width?: number;
  height?: number;
}) =>
  apiFetch<{ ok?: boolean }>('/api/admin/media', {
    method: 'POST',
    body: JSON.stringify(record),
  });

export interface CloudinaryUploadResult {
  secureUrl: string;
  publicId?: string;
  width?: number;
  height?: number;
}

/** Upload a file straight to Cloudinary using a server-issued signature. */
export async function uploadToCloudinary(file: File): Promise<CloudinaryUploadResult> {
  const sig = await signMediaUpload();
  const form = new FormData();
  form.append('file', file);
  form.append('api_key', sig.apiKey);
  form.append('timestamp', String(sig.timestamp));
  form.append('signature', sig.signature);
  if (sig.folder) form.append('folder', sig.folder);

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${encodeURIComponent(sig.cloudName)}/image/upload`,
    { method: 'POST', body: form },
  );
  const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  if (!res.ok || typeof data.secure_url !== 'string') {
    const err = data.error as { message?: string } | undefined;
    throw new ApiError(res.status, err?.message || 'Image upload failed. Please try again.');
  }
  return {
    secureUrl: data.secure_url,
    publicId: typeof data.public_id === 'string' ? data.public_id : undefined,
    width: typeof data.width === 'number' ? data.width : undefined,
    height: typeof data.height === 'number' ? data.height : undefined,
  };
}
