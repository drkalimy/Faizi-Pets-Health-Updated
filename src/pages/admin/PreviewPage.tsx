import React, { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, Pencil, Tag, User } from 'lucide-react';
import { ApiError, BlogPost, getAdminPost } from '../../lib/api';
import { MarkdownContent } from '../../lib/markdown';
import { formatDate, readingTime } from '../../lib/utils';
import { AppointmentCta, ErrorState, LoadingState, focusRing } from '../shared';
import { AdminPageHeader, StatusBadge, primaryBtn, secondaryBtn } from './adminShared';

export default function PreviewPage() {
  const { id = '' } = useParams();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await getAdminPost(id);
      setPost(res.post);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Could not load this post for preview.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  if (loading) return <LoadingState label="Loading preview…" />;
  if (error || !post) return <ErrorState message={error || 'Post not found.'} onRetry={load} />;

  return (
    <div>
      <AdminPageHeader
        title="Post Preview"
        description="This is how the article will look to visitors on the public blog."
        action={
          <div className="flex flex-wrap items-center gap-2.5">
            <StatusBadge status={post.status} />
            <Link to="/admin/posts" className={secondaryBtn}>
              <ArrowLeft className="h-4 w-4" /> All Posts
            </Link>
            <Link to={`/admin/posts/${post.id}/edit`} className={primaryBtn}>
              <Pencil className="h-4 w-4" /> Edit Post
            </Link>
          </div>
        }
      />

      <div className="rounded-[2rem] border border-slate-200 bg-[#F8FAFC] p-4 shadow-inner sm:p-8">
        <article className="mx-auto max-w-4xl">
          {post.category && (
            <span className="inline-block rounded-full border border-red-200 bg-red-50 px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-widest text-[#92140C]">
              {post.category.name}
            </span>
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
            {(post.publishedAt || post.createdAt) && (
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#0F2C59]" aria-hidden="true" />
                <time dateTime={post.publishedAt || post.createdAt}>
                  {formatDate(post.publishedAt || post.createdAt)}
                </time>
              </span>
            )}
            {post.content && (
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-amber-600" aria-hidden="true" /> {readingTime(post.content)}
              </span>
            )}
          </div>

          {post.featuredImage && (
            <img
              src={post.featuredImage}
              alt={post.featuredImageAlt || post.title}
              className="mt-8 aspect-[16/9] w-full rounded-3xl border border-slate-100 object-cover shadow-lg"
            />
          )}

          <div className="mt-4 rounded-3xl border border-slate-100 bg-white px-6 py-6 shadow-sm sm:px-9 sm:py-8">
            <MarkdownContent content={post.content || ''} />
          </div>

          {post.tags && post.tags.length > 0 && (
            <div className="mt-8 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-400">
                <Tag className="h-3.5 w-3.5" aria-hidden="true" /> Tags
              </span>
              {post.tags.map((tag) => (
                <span
                  key={tag.slug}
                  className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-600"
                >
                  #{tag.name}
                </span>
              ))}
            </div>
          )}

          <div className="mt-10">
            <AppointmentCta />
          </div>

          <p className="mt-6 text-center text-xs text-slate-400">
            Public URL once published:{' '}
            <Link to={`/blog/${post.slug}`} className={`font-bold text-[#0F2C59] hover:text-[#92140C] rounded-sm ${focusRing}`}>
              /blog/{post.slug}
            </Link>
          </p>
        </article>
      </div>
    </div>
  );
}
