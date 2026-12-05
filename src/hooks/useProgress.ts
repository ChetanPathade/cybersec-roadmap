"use client";

import { useCallback, useMemo } from "react";
import { useLocalStorage } from "./useLocalStorage";
import type { PathProgress } from "@/types";

const STORAGE_PREFIX = "csr_progress_";

export const PROGRESS_STORAGE_PREFIX = STORAGE_PREFIX;

/**
 * Per-track completion stored in the browser. `pathId` is the track slug and step ids
 * are resource ids. Pass `totalSteps` to get a meaningful completion percentage.
 */
export function useProgress(pathId: string, totalSteps = 0) {
  const { value: progress, setValue: setProgress, removeValue, isHydrated } = useLocalStorage<PathProgress>(
    `${STORAGE_PREFIX}${pathId}`,
    {
      pathId,
      completedSteps: [],
      startedAt: "",
      lastActivityAt: "",
    }
  );

  const markComplete = useCallback(
    (stepId: string) => {
      setProgress((prev) => {
        if (prev.completedSteps.includes(stepId)) return prev;
        const now = new Date().toISOString();
        return {
          ...prev,
          completedSteps: [...prev.completedSteps, stepId],
          startedAt: prev.startedAt || now,
          lastActivityAt: now,
        };
      });
    },
    [setProgress]
  );

  const markIncomplete = useCallback(
    (stepId: string) => {
      setProgress((prev) => ({
        ...prev,
        completedSteps: prev.completedSteps.filter((id) => id !== stepId),
        lastActivityAt: new Date().toISOString(),
      }));
    },
    [setProgress]
  );

  const toggleStep = useCallback(
    (stepId: string) => {
      setProgress((prev) => {
        const now = new Date().toISOString();
        const done = prev.completedSteps.includes(stepId);
        return {
          ...prev,
          completedSteps: done
            ? prev.completedSteps.filter((id) => id !== stepId)
            : [...prev.completedSteps, stepId],
          startedAt: prev.startedAt || now,
          lastActivityAt: now,
        };
      });
    },
    [setProgress]
  );

  const resetProgress = useCallback(() => {
    removeValue();
  }, [removeValue]);

  const completionPercentage = useMemo(() => {
    if (!totalSteps) return 0;
    return Math.min(100, Math.round((progress.completedSteps.length / totalSteps) * 100));
  }, [progress.completedSteps.length, totalSteps]);

  return {
    progress,
    markComplete,
    markIncomplete,
    toggleStep,
    resetProgress,
    isHydrated,
    completionPercentage,
    isStepComplete: (stepId: string) => progress.completedSteps.includes(stepId),
  };
}
