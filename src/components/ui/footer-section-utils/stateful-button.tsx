import {Check, CircleAlert, Loader2} from 'lucide-react';
import type {ComponentProps, ReactNode} from 'react';
import {cn} from '../../../lib/utils';

export type ButtonState = 'idle' | 'loading' | 'success' | 'error';

interface StatefulButtonProps extends ComponentProps<'button'> {
  state: ButtonState;
  loadingText?: string;
  successText?: string;
  errorText?: string;
  icon?: ReactNode;
}

export function StatefulButton({
  state,
  loadingText = 'Working',
  successText = 'Done',
  errorText = 'Retry',
  icon,
  children,
  className,
  disabled,
  ...props
}: StatefulButtonProps) {
  const label =
    state === 'loading'
      ? loadingText
      : state === 'success'
        ? successText
        : state === 'error'
          ? errorText
          : children;

  const feedback =
    state === 'loading' ? (
      <Loader2 aria-hidden className="size-3.5 animate-spin" />
    ) : state === 'success' ? (
      <Check aria-hidden className="size-3.5 text-emerald-700" />
    ) : state === 'error' ? (
      <CircleAlert aria-hidden className="size-3.5 text-destructive" />
    ) : (
      icon
    );

  return (
    <button
      {...props}
      type={props.type ?? 'button'}
      disabled={disabled || state === 'loading' || state === 'success'}
      className={cn(
        'inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-blue-700 px-5 text-sm font-semibold text-white outline-none transition-colors hover:bg-blue-800 focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60',
        className,
      )}
    >
      {feedback}
      <span>{label}</span>
    </button>
  );
}
