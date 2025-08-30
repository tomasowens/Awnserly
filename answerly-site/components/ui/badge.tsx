
import * as React from 'react';
type Props = React.HTMLAttributes<HTMLSpanElement> & { variant?: 'default'|'secondary'|'outline' };
export function Badge({ className='', variant='default', children, ...rest }: Props) {
  const styles = {
    default: 'bg-black text-white',
    secondary: 'bg-gray-100 text-gray-900',
    outline: 'border border-gray-300 text-gray-800'
  } as const;
  return <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs ${styles[variant]} ${className}`} {...rest}>{children}</span>;
}
export default Badge;
