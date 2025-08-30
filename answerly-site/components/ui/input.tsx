
import * as React from 'react';
export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`h-11 w-full rounded-xl border px-3 outline-none focus:ring-2 focus:ring-black/10 ${props.className||''}`} />;
}
export default Input;
