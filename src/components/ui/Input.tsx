import React from 'react';

export interface FieldLabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
}

export const FieldLabel: React.FC<FieldLabelProps> = ({
  children,
  required,
  className = '',
  ...props
}) => (
  <label
    className={`block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5 ${className}`}
    {...props}
  >
    {children}
    {required && <span className="text-rose-500 ml-0.5">*</span>}
  </label>
);

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: React.ReactNode;
  rightAdornment?: React.ReactNode;
}

const CONTROL_BASE =
  'w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 transition-colors duration-150 focus:border-emerald-600 dark:focus:border-emerald-500 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed';

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, leftIcon, rightAdornment, id, required, className = '', ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <FieldLabel htmlFor={id} required={required}>
            {label}
          </FieldLabel>
        )}
        <div className="relative">
          {leftIcon && (
            <span
              className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-zinc-500 pointer-events-none inline-flex items-center"
              aria-hidden="true"
            >
              {leftIcon}
            </span>
          )}
          <input
            ref={ref}
            id={id}
            required={required}
            aria-invalid={Boolean(error)}
            className={`${CONTROL_BASE} min-h-[40px] py-2 text-sm ${
              leftIcon ? 'pl-9' : 'px-3.5'
            } ${rightAdornment ? 'pr-10' : leftIcon ? 'pr-3.5' : ''} ${
              error ? 'border-rose-500 dark:border-rose-500' : ''
            } ${className}`}
            {...props}
          />
          {rightAdornment && (
            <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center">
              {rightAdornment}
            </div>
          )}
        </div>
        {error ? (
          <p className="mt-1 text-[11px] font-medium text-rose-600 dark:text-rose-400">{error}</p>
        ) : hint ? (
          <p className="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400">{hint}</p>
        ) : null}
      </div>
    );
  }
);

Input.displayName = 'Input';

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, hint, id, required, className = '', children, ...props }, ref) => (
    <div className="w-full">
      {label && (
        <FieldLabel htmlFor={id} required={required}>
          {label}
        </FieldLabel>
      )}
      <select
        ref={ref}
        id={id}
        required={required}
        aria-invalid={Boolean(error)}
        className={`${CONTROL_BASE} min-h-[40px] px-3 py-2 text-xs sm:text-sm font-medium ${
          error ? 'border-rose-500 dark:border-rose-500' : ''
        } ${className}`}
        {...props}
      >
        {children}
      </select>
      {error ? (
        <p className="mt-1 text-[11px] font-medium text-rose-600 dark:text-rose-400">{error}</p>
      ) : hint ? (
        <p className="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400">{hint}</p>
      ) : null}
    </div>
  )
);

Select.displayName = 'Select';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, hint, id, required, className = '', ...props }, ref) => (
    <div className="w-full">
      {label && (
        <FieldLabel htmlFor={id} required={required}>
          {label}
        </FieldLabel>
      )}
      <textarea
        ref={ref}
        id={id}
        required={required}
        aria-invalid={Boolean(error)}
        className={`${CONTROL_BASE} px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed ${
          error ? 'border-rose-500 dark:border-rose-500' : ''
        } ${className}`}
        {...props}
      />
      {error ? (
        <p className="mt-1 text-[11px] font-medium text-rose-600 dark:text-rose-400">{error}</p>
      ) : hint ? (
        <p className="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400">{hint}</p>
      ) : null}
    </div>
  )
);

Textarea.displayName = 'Textarea';
