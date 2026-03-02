import React, { ReactNode, useEffect, useRef } from 'react';
import { twMerge } from 'tailwind-merge';
import { createPortal } from 'react-dom';
import { modalCloseIcon } from '@/app/assets';
import Image from 'next/image';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  header?: ReactNode;
  children: ReactNode;
  bgScrolling?: boolean;
  clickOutsideClose?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  className?: string;
  headerClassName?: string;
  bodyClassName?: string;
  overlayClassName?: string;
  closeOnEsc?: boolean;
}

const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  header,
  children,
  bgScrolling = false,
  clickOutsideClose = true,
  size = 'md',
  className,
  headerClassName,
  bodyClassName,
  overlayClassName,
  closeOnEsc = true,
}) => {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!bgScrolling && isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, bgScrolling]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (closeOnEsc && e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose, closeOnEsc]);

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (clickOutsideClose && e.target === e.currentTarget) {
      onClose();
    }
  };

  const sizeClasses = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
    full: 'max-w-[95vw] w-[95vw]',
  };

  if (!isOpen) return null;

  return createPortal(
    <div
      className={twMerge(
        'fixed inset-0 z-50 flex items-center justify-center p-4',
        overlayClassName
      )}
      onClick={handleOverlayClick}
    >
      <div className="absolute inset-0 bg-black/50" />

      <div
        ref={modalRef}
        className={twMerge(
          'relative bg-white rounded-lg shadow-xl',
          sizeClasses[size],
          'w-full max-h-[90vh] flex flex-col',
          className
        )}
        role="dialog"
        aria-modal="true"
      >
        {header ? (
          <div
            className={twMerge(
              'px-4 py-1 border-b border-gray-200 flex items-center',
              headerClassName
            )}
          >
            <div className="flex-1">{header}</div>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-500 cursor-pointer">
              <Image width={26} height={26} src={modalCloseIcon} alt="" />
            </button>
          </div>
        ) : (
          <div className="flex items-center justify-between px-4 py-3">
            <h3 className="text-lg font-medium text-gray-900">Modal Title</h3>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-500 cursor-pointer">
              <Image width={26} height={26} src={modalCloseIcon} alt="" />
            </button>
          </div>
        )}

        <div className={twMerge('flex-1 overflow-auto', bodyClassName)}>{children}</div>
      </div>
    </div>,
    document.body
  );
};

export default Modal;
