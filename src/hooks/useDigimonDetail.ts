import { useEffect, useState } from "react";
import {
  getCachedDigimon,
  getDigimon,
  type DigimonDetail,
} from "../services/digimonApi";

type Result = { id: number; detail: DigimonDetail | null; failed: boolean };

/** Loads a Digimon's detail once `enabled` is true, reusing it if already downloaded. */
export const useDigimonDetail = (id: number, enabled = true) => {
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    if (!enabled || getCachedDigimon(id)) return;

    const controller = new AbortController();

    getDigimon(id, controller.signal).then(
      (detail) => {
        if (!controller.signal.aborted) setResult({ id, detail, failed: false });
      },
      () => {
        if (!controller.signal.aborted)
          setResult({ id, detail: null, failed: true });
      }
    );

    return () => controller.abort();
  }, [id, enabled]);

  const current = result?.id === id ? result : null;

  return {
    detail: getCachedDigimon(id) ?? current?.detail ?? null,
    failed: current?.failed ?? false,
  };
};
