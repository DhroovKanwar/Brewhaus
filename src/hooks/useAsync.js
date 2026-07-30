import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * useAsync
 * Wraps any service call (menuService.getAll, etc.) with loading / error / data state.
 * `deps` re-runs the call when its values change, mirroring a typical data hook.
 */
export function useAsync(asyncFn, deps = []) {
  const [data, setData] = useState(null);
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [error, setError] = useState(null);
  const isMounted = useRef(true);

  const run = useCallback(() => {
    setStatus('loading');
    setError(null);
    return asyncFn()
      .then((result) => {
        if (!isMounted.current) return;
        setData(result);
        setStatus('success');
      })
      .catch((err) => {
        if (!isMounted.current) return;
        setError(err?.message || 'Something went wrong. Please try again.');
        setStatus('error');
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => {
    isMounted.current = true;
    run();
    return () => {
      isMounted.current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return {
    data,
    error,
    isLoading: status === 'loading',
    isError: status === 'error',
    isSuccess: status === 'success',
    refetch: run,
  };
}
