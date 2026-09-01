'use client';
/* ============================================================================
 * UploadImage — professional image uploader for admin forms.
 * - Click to choose / drag & drop (JPG, JPEG, PNG, WEBP, max 5 MB)
 * - Client-side validation (type + size) with clear errors
 * - Live preview (object URL — preview only, never stored)
 * - Uploads to the backend on demand → returns the persistent /uploads/ URL
 * - Remove / Change actions
 *
 * Parent calls ref.current.upload() when the form saves, so a failed upload
 * never leaves a dangling stored image.
 * ========================================================================== */
import {
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import { ImagePlus, Loader2, Trash2 } from 'lucide-react';
import { assetUrl, getToken, uploadImage } from '@/lib/api';

const ACCEPT = 'image/jpeg,image/png,image/webp';
const MAX_SIZE = 5 * 1024 * 1024; // 5 MB — must match backend

export interface UploadImageHandle {
  /** Uploads the selected file (if any) → returns the persistent URL. */
  upload: () => Promise<string>;
  /** Whether a new file is pending upload. */
  hasPendingFile: () => boolean;
}

const UploadImage = forwardRef<UploadImageHandle, { initialUrl?: string }>(
  function UploadImage({ initialUrl = '' }, ref) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState(''); // object URL — preview only
    const [error, setError] = useState('');
    const [uploading, setUploading] = useState(false);
    const [storedUrl, setStoredUrl] = useState(initialUrl);

    useImperativeHandle(ref, () => ({
      upload: async () => {
        if (!file) return storedUrl || '';
        setUploading(true);
        setError('');
        try {
          const res = await uploadImage(file, getToken());
          setStoredUrl(res.url);
          return res.url;
        } finally {
          setUploading(false);
        }
      },
      hasPendingFile: () => !!file,
    }));

    function validate(f: File): string | null {
      if (!ACCEPT.split(',').includes(f.type)) {
        return 'Invalid file type. Please choose JPG, JPEG, PNG or WEBP.';
      }
      if (f.size > MAX_SIZE) {
        return 'File too large. Maximum size is 5 MB.';
      }
      return null;
    }

    function handleFiles(files: FileList | null) {
      if (!files || files.length === 0) return;
      const f = files[0];
      const err = validate(f);
      setError(err || '');
      if (err) {
        setFile(null);
        setPreview('');
        return;
      }
      setFile(f);
      if (preview) URL.revokeObjectURL(preview);
      setPreview(URL.createObjectURL(f)); // preview only — never persisted
    }

    function removeSelection() {
      if (preview) URL.revokeObjectURL(preview);
      setFile(null);
      setPreview('');
      setError('');
      if (inputRef.current) inputRef.current.value = '';
    }

    return (
      <div>
        {preview || storedUrl ? (
          <div className="flex items-center gap-4 rounded-xl border border-ink-200 bg-ink-50/60 p-3">
            <img
              src={preview || assetUrl(storedUrl)}
              alt="Gallery preview"
              className="h-20 w-20 shrink-0 rounded-lg object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-ink-800">
                {file ? file.name : storedUrl.split('/').pop()}
              </p>
              <p className="text-xs text-ink-500">
                {file
                  ? `${(file.size / 1024 / 1024).toFixed(2)} MB · ready to upload`
                  : 'Current image'}
              </p>
            </div>
            <button
              type="button"
              onClick={removeSelection}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-50"
            >
              <Trash2 className="h-3.5 w-3.5" /> Remove
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              handleFiles(e.dataTransfer.files);
            }}
            className="flex w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-ink-200 bg-ink-50/50 px-6 py-8 text-center transition hover:border-brand-400 hover:bg-brand-50/40"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-50 text-brand-600">
              <ImagePlus className="h-5 w-5" />
            </span>
            <span className="text-sm font-semibold text-ink-800">
              Click to choose an image or drag &amp; drop here
            </span>
            <span className="text-xs text-ink-500">JPG, JPEG, PNG, WEBP · max 5 MB</span>
          </button>
        )}

        {error && (
          <p className="mt-2 rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-600">
            {error}
          </p>
        )}
        {uploading && (
          <p className="mt-2 flex items-center gap-2 text-xs font-medium text-brand-600">
            <Loader2 className="h-3.5 w-3.5 animate-spin" /> Uploading image…
          </p>
        )}

        <input
          ref={inputRef}
          type="file"
          accept={ACCEPT}
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
      </div>
    );
  },
);

export default UploadImage;
