"use client";

import { useEffect } from "react";
import { useAppStore } from "@/lib/store";

export default function StoreTestWidget() {
  // Sélecteurs ciblés → re-render seulement si ces valeurs changent
  const bootCount = useAppStore((s) => s._bootCount);
  const noop = useAppStore((s) => s.__noop);
  const reset = useAppStore((s) => s.__reset);

  // Log pédagogique (à enlever plus tard)
  useEffect(() => {
    // eslint-disable-next-line no-console
    console.log("[StoreTestWidget] bootCount =", bootCount);
  }, [bootCount]);

  return (
      <div>
        <p>Boot count: {bootCount}</p>
        <button onClick={noop}>+1</button>
        <button onClick={reset}>Reset</button>
      </div>
  );
}
