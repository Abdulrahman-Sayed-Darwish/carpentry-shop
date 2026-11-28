import { useCallback, useEffect, useRef } from "react";

// Runs `fn` only after `delay` ms without a new call (used for search typing)
export function useDebouncedCallback<A extends unknown[]>(fn: (...args: A) => void, delay = 400) {
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const latest = useRef(fn);

  useEffect(() => {
    latest.current = fn;
  });

  // Cancel any pending call when the component unmounts
  useEffect(() => () => clearTimeout(timer.current), []);

  const call = useCallback(
    (...args: A) => {
      clearTimeout(timer.current);
      timer.current = setTimeout(() => latest.current(...args), delay);
    },
    [delay],
  );

  const cancel = useCallback(() => clearTimeout(timer.current), []);

  return { call, cancel };
}
