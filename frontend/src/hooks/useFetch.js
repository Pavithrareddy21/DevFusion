import { useCallback, useEffect, useState } from "react";

const useFetch = (apiFunction, options = {}) => {
  const { immediate = true, initialData = null } = options;

  const [data, setData] = useState(initialData);
  const [loading, setLoading] = useState(immediate);
  const [error, setError] = useState("");

  const execute = useCallback(
    async (...params) => {
      setLoading(true);
      setError("");

      try {
        const response = await apiFunction(...params);
        setData(response);
        return response;
      } catch (err) {
        const message =
          err?.response?.data?.message ||
          err?.message ||
          "Something went wrong";
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [apiFunction]
  );

  useEffect(() => {
    if (immediate) {
      execute().catch(() => {});
    }
  }, [execute, immediate]);

  return {
    data,
    setData,
    loading,
    error,
    execute,
    refetch: execute,
  };
};

export default useFetch;