import type { ReactNode } from 'react';

/** 24px line icons used on the Agent Builder screen. Decorative: the text beside them carries the meaning. */
const line = (children: ReactNode, width = 2.1) => function Line() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{children}</svg>;
};

export const Star = () => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M12 1.8l3.2 6.7 7.3 1-5.3 5.1 1.3 7.3L12 18.4l-6.5 3.5 1.3-7.3L1.5 9.5l7.3-1z" /></svg>;
export const Sparkle = line(<><path d="M13 5c.9 4.7 2.3 6.1 7 7-4.7.9-6.1 2.3-7 7-.9-4.7-2.3-6.1-7-7 4.7-.9 6.1-2.3 7-7z" /><path d="M4.5 3v4M2.5 5h4M4.5 17v4M2.5 19h4M20.5 3v3M19 4.5h3" /></>);
export const Pencil = line(<><path d="M4 20l1.2-5L16.5 3.7a2 2 0 0 1 2.8 0l1 1a2 2 0 0 1 0 2.8L9 18.8zM14 6.2l3.8 3.8M5.2 15L9 18.8" /><path d="M14 21h.01M18 21h.01" /></>);
export const Actions = line(<><circle cx="6" cy="6" r="3" /><circle cx="18" cy="6" r="3" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="18" r="3" /><path d="M9 6h6M9 18h6M6 9v1.5h12V9M6 15v-1.5h12V15" /></>);
export const Download = line(<path d="M12 4v11M7.5 10.5L12 15l4.5-4.5M3.5 15v3.5A1.5 1.5 0 0 0 5 20h14a1.5 1.5 0 0 0 1.5-1.5V15" />);
export const Upload = line(<path d="M12 15V4M7.5 8.5L12 4l4.5 4.5M3.5 15v3.5A1.5 1.5 0 0 0 5 20h14a1.5 1.5 0 0 0 1.5-1.5V15" />);
export const Book = line(<path d="M12 4L5 5.5a1.5 1.5 0 0 0-1 1.4v10.2a1.5 1.5 0 0 0 1 1.4L12 20l7-1.5a1.5 1.5 0 0 0 1-1.4V6.9a1.5 1.5 0 0 0-1-1.4zM12 9v7M10.5 9H12M10.5 16h3" />);
export const Gear = line(<><circle cx="12" cy="12" r="3.2" /><path d="M12 2.5l2 2.7 3.2-.8.8 3.2 3 1.4-1.3 3 1.3 3-3 1.4-.8 3.2-3.2-.8-2 2.7-2-2.7-3.2.8-.8-3.2-3-1.4 1.3-3-1.3-3 3-1.4.8-3.2 3.2.8z" /></>);
export const Chevron = line(<path d="M5 8.5l7 7 7-7" />, 3.6);
export const Chevrons = line(<path d="M4 4l8 8-8 8M12 4l8 8-8 8" />, 2.2);
export const Plus = line(<path d="M12 4v16M4 12h16" />, 2.4);
