import { useEffect, useState } from "react";

/**
 * Returns `value` once it has stopped changing for `delay` ms.
 *
 * The second item skips the wait. Call it together with updating the
 * source value (for example when clearing a search box), so the
 * debounced value does not lag behind.
 *
 * @returns {[debounced: T, setImmediately: (next: T) => void]}
 */
const useDebouncedValue = (value, delay = 300) => {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return [debounced, setDebounced];
};

export default useDebouncedValue;
