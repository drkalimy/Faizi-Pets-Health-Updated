import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, ExternalLink, Loader2, PenSquare, Pencil, Search, Trash2, Globe, FileEdit } from 'lucide-react';
import {
  ApiError,
  BlogPost,
  deleteAdminPost,
  getAdminPosts,
  publishAdminPost,
  unpublishAdminPost,
} from '../../lib/api';
import { formatDate } from '../../lib/utils';
import { ErrorState, LoadingState } from '../shared';
import { AdminAlert, AdminPageHeader, StatusBadge, inputCls, isPublished, primaryBtn } from './adminShared';

export default function PostsPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'PUBLISHED' | 'DRAFT'>('ALL');
  const [busyId, setBusyId] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await getAdminPosts();
      setPosts(res.posts || []);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Could not load posts.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const filtered = useMemo(
    () =>
      posts.filter((post) => {
        if (statusFilter === 'PUBLISHED' && !isPublished(post.status)) return false;
        if (statusFilter === 'DRAFT' && isPublished(post.status)) return false;
        const q = search.trim().toLowerCase();
        if (!q) return true;
        return (
          post.title.toLowerCase().includes(q) ||
          post.slug.toLowerCase().includes(q) ||
          (post.category?.name || '').toLowerCase().includes(q)
        );
      }),
    [posts, search, statusFilter],
  );

  const runAction = async (post: BlogPost, action: 'publish' | 'unpublish' | 'delete') => {
    if (action === 'delete' && !window.confirm(`Delete "${post.title}" permanently? This cannot be undone.`)) {
      return;
    }
    setBusyId(post.id);
    setNotice('');
    setError('');
    try {
      if (action === 'delete') {
        await deleteAdminPost(post.id);
        setPosts((prev) => prev.filter((p) => p.id !== post.id));
        setNotice(`Deleted "${post.title}".`);
      } else {
        const res = action === 'publish' ? await publishAdminPost(post.id) : await unpublishAdminPost(post.id);
        setPosts((prev) =>
          prev.map((p) => (p.id === post.id ? { ...p, ...(res.post || {}), status: action === 'publish' ? 'PUBLISHED' : 'DRAFT' } : p)),
        );
        setNotice(action === 'publish' ? `Published "${post.title}".` : `Moved "${post.title}" back to drafts.`);
      }
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'That action failed. Please try again.');
    } finally {
      setBusyId('');
    }
  };

  return (
    <div>
      <AdminPageHeader
        title="Blog Posts"
        description="Create, edit, publish and unpublish articles for the Faizi Pets blog."
        action={
          <Link to="/admin/posts/new" className={primaryBtn}>
            <PenSquare className="h-4 w-4" /> New Post
          </Link>
        }
      />

      {notice && <AdminAlert kind="success">{notice}</AdminAlert>}
      {error && !loading && posts.length > 0 && <AdminAlert kind="error">{error}</AdminAlert>}

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <label htmlFor="posts-search" className="sr-only">Search posts</label>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <input
            id="posts-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title, slug or category…"
            className={`${inputCls} pl-10`}
          />
        </div>
        <div>
          <label htmlFor="posts-status" className="sr-only">Filter by status</label>
          <select
            id="posts-status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
            className={inputCls}
          >
            <option value="ALL">All statuses</option>
            <option value="PUBLISHED">Published</option>
            <option value="DRAFT">Drafts</option>
          </select>
        </div>
      </div>

      {loading ? (
        <LoadingState label="Loading posts…" />
      ) : error && posts.length === 0 ? (
        <ErrorState message={error} onRetry={load} />
      ) : filtered.length === 0 ? (
        <div className="rounded-3xl border border-slate-100 bg-white px-6 py-14 text-center shadow-sm">
          <h2 className="text-xl font-black text-slate-900 font-outfit">
            {posts.length === 0 ? 'No posts yet' : 'No posts match your filters'}
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
            {posts.length === 0
              ? 'Write your first pet care article — it will appear on the public blog once published.'
              : 'Try a different search term or status filter.'}
          </p>
          {posts.length === 0 && (
            <Link to="/admin/posts/new" className={`${primaryBtn} mt-6`}>
              <PenSquare className="h-4 w-4" /> Write Your First Post
            </Link>
          )}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-3xl border border-slate-100 bg-white shadow-sm">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-slate-50 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
              <tr>
                <th scope="col" className="px-5 py-3.5">Post</th>
                <th scope="col" className="px-5 py-3.5">Category</th>
                <th scope="col" className="px-5 py-3.5">Status</th>
                <th scope="col" className="px-5 py-3.5">Updated</th>
                <th scope="col" className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((post) => (
                <tr key={post.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      {post.featuredImage ? (
                        <img src={post.featuredImage} alt="" className="h-11 w-16 shrink-0 rounded-lg object-cover" />
                      ) : (
                        <span className="flex h-11 w-16 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#0F2C59] to-[#1d4e8f] text-[9px] font-extrabold uppercase tracking-wider text-sky-200">
                          No image
                        </span>
                      )}
                      <div className="min-w-0">
                        <Link to={`/admin/posts/${post.id}/edit`} className="block max-w-xs truncate font-bold text-slate-900 hover:text-[#92140C]">
                          {post.title}
                        </Link>
                        <p className="max-w-xs truncate text-xs text-slate-400">/blog/{post.slug}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-slate-600">{post.category?.name || '—'}</td>
                  <td className="px-5 py-4"><StatusBadge status={post.status} /></td>
                  <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                    {formatDate(post.updatedAt || post.publishedAt || post.createdAt) || '—'}
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex flex-wrap items-center justify-end gap-1.5">
                      <Link
                        to={`/admin/posts/${post.id}/edit`}
                        aria-label={`Edit ${post.title}`}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:border-red-200 hover:text-[#92140C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C]"
                      >
                        <Pencil className="h-3.5 w-3.5" /> Edit
                      </Link>
                      <Link
                        to={`/admin/posts/${post.id}/preview`}
                        aria-label={`Preview ${post.title}`}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:border-red-200 hover:text-[#92140C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C]"
                      >
                        <Eye className="h-3.5 w-3.5" /> Preview
                      </Link>
                      {isPublished(post.status) && (
                        <Link
                          to={`/blog/${post.slug}`}
                          aria-label={`View ${post.title} on the website`}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:border-red-200 hover:text-[#92140C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C]"
                        >
                          <ExternalLink className="h-3.5 w-3.5" /> View
                        </Link>
                      )}
                      <button
                        type="button"
                        disabled={busyId === post.id}
                        onClick={() => runAction(post, isPublished(post.status) ? 'unpublish' : 'publish')}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:border-emerald-300 hover:text-emerald-700 disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C] cursor-pointer"
                      >
                        {busyId === post.id ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : isPublished(post.status) ? (
                          <FileEdit className="h-3.5 w-3.5" />
                        ) : (
                          <Globe className="h-3.5 w-3.5" />
                        )}
                        {isPublished(post.status) ? 'Unpublish' : 'Publish'}
                      </button>
                      <button
                        type="button"
                        disabled={busyId === post.id}
                        onClick={() => runAction(post, 'delete')}
                        aria-label={`Delete ${post.title}`}
                        className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-bold text-[#92140C] hover:bg-red-100 disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C] cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
