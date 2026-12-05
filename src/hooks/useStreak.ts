"use client";

import { useCallback } from "react";
import { useLocalStorage } from "./useLocalStorage";
import type { StreakData } from "@/types";

const MILESTONES = [7, 14, 30, 60, 90];

function getTodayDateString(): string {
  return new Date().toISOString().split("T")[0];
}

function getYesterdayDateString(): string {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return yesterday.toISOString().split("T")[0];
}

export function useStreak() {
  const { value: streak, setValue: setStreak } = useLocalStorage<StreakData>(
    "csr_streak",
    {
      currentStreak: 0,
      longestStreak: 0,
      lastActivityDate: "",
      milestones: [],
    }
  );

  const recordActivity = useCallback(() => {
    const today = getTodayDateString();
    if (streak.lastActivityDate === today) return;

    const yesterday = getYesterdayDateString();
    const isConsecutive = streak.lastActivityDate === yesterday;

    const newCurrent = isConsecutive ? streak.currentStreak + 1 : 1;
    const newLongest = Math.max(newCurrent, streak.longestStreak);

    const newMilestones = [...streak.milestones];
    for (const milestone of MILESTONES) {
      if (newCurrent >= milestone && !newMilestones.includes(milestone)) {
        newMilestones.push(milestone);
      }
    }

    setStreak({
      currentStreak: newCurrent,
      longestStreak: newLongest,
      lastActivityDate: today,
      milestones: newMilestones,
    });
  }, [streak, setStreak]);

  const hasNewMilestone = useCallback((): number | null => {
    for (const milestone of MILESTONES) {
      if (streak.currentStreak === milestone && streak.milestones.includes(milestone)) {
        return milestone;
      }
    }
    return null;
  }, [streak]);

  return { streak, recordActivity, hasNewMilestone, MILESTONES };
}
