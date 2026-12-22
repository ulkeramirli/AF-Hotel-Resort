'use client';

import { MotionConfig } from "framer-motion";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { AuthProvider } from "@/contexts/AuthContext";
import { SettingsProvider } from "@/contexts/SettingsContext";
import GlobalPreloader from "@/components/GlobalPreloader";
import ScrollProgress from "@/components/ScrollProgress";
import Snowfall from "@/components/Snowfall";
import { CurrencyProvider } from "@/contexts/CurrencyContext";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <AuthProvider>
        <SettingsProvider>
          <LanguageProvider>
            <CurrencyProvider>
              <ScrollProgress />
              <Snowfall />
              <GlobalPreloader />
              {children}
            </CurrencyProvider>
          </LanguageProvider>
        </SettingsProvider>
      </AuthProvider>
    </MotionConfig>
  );
}
