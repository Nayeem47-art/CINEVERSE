import { useState, useEffect } from "react";

export function useAsync(fn, deps) {
  const [state, setState] = useState({ data: null, loading: true, error: null });
  useEffect(() => {
    let off = false;
    setState((s) => ({ ...s, loading: true, error: null }));
    fn().then((data) => !off && setState({ data, loading: false, error: null }))
        .catch((error) => !off && setState({ data: null, loading: false, error }));
    return () => { off = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return state;
}
