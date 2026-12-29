import { useState, useEffect, useCallback } from "react";

export default function useFetch(fetchFunction) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const hentData = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const result = await fetchFunction();
      setData(result);
      return result;
    } catch (err) {
      setError(err.message || "Der opstod en fejl");
      return null;
    } finally {
      setLoading(false);
    }
  }, [fetchFunction]);

  useEffect(() => {
    hentData();
  }, [hentData]);

  return {
    data,
    loading,
    error,
    setData,
    refetch: hentData,
  };
}
