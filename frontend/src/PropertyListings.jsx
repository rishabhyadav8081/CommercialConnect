import PropertyExplorer from "./Card";
import { useSearchParams } from "react-router-dom";

export default function PropertyListings() {
  const [params] = useSearchParams();
  return (
    <main>
      <PropertyExplorer
        standalone
        initialSearch={params.get("search") || ""}
        initialCategory={params.get("category") || ""}
        initialBudget={params.get("budget") || ""}
        initialIntent={params.get("intent") || ""}
      />
    </main>
  );
}
