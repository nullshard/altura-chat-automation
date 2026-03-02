import React, { InputHTMLAttributes, forwardRef, useState } from 'react';
import { twMerge } from 'tailwind-merge';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  fullWidth?: boolean;
  containerClassName?: string;
  labelClassName?: string;
  inputClassName?: string;
  errorClassName?: string;
  onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      fullWidth = true,
      className,
      containerClassName,
      labelClassName,
      inputClassName,
      errorClassName,
      disabled,
      onFocus,
      onBlur,
      ...rest
    },
    ref
  ) => {
    const [isFocused, setIsFocused] = useState(false);

    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(true);
      onFocus?.(e);
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(false);
      onBlur?.(e);
    };

    return (
      <div className={twMerge('mb-4', fullWidth && 'w-full', containerClassName)}>
        {label && (
          <label
            className={twMerge(
              'block text-sm font-medium text-gray-700 mb-1',
              disabled && 'text-gray-400',
              labelClassName
            )}
          >
            {label}
          </label>
        )}
        <div className="relative">
          <input
            ref={ref}
            disabled={disabled}
            onFocus={handleFocus}
            onBlur={handleBlur}
            className={twMerge(
              'px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500',
              fullWidth && 'w-full',
              disabled && 'bg-gray-100 cursor-not-allowed opacity-60',
              error && 'border-red-500',
              isFocused && 'ring-2 ring-primary-200',
              inputClassName,
              className
            )}
            aria-invalid={!!error}
            aria-describedby={error ? `${rest.id}-error` : undefined}
            {...rest}
          />
          {disabled && (
            <div className="absolute inset-0 bg-gray-100 bg-opacity-30 rounded-md pointer-events-none" />
          )}
        </div>
        {error && (
          <p
            id={`${rest.id}-error`}
            className={twMerge('mt-1 text-sm text-red-600', errorClassName)}
          >
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
export default Input;