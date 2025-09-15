'use client';

import { useState, useEffect } from 'react';
import { useTranslation, UseTranslationResponse } from 'react-i18next';

type TranslationFunction = (key: string | string[], options?: any) => string;

export const useHydrationSafeTranslation = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const { t: originalT, i18n } = useTranslation();

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const t: TranslationFunction = (key: string | string[], options?: any) => {
    if (!isHydrated) {
      return '';
    }
    const result = originalT(key, options);
    return typeof result === 'string' ? result : JSON.stringify(result);
  };

  return { t, i18n, isHydrated };
};
