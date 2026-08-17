import { useEffect, useState } from "react";
import { api } from "./api";

export default function useArticles() {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    api("/articles").then(setArticles).catch(() => setArticles([]));
  }, []);

  return articles;
}

export function useArticle(slug) {
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api(`/articles/${slug}`)
      .then(setArticle)
      .catch(() => setArticle(null))
      .finally(() => setLoading(false));
  }, [slug]);

  return { article, loading };
}
