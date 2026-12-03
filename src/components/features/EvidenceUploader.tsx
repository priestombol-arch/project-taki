import { useRef, useState, type DragEvent } from 'react';
import { UploadCloud, Image as ImageIcon, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { Button } from '@/components/ui/Button';
import { EVIDENCE_UPLOAD_LIMITS } from '@/lib/constants';
import type { TaskWithSubmission } from '@/lib/types';

interface EvidenceUploaderProps {
  task: TaskWithSubmission;
  disabled?: boolean;
  onUpload: (task: TaskWithSubmission, file: File) => Promise<void>;
}

export function EvidenceUploader({ task, disabled = false, onUpload }: EvidenceUploaderProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  const isLockedComplete =
    task.submission?.status === 'approved' || task.submission?.status === 'pending';

  const validateAndSelect = (file: File) => {
    setLocalError(null);
    if (
      !EVIDENCE_UPLOAD_LIMITS.acceptedMimeTypes.includes(
        file.type as (typeof EVIDENCE_UPLOAD_LIMITS.acceptedMimeTypes)[number]
      )
    ) {
      setLocalError(`Invalid file type. Accepted: ${EVIDENCE_UPLOAD_LIMITS.acceptedExtensionsLabel}.`);
      return;
    }
    if (file.size > EVIDENCE_UPLOAD_LIMITS.maxBytes) {
      setLocalError('File is too large. Maximum allowed size is 10 MB.');
      return;
    }

    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    if (disabled || isLockedComplete) return;
    const file = e.dataTransfer.files?.[0];
    if (file) validateAndSelect(file);
  };

  const handleSubmit = async () => {
    if (!selectedFile) return;
    setSubmitting(true);
    setLocalError(null);
    try {
      await onUpload(task, selectedFile);
      toast.success('Screenshot proof recorded (+5 pts)!');
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      setSelectedFile(null);
      setPreviewUrl(null);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Upload failed.';
      setLocalError(msg);
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  if (disabled) {
    return (
      <div className="rounded-control border border-dashed border-border-subtle bg-bg-primary/50 p-3.5 text-center text-xs text-text-muted">
        Evidence submission opens on this day&apos;s scheduled date.
      </div>
    );
  }

  if (isLockedComplete) {
    return null;
  }

  return (
    <div
      className="space-y-3"
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
    >
      <input
        ref={inputRef}
        type="file"
        accept={EVIDENCE_UPLOAD_LIMITS.acceptedMimeTypes.join(',')}
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) validateAndSelect(file);
        }}
      />

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        aria-label="Upload screenshot evidence"
        className={`w-full rounded-control border border-dashed p-5 text-center transition-colors flex flex-col items-center justify-center gap-2 min-h-[104px] ${
          dragging
            ? 'border-accent-blue bg-accent-blue/10'
            : 'border-border-glass bg-bg-primary/60 hover:border-accent-blue/60 hover:bg-bg-elevated/40'
        }`}
      >
        <UploadCloud className="h-5 w-5 text-accent-blue" />
        <span className="text-sm font-medium text-text-primary">
          {selectedFile ? selectedFile.name : 'Upload screenshot evidence'}
        </span>
        <span className="text-xs text-text-muted">
          {EVIDENCE_UPLOAD_LIMITS.acceptedExtensionsLabel}
        </span>
      </button>

      {previewUrl && (
        <div className="rounded-control border border-border-subtle bg-bg-primary p-3 flex items-center gap-3">
          <img
            src={previewUrl}
            alt="Selected screenshot preview"
            className="h-14 w-14 rounded-control object-cover border border-border-subtle shrink-0"
          />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-text-primary truncate flex items-center gap-1.5">
              <ImageIcon className="h-3.5 w-3.5 text-accent-blue shrink-0" />
              {selectedFile?.name}
            </p>
            <p className="text-xs text-text-muted mt-0.5">
              {selectedFile ? `${(selectedFile.size / 1024 / 1024).toFixed(2)} MB` : ''}
            </p>
          </div>
          <Button size="sm" variant="primary" loading={submitting} onClick={() => void handleSubmit()}>
            Confirm &amp; Submit
          </Button>
        </div>
      )}

      {localError && (
        <p className="text-xs text-status-danger flex items-center gap-1.5">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          {localError}
        </p>
      )}
    </div>
  );
}
