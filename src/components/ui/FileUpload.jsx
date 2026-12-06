import React, { useRef, useState } from 'react';
import { ProgressBar } from './ProgressBar';

const formatFileSize = (bytes) => {
  if (typeof bytes === 'string') return bytes;
  if (!bytes && bytes !== 0) return '';
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${Math.round(kb)}K`;
  return `${(kb / 1024).toFixed(1)} MB`;
};

const getFileExtension = (name = '') => {
  const parts = name.split('.');
  if (parts.length < 2) return 'FILE';
  return parts.pop().toUpperCase().slice(0, 4);
};

const getExtensionBadgeClass = (ext) => {
  if (ext === 'PDF') return 'bg-red-700 text-white';
  if (ext === 'PNG' || ext === 'JPG' || ext === 'JPEG' || ext === 'GIF' || ext === 'SVG') {
    return 'bg-gray-500 text-white';
  }
  return 'bg-amber-600 text-white';
};

export const FileUpload = ({
  files: controlledFiles,
  defaultFiles = [],
  onFilesChange,
  onRetry,
  onRemove,
  accept = '.svg,.png,.jpg,.jpeg,.gif,.pdf',
  multiple = true,
  maxSizeBytes,
  helperText = 'SVG, PNG, JPG or GIF (max. 800x400px)',
  disabled = false,
  className = '',
}) => {
  const inputRef = useRef(null);
  const [internalFiles, setInternalFiles] = useState(defaultFiles);
  const [isDragging, setIsDragging] = useState(false);

  const isControlled = controlledFiles !== undefined;
  const fileList = isControlled ? controlledFiles : internalFiles;

  const updateFiles = (nextList) => {
    if (!isControlled) {
      setInternalFiles(nextList);
    }
    if (onFilesChange) {
      onFilesChange(nextList);
    }
  };

  const processSelectedFiles = (rawFileList) => {
    if (disabled || !rawFileList || rawFileList.length === 0) return;

    const incoming = Array.from(rawFileList).map((file, index) => {
      const tooLarge = maxSizeBytes ? file.size > maxSizeBytes : false;
      return {
        id: file.id || `${file.name}-${Date.now()}-${index}`,
        name: file.name,
        size: file.size,
        progress: tooLarge ? 0 : 100,
        status: tooLarge ? 'error' : 'completed',
        errorMessage: tooLarge ? 'Upload failed, please try again' : undefined,
        rawFile: file,
      };
    });

    const nextList = multiple ? [...fileList, ...incoming] : incoming.slice(-1);
    updateFiles(nextList);
  };

  const handleInputChange = (e) => {
    processSelectedFiles(e.target.files);
    e.target.value = '';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    if (disabled) return;
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (disabled) return;
    processSelectedFiles(e.dataTransfer.files);
  };

  const handleRemoveFile = (fileItem) => {
    if (onRemove) {
      onRemove(fileItem);
    }
    updateFiles(fileList.filter((item) => item.id !== fileItem.id));
  };

  const handleRetryFile = (fileItem) => {
    if (onRetry) {
      onRetry(fileItem);
    }
    updateFiles(
      fileList.map((item) =>
        item.id === fileItem.id
          ? { ...item, status: 'completed', progress: 100, errorMessage: undefined }
          : item
      )
    );
  };

  return (
    <div className={`flex w-full max-w-96 flex-col gap-2.5 ${className}`}>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        onChange={handleInputChange}
        className="sr-only"
      />

      <div
        role="button"
        tabIndex={disabled ? -1 : 0}
        onClick={() => !disabled && inputRef.current?.click()}
        onKeyDown={(e) => {
          if (!disabled && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`flex cursor-pointer flex-col items-center justify-center gap-1 rounded-xl bg-white px-6 py-4 ring-1 ring-inset transition-all duration-150 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-500/20 ${
          disabled
            ? 'cursor-not-allowed bg-gray-50 opacity-60 ring-gray-200'
            : isDragging
            ? 'bg-amber-50/40 ring-2 ring-amber-500'
            : 'ring-gray-200 hover:bg-gray-50/70 hover:ring-gray-300'
        }`}
      >
        <div className="flex flex-col items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-full bg-gray-100 text-gray-600">
            <svg
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-5"
              aria-hidden="true"
            >
              <path d="M6.667 13.333L10 10m0 0l3.333 3.333M10 10v7.5" />
              <path d="M16.667 13.952A4.167 4.167 0 0015 6.004h-1.05A6.667 6.667 0 103.333 12.15" />
            </svg>
          </div>

          <div className="flex flex-col items-center gap-1 text-center">
            <div className="flex flex-wrap items-center justify-center gap-1 text-sm leading-5">
              <span className="font-semibold text-amber-600 hover:text-amber-700">
                Click to upload
              </span>
              <span className="font-normal text-gray-500">or drag and drop</span>
            </div>
            {helperText && (
              <p className="text-xs font-normal leading-4 text-gray-500">{helperText}</p>
            )}
          </div>
        </div>
      </div>

      {fileList.length > 0 && (
        <div className="flex flex-col gap-2.5">
          {fileList.map((file) => {
            const status = file.status || (file.progress >= 100 ? 'completed' : 'in-progress');
            const isError = status === 'error';
            const isCompleted = status === 'completed';
            const ext = file.extension || getFileExtension(file.name);
            const sizeLabel = formatFileSize(file.size);
            const progressValue =
              file.progress !== undefined ? file.progress : isCompleted ? 100 : 10;

            const cardBorderClass = isError
              ? 'ring-2 ring-red-500'
              : isCompleted
              ? 'ring-1 ring-amber-500'
              : 'ring-1 ring-gray-200';

            return (
              <div
                key={file.id || file.name}
                className={`flex flex-col gap-2.5 rounded-xl bg-white px-4 py-3 ring-inset transition-all ${cardBorderClass}`}
              >
                <div className="flex items-start gap-2.5">
                  <div className="relative flex shrink-0 items-center pt-0.5">
                    <svg
                      viewBox="0 0 40 40"
                      fill="none"
                      className="size-10 text-gray-200"
                      aria-hidden="true"
                    >
                      <path
                        d="M10 4h14l8 8v22a2 2 0 01-2 2H10a2 2 0 01-2-2V6a2 2 0 012-2z"
                        fill="currentColor"
                      />
                      <path d="M24 4v8h8l-8-8z" fill="#D0D5DD" />
                    </svg>
                    <span
                      className={`absolute -left-1.5 bottom-0.5 flex h-3.5 min-w-6 items-center justify-center rounded-[2px] px-1 text-[6px] font-medium leading-none uppercase ${getExtensionBadgeClass(
                        ext
                      )}`}
                    >
                      {ext}
                    </span>
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col gap-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-sm font-medium leading-5 text-gray-700">
                          {file.name}
                        </div>
                        {isError ? (
                          <div className="text-xs font-normal leading-4 text-gray-500">
                            {file.errorMessage || 'Upload failed, please try again'}
                          </div>
                        ) : (
                          sizeLabel && (
                            <div className="text-xs font-normal leading-5 text-gray-500">
                              {sizeLabel}
                            </div>
                          )
                        )}
                      </div>

                      {isCompleted ? (
                        <span
                          aria-label="Uploaded"
                          className="mt-0.5 inline-flex size-4 shrink-0 items-center justify-center rounded bg-amber-500 text-white"
                        >
                          <svg
                            viewBox="0 0 14 14"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="size-3"
                            aria-hidden="true"
                          >
                            <path d="M2.5 7.5L5.5 10.5L11.5 3.5" />
                          </svg>
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleRemoveFile(file)}
                          aria-label={`Remove ${file.name}`}
                          className={`inline-flex size-5 shrink-0 cursor-pointer items-center justify-center rounded transition-colors ${
                            isError
                              ? 'text-red-600 hover:bg-red-50'
                              : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800'
                          }`}
                        >
                          <svg
                            viewBox="0 0 16 16"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="size-4"
                            aria-hidden="true"
                          >
                            <path d="M2.667 4.667h10.666M6.667 7.333v4M9.333 7.333v4M3.333 4.667l.667 8a1.333 1.333 0 001.333 1.333h5.334a1.333 1.333 0 001.333-1.333l.667-8M6 4.667V3.333A1.333 1.333 0 017.333 2h1.334A1.333 1.333 0 0110 3.333v1.334" />
                          </svg>
                        </button>
                      )}
                    </div>

                    {isError ? (
                      <button
                        type="button"
                        onClick={() => handleRetryFile(file)}
                        className="w-fit cursor-pointer rounded-lg text-sm font-semibold leading-5 text-gray-500 transition-colors hover:text-gray-700"
                      >
                        Try again
                      </button>
                    ) : (
                      <ProgressBar
                        value={progressValue}
                        max={100}
                        showLabel
                        labelPosition="right"
                        className="w-full"
                      />
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default FileUpload;
