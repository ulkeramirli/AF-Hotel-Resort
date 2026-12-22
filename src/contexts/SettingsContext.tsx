"use client";
import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { getSettings } from "@/services/api";
import type { Settings } from "@/types/api";

interface SettingsContextType {
  settings: Settings | null;
  loading: boolean;
  refreshSettings: () => Promise<void>;
}

const SettingsContext = createContext<SettingsContextType>({
  settings: null,
  loading: true,
  refreshSettings: async () => {},
});

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<Settings | null>(null);
  const [loading, setLoading] = useState(true);

  const loadSettings = useCallback(async (force = false) => {
    try {
      const data = await getSettings(force);
      if (data) setSettings(data);
    } catch {
      console.error("Failed to load settings");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSettings(false);
    const onUpdated = () => {
      loadSettings(true);
    };
    window.addEventListener("settingsUpdated", onUpdated);
    return () => window.removeEventListener("settingsUpdated", onUpdated);
  }, [loadSettings]);

  const refreshSettings = useCallback(async () => {
    await loadSettings(true);
  }, [loadSettings]);

  return (
    <SettingsContext.Provider value={{ settings, loading, refreshSettings }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  return useContext(SettingsContext);
}
