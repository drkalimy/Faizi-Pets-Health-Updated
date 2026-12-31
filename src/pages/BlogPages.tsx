import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Facebook,
  PawPrint,
  Search,
  Tag,
  User,
} from 'lucide-react';
import {
  ApiError,
  BlogPost,
  CategoryRef,
  getCategories,
  getCategory,
  getPost,
  getPosts,
} from '../lib/api';
import { MarkdownContent } from '../lib/markdown';
import { injectJsonLd, usePageMeta } from '../lib/seo';
import { formatDate, readingTime } from '../lib/utils';
import { CLINIC_INFO } from '../data/clinicData';
import { Breadcrumb, ErrorState, LoadingState, PageHero, PostCard, focusRing } from './shared';
import { BrandCtaBand } from '../components/BrandSections';
import { WhatsAppIcon } from '../components/SocialButtons';

function CategoryChips({ categories, activeSlug }: { categories: CategoryRef[]; activeSlug?: string }) {
  if (!categories.length) return null;
  const chip = (active: boolean) =>
    `inline-flex min-h-11 items-center rounded-full border px-4 py-2 text-xs font-extrabold uppercase tracking-wider transition ${focusRing} ${
      active
        ? 'border-[#92140C] bg-[#92140C] text-white shadow-md'
        : 'border-slate-200 bg-white text-slate-600 hover:border-red-200 hover:bg-red-50 hover:text-[#92140C]'
    }`;
  return (
    <nav aria-label="Blog categories" className="flex flex-wrap gap-2.5">
      <Link to="/blog" className={chip(!activeSlug)} aria-current={!activeSlug ? 'page' : undefined}>
        All Articles
      </Link>
      {categories.map((cat) => (
        <Link
          key={cat.slug}
          to={`/blog/category/${cat.slug}`}
          className={chip(activeSlug === cat.slug)}
          aria-current={activeSlug === cat.slug ? 'page' : undefined}
        >
          {cat.name}
          {typeof (cat.postCount ?? cat._count?.posts) === 'number' && (
            <span className="ml-1.5 opacity-70">({cat.postCount ?? cat._count?.posts})</span>
          )}
        </Link>
      ))}
    </nav>
  );
}

function EmptyBlog({ searching, onClear }: { searching?: boolean; onClear?: () => void }) {
  return (
    <div className="brand-card mx-auto max-w-xl rounded-3xl border border-slate-100 bg-white px-6 py-14 text-center shadow-sm sm:px-10">
      <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-red-50 text-[#92140C]">
        <PawPrint className="h-8 w-8" aria-hidden="true" />
      </span>
      <h2 className="mt-5 text-2xl font-black text-slate-900 font-outfit">
        {searching ? 'No articles match your search' : 'No articles published yet'}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        {searching
          ? 'Try a different keyword, or browse all of our pet care articles.'
          : 'Our veterinary team is preparing helpful pet care guides. In the meantime, book a visit or message us — we are open 24/7.'}
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        {searching && onClear ? (
          <button
            type="button"
            onClick={onClear}
            className={`inline-flex min-h-11 items-center rounded-xl bg-[#0F2C59] px-5 py-3 text-sm font-extrabold text-white shadow-md transition hover:bg-[#123a73] ${focusRing}`}
          >
            Clear Search
          </button>
        ) : (
          <>
            <Link
              to="/book-appointment"
              className={`inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#92140C] px-5 py-3 text-sm font-extrabold text-white shadow-md transition hover:bg-[#7a100a] ${focusRing}`}
            >
              <Calendar className="h-4 w-4" /> Book Appointment
            </Link>
            <a
              href={`https://wa.me/${CLINIC_INFO.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-extrabold text-[#0b2145] shadow-md transition hover:brightness-95 ${focusRing}`}
            >
              <WhatsAppIcon className="h-4 w-4" /> WhatsApp Us
            </a>
          </>
        )}
      </div>
    </div>
  );
}

export function BlogPage() {
  const [searchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [categories, setCategories] = useState<CategoryRef[]>([]);
  const [searchInput, setSearchInput] = useState(initialSearch);
  const [search, setSearch] = useState(initialSearch);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  usePageMeta({
    title: `Pet Care Blog — Vet Advice from Bahria Town Rawalpindi | ${CLINIC_INFO.name}`,
    description: `Pet health guides, vaccination advice, nutrition and grooming tips from the veterinary team at ${CLINIC_INFO.name}, a 24/7 vet clinic in Bahria Town Phase 8, Rawalpindi.`,
    path: '/blog',
  });

  useEffect(() => {
    const t = setTimeout(() => {
      setSearch(searchInput.trim());
      setPage(1);
    }, 400);
    return () => clearTimeout(t);
  }, [searchInput]);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [postsRes, catsRes] = await Promise.all([
        getPosts({ search: search || undefined, page }),
        getCategories().catch(() => ({ categories: [] as CategoryRef[] })),
      ]);
      setPosts(postsRes.posts || []);
      setCategories(catsRes.categories || []);
      setTotalPages(postsRes.totalPages || postsRes.pagination?.totalPages || 1);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Could not load articles. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [search, page]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div className="bg-[#F8FAFC]">
      <PageHero
        eyebrow="Faizi Pets Blog"
        title="Pet care"
        highlight="guides & advice"
        description="Practical pet health guidance from our veterinary team in Bahria Town Phase 8, Rawalpindi."
        breadcrumb={[{ label: 'Blog' }]}
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <CategoryChips categories={categories} />
          <form
            role="search"
            className="relative w-full max-w-sm"
            onSubmit={(e) => {
              e.preventDefault();
              setSearch(searchInput.trim());
              setPage(1);
            }}
          >
            <label htmlFor="blog-search" className="sr-only">
              Search articles
            </label>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
            <input
              id="blog-search"
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search articles…"
              className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-slate-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#92140C]"
            />
          </form>
        </div>

        <div className="mt-10">
          {loading ? (
            <LoadingState label="Loading articles…" />
          ) : error ? (
            <ErrorState message={error} onRetry={load} />
          ) : posts.length === 0 ? (
            <EmptyBlog
              searching={Boolean(search)}
              onClear={() => {
                setSearchInput('');
                setSearch('');
              }}
            />
          ) : (
            <>
              <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
                {posts.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
              {totalPages > 1 && (
                <nav aria-label="Blog pages" className="mt-12 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    disabled={page <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className={`inline-flex min-h-11 items-center gap-1 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 shadow-sm transition enabled:hover:border-red-200 enabled:hover:text-[#92140C] disabled:opacity-40 ${focusRing}`}
                  >
                    <ChevronLeft className="h-4 w-4" /> Previous
                  </button>
                  <span className="text-sm font-bold text-slate-500">
                    Page {page} of {totalPages}
                  </span>
                  <button
                    type="button"
                    disabled={page >= totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    className={`inline-flex min-h-11 items-center gap-1 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 shadow-sm transition enabled:hover:border-red-200 enabled:hover:text-[#92140C] disabled:opacity-40 ${focusRing}`}
                  >
                    Next <ChevronRight className="h-4 w-4" />
                  </button>
                </nav>
              )}
            </>
          )}
        </div>

        <div className="mt-16">
          <BrandCtaBand />
        </div>
      </div>
    </div>
  );
}

export function BlogCategoryPage() {
  const { slug = '' } = useParams();
  const [category, setCategory] = useState<CategoryRef | null>(null);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [categories, setCategories] = useState<CategoryRef[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notFound, setNotFound] = useState(false);

  usePageMeta({
    title: category
      ? `${category.name} Pet Care Articles | ${CLINIC_INFO.name} Blog, Bahria Town Rawalpindi`
      : `Blog Category | ${CLINIC_INFO.name}`,
    description:
      category?.description ||
      `Pet care articles from ${CLINIC_INFO.name}, Bahria Town Phase 8 Rawalpindi.`,
    path: `/blog/category/${slug}`,
  });

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    setNotFound(false);
    try {
      const [res, catsRes] = await Promise.all([
        getCategory(slug),
        getCategories().catch(() => ({ categories: [] as CategoryRef[] })),
      ]);
      setCategory(res.category);
      setPosts(res.posts || []);
      setCategories(catsRes.categories || []);
    } catch (err) {
      if (err instanceof ApiError && err.status === 404) setNotFound(true);
      else setError(err instanceof ApiError ? err.message : 'Could not load this category.');
    } finally {
      setLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div className="bg-[#F8FAFC]">
      <PageHero
        eyebrow="Blog Category"
        title={category?.name || 'Articles'}
        description={category?.description || undefined}
        breadcrumb={[{ label: 'Blog', to: '/blog' }, { label: category?.name || 'Category' }]}
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <CategoryChips categories={categories} activeSlug={slug} />
        <div className="mt-10">
          {loading ? (
            <LoadingState label="Loading articles…" />
          ) : notFound ? (
            <div className="brand-card mx-auto max-w-xl rounded-3xl border border-slate-100 bg-white px-6 py-14 text-center shadow-sm">
              <h2 className="text-2xl font-black text-slate-900 font-outfit">Category not found</h2>
              <p className="mt-2 text-sm text-slate-600">This blog category does not exist or has been removed.</p>
              <Link
                to="/blog"
                className={`mt-6 inline-flex items-center gap-2 rounded-xl bg-[#92140C] px-5 py-3 text-sm font-extrabold text-white shadow-md transition hover:bg-[#7a100a] ${focusRing}`}
              >
                <ArrowLeft className="h-4 w-4" /> Back to Blog
              </Link>
            </div>
          ) : error ? (
            <ErrorState message={error} onRetry={load} />
          ) : posts.length === 0 ? (
            <EmptyBlog />
          ) : (
            <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </div>
        <div className="mt-16">
          <BrandCtaBand />
        </div>
      </div>
    </div>
  );
}

export function BlogPostPage() {
  const { slug = '' } = useParams();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [related, setRelated] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notFound, setNotFound] = useState(false);
  const [copied, setCopied] = useState(false);

  usePageMeta({
    title: post
      ? post.seoTitle || `${post.title} | ${CLINIC_INFO.name} Blog`
      : `Article | ${CLINIC_INFO.name} Blog`,
    description: post?.seoDescription || post?.excerpt || undefined,
    path: `/blog/${slug}`,
    image: post?.featuredImage || undefined,
    type: 'article',
  });

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    setNotFound(false);
    try {
      const res = await getPost(slug);
      setPost(res.post);
      // Related: same category first, otherwise recent posts.
      try {
        const rel = res.post.category
          ? await getPosts({ category: res.post.category.slug })
          : await getPosts({});
        let items = (rel.posts || []).filter((p) => p.slug !== slug);
        if (items.length < 3) {
          const recent = await getPosts({});
          const seen = new Set(items.map((p) => p.slug));
          items = [...items, ...(recent.posts || []).filter((p) => p.slug !== slug && !seen.has(p.slug))];
        }
        setRelated(items.slice(0, 3));
      } catch {
        setRelated([]);
      }
    } catch (err) {
      if (err instanceof ApiError && err.status === 404) setNotFound(true);
      else setError(err instanceof ApiError ? err.message : 'Could not load this article.');
    } finally {
      setLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    if (!post) return;
    return injectJsonLd('article-jsonld', {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.title,
      description: post.seoDescription || post.excerpt || undefined,
      image: post.featuredImage || undefined,
      datePublished: post.publishedAt || post.createdAt || undefined,
      dateModified: post.updatedAt || post.publishedAt || undefined,
      author: post.author?.name
        ? { '@type': 'Person', name: post.author.name }
        : { '@type': 'Organization', name: CLINIC_INFO.name },
      publisher: { '@type': 'Organization', name: CLINIC_INFO.name },
      mainEntityOfPage: `${window.location.origin}/blog/${post.slug}`,
    });
  }, [post]);

  const shareUrl = useMemo(
    () => (typeof window !== 'undefined' ? `${window.location.origin}/blog/${slug}` : ''),
    [slug],
  );

  if (loading) {
    return (
      <div className="bg-[#F8FAFC] px-4 py-10">
        <LoadingState label="Loading article…" />
      </div>
    );
  }

  if (notFound || !post) {
    return (
      <div className="bg-[#F8FAFC] px-4 py-20">
        {error && !notFound ? (
          <ErrorState message={error} onRetry={load} />
        ) : (
          <div className="brand-card mx-auto max-w-xl rounded-3xl border border-slate-100 bg-white px-6 py-14 text-center shadow-sm">
            <h1 className="text-2xl font-black text-slate-900 font-outfit">Article not found</h1>
            <p className="mt-2 text-sm text-slate-600">
              This article may have been moved or unpublished. Browse our latest pet care guides instead.
            </p>
            <Link
              to="/blog"
              className={`mt-6 inline-flex items-center gap-2 rounded-xl bg-[#92140C] px-5 py-3 text-sm font-extrabold text-white shadow-md transition hover:bg-[#7a100a] ${focusRing}`}
            >
              <ArrowLeft className="h-4 w-4" /> Back to Blog
            </Link>
          </div>
        )}
      </div>
    );
  }

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bg-[#F8FAFC]">
      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <Breadcrumb
          items={[
            { label: 'Blog', to: '/blog' },
            ...(post.category
              ? [{ label: post.category.name, to: `/blog/category/${post.category.slug}` }]
              : []),
            { label: post.title },
          ]}
        />

        <header className="mt-7">
          {post.category && (
            <Link
              to={`/blog/category/${post.category.slug}`}
              className={`inline-block rounded-full border border-red-200 bg-red-50 px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-widest text-[#92140C] hover:bg-red-100 ${focusRing}`}
            >
              {post.category.name}
            </Link>
          )}
          <h1 className="mt-4 text-4xl font-black leading-tight tracking-tight text-slate-900 font-outfit sm:text-5xl">
            {post.title}
          </h1>
          {post.excerpt && <p className="mt-4 text-lg leading-relaxed text-slate-600">{post.excerpt}</p>}
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-slate-200 py-4 text-sm font-medium text-slate-500">
            {post.author?.name && (
              <span className="inline-flex items-center gap-1.5">
                <User className="h-4 w-4 text-[#92140C]" aria-hidden="true" /> {post.author.name}
              </span>
            )}
            {post.publishedAt && (
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#0F2C59]" aria-hidden="true" />
                <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
              </span>
            )}
            {post.content && (
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-amber-600" aria-hidden="true" /> {readingTime(post.content)}
              </span>
            )}
          </div>
        </header>

        {post.featuredImage && (
          <img
            src={post.featuredImage}
            alt={post.featuredImageAlt || `${post.title} — ${CLINIC_INFO.name} blog, Bahria Town Rawalpindi`}
            width={1600}
            height={900}
            loading="lazy"
            decoding="async"
            className="mt-8 aspect-[16/9] w-full max-w-full rounded-3xl border border-slate-100 object-cover shadow-lg"
          />
        )}

        <div className="brand-card mt-4 rounded-3xl border border-slate-100 bg-white px-6 py-6 shadow-sm sm:px-9 sm:py-8">
          <MarkdownContent content={post.content || ''} />
        </div>

        {post.tags && post.tags.length > 0 && (
          <div className="mt-8 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-400">
              <Tag className="h-3.5 w-3.5" aria-hidden="true" /> Tags
            </span>
            {post.tags.map((tag) => (
              <Link
                key={tag.slug}
                to={`/blog?search=${encodeURIComponent(tag.name)}`}
                className={`inline-flex min-h-11 items-center rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-[#92140C] ${focusRing}`}
              >
                #{tag.name}
              </Link>
            ))}
          </div>
        )}

        {/* Share */}
        <div className="brand-card mt-8 flex flex-wrap items-center gap-3 rounded-3xl border border-slate-100 bg-white px-6 py-5 shadow-sm">
          <span className="text-xs font-extrabold uppercase tracking-widest text-slate-400">Share this article</span>
          <a
            href={`https://wa.me/?text=${encodeURIComponent(`${post.title} — ${shareUrl}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-xs font-extrabold text-[#0b2145] transition hover:brightness-95 ${focusRing}`}
          >
            <WhatsAppIcon className="h-4 w-4" /> WhatsApp
          </a>
          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#1877F2] px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#1466d6] ${focusRing}`}
          >
            <Facebook className="h-4 w-4" /> Facebook
          </a>
          <button
            type="button"
            onClick={copyLink}
            aria-live="polite"
            className={`inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-extrabold text-slate-700 transition hover:border-red-200 hover:text-[#92140C] ${focusRing}`}
          >
            {copied ? <Check className="h-4 w-4 text-[#92140C]" /> : <Copy className="h-4 w-4" />}
            {copied ? 'Link Copied!' : 'Copy Link'}
          </button>
        </div>

        <div className="mt-10">
          <BrandCtaBand />
        </div>
      </article>

      {related.length > 0 && (
        <section aria-labelledby="related-articles" className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
          <h2 id="related-articles" className="text-3xl font-black text-slate-900 font-outfit">
            More pet care <span className="text-[#92140C]">articles</span>
          </h2>
          <div className="mt-6 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <PostCard key={p.id} post={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
