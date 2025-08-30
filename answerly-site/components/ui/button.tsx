
import * as React from 'react';
import clsx from 'clsx';

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'default'|'outline'|'ghost'; size?: 'sm'|'md'|'lg' };
export function Button({ className, variant='default', size='md', ...props }: Props) {
  const base = 'inline-flex items-center justify-center rounded-2xl font-medium transition-colors';
  const variants = {
    default: 'bg-black text-white hover:bg-black/90',
    outline: 'border border-black/20 text-black hover:bg-black/5',
    ghost: 'text-black hover:bg-black/5'
  } as const;
  const sizes = { sm: 'h-8 px-3 text-sm', md: 'h-10 px-4', lg: 'h-12 px-6 text-lg' } as const;
  return <button className={clsx(base, variants[variant], sizes[size], className)} {...props} />;
}
export default Button;
