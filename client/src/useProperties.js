import { useEffect, useMemo, useState } from "react";
import { api } from "./api";

export default function useProperties(options = {}) {
  const {
    page,
    limit,
    category,
    search,
    budget,
    intent,
  } = options;
  const [properties, setProperties] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loadedQuery, setLoadedQuery] = useState(null);
  const queryString = useMemo(() => {
    const params = new URLSearchParams();
    Object.entries({ page, limit, category, search, budget, intent }).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        params.set(key, value);
      }
    });
    return params.toString();
  }, [page, limit, category, search, budget, intent]);

  useEffect(() => {
    let active = true;

    api(`/properties${queryString ? `?${queryString}` : ""}`, { auth: "public" })
      .then((data) => {
        if (!active) return;
        const remote = Array.isArray(data) ? data : data.items || [];
        setProperties(remote);
        setPagination(data.pagination || null);
        setLoadedQuery(queryString);
      })
      .catch(() => {
        if (active) {
          setProperties([]);
          setPagination(null);
          setLoadedQuery(queryString);
        }
      });

    return () => {
      active = false;
    };
  }, [queryString, page, limit, category, search, budget, intent]);

  return { properties, pagination, loading: loadedQuery !== queryString };
}
