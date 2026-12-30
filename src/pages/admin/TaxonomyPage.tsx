import React, { useCallback, useEffect, useState } from 'react';
import { Loader2, Pencil, Plus, Trash2, X } from 'lucide-react';
import {
  ApiError,
  CategoryRef,
  TagRef,
  createAdminCategory,
  createAdminTag,
  deleteAdminCategory,
  deleteAdminTag,
  getAdminCategories,
  getAdminTags,
  updateAdminCategory,
  updateAdminTag,
} from '../../lib/api';
import { slugify } from '../../lib/utils';
import { ErrorState, LoadingState } from '../shared';
import {
  AdminAlert,
  AdminPageHeader,
  inputCls,
  labelCls,
  primaryBtn,
  secondaryBtn,
} from './adminShared';

type Item = CategoryRef | TagRef;

export default function TaxonomyPage({ kind }: { kind: 'categories' | 'tags' }) {
  const isCategory = kind === 'categories';
  const singular = isCategory ? 'Category' : 'Tag';
  const plural = isCategory ? 'Categories' : 'Tags';

  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [editing, setEditing] = useState<Item | null>(null);
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [slugTouched, setSlugTouched] = useState(false);
  const [description, setDescription] = useState('');
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      if (isCategory) {
        const res = await getAdminCategories();
        setItems(res.categories || []);
      } else {
        const res = await getAdminTags();
        setItems(res.tags || []);
      }
    } catch (err) {
      setError(err instanceof ApiError ? err.message : `Could not load ${plural.toLowerCase()}.`);
    } finally {
      setLoading(false);
    }
  }, [isCategory, plural]);

  useEffect(() => {
    load();
  }, [load]);

  const resetForm = () => {
    setEditing(null);
    setName('');
    setSlug('');
    setSlugTouched(false);
    setDescription('');
  };

  const startEdit = (item: Item) => {
    setEditing(item);
    setName(item.name);
    setSlug(item.slug);
    setSlugTouched(true);
    setDescription(isCategory ? (item as CategoryRef).description || '' : '');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSaving(true);
    setError('');
    setNotice('');
    const payload = {
      name: name.trim(),
      slug: slugify(slug || name),
      ...(isCategory ? { description: description.trim() || undefined } : {}),
    };
    try {
      if (editing?.id) {
        const res = isCategory
          ? await updateAdminCategory(editing.id, payload)
          : await updateAdminTag(editing.id, payload);
        const updated = isCategory
          ? (res as { category: CategoryRef }).category
          : (res as { tag: TagRef }).tag;
        setItems((prev) => prev.map((i) => (i.id === editing.id ? { ...i, ...updated } : i)));
        setNotice(`${singular} "${payload.name}" updated.`);
      } else {
        const res = isCategory
          ? await createAdminCategory(payload)
          : await createAdminTag(payload);
        const created = isCategory
          ? (res as { category: CategoryRef }).category
          : (res as { tag: TagRef }).tag;
        setItems((prev) => [...prev, created]);
        setNotice(`${singular} "${payload.name}" created.`);
      }
      resetForm();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : `Could not save that ${singular.toLowerCase()}.`);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item: Item) => {
    if (!item.id) return;
    if (!window.confirm(`Delete ${singular.toLowerCase()} "${item.name}"? Posts using it will keep their content.`)) {
      return;
    }
    setBusyId(item.id);
    setError('');
    setNotice('');
    try {
      if (isCategory) await deleteAdminCategory(item.id);
      else await deleteAdminTag(item.id);
      setItems((prev) => prev.filter((i) => i.id !== item.id));
      if (editing?.id === item.id) resetForm();
      setNotice(`${singular} "${item.name}" deleted.`);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : `Could not delete that ${singular.toLowerCase()}.`);
    } finally {
      setBusyId('');
    }
  };

  const postCount = (item: Item) => item.postCount ?? item._count?.posts;

  return (
    <div>
      <AdminPageHeader
        title={plural}
        description={
          isCategory
            ? 'Group blog articles into categories visitors can browse, e.g. Vaccination, Nutrition, Grooming.'
            : 'Label blog articles with tags so related topics are easy to find.'
        }
      />

      {notice && <AdminAlert kind="success">{notice}</AdminAlert>}
      {error && items.length > 0 && <AdminAlert kind="error">{error}</AdminAlert>}

      <form
        onSubmit={handleSubmit}
        className="mb-8 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-7"
        aria-label={editing ? `Edit ${singular.toLowerCase()}` : `Create ${singular.toLowerCase()}`}
      >
        <h2 className="text-lg font-black text-slate-900 font-outfit">
          {editing ? `Edit ${singular}: ${editing.name}` : `New ${singular}`}
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="tax-name" className={labelCls}>{singular} name *</label>
            <input
              id="tax-name"
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (!slugTouched) setSlug(slugify(e.target.value));
              }}
              placeholder={isCategory ? 'e.g. Vaccination & Prevention' : 'e.g. Puppy Care'}
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="tax-slug" className={labelCls}>Slug (URL)</label>
            <input
              id="tax-slug"
              value={slug}
              onChange={(e) => {
                setSlug(e.target.value);
                setSlugTouched(true);
              }}
              onBlur={() => setSlug(slugify(slug))}
              placeholder="auto-generated-from-name"
              className={inputCls}
            />
            {isCategory && slug && (
              <p className="mt-1.5 text-xs text-slate-400">Public URL: /blog/category/{slugify(slug)}</p>
            )}
          </div>
          {isCategory && (
            <div className="sm:col-span-2">
              <label htmlFor="tax-description" className={labelCls}>Description</label>
              <textarea
                id="tax-description"
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Short description shown on the category page…"
                className={inputCls}
              />
            </div>
          )}
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <button type="submit" disabled={saving || !name.trim()} className={primaryBtn}>
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
            {editing ? `Save ${singular}` : `Create ${singular}`}
          </button>
          {editing && (
            <button type="button" onClick={resetForm} className={secondaryBtn}>
              <X className="h-4 w-4" /> Cancel Editing
            </button>
          )}
        </div>
      </form>

      {loading ? (
        <LoadingState label={`Loading ${plural.toLowerCase()}…`} />
      ) : error && items.length === 0 ? (
        <ErrorState message={error} onRetry={load} />
      ) : items.length === 0 ? (
        <div className="rounded-3xl border border-slate-100 bg-white px-6 py-14 text-center shadow-sm">
          <h2 className="text-xl font-black text-slate-900 font-outfit">No {plural.toLowerCase()} yet</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
            Create your first {singular.toLowerCase()} using the form above.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-3xl border border-slate-100 bg-white shadow-sm">
          <table className="w-full min-w-[620px] text-left text-sm">
            <thead className="bg-slate-50 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
              <tr>
                <th scope="col" className="px-5 py-3.5">Name</th>
                <th scope="col" className="px-5 py-3.5">Slug</th>
                {isCategory && <th scope="col" className="px-5 py-3.5">Description</th>}
                <th scope="col" className="px-5 py-3.5">Posts</th>
                <th scope="col" className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {items.map((item) => (
                <tr key={item.id || item.slug} className="hover:bg-slate-50/70">
                  <td className="px-5 py-4 font-bold text-slate-900">{item.name}</td>
                  <td className="px-5 py-4 text-slate-500">{item.slug}</td>
                  {isCategory && (
                    <td className="max-w-xs truncate px-5 py-4 text-slate-500">
                      {(item as CategoryRef).description || '—'}
                    </td>
                  )}
                  <td className="px-5 py-4 text-slate-600">{postCount(item) ?? '—'}</td>
                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => startEdit(item)}
                        aria-label={`Edit ${item.name}`}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:border-red-200 hover:text-[#92140C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C] cursor-pointer"
                      >
                        <Pencil className="h-3.5 w-3.5" /> Edit
                      </button>
                      <button
                        type="button"
                        disabled={busyId === item.id}
                        onClick={() => handleDelete(item)}
                        aria-label={`Delete ${item.name}`}
                        className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-bold text-[#92140C] hover:bg-red-100 disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C] cursor-pointer"
                      >
                        {busyId === item.id ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Trash2 className="h-3.5 w-3.5" />}
                        Delete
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
