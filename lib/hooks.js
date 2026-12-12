'use client';
import {useCallback, useEffect, useRef, useState} from 'react';
export const useRerender = () => { const [, s] = useState(0); return useCallback(() => s(n => n + 1), []); };
export const useKeys = fn => {
  const f = useRef(fn); f.current = fn;
  useEffect(() => { const h = e => f.current(e); window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h); }, []);
};

export const useTouch = () => {
  const [t, setT] = useState(false);
  useEffect(() => setT(window.matchMedia('(pointer: coarse)').matches), []);
  return t;
};

/* Phones only show the on-screen keyboard when a text field is focused. This hidden input opens it
   and turns what you type into the same keydown events the test and games already listen for. */
export function MobileInput() {
  const ref = useRef(), prev = useRef(' '), touch = useTouch();
  useEffect(() => {
    if (!touch) return;
    const h = e => { if (e.target.closest?.('#viewport,#field,.kbfab')) ref.current?.focus(); };
    document.addEventListener('click', h); return () => document.removeEventListener('click', h);
  }, [touch]);
  if (!touch) return null;
  const send = key => window.dispatchEvent(new KeyboardEvent('keydown', {key, bubbles: true}));
  const onInput = e => {
    const el = e.target, v = el.value, p = prev.current; let c = 0;
    while (c < p.length && c < v.length && p[c] === v[c]) c++;       // what changed since last time
    for (let i = p.length; i > c; i--) send('Backspace');
    for (const ch of v.slice(c)) send(ch);
    prev.current = v;
    if (!e.nativeEvent.isComposing && (v === '' || v.length > 40)) { el.value = ' '; prev.current = ' '; el.setSelectionRange(1, 1); }
  };
  const onKeyDown = e => { e.stopPropagation(); if (['Enter', 'Escape', 'Tab'].includes(e.key)) { e.preventDefault(); send(e.key); } };
  return <>
    <input ref={ref} id="mobileInput" className="mobile-input" defaultValue=" " onInput={onInput} onKeyDown={onKeyDown}
      autoCapitalize="off" autoCorrect="off" autoComplete="off" spellCheck={false} enterKeyHint="done" aria-label="Typing input" />
    <button className="kbfab" aria-label="Open keyboard" onClick={() => ref.current?.focus()}>⌨</button>
  </>;
}
