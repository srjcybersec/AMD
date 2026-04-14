import { useCallback, useState } from "react";

export function useSessionCache(key, defaultValue = null) {
  const [value, setValue] = useState(() => {
    const cached = sessionStorage.getItem(key);
    return cached ? JSON.parse(cached) : defaultValue;
  });

  const updateValue = useCallback(
    (nextValue) => {
      setValue(nextValue);
      sessionStorage.setItem(key, JSON.stringify(nextValue));
    },
    [key]
  );

  return [value, updateValue];
}
