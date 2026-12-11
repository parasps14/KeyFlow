'use client';
import {useCallback, useEffect, useRef, useState} from 'react';
export const useRerender = () => { const [, s] = useState(0); return useCallback(() => s(n => n + 1), []); };
export const useKeys = fn => {
  const f = useRef(fn); f.current = fn;
  useEffect(() => { const h = e => f.current(e); window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h); }, []);
};
