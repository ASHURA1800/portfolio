'use client';

import { useRef, useState } from 'react';
import { ImagePlus, RefreshCw, Trash2 } from 'lucide-react';
import { Button } from './Button';

interface ImageUploaderProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  hint?: string;
  /** Longest edge, in pixels, of the stored image. */
  maxEdge?: number;
}

const ACCEPT = 'image/png,image/jpeg,image/jpg,image/webp,image/gif';
const MAX_INPUT_BYTES = 10 * 1024 * 1024;
const MAX_OUTPUT_CHARS = 1_800_000;

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('read failed'));
    reader.readAsDataURL(file);
  });
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('image failed'));
    img.src = src;
  });
}

/** Shrinks the image to fit maxEdge and returns a data URL (PNG or JPEG). */
async function resizeImage(file: File, maxEdge: number): Promise<string> {
  const source = await readFileAsDataUrl(file);
  const img = await loadImage(source);
  const scale = Math.min(1, maxEdge / Math.max(img.width, img.height));
  const width = Math.max(1, Math.round(img.width * scale));
  const height = Math.max(1, Math.round(img.height * scale));

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return source;

  const keepAlpha = file.type === 'image/png' || file.type === 'image/webp' || file.type === 'image/gif';
  if (!keepAlpha) {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);
  }
  ctx.drawImage(img, 0, 0, width, height);

  let out = keepAlpha ? canvas.toDataURL('image/png') : canvas.toDataURL('image/jpeg', 0.9);
  if (out.length > MAX_OUTPUT_CHARS) out = canvas.toDataURL('image/jpeg', 0.82);
  return out;
}

/** Upload an image file (PNG, JPG, WebP, GIF). It is resized and stored inline. */
export function ImageUploader({ label, value, onChange, hint, maxEdge = 1400 }: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setError('');
    if (!ACCEPT.split(',').includes(file.type)) {
      setError('Use a PNG, JPG, WebP or GIF image.');
      return;
    }
    if (file.size > MAX_INPUT_BYTES) {
      setError('Image is too large. Use an image under 10 MB.');
      return;
    }
    setBusy(true);
    try {
      onChange(await resizeImage(file, maxEdge));
    } catch {
      setError('Could not read this image. Try another file.');
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-sm font-medium text-[var(--color-ink)]">{label}</span>

      {value ? (
        <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-2">
          <div className="flex h-40 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-surface-hover)] p-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={value}
              alt="Preview"
              style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', display: 'block' }}
            />
          </div>
          <div className="mt-2 flex gap-2">
            <Button
              type="button"
              size="sm"
              variant="secondary"
              loading={busy}
              icon={<RefreshCw size={13} />}
              onClick={() => inputRef.current?.click()}
            >
              Replace
            </Button>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              icon={<Trash2 size={13} />}
              onClick={() => onChange('')}
            >
              Remove
            </Button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={busy}
          className="admin-upload-zone"
          style={{ padding: '1.25rem' }}
        >
          <div className="admin-upload-zone-icon">{busy ? '…' : <ImagePlus size={26} />}</div>
          <div className="admin-upload-zone-text">{busy ? 'Processing image…' : 'Click to upload an image'}</div>
          <div className="admin-upload-zone-hint">PNG, JPG, WebP or GIF · up to 10 MB</div>
        </button>
      )}

      <input
        ref={inputRef}
        type="file"
        accept={ACCEPT}
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />

      {error ? (
        <p role="alert" className="text-xs text-[var(--color-error)]">{error}</p>
      ) : hint ? (
        <p className="text-xs text-[var(--color-faint)]">{hint}</p>
      ) : null}
    </div>
  );
}
