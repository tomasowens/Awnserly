
import * as React from 'react';
export function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={`w-full rounded-xl border p-3 outline-none focus:ring-2 focus:ring-black/10 ${props.className||''}`} />;
}
export default Textarea;
