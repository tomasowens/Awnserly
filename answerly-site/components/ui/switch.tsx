
'use client';
import * as React from 'react';
type Props = { checked?: boolean, onCheckedChange?: (v:boolean)=>void };
export function Switch({ checked=false, onCheckedChange }: Props) {
  return (
    <button
      onClick={()=>onCheckedChange && onCheckedChange(!checked)}
      aria-pressed={checked}
      className={`h-6 w-11 rounded-full transition-colors ${checked?'bg-black':'bg-gray-300'}`}
    >
      <span className={`block h-5 w-5 rounded-full bg-white transition-transform translate-y-0.5 ${checked?'translate-x-6':'translate-x-1'}`} />
    </button>
  );
}
export default Switch;
