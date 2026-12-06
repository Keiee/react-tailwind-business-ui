import React, { useEffect, useState } from 'react';
import { Button } from './Button';
import { Checkbox } from './Checkbox';

export const Modal = ({
  open = false,
  onClose,
  onConfirm,
  onCancel,
  title = 'Blog post published',
  description = 'This blog post has been published. Team members will be able to edit this post and republish changes.',
  icon,
  align = 'left', // 'left' | 'horizontal' | 'center'
  showCloseButton = true,
  checkboxOptions = [], // e.g. [{ id: 'twitter', label: 'Share on Twitter', defaultChecked: false }]
  selectedCheckboxIds: controlledCheckboxIds,
  onCheckboxChange,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  showCancelButton = true,
  stackButtons = false, // true = vertical on all screens, false = responsive (vertical on mobile, horizontal on desktop)
  closeOnBackdropClick = true,
  closeOnEscape = true,
  className = '',
}) => {
  const [internalSelectedIds, setInternalSelectedIds] = useState(() =>
    checkboxOptions.filter((opt) => opt.defaultChecked).map((opt) => opt.id)
  );

  const isCheckboxControlled = controlledCheckboxIds !== undefined;
  const selectedIds = isCheckboxControlled ? controlledCheckboxIds : internalSelectedIds;

  useEffect(() => {
    if (!open || !closeOnEscape) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && onClose) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, closeOnEscape, onClose]);

  if (!open) return null;

  const handleToggleCheckbox = (id) => {
    const nextIds = selectedIds.includes(id)
      ? selectedIds.filter((item) => item !== id)
      : [...selectedIds, id];

    if (!isCheckboxControlled) {
      setInternalSelectedIds(nextIds);
    }
    if (onCheckboxChange) {
      onCheckboxChange(nextIds, id);
    }
  };

  const handleBackdropClick = (e) => {
    if (closeOnBackdropClick && e.target === e.currentTarget && onClose) {
      onClose();
    }
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    }
    if (onClose) {
      onClose();
    }
  };

  const handleConfirm = () => {
    if (onConfirm) {
      onConfirm({ selectedCheckboxIds: selectedIds });
    }
  };

  const defaultIcon = (
    <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-6"
        aria-hidden="true"
      >
        <path d="M20 6L9 17l-5-5" />
      </svg>
    </div>
  );

  const isCenter = align === 'center';
  const isHorizontal = align === 'horizontal';

  const headerLayoutClass = isHorizontal
    ? 'flex-row items-start gap-4 text-left'
    : isCenter
    ? 'flex-col items-center gap-4 text-center'
    : 'flex-col items-start gap-4 text-left';

  const buttonContainerClass = stackButtons
    ? 'flex-col-reverse sm:flex-col'
    : 'flex-col-reverse sm:flex-row';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]"
    >
      <div
        className={`relative flex w-full max-w-96 flex-col overflow-hidden rounded-2xl bg-white shadow-xl ${className}`}
      >
        {/* Close button */}
        {showCloseButton && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute right-4 top-4 z-10 inline-flex size-9 cursor-pointer items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-500/20"
          >
            <svg
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              className="size-4"
              aria-hidden="true"
            >
              <path d="M5 5l10 10M15 5L5 15" />
            </svg>
          </button>
        )}

        {/* Header section */}
        <div className={`flex px-6 pt-6 ${showCloseButton ? 'pr-12' : ''} ${headerLayoutClass}`}>
          {icon !== undefined ? icon : defaultIcon}

          <div className={`flex flex-1 flex-col gap-1 ${isCenter ? 'items-center' : 'items-start'}`}>
            {title && (
              <h2
                id="modal-title"
                className="text-lg font-semibold leading-7 text-gray-900"
              >
                {title}
              </h2>
            )}
            {description && (
              <p className="text-xs font-normal leading-4 text-gray-500">
                {description}
              </p>
            )}
          </div>
        </div>

        {/* Optional Checkbox list */}
        {checkboxOptions.length > 0 && (
          <div className="mt-4 flex flex-col gap-2.5 px-6">
            {checkboxOptions.map((option) => (
              <Checkbox
                key={option.id}
                size="sm"
                checked={selectedIds.includes(option.id)}
                onChange={() => handleToggleCheckbox(option.id)}
                label={option.label}
                disabled={option.disabled}
              />
            ))}
          </div>
        )}

        {/* Footer actions */}
        <div className={`flex gap-3 px-6 pb-6 pt-8 ${buttonContainerClass}`}>
          {showCancelButton && (
            <Button
              type="button"
              size="lg"
              hierarchy="secondary-gray"
              onClick={handleCancel}
              className="flex-1"
            >
              {cancelText}
            </Button>
          )}
          <Button
            type="button"
            size="lg"
            hierarchy="primary"
            onClick={handleConfirm}
            className="flex-1"
          >
            {confirmText}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
