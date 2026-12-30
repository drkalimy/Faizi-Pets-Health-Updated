import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Bold,
  Eye,
  Globe,
  Heading2,
  Heading3,
  Image as ImageIcon,
  Italic,
  Link2,
  List,
  ListOrdered,
  Loader2,
  PencilLine,
  Quote,
  Save,
  Strikethrough,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  ApiError,
  CategoryRef,
  TagRef,
  createAdminPost,
  createAdminTag,
  deleteAdminPost,
  getAdminCategories,
  getAdminPost,
  getAdminTags,
  publishAdminPost,
  recordMedia,
  unpublishAdminPost,
  updateAdminPost,
  uploadToCloudinary,
} from '../../lib/api';
import { MarkdownContent } from '../../lib/markdown';
import { slugify } from '../../lib/utils';
import { ErrorState, LoadingState } from '../shared';
import {
  AdminAlert,
  AdminPageHeader,
  StatusBadge,
  dangerBtn,
  inputCls,
  isPublished,
  labelCls,
  primaryBtn,
  secondaryBtn,
} from './adminShared';

function CharCount({ value, min, max }: { value: string; min: number; max: number }) {
  const len = value.length;
  const ok = len >= min && len <= max;
  return (
    <p className={`mt-1.5 text-xs font-semibold ${len === 0 ? 'text-slate-400' : ok ? 'text-emerald-600' : 'text-amber-600'}`}>
      {len} characters{len > 0 && (ok ? ' — good length' : ` — aim for ${min}–${max}`)}
    </p>
  );
}

export default function PostEditorPage() {
  const { id } = useParams();
  const isNew = !id;
  const navigate = useNavigate();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const featuredFileRef = useRef<HTMLInputElement>(null);
  const contentFileRef = useRef<HTMLInputElement>(null);

  const [loading, setLoading] = useState(!isNew);
  const [loadError, setLoadError] = useState('');
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState<'featured' | 'content' | ''>('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [showPreview, setShowPreview] = useState(false);
  const [currentStatus, setCurrentStatus] = useState<string>('DRAFT');

  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [slugTouched, setSlugTouched] = useState(false);
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [tagsInput, setTagsInput] = useState('');
  const [featuredImage, setFeaturedImage] = useState('');
  const [featuredImageAlt, setFeaturedImageAlt] = useState('');
  const [seoTitle, setSeoTitle] = useState('');
  const [seoDescription, setSeoDescription] = useState('');
  const [status, setStatus] = useState<'DRAFT' | 'PUBLISHED'>('DRAFT');

  const [categories, setCategories] = useState<CategoryRef[]>([]);
  const [existingTags, setExistingTags] = useState<TagRef[]>([]);

  const load = useCallback(async () => {
    setLoading(true);
    setLoadError('');
    try {
      const [catsRes, tagsRes] = await Promise.all([
        getAdminCategories().catch(() => ({ categories: [] as CategoryRef[] })),
        getAdminTags().catch(() => ({ tags: [] as TagRef[] })),
      ]);
      setCategories(catsRes.categories || []);
      setExistingTags(tagsRes.tags || []);

      if (id) {
        const { post } = await getAdminPost(id);
        setTitle(post.title || '');
        setSlug(post.slug || '');
        setSlugTouched(true);
        setExcerpt(post.excerpt || '');
        setContent(post.content || '');
        setCategoryId(post.category?.id || post.categoryId || '');
        setTagsInput((post.tags || []).map((t) => t.name).join(', '));
        setFeaturedImage(post.featuredImage || '');
        setFeaturedImageAlt(post.featuredImageAlt || '');
        setSeoTitle(post.seoTitle || '');
        setSeoDescription(post.seoDescription || '');
        setCurrentStatus(post.status || 'DRAFT');
        setStatus(isPublished(post.status) ? 'PUBLISHED' : 'DRAFT');
      }
    } catch (err) {
      setLoadError(err instanceof ApiError ? err.message : 'Could not load this post.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  /* ---------- Markdown toolbar helpers ---------- */
  const applyToSelection = (before: string, after: string, placeholder: string) => {
    const ta = textareaRef.current;
    if (!ta) return;
    const start = ta.selectionStart ?? content.length;
    const end = ta.selectionEnd ?? content.length;
    const selected = content.slice(start, end) || placeholder;
    const next = content.slice(0, start) + before + selected + after + content.slice(end);
    setContent(next);
    requestAnimationFrame(() => {
      ta.focus();
      ta.setSelectionRange(start + before.length, start + before.length + selected.length);
    });
  };

  const prefixLines = (prefix: string) => {
    const ta = textareaRef.current;
    if (!ta) return;
    const start = ta.selectionStart ?? 0;
    const lineStart = content.lastIndexOf('\n', start - 1) + 1;
    const next = content.slice(0, lineStart) + prefix + content.slice(lineStart);
    setContent(next);
    requestAnimationFrame(() => {
      ta.focus();
      ta.setSelectionRange(start + prefix.length, start + prefix.length);
    });
  };

  const insertAtCursor = (text: string) => {
    const ta = textareaRef.current;
    const start = ta?.selectionStart ?? content.length;
    const next = content.slice(0, start) + text + content.slice(start);
    setContent(next);
    requestAnimationFrame(() => {
      ta?.focus();
      ta?.setSelectionRange(start + text.length, start + text.length);
    });
  };

  const toolbar: { label: string; icon: React.ReactNode; onClick: () => void }[] = [
    { label: 'Bold', icon: <Bold className="h-4 w-4" />, onClick: () => applyToSelection('**', '**', 'bold text') },
    { label: 'Italic', icon: <Italic className="h-4 w-4" />, onClick: () => applyToSelection('*', '*', 'italic text') },
    { label: 'Strikethrough', icon: <Strikethrough className="h-4 w-4" />, onClick: () => applyToSelection('~~', '~~', 'text') },
    { label: 'Heading 2', icon: <Heading2 className="h-4 w-4" />, onClick: () => prefixLines('## ') },
    { label: 'Heading 3', icon: <Heading3 className="h-4 w-4" />, onClick: () => prefixLines('### ') },
    { label: 'Bulleted list', icon: <List className="h-4 w-4" />, onClick: () => prefixLines('- ') },
    { label: 'Numbered list', icon: <ListOrdered className="h-4 w-4" />, onClick: () => prefixLines('1. ') },
    { label: 'Quote', icon: <Quote className="h-4 w-4" />, onClick: () => prefixLines('> ') },
    { label: 'Link', icon: <Link2 className="h-4 w-4" />, onClick: () => applyToSelection('[', '](https://)', 'link text') },
    { label: 'Image', icon: <ImageIcon className="h-4 w-4" />, onClick: () => insertAtCursor('\n\n![Describe this image](https://)\n\n') },
  ];

  /* ---------- Image upload ---------- */
  const handleUpload = async (file: File, target: 'featured' | 'content') => {
    setUploading(target);
    setError('');
    setNotice('');
    try {
      const result = await uploadToCloudinary(file);
      // Record the upload in the media library; failure here must not lose the image.
      recordMedia({
        url: result.secureUrl,
        publicId: result.publicId,
        alt: target === 'featured' ? featuredImageAlt || title : undefined,
        width: result.width,
        height: result.height,
      }).catch(() => undefined);

      if (target === 'featured') {
        setFeaturedImage(result.secureUrl);
        if (!featuredImageAlt && title) setFeaturedImageAlt(title);
        setNotice('Featured image uploaded.');
      } else {
        insertAtCursor(`\n\n![${title || 'Clinic photo'}](${result.secureUrl})\n\n`);
        setNotice('Image uploaded and inserted into the article. Edit its description in the brackets for accessibility.');
      }
    } catch (err) {
      setError(
        err instanceof ApiError
          ? `Upload failed: ${err.message} You can also paste an image URL manually.`
          : 'Upload failed. You can also paste an image URL manually.',
      );
    } finally {
      setUploading('');
    }
  };

  /* ---------- Save ---------- */
  const resolveTagIds = async (): Promise<string[]> => {
    const names = [...new Set(tagsInput.split(',').map((t) => t.trim()).filter(Boolean))];
    const ids: string[] = [];
    const known = [...existingTags];
    for (const name of names) {
      const match = known.find(
        (t) => t.name.toLowerCase() === name.toLowerCase() || t.slug === slugify(name),
      );
      if (match?.id) {
        ids.push(match.id);
      } else {
        const { tag } = await createAdminTag({ name, slug: slugify(name) });
        if (tag?.id) {
          ids.push(tag.id);
          known.push(tag);
        }
      }
    }
    setExistingTags(known);
    return ids;
  };

  const save = async (desiredStatus: 'DRAFT' | 'PUBLISHED') => {
    if (saving) return;
    if (!title.trim()) {
      setError('Please give the post a title before saving.');
      return;
    }
    if (!content.trim()) {
      setError('Please write some article content before saving.');
      return;
    }
    setSaving(true);
    setError('');
    setNotice('');
    try {
      const tagIds = await resolveTagIds();
      const payload = {
        title: title.trim(),
        slug: slugify(slug || title),
        excerpt: excerpt.trim() || undefined,
        content,
        featuredImage: featuredImage.trim() || null,
        featuredImageAlt: featuredImageAlt.trim() || undefined,
        seoTitle: seoTitle.trim() || undefined,
        seoDescription: seoDescription.trim() || undefined,
        status: desiredStatus,
        categoryId: categoryId || null,
        tagIds,
      };

      const res = id ? await updateAdminPost(id, payload) : await createAdminPost(payload);
      const saved = res.post;
      const savedId = saved?.id || id;

      // Make sure publish state matches what the editor asked for, even if
      // the create/update endpoint ignores the status field.
      if (savedId) {
        if (desiredStatus === 'PUBLISHED' && !isPublished(saved?.status)) {
          await publishAdminPost(savedId).catch(() => undefined);
        } else if (desiredStatus === 'DRAFT' && isPublished(saved?.status)) {
          await unpublishAdminPost(savedId).catch(() => undefined);
        }
      }

      setStatus(desiredStatus);
      setCurrentStatus(desiredStatus);
      setSlug(payload.slug);
      setSlugTouched(true);
      setNotice(
        desiredStatus === 'PUBLISHED'
          ? 'Post published. It is now live on the blog.'
          : 'Draft saved.',
      );
      if (!id && savedId) {
        navigate(`/admin/posts/${savedId}/edit`, { replace: true });
      }
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Could not save the post. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!id) return;
    if (!window.confirm(`Delete "${title}" permanently? This cannot be undone.`)) return;
    setSaving(true);
    try {
      await deleteAdminPost(id);
      navigate('/admin/posts');
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Could not delete the post.');
      setSaving(false);
    }
  };

  if (loading) return <LoadingState label="Loading editor…" />;
  if (loadError) return <ErrorState message={loadError} onRetry={load} />;

  return (
    <div>
      <AdminPageHeader
        title={isNew ? 'New Post' : 'Edit Post'}
        description="Write in Markdown — use the toolbar for formatting and check the live preview before publishing."
        action={
          <div className="flex flex-wrap items-center gap-2.5">
            {!isNew && <StatusBadge status={currentStatus} />}
            <Link to="/admin/posts" className={secondaryBtn}>
              <ArrowLeft className="h-4 w-4" /> All Posts
            </Link>
            {!isNew && id && (
              <Link to={`/admin/posts/${id}/preview`} className={secondaryBtn}>
                <Eye className="h-4 w-4" /> Preview
              </Link>
            )}
          </div>
        }
      />

      {notice && <AdminAlert kind="success">{notice}</AdminAlert>}
      {error && <AdminAlert kind="error">{error}</AdminAlert>}

      <div className="grid gap-6 xl:grid-cols-12">
        {/* Main column */}
        <div className="space-y-6 xl:col-span-8">
          <section className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-7" aria-label="Post content">
            <div>
              <label htmlFor="post-title" className={labelCls}>Title *</label>
              <input
                id="post-title"
                required
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (!slugTouched) setSlug(slugify(e.target.value));
                }}
                placeholder="e.g. When Should You Vaccinate Your Puppy?"
                className={`${inputCls} py-3 text-lg font-bold`}
              />
            </div>
            <div className="mt-4">
              <label htmlFor="post-slug" className={labelCls}>Slug (URL)</label>
              <div className="flex items-center gap-2">
                <span className="shrink-0 text-sm font-semibold text-slate-400">/blog/</span>
                <input
                  id="post-slug"
                  value={slug}
                  onChange={(e) => {
                    setSlug(e.target.value);
                    setSlugTouched(true);
                  }}
                  onBlur={() => setSlug(slugify(slug))}
                  placeholder="auto-generated-from-title"
                  className={inputCls}
                />
              </div>
            </div>
            <div className="mt-4">
              <label htmlFor="post-excerpt" className={labelCls}>Excerpt</label>
              <textarea
                id="post-excerpt"
                rows={2}
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                placeholder="One or two sentences shown on the blog listing and in search results…"
                className={inputCls}
              />
              <CharCount value={excerpt} min={80} max={200} />
            </div>

            <div className="mt-5">
              <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                <label htmlFor="post-content" className={`${labelCls} mb-0`}>Article content (Markdown) *</label>
                <button
                  type="button"
                  onClick={() => setShowPreview((v) => !v)}
                  aria-pressed={showPreview}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:border-red-200 hover:text-[#92140C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C] cursor-pointer xl:hidden"
                >
                  {showPreview ? <PencilLine className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  {showPreview ? 'Show Editor' : 'Show Preview'}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-1 rounded-t-2xl border border-b-0 border-slate-200 bg-slate-50 px-2.5 py-2" role="toolbar" aria-label="Markdown formatting">
                {toolbar.map((tool) => (
                  <button
                    key={tool.label}
                    type="button"
                    title={tool.label}
                    aria-label={tool.label}
                    onClick={tool.onClick}
                    className="rounded-lg p-2 text-slate-600 transition hover:bg-white hover:text-[#92140C] hover:shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C] cursor-pointer"
                  >
                    {tool.icon}
                  </button>
                ))}
                <span className="mx-1 hidden h-6 w-px bg-slate-200 sm:block" aria-hidden="true" />
                <button
                  type="button"
                  disabled={uploading === 'content'}
                  onClick={() => contentFileRef.current?.click()}
                  className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-bold text-slate-600 transition hover:bg-white hover:text-[#92140C] hover:shadow-sm disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C] cursor-pointer"
                >
                  {uploading === 'content' ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
                  Upload & Insert Image
                </button>
                <input
                  ref={contentFileRef}
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  aria-label="Upload an image to insert into the article"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleUpload(file, 'content');
                    e.target.value = '';
                  }}
                />
              </div>
              <textarea
                id="post-content"
                ref={textareaRef}
                required
                rows={20}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder={'## Start with a heading\n\nWrite your article here. Use **bold** for emphasis and - for bullet lists.'}
                className="w-full rounded-b-2xl border border-slate-200 bg-white px-4 py-3.5 font-mono text-sm leading-relaxed text-slate-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#92140C]"
              />
              <p className="mt-1.5 text-xs text-slate-400">
                {content.trim() ? content.trim().split(/\s+/).length : 0} words · Markdown supported: headings, bold, lists, links, images, quotes and tables. Raw HTML is shown as text for safety.
              </p>
            </div>

            {/* Mobile / tablet preview */}
            {showPreview && (
              <div className="mt-5 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 xl:hidden" aria-label="Article preview">
                <p className="mb-3 text-[11px] font-extrabold uppercase tracking-widest text-slate-400">Live Preview</p>
                {title && <h2 className="mb-2 text-3xl font-black text-slate-900 font-outfit">{title}</h2>}
                <MarkdownContent content={content || '*Nothing to preview yet — start writing above.*'} />
              </div>
            )}
          </section>

          {/* SEO */}
          <section className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-7" aria-label="SEO settings">
            <h2 className="text-lg font-black text-slate-900 font-outfit">Search Engine (SEO)</h2>
            <p className="mt-1 text-sm text-slate-500">Leave blank to use the post title and excerpt.</p>
            <div className="mt-4">
              <label htmlFor="post-seo-title" className={labelCls}>SEO title</label>
              <input
                id="post-seo-title"
                value={seoTitle}
                onChange={(e) => setSeoTitle(e.target.value)}
                placeholder={title || 'SEO title'}
                className={inputCls}
              />
              <CharCount value={seoTitle} min={30} max={60} />
            </div>
            <div className="mt-4">
              <label htmlFor="post-seo-description" className={labelCls}>SEO description</label>
              <textarea
                id="post-seo-description"
                rows={2}
                value={seoDescription}
                onChange={(e) => setSeoDescription(e.target.value)}
                placeholder={excerpt || 'SEO description'}
                className={inputCls}
              />
              <CharCount value={seoDescription} min={120} max={160} />
            </div>
          </section>
        </div>

        {/* Sidebar column */}
        <div className="space-y-6 xl:col-span-4">
          <section className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm" aria-label="Publish settings">
            <h2 className="text-lg font-black text-slate-900 font-outfit">Publish</h2>
            <div className="mt-4">
              <label htmlFor="post-status" className={labelCls}>Status</label>
              <select
                id="post-status"
                value={status}
                onChange={(e) => setStatus(e.target.value as 'DRAFT' | 'PUBLISHED')}
                className={inputCls}
              >
                <option value="DRAFT">Draft (not visible on site)</option>
                <option value="PUBLISHED">Published (live on blog)</option>
              </select>
            </div>
            <div className="mt-5 space-y-2.5">
              <button type="button" disabled={saving} onClick={() => save(status)} className={`${primaryBtn} w-full py-3`}>
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : status === 'PUBLISHED' ? <Globe className="h-4 w-4" /> : <Save className="h-4 w-4" />}
                {status === 'PUBLISHED' ? 'Save & Publish' : 'Save Draft'}
              </button>
              {status === 'DRAFT' && (
                <button type="button" disabled={saving} onClick={() => save('PUBLISHED')} className={`${secondaryBtn} w-full py-3`}>
                  <Globe className="h-4 w-4" /> Publish Now
                </button>
              )}
              {status === 'PUBLISHED' && (
                <button type="button" disabled={saving} onClick={() => save('DRAFT')} className={`${secondaryBtn} w-full py-3`}>
                  <Save className="h-4 w-4" /> Save as Draft (Unpublish)
                </button>
              )}
              {!isNew && (
                <button type="button" disabled={saving} onClick={handleDelete} className={`${dangerBtn} w-full py-3`}>
                  <Trash2 className="h-4 w-4" /> Delete Post
                </button>
              )}
            </div>
            {isPublished(currentStatus) && slug && (
              <p className="mt-4 text-xs text-slate-500">
                Live at{' '}
                <Link to={`/blog/${slug}`} className="font-bold text-[#0F2C59] hover:text-[#92140C]">
                  /blog/{slug}
                </Link>
              </p>
            )}
          </section>

          <section className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm" aria-label="Category and tags">
            <h2 className="text-lg font-black text-slate-900 font-outfit">Organize</h2>
            <div className="mt-4">
              <label htmlFor="post-category" className={labelCls}>Category</label>
              <select
                id="post-category"
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className={inputCls}
              >
                <option value="">No category</option>
                {categories.map((cat) => (
                  <option key={cat.id || cat.slug} value={cat.id || ''}>
                    {cat.name}
                  </option>
                ))}
              </select>
              {categories.length === 0 && (
                <p className="mt-1.5 text-xs text-slate-400">
                  No categories yet —{' '}
                  <Link to="/admin/categories" className="font-bold text-[#0F2C59] hover:text-[#92140C]">
                    create one
                  </Link>
                  .
                </p>
              )}
            </div>
            <div className="mt-4">
              <label htmlFor="post-tags" className={labelCls}>Tags (comma separated)</label>
              <input
                id="post-tags"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                placeholder="e.g. Puppy Care, Vaccination, Nutrition"
                className={inputCls}
              />
              <p className="mt-1.5 text-xs text-slate-400">New tags are created automatically when you save.</p>
              {existingTags.length > 0 && (
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {existingTags.slice(0, 12).map((tag) => (
                    <button
                      key={tag.id || tag.slug}
                      type="button"
                      onClick={() => {
                        const current = tagsInput.split(',').map((t) => t.trim()).filter(Boolean);
                        if (!current.some((t) => t.toLowerCase() === tag.name.toLowerCase())) {
                          setTagsInput([...current, tag.name].join(', '));
                        }
                      }}
                      className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-bold text-slate-600 hover:border-red-200 hover:bg-red-50 hover:text-[#92140C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C] cursor-pointer"
                    >
                      + {tag.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </section>

          <section className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm" aria-label="Featured image">
            <h2 className="text-lg font-black text-slate-900 font-outfit">Featured Image</h2>
            {featuredImage ? (
              <img
                src={featuredImage}
                alt={featuredImageAlt || title || 'Featured image preview'}
                className="mt-4 aspect-[16/9] w-full rounded-2xl border border-slate-100 object-cover"
              />
            ) : (
              <div className="mt-4 flex aspect-[16/9] w-full items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-400">
                No image selected
              </div>
            )}
            <button
              type="button"
              disabled={uploading === 'featured'}
              onClick={() => featuredFileRef.current?.click()}
              className={`${secondaryBtn} mt-4 w-full`}
            >
              {uploading === 'featured' ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
              {uploading === 'featured' ? 'Uploading…' : 'Upload Image'}
            </button>
            <input
              ref={featuredFileRef}
              type="file"
              accept="image/*"
              className="sr-only"
              aria-label="Upload featured image"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleUpload(file, 'featured');
                e.target.value = '';
              }}
            />
            <div className="mt-4">
              <label htmlFor="post-featured-url" className={labelCls}>…or paste image URL</label>
              <input
                id="post-featured-url"
                type="url"
                value={featuredImage}
                onChange={(e) => setFeaturedImage(e.target.value)}
                placeholder="https://…"
                className={inputCls}
              />
            </div>
            <div className="mt-4">
              <label htmlFor="post-featured-alt" className={labelCls}>Image alt text</label>
              <input
                id="post-featured-alt"
                value={featuredImageAlt}
                onChange={(e) => setFeaturedImageAlt(e.target.value)}
                placeholder="Describe the image for accessibility & SEO"
                className={inputCls}
              />
            </div>
          </section>
        </div>
      </div>

      {/* Desktop live preview */}
      <section className="mt-6 hidden rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8 xl:block" aria-label="Live preview">
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <h2 className="text-lg font-black text-slate-900 font-outfit">Live Preview</h2>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">How visitors will see it</span>
        </div>
        <div className="mx-auto max-w-3xl py-6">
          {title && <h3 className="text-4xl font-black leading-tight text-slate-900 font-outfit">{title}</h3>}
          {excerpt && <p className="mt-3 text-lg leading-relaxed text-slate-600">{excerpt}</p>}
          {featuredImage && (
            <img
              src={featuredImage}
              alt={featuredImageAlt || title}
              className="mt-6 aspect-[16/9] w-full rounded-3xl object-cover"
            />
          )}
          <MarkdownContent content={content || '*Nothing to preview yet — start writing above.*'} className="mt-2" />
        </div>
      </section>
    </div>
  );
}
