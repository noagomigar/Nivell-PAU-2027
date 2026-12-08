/**
 * useRepository.ts
 *
 * Hook que obre i inicialitza el LocalProgressRepository una sola vegada
 * i exposa el resultat a tots els components que el necessitin.
 *
 * Ús:
 *   const { repo, ready, error } = useRepository();
 *
 * - `ready` és true quan la BD ja és accessible.
 * - `error` conté el missatge d'error si IndexedDB no és disponible.
 * - `repo` és null mentre `ready` és false.
 */

import { useState, useEffect } from 'react';
import { localRepo } from '../storage/LocalProgressRepository';
import type { ProgressRepository } from '../storage/ProgressRepository';

export interface UseRepositoryResult {
  repo: ProgressRepository | null;
  ready: boolean;
  error: string | null;
}

export function useRepository(): UseRepositoryResult {
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    localRepo
      .init()
      .then(() => {
        if (!cancelled) setReady(true);
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          const msg = err instanceof Error ? err.message : String(err);
          setError(msg);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return {
    repo: ready ? localRepo : null,
    ready,
    error,
  };
}
