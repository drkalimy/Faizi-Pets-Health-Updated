import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy, Image as ImageIcon, Loader2, PenSquare, Upload } from 'lucide-react';
import { ApiError, recordMedia, uploadToCloudinary } from '../../lib/api';
import {
  AdminAlert,
  AdminPageHeader,
  inputCls,
  labelCls,
  primaryBtn,
  secondaryBtn,
} from './adminShared';

interface UploadedImage {
  url: string;
  name: string;
  alt: string;
}

export default function MediaPage() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [altText, setAltText] = useState('');
  const [uploads, setUploads] = useState<UploadedImage[]>([]);
  const [copiedUrl, setCopiedUrl] = useState('');

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    setError('');
    setNotice('');
    const done: UploadedImage[] = [];
    for (const file of Array.from(files)) {
      try {
        const result = await uploadToCloudinary(file);
        recordMedia({
          url: result.secureUrl,
          publicId: result.publicId,
          alt: altText.trim() || undefined,
          width: result.width,
          height: result.height,
        }).catch(() => undefined);
        done.push({ url: result.secureUrl, name: file.name, alt: altText.trim() });
      } catch (err) {
        setError(
          err instanceof ApiError
            ? `Upload failed for ${file.name}: ${err.message}`
            : `Upload failed for ${file.name}.`,
        );
      }
    }
    if (done.length) {
      setUploads((prev) => [...done, ...prev]);
      setNotice(`${done.length} image${done.length > 1 ? 's' : ''} uploaded. Copy a URL below to use it in a post.`);
    }
    setUploading(false);
  };

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedUrl(text);
      setTimeout(() => setCopiedUrl(''), 2500);
    } catch {
      setCopiedUrl('');
    }
  };

  return (
    <div>
      <AdminPageHeader
        title="Media / Upload"
        description="Upload images to the clinic media library (Cloudinary), then copy the URL into a blog post as its featured image or inside the article."
        action={
          <Link to="/admin/posts/new" className={primaryBtn}>
            <PenSquare className="h-4 w-4" /> New Post
          </Link>
        }
      />

      {notice && <AdminAlert kind="success">{notice}</AdminAlert>}
      {error && <AdminAlert kind="error">{error}</AdminAlert>}

      <section className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-7" aria-label="Upload images">
        <div
          className="flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-slate-200 bg-slate-50 px-6 py-12 text-center"
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            handleFiles(e.dataTransfer.files);
          }}
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-[#92140C]">
            <ImageIcon className="h-7 w-7" aria-hidden="true" />
          </span>
          <h2 className="mt-4 text-lg font-black text-slate-900 font-outfit">Upload clinic images</h2>
          <p className="mt-1 max-w-md text-sm text-slate-500">
            Drag and drop images here, or choose files. JPG, PNG and WebP work best — landscape
            images (16:9) look best as featured images.
          </p>
          <button
            type="button"
            disabled={uploading}
            onClick={() => fileRef.current?.click()}
            className={`${primaryBtn} mt-5 px-6 py-3`}
          >
            {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
            {uploading ? 'Uploading…' : 'Choose Images'}
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            multiple
            className="sr-only"
            aria-label="Choose images to upload"
            onChange={(e) => {
              handleFiles(e.target.files);
              e.target.value = '';
            }}
          />
        </div>

        <div className="mt-5 max-w-xl">
          <label htmlFor="media-alt" className={labelCls}>Alt text for these uploads (optional)</label>
          <input
            id="media-alt"
            value={altText}
            onChange={(e) => setAltText(e.target.value)}
            placeholder="e.g. Veterinarian examining a puppy at Faizi Pets Health Clinic"
            className={inputCls}
          />
          <p className="mt-1.5 text-xs text-slate-400">
            Alt text describes the image for screen readers and search engines.
          </p>
        </div>

        <div className="mt-6 rounded-2xl bg-brand-50 px-5 py-4 text-sm leading-relaxed text-brand-900">
          <strong>How to use an uploaded image:</strong> in the post editor, click{' '}
          <em>Upload Image</em> for the featured image or <em>Upload &amp; Insert Image</em> in the
          toolbar to place it inside the article. You can also paste any copied URL below into the
          featured image URL field, or add it in Markdown like{' '}
          <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs">![description](URL)</code>.
          If uploads are not configured yet, pasting an image URL still works.
        </div>
      </section>

      {uploads.length > 0 && (
        <section className="mt-8" aria-label="Uploaded this session">
          <h2 className="text-xl font-black text-slate-900 font-outfit">Uploaded this session</h2>
          <div className="mt-4 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {uploads.map((img) => (
              <article key={img.url} className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm">
                <img src={img.url} alt={img.alt || img.name} className="aspect-[16/9] w-full object-cover" />
                <div className="space-y-2.5 p-4">
                  <p className="truncate text-xs font-bold text-slate-500">{img.name}</p>
                  <p className="break-all rounded-lg bg-slate-50 px-2.5 py-2 font-mono text-[11px] text-slate-600">
                    {img.url}
                  </p>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => copy(img.url)} className={`${secondaryBtn} flex-1 px-3 py-2 text-xs`}>
                      {copiedUrl === img.url ? <Check className="h-3.5 w-3.5 text-[#92140C]" /> : <Copy className="h-3.5 w-3.5" />}
                      {copiedUrl === img.url ? 'Copied!' : 'Copy URL'}
                    </button>
                    <button
                      type="button"
                      onClick={() => copy(`![${img.alt || 'Clinic photo'}](${img.url})`)}
                      className={`${secondaryBtn} flex-1 px-3 py-2 text-xs`}
                    >
                      <Copy className="h-3.5 w-3.5" /> Copy Markdown
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
